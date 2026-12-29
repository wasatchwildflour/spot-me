/* Machines, exercises and workouts you add yourself.

   They live in the shared log (meta/moves) as { x: { id: exercise }, w: { id: workout } }, so both
   phones have them. useOwn() puts the exercises into EX, EXM and HOME beside the built-in ones, and
   that's all it takes for plans, swaps, search, badges, pasted notes and Stats to treat them alike.

   Nothing is thrown away, only switched off (off: 1). A removed exercise leaves EX but stays in EXM,
   so the workouts it was logged in still read. There's no page code in here. */
import { CATS, CAT_ORDER, EQ, HOME, EX, EXM } from "./exercises.js";

// What one of your own can work, for each workout: [the tag it gets, the focus area it counts for].
export const WORKS = {
  back: [["Lats", "width"], ["Mid back", "thick"], ["Lower back", "lower"], ["Traps", "traps"], ["Front delts", "front"], ["Side delts", "side"], ["Rear delts", "rear"]],
  legs: [["Quads", "quads"], ["Hamstrings", "hams"], ["Glutes", "glutes"], ["Inner thighs", "glutes"], ["Outer hips", "glutes"], ["Calves", "calves"]],
  arms: [["Biceps", "biceps"], ["Triceps", "triceps"], ["Forearms", "forearms"]],
  chest: [["Upper chest", "upper"], ["Chest", "mid"], ["Lower chest", "lower"]],
  core: [["Abs", "abs"], ["Obliques", "abs"]],
  cardio: [["Steady", "steady"], ["Intervals", "hiit"], ["Climb", "climb"]],
};

const text = (v, n) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n).trim();
const lines = (v, n) => String(v == null ? "" : v).replace(/[^\S\n]+/g, " ").replace(/ ?\n ?/g, "\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, n);
const okOwn = id => /^my[a-z0-9]{4,40}$/.test(id), okId = id => typeof id === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(id);
const isObj = v => !!v && typeof v === "object" && !Array.isArray(v);

/* An exercise: n name, cat and opt the workout and focus area it counts for, m the muscles ("Quads,
   Glutes", the main one first), eq the gear, how it's logged ("lb" weight and reps, "reps", "sec" or
   "min"), big 1 for fewer, heavier reps, at "gym", "home" or "both", a note, and t when it last changed. */
export function normX(v) {
  if (!isObj(v)) return null;
  const n = text(v.n, 40); if (!n || !CAT_ORDER.includes(v.cat)) return null;
  const cat = v.cat, opts = Object.keys(CATS[cat].opts), opt = opts.includes(v.opt) ? v.opt : opts[0], cardio = cat === "cardio";
  const eq = cardio ? (v.eq === "cardio" ? "cardio" : "bodyweight") : Object.keys(EQ).includes(v.eq) && v.eq !== "cardio" ? v.eq : "machine";
  return { n, cat, opt, eq, m: text(v.m, 120) || (cardio ? "Heart" : CATS[cat].opts[opt]), how: cardio ? "min" : v.how === "reps" || v.how === "sec" ? v.how : "lb",
    big: v.big ? 1 : 0, at: v.at === "gym" || v.at === "home" ? v.at : "both", note: lines(v.note, 500), off: v.off ? 1 : 0, t: +v.t || 0 };
}
// A workout: its name, its exercises in order, who does it and where.
export function normW(v) {
  if (!isObj(v)) return null;
  const n = text(v.n, 30), ids = [...new Set((Array.isArray(v.ids) ? v.ids : []).filter(okId))].slice(0, 30); if (!n || !ids.length) return null;
  const who = ["a", "b"].filter(a => Array.isArray(v.who) && v.who.includes(a));
  return { n, ids, who: who.length ? who : ["a", "b"], where: v.where === "home" ? "home" : "gym", off: v.off ? 1 : 0, t: +v.t || 0 };
}
export function normMoves(d) {
  const out = { x: {}, w: {} };
  for (const [k, f] of [["x", normX], ["w", normW]]) { const m = isObj(d) && isObj(d[k]) ? d[k] : {}; for (const id of Object.keys(m)) { const v = okOwn(id) && f(m[id]); if (v) out[k][id] = v; } }
  return out;
}

const MINS = { steady: [15, 30], hiit: [10, 20], climb: [10, 20] };
function toEx(id, v) {
  const e = { id, n: v.n, cat: v.cat, opt: v.opt, eq: v.eq, t: v.big ? "c" : "i", m: v.m, steps: [], cues: [], avoid: "", own: true, note: v.note };
  if (v.how === "reps" || (v.how === "sec" && v.eq === "bodyweight")) e.bw = 1;
  if (v.how === "sec") e.time = 1;
  if (v.how === "min") { e.cardio = 1; [e.lo, e.hi] = MINS[v.opt]; }
  if (v.at === "home") e.homeOnly = true;
  if (v.off) e.off = true;
  return e;
}
let mine = [];
// Swap in the current set of your own exercises. They come first in EX, by name, so they're quick to find.
export function useOwn(x) {
  const rest = EX.filter(e => !e.own), on = [];
  for (const id of mine) { delete EXM[id]; HOME.delete(id); } mine = [];
  for (const id of Object.keys(x)) {
    if (EXM[id]) continue; const v = x[id], e = EXM[id] = toEx(id, v); mine.push(id);
    if (!v.off) { on.push(e); if (v.at !== "gym") HOME.add(id); }
  }
  EX.splice(0, EX.length, ...on.sort((a, b) => a.n.localeCompare(b.n)), ...rest);
}

// The kind of workout a list of exercises makes: the group most of them are in, else full body.
// Core moves go along with anything, so they only decide it when there's nothing else.
export function typeOf(ids) {
  const cats = ids.filter(id => EXM[id]).map(id => EXM[id].cat), lift = cats.filter(c => c !== "core"), n = {};
  if (!lift.length) return cats.length ? "core" : "full";
  for (const c of lift) n[c] = (n[c] || 0) + 1;
  const top = Object.keys(n).sort((x, y) => n[y] - n[x])[0]; return n[top] * 2 > lift.length ? top : "full";
}

/* What a name gives away: "Belt squat machine" is legs, quads and a machine. The form fills these in
   until you pick for yourself. The first pattern that fits wins. */
const TELLS = [
  [/\b(leg|knee) raises?\b/, "core", "Abs"],
  [/\binner thigh|\bad+uct/, "legs", "Inner thighs"], [/\bouter (hip|thigh)|\babduct/, "legs", "Outer hips"],
  [/\bham(string|my|mie)?s?\b|\bleg curl|\bromanian|\brdls?\b|\bnordic/, "legs", "Hamstrings"], [/\bcal(f|ves)\b/, "legs", "Calves"],
  [/\bglutes?\b|\bbooty|\bhip (thrust|ext)/, "legs", "Glutes"], [/\bquads?\b|\bsquat|\blunge|\bleg (press|ext)|\bsled\b/, "legs", "Quads"], [/\blegs?\b/, "legs", ""],
  [/\btriceps?\b|\bskull|\bpush ?downs?\b/, "arms", "Triceps"], [/\bforearm|\bwrist|\bgrip\b/, "arms", "Forearms"], [/\bbiceps?\b|\bcurls?\b/, "arms", "Biceps"], [/\barms?\b/, "arms", ""],
  [/\bupper chest|\bincline (bench|press|chest)/, "chest", "Upper chest"], [/\blower chest|\bdecline\b/, "chest", "Lower chest"], [/\bchest\b|\bpecs?\b|\bbench press|\bpush ?ups?\b/, "chest", "Chest"],
  [/\brear delt|\breverse fl/, "back", "Rear delts"], [/\bside delt|\blat(eral)? raise/, "back", "Side delts"], [/\bfront (delt|raise)|\bshoulder|\boverhead press|\bdelts?\b/, "back", "Front delts"],
  [/\blower back|\bback ext|\bhyper/, "back", "Lower back"], [/\btraps?\b|\bshrug/, "back", "Traps"], [/\blats?\b|\bpull ?(down|up|over)s?\b|\bchin ?ups?\b/, "back", "Lats"], [/\brows?\b|\b(mid|upper) back/, "back", "Mid back"], [/\bback\b/, "back", ""],
  [/\boblique|\btwist|\brotation|\bwood ?chop|\bside bend/, "core", "Obliques"], [/\babs?\b|\babdominal|\bcrunch|\bsit ?ups?\b|\bcore\b|\bplank/, "core", "Abs"],
  [/\bsprint|\binterval|\bhiit\b|\brope/, "cardio", "Intervals"], [/\bstair|\bclimb|\bhik(e|ing)/, "cardio", "Climb"], [/\btreadmill|\bbik(e|ing)|\bcycl|\brun|\bjog|\bwalk|\bswim|\bski|\brow(er|ing)\b|\belliptical|\bcardio/, "cardio", "Steady"],
];
const KIT = [[/\bcables?\b|\bpulley/, "cable"], [/\bdumb+el+s?\b|\bdbs?\b/, "dumbbell"], [/\bbarbell|\bez ?bar|\blandmine/, "barbell"], [/\bband(s|ed)?\b/, "band"], [/\bkettlebell|\bkbs?\b|\bmedicine ball|\bsandbag|\btrx\b/, "other"], [/\bbody ?weight|\bpush ?ups?\b|\bpull ?ups?\b|\bchin ?ups?\b|\bplank|\bsit ?ups?\b/, "bodyweight"]];
export function guess(name) {
  const s = String(name || "").toLowerCase(), t = TELLS.find(x => x[0].test(s)), k = /\bmachine\b/.test(s) ? null : KIT.find(x => x[0].test(s));
  return { cat: t ? t[1] : "", m: t ? t[2] : "", eq: k ? k[1] : "" };
}
