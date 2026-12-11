import { maps, cargoAt, validName, createCourse } from "./course.js";

const $ = (s) => document.querySelector(s),
  cv = $("canvas"),
  c = cv.getContext("2d"),
  bg = document.createElement("canvas"),
  g = bg.getContext("2d"),
  pi = Math.PI,
  TAU = 2 * pi;
let tick = 0,
  origin,
  delay = 0;
function cargoDraw() {
  (maps[index][3] || []).forEach((gate, j) => {
    let [x, a, b] = gate,
      [p, q] = project(x, a),
      [r, s] = project(x, b),
      [cx, cy] = project(x, cargoAt(gate, tick, j)),
      u = unit;
    line(c, p, q, r, s, "#15595488", u * 0.1);
    line(c, p, q, r, s, "#fff5b5", u * 0.035);
    for (let f of [0, 1])
      oval(c, f ? r : p, f ? s : q, 0.08 * u, 0.08 * u, "#184853");
    c.save();
    c.translate(cx, cy);
    c.scale(u, u * 0.86);
    if (rot) c.rotate(-pi / 2);
    c.fillStyle = "#06374a55";
    c.fillRect(-0.4, -0.17, 0.92, 0.58);
    c.fillStyle = "#592f26";
    c.fillRect(-0.46, -0.28, 0.92, 0.56);
    c.fillStyle = j % 2 ? "#164b89" : "#af341e";
    c.fillRect(-0.45, -0.26, 0.9, 0.51);
    c.fillStyle = j % 2 ? "#2780d6" : "#ff6238";
    c.fillRect(-0.46, -0.38, 0.92, 0.53);
    for (let k = -0.38; k <= 0.4; k += 0.095)
      line(c, k, -0.34, k, 0.11, "#172a4144", 0.03);
    for (let k of [-0.42, 0.42]) line(c, k, -0.35, k, 0.12, "#ffec93", 0.045);
    c.fillStyle = "#103a50";
    c.fillRect(-0.27, -0.23, 0.54, 0.24);
    c.fillStyle = "white";
    c.font = "bold .17px Arial";
    c.textAlign = "center";
    c.fillText("C" + (j + 1), 0, -0.045);
    c.restore();
  });
}
const rad = 0.145;
let advance, blocked, inside, sand;
let W,
  H,
  D,
  unit,
  ox,
  oy,
  rot,
  index = 0,
  grid,
  edges,
  ball,
  hole,
  shots,
  state,
  drag,
  clock = 0,
  bests = [],
  last = 0,
  acc = 0;
try {
  let b = JSON.parse(localStorage.orbitGolf || "[]");
  if (Array.isArray(b)) bests = b;
} catch {}
function load(i) {
  tick = 0;
  acc = 0;
  moves = [];
  index = i;
  ({ grid, edges, ball, hole, advance, blocked, inside, sand } =
    createCourse(i));
  shots = 0;
  state = "ready";
  drag = null;
  $("#number").textContent = "Trou " + (i + 1) + " / " + maps.length;
  $("#name").textContent = maps[i][0];
  $("#par").textContent = maps[i][1];
  $("#count").textContent = 0;
  $("#power").value = 60;
  $("#angle").value = 0;
  settings();
  resize();
}
function project(x, y) {
  return rot
    ? [ox + y * unit, oy + (12 - x) * unit * 0.86]
    : [ox + x * unit, oy + y * unit * 0.86];
}
function world(x, y) {
  return rot
    ? [12 - (y - oy) / unit / 0.86, (x - ox) / unit]
    : [(x - ox) / unit, (y - oy) / unit / 0.86];
}
function oval(q, x, y, a, b, color) {
  q.fillStyle = color;
  q.beginPath();
  q.ellipse(x, y, a, b, 0, 0, TAU);
  q.fill();
}
function line(q, x, y, a, b, color, w) {
  q.strokeStyle = color;
  q.lineWidth = w;
  q.lineCap = "round";
  q.beginPath();
  q.moveTo(x, y);
  q.lineTo(a, b);
  q.stroke();
}
function grad(q, x, y, X, Y, ...colors) {
  let a = q.createLinearGradient(x, y, X, Y);
  colors.forEach((v, i) => a.addColorStop(i / (colors.length - 1), v));
  return a;
}
function resize() {
  W = innerWidth;
  H = innerHeight;
  D = Math.min(2, devicePixelRatio);
  cv.style.width = W + "px";
  cv.style.height = H + "px";
  cv.width = bg.width = W * D;
  cv.height = bg.height = H * D;
  g.scale(D, D);
  c.scale(D, D);
  let top = $(".stats").getBoundingClientRect().bottom + 12,
    bottom = $("#panel").getBoundingClientRect().top - (H > 550 ? 46 : 6),
    h = bottom - top;
  rot = h > W * 0.95;
  unit = Math.max(9, Math.min(W / (rot ? 8 : 13.6), h / (rot ? 11.7 : 7.25)));
  ox = (W - unit * (rot ? 7 : 12)) / 2;
  oy = top + (h - unit * 0.86 * (rot ? 12 : 7)) / 2;
  paint();
}
function paint() {
  let u = unit,
    seed = 823 + index,
    r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = grad(
    g,
    0,
    0,
    W * 0.6,
    H,
    "#086999",
    "#119db8",
    "#22c6c7",
    "#0095b4",
  );
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < Math.floor((W * H) / 1700); i++) {
    let x = r() * W,
      y = r() * H;
    line(g, x, y, x + 4 + r() * 22, y, "#b4ffff38", 1 + r() * 2);
    if (i % 6 === 0) line(g, x + 6, y + 4, x + 14, y + 4, "#afffff66", 2);
  }
  function cell(x, y, pad, dy, col) {
    let [a, b] = project(x + 0.5, y + 0.5);
    g.fillStyle = col;
    g.fillRect(
      a - u * 0.5 - pad,
      b - u * 0.43 - pad + dy,
      u + 2 * pad,
      0.86 * u + 2 * pad,
    );
  }
  for (let [pad, dy, col] of [
    [0.45, 0.18, "#8bf7df30"],
    [0.29, 0.19, "#95ffed55"],
    [0.18, 0.29, "#05768eb0"],
    [0.1, 0.24, "#935437"],
    [0.1, 0.17, "#d58a48"],
    [0.1, 0.08, "#fac475"],
    [0.08, 0, "#ffecac"],
  ])
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 12; x++)
        if (inside(x, y)) cell(x, y, pad * u, dy * u, col);
  for (let y = 0; y < 7; y++)
    for (let x = 0; x < 12; x++)
      if (inside(x, y)) {
        let beach = sand(x, y);
        cell(
          x,
          y,
          0.5,
          0,
          beach ? "#f4cf77" : (x + y) % 2 ? "#79c94b" : "#87d655",
        );
        for (let i = 0; i < 22; i++) {
          let [a, b] = project(x + r(), y + r());
          line(g, a, b, a + 1, b - 1, beach ? "#bc7f3955" : "#328e392f", 1.2);
        }
      }
  for (let [width, dy, col] of [
    [0.21, 0.04, "#39844188"],
    [0.185, 0, "#96603a"],
    [0.16, -0.035, "#e8a860"],
    [0.15, -0.087, "#fff0bd"],
    [0.09, -0.09, "#ffda88"],
  ])
    for (let [x, y, a, b] of edges) {
      let [A, B] = project(x, y),
        [C, E] = project(a, b);
      line(g, A, B + dy * u, C, E + dy * u, col, width * u);
    }
  for (let [x, y] of edges) {
    let [a, b] = project(x, y);
    oval(g, a, b - 0.09 * u, 0.028 * u, 0.022 * u, "#b98649");
  }
  function palm(x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    oval(g, 0, 8, 47, 19, "#016c8577");
    oval(g, 0, 3, 44, 19, "#9b6445");
    oval(g, 0, 0, 44, 18, "#ffdc89");
    oval(g, 0, -4, 36, 14, "#85bd40");
    for (let i = 0; i < 8; i++) {
      let a = r() * 6.28;
      oval(
        g,
        Math.cos(a) * 25,
        Math.sin(a) * 9 - 7,
        8,
        7,
        i % 2 ? "#278447" : "#56a841",
      );
    }
    for (let i = 0; i < 11; i++) {
      let a = -12 * Math.sin(i * 0.22);
      line(
        g,
        a,
        -6 - i * 5,
        -12 * Math.sin((i + 1) * 0.22),
        -10 - i * 5,
        i % 2 ? "#914c31" : "#b96b33",
        8 - i * 0.3,
      );
    }
    g.translate(-10, -60);
    for (let i = 0; i < 8; i++) {
      g.rotate(pi / 4);
      g.fillStyle = i % 2 ? "#148251" : "#0a724d";
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(23, -22, 46, 9);
      g.quadraticCurveTo(15, 14, 0, 0);
      g.fill();
      g.fillStyle = i % 2 ? "#76cb41" : "#45b75b";
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(23, -22, 46, 9);
      g.quadraticCurveTo(26, -2, 0, 0);
      g.fill();
    }
    oval(g, 0, 1, 6, 6, "#d78730");
    oval(g, 8, 4, 5, 5, "#ffbb3c");
    g.restore();
  }
  function freighter(x, y, s) {
    g.save();
    g.translate(x, y - 20 * s);
    g.scale(s, s);
    oval(g, 0, 20, 66, 9, "#efffff99");
    g.fillStyle = "#153858";
    g.beginPath();
    g.moveTo(-61, 0);
    g.lineTo(62, 0);
    g.lineTo(45, 21);
    g.lineTo(-49, 21);
    g.fill();
    line(g, -47, 19, 44, 19, "#ff6947", 4);
    g.fillStyle = "#fff9dc";
    g.fillRect(-53, -29, 19, 29);
    g.fillRect(-56, -30, 25, 5);
    g.fillStyle = "#155073";
    g.fillRect(-51, -23, 15, 7);
    for (let j = 0; j < 5; j++) {
      let a = (j % 3) * 28 - 31,
        b = -18 - Math.floor(j / 3) * 18;
      g.fillStyle = ["#1382ea", "#ee603c", "#fabc34", "#125fa8", "#28b59f"][j];
      g.fillRect(a, b, 27, 17);
      for (let k = 3; k < 27; k += 5)
        line(g, a + k, b + 2, a + k, b + 14, "#08275055", 2);
      line(g, a, b, a + 26, b, "#ffffffaa", 2);
    }
    g.fillStyle = "white";
    g.font = "bold 13px Arial";
    g.textAlign = "center";
    g.fillText(index % 2 ? "Kubernetes" : "Docker", 0, 14);
    g.restore();
  }
  function stencil(x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s * 0.86);
    g.globalAlpha = 0.74;
    let color = index % 2 ? "#275ec7" : "#087fc9";
    oval(g, 0, 0, 1, 1, color);
    if (index % 2) {
      g.strokeStyle = "white";
      g.lineWidth = 0.09;
      g.beginPath();
      g.arc(0, 0, 0.59, 0, TAU);
      g.stroke();
      for (let i = 0; i < 7; i++) {
        g.rotate(TAU / 7);
        line(g, 0, 0, 0, -0.8, "white", 0.085);
      }
      oval(g, 0, 0, 0.155, 0.155, "white");
    } else {
      g.fillStyle = "white";
      for (let i = 0; i < 6; i++)
        g.fillRect(
          -0.67 + (i % 3) * 0.455,
          -0.46 + Math.floor(i / 3) * 0.35,
          0.405,
          0.3,
        );
      line(g, -0.62, 0.36, 0.62, 0.36, "white", 0.12);
      line(g, -0.39, 0.55, 0.39, 0.55, "white", 0.1);
    }
    g.restore();
  }
  let candidates = [];
  for (let j = 0; j < 7; j++)
    for (let k = 0; k < 12; k++)
      if (grid[j][k] === "#") {
        let p = project(k + 0.5, j + 0.5);
        candidates.push(p);
      }
  let mark = candidates[Math.floor(candidates.length * 0.48)];
  stencil(...mark, u * 0.36);
  let placed = [];
  for (let i = 0; i < 180 && placed.length < 6; i++) {
    let x = r() * W,
      y = 110 + r() * (H - 210),
      s = u * (0.009 + r() * 0.006);
    if (placed.some(([a, b]) => Math.hypot(a - x, b - y) < u * 2)) continue;
    let [a, b] = world(x, y - 38 * s),
      ok = true;
    for (let m = 0; m < 7; m++)
      for (let n = 0; n < 12; n++)
        if (
          inside(n, m) &&
          Math.abs(n + 0.5 - a) < 1.65 &&
          Math.abs(m + 0.5 - b) < 1.85
        )
          ok = false;
    if (ok) {
      if (placed.length % 2 === 0) freighter(x, y, s * 0.9);
      else palm(x, y, s);
      placed.push([x, y]);
    }
  }
  let [x, y] = project(hole.x, hole.y);
  oval(g, x, y + u * 0.025, u * 0.24, u * 0.205, "#b9ed69");
  oval(g, x, y, u * 0.23, u * 0.19, "#286940");
  oval(g, x, y + 1, u * 0.185, u * 0.147, "#0c3034");
}
function manual() {
  let a = (Number($("#angle").value) * pi) / 180;
  return {
    x: Math.cos(a),
    y: Math.sin(a),
    speed: Math.sqrt(+$("#power").value * 0.01 * 2 * 3.1 * 16),
  };
}
function settings() {
  let a = +$("#angle").value;
  $("#deg").textContent = (a > 0 ? "+" : "") + a + "°";
  $("#pct").textContent = $("#power").value + " %";
  let busy = state !== "ready";
  $("#fire").disabled = $("#angle").disabled = $("#power").disabled = busy;
  $("#tip").textContent = busy
    ? ""
    : index >= 9
      ? "Évite les conteneurs · Attends le bon moment"
      : shots === 0
        ? "Vise le drapeau · Glisse pour tirer ou utilise les réglages"
        : sand(ball.x, ball.y)
          ? "Le sable ralentit la balle"
          : "";
}
function launch() {
  if (state !== "ready") return;
  origin = { ...ball };
  moves.push([
    +$("#angle").value,
    +$("#power").value,
    ...(index >= 9 ? [tick] : []),
  ]);
  let a = manual();
  ball.vx = a.x * a.speed;
  ball.vy = a.y * a.speed;
  state = "rolling";
  $("#count").textContent = ++shots;
  settings();
}
function draw(t) {
  let dt = Math.min(0.05, (t - last) / 1000);
  last = t;
  clock += dt;
  if (!dlg.open) {
    acc += dt;
    while (acc >= 1 / 180) {
      acc -= 1 / 180;
      tick++;
      if (state !== "rolling") continue;
      let s = advance(ball, 1 / 180);
      if (blocked(ball, tick)) {
        ball = { ...origin };
        state = "ready";
        settings();
        $("#tip").textContent =
          "Conteneur touché ! Coup compté, balle replacée.";
        break;
      }
      if (s === "stop") {
        state = "ready";
        settings();
        break;
      }
      if (s === "in") {
        state = "won";
        ball = { ...hole };
        win();
        break;
      }
    }
  }
  c.drawImage(bg, 0, 0, W, H);
  cargoDraw();
  let u = unit,
    [x, y] = project(ball.x, ball.y),
    [hx, hy] = project(hole.x, hole.y);
  line(c, hx, hy, hx + u * 0.48, hy + u * 0.21, "#18392e44", u * 0.06);
  line(c, hx, hy, hx, hy - u * 1.14, "#124143", u * 0.066);
  line(c, hx - 1, hy, hx - 1, hy - u * 1.14, "white", u * 0.035);
  c.fillStyle = "#ff4936";
  c.beginPath();
  c.moveTo(hx, hy - u * 1.14);
  c.lineTo(hx + u * (0.58 + 0.04 * Math.sin(t * 0.004)), hy - u * 0.96);
  c.lineTo(hx, hy - u * 0.75);
  c.fill();
  oval(c, hx, hy - u * 1.15, u * 0.05, u * 0.05, "#ffe068");
  if (state === "ready") {
    let a = manual(),
      b = { ...ball, vx: a.x * a.speed, vy: a.y * a.speed },
      dist = 0;
    for (let i = 0; i < 180; i++) {
      let s = advance(b, 1 / 180);
      if (blocked(b, tick + i + 1)) break;
      dist += Math.hypot(b.vx, b.vy) / 180;
      if (s !== "move" || dist > 3.6) break;
      if (dist > 0.19) {
        let [p, q] = project(b.x, b.y);
        if (
          Math.floor(dist / 0.21) !==
          Math.floor((dist - Math.hypot(b.vx, b.vy) / 180) / 0.21)
        )
          oval(c, p, q, u * 0.043, u * 0.043, "#ffffffed");
      }
    }
    c.strokeStyle = "#ffffffbb";
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(x, y, u * 0.28, u * 0.24, 0, 0, TAU);
    c.stroke();
  }
  if (state !== "won") {
    let r = rad * u;
    oval(c, x + r * 0.23, y + r * 0.25, r * 1.15, r * 0.65, "#14543270");
    let a = c.createRadialGradient(
      x - 0.35 * r,
      y - 0.95 * r,
      0,
      x,
      y - 0.55 * r,
      r,
    );
    a.addColorStop(0, "white");
    a.addColorStop(0.58, "#fff");
    a.addColorStop(1, "#afc8cf");
    oval(c, x, y - 0.55 * r, r, r, a);
  }
  requestAnimationFrame(draw);
}
const dlg = $("dialog");
function panel(title, sub, body, actions) {
  $("#eyebrow").textContent = sub;
  $("h2").textContent = title;
  $("#content").innerHTML = body;
  $(".row").replaceChildren();
  actions.forEach(([text, fn], i) => {
    let b = document.createElement("button");
    b.textContent = text;
    if (!i) b.className = "action";
    b.onclick = () => {
      dlg.close();
      fn();
    };
    $(".row").append(b);
  });
  if (!dlg.open) dlg.showModal();
}
let round = Array(18).fill(null),
  moves = [],
  submitted = "",
  pending = false;
try {
  let data = JSON.parse(localStorage.golfIslandRound);
  if (
    [9, 18].includes(data?.round?.length) &&
    data.round.every((h) => h === null || (Array.isArray(h) && h.length))
  ) {
    round = data.round.concat(Array(18 - data.round.length).fill(null));
    submitted = data.round.length === 18 ? data.submitted || "" : "";
  }
} catch {}
function save() {
  try {
    localStorage.golfIslandRound = JSON.stringify({ round, submitted });
  } catch {}
}
function total() {
  return round.reduce((n, h) => n + (h?.length || 0), 0);
}
function next() {
  return round.findIndex((h) => !h);
}
function newRound() {
  round = Array(18).fill(null);
  submitted = "";
  save();
  load(0);
}
function back() {
  if (state === "won") load(next() < 0 ? 0 : next());
}
function win() {
  if (state !== "won") return;
  bests[index] = Math.min(bests[index] || Infinity, shots);
  try {
    localStorage.orbitGolf = JSON.stringify(bests);
  } catch {}
  if (!round[index]) {
    round[index] = moves.slice();
    save();
  }
  if (next() < 0) {
    league();
    return;
  }
  panel(
    shots === 1
      ? "Trou en un !"
      : shots < maps[index][1]
        ? "Sous le par !"
        : shots === maps[index][1]
          ? "Dans le par !"
          : "Bien joué !",
    maps[index][0],
    "<p>" +
      shots +
      " coup" +
      (shots > 1 ? "s" : "") +
      " · Par " +
      maps[index][1] +
      " · Record " +
      bests[index] +
      "</p><p>Partie en cours · " +
      round.filter(Boolean).length +
      "/18 trous · " +
      total() +
      " coups</p>",
    [
      ["Trou suivant", () => load(next())],
      ["Classement", league],
      ["Rejouer en entraînement", () => load(index)],
    ],
  );
}
function choose() {
  panel(
    "Les îles",
    round.filter(Boolean).length + " / 18 terminés · " + total() + " coups",
    '<div id="list">' +
      maps
        .map(
          ([name, par], i) =>
            (i === 9
              ? '<strong style="grid-column:1/-1">10 – 18 · Conteneurs mobiles</strong>'
              : "") +
            '<button data-map="' +
            i +
            '" class="' +
            (i === index ? "current" : "") +
            '"><b>' +
            (i + 1) +
            (round[i] ? " ✓" : "") +
            "</b>" +
            name +
            "<small>Par " +
            par +
            (bests[i] ? " · ★ " + bests[i] : "") +
            "</small></button>",
        )
        .join("") +
      '</div><p class="note">Le premier résultat de chaque trou compte pour la partie. Les essais suivants servent à l’entraînement. ★ Record sur cet appareil.</p>',
    [
      ["Retour", back],
      ["Classement", league],
    ],
  );
  document.querySelectorAll("[data-map]").forEach(
    (b) =>
      (b.onclick = () => {
        dlg.close();
        load(+b.dataset.map);
      }),
  );
}
function restartRound() {
  panel(
    "Nouvelle partie ?",
    "18 trous",
    "<p>La carte de score actuelle sera effacée. Les records publiés et personnels seront conservés.</p>",
    [
      ["Recommencer", newRound],
      ["Annuler", league],
    ],
  );
}
function league() {
  let done = next() < 0;
  panel(
    "Classement",
    "Top 50 · 18 trous · Le moins de coups gagne",
    '<div class="card">' +
      round
        .map(
          (h, i) =>
            "<div>" + (i + 1) + "<b>" + (h ? h.length : "–") + "</b></div>",
        )
        .join("") +
      "</div><strong>" +
      total() +
      " coups · " +
      round.filter(Boolean).length +
      "/18 trous</strong>" +
      (done && !submitted
        ? '<form id="post"><label for="pseudo">Ton pseudo</label><input id="pseudo" maxlength="20" required placeholder="Ex. Camille" autocomplete="off"><small>Ton pseudo et tes scores seront publics. Utilise un surnom.</small><button class="action" id="send">Publier mon score</button></form>'
        : "") +
      '<p id="feedback" role="status" class="note"></p><div id="leaders"></div><p class="note">Un seul record par pseudo, sans compte. Choisis un pseudo distinct pour éviter les doublons.</p>',
    [
      [done ? "Nouvelle partie" : "Retour au jeu", done ? restartRound : back],
      ["Actualiser", league],
      ["Parcours", choose],
      ...(done ? [] : [["Nouvelle partie", restartRound]]),
    ],
  );
  let msg = $("#feedback"),
    list = $("#leaders"),
    form = $("#post");
  msg.textContent = submitted
    ? "Score publié sous le pseudo " + submitted
    : done
      ? ""
      : "Termine les dix-huit trous pour publier ton total.";
  async function refresh() {
    list.textContent = "Chargement…";
    try {
      let res = await fetch("/scores", { cache: "no-store" });
      if (!res.ok) throw Error();
      let data = await res.json();
      list.replaceChildren();
      if (!data.length) list.textContent = "Aucun score publié pour le moment.";
      data.forEach(({ name, total, holes }, i) => {
        let item = document.createElement("details"),
          head = document.createElement("summary"),
          detail = document.createElement("small");
        head.textContent = i + 1 + ".  " + name + " · " + total + " coups";
        detail.textContent = "Trous 1 à 18   ·   " + holes.join(" / ");
        item.append(head, detail);
        list.append(item);
      });
    } catch {
      list.textContent = "Classement indisponible. Réessaie dans un instant.";
    }
  }
  refresh();
  if (form)
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (pending) return;
      let name = $("#pseudo").value.trim().normalize("NFC"),
        thisRound = round;
      if (!validName(name)) {
        msg.textContent =
          "Utilise 1 à 20 caractères en commençant par une lettre ou un chiffre.";
        return;
      }
      pending = true;
      let send = $("#send");
      send.disabled = true;
      msg.textContent = "Vérification des tirs…";
      try {
        let res = await fetch("/scores", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, round }),
        });
        if (!res.ok) throw Error();
        let result = await res.json();
        if (round !== thisRound) return;
        submitted = name;
        save();
        form.remove();
        msg.textContent =
          "Score enregistré · Record de " +
          name +
          " : " +
          result.best +
          " coups";
        refresh();
      } catch {
        msg.textContent =
          "Envoi impossible. Ta partie est conservée sur cet appareil. Réessaie.";
      } finally {
        pending = false;
        send.disabled = false;
      }
    };
}
$("#trophy").onclick = league;
dlg.oncancel = (e) => {
  if (state === "won") {
    e.preventDefault();
    dlg.close();
    back();
  }
};
$("#maps").onclick = choose;
$("#restart").onclick = () => load(index);
$("#help").onclick = () =>
  panel(
    "Comment jouer",
    "Mini golf",
    "<p>Fais glisser la souris ou le doigt vers ta cible et relâche. Plus le geste est long, plus la balle va loin.</p><p>Tu peux aussi cliquer sur la piste pour viser, régler la puissance puis appuyer sur Tirer. À 0°, tu vises vers la droite en paysage ou vers le haut en portrait.</p><p>À partir du trou 10, attends que les conteneurs dégagent la voie. Un contact annule le déplacement et compte un coup.</p><p>Utilise les rebonds sur le bois. Le sable freine la balle et un tir trop rapide peut passer au-dessus du trou. Termine chaque carte en un minimum de coups.</p>",
    [["Jouer", () => {}]],
  );
$("#angle").oninput = $("#power").oninput = settings;
$("#fire").onclick = launch;
cv.onpointerdown = (e) => {
  if (state !== "ready" || e.button !== 0 || drag) return;
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
  cv.setPointerCapture(e.pointerId);
};
function aim(e) {
  let [x, y] = world(e.clientX, e.clientY),
    [a, b] = world(drag.x, drag.y),
    len = Math.hypot(x - a, y - b),
    moved = Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8;
  if (!moved) {
    a = ball.x;
    b = ball.y;
  } else $("#power").value = Math.min(100, Math.max(1, Math.round(len * 25)));
  $("#angle").value = Math.round((Math.atan2(y - b, x - a) * 180) / pi);
  settings();
  return moved;
}
cv.onpointermove = (e) => {
  if (drag?.id === e.pointerId) aim(e);
};
cv.onpointerup = (e) => {
  if (drag?.id !== e.pointerId) return;
  let fire = aim(e);
  drag = null;
  if (fire) launch();
};
cv.onpointercancel = () => (drag = null);
onresize = resize;
load(next() < 0 ? 0 : next());
if (next() < 0) league();
requestAnimationFrame(draw);
