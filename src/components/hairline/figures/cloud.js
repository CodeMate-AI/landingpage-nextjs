/**
 * Elastic: a server cabinet floats on a cloud, its shadow dashed on the
 * ground far below, no floor and no boundary. The pointer's height sets its
 * capacity: the cabinet grows taller and each new blade appears as the cap
 * rises past its bay, thin at first, then whole; lower the pointer and it
 * shrinks back. The newest blade takes the bright edge and stands a little
 * out. At rest four blades run. The slider is how far the newest one stands
 * out.
 *
 * The pattern: scrub. One spring for the cabinet's height, every blade read
 * from it, a tween per blade for standing out, and a pick on the pointer's
 * screen y, which the growing cabinet cannot move.
 */

import HL from '../kernel';
const {
  Cam, fit, proj, facing, rings, rrect, prism, ringAt, poly, seg, clamp,
  spring, stepS, tween, tset, tval, tdone, mk, solid, put, flatDot, place, register, pointer, disposer,
} = HL;

const N = 8, MIN = 2, REST_N = 4, W = 16, D = 12, BT = 4.4, PITCH = 6.4, BASE = 3, LIP = 2, GROUND = -22;
// the cloud's puffs round the cabinet's base: centre, radius, bottom and top; the back ones, then the front ones
const BACK_PUFFS = [[-8, -18, 14, -3, 0], [17, -11, 13, -3, 0], [-24, -3, 11, -3, 0]];
const FRONT_PUFFS = [[-16, 15, 12, -3, 1], [7, 19, 15, -3, 1], [25, 8, 10, -3, 1]];
/** Moves a ring made round the origin to (x, y). */
const at = (ring, x, y) => ring.map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
/** The top of the cabinet's body when it holds n blades. */
const topFor = (n) => BASE + n * PITCH + 1;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let pop = value;

  // Zoom set so this figure fills its card about as much as the other enterprise figures do
  const C = Cam(45, 0.5, 2.8);
  fit(C, [[-36, -32, GROUND], [36, 30, GROUND], [-36, 30, GROUND], [36, -30, 0], [-W - 4, -D - 1, topFor(N) + 3], [W + 4, D + 1, topFor(N) + 3]], 200, 160);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // the cloud's shadow on the ground, so the cabinet on it reads as floating
  mk("path", { d: poly(ringAt(P, rrect(-32, -30, 34, 30, 24, 10), GROUND)), class: "nf dash" }, g);
  /** One puff of cloud: a rounded disc centred on (x, y) with radius r, from z0 up to z1. */
  const puff = ([x, y, r, z0, z1]) => put(solid(g), prism(P, front, at(rrect(-r, -r, r, r, r, 12), x, y), at(rrect(-r + 1.6, -r + 1.6, r - 1.6, r - 1.6, r - 1.6, 12), x, y), z0, z1));
  BACK_PUFFS.forEach(puff);
  const body = solid(g);
  FRONT_PUFFS.forEach(puff);
  const blades = Array.from({ length: N }, (_, k) => {
    const el = solid(g), marks = mk("path", { class: "nf lo" }, g), led = flatDot(g, C, 1.1, "dot off");
    return { k, z0: BASE + k * PITCH, el, marks, led, out: tween(0), last: "" };
  });
  const cap = solid(g);

  const top = spring(topFor(REST_N), { eps: 0.02 });
  let lit = -1;

  /** Blade b under a body whose top is at t: as thick as the room above its bay allows, standing out by o. */
  function drawBlade(b, t, o) {
    const thick = clamp(t - 1 - b.z0, 0, BT), key = thick.toFixed(2) + "/" + o.toFixed(2);
    if (key === b.last) return;
    b.last = key;
    if (thick < 0.3) {
      put(b.el, { sil: "", crease: "" });
      b.marks.setAttribute("d", "");
      // A blade with no room yet hides its LED, so no stray dot floats above the cap
      b.led.setAttribute("visibility", "hidden");
      return;
    }
    const yf = D + LIP + o, zm = b.z0 + thick / 2;
    put(b.el, prism(P, front, ...rings(-W, D - 6, W, yf, 1.4, 0.7), b.z0, b.z0 + thick));
    b.marks.setAttribute("d", seg(P(-5, yf, zm), P(9, yf, zm)));
    place(b.led, P(-W + 4, yf, zm));
    // A blade that has room shows its LED again
    b.led.setAttribute("visibility", "visible");
  }

  function draw(now) {
    const t = top.x;
    put(body, prism(P, front, ...rings(-W - 3, -D, W + 3, D, 3, 1.2), 0, t));
    put(cap, prism(P, front, ...rings(-W - 4, -D - 1, W + 4, D + 1, 3.4, 1.2), t, t + 3));
    // the newest blade is the highest one the cap has fully passed
    const newest = clamp(Math.floor((t - 1 - BASE - BT) / PITCH), 0, N - 1);
    if (newest !== lit) {
      blades.forEach((b) => {
        tset(b.out, b.k === newest ? pop : 0, now, 0);
        b.el.sil.classList.toggle("hi", b.k === newest);
        b.led.setAttribute("class", b.k === newest ? "dot" : "dot off");
      });
      lit = newest;
    }
    let moving = false;
    for (const b of blades) { drawBlade(b, t, tval(b.out, now)); if (!tdone(b.out, now)) moving = true; }
    return moving;
  }

  const B = register(stage, (dt, now) => { const m = stepS(top, dt); return draw(now) || m; });
  bag.add(B.unregister);

  // the bays' heights on screen: the pointer's height between the lowest and the highest sets how many blades run
  const yLow = P(0, D, topFor(MIN))[1], yHigh = P(0, D, topFor(N))[1];
  function move([, sy]) {
    const n = MIN + Math.round(clamp((yLow - sy) / (yLow - yHigh), 0, 1) * (N - MIN));
    top.t = topFor(n);
    read.textContent = n + " nodes";
    B.wake();
  }
  function leave() { top.t = topFor(REST_N); read.textContent = "rest"; B.wake(); }

  leave();
  draw(performance.now());
  bag.add(pointer(stage, { move, leave }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { pop = clamp(v, 0, 12); lit = -1; B.wake(); },
    destroy: bag.dispose,
  };
}

const cloud = {
  name: "cloud",
  means: "A rack floating on a cloud grows with demand: the pointer's height sets how many blades run, and the newest stands out.",
  rules: [1, 3, 4, 5],
  range: [0, 5, 10],
  tour: [[180, 170], [180, 72], [180, 128], null],
  mount,
};

export default cloud;
