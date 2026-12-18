/**
 * Approve: a belt running between two hoods, crates queued on it at a
 * barrier gate, a boom across the belt and a lamp on its post. The pointer on
 * the gate approves: the boom swings up and the lamp lights, the crate held at
 * the gate rides through, and the queue moves up one place behind it, staggered
 * back from the gate; when the pointer leaves, the boom comes down on the next crate. Crates leave
 * into the far hood and new ones come out of the near one. At rest three
 * crates wait, the one at the gate bright, and one approved crate is through.
 * The slider is the queue's stagger, in ms.
 *
 * The pattern: discrete items. Tweens for each crate's place and the boom,
 * a stagger by distance from the gate, and a hit test on the gate's resting
 * centre on screen, which never moves.
 */
import HL from '../kernel';

const {
  Cam, fit, proj, facing, rings, rrect, prism, poly, seg, rad, clamp,
  tween, tset, tval, tdone, mk, solid, put, flatDot, place, register, pointer, disposer,
} = HL;

const BW = 10, BH = 3, CW = 6, CH = 11, G = 4, PY = 14, BOOM_Z = 15, BOOM_L = 28, UP = 82;
// the places a crate can be along the belt: inside the in hood, three in the queue, through the gate, inside the out hood
const SLOTS = [-62, -38, -22, -6, 26, 62];
const HELD = 3, HOOD_IN = [-76, -50], HOOD_OUT = [50, 76], HOOD_H = 20;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  // Zoom set so this figure fills its card about as much as the other enterprise figures do
  const C = Cam(45, 0.5, 2.42);
  fit(C, [[HOOD_IN[0], -PY - 2, 0], [HOOD_OUT[1], PY + 2, 0], [HOOD_IN[0], PY + 2, 0], [HOOD_OUT[1], -PY - 2, 0], [G, -PY, BOOM_Z + BOOM_L]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // the belt, with slats across it, under everything
  put(solid(g), prism(P, front, ...rings(-74, -BW, 74, BW, 3, 1), 0, BH));
  mk("path", { d: [-42, -30, -18, 14, 38].map((x) => seg(P(x, -BW + 2, BH), P(x, BW - 2, BH))).join(""), class: "nf lo" }, g);
  // anchors in paint order: crates hidden in the in hood, the in hood, the queue, the gate's far post and boom, crates in the gate, its near post, crates through, the out hood
  const anchor = () => mk("g", {}, g);
  const hood = (x0, x1) => { const s = solid(g); put(s, prism(P, front, ...rings(x0, -PY, x1, PY, 4, 1.4), 0, HOOD_H)); return s; };
  const aHidden = anchor();
  hood(...HOOD_IN);
  // the in hood's mouth, on the face the crates come out of
  mk("path", { d: poly(rrect(-BW + 1, BH, BW - 1, BH + CH + 3, 3, 5).map((q) => P(HOOD_IN[1], q.u, q.v))), class: "nf lo" }, g);
  const aQueue = anchor();
  put(solid(g), prism(P, front, ...rings(G - 2.2, -PY - 2.2, G + 2.2, -PY + 2.2, 2.2, 0.7), 0, BOOM_Z + 2));
  const lamp = flatDot(g, C, 1.3, "dot off");
  place(lamp, P(G, -PY, BOOM_Z + 2));
  const boomBack = mk("path", { class: "lo" }, g), boom = mk("path", {}, g);
  const aGate = anchor();
  put(solid(g), prism(P, front, ...rings(G - 2, PY - 2, G + 2, PY + 2, 2, 0.6), 0, BOOM_Z - 1));
  const aThrough = anchor();
  hood(...HOOD_OUT);

  const crates = SLOTS.slice(0, 5).map((x, k) => ({ slot: k, s: tween(x), el: null, strap: null, last: NaN, bucket: null }));
  for (const c of crates) { c.grp = mk("g", {}, g); c.el = solid(c.grp); c.strap = mk("path", { class: "nf lo" }, c.grp); }
  const swing = tween(0);
  let passed = 0, over = false, open = false;

  /** Where a crate at x is painted: hidden in the in hood, in the queue, in the gate, or through it. */
  const bucketOf = (x) => (x + CW < HOOD_IN[1] ? aHidden : x < G ? aQueue : x < G + PY ? aGate : aThrough);

  function drawCrate(c, x) {
    if (x === c.last) return;
    c.last = x;
    put(c.el, prism(P, front, ...rings(x - CW, -CW, x + CW, CW, 2.2, 1), BH, BH + CH));
    c.strap.setAttribute("d", seg(P(x, -CW + 1.6, BH + CH), P(x, CW - 1.6, BH + CH)));
  }
  /** The boom at angle th, as a thin plate swung up round its pivot on the far post, and its thickness behind it. */
  function drawBoom(th) {
    const c = Math.cos(rad(th)), s = Math.sin(rad(th));
    const arm = (dz) => poly(rrect(0, -1.3, BOOM_L, 1.3, 1.3, 4).map((q) => P(G + q.v, -PY + q.u * c, BOOM_Z + dz + q.u * s)));
    boomBack.setAttribute("d", arm(-1.4));
    boom.setAttribute("d", arm(0));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false, order = false;
    const xs = crates.map((c) => tval(c.s, now));
    crates.forEach((c, k) => {
      if (!tdone(c.s, now)) moving = true;
      // a crate that has gone into the out hood comes back out of the in hood, unseen inside both
      else if (c.slot === SLOTS.length - 1) { c.slot = 0; c.s = tween(SLOTS[0]); xs[k] = SLOTS[0]; }
      const b = bucketOf(xs[k]);
      if (b !== c.bucket) { c.bucket = b; order = true; }
    });
    // each bucket keeps its crates back to front by x
    if (order) crates.map((c, k) => [c, xs[k]]).sort((p, q) => q[1] - p[1]).forEach(([c]) => c.bucket.after(c.grp));
    crates.forEach((c, k) => drawCrate(c, xs[k]));
    const th = UP * tval(swing, now);
    drawBoom(th);
    lamp.setAttribute("class", th > UP / 2 ? "dot" : "dot off");
    if (!tdone(swing, now)) moving = true;
    // once the boom is down again, the bright edge goes back to the crate now held at the gate
    else if (open && !over) markHeld(false);
    return moving;
  });
  bag.add(B.unregister);

  /** Marks the boom while the gate is open, and the crate held at the gate while it is shut. */
  function markHeld(isOpen) {
    open = isOpen;
    for (const c of crates) c.el.sil.classList.toggle("hi", !open && c.slot === HELD);
    boom.classList.toggle("hi", open);
  }

  /** Opens the gate for the held crate: the boom swings up and every crate moves up one place, staggered back from the gate. */
  function approve(now) {
    tset(swing, 1, now, 0);
    if (open) return;
    passed = now + 230 + 700;
    for (const c of crates) {
      const from = tval(c.s, now);
      c.slot += 1;
      c.s = tween(from); tset(c.s, SLOTS[c.slot], now, 230 + Math.abs(c.slot - 1 - HELD) * stag);
    }
    markHeld(true);
  }

  // the hit target: the gate's resting middle on screen, which never moves
  const gate = P(G, 0, BOOM_Z);
  const onGate = ([sx, sy]) => Math.hypot(sx - gate[0], (sy - gate[1]) * 1.3) < 40;

  /** The pointer on the gate holds it open; leaving lets the boom down once the crate is through. */
  function setOver(on) {
    const now = performance.now();
    if (on && !over) approve(now);
    if (!on && over) tset(swing, 0, now, Math.max(0, passed - now));
    over = on;
    read.textContent = over ? "gate" : "rest";
    B.wake();
  }

  markHeld(false);
  bag.add(pointer(stage, { move: (pt) => setOver(onGate(pt)), leave: () => setOver(false) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = clamp(v, 0, 120); },
    destroy: bag.dispose,
  };
}

const approve = {
  name: "approve",
  means: "Crates queue at a gate: the pointer on the gate approves, the boom lifts and the held crate rides through as the queue moves up.",
  rules: [1, 2, 4, 5],
  range: [20, 60, 110],
  tour: [[207, 148], [120, 112], [207, 148], null],
  mount,
};

export default approve;
