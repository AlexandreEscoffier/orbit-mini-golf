import http from "node:http";
import { readFile } from "node:fs/promises";
import pg from "pg";
import { validName } from "./public/course.js";
import { validate } from "./validate.js";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
});
pool.on("error", (error) => console.error(error.message));
await pool.query(
  await readFile(new URL("./schema.sql", import.meta.url), "utf8"),
);
const assets = new Map();
for (const file of ["index.html", "course.js", "game.js"]) {
  assets.set(
    "/" + file,
    await readFile(new URL("./public/" + file, import.meta.url)),
  );
}
const server = http.createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  const json = (status, data) => {
    res.writeHead(status, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify(data));
  };
  try {
    if (path === "/ready") {
      await pool.query("SELECT 1");
      return json(200, { ready: true });
    }
    if (path !== "/scores") {
      const file = path === "/" ? "/index.html" : path;
      if (req.method !== "GET" || !assets.has(file)) return json(404, {});
      res.writeHead(200, {
        "Content-Type": file.endsWith(".html")
          ? "text/html; charset=utf-8"
          : "text/javascript; charset=utf-8",
      });
      return res.end(assets.get(file));
    }
    if (req.method === "GET") {
      const { rows } = await pool.query(
        "SELECT name, total, holes FROM golf18 ORDER BY total, id LIMIT 50",
      );
      return json(200, rows);
    }
    if (req.method !== "POST") return json(405, {});
    if (req.headers["content-type"]?.split(";")[0] !== "application/json")
      return json(415, {});
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 60000) return json(413, {});
      chunks.push(chunk);
    }
    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString());
    } catch {
      return json(400, {});
    }
    const name =
      typeof body?.name === "string" ? body.name.trim().normalize("NFC") : "";
    if (!validName(name)) return json(400, {});
    const holes = validate(body.round);
    if (!holes) return json(400, {});
    const total = holes.reduce((sum, score) => sum + score, 0);
    const { rows } = await pool.query(
      `
      INSERT INTO golf18(handle,name,total,holes) VALUES ($1,$2,$3,$4)
      ON CONFLICT(handle) DO UPDATE SET
        name = CASE WHEN excluded.total < golf18.total THEN excluded.name ELSE golf18.name END,
        holes = CASE WHEN excluded.total < golf18.total THEN excluded.holes ELSE golf18.holes END,
        total = LEAST(excluded.total,golf18.total)
      RETURNING total AS best`,
      [name.toLowerCase(), name, total, holes],
    );
    json(200, rows[0]);
  } catch (error) {
    console.error(error.message);
    json(503, { error: "Service temporairement indisponible" });
  }
});
server.listen(Number(process.env.PORT || 8080), "0.0.0.0");
process.on("SIGTERM", () => server.close(() => pool.end()));
