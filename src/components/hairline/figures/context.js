/**
 * Context: a stack of four knowledge slabs, each carrying what it holds on
 * its top: ruled lines for docs, a grid of dots for data, three tiles for
 * files, and linked nodes for the graph. The pointer's x spreads the stack
 * apart; its height picks a layer, which takes the bright edge while the slabs
 * above it lift clear so its top can be read. At rest the stack is a little
 * apart and open at data. The slider is how far the slabs above the pick lift.
 *
 * The pattern: scrub and pick. A spring per slab for its height, the gap read
 * from the pointer's x, and the pick read from each slab's target height on
 * screen, never from where the slabs are now.
 */
import HL from '../kernel';

const {
  Cam, fit, proj, facing, rings, rrect, prism, ringAt, poly, seg, clamp, lerp,
  spring, stepS, mk, solid, put, flatDot, place, register, pointer, disposer,
} = HL;

const W = 36, D = 26, T = 3, N = 4, GMIN = 4, GMAX = 13, REST_GAP = 8, REST_PICK = 1, OMAX = 20;
const NAMES = ["docs", "data", "files", "graph"];
const NODES = [[-22, -10], [0, -16], [20, 4], [-6, 14]];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let lift = value;

  // Zoom set so this figure fills its card about as much as the other enterprise figures do
  const C = Cam(45, 0.5, 3.05);
  fit(C, [[-W, -D, 0], [W, D, 0], [-W, D, 0], [W, -D, 0], [-W, -D, (N - 1) * GMAX + OMAX + T]], 200, 166);
  const P = proj(C), front = facing(C);
  const [ring, inner] = rings(-W, -D, W, D, 7, 1.6);

  const g = mk("g", {}, svg);
  // bottom to top, each slab then what lies on it, so a slab covers the layer under it
  const slabs = NAMES.map((name, i) => {
    const el = solid(g), marks = mk("path", { class: "nf lo" }, g);
    const dots = i === 1 ? Array.from({ length: 15 }, () => flatDot(g, C, 1.1, "dot off"))
      : i === 3 ? NODES.map(() => flatDot(g, C, 1.5, "dot m")) : [];
    return { i, name, el, marks, dots, sp: spring(0, { eps: 0.03 }), last: NaN };
  });

  /** What slab i holds, drawn on its top at height top. */
  function drawMarks(s, top) {
    const at = (x, y) => P(x, y, top);
    if (s.i === 0) s.marks.setAttribute("d", [0, 1, 2, 3, 4].map((k) => seg(at(-26, -16 + k * 8), at(k % 2 ? 10 : 24, -16 + k * 8))).join(""));
    if (s.i === 1) s.dots.forEach((el, k) => place(el, at(-24 + (k % 5) * 12, -12 + Math.floor(k / 5) * 12)));
    if (s.i === 2) s.marks.setAttribute("d", [0, 1, 2].map((k) => poly(ringAt(P, rrect(-28 + k * 20, -16, -14 + k * 20, 16, 2.5, 4), top))).join(""));
    if (s.i === 3) {
      s.dots.forEach((el, k) => place(el, at(...NODES[k])));
      s.marks.setAttribute("d", [[0, 1], [1, 2], [2, 3], [3, 0], [1, 3]].map(([a, b]) => seg(at(...NODES[a]), at(...NODES[b]))).join(""));
    }
  }

  const B = register(stage, (dt) => {
    let moving = false;
    for (const s of slabs) {
      if (stepS(s.sp, dt)) moving = true;
      if (s.sp.x === s.last) continue;
      s.last = s.sp.x;
      put(s.el, prism(P, front, ring, inner, s.sp.x, s.sp.x + T));
      drawMarks(s, s.sp.x + T);
    }
    return moving;
  });
  bag.add(B.unregister);

  let gap = REST_GAP, pick = -1;
  /** Sends every slab to its height for this gap and pick: the slabs above the pick lift clear of it. */
  function retarget() {
    const p = pick >= 0 ? pick : REST_PICK, open = pick >= 0 ? lift : lift * 0.55;
    slabs.forEach((s) => {
      s.sp.t = s.i * gap + (s.i > p ? open : 0);
      s.el.sil.classList.toggle("hi", s.i === p);
    });
    read.textContent = pick < 0 ? "rest" : NAMES[pick];
    B.wake();
  }

  // the stack's left and right edges on screen, where the pointer's x runs from closed to spread
  const xl = P(-W, D, 0)[0], xr = P(W, -D, 0)[0];
  /** The slab whose target top, at this gap, is nearest the pointer's height on screen. */
  function pickAt(sy) {
    let best = 0, bd = Infinity;
    for (let i = 0; i < N; i++) { const d = Math.abs(sy - P(0, 0, i * gap + T)[1]); if (d < bd) { bd = d; best = i; } }
    return best;
  }

  function move([sx, sy]) {
    if (sx < xl - 10 || sx > xr + 10) { leave(); return; }
    gap = lerp(GMIN, GMAX, clamp((sx - xl) / (xr - xl), 0, 1));
    pick = pickAt(sy);
    retarget();
  }
  function leave() { gap = REST_GAP; pick = -1; retarget(); }

  retarget();
  bag.add(pointer(stage, { move, leave }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { lift = clamp(v, 0, OMAX); retarget(); },
    destroy: bag.dispose,
  };
}

const context = {
  name: "context",
  means: "A stack of knowledge layers: the pointer's x spreads it, its height picks a layer, and the layers above lift so it can be read.",
  rules: [1, 3, 4, 5],
  range: [8, 14, 20],
  tour: [[110, 215], [295, 110], [200, 196], null],
  mount,
};

export default context;
