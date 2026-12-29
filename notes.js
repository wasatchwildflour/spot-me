/* Reads workout notes written the way people text them, and turns them into sets:

     Leg press
     L 50x12 60x12
     B 100 120 130 all 12 reps

   Used by "Add a past workout" (History). There's no page or app state in here: readNotes()
   takes the text and the exercise list, so it can be run and tested on its own.

   How it works: every line is split into words and numbers. Words name an exercise, a person's
   name (or their first letter) says whose sets come next, and the numbers between them make up
   a "run", like [50 x 12 60 x 12]. Runs are kept as they were typed until the exercise is known,
   because "3 x 12" means something different for push-ups than for a dumbbell. */

/* ---------- Words ---------- */
const UNITS = { lb: "lb", lbs: "lb", pound: "lb", pounds: "lb", "#": "lb", kg: "kg", kgs: "kg", kilo: "kg", kilos: "kg", rep: "r", reps: "r", set: "s", sets: "s",
  sec: "sec", secs: "sec", second: "sec", seconds: "sec", min: "min", mins: "min", minute: "min", minutes: "min", hr: "hr", hrs: "hr", hour: "hr", hours: "hr",
  // Numbers that aren't sets: "3.5 mph", "2 miles", "12 % incline".
  s: "sec", day: "skip", days: "skip", week: "skip", weeks: "skip", mph: "skip", mile: "skip", miles: "skip", mi: "skip", cal: "skip", cals: "skip", calories: "skip", bpm: "skip", "%": "skip", percent: "skip" };
const LEVEL = new Set(["level", "lvl", "lv", "resistance"]), SPEED = new Set(["speed", "incline", "grade", "pace"]);
const FILL = new Set(["and", "did", "then", "of", "for", "with", "on", "the", "a", "an", "at", "by", "was", "were", "also", "to", "i", "my", "her", "his"]);
const PARTS = new Set(["leg", "legs", "side", "sides", "arm", "arms", "hand", "hands"]);
// Spellings that mean the same word. Everything is singular by the time it's looked up here.
const SAME = { db: "dumbbell", dumbell: "dumbbell", dumbel: "dumbbell", bb: "barbell", ext: "extension", extention: "extension", tri: "tricep", bi: "bicep", ham: "hamstring", hammy: "hamstring", quad: "quad", flye: "fly", flie: "fly", calve: "calf",
  // "aductor" (one d) is a common way to write adductor.
  aductor: "adductor", aduction: "adductor", adduction: "adductor", adducter: "adductor", abduction: "abductor", abducter: "abductor", one: "single", crusher: "crusher", rowing: "row", running: "run", jogging: "jog", walking: "walk", biking: "bike", cycling: "bike", shoulder: "shoulder", ez: "ezbar" };
const JOIN = [[/\browing machine\b/g, "rower"], [/\b(pull|push|chin|step) (downs?|ups?)\b/g, "$1$2"], [/\bt bar\b/g, "tbar"], [/\bez bar\b/g, "ezbar"], [/\bdead lift/g, "deadlift"], [/\bkick back/g, "kickback"], [/\bstair (master|climber)\b/g, "stair$1"], [/\bjump rope\b/g, "jumprope"], [/\bpec deck\b/g, "pecdeck"], [/\bpress down/g, "pushdown"], [/\bover head\b/g, "overhead"]];
// Words that say little about which exercise it is.
const LIGHT = { machine: .3, cable: .7, dumbbell: .7, barbell: .7, single: .8, leg: .8, seated: .6, standing: .6, press: .8, hip: .5, assisted: .2, bodyweight: .2, weighted: .3, bent: .5, over: .3,
  plate: .2, plated: .2, loaded: .2, heavy: .2, light: .2, regular: .2, normal: .2, alternating: .2 };

/* Other names for each exercise, on top of its own. "|" between names. */
const ALSO = {
  "bb-bench": "bench|bench press|flat bench|flat bench press", "db-bench": "dumbbell bench|dumbbell press|flat dumbbell press", "machine-chest": "chest press|chest press machine", "smith-bench": "smith bench",
  pushup: "pushup", "incline-bb": "incline bench|incline bench press|incline press", "incline-db": "incline dumbbell bench|incline dumbbell press", "incline-machine": "incline chest press", "decline-press": "decline bench|decline press", dip: "dip|chest dip",
  "cable-fly": "cable fly|cable crossover", "pec-deck": "pecdeck|pec fly|chest fly|fly|fly machine", "db-fly": "dumbbell fly|incline fly", "sa-cable-fly": "single arm fly",
  "lat-pulldown": "lat pulldown|lat pull|pulldown|wide grip pulldown", pullup: "pullup|assisted pullup", chinup: "chinup", "cg-pulldown": "close grip pulldown|narrow pulldown", "sa-pulldown": "single arm pulldown", "straight-arm": "straight arm pulldown",
  "seated-row": "cable row|seated row|low row|row", "bb-row": "barbell row|bent over row", "db-row": "dumbbell row|single arm row", "machine-row": "machine row|row machine|chest supported row", tbar: "tbar|tbar row",
  deadlift: "deadlift", "back-ext": "back extension|hyperextension|hyper", "back-ext-machine": "back extension machine|lower back machine", shrug: "shrug", "bb-shrug": "barbell shrug", farmer: "farmer carry|farmer walk|carry",
  ohp: "ohp|overhead press|military press|barbell shoulder press", "db-shoulder": "dumbbell shoulder press|dumbbell overhead press", "machine-shoulder": "shoulder press|shoulder press machine", "front-raise": "front raise",
  "lat-raise": "lateral raise|side raise|side lateral|lat raise|dumbbell lateral", "cable-lat": "cable lateral|cable lat raise", "machine-lat": "lateral raise machine|machine lat raise", upright: "upright row", "rear-delt": "rear delt|rear delt fly|rear delt machine|reverse fly machine", "face-pull": "face pull", "db-reverse-fly": "reverse fly|dumbbell reverse fly",
  "bb-curl": "barbell curl|ezbar curl|bar curl", "db-curl": "curl|bicep curl|dumbbell bicep curl|dumbbell curl", "cable-curl": "cable bicep curl", preacher: "preacher|preacher curl", "conc-curl": "concentration curl",
  pushdown: "pushdown|tricep pushdown|rope pushdown|tricep rope|tricep extension|tricep pulldown|tricep", "bar-pushdown": "bar pushdown", "oh-ext": "overhead tricep extension|overhead tricep|overhead extension", skull: "skull crusher|skullcrusher", cgbp: "close grip bench", "tri-dip-machine": "dip machine|tricep dip|tricep dip machine", "db-kickback": "tricep kickback|kickback",
  hammer: "hammer|hammer curl", "rope-hammer": "rope curl", "reverse-curl": "reverse curl", "wrist-curl": "wrist curl",
  squat: "squat|back squat|barbell squat", goblet: "goblet|goblet squat", "leg-press": "leg press|sled|leg sled", hack: "hack squat", "smith-squat": "smith squat", "split-squat": "split squat|bulgarian|bulgarian split squat", lunge: "lunge|dumbbell lunge",
  "leg-ext": "leg extension|quad extension|extension", "sl-leg-ext": "single leg extension", rdl: "rdl|romanian deadlift|stiff leg deadlift", "db-rdl": "dumbbell rdl", "lying-curl": "lying curl|lying hamstring curl", "seated-curl": "seated curl|leg curl|hamstring curl|seated hamstring curl",
  "hip-thrust": "hip thrust|barbell hip thrust|glute bridge", "glute-machine": "hip thrust machine|glute machine|glute drive", kickback: "glute kickback|kickback|cable kickback", abductor: "abductor|hip abductor|outer thigh|ab", adductor: "adductor|hip adductor|inner thigh|ad", "step-up": "stepup", sumo: "sumo squat",
  "standing-calf": "calf raise|standing calf", "seated-calf": "seated calf", "lp-calf": "leg press calf|calf press on leg press", "calf-ext": "calf extension|calf press|calf machine|calf", "db-calf": "dumbbell calf raise|single leg calf raise",
  "ab-machine": "ab crunch|crunch|crunch machine|ab machine|abs|ab", "cable-crunch": "cable crunch", "hang-knee-raise": "knee raise|leg raise|hanging leg raise", plank: "plank",
  "tm-incline": "incline walk|treadmill|treadmill walk|walk|incline treadmill", stairmaster: "stairmaster|stairclimber|stair", "tm-run": "treadmill run|run|jog", bike: "bike|spin|spin bike|exercise bike", elliptical: "elliptical", rower: "rower|row machine|erg",
  "outdoor-run": "outside run|outdoor run|outside walk|outdoor walk", "tm-sprints": "sprint|treadmill sprint", "jump-rope": "jumprope", burpees: "burpee", "mtn-climbers": "mountain climber|high knee",
};

/* ---------- Matching a name to an exercise ---------- */
function word(w) {
  w = w.replace(/'s?$/, "");
  if (w.length > 3 && /[^su]s$/.test(w)) w = /(sh|ch|x)es$/.test(w) || /sses$/.test(w) ? w.slice(0, -2) : w.slice(0, -1);
  if (/sses$/.test(w)) w = w.slice(0, -2);
  return SAME[w] || w;
}
export function nameWords(s) {
  let t = String(s || "").toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  for (const [re, to] of JOIN) t = t.replace(re, to);
  return t.split(" ").filter(w => w && !FILL.has(w)).map(word);
}
function close(a, b) { // the same word, give or take one letter
  if (a === b) return 1;
  if (/^a[bd]d/.test(a) && /^a[bd]d/.test(b)) return 0; // abductor and adductor are opposites
  if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return a.length >= 4 && b.startsWith(a) ? .8 : 0;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const ra = a.slice(i), rb = b.slice(i);
  return ra.slice(1) === rb || ra === rb.slice(1) || ra.slice(1) === rb.slice(1) || (ra[0] === rb[1] && ra[1] === rb[0] && ra.slice(2) === rb.slice(2)) ? .85 : 0;
}
const weight = w => LIGHT[w] || 1;
let book = null, bookFor = null;
function phrases(list) {
  if (bookFor && bookFor.length === list.length && bookFor.every((e, i) => e === list[i])) return book;
  const rows = [], vocab = new Set();
  for (const e of list) for (const p of [e.n.replace(/\(.*?\)/g, ""), ...(ALSO[e.id] || "").split("|")]) { const ws = nameWords(p); if (ws.length) { rows.push({ id: e.id, cat: e.cat, ws }); ws.forEach(w => vocab.add(w)); } }
  bookFor = list.slice(); return (book = { rows, vocab });
}
// Best guesses for a name, best first: [{ id, s, exact, odd }]. odd: it has a word that isn't in any
// exercise's name ("belt squat"), so it's only ever a guess. ctx.done: how often each exercise has been
// logged. ctx.says: names fixed by hand before. cat: what the rest of the workout is about.
export function matchName(said, ctx, cat) {
  const q = nameWords(said); if (!q.length) return [];
  const known = ctx.says && ctx.says[q.join(" ")];
  const { rows, vocab } = phrases(ctx.list), best = {};
  if (known && ctx.list.some(e => e.id === known)) best[known] = { id: known, s: 2, exact: true, odd: false };
  const has = q.map(w => vocab.has(w) || [...vocab].some(v => close(w, v)) ? 1 : 0), odd = q.some((w, i) => !has[i] && !LIGHT[w]);
  const qw = q.map((w, i) => has[i] ? weight(w) : .25), total = qw.reduce((a, b) => a + b, 0);
  for (const r of rows) {
    let hit = 0; const used = new Set();
    q.forEach((w, i) => { let b = 0, bj = -1; r.ws.forEach((v, j) => { if (used.has(j)) return; const c = close(w, v); if (c > b) { b = c; bj = j; } }); if (bj >= 0) { used.add(bj); hit += b * qw[i]; } });
    if (!hit) continue;
    const missed = r.ws.reduce((n, v, j) => n + (used.has(j) ? 0 : weight(v)), 0);
    let s = hit / (total + .3 * missed); const exact = s > .999;
    s += Math.min(.12, .04 * ((ctx.done || {})[r.id] || 0));
    // One loose word ("curl", "ab") leans hard on what kind of workout it was.
    if (cat && cat !== "full") s += r.cat === cat ? .1 : q.length === 1 ? -.35 : -.1;
    if (!best[r.id] || s > best[r.id].s) best[r.id] = { id: r.id, s, exact, odd };
  }
  return Object.values(best).sort((x, y) => y.s - x.s);
}

/* ---------- Numbers ---------- */
const rep = (n, s) => Array.from({ length: Math.max(1, Math.min(12, Math.round(n))) }, () => ({ ...s }));
// One run of numbers as sets [{ w, r, u }]. w null: no weight. r null: the reps weren't given.
export function toSets(run, ex) {
  const at = [], bw = !!(ex && ex.bw), light = !ex || ex.eq === "dumbbell" || ex.eq === "band";
  // Put units on their numbers, and read 1:30 as a time.
  for (let i = 0; i < run.length; i++) {
    const x = run[i], p = at[at.length - 1];
    if (x.k === "u") { if (p && p.k === "n" && !p.u) p.u = x.u; continue; }
    if (x.k === "n" && p && p.k === ":" && at.length > 1 && at[at.length - 2].k === "n") { at.pop(); const m = at.pop(); at.push({ k: "n", v: m.v * 60 + x.v, u: "sec" }); continue; }
    if (x.k === "n" && p && (p.k === "lvl" || p.k === "spd")) { at.pop(); at.push({ k: "n", v: x.v, u: p.k === "lvl" ? "lvl" : "skip" }); continue; }
    at.push({ ...x });
  }
  const A = at.filter(x => x.k !== ":" && x.k !== "lvl" && x.k !== "spd" && x.u !== "skip"), n = i => A[i] && A[i].k === "n" ? A[i] : null, is = (i, k) => !!A[i] && A[i].k === k;
  const secs = x => x.u === "min" ? x.v * 60 : x.u === "hr" ? x.v * 3600 : x.v, mins = x => x.u === "hr" ? x.v * 60 : x.u === "sec" ? Math.round(x.v / 6) / 10 : x.v;
  if (ex && ex.cardio) {
    const lvl = A.find(x => x.k === "n" && x.u === "lvl"), nums = A.filter(x => x.k === "n" && x.u !== "lvl"), timed = nums.filter(x => ["min", "hr", "sec"].includes(x.u));
    return (timed.length ? timed : nums.slice(0, 1)).map(x => ({ w: lvl ? lvl.v : null, r: mins(x) }));
  }
  const out = []; let loose = [], first = false;
  const W = x => x == null ? null : x.v, U = x => x && x.u === "kg" ? "kg" : undefined;
  const R = x => ex && ex.time ? secs(x) : x.v;
  const put = (w, r, times) => out.push(...rep(times || 1, { w: W(w), r: r == null ? null : R(r), u: U(w) }));
  // Numbers with no "x": after a set they're more reps at that weight (100x12, 12, 10); before one
  // they're weights done for the same reps (100 120 130 x 12).
  const settle = r => {
    if (!loose.length) return; const l = loose; loose = [];
    if (out.length && l.every(x => x.v <= 30 && x.u !== "lb" && x.u !== "kg")) { const w = out[out.length - 1]; l.forEach(x => out.push({ w: w.w, r: R(x), u: w.u })); }
    else l.forEach(x => put(x, r));
  };
  for (let i = 0; i < A.length;) {
    const a = A[i];
    if (a.k === "n" && a.u === "s") { // 3 sets of 10 at 50 | 3 sets of 10 | 3 sets 90 x 12 | 90 x 12, 3 sets
      const j = is(i + 1, "x") ? i + 2 : i + 1, m = n(j);
      if (m && is(j + 1, "x") && n(j + 2)) { settle(); put(m, n(j + 2), a.v); i = j + 3; continue; }
      if (m && is(j + 1, "at") && n(j + 2)) { settle(); put(n(j + 2), m, a.v); i = j + 3; continue; }
      if (m) { const w = loose.length === 1 ? loose.pop() : null; settle(); put(w, m, a.v); i = j + 1; continue; }
      if (out.length && !loose.length) { const last = out[out.length - 1]; out.push(...rep(a.v, last).slice(1)); }
      i++; continue;
    }
    if (a.k === "n" && is(i + 1, "x") && n(i + 2)) {
      const b = n(i + 2);
      if (is(i + 3, "x") && n(i + 4)) { // a chain: 100x12x3, 3x12x100, 3x100x12 or 100x12x10x8
        const ch = [a, b]; let j = i + 3; while (is(j, "x") && n(j + 1)) { ch.push(n(j + 1)); j += 2; }
        const c = ch[2]; settle();
        if (ch.length > 3) ch.slice(1).forEach(x => put(a, x));
        else if (a.v <= 6 && c.v > 6 || a.v <= 10 && (b.v > 30 || c.v > 30)) { if (c.v > b.v) put(c, b, a.v); else put(b, c, a.v); }
        else if (c.v <= 6) put(a, b, c.v); else { put(a, b); put(a, c); }
        i = j; continue;
      }
      if (is(i + 3, "at") && n(i + 4)) { settle(); put(n(i + 4), b, a.v); i += 5; continue; } // 3x10 at 50
      if (a.v <= 10 && b.v <= 30 && n(i + 3) && ["lb", "kg"].includes(A[i + 3].u) && !is(i + 4, "x")) { settle(); put(A[i + 3], b, a.v); i += 4; continue; } // 3x10 50 lb
      if (loose.length === 1 && ["lb", "kg"].includes(loose[0].u) && a.v <= 10) { put(loose.pop(), b, a.v); i += 3; continue; } // 50 lb 3x10
      if (!a.u && (bw ? a.v <= 10 : a.v <= 5 && !light)) { settle(); put(null, b, a.v); i += 3; continue; } // 3x12 with no weight
      settle(b); put(a, b); i += 3; continue;
    }
    if (a.k === "n" && is(i + 1, "at") && n(i + 2)) { settle(); put(n(i + 2), a); i += 3; continue; } // 12 at 90
    if (a.k === "n" && a.u === "r") { // 90 lb 12 reps | 100 120 130, 12 reps | 12 reps
      if (loose.length) { const l = loose; loose = []; if (first) { const w = l[0]; [...l.slice(1), a].forEach(x => put(w, x)); } else l.forEach(x => put(x, a)); } else put(null, a);
      i++; continue;
    }
    if (a.k === "n") { loose.push(a); i++; continue; }
    if (a.k === "x" && n(i + 1)) { // x15: reps only, or "20 each leg x 12"
      const r = n(i + 1);
      if (loose.length) { const w = loose.pop(); settle(r); put(w, r); } else if (out.length) { const l = out[out.length - 1]; out.push({ w: l.w, r: R(r), u: l.u }); } else put(null, r);
      i += 2; continue;
    }
    if (a.k === "all") { // all 10 | all x 10 | all for 10 reps
      const j = is(i + 1, "x") || is(i + 1, "at") ? i + 2 : i + 1, r = n(j);
      if (r) { const l = loose; loose = []; l.forEach(x => put(x, r)); out.all = R(r); i = j + 1; continue; }
    }
    if (a.k === "each" && loose.length === 1 && !out.length) first = true; // 20 each leg 12 12 10
    i++;
  }
  if (loose.length) {
    const rest = loose.slice(1), top = Math.max(0, ...rest.map(x => x.v));
    if (rest.length && !bw && !out.length && (first || (top <= 25 && loose[0].v >= 20 && loose[0].v >= 1.4 * top))) { const w = loose[0]; rest.forEach(x => put(w, x)); }
    else if (bw || (ex && ex.time)) loose.forEach(x => put(null, x));
    else settle(null);
  }
  // One "kg" in a run covers the weights beside it.
  if (out.some(s => s.u === "kg") && !run.some(x => x.k === "u" && x.u === "lb")) out.forEach(s => { if (s.w != null) s.u = "kg"; });
  const all = out.all, ok = out.filter(s => (s.w == null || (s.w >= 0 && s.w <= 2000)) && (s.r == null || (s.r > 0 && s.r <= 3600)));
  ok.forEach(s => { if (!s.u) delete s.u; }); if (all) ok.all = all;
  return ok;
}

/* ---------- Lines ---------- */
const DATE = /^(?:(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?\b[\s,.:]*)?(?:(?:jan|feb|mar|apr|may|june?|july?|aug|sept?|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(?:st|nd|rd|th)?(?:,?\s+\d{2,4})?|\d{1,2}[/.-]\d{1,2}(?:[/.-]\d{2,4})?)?\s*:?$/i;
const TIME = /^\d{1,2}(?::\d\d)?\s*(?:am|pm)?(?:\s*(?:-|–|to)\s*\d{1,2}(?::\d\d)?)?\s*(?:am|pm)\.?$/i;
const WARM = /^(?:warm ?ups?|wu)(?: sets?)?$/;
const TITLE = /^(?:legs?|back|arms?|chest|shoulders?|cardio|core|full body|push|pull|upper(?: body)?|lower(?: body)?|back (?:and|&) shoulders)(?: day| workout)?\s*:?$/i;
function split(line) {
  return line.toLowerCase().replace(/^\s*(?:\d{1,2}[.)]|[-•–—*])\s+/, "").replace(/[×✕✖*]/g, " x ").replace(/[’`]/g, "'")
    // "90 c 12": c sits right next to x on the keyboard.
    .replace(/(\d)\s*c\s*(?=\d)/g, "$1 x ").replace(/(\d)\s*(lbs?|kgs?)\s*x/g, "$1 $2 x ").replace(/\bw\/\s*/g, " with ")
    .match(/\d+(?:\.\d+)?|\.\d+|[a-z]+(?:'[a-z]+)?|[@:,;/&+()#%°-]/g) || [];
}
// ctx: { list: exercises, names: { a: ["blake", "b"], b: [...] }, me, done, says }
// Sets with no name in front belong to ctx.me ("a", "b" or "ab" for both). A name said before an
// exercise ("Lauren", then "Curl") goes for the exercises after it too, until another name; one said
// before sets ("Curl", then "L 40x15") is only for that exercise.
// Returns { items: [{ said, id, sure, runs, log: { a, b }, note }], unread: [lines], cat, twice, named }.
export function readNotes(text, ctx) {
  let items = [], named = false; const unread = []; let cur = null, who = null, head = null, fresh = false;
  const person = (t, next, i) => {
    if (t === "both" || t === "we" || t === "us") return "ab";
    for (const a of ["a", "b"]) for (const n of ctx.names[a]) {
      if (n.length > 1 ? t === n || t === n + "'s" : t === n && (next === undefined || /^[\d:.-]/.test(next) || (i === 0 && next === "did"))) return a;
    }
    return null;
  };
  for (const raw of String(text || "").split(/\r?\n/)) {
    const line = raw.trim(); if (!line || DATE.test(line) || TITLE.test(line) || TIME.test(line)) continue;
    const tk = split(line); let words = [], run = [], sets = false, lost = false, wu = false;
    const real = () => words.some(w => !FILL.has(w));
    const endRun = () => { if (!run.length) return; if (run.some(x => x.k === "n")) { if (cur) { cur.runs.push({ who: who || ctx.me, run, wu }); sets = true; fresh = false; } else lost = true; } run = []; wu = false; };
    const name = () => {
      if (cur && WARM.test(words.join(" "))) { endRun(); wu = true; }
      else if (real()) { endRun(); cur = { said: words.join(" ").replace(/^warm ?up /, ""), runs: [] }; items.push(cur); if (fresh) head = who; else who = head; }
      words = [];
    };
    for (let i = 0; i < tk.length; i++) {
      const t = tk[i], next = tk[i + 1], num = /^[\d.]/.test(t), p = num ? null : person(t, next, i);
      if (p) { name(); endRun(); who = p; fresh = named = true; continue; }
      if (num) { if (next === "degree" || next === "degrees" || next === "°") { i++; continue; } name(); run.push({ k: "n", v: +t }); continue; }
      // "Pull-ups x 8" or "Pull-ups bw x 8": the name ends at the x.
      if (words.length && ((t === "x" && /^\d/.test(next || "")) || ((t === "bw" || t === "bodyweight") && /^(x|\d)/.test(next || "")))) name();
      const u = Object.prototype.hasOwnProperty.call(UNITS, t) ? UNITS[t] : null;
      if (!words.length) {
        if (t === "x" || t === "by" || (t === "for" && run.length && /^\d/.test(next || ""))) { run.push({ k: "x" }); continue; }
        if (t === "@" || (t === "at" && /^\d/.test(next || ""))) { run.push({ k: "at" }); continue; }
        if (t === "all" && (run.length || /^\d/.test(next || ""))) { run.push({ k: "all" }); continue; }
        if (run.length && u) { run.push({ k: "u", u }); continue; }
        if (run.length && (t === "each" || t === "per")) { run.push({ k: "each" }); if (PARTS.has(next)) i++; continue; }
        // 135/10 is weight and reps; 12/10/8 is a list.
        if (run.length && t === "/" && tk[i + 2] !== "/" && tk[i - 2] !== "/" && /^\d/.test(next || "")) { run.push({ k: "x" }); continue; }
        if (run.length && t === ":" && /^\d/.test(next || "")) { run.push({ k: ":" }); continue; }
        if (LEVEL.has(t) && /^\d/.test(next || "")) { run.push({ k: "lvl" }); continue; }
        if (SPEED.has(t) && run.length) { if (/^\d/.test(next || "")) run.push({ k: "spd" }); continue; }
        // A comma ends one set and starts the next; so does "bw" (body weight).
        if (/^[,;&+]$/.test(t) || (cur && (t === "bw" || t === "bodyweight"))) { if (run.length) run.push({ k: "," }); continue; }
        if (FILL.has(t)) continue;
      } else if (LEVEL.has(t) && /^\d/.test(next || "")) { name(); run.push({ k: "lvl" }); continue; }
      if (/^[a-z]/.test(t)) words.push(t);
    }
    // Words after the sets on a line are a note ("90x12 felt easy"); words on their own name the next exercise.
    if (real() && (sets || run.some(x => x.k === "n")) && cur) { endRun(); cur.note = [cur.note, words.join(" ")].filter(Boolean).join(", "); words = []; }
    name(); endRun(); if (lost) unread.push(line);
  }
  const bare = items.filter(x => !x.runs.length); items = items.filter(x => x.runs.length);
  // First pass on the names alone, then again knowing what kind of workout it was.
  const vote = {}; for (const x of items) { const [m] = matchName(x.said, ctx); if (m && m.s >= .8) { const c = ctx.list.find(e => e.id === m.id).cat; vote[c] = (vote[c] || 0) + 1; } }
  const top = Object.entries(vote).sort((x, y) => y[1] - x[1]), cat = top.length && top[0][1] >= 2 && (!top[1] || top[0][1] > top[1][1]) ? top[0][0] : null;
  for (const x of items) {
    const [m, m2] = matchName(x.said, ctx, cat);
    x.id = m && m.s >= .45 ? m.id : null; x.sure = !!x.id && !m.odd && m.s >= .78 && (!m2 || m.s - m2.s >= .05 || (m.exact && !m2.exact));
    setLog(x, ctx.list.find(e => e.id === x.id));
  }
  // A sentence with a number in it ("we did this 2 days ago") isn't an exercise.
  items = items.filter(x => { const l = [...x.log.a, ...x.log.b]; if (l.length && (x.id || l.some(s => s.w != null && s.r != null))) return true; if (l.length || x.id) unread.push(x.said); return false; });
  for (const x of bare) { const [m] = matchName(x.said, ctx, cat); if (m && m.s >= .7) unread.push(x.said); }
  // The same list pasted twice counts once.
  const key = x => JSON.stringify([x.said, x.log]), half = items.length / 2; let twice = false;
  if (half >= 1 && half % 1 === 0 && items.slice(0, half).every((x, i) => key(x) === key(items[i + half]))) { items = items.slice(0, half); twice = half > 1 || items[0].runs.length > 0; }
  // An exercise written up once per person is still one exercise.
  const by = {}, out = [];
  for (const x of items) { const y = x.id && by[x.id]; if (y) { y.runs.push(...x.runs); y.note = [y.note, x.note].filter(Boolean).join(", "); setLog(y, ctx.list.find(e => e.id === y.id)); } else { out.push(x); if (x.id) by[x.id] = x; } }
  return { items: out, unread, cat, twice, named };
}
// Work out an item's sets for the exercise it turned out to be.
export function setLog(x, ex) {
  x.log = { a: [], b: [] }; let all = null;
  for (const { who, run, wu } of x.runs) { const s = toSets(run, ex); if (s.all) all = s.all; for (const a of who) x.log[a].push(...s.map(y => (wu ? { ...y, wu: true } : { ...y }))); }
  // "L 50 60 70 / B 100 120 130 all 12 reps": the reps cover both.
  if (all) for (const a of ["a", "b"]) x.log[a].forEach(s => { if (s.r == null) s.r = all; });
  return x;
}
