/**
 * Burst: your own server cabinet stands on a floor plate inside a dashed
 * boundary, and its twin floats up on a cloud. Four workloads are blades.
 * The pointer's x sets how many of them run in the cloud: each blade that
 * goes slides out of your cabinet, arcs across and slides into the same slot
 * of the cloud's, top blade first; moving back brings them home in turn.
 * The blade that moved last takes the bright edge. At rest the load is split,
 * two and two. The slider is how high a blade arcs on its way across.
 *
 * The pattern: discrete items driven by one scrubbed number. A long tween per
 * blade carries it along a three-part path (out, across, in), the stagger
 * follows the order they go in, and the pick reads the pointer's screen x.
 */

import HL from '../kernel';
const {
  Cam, fit, proj, facing, rings, rrect, prism, ringAt, poly, seg, clamp, lerp,
  tween, tset, tval, tdone, mk, solid, put, flatDot, place, register, pointer, disposer,
} = HL;

const N = 5, W = 14, D = 12, BT = 4.4, PITCH = 6.4, BASE = 4, LIP = 2, OUT = 14;
const H = BASE + N * PITCH + 2, AX = -36, BX = 36, CZ = 34, TRIP = 1300, STEP = 260, REST_N = 2;
// the cloud's puffs round the floating cabinet's base: centre, radius, bottom and top, back to front
const BACK_PUFFS = [[BX - 6, -17, 14, CZ - 3, CZ], [BX + 19, -8, 14, CZ - 3, CZ], [BX - 23, -3, 12, CZ - 3, CZ]];
const FRONT_PUFFS = [[BX - 16, 15, 12, CZ - 3, CZ + 1], [BX + 6, 19, 15, CZ - 3, CZ + 1], [BX + 26, 9, 11, CZ - 3, CZ + 1]];
/** Moves a ring made round the origin to (x, y). */
const at = (ring, x, y) => ring.map((q) => ({ ...q, u: q.u + x, v: q.v + y }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let arc = value;

  // Zoom set so this figure fills its card about as much as the other enterprise figures do
  const C = Cam(45, 0.5, 2.4);
  fit(C, [[AX - W - 14, -D - 10, 0], [AX - W - 14, D + OUT + 8, 0], [BX + W + 8, -D - 6, CZ + H + 3], [BX + 37, 30, CZ - 5], [AX + W + 14, D + OUT + 8, 0]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // your floor, its boundary drawn on it, and your cabinet's body
  put(solid(g), prism(P, front, ...rings(AX - W - 14, -D - 10, AX + W + 14, D + OUT + 8, 8, 2), -3, 0));
  mk("path", { d: poly(ringAt(P, rrect(AX - W - 9, -D - 5, AX + W + 9, D + OUT + 3, 6, 6), 0)), class: "nf dash" }, g);
  put(solid(g), prism(P, front, ...rings(AX - W - 3, -D, AX + W + 3, D, 3, 1.2), 0, H));
  // the cloud's shadow on the ground, so the cabinet on it reads as floating
  mk("path", { d: poly(ringAt(P, rrect(BX - 30, -24, BX + 32, 28, 22, 10), 0)), class: "nf dash" }, g);
  /** One puff of cloud: a rounded disc centred on (x, y) with radius r, from z0 up to z1. */
  const puff = ([x, y, r, z0, z1]) => put(solid(g), prism(P, front, at(rrect(-r, -r, r, r, r, 12), x, y), at(rrect(-r + 1.6, -r + 1.6, r - 1.6, r - 1.6, r - 1.6, 12), x, y), z0, z1));
  // the cloud's back puffs, the cabinet standing in it, then the puffs in front of its base
  BACK_PUFFS.forEach(puff);
  put(solid(g), prism(P, front, ...rings(BX - W - 3, -D, BX + W + 3, D, 3, 1.2), CZ, CZ + H));
  FRONT_PUFFS.forEach(puff);
  // an empty bay shows as a slot line across each cabinet's face; a blade at home covers its own
  const slots = [];
  for (let k = 0; k < N; k++) {
    const zm = BASE + k * PITCH + BT / 2;
    slots.push(seg(P(AX - W + 2, D, zm), P(AX + W - 2, D, zm)), seg(P(BX - W + 2, D, CZ + zm), P(BX + W - 2, D, CZ + zm)));
  }
  mk("path", { d: slots.join(""), class: "nf lo" }, g);

  // blades at home sit under the caps; a blade on its way across is lifted into the group above them
  const docked = mk("g", {}, g);
  const caps = mk("g", {}, g);
  put(solid(caps), prism(P, front, ...rings(AX - W - 4, -D - 1, AX + W + 4, D + 1, 3.4, 1.2), H, H + 3));
  put(solid(caps), prism(P, front, ...rings(BX - W - 4, -D - 1, BX + W + 4, D + 1, 3.4, 1.2), CZ + H, CZ + H + 3));
  const flying = mk("g", {}, g);

  // the top REST_N blades start in the cloud, so the rest pose is already split
  const blades = Array.from({ length: N }, (_, k) => {
    const el = solid(docked), marks = mk("path", { class: "nf lo" }, el.g), led = flatDot(el.g, C, 1.1, "dot off");
    return { k, el, marks, led, t: tween(k >= N - REST_N ? 1 : 0, TRIP), last: NaN };
  });

  /** Where blade b is when its trip is t done: sliding out of your cabinet, arcing across, then sliding into the cloud's. */
  function spot(b, t) {
    const za = BASE + b.k * PITCH, zb = CZ + za;
    if (t < 0.3) return [AX, za, OUT * (t / 0.3)];
    if (t > 0.7) return [BX, zb, OUT * (1 - (t - 0.7) / 0.3)];
    const f = (t - 0.3) / 0.4;
    return [lerp(AX, BX, f), lerp(za, zb, f) + arc * Math.sin(Math.PI * f), OUT];
  }

  function drawBlade(b, t) {
    if (t === b.last) return;
    b.last = t;
    const [x, z, o] = spot(b, t), yf = D + LIP + o, zm = z + BT / 2;
    put(b.el, prism(P, front, ...rings(x - W, D - 6, x + W, yf, 1.4, 0.7), z, z + BT));
    b.marks.setAttribute("d", seg(P(x - 4, yf, zm), P(x + 9, yf, zm)));
    place(b.led, P(x - W + 4, yf, zm));
    // a blade fully home in either cabinet goes back under the caps
    const home = t === 0 || t === 1;
    if ((b.el.g.parentNode === flying) === home) (home ? docked : flying).appendChild(b.el.g);
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const b of blades) { drawBlade(b, tval(b.t, now)); if (!tdone(b.t, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  /** Gives blade lit the bright edge and its light, and takes them from the others. */
  function light(lit) {
    blades.forEach((b) => { b.el.sil.classList.toggle("hi", b === lit); b.led.setAttribute("class", b === lit ? "dot" : "dot off"); });
  }

  let count = REST_N;
  /** Runs the top n blades in the cloud. The ones that change sides go one after another, in the order a stack would. */
  function runInCloud(n) {
    if (n === count) return;
    const now = performance.now(), up = n > count;
    // going up sends the top blade first; coming back brings the lowest one in the cloud home first
    const crossing = up ? blades.slice(N - n, N - count).reverse() : blades.slice(N - count, N - n);
    crossing.forEach((b, i) => { tset(b.t, up ? 1 : 0, now, i * STEP); b.last = NaN; });
    light(crossing[crossing.length - 1]);
    count = n;
    B.wake();
  }

  // your cabinet and the cloud's on screen: the pointer's x between them is the share in the cloud
  const xl = P(AX, D, 0)[0], xr = P(BX, D, CZ)[0];
  function move([sx]) {
    runInCloud(Math.round(clamp((sx - xl) / (xr - xl), 0, 1) * N));
    read.textContent = "cloud " + count + "/" + N;
  }
  function leave() { runInCloud(REST_N); read.textContent = "rest"; }

  light(blades[N - REST_N]);
  leave();
  B.wake();
  bag.add(pointer(stage, { move, leave }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { arc = clamp(v, 0, 24); blades.forEach((b) => { b.last = NaN; }); B.wake(); },
    destroy: bag.dispose,
  };
}

const hybrid = {
  name: "hybrid",
  means: "Your own rack and its twin on a cloud: the pointer's x sends workloads across one by one, and back.",
  rules: [1, 2, 3, 5],
  range: [0, 10, 20],
  tour: [[132, 192], [266, 184], [205, 188], null],
  mount,
};

export default hybrid;
