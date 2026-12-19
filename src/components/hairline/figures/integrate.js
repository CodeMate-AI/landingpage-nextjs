/**
 * Integrate: a long hub block with three ports along each side, and six
 * systems round it, three a side, each on a cable to its port: servers with
 * vents on their lids and round database cans, each with a plug on the face
 * toward the hub. The system under the pointer slides in along its cable and
 * seats its plug in the hub, and its cable and port light; the others ease
 * back out, staggered by how far they sit from it. At rest one server is
 * plugged in. The slider is how far the others ease back, in world units.
 *
 * The pattern: discrete items. Tweens, a stagger by distance, and a hit test
 * on each system's lane, drawn on screen at its resting height, so a system
 * sliding along it cannot flip the choice.
 */
import HL from '../kernel';

const {
  Cam, fit, proj, facing, rings, rrect, prism, ringAt, run, open, seg, clamp,
  tween, tset, tval, tdone, mk, solid, put, flatDot, place, register, pointer, disposer,
} = HL;

const HX = 11, HY = 32, HH = 15, PL = 3, OUT = 50, REST_I = 4, STEP = 55, BMAX = 16;
// side (-1 far, +1 near), lane, kind and height: the far side first, then the near, each by lane
const SYSTEMS = [
  { side: -1, y: -20, kind: "box", h: 12 }, { side: -1, y: 0, kind: "can", h: 16 }, { side: -1, y: 20, kind: "box", h: 9 },
  { side: 1, y: -20, kind: "can", h: 11 }, { side: 1, y: 0, kind: "box", h: 14 }, { side: 1, y: 20, kind: "can", h: 18 },
].map((s) => ({ ...s, half: s.kind === "box" ? 8 : 6.5 }));
/** Where a system's centre sits when its plug is seated in the hub. */
const DOCK = (s) => HX + PL + s.half;

/** A system centred on (cx, cy), with its cable from the hub, as [d, class] pairs in paint order. */
function shape(P, front, s, cx) {
  const cy = s.y, inward = -s.side, edge = cx + inward * s.half, tip = edge + inward * PL;
  const [lo, hi] = [Math.min(s.side * (HX + 0.5), tip), Math.max(s.side * (HX + 0.5), tip)];
  const cable = prism(P, front, ...rings(lo, cy - 0.6, hi, cy + 0.6, 0.6, 0.25), 0, 1);
  const plug = prism(P, front, ...rings(Math.min(edge, tip), cy - 2.2, Math.max(edge, tip), cy + 2.2, 1, 0.5), 2, 6);
  const out = [];
  const body = (ring, inner) => { const b = prism(P, front, ring, inner, 0, s.h); out.push([b.sil, "sil"], [b.crease, "nf lo"]); };
  if (s.kind === "box") {
    body(...rings(cx - 8, cy - 6, cx + 8, cy + 6, 2.4, 1));
    // two vents along the lid
    out.push([seg(P(cx - 5, cy - 2, s.h), P(cx + 5, cy - 2, s.h)) + seg(P(cx - 5, cy + 2, s.h), P(cx + 5, cy + 2, s.h)), "nf lo"]);
  } else {
    const ring = rrect(cx - 6.5, cy - 6.5, cx + 6.5, cy + 6.5, 6.5, 12);
    body(ring, rrect(cx - 5.4, cy - 5.4, cx + 5.4, cy + 5.4, 5.4, 12));
    // the can's band, a third of the way up
    out.push([open(ringAt(P, run(ring, front), s.h * 0.4)), "nf lo"]);
  }
  const parts = [[cable.sil, "cable"], [cable.crease, "nf lo"], [plug.sil, ""], [plug.crease, "nf lo"]];
  // far side: the body is farthest, then its plug and cable; near side: the cable and plug, then the body
  return s.side < 0 ? [...out, ...parts.slice(2), ...parts.slice(0, 2)] : [...parts, ...out];
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let back = value;

  // fitted with every system at its farthest, so nothing leaves the frame at any setting
  // Zoom set so this figure fills its card about as much as the other enterprise figures do
  const C = Cam(45, 0.5, 2.63);
  fit(C, SYSTEMS.flatMap((s) => [[s.side * (OUT + BMAX + s.half), s.y + 7, 0], [s.side * (OUT + BMAX + s.half), s.y - 7, s.h]]), 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const make = (s) => ({ s, body: mk("g", {}, g), paths: [], z: tween(OUT), last: -1, on: false });
  // back to front: the far side's systems, the hub with its ports, then the near side's
  const systems = SYSTEMS.slice(0, 3).map(make);
  put(solid(g), prism(P, front, ...rings(-HX, -HY, HX, HY, 5, 1.6), 0, HH));
  const ports = SYSTEMS.map((s) => { const d = flatDot(g, C, 1.3, "dot off"); place(d, P(s.side * (HX - 4), s.y, HH)); return d; });
  systems.push(...SYSTEMS.slice(3).map(make));

  function draw(sy, dist) {
    if (Math.abs(dist - sy.last) < 0.01) return;
    sy.last = dist;
    const paths = shape(P, front, sy.s, sy.s.side * dist);
    while (sy.paths.length < paths.length) sy.paths.push(mk("path", {}, sy.body));
    paths.forEach(([d, cls], k) => {
      const lit = sy.on && (cls === "sil" || cls === "cable");
      sy.paths[k].setAttribute("d", d);
      sy.paths[k].setAttribute("class", cls === "cable" ? (lit ? "hi" : "sil") : cls + (lit ? " hi" : ""));
    });
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const sy of systems) { draw(sy, tval(sy.z, now)); if (!tdone(sy.z, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  // hit bands: each system's lane on screen, from the hub's side to past where it rests, near its lid; they never move
  const lanes = SYSTEMS.map((s) => [P(s.side * HX, s.y, s.h * 0.8), P(s.side * (OUT + BMAX + s.half), s.y, s.h * 0.8)]);
  /** The system whose lane is nearest the pointer on screen, within reach; -1 elsewhere. */
  function hit([sx, sy]) {
    let best = -1, bd = 16;
    lanes.forEach(([[ax, ay], [bx, by]], i) => {
      const t = clamp(((sx - ax) * (bx - ax) + (sy - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1);
      const d = Math.hypot(sx - ax - t * (bx - ax), sy - ay - t * (by - ay));
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  }

  let act = null;
  /** Plugs system a in (-1 plugs the rest pose's); the others ease back, staggered outwards from it by distance. */
  function setActive(a, force) {
    if (a === act && !force) return;
    const now = performance.now(), on = a >= 0 ? a : REST_I, o = SYSTEMS[on];
    act = a;
    systems.forEach((sy, i) => {
      const s = sy.s, far = Math.hypot((s.side - o.side) * 30, s.y - o.y) / 20;
      sy.on = i === on;
      sy.last = -1;
      tset(sy.z, sy.on ? DOCK(s) : OUT + (a >= 0 ? back : 0), now, Math.round(far) * STEP);
      ports[i].setAttribute("class", sy.on ? "dot" : "dot off");
    });
    read.textContent = a < 0 ? "rest" : "system " + (a + 1);
    B.wake();
  }

  setActive(-1);
  bag.add(pointer(stage, { move: (pt) => setActive(hit(pt)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { back = clamp(v, 0, BMAX); setActive(act, true); },
    destroy: bag.dispose,
  };
}

const integrate = {
  name: "integrate",
  means: "Six systems on cables round a hub: the one under the pointer slides in and plugs in, and the others ease back out.",
  rules: [1, 2, 4, 9],
  range: [0, 8, 16],
  tour: [[325, 187], [113, 107], [254, 203], null],
  mount,
};

export default integrate;
