// How strong someone is overall, and how that changes. A single move's numbers jump around, and nobody does
// the same moves every time, so this compares each move only with itself and works out one trend that
// fits them all. For the cycle tracker it also works out how far each phase sits above or below that trend.
//
// The model: ln(strength) = the move's own level + the trend at that date + the phase + how good a day
// it was + leftover noise. The trend is a line that may bend every BEND days: slower than a cycle, so it can't
// soak up what the phases do. Everything starts from "no change" and needs evidence to move (these
// numbers say how much is believable), so two workouts can't produce a wild claim. The Stats page's
// overall strength (PLAIN) skips the phases and good days and leans on what was lifted: close to the
// plain average change of the moves done more than once.
const CYCLE = { every: 42, noise: .05, day: .03, slope: .12, bend: .07, phase: .04 }; // slope and bend are per 28 days
export const PLAIN = { every: 28, noise: .05, day: 0, slope: .4, bend: .12, phase: 0 };
export const PH = ["p", "f", "o", "l"];

// Solves A x = b for a symmetric positive-definite A (Cholesky). Gives back a function, to reuse the work.
function solver(A) {
  const n = A.length, L = A.map(r => Float64Array.from(r));
  for (let j = 0; j < n; j++) {
    for (let k = 0; k < j; k++) { const v = L[j][k]; if (v) for (let i = j; i < n; i++) L[i][j] -= L[i][k] * v; }
    const s = Math.sqrt(Math.max(L[j][j], 1e-12)); for (let i = j; i < n; i++) L[i][j] /= s;
  }
  return b => {
    const x = Float64Array.from(b);
    for (let i = 0; i < n; i++) { let s = x[i]; for (let k = 0; k < i; k++) s -= L[i][k] * x[k]; x[i] = s / L[i][i]; }
    for (let i = n - 1; i >= 0; i--) { let s = x[i]; for (let k = i + 1; k < n; k++) s -= L[k][i] * x[k]; x[i] = s / L[i][i]; }
    return x;
  };
}

/* rows: { w: workout id, d: day number, e: move id, y: ln(strength), g: phase or null }, best set of each move per workout.
   Returns null until some move has been done twice, else:
     at(d)   the trend on a day, as a fraction of the first day (.08 = 8% stronger)
     moves   how many moves were done more than once
     phase   { p: { v, n, sd }, … }: v is the fraction above or below usual, n the workouts it's based on
     apart   how sure it is that the best and worst phases really differ (a z score; 2.4 or more is clear)
     days    each workout against the trend: { w, d, g, v, n } */
export function fitStrength(rows, o = CYCLE) {
  const seen = {}; for (const r of rows) (seen[r.e] = seen[r.e] || new Set()).add(r.w);
  rows = rows.filter(r => seen[r.e].size > 1 && isFinite(r.y)); if (!rows.length) return null;
  const ids = (k, off) => { const m = new Map(); for (const r of rows) if (!m.has(r[k])) m.set(r[k], off + m.size); return m; };
  const BEND = o.every, NP = o.phase ? PH.length : 0;
  const d0 = Math.min(...rows.map(r => r.d)), d1 = Math.max(...rows.map(r => r.d)), K = Math.max(1, Math.ceil((d1 - d0) / BEND));
  const E = ids("e", 0), T = E.size, G = T + K, W = o.day ? ids("w", G + NP) : new Map(), n = G + NP + W.size;
  // The trend is stored as one slope per stretch: its value on a day is the sum over the stretches so far.
  const run = d => { const out = []; for (let k = 0; k < K; k++) { const from = d0 + k * BEND, to = k === K - 1 ? Infinity : from + BEND; const v = Math.min(d, to) - from; if (v > 0) out.push([T + k, v / 28]); } return out; };
  const A = Array.from({ length: n }, () => new Float64Array(n)), b = new Float64Array(n), inv = s => 1 / (s * s), wt = inv(o.noise);
  const y0 = {}; for (const r of rows) { const q = y0[r.e] = y0[r.e] || [0, 0]; q[0] += r.y; q[1]++; } // each move measured from its own average
  for (const r of rows) {
    const c = [[E.get(r.e), 1], ...run(r.d)]; if (o.day) c.push([W.get(r.w), 1]); if (NP && r.g) c.push([G + PH.indexOf(r.g), 1]);
    const y = r.y - y0[r.e][0] / y0[r.e][1];
    for (const [i, u] of c) { b[i] += wt * u * y; for (const [j, v] of c) A[i][j] += wt * u * v; }
  }
  for (let i = 0; i < T; i++) A[i][i] += 1e-3;
  A[T][T] += inv(o.slope); for (let k = 1; k < K; k++) { const s = inv(o.bend); A[T + k][T + k] += s; A[T + k - 1][T + k - 1] += s; A[T + k][T + k - 1] -= s; A[T + k - 1][T + k] -= s; }
  for (let g = 0; g < NP; g++) A[G + g][G + g] += inv(o.phase);
  for (const i of W.values()) A[i][i] += inv(o.day);
  const solve = solver(A), x = solve(b), trend = d => run(d).reduce((s, [i, v]) => s + x[i] * v, 0);
  const out = { at: d => Math.exp(trend(Math.min(d1, Math.max(d0, d)))) - 1, from: d0, to: d1, moves: E.size }, days = {};
  const left = r => r.y - y0[r.e][0] / y0[r.e][1] - x[E.get(r.e)] - trend(r.d);
  for (const r of rows) { const q = days[r.w] = days[r.w] || { w: r.w, d: r.d, g: r.g, s: 0, n: 0 }; q.s += left(r); q.n++; }
  const list = mid => Object.values(days).map(q => ({ w: q.w, d: q.d, g: q.g, v: Math.exp(q.s / q.n - mid) - 1, n: q.n })).sort((p, q) => p.d - q.d);
  if (!NP) return { ...out, days: list(0) };
  // Phases against each other: their average is taken as "usual".
  const cov = PH.map((_, g) => { const u = new Float64Array(n); u[G + g] = 1; const c = solve(u); return PH.map((_, h) => c[G + h]); });
  const phase = {}, has = PH.map(g => new Set(rows.filter(r => r.g === g).map(r => r.w)).size), on = PH.map((_, i) => i).filter(i => has[i]);
  const mid = on.length ? on.reduce((s, i) => s + x[G + i], 0) / on.length : 0;
  PH.forEach((g, i) => { phase[g] = { v: has[i] ? Math.exp(x[G + i] - mid) - 1 : 0, n: has[i], sd: Math.sqrt(cov[i][i]) }; });
  const srt = on.slice().sort((i, j) => x[G + j] - x[G + i]), hi = srt[0], lo = srt[srt.length - 1];
  const apart = srt.length > 1 ? (x[G + hi] - x[G + lo]) / Math.sqrt(Math.max(1e-9, cov[hi][hi] + cov[lo][lo] - 2 * cov[hi][lo])) : 0;
  return { ...out, days: list(mid), phase, apart, best: srt.length > 1 ? PH[hi] : null, low: srt.length > 1 ? PH[lo] : null };
}
