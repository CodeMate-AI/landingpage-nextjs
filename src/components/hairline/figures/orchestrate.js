/**
 * Orchestrate: a round hub puck, a needle on its lid, and four agent pucks
 * round it on a dashed orbit, each joined to the hub by a rail and numbered
 * by the dots on its lid. The agent under the pointer gets the work: the
 * needle turns to it, a token runs out along its rail, and the agent lifts,
 * taking the bright edge; the others settle, staggered round the orbit from
 * it. At rest the hub is already working with agent 2. The slider is the lift.
 *
 * The pattern: discrete items. Tweens for the lift, the needle's turn and the
 * token's run, and a hit test on each agent's resting centre on screen.
 */
import HL from '../kernel';

const {
  Cam, fit, proj, facing, rings, circ, prism, ringAt, poly, seg, clamp,
  tween, tset, tval, tdone, mk, solid, put, flatDot, place, register, pointer, disposer,
} = HL;

const HR = 14, HH = 10, AR = 10, AH = 7, D = 50, TK = 2.4, STEP = 60, LMAX = 14, REST_I = 1;
// the four agents round the hub, in turn: up-right, down-right, down-left and up-left on screen
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
/** Turns a ring by angle a round the origin, normals and all. */
const turn = (ring, a) => {
  const c = Math.cos(a), s = Math.sin(a);
  return ring.map((q) => ({ u: q.u * c - q.v * s, v: q.u * s + q.v * c, nu: q.nu * c - q.nv * s, nv: q.nu * s + q.nv * c }));
};
/** Moves a ring made round the origin to (x, y). */
const at = (ring, x, y) => ring.map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
/** Steps between agents i and j round the orbit. */
const apart = (i, j) => { const d = Math.abs(i - j) % 4; return Math.min(d, 4 - d); };

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let lift = value;

  // Zoom set so this figure fills its card about as much as the other enterprise figures do
  const C = Cam(45, 0.5, 2.99);
  fit(C, DIRS.flatMap(([dx, dy]) => [[dx * (D + AR), dy * (D + AR), 0], [dx * D, dy * D, AH + LMAX]]), 200, 166);
  const P = proj(C), front = facing(C);
  const agents = DIRS.map(([dx, dy], k) => ({
    k, x: dx * D, y: dy * D, ang: Math.atan2(dy, dx),
    // the rail runs from the hub's rim to the agent's rim
    a: [dx * (HR + 1), dy * (HR + 1)], b: [dx * (D - AR - 1), dy * (D - AR - 1)],
    z: tween(0), last: NaN,
  }));

  const g = mk("g", {}, svg);
  // the orbit is a guide on the ground, painted before everything that stands on it
  mk("path", { d: poly(ringAt(P, circ(D, 64), 0)), class: "nf dash" }, g);
  for (const ag of agents) ag.rail = mk("path", { d: seg(P(...ag.a, 0.6), P(...ag.b, 0.6)), class: "nf lo" }, g);
  const addAgent = (ag) => {
    ag.el = solid(g);
    // the agent's number, as dots in a row across its lid
    ag.dots = Array.from({ length: ag.k + 1 }, () => flatDot(g, C, 0.9, "dot off"));
  };
  // back to front by x + y: the two far agents, the hub and its needle, then the two near agents
  addAgent(agents[0]); addAgent(agents[3]);
  const token = solid(g);
  const hub = solid(g);
  put(hub, prism(P, front, circ(HR, 48), circ(HR - 1.6, 48), 0, HH));
  const needle = solid(g);
  addAgent(agents[1]); addAgent(agents[2]);
  const [nr, ni] = rings(1, -1.7, HR - 3, 1.7, 1.7, 0.6);

  const ang = tween(agents[REST_I].ang);
  let run = tween(1), on = REST_I, act = null;
  let src = [...agents[REST_I].a, 0.6], tok = [...agents[REST_I].b, 0.6];

  function drawAgent(ag, z) {
    if (z === ag.last) return;
    ag.last = z;
    put(ag.el, prism(P, front, at(circ(AR, 40), ag.x, ag.y), at(circ(AR - 1.4, 40), ag.x, ag.y), z, z + AH));
    ag.dots.forEach((el, i) => place(el, P(ag.x + (i - ag.k / 2) * 3.2, ag.y - (i - ag.k / 2) * 3.2, z + AH)));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const ag of agents) { drawAgent(ag, tval(ag.z, now)); if (!tdone(ag.z, now)) moving = true; }
    if (!tdone(ang, now) || !tdone(run, now)) moving = true;
    put(needle, prism(P, front, turn(nr, tval(ang, now)), turn(ni, tval(ang, now)), HH, HH + 1.2));
    // the token runs back to the hub's rim, then out along the chosen rail to the agent
    const t = tval(run, now), e = agents[on], f = t < 0.5 ? t * 2 : (t - 0.5) * 2;
    const [p0, p1] = t < 0.5 ? [src, [...e.a, 0.6]] : [[...e.a, 0.6], [...e.b, 0.6]];
    tok = p0.map((v, i) => v + (p1[i] - v) * f);
    const [px, py, pz] = tok;
    put(token, prism(P, front, ...rings(px - 2.4, py - 2.4, px + 2.4, py + 2.4, 1, 0.5), pz, pz + TK));
    return moving;
  });
  bag.add(B.unregister);

  // hit targets: each agent's resting lid on screen; they never move
  const targets = agents.map((ag) => P(ag.x, ag.y, AH));
  /** The agent nearest the pointer, within reach; -1 elsewhere. */
  function hit([sx, sy]) {
    let best = -1, bd = 46;
    targets.forEach(([tx, ty], k) => { const d = Math.hypot(sx - tx, (sy - ty) * 1.4); if (d < bd) { bd = d; best = k; } });
    return best;
  }

  /** Gives the work to agent a (-1 the rest pose's): the needle turns, the token runs, the agents lift in turn round the orbit. */
  function setActive(a, force) {
    if (a === act && !force) return;
    const now = performance.now(), next = a >= 0 ? a : REST_I;
    act = a;
    if (next !== on) { on = next; src = tok; run = tween(0); tset(run, 1, now, 0); }
    tset(ang, agents[on].ang, now, 0);
    // the token is painted behind the hub on a far rail and in front of it on a near one
    if (on === 0 || on === 3) hub.g.before(token.g); else needle.g.after(token.g);
    agents.forEach((ag) => {
      const lit = ag.k === on;
      tset(ag.z, lit ? (a >= 0 ? lift : lift * 0.6) : 0, now, apart(ag.k, on) * STEP);
      ag.last = NaN;
      ag.el.sil.classList.toggle("hi", lit);
      ag.rail.setAttribute("class", lit ? "nf hi" : "nf lo");
      ag.dots.forEach((el) => el.setAttribute("class", lit ? "dot" : "dot off"));
    });
    read.textContent = a < 0 ? "rest" : "agent " + (a + 1);
    B.wake();
  }

  setActive(-1);
  bag.add(pointer(stage, { move: (pt) => setActive(hit(pt)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { lift = clamp(v, 0, LMAX); setActive(act, true); },
    destroy: bag.dispose,
  };
}

const orchestrate = {
  name: "orchestrate",
  means: "A hub and four agents: the agent under the pointer gets the work, the needle turns to it and a token runs out as it lifts.",
  rules: [1, 2, 4, 5],
  range: [5, 9, 14],
  tour: [[303, 118], [97, 118], [97, 222], null],
  mount,
};

export default orchestrate;
