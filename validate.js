import { createCourse } from "./public/course.js";
const pi = Math.PI;
export function validate(round) {
  if (!Array.isArray(round) || round.length !== 18) return null;
  let holes = [];
  for (let i = 0; i < 18; i++) {
    let moves = round[i];
    if (!Array.isArray(moves) || !moves.length || moves.length > 500)
      return null;
    let { ball, advance, blocked } = createCourse(i);
    for (let j = 0; j < moves.length; j++) {
      let m = moves[j];
      if (
        !Array.isArray(m) ||
        m.length !== (i < 9 ? 2 : 3) ||
        (i >= 9 && (m[2] < 0 || m[2] > 2147483647)) ||
        !m.every(Number.isInteger) ||
        Math.abs(m[0]) > 180 ||
        m[1] < 1 ||
        m[1] > 100
      )
        return null;
      let start = { ...ball },
        time = m[2] || 0;
      let a = (m[0] * pi) / 180,
        s = Math.sqrt(m[1] * 0.01 * 2 * 3.1 * 16);
      ball.vx = Math.cos(a) * s;
      ball.vy = Math.sin(a) * s;
      let result;
      do {
        result = advance(ball, 1 / 180);
        if (blocked(ball, ++time)) {
          ball = start;
          result = "hit";
        }
      } while (result === "move");
      if ((result === "in") !== (j === moves.length - 1)) return null;
    }
    holes.push(moves.length);
  }
  return holes;
}
