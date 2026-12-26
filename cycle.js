// The cycle tracker's dates: which days are period days, how long cycles run, what's likely next, and
// which phase any day falls in. Plain functions with no page code, so they can be tested on their own.
// Days are "YYYY-MM-DD" text outside this file and whole day numbers inside it, which keeps
// daylight-saving changes out of the arithmetic.
export const dayN = s => Math.round(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5);
export const dayS = n => new Date(n * 864e5).toISOString().slice(0, 10);
export const okDay = s => typeof s === "string" && /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(s);
const num = (v, lo, hi, d) => { const n = Math.round(+v); return v != null && v !== "" && n >= lo && n <= hi ? n : d; };

/* meta/cycle: { on, len, per, ov, share, p: { "YYYY-MM-DD": 1 }, o: { "YYYY-MM-DD": 1 } }. p holds the
   period days and o the ovulation days set by hand (another app or a test may know better); a 0 is a day
   that was taken off again. len and per are the usual cycle and period, used until there's history.
   ov: false hides ovulation and fertile days. share is what the other phone shows: "dates" (cycle and
   strength, no moods, symptoms or notes), "all" or "none". */
export const LEN = 28, PER = 5, LUT = 14;
const dayMap = v => { const out = {}; for (const k in (v && typeof v === "object" ? v : {})) if (okDay(k) && v[k]) out[k] = 1; return out; };
export function normCyc(d) {
  d = d && typeof d === "object" ? d : {};
  return { on: !!d.on, len: num(d.len, 15, 60, LEN), per: num(d.per, 1, 12, PER), ov: d.ov !== false, share: ["all", "none"].includes(d.share) ? d.share : "dates", p: dayMap(d.p), o: dayMap(d.o) };
}
/* meta/cyclelog: { "YYYY-MM-DD": { f: flow 1-3, e: energy 1-3, m: [moods], s: [symptoms], n: note, t } }.
   Kept apart from the dates, so a phone it isn't shared with never loads it. */
const codes = v => (Array.isArray(v) ? v : []).filter(x => typeof x === "string" && /^[a-z0-9]{1,14}$/.test(x)).slice(0, 30);
export function normCycDay(x) {
  if (!x || typeof x !== "object") return null;
  const o = { f: num(x.f, 1, 3, 0), e: num(x.e, 1, 3, 0), m: codes(x.m), s: codes(x.s), n: typeof x.n === "string" ? x.n.slice(0, 300) : "", t: +x.t || 0 };
  return o.f || o.e || o.m.length || o.s.length || o.n ? o : null;
}
export function normCycLog(d) { const out = {}; for (const k in (d && typeof d === "object" ? d : {})) { const x = okDay(k) && normCycDay(d[k]); if (x) out[k] = x; } return out; }

const mean = l => l.reduce((s, x) => s + x, 0) / l.length;
const median = l => { const s = l.slice().sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// Up to two blank days in a row still count as the same period (a day that didn't get logged). A stray
// day within 10 days of a period's first day isn't a new cycle, and doesn't make the period longer.
const JOIN = 3, SOON = 10, AHEAD = 6;

/* Everything the page needs, worked out from the logged period days. c = normCyc(...), today = "YYYY-MM-DD".
   cycles: one per logged period, oldest first: { a: first day, b: last period day, len, o: ovulation day set
   by hand or null } (day numbers; the current one has len null). now: how long this cycle should be. win: how
   many days before and after ovulation count as fertile. at(day) describes any day. */
export function readCycles(c, today) {
  const t = dayN(today), runs = [];
  for (const d of Object.keys(c.p).map(dayN).sort((x, y) => x - y)) {
    const r = runs[runs.length - 1];
    if (r && d - r.b <= JOIN) r.b = d; else if (!r || d - r.a >= SOON) runs.push({ a: d, b: d });
  }
  const cycles = runs.map((r, i) => ({ a: r.a, b: r.b, len: i < runs.length - 1 ? runs[i + 1].a - r.a : null }));
  // The usual lengths: the last six cycles, leaving out a gap where a period wasn't logged. The numbers
  // typed in at the start count as one more cycle until there are three real ones.
  const usual = (list, typed) => list.length >= 3 ? mean(list) : mean([...list, typed]);
  let lens = cycles.map(x => x.len).filter(n => n >= 15 && n <= 60); const mid = lens.length ? Math.min(median(lens), 45) : 0;
  lens = lens.filter(n => n <= mid * 1.5).slice(-6);
  const pers = cycles.filter(x => x.b < t && x.b - x.a < 12).map(x => x.b - x.a + 1).slice(-6);
  const len = Math.round(usual(lens, c.len)), per = Math.min(Math.round(usual(pers, c.per)), len - 8);
  // An ovulation day set by hand counts for the cycle it falls in (the latest one, if there are several).
  const set = c.ov ? Object.keys(c.o).map(dayN).sort((x, y) => x - y) : [];
  for (const q of cycles) { const l = set.filter(d => d > q.b && d < q.a + (q.len || 60)); q.o = l.length ? l[l.length - 1] : null; }
  // The next period comes about two weeks after ovulation, so a day set in this cycle moves that too.
  const last = cycles[cycles.length - 1] || null, now = last && last.o != null ? last.o - last.a + LUT + 1 : len, due = last ? last.a + now : null;
  // The fertile days, counted the way Flo does: from five days before ovulation to one day after. With fewer
  // than three cycles to go on, or lengths that vary a lot, the day itself is less certain, so the window
  // grows on both sides, up to 14 days.
  const more = lens.length < 3 ? 3 : Math.min(7, Math.max(0, Math.max(...lens) - Math.min(...lens) - 3)), win = [5 + (more >> 1), 1 + more - (more >> 1)];
  const late = last && t > due ? t - due : 0, stale = late > 45;
  // The cycles ahead. A late period could start any day, so it's shown from today on.
  const next = []; if (last && !stale) for (let i = 0, a = Math.max(due, t); i < AHEAD; i++, a += len) next.push({ a, b: a + per - 1, len });
  const ovOf = (a, b, n) => Math.max(a + n - LUT - 1, b + 2);
  /* { n: cycle day, ph: phase or null, per: period day or 0, est: only a guess, ov/fert, set: ovulation was
       set by hand, toOv, toNext, late, soon: it's today and the period could start } */
  const at = day => {
    const d = typeof day === "string" ? dayN(day) : day; if (!last || d < cycles[0].a) return null;
    let x = null, est = false, cur = false;
    if (d < last.a) x = cycles.filter(q => q.a <= d).pop();
    else if (stale ? true : d <= t || d < next[0].a) { x = last; cur = true; }
    else { x = next.filter(q => q.a <= d).pop(); est = true; if (d >= next[AHEAD - 1].a + len) return null; }
    const n = d - x.a + 1, bled = d <= x.b || (!est && !!c.p[dayS(d)]), whole = cur ? now : x.len, m = x.o ?? null, o = m ?? ovOf(x.a, x.b, whole), end = x.a + whole;
    const r = { n, est, cur, a: x.a, per: bled ? n : 0, ph: null, ov: false, fert: false, set: m != null, toOv: o - d, toNext: end - d, late: cur ? Math.max(0, d - end) : 0, soon: cur && !stale && d === t && d >= end };
    // A cycle about twice the usual length is most likely a period that wasn't logged, so past the
    // period itself there's no telling which phase it was. The same goes for a period over a week late.
    const known = (whole <= Math.max(45, len * 1.5) || (m != null && end - m <= LUT + 4)) && r.late <= 7;
    if (bled) r.ph = "p";
    else if (known && !c.ov) r.ph = d <= o ? "f" : "l";
    else if (known) { r.ov = d === o; r.fert = d >= o - win[0] && d <= o + win[1]; r.ph = r.fert ? "o" : d < o ? "f" : "l"; }
    return r;
  };
  return { cycles, last, len, now, per, lens, win, due, late, stale, next, at, today };
}

/* What a tap does when editing dates. A day with no period near it starts one of the usual length;
   a day right beside a period is added to it; a marked day is taken off. Returns the changes: { day: 1 or 0 },
   or null for a day still to come (those can only be added to a period that's already going). */
export function tapDay(p, day, per, today) {
  if (p[day]) return { [day]: 0 };
  const d = dayN(day), near = [1, 2, 3].some(i => p[dayS(d - i)] || p[dayS(d + i)]), out = { [day]: 1 };
  if (day > today && ![1, 2, 3].some(i => p[dayS(d - i)])) return null;
  if (!near) for (let i = 1; i < per && !p[dayS(d + i)]; i++) out[dayS(d + i)] = 1;
  return out;
}

/* A typical cycle's phases as [phase, first day, last day], for drawing a chart's background. */
export function phaseSpans(len, per, ov = true, win = [5, 1]) {
  const o = Math.max(len - LUT, per + 2), a = Math.max(per + 1, o - win[0]), z = Math.min(len, o + win[1]);
  const all = ov ? [["p", 1, per], ["f", per + 1, a - 1], ["o", a, z], ["l", z + 1, len]] : [["p", 1, per], ["f", per + 1, o], ["l", o + 1, len]];
  return all.filter(([, a, b]) => b >= a);
}

/* What a day's log can hold: code -> label. The codes are also the names of the pictures in pixels.js. */
export const MOODS = { happy: "Happy", calm: "Calm", energetic: "Energetic", swings: "Mood swings", irritated: "Irritable", sad: "Sad", anxious: "Anxious", foggy: "Foggy" };
export const SYMPTOMS = { fine: "All good", cramps: "Cramps", headache: "Headache", bloating: "Bloating", tender: "Tender breasts", acne: "Breakouts", backache: "Backache", tired: "Tired", cravings: "Cravings", insomnia: "Bad sleep", nausea: "Nausea", spotting: "Spotting" };
export const ENERGY = ["Low", "Okay", "High"], FLOWS = ["Light", "Medium", "Heavy"];

/* One tip a day. The first two of each phase also fit with ovulation turned off (birth control), so they
   don't mention hormones. PARTNER is what the other phone gets. */
export const TIPS = {
  p: ["No need to skip the gym on your period. If it's a rough day, go lighter and call it a win.", "Easy movement can take the edge off cramps for some people. A walk counts.", "Heavy days can run your iron down. Beef, beans, lentils and spinach help put it back.", "Back or hips tight? Give the warm-up a few extra minutes."],
  f: ["Energy often climbs after a period. Good week to try the next weight up.", "Feeling good? Add a rep or two to last time's sets.", "Estrogen is rising now. Some people feel stronger, some notice nothing. Your own numbers are below."],
  o: ["Feeling strong? Good time to try a heavier set, with a spotter.", "A twinge on one side around ovulation is common. It usually passes in a day or two.", "Your body runs a touch warmer after ovulation, so bring extra water."],
  l: ["Tired? Longer rests between sets are fair game.", "The scale can creep up before a period. It's mostly water, and it comes back down.", "Sleep can be lighter before a period. After a rough night, repeat last time's weights instead of going up."],
  late: ["A few days late is common. Stress, travel, being sick and hard training can all move a cycle."],
};
export const PARTNER = {
  p: ["Check in before picking today's workout. A lighter day or a walk together might be welcome.", "Cramps can make a heavy leg day miserable. Let {name} call the weights."],
  f: ["Energy often climbs this week. Good time to go for a new best together.", "Up for it? Let {name} pick the next weight up."],
  o: ["Offer a spot if {name} goes for a heavy set.", "Bring extra water for two today."],
  l: ["Longer rests might be welcome this week. Ask, don't assume.", "Sleep can be lighter before a period. An easy warm-up together goes a long way."],
  late: ["Nothing to do here but be nice."],
};
