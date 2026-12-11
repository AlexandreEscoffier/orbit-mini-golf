import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validate } from "./validate.js";
const round = JSON.parse(
  readFileSync(new URL("./round.json", import.meta.url), "utf8").replace(
    /^\uFEFF/,
    "",
  ),
);
assert.deepEqual(
  validate(round),
  round.map((h) => h.length),
);
assert.equal(validate(round.slice(1)), null);
assert.equal(validate(Array(18).fill([[0, 1]])), null);
