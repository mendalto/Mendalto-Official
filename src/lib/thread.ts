/**
 * Thread geometry. Every state of the story thread (clean line, knot,
 * untied line, rising line) is sampled from one parametric function with the
 * same point count, so Framer Motion can scrub between them without any
 * path-morphing plugin.
 */

/** The brand mark, rebuilt from the supplied path data (PRD §4.4). */
export const MARK_PATH =
  "M14 98 C 34 98, 48 90, 54 74 C 62 52, 40 42, 32 58 C 25 73, 50 80, 66 64 L 100 30";
export const MARK_DOT = { cx: 100, cy: 30 } as const;
export const MARK_VIEWBOX = "0 14 118 96";
/** Stroke and dot size of the supplied mark files (mendalto-mark-*.svg). */
export const MARK_STROKE = 10;
export const MARK_DOT_R = 9;

export const STAGE_W = 1000;
export const STAGE_H = 500;

type Pt = [number, number];

const SAMPLES = 300;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
/** cubic-bezier(0.65, 0, 0.35, 1)-like in/out ease used for scroll morphs */
export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Centres of the four loops untied one per method step. */
const LOOP_CENTRES = [0.29, 0.43, 0.57, 0.71];

export interface ThreadState {
  /** 0 = thread spans the full width, 1 = middle squeezed into a dense knot */
  knot: number;
  /** loop size for each of the four loop regions, 0..1 */
  loops: [number, number, number, number];
  /** phase shift of the secondary harmonics: makes the knot churn */
  churn: number;
  /** 0 = flat line, 1 = rising diagonal to the bright point */
  rise: number;
  /** vertical position of the flat line, in stage units */
  baseY: number;
  /** x of the right end of the thread */
  endX: number;
}

export const DEFAULT_STATE: ThreadState = {
  knot: 0,
  loops: [0, 0, 0, 0],
  churn: 0,
  rise: 0,
  baseY: STAGE_H / 2,
  endX: STAGE_W + 30,
};

const RISE_KNEE = 0.46;
const RISE_TOP = 70;

function riseCurve(u: number) {
  // soft knee: flat until RISE_KNEE, then a straight diagonal
  const e = 0.045;
  const d = u - RISE_KNEE;
  const f = (d + Math.sqrt(d * d + e * e)) / 2;
  const fMax = (1 - RISE_KNEE + Math.sqrt((1 - RISE_KNEE) ** 2 + e * e)) / 2;
  const f0 = (-RISE_KNEE + Math.sqrt(RISE_KNEE ** 2 + e * e)) / 2;
  return (f - f0) / (fMax - f0);
}

export function samplePoints(s: ThreadState): Pt[] {
  const pts: Pt[] = [];
  const startX = -30;
  const width = s.endX - startX;
  const R = 104;
  for (let i = 0; i < SAMPLES; i++) {
    const u = i / (SAMPLES - 1);

    // base position along the thread, squeezed towards the centre for the knot
    const lin = 2 * u - 1;
    const squeezed = 0.36 * lin + 0.64 * Math.pow(lin, 5);
    const sx = lerp(lin, squeezed, s.knot);
    const bx = startX + ((sx + 1) / 2) * width;

    // loop envelope: the tails stay clean, the middle carries the loops
    const env = smoothstep(0.13, 0.27, u) * (1 - smoothstep(0.73, 0.87, u));
    let wSum = 0;
    let aSum = 0;
    for (let k = 0; k < 4; k++) {
      const w = Math.exp(-(((u - LOOP_CENTRES[k]) / 0.065) ** 2));
      wSum += w;
      aSum += w * s.loops[k];
    }
    const amp = env * (wSum > 1e-6 ? aSum / wSum : 0);

    const th = 2 * Math.PI * 11 * u;
    const c = s.churn;
    const dx =
      -R * amp * (Math.sin(th) + 0.42 * Math.sin(th * 1.37 + 1.3 + c * 1.7));
    const dy =
      R * amp * (0.75 * Math.cos(th) + 0.35 * Math.cos(th * 1.71 + 0.7 + c) + 0.3 * Math.sin(th * 0.43 + c * 2.4)) -
      R * amp * 0.62;

    const ry = s.rise > 0 ? -(s.baseY - RISE_TOP) * s.rise * riseCurve(u) : 0;
    pts.push([bx + dx, s.baseY + dy + ry]);
  }
  return pts;
}

/** Catmull-Rom spline through the points, emitted as cubic Béziers. */
export function toPath(pts: Pt[]): string {
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(
      p2[0] - (p3[0] - p1[0]) / 6,
    )} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

export function threadPath(partial: Partial<ThreadState>): string {
  return toPath(samplePoints({ ...DEFAULT_STATE, ...partial }));
}

/** The end point of the thread, used to place the bright point. */
export function threadEnd(partial: Partial<ThreadState>): Pt {
  const s = { ...DEFAULT_STATE, ...partial };
  const ry = s.rise > 0 ? -(s.baseY - RISE_TOP) * s.rise : 0;
  return [s.endX, s.baseY + ry];
}

/* ---- Story states ------------------------------------------------------ */

/** The Tangle: a clean line knots into a dense, elegant tangle. p: 0..1 */
export function tangleState(p: number, tighten: number[] = [0, 0, 0, 0]): Partial<ThreadState> {
  const e = easeInOut(clamp(p));
  const loops = [0, 1, 2, 3].map((k) => {
    // loops form left to right, slightly staggered
    const local = smoothstep(k * 0.12, 0.55 + k * 0.12, e);
    return lerp(0.06, 1, local) * (1 - 0.22 * (tighten[k] ?? 0));
  }) as ThreadState["loops"];
  return {
    knot: e,
    loops,
    churn: e * 1.2,
  };
}

/** The Mend: the knot unties loop by loop until one straight line is left. */
export function mendState(p: number): Partial<ThreadState> {
  const q = clamp(p);
  const loops = [0, 1, 2, 3].map((k) => {
    const local = smoothstep(0.06 + k * 0.21, 0.06 + (k + 1) * 0.21, q);
    return 1 - easeInOut(local);
  }) as ThreadState["loops"];
  const remaining = loops.reduce((a, b) => a + b, 0) / 4;
  return {
    knot: easeInOut(remaining),
    loops,
    churn: 1.2,
  };
}

/** Which method step is active for a Mend progress value. */
export function mendStepIndex(p: number) {
  return Math.min(3, Math.max(0, Math.floor((clamp(p) - 0.06) / 0.21)));
}

/** The Alto: the straight line bends upward and climbs to the bright point. */
export function altoState(p: number): Partial<ThreadState> {
  const e = easeInOut(clamp(p));
  return {
    rise: e,
    baseY: 410,
    endX: lerp(STAGE_W + 30, 900, e),
  };
}
