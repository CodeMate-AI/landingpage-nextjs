/**
 * Rack: a server cabinet of six blades standing on a floor plate, a dashed
 * boundary drawn round it on the plate: the machines are inside your own
 * walls. Each blade has a handle and a status light on its face. The blade
 * under the pointer slides out of the cabinet and takes the bright edge; its
 * neighbours slide out less, staggered from it, the farther the less. At rest
 * one blade is half out. The slider is how far the chosen blade slides out.
 *
 * The pattern: discrete items. Tweens, a stagger by distance, a falloff that
 * reaches zero two blades away, and a hit test on each blade's resting face
 * on screen, so a blade sliding out cannot flip the choice.
 */

import HL from '../kernel';
const {
  Cam, fit, proj, facing, rings, rrect, prism, ringAt, poly, seg, clamp,
  tween, tset, tval, tdone, mk, solid, put, flatDot, place, register, pointer, disposer,
} = HL;

const N = 6, W = 22, D = 16, BT = 4.4, PITCH = 6.4, BASE = 4, LIP = 2, STEP = 50, REST_I = 3, OMAX = 26;
const H = BASE + N * PITCH + 2;
// share of the chosen blade's slide for blades 0, 1 and 2 away from it
const FALL = [1, 0.42, 0.14];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;

  // Zoom set so this figure fills its card about as much as the other enterprise figures do
  const C = Cam(45, 0.5, 2.48);
  fit(C, [[-W - 16, -D - 14, 0], [W + 16, D + OMAX + 10, 0], [-W - 16, D + OMAX + 10, 0], [W + 16, -D - 14, 0], [-W, -D, H + 3]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // the floor plate, then the boundary drawn on it: a guide, so it is painted before what stands inside it
  put(solid(g), prism(P, front, ...rings(-W - 16, -D - 14, W + 16, D + OMAX + 10, 8, 2), -3, 0));
  mk("path", { d: poly(ringAt(P, rrect(-W - 10, -D - 8, W + 10, D + OMAX + 4, 6, 6), 0)), class: "nf dash" }, g);
  // the cabinet: its body, then a top cap that overhangs it a little
  put(solid(g), prism(P, front, ...rings(-W - 3, -D, W + 3, D, 3, 1.2), 0, H));

  const blades = Array.from({ length: N }, (_, i) => {
    const el = solid(g), marks = mk("path", { class: "nf lo" }, g), led = flatDot(g, C, 1.1, "dot off");
    return { i, z0: BASE + i * PITCH, el, marks, led, out: tween(0), last: NaN };
  });
  put(solid(g), prism(P, front, ...rings(-W - 4, -D - 1, W + 4, D + 1, 3.4, 1.2), H, H + 3));

  /** Blade b slid out by o: a slab from inside the cabinet to its face, a handle across the face and a light at its left. */
  function drawBlade(b, o) {
    if (o === b.last) return;
    b.last = o;
    const yf = D + LIP + o, z = b.z0, zm = z + BT / 2;
    put(b.el, prism(P, front, ...rings(-W, D - 6, W, yf, 1.4, 0.7), z, z + BT));
    b.marks.setAttribute("d", seg(P(-6, yf, zm), P(10, yf, zm)));
    place(b.led, P(-W + 4, yf, zm));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const b of blades) { drawBlade(b, tval(b.out, now)); if (!tdone(b.out, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  // hit targets: each blade's resting face on screen; they never move
  const faces = blades.map((b) => P(0, D + LIP, b.z0 + BT / 2));
  const xl = P(-W, D + OMAX, 0)[0] - 10, xr = P(W, D, 0)[0] + 10;
  /** The blade whose resting face is nearest the pointer's height, while the pointer is over the rack; -1 elsewhere. */
  function hit([sx, sy]) {
    if (sx < xl || sx > xr || sy < faces[N - 1][1] - 16 || sy > faces[0][1] + 16) return -1;
    let best = 0;
    faces.forEach(([, fy], k) => { if (Math.abs(sy - fy) < Math.abs(sy - faces[best][1])) best = k; });
    return best;
  }

  let act = null;
  /** Slides blade a out (-1 the rest pose's, half way); its neighbours follow less, staggered outwards from it. */
  function setActive(a, force) {
    if (a === act && !force) return;
    const now = performance.now(), on = a >= 0 ? a : REST_I, full = a >= 0 ? reach : reach * 0.5;
    act = a;
    blades.forEach((b) => {
      const k = Math.abs(b.i - on);
      tset(b.out, a >= 0 ? full * (FALL[k] || 0) : k === 0 ? full : 0, now, k * STEP);
      b.last = NaN;
      b.el.sil.classList.toggle("hi", k === 0);
      b.led.setAttribute("class", k === 0 ? "dot" : "dot off");
    });
    read.textContent = a < 0 ? "rest" : "blade " + (N - a);
    B.wake();
  }

  setActive(-1);
  bag.add(pointer(stage, { move: (pt) => setActive(hit(pt)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { reach = clamp(v, 0, OMAX); setActive(act, true); },
    destroy: bag.dispose,
  };
}

const rack = {
  name: "rack",
  means: "A server rack inside your own boundary: the blade under the pointer slides out, its neighbours follow less.",
  rules: [1, 2, 3, 5],
  range: [10, 18, 26],
  tour: [[189, 138], [189, 190], [189, 163], null],
  mount,
};

export default rack;
