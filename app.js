import { CATS, CAT_ORDER, PLAN_ORDER, LIFT_CATS, SKIPS, ROUTINES, fullKey, EQ, EQ_GROUPS, HOME, WHERE, EX, EXM } from "./exercises.js";
import { firebaseConfig } from "./config.js";
import { catIcon, CAT_COLORS } from "./cat-icons.js";
import { readNotes, setLog as notesToLog, nameWords, matchName } from "./notes.js";
import { WORKS, normMoves, normX, normW, useOwn, typeOf, guess } from "./own.js";
import { LEN, LUT, dayN, dayS, normCyc, normCycDay, normCycLog, readCycles, tapDay, phaseSpans, MOODS, SYMPTOMS, ENERGY, FLOWS, TIPS, PARTNER } from "./cycle.js";
import { fitStrength, PLAIN, PH } from "./strength.js";
import { px } from "./pixels.js";

/* ================= Icons ================= */
const IC = {
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  swap:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
  up:'<path d="M12 19V5M6 11l6-6 6 6"/>', down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
  move:'<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>', grip:'<path d="M5 8h14M5 12h14M5 16h14"/>',
  core:'<path d="M7.5 4h9l-.8 16H8.3z"/><path d="M12 4v16M7.8 9.4h8.4M8 14.6h8"/>',
  shuffle:'<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>',
  flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  repeat:'<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
  play:'<path d="M7 4.5v15l12-7.5z"/>',
  video:'<rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>', check:'<path d="M5 12l5 5L20 7"/>',
  pin:'<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v2a3 3 0 0 0 4 3M16 6h4v2a3 3 0 0 1-4 3M12 13v4M8 21h8M9 17h6"/>',
  medal:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
  chart:'<path d="M3 20h18M5 16l5-6 4 3 6-8"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  cue:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  warn:'<path d="M12 3l10 18H2zM12 10v4M12 17h.01"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.5.6 4 2.8 4 6"/>',
  chev:'<path d="M9 6l6 6-6 6"/>', backArrow:'<path d="M15 6l-6 6 6 6"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  download:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>', upload:'<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
  flame:'<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 3s0-4 0-7z"/>',
  star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  barbell:'<path d="M2 12h20M5 8v8M8 6v12M16 6v12M19 8v8"/>',
  dumbbell:'<path d="M8 12h8M4 9.5v5M7 7v10M17 7v10M20 9.5v5"/>',
  machine:'<rect x="4" y="3" width="10" height="18" rx="1"/><path d="M4 8h10M4 12h10M4 16h10M19 3v18M19 8h-5"/>',
  cable:'<path d="M4 3h16M12 3v4"/><circle cx="12" cy="9" r="2"/><path d="M12 11v6M8 20l4-3 4 3"/>',
  bodyweight:'<circle cx="12" cy="4.5" r="2"/><path d="M5 9h14M12 9v6M12 15l-4 6M12 15l4 6"/>',
  band:'<path d="M6 4c-3 5-3 11 0 16M18 4c3 5 3 11 0 16M6 4h12M6 20h12"/>',
  tool:'<path d="M3 8h18M6 8v2M18 8v2M12 8v7"/><circle cx="12" cy="18" r="3"/>',
  other:'<path d="M9 9.8 7.6 5.4A1.5 1.5 0 0 1 9 3.5h6a1.5 1.5 0 0 1 1.4 1.9L15 9.8"/><circle cx="12" cy="15" r="6"/>',
  legs:'<path d="M3 7h18M4.5 5v4M19.5 5v4"/><circle cx="12" cy="4" r="1.8"/><path d="M12 7v5"/><path d="M12 12l-4.5 2 1.5 6.5M12 12l4.5 2-1.5 6.5"/><path d="M7.5 20.5h3M13.5 20.5h3"/>',
  chest:'<path d="M2.5 6.5h19M4.5 4.5v4M19.5 4.5v4"/><path d="M8 6.5v3.5l1.5 2M16 6.5v3.5l-1.5 2"/><circle cx="12" cy="11.5" r="1.6"/><path d="M3 15h18M6 15v5M18 15v5"/>',
  back:'<path d="M3 3.5h18"/><path d="M7 3.5l2.2 5.5M17 3.5l-2.2 5.5"/><circle cx="12" cy="7.5" r="2"/><path d="M8.5 11h7l-1.2 5.5h-4.6z"/><path d="M10 16.5l-.5 4.5M14 16.5l.5 4.5"/>',
  shoulders:'<path d="M4 3.5h4.5M15.5 3.5H20"/><path d="M6.2 3.5v6.5l2.8 2M17.8 3.5v6.5l-2.8 2"/><circle cx="12" cy="8.5" r="2"/><path d="M9 12h6l-.8 4.5h-4.4z"/><path d="M10 16.5l-.5 4.5M14 16.5l.5 4.5"/>',
  arms:'<path d="M4 19c0-5 2.5-8 5.5-9l1.5-4.5c.4-1 1.3-1.5 2.3-1.5H15l-.5 2.5-2 1 .8 3c3.5-1 6.7 1.2 6.7 4.5 0 3-2.8 5-6.5 5H6c-1.2 0-2-.8-2-1z"/><path d="M10 14.5c1.5 1 3.5 1 5-.5"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  cardio:'<path d="M3 12h4l2-5 3 10 2-5h7"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  home:'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
  ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
  // Bathroom scale: dial up top, two footpads below.
  scale:'<rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8.5 9.5a3.5 3.5 0 0 1 7 0zM12 9.5l1.3-2.2"/><rect x="6.5" y="12.5" width="4" height="5.5" rx="2"/><rect x="13.5" y="12.5" width="4" height="5.5" rx="2"/>',
  backspace:'<path d="M21 5H9l-6 7 6 7h12z"/><path d="M12 9l6 6M18 9l-6 6"/>',
  next:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  food:'<path d="M6 3v6a2 2 0 0 0 4 0V3M8 3v18M18 21V3c-2.4 1.4-3.8 4.2-3.8 7.8 0 1.5 1 2.7 2.5 2.7H18"/>',
  scan:'<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M7 8v8M10.5 8v8M14 8v8M17 8v8"/>',
  camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
  sparkle:'<path d="M11 3l1.6 5.4L18 10l-5.4 1.6L11 17l-1.6-5.4L4 10l5.4-1.6zM18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  up:'<path d="M6 14l6-6 6 6"/>',
  save:'<path d="M6 4h12v16l-6-4.5L6 20z"/>',
  key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20 3M15.5 7.5l3 3M18 5l2.5 2.5"/>',
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`;
const mi = n => `<svg class="mi" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`;
const eqPill = eq => `<span class="pill">${mi(eq)}${EQ[eq]}</span>`;
// Equipment and focus pills for an exercise; full-body days also name the muscle group.
// Muscles an exercise works, from its "Chest, triceps, front delts" text; the first is the main one.
const muscles = ex => String(ex.m || "").split(",").map(s => s.trim()).filter(Boolean).map(s => s[0].toUpperCase() + s.slice(1));
const muPills = ex => muscles(ex).map((m, i) => `<span class="pill mu${i ? "" : " main"}">${esc(m)}</span>`).join("");
const exTags = (ex, full) => eqPill(ex.eq) + (full ? `<span class="pill">${esc(CATS[ex.cat].n)}</span>` : "") + muPills(ex);

const APP_VERSION = 39; // keep in step with CACHE in sw.js
// The Food tab (food log, barcode scanning, plate photos) is switched off for now; the user asked on
// 2026-12-07. Set this to true to bring it back. Food already logged stays in Firestore and in backups.
const FOOD_ON = false;

/* ================= Utils ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const isObj = v => v && typeof v === "object" && !Array.isArray(v);
function deepMerge(t, p) { for (const k in p) { if (isObj(p[k]) && isObj(t[k])) deepMerge(t[k], p[k]); else t[k] = (isObj(p[k]) || Array.isArray(p[k])) ? clone(p[k]) : p[k]; } return t; }
// Is this the same data, whatever order the keys come in? And: just the parts of n that differ from o.
function same(a, b) {
  if (a === b) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a).filter(k => a[k] !== undefined), kb = Object.keys(b).filter(k => b[k] !== undefined);
  return ka.length === kb.length && ka.every(k => same(a[k], b[k]));
}
// The same parts of `from` that `shape` has, as they are now.
function pick(shape, from) { const out = {}; for (const k in shape) out[k] = isObj(shape[k]) && isObj(from && from[k]) ? pick(shape[k], from[k]) : clone(from && from[k] !== undefined ? from[k] : shape[k]); return out; }
function diff(n, o) { const out = {}; for (const k in n) { if (isObj(n[k]) && isObj(o && o[k])) { const d = diff(n[k], o[k]); if (Object.keys(d).length) out[k] = d; } else if (!same(n[k], o && o[k])) out[k] = n[k]; } return out; }
const DAY = 864e5;
const dstr = ms => { const d = new Date(ms); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const startOfDay = ms => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); };
// Weeks run Sunday to Saturday, the US way. weekAdd steps whole weeks; the extra half day keeps a
// daylight-saving change (a 23 or 25 hour day) from landing on the wrong Sunday.
const weekStart = ms => { const d = new Date(startOfDay(ms)); d.setDate(d.getDate() - d.getDay()); return d.getTime(); };
const weekAdd = (ws, n) => weekStart(ws + (n * 7 + .5) * DAY);
const daysAgo = ms => Math.round((startOfDay(Date.now()) - startOfDay(ms)) / DAY);
const agoText = ms => { if (ms == null) return "never"; const d = daysAgo(ms); return d === 0 ? "today" : d === 1 ? "yesterday" : d + " days ago"; };
const fmtN = n => Math.round(n).toLocaleString();
const fmtK = v => v >= 1000 ? (v / 1000).toFixed(v >= 100000 ? 0 : 1).replace(/\.0$/, "") + "k" : fmtN(v);
const fmtTime = ms => new Date(ms).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const fmtW = w => w == null || w === "" ? "BW" : (+w % 1 ? (+w).toFixed(1) : String(+w));
// Weights are always stored in lb, and every weight shows both units. A set typed in kg (machines
// labeled in kg) is marked u: "kg" and stored as lb to 3 decimals, so it reads back exactly.
const LB = 2.20462262;
const r2 = v => Math.round(v * 100) / 100, r1 = v => Math.round(v * 10) / 10;
const toU = (lb, u) => u === "kg" ? r2(+lb / LB) : r2(+lb);
const fromU = (v, u) => v == null ? null : u === "kg" ? Math.round(v * LB * 1000) / 1000 : v;
const fmtU = (lb, u) => lb == null || lb === "" ? "BW" : u === "kg" ? String(toU(lb, "kg")) : fmtW(lb);
const restTxt = s => s < 60 ? s + " sec" : s % 60 ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " min" : s / 60 + " min";
const fmtDur = ms => { const m = Math.max(0, Math.round(ms / 60000)); return m < 60 ? m + " min" : Math.floor(m / 60) + "h " + String(m % 60).padStart(2, "0") + "m"; };
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = hashStr(seed); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const newHid = () => (crypto.randomUUID ? crypto.randomUUID() : uid("h") + uid("x")).replace(/-/g, "");
function lsGet(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
const e1rm = (w, r) => (!w || !r) ? 0 : (r === 1 ? w : w * (1 + Math.min(r, 15) / 30));
// A short message at the bottom. With undo, it stays longer and has a button that calls it.
let toastT, undoFn = null; function toast(msg, undo) { let el = $("#toast"); if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); } el.textContent = msg; undoFn = undo || null; if (undo) el.insertAdjacentHTML("beforeend", '<button data-act="undo">Undo</button>'); el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; undoFn = null; }, undo ? 6500 : 2800); }
function numOrNull(v) { v = String(v).trim().replace(",", "."); if (v === "") return null; const n = parseFloat(v); return isFinite(n) ? n : null; }

/* ================= Settings & Store ================= */
const GOALS = { strength: { n: "Strength", c: [4, 4, 6], i: [3, 8, 10] }, muscle: { n: "Build muscle", c: [3, 6, 10], i: [3, 10, 15] }, tone: { n: "Tone & endurance", c: [3, 12, 15], i: [3, 15, 20] } };
// units: no longer read (v23 put the unit on each set); older versions of the app still use it. gymEq: equipment groups plans and swaps
// use first at the gym (free weights are mostly for home). bwUnit: person -> "kg" for body weight.
// says: your own names for exercises, learned when you correct one in "Add a past workout".
const defaultSettings = () => ({ athletes: { a: { name: "Blake", goal: "muscle" }, b: { name: "Lauren", goal: "muscle" } }, rest: 90, bar: 45, yellow: 7, red: 14, units: {}, gymEq: ["machine", "cable", "bodyweight"], bwUnit: {}, says: {} });
const normSettings = s => deepMerge(defaultSettings(), clone(s || {}));
// Only well-formed workouts with plain ids get in from a backup file or this phone's own copy.
const okId = s => /^[A-Za-z0-9_-]{1,80}$/.test(s);
const okWorkout = (id, x) => okId(id) && isObj(x) && +x.startedAt > 0 && (x.athletes == null || Array.isArray(x.athletes)) && (x.ex == null || (isObj(x.ex) && Object.keys(x.ex).every(okId)));
// Only well-formed weigh-ins: { "YYYY-MM-DD": { t, w } } per person.
function normBody(d) {
  const out = { a: {}, b: {} };
  for (const a of ["a", "b"]) { const m = d && isObj(d[a]) ? d[a] : {}; for (const day in m) { const e = m[day]; if (/^\d{4}-\d\d-\d\d$/.test(day) && isObj(e) && +e.w > 0) out[a][day] = { t: +e.t || new Date(day + "T12:00").getTime(), w: +e.w }; } }
  return out;
}
/* Food: each person's log, one doc per month (meta/food-2026-12):
   { a: { <entry id>: { d: "2026-12-06", t, n, b, s, q, k, p, c, f, fid, code } }, b: {...} }.
   k, p, c, f are calories and grams of protein, carbs and fat in ONE serving (s, like
   "2 tbsp (32 g)"); q is how many servings. meta/foods keeps every food used before, keyed by
   fid ("bc" + barcode, or "m…" for foods typed in), for quick re-adding, and so a barcode
   scanned once is found again without the internet. */
const FOOD_START = "2026-12";
const clampN = (v, lo, hi) => { if (v == null || v === "") return null; const n = +v; return isFinite(n) ? Math.min(hi, Math.max(lo, n)) : null; };
const cleanStr = (v, n) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n);
const okCode = v => /^\d{6,14}$/.test(String(v || ""));
function normEntry(e) {
  if (!isObj(e) || !/^\d{4}-\d\d-\d\d$/.test(e.d)) return null;
  const q = clampN(e.q, .05, 50), k = clampN(e.k, 0, 5000); if (!q || k == null) return null;
  const o = { d: e.d, t: +e.t || new Date(e.d + "T12:00").getTime(), n: cleanStr(e.n, 80) || "Food", b: cleanStr(e.b, 60), s: cleanStr(e.s, 40), q, k, p: clampN(e.p, 0, 500) || 0, c: clampN(e.c, 0, 500) || 0, f: clampN(e.f, 0, 500) || 0, fid: cleanStr(e.fid, 40) };
  if (okCode(e.code)) o.code = String(e.code); return o;
}
function normFood(d) { const out = { a: {}, b: {} }; for (const a of ["a", "b"]) { const m = d && isObj(d[a]) ? d[a] : {}; for (const id in m) { const e = normEntry(m[id]); if (e) out[a][id] = e; } } return out; }
function normFoods(d) {
  const out = {}; if (!isObj(d)) return out;
  for (const id in d) { const x = d[id], k = isObj(x) ? clampN(x.k, 0, 5000) : null; if (k == null) continue;
    out[id] = { n: cleanStr(x.n, 80) || "Food", b: cleanStr(x.b, 60), s: cleanStr(x.s, 40), k, p: clampN(x.p, 0, 500) || 0, c: clampN(x.c, 0, 500) || 0, f: clampN(x.f, 0, 500) || 0, code: okCode(x.code) ? String(x.code) : "", t: +x.t || 0, u: +x.u || 0 }; }
  return out;
}
const FB = "https://www.gstatic.com/firebasejs/10.12.2/";

const Store = {
  mode: "connecting", workouts: {}, settings: defaultSettings(), body: { a: {}, b: {} }, ver: 0, hid: lsGet("spotme.hid", null),
  food: {}, foods: {}, foodWant: new Set(), foodOn: new Set(), foodLoaded: {},
  pending: {}, sending: {}, flying: {}, tries: {}, born: {}, copied: !!lsGet("spotme.unsent", null), timers: {}, unsubs: [], F: null, db: null, authed: false, pendingWrites: false, fromCache: false, offline: false, err: null, loaded: false,
  bodyIn: false, bodyWait: null, setWait: null, retry: 0,
  cycle: normCyc(), cyclelog: {}, cycIn: false, cycWait: null, cycOff: null,
  moves: normMoves(lsGet("spotme.moves", null)), movUp: [].concat((lsGet("spotme.moves", null) || {}).up || []).map(String), movIn: false, movBad: false,
  bump() { this.ver++; scheduleRender(); },
  // Until the shared log has loaded, workouts are kept in this phone's own copy (spotme.local), and
  // they go up when it does (see adopt). Nothing logged on a weak signal gets lost, or half saved.
  get up() { return this.mode === "cloud" && this.loaded; },
  async init() {
    this.loadSaved();
    if (!firebaseConfig || !firebaseConfig.apiKey) { this.useLocal(); return; }
    try {
      const [appM, authM, F] = await Promise.all([import(FB + "firebase-app.js"), import(FB + "firebase-auth.js"), import(FB + "firebase-firestore.js")]);
      this.F = F;
      const app = appM.initializeApp(firebaseConfig);
      try { this.db = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) }); }
      catch (e) { this.db = F.getFirestore(app); }
      const auth = authM.getAuth(app);
      this.mode = "cloud"; renderSync();
      const signIn = () => authM.signInAnonymously(auth).catch(() => { this.offline = true; renderSync(); });
      authM.onAuthStateChanged(auth, u => { this.authed = !!u; if (u && this.hid && !this.unsubs.length) this.subscribe(); renderSync(); });
      signIn(); window.addEventListener("online", () => { this.offline = false; if (!auth.currentUser) signIn(); renderSync(); });
      window.addEventListener("offline", () => { this.offline = true; renderSync(); });
    } catch (e) { console.error(e); this.useLocal(true); }
  },
  useLocal(failed) {
    this.mode = "local"; this.failed = !!failed;
    this.loaded = true; this.bump(); renderSync();
  },
  // What this phone kept to itself the last time the cloud couldn't be reached.
  loadSaved() {
    const saved = lsGet("spotme.local", null); if (!isObj(saved)) return;
    this.workouts = isObj(saved.workouts) ? saved.workouts : {}; this.settings = normSettings(saved.settings); this.body = normBody(saved.body); this.foods = normFoods(saved.foods); this.cycle = normCyc(saved.cycle); this.cyclelog = normCycLog(saved.cyclelog);
    for (const m in (isObj(saved.food) ? saved.food : {})) this.food[m] = normFood(saved.food[m]);
    this.bump();
  },
  // The shared log has just loaded: anything that was only on this phone goes up (the list this returns), and
  // this phone lets go of that copy.
  adopt(next) {
    this.settle(); const up = [], left = lsGet("spotme.unsent", null);
    // Changes the phone hadn't stored when the app was closed. If that workout was finished or deleted on the
    // other phone since, it stays that way, and sets that are in the log already are never taken out.
    if (isObj(left) && left.hid === this.hid && isObj(left.docs)) for (const id in left.docs) {
      const p = left.docs[id], have = next[id], done = l => (Array.isArray(l) ? l : []).filter(s => s && s.d).length; if (!okId(id) || !isObj(p) || (have ? have.finishedAt : !okWorkout(id, p))) continue;
      if (have) for (const k in p.ex || {}) { const log = (p.ex[k] || {}).log, was = ((have.ex || {})[k] || {}).log || {}; for (const a in log || {}) if (done(log[a]) < done(was[a])) delete log[a]; if (log && !Object.keys(log).length) delete p.ex[k].log; if (!Object.keys(p.ex[k] || {}).length) delete p.ex[k]; }
      if (have && p.ex && !Object.keys(p.ex).length) delete p.ex;
      if (Object.keys(p).length) { next[id] = deepMerge(have || { id }, clone(p)); up.push([id, clone(p)]); }
    }
    const saved = lsGet("spotme.local", null); if (!isObj(saved)) return up;
    let n = 0;
    for (const id in (isObj(saved.workouts) ? saved.workouts : {})) {
      const w = saved.workouts[id], have = next[id]; if (!okWorkout(id, w) || (have && have.startedAt)) continue;
      // Left open and forgotten: it ended at its last set. One with nothing logged is dropped.
      if (!w.finishedAt && forgotten(w)) { const t = lastDone(w); if (!t) continue; w.finishedAt = t + 60e3; }
      w.id = id; next[id] = have ? deepMerge(w, have) : w; if (w.finishedAt) n++;
      up.push([id, clone(next[id])]);
    }
    this.bodyWait = normBody(saved.body); this.mergeBody();
    this.cycWait = isObj(saved.cycle) && saved.cycle.on ? { c: normCyc(saved.cycle), log: normCycLog(saved.cyclelog) } : null; this.mergeCycle();
    const food = isObj(saved.food) && Object.keys(saved.food).length || isObj(saved.foods) && Object.keys(saved.foods).length;
    if (food) lsSet("spotme.local", { ...saved, workouts: {}, body: {}, cycle: null, cyclelog: null }); else try { localStorage.removeItem("spotme.local"); } catch (e) {}
    if (n) toast(`Added ${n} workout${n === 1 ? "" : "s"} saved on this phone to the shared log.`);
    return up;
  },
  mergeBody() {
    const wait = this.bodyWait; if (!wait || !this.bodyIn) return; this.bodyWait = null;
    for (const a of ["a", "b"]) for (const day in wait[a]) { const e = wait[a][day], have = this.body[a][day]; if (!have || e.t > have.t) this.setBody(a, day, e); }
  },
  setHousehold(hid) {
    this.flushAll(); // unsaved edits belong to the old log, so send them before switching
    this.pending = {}; this.sending = {}; this.flying = {}; this.tries = {}; this.born = {};
    this.hid = hid; lsSet("spotme.hid", hid);
    const kept = normMoves(); for (const key of this.movUp) { const [k, id] = key.split("."); if (kept[k] && this.moves[k][id]) kept[k][id] = this.moves[k][id]; }
    this.movIn = this.movBad = false; this.putMoves(kept); // your own exercises stay with their log; only what hasn't gone up yet comes along
    this.unsubs.forEach(u => u()); this.unsubs = []; this.workouts = {}; this.body = normBody(); this.cycle = normCyc(); this.cyclelog = {}; this.cycIn = false; this.cycOff = null; this.food = {}; this.foods = {}; this.foodOn = new Set(); this.foodLoaded = {}; this.loaded = false; this.bodyIn = false; this.bump();
    if (this.mode === "cloud" && this.authed) this.subscribe();
  },
  ref(...p) { return this.F.doc(this.db, "households", this.hid, ...p); },
  subscribe() {
    const F = this.F;
    this.unsubs.push(F.onSnapshot(F.collection(this.db, "households", this.hid, "workouts"), { includeMetadataChanges: true }, snap => {
      const first = !this.loaded;
      this.pendingWrites = snap.metadata.hasPendingWrites; this.fromCache = snap.metadata.fromCache; this.offline = snap.metadata.fromCache && !navigator.onLine;
      this.err = null; this.retry = 0;
      // Changes of ours that show up in the log's own copy are stored.
      if (Object.keys(this.sending).length) for (const d of snap.docs) if (this.sending[d.id] && !Object.keys(diff(this.sending[d.id], d.data())).length) this.stored(d.id);
      // Most updates only say that a set of ours was saved. Redrawing the page for those could swallow
      // a tap, so it's redrawn only when a workout really changed.
      if (first || snap.docChanges().length) {
        const next = {};
        snap.docs.forEach(d => { const data = d.data(); data.id = d.id; next[d.id] = this.overlay(d.id, data); });
        // One just started here may not be in the log's own copy yet.
        for (const id in this.born) if (!next[id] && this.workouts[id]) next[id] = this.overlay(id, {});
        const has = new Set(Object.keys(next)), up = first ? this.adopt(next) : [];
        if (first || !same(next, this.workouts)) {
          const was = this.workouts, over = first ? null : Object.keys(was).find(id => !was[id].finishedAt && (was[id].athletes || []).includes(me()) && (!next[id] || next[id].finishedAt));
          if (!first) announceRemoteSets(was, next);
          this.workouts = next; this.loaded = true; this.bump(); if (over) endedElsewhere(was[over], next[over]);
        }
        for (const [id, p] of up) { if (!has.has(id)) this.born[id] = true; this.pending[id] = p; this.flush(id); }
        if (first) this.keepCopy();
      }
      renderSync();
    }, err => {
      // The listener is finished after an error, so start again in a bit (10 seconds, then longer).
      this.err = err.code; this.unsubs.forEach(u => u()); this.unsubs = []; this.cycOff = null; renderSync();
      if (!this.retry) toast("Couldn't load the shared log (" + err.code + "). Trying again.");
      this.retry = Math.min(300, (this.retry || 5) * 2); setTimeout(() => { if (this.authed && this.hid && !this.unsubs.length) this.subscribe(); }, this.retry * 1000);
    }));
    this.unsubs.push(F.onSnapshot(this.ref("meta", "settings"), snap => {
      if (snap.exists()) {
        const s = normSettings(snap.data()), wait = this.setWait; this.setWait = null;
        if (!same(s, this.settings)) { this.settings = s; this.bump(); }
        if (wait) this.saveSettings(deepMerge(clone(s), wait));
      }
      else if (this.seed) { F.setDoc(this.ref("meta", "settings"), clone(this.settings)).catch(e => this.fail(e)); this.seed = false; }
    }, () => {}));
    // Body weights: one doc, { a: { "2026-12-06": { t, w } }, b: {...} }, w in lb. Entries are
    // merged in one at a time, so both phones can weigh in without overwriting each other.
    this.unsubs.push(F.onSnapshot(this.ref("meta", "body"), snap => { const b = normBody(snap.exists() ? snap.data() : null); this.bodyIn = true; if (!same(b, this.body)) { this.body = b; this.bump(); } this.mergeBody(); }, () => {}));
    this.unsubs.push(F.onSnapshot(this.ref("meta", "cycle"), snap => { const c = normCyc(snap.exists() ? snap.data() : null); this.cycIn = true; if (!same(c, this.cycle)) this.cycle = c; this.bump(); this.watchCycLog(); this.mergeCycle(); }, () => {}));
    // Told about metadata changes too, so it hears when the server confirms there's nothing there yet.
    this.unsubs.push(F.onSnapshot(this.ref("meta", "moves"), { includeMetadataChanges: true }, snap => { const m = snap.metadata; if (snap.exists() || !m.fromCache) this.gotMoves(normMoves(snap.exists() ? snap.data() : null), !m.fromCache && !m.hasPendingWrites); }, () => {}));
    this.unsubs.push(F.onSnapshot(this.ref("meta", "foods"), snap => { this.foods = normFoods(snap.exists() ? snap.data() : null); this.bump(); }, () => {}));
    this.foodOn = new Set(); this.foodWant.forEach(m => this.subFood(m));
  },
  saveLocal() { lsSet("spotme.local", { workouts: this.workouts, settings: this.settings, body: this.body, cycle: this.cycle, cyclelog: this.cyclelog, food: this.food, foods: this.foods }); },
  // Food months load as they're looked at (meta/food-YYYY-MM), one listener each.
  watchFood(m) { this.foodWant.add(m); if (this.mode === "cloud" && this.hid && this.unsubs.length && !this.foodOn.has(m)) this.subFood(m); },
  subFood(m) {
    this.foodOn.add(m);
    this.unsubs.push(this.F.onSnapshot(this.ref("meta", "food-" + m), snap => { this.food[m] = normFood(snap.exists() ? snap.data() : null); this.foodLoaded[m] = true; this.bump(); }, () => { this.foodLoaded[m] = true; this.bump(); }));
  },
  foodDoc(m) { return this.food[m] || (this.food[m] = { a: {}, b: {} }); },
  // Entries merge in one at a time, so both phones can log food without overwriting each other.
  foodWrite(m, data) { if (this.mode !== "cloud") return this.saveLocal(); if (!this.hid) return; this.F.setDoc(this.ref("meta", "food-" + m), data, { merge: true }).catch(err => this.fail(err)); },
  addFood(a, id, e) { const m = e.d.slice(0, 7); this.foodDoc(m)[a][id] = e; this.bump(); this.foodWrite(m, { [a]: { [id]: e } }); },
  updFood(a, m, id, p) { const e = this.foodDoc(m)[a][id]; if (!e) return; Object.assign(e, p); this.bump(); this.foodWrite(m, { [a]: { [id]: p } }); },
  delFood(a, m, id) {
    delete this.foodDoc(m)[a][id]; this.bump();
    if (this.mode !== "cloud") return this.saveLocal(); if (!this.hid) return;
    this.F.updateDoc(this.ref("meta", "food-" + m), new this.F.FieldPath(a, id), this.F.deleteField()).catch(err => this.fail(err));
  },
  saveFood(fid, f) { this.foods[fid] = f; this.bump(); if (this.mode !== "cloud") return this.saveLocal(); if (!this.hid) return; this.F.setDoc(this.ref("meta", "foods"), { [fid]: f }, { merge: true }).catch(err => this.fail(err)); },
  forgetFood(fid) {
    delete this.foods[fid]; this.bump();
    if (this.mode !== "cloud") return this.saveLocal(); if (!this.hid) return;
    this.F.updateDoc(this.ref("meta", "foods"), new this.F.FieldPath(fid), this.F.deleteField()).catch(err => this.fail(err));
  },
  setBody(a, day, e) {
    (this.body[a] = this.body[a] || {})[day] = e; this.bump();
    if (this.mode !== "cloud") return this.saveLocal();
    if (!this.hid) return;
    this.F.setDoc(this.ref("meta", "body"), { [a]: { [day]: e } }, { merge: true }).catch(err => this.fail(err));
  },
  delBody(a, day) {
    if (this.body[a]) delete this.body[a][day]; this.bump();
    if (this.mode !== "cloud") return this.saveLocal();
    if (!this.hid) return;
    this.F.updateDoc(this.ref("meta", "body"), new this.F.FieldPath(a, day), this.F.deleteField()).catch(err => this.fail(err));
  },
  // The cycle tracker (see cycle.js): period days and its settings are in meta/cycle, how each day felt is in
  // meta/cyclelog. Changes merge in a day at a time, so the two phones can't overwrite each other.
  setCycle(p) {
    this.cycle = normCyc(deepMerge(clone(this.cycle), p)); this.bump(); this.watchCycLog();
    if (this.mode !== "cloud") return this.saveLocal(); if (!this.hid) return;
    this.F.setDoc(this.ref("meta", "cycle"), clone(p), { merge: true }).catch(e => this.fail(e));
  },
  setCycDay(day, v) {
    const x = normCycDay(v); if (x) this.cyclelog[day] = x; else delete this.cyclelog[day]; this.bump();
    if (this.mode !== "cloud") return this.saveLocal(); if (!this.hid) return;
    this.F.setDoc(this.ref("meta", "cyclelog"), { [day]: x || this.F.deleteField() }, { merge: true }).catch(e => this.fail(e));
  },
  dropCycle() {
    const keep = this.cycle.share === "none" ? { share: "none" } : null, cy = this.mode === "cloud" && this.hid && this.ref("meta", "cycle"); // a page hidden from the other phone stays hidden
    this.cycle = normCyc(keep); this.cyclelog = {}; this.bump();
    if (this.mode !== "cloud") return this.saveLocal(); if (!this.hid) return;
    this.F.deleteDoc(this.ref("meta", "cyclelog")).catch(e => this.fail(e));
    (keep ? this.F.setDoc(cy, keep) : this.F.deleteDoc(cy)).catch(e => this.fail(e));
  },
  // Moods, symptoms and notes load only where they're meant to be seen: on that person's phone, or on both
  // once they're shared. Otherwise they never reach the phone.
  watchCycLog() {
    if (this.mode !== "cloud") return;
    if (!cycNotes()) { if (this.cycOff) { this.cycOff(); this.cycOff = null; } if (Object.keys(this.cyclelog).length) { this.cyclelog = {}; this.bump(); } return; }
    if (this.cycOff || !this.hid || !this.unsubs.length) return;
    this.cycOff = this.F.onSnapshot(this.ref("meta", "cyclelog"), snap => { const l = normCycLog(snap.exists() ? snap.data() : null); if (!same(l, this.cyclelog)) { this.cyclelog = l; this.bump(); } }, () => {});
    this.unsubs.push(this.cycOff);
  },
  mergeCycle() {
    const wait = this.cycWait; if (!wait || !this.cycIn) return; this.cycWait = null;
    this.setCycle(this.cycle.on ? { p: wait.c.p, o: wait.c.o } : wait.c);
    for (const day in wait.log) if (!this.cyclelog[day]) this.setCycDay(day, wait.log[day]);
  },
  // Exercises and workouts you added yourself (own.js), in meta/moves. This phone keeps a copy, so they're
  // there as soon as the app opens. movUp lists the ones the shared log hasn't confirmed yet, as "x.<id>".
  putMoves(m) { this.moves = m; useOwn(m.x); lsSet("spotme.moves", { ...m, up: this.movUp }); },
  saveMove(k, id, v) {
    const e = (k === "x" ? normX : normW)({ ...v, t: Date.now() }); if (!e) return;
    this.movUp = [...new Set([...this.movUp, k + "." + id])]; this.putMoves({ ...this.moves, [k]: { ...this.moves[k], [id]: e } }); this.bump();
    if (this.movIn) this.sendMoves({ [k]: { [id]: e } });
  },
  // Only parts with something in them: an empty map would wipe the one that's there. After a refusal, wait
  // for the next time the app opens rather than ask again and again.
  sendMoves(part) { this.F.setDoc(this.ref("meta", "moves"), part, { merge: true }).catch(e => { this.movBad = true; this.fail(e); }); },
  // The shared log's copy has arrived (sure: from the server, with everything sent from here in it). Take it,
  // and send up whatever is newer on this phone.
  gotMoves(m, sure) {
    const send = {}, up = this.movUp.filter(key => {
      const [k, id] = key.split("."), v = m[k] && this.moves[k][id], s = v && m[k][id]; if (!v) return false;
      if (s && s.t >= v.t) return !sure;
      m[k][id] = v; (send[k] = send[k] || {})[id] = v; return true;
    }), news = !same(m, this.moves);
    if (news || up.length !== this.movUp.length) { this.movUp = up; this.putMoves(m); if (news) this.bump(); }
    this.movIn = true; if (Object.keys(send).length && !this.movBad) this.sendMoves(send);
  },
  create(doc) {
    this.workouts[doc.id] = doc; this.bump();
    if (!this.up) return this.saveLocal();
    this.born[doc.id] = true; this.pending[doc.id] = clone(doc); this.flush(doc.id);
  },
  patch(id, p, delay) {
    const w = this.workouts[id]; if (!w) return; deepMerge(w, clone(p)); this.ver++;
    if (!this.up) { clearTimeout(this.timers.local); this.timers.local = setTimeout(() => this.settle(), 300); return; }
    this.pending[id] = deepMerge(this.pending[id] || {}, clone(p)); this.keepCopy();
    clearTimeout(this.timers[id]); this.timers[id] = setTimeout(() => this.flush(id), delay == null ? 600 : delay);
  },
  // What's on the screen is the shared log plus this phone's own changes until they show up in it. They wait in
  // `pending` for a moment, so quick taps go up together, and in `sending` from then until they're stored.
  overlay(id, data) {
    for (const p of [this.sending[id], this.pending[id]]) if (p) deepMerge(data, clone(p));
    return data;
  },
  flush(id) {
    const p = this.pending[id]; delete this.pending[id]; clearTimeout(this.timers[id]); if (!p) return;
    if (!this.workouts[id]) return this.stored(id); // deleted on the other phone meanwhile: don't bring half of it back
    this.sending[id] = deepMerge(this.sending[id] || {}, clone(p)); this.flying[id] = (this.flying[id] || 0) + 1;
    const landed = () => !(this.flying[id] = Math.max(0, this.flying[id] - 1));
    this.F.setDoc(this.ref("workouts", id), p, { merge: true }).then(() => { if (landed()) this.stored(id); }, e => {
      const last = landed(), have = this.workouts[id];
      // iPhones now and then can't store anything for a moment, mostly just after the app comes back to the
      // screen. Keep the change and try again, with what's on the screen by then if that's newer.
      if (have && e && e.code === "unavailable") {
        this.pending[id] = deepMerge(pick(p, have), this.pending[id] || {}); if (last) delete this.sending[id]; this.keepCopy(true);
        const n = this.tries[id] = (this.tries[id] || 0) + 1; if (n === 4) toast("This phone is having trouble saving. Your changes are kept. Close the app fully and open it again.");
        clearTimeout(this.timers[id]); this.timers[id] = setTimeout(() => this.flush(id), Math.min(30e3, 500 * 2 ** n)); return;
      }
      if (last) this.stored(id); if (have) this.fail(e);
    });
  },
  stored(id) { delete this.sending[id]; delete this.born[id]; if (!this.pending[id]) this.tries[id] = 0; this.keepCopy(); },
  // A plain copy of the changes that aren't stored yet, in case the app is closed before they are. It's made when
  // storing fails and when the app goes off the screen, and kept up to date until there's nothing left in it.
  keepCopy(on) {
    if (on) this.copied = true; if (!this.copied || !this.up) return; // before the log has loaded, adopt() still has to read it
    const docs = {}; for (const id of new Set([...Object.keys(this.sending), ...Object.keys(this.pending)])) docs[id] = deepMerge(clone(this.sending[id] || {}), clone(this.pending[id] || {}));
    if (Object.keys(docs).length) lsSet("spotme.unsent", { hid: this.hid, docs }); else { this.copied = false; try { localStorage.removeItem("spotme.unsent"); } catch (e) {} }
  },
  // Write this phone's own copy now, if that's waiting.
  settle() { if (!this.timers.local) return; clearTimeout(this.timers.local); this.timers.local = 0; this.saveLocal(); },
  flushAll() { this.settle(); for (const id in this.pending) this.flush(id); this.keepCopy(true); },
  remove(id) {
    delete this.workouts[id]; delete this.pending[id]; clearTimeout(this.timers[id]); this.stored(id); this.bump();
    if (!this.up) return this.saveLocal();
    this.F.deleteDoc(this.ref("workouts", id)).catch(e => this.fail(e));
  },
  // Only what changed goes up, so a phone that hasn't loaded the shared settings yet can't reset the
  // rest of them. (Keys are never deleted here: turn one off by giving it a value.)
  saveSettings(s) {
    const p = clone(diff(s, this.settings)); this.settings = s; this.bump();
    if (this.mode === "connecting") this.setWait = deepMerge(this.setWait || {}, clone(p));
    if (this.mode !== "cloud") return this.saveLocal();
    if (!this.hid || !Object.keys(p).length) return;
    this.F.setDoc(this.ref("meta", "settings"), p, { merge: true }).catch(e => this.fail(e));
  },
  fail(e) { console.error(e); toast(e && e.code === "permission-denied" ? "Sync was refused. Check the Firestore rules." : "The shared log didn't take that last change. Check it, and try again."); },
};

useOwn(Store.moves.x); // before anything is drawn, or a saved plan with one of yours in it is read

// Sets logged on the other phone arrive through the snapshot. Our own sets are already in
// `prev` (patch updates locally first), so anything new here came from the other phone.
function announceRemoteSets(prev, next) {
  const news = [];
  for (const id in next) {
    const w = next[id], p = prev[id]; if (!w || w.finishedAt || !w.ex) continue;
    for (const k in w.ex) for (const a of ["a", "b"]) {
      const done = l => ((l && l[a]) || []).filter(s => s && s.d).length;
      const nl = (w.ex[k].log || {})[a] || [];
      if (done(w.ex[k].log) > done(p && p.ex && p.ex[k] && p.ex[k].log)) { const s = nl.filter(x => x && x.d).sort((x, y) => (x.t || 0) - (y.t || 0)).pop(); const ex = EXM[w.ex[k].id]; if (ex && s) news.push(`${nameOf(a)} logged ${ex.n} ${fmtSet(ex, s)}`); }
    }
  }
  if (news.length) { toast(news.slice(-2).join(" · ")); try { navigator.vibrate && navigator.vibrate(20); } catch (e) {} }
}
// The other phone finished (or discarded) the workout you're in. Say so, and show the same summary,
// instead of the page just going away.
function endedElsewhere(was, now) {
  const here = route() === "workout", gone = `${catTitle(was)} was ${now ? "finished" : "discarded"} on the other phone.`;
  if (!here) return toast(gone);
  state.pad = null; state.rest = null;
  if (now) { showDay(now); go("history"); summarySheet(now, "Finished on the other phone"); } else { go("train"); toast(gone); }
}
const me = () => lsGet("spotme.me", "a");
// Most recent finished set for a person in a workout, for the "last:" line on the toggle.
function lastSet(w, a) { let best = null; for (const [, e] of exList(w)) for (const s of ((e.log && e.log[a]) || [])) if (s && s.d && (!best || (s.t || 0) >= (best.s.t || 0))) best = { s, ex: EXM[e.id] }; return best; }

/* ================= Derived data ================= */
const S = () => Store.settings;
const NAMES = { a: "Blake", b: "Lauren" };
const nameOf = a => NAMES[a] || NAMES.a;
// Pixel avatars, the same ones Barnacle Bank uses.
const PXPAL = { H: "#f2c94c", h: "#dcab2e", S: "#f8d3ae", s: "#e6b48e", E: "#2a2a2e", L: "#ecd28e", U: "#d2a93e", q: "#ecc29a", M: "#b5533c", C: "#f4a9a0", T: "#17647a", R: "#d9532f" };
const PXA = {
  a: ["................", "....HHHHHHHH....", "...HHHhHHHHHH...", "...HHhHHHHHHH...", "...HSSSHHHHHH...", "...HSSSSSSSSH...", "...SSESSSSESS...", "...SqCSSSSCqS...", "...SqSSSSSSqS...", "...SqUUUUUUqS...", "...SqqSMMSqqS...", "...SLLSUUSLLS...", "....LLLLLLLL....", "......ssss......", "..TTTTTTTTTTTT..", ".TTTTTTTTTTTTTT.", ".TTTTTTTTTTTTTT."],
  b: ["................", "....HHHHHHHH....", "...HHHHHHHHHH...", "..HHHhHHHHhHHH..", "..HHSSSSSSSSHH..", "..HHSSSSSSSSHH..", "..HHSESSSSESHH..", "..HHSCSSSSCSHH..", "..HHSSSMMSSSHH..", "..HHHSSSSSSHHH..", "..HHH.ssss.HHH..", "..HHRRRRRRRRHH..", ".HHRRRRRRRRRRHH.", ".HRRRRRRRRRRRRH.", "..RRRRRRRRRRRR..", ".RRRRRRRRRRRRRR.", ".RRRRRRRRRRRRRR."],
};
const _pxCache = {};
function pxSvg(a) {
  if (_pxCache[a]) return _pxCache[a];
  let r = ""; (PXA[a] || PXA.a).forEach((row, y) => { for (let x = 0; x < row.length; x++) { const c = row[x]; if (c !== ".") r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PXPAL[c]}"/>`; } });
  return (_pxCache[a] = `<svg viewBox="0 1 16 16" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`);
}
// av(a) = small avatar chip used wherever a person is named; size in px.
const av = (a, size = 22) => `<span class="av ${a}" style="width:${size}px;height:${size}px">${pxSvg(a)}</span>`;
const goalOf = a => (S().athletes[a] && GOALS[S().athletes[a].goal]) ? S().athletes[a].goal : "muscle";
let _sorted = null, _sv = -1;
function sorted() { if (_sv !== Store.ver) { _sorted = Object.values(Store.workouts).filter(w => w && w.startedAt).sort((x, y) => y.startedAt - x.startedAt); _sv = Store.ver; } return _sorted; }
// Each person can have their own workout going (say one at the gym, one at home). This phone
// shows the newest one its owner is in; with none of their own, the other person's, to follow along.
const openWorkouts = () => sorted().filter(w => !w.finishedAt);
const activeWorkout = () => { const open = openWorkouts(); return open.find(w => (w.athletes || []).includes(me())) || open[0] || null; };
// A finished workout opened from History to fix or fill in (the "edit" page). It uses the same
// screen as a workout in progress, minus the clock, rest timer and Finish.
const editWo = () => { const w = state.editId && Store.workouts[state.editId]; return w && w.finishedAt ? w : null; };
const curWo = () => route() === "edit" ? editWo() : activeWorkout();
const editable = w => !!w && (!w.finishedAt || w.id === state.editId);
// Taken out by hand, an exercise is out for good (true). Taken out because the moves were changed around it, it had
// nothing logged (removed is a time then), so a set that still arrives on it from the other phone brings it back.
const isOut = e => e.removed === true || (!!e.removed && !hasLogged(e));
const exList = w => Object.entries(w.ex || {}).filter(([, v]) => v && !isOut(v) && EXM[v.id]).sort((a, b) => (a[1].o || 0) - (b[1].o || 0));
const workSets = (e, a) => ((e.log && e.log[a]) || []).filter(s => s && s.d && !s.wu && +s.r > 0);
// How good a set is: estimated 1-rep max, or plain reps (seconds, minutes) when there's no weight.
const metric = (ex, s) => ex.time || ex.cardio ? (+s.r || 0) : (!(+s.w) ? (+s.r || 0) : e1rm(+s.w, +s.r));
// Past 15 reps the estimate stops counting them, so a tie goes to the set with more reps.
const better = (ex, x, y) => { if (!y) return true; const p = metric(ex, x), q = metric(ex, y); return p > q + .01 || (p > q - .01 && +x.r > +y.r); };
// The unit a set's weight was typed in: lb unless it was switched to kg on the pad.
const setU = (ex, s) => ex && !ex.cardio && s && s.u === "kg" ? "kg" : "lb";
const putU = (s, u) => { if (u === "kg") s.u = "kg"; else delete s.u; };
// A weight in the other unit, for the second line: "61.2 kg" under 135 lb, "110.2 lb" under 50 kg.
const otherU = (n, u) => u === "kg" ? fmtW(r1(n * LB)) + " lb" : fmtW(r1(n / LB)) + " kg";
// One logged set as text: "135×8" for lifts, "27.5 kg×10" for sets typed in kg, "20 min · lvl 6" for cardio.
const fmtSet = (ex, s) => { if (ex && ex.cardio) return `${s.r != null ? s.r : "?"} min${s.w ? " · lvl " + fmtW(s.w) : ""}`; const u = setU(ex, s); return `${s.w != null && s.w !== "" ? fmtU(s.w, u) + (u === "kg" ? " kg" : "") + "×" : ""}${s.r != null ? s.r : ""}`; };
const unitOf = t => t.unit === "sec" ? "sec" : t.unit === "min" ? "min" : "reps";
function target(ex, a) { if (ex.cardio) return { sets: 1, lo: ex.lo || 15, hi: ex.hi || 30, unit: "min" }; if (ex.time) return { sets: 3, lo: 30, hi: 60, unit: "sec" }; const g = GOALS[goalOf(a)][ex.t === "c" ? "c" : "i"]; return { sets: g[0], lo: g[1], hi: g[2], unit: "reps" }; }

let _idx = null, _iv = -1;
function idx() {
  if (_iv === Store.ver) return _idx;
  const I = { a: {}, b: {} };
  for (const w of sorted()) for (const [, e] of exList(w)) for (const a of ["a", "b"]) {
    const s = workSets(e, a); if (!s.length) continue;
    const r = I[a][e.id] || (I[a][e.id] = { last: 0, count: 0, best: 0, bestSet: null, lastSets: null });
    if (w.startedAt > r.last) { r.last = w.startedAt; }
    r.count++;
    for (const x of s) if (better(EXM[e.id], x, r.bestSet)) { r.best = metric(EXM[e.id], x); r.bestSet = x; }
  }
  _idx = I; _iv = Store.ver; return I;
}
function badge(a, id) {
  const r = idx()[a][id]; const Y = +S().yellow || 7, R = Math.max(Y + 1, +S().red || 14);
  if (!r) return { s: "l", d: null, frac: 0, r: null };
  const d = daysAgo(r.last); const s = d < Y ? "g" : d < R ? "y" : "r";
  return { s, d, frac: Math.max(0, 1 - d / R), r, Y, R };
}
const STATE_N = { g: "Fresh", y: "Due", r: "Overdue", l: "Not earned" };
function lastPerf(a, exId, excludeId) {
  for (const w of sorted()) { if (w.id === excludeId) continue; for (const [, e] of exList(w)) { if (e.id !== exId) continue; const s = workSets(e, a); if (s.length) return { date: w.startedAt, sets: s, all: e.log[a].filter(x => x && x.d && +x.r > 0) }; } }
  return null;
}
// Last time's set to hold a row up against: first with first, second with second, warm-ups counted apart.
function lastFor(lp, log, i) {
  if (!lp || !log[i]) return null; const wu = !!log[i].wu;
  return lp.all.filter(s => !!s.wu === wu)[log.slice(0, i).filter(s => s && !!s.wu === wu).length] || null;
}
// The reps a set gets when it's checked off with none typed in; its row shows the same number in
// gray. It's what you did last time, or less if today's set before it came up short. With nothing
// to go by it's null, and checking the set asks instead.
function fillReps(lp, log, i) {
  const was = lastFor(lp, log, i), wu = !!log[i].wu; let j = i - 1;
  while (j >= 0 && !(log[j] && !!log[j].wu === wu && +log[j].r > 0)) j--;
  const prev = j >= 0 ? log[j] : null, prevWas = prev && lastFor(lp, log, j);
  return !was ? (prev ? prev.r : null) : prev && prevWas && +prev.r < +prevWas.r ? Math.min(+prev.r, +was.r) : was.r;
}
// What a row's reps button says while it's empty, and the small line under it.
const lastTxt = (ex, s) => ex.cardio ? s.r + " min" : fmtSet(ex, s) + (ex.time ? " sec" : "");
function rowHint(w, e, a, i) {
  if (w.finishedAt) return { late: true };
  const lp = lastPerf(a, e.id, w.id), log = (e.log && e.log[a]) || [], was = lastFor(lp, log, i);
  return { ghost: log[i] ? fillReps(lp, log, i) : null, was: was && lastTxt(EXM[e.id], was) };
}
// A person's best set of an exercise before a workout, and which set in the workout beat it (its
// place in the log, or -1). The first time with an exercise earns its badge, not a personal best.
function bestBefore(a, exId, w) {
  let b = null; for (const x of sorted()) if (x.id !== w.id && x.startedAt < w.startedAt) for (const [, e] of exList(x)) if (e.id === exId) for (const s of workSets(e, a)) if (better(EXM[exId], s, b)) b = s;
  return b;
}
function bestIdx(w, e, a) {
  let b = bestBefore(a, e.id, w), at = -1; if (!b) return at;
  ((e.log && e.log[a]) || []).forEach((s, i) => { if (s && s.d && !s.wu && +s.r > 0 && better(EXM[e.id], s, b)) { b = s; at = i; } }); return at;
}
// The latest note on an exercise from another workout ("seat 4"), shown where it's needed next.
function lastNote(exId, skipId) { for (const w of sorted()) if (w.id !== skipId) for (const [, e] of exList(w)) { const n = e.id === exId ? cleanStr(e.note, 160) : ""; if (n) return { n, date: w.startedAt }; } return null; }
function suggest(a, ex, excludeId) {
  const t = target(ex, a), lp = lastPerf(a, ex.id, excludeId);
  if (ex.cardio) {
    const tgt = `${t.lo}–${t.hi} min`, mach = ex.eq === "cardio"; // only machines have levels
    if (!lp) return { w: null, tgt, last: null, tip: ex.opt === "hiit" ? "First time: go hard on the work bursts and truly easy on the rests." : "First time: pick a pace you could keep while talking." };
    const s = lp.sets.reduce((x, y) => (+y.r || 0) > (+x.r || 0) ? y : x), top = (+s.r || 0) >= t.hi, lvl = mach && +s.w > 0 ? +s.w : 0, next = lvl % 1 ? lvl + .5 : lvl + 1;
    return { w: top && lvl ? next : s.w || null, tgt, last: fmtSet(ex, s), tip: !top ? `Go a couple of minutes longer${mach ? " or one level higher" : ""} than last time.` : lvl ? `You hit ${t.hi} minutes. Go up to level ${next}.` : "You hit the top time. Pick up the pace a little." };
  }
  const tgt = `${t.sets} × ${t.lo}–${t.hi}${t.unit === "sec" ? " sec" : ""}`;
  if (!lp) return { w: null, tgt, last: null, tip: "First time: " + (ex.time ? "hold as long as you can with good form." : ex.bw ? "do as many good reps as you can, and stop one or two short." : ex.eq === "band" ? `pick a band you could do ${t.hi + 2} reps with.` : `pick a weight you could lift ${t.hi + 2} times.`) };
  const top = Math.max(...lp.sets.map(s => +s.w || 0)); const atTop = lp.sets.filter(s => Math.abs((+s.w || 0) - top) < .01);
  // The suggestion stays in the unit last time's top set was typed in (lb unless it was kg).
  const u = setU(ex, atTop[0]), ul = u === "kg" ? "kg" : "lb";
  const hitAll = atTop.every(s => +s.r >= t.hi); const last = lp.sets.map(s => { const su = setU(ex, s); return `${fmtU(s.w, su)}${su === "kg" && s.w != null ? " kg" : ""}×${s.r}`; }).join(", ");
  if (ex.time) return { w: top || null, u, tgt, last, tip: hitAll ? "You hit the full time. Add 10 seconds or more weight." : "Beat last time by a few seconds." };
  if (!top) return { w: null, tgt, last, tip: hitAll ? "Top of the range. Add weight or reps." : "Add a rep to each set." };
  const big = ex.eq === "barbell" && ex.t === "c" && ex.cat === "legs", small = ex.eq === "dumbbell" && ex.t === "i";
  // kg machines step 2.5 kg (5 kg for heavy barbell legs, 1 kg for small dumbbell moves).
  const next = u === "kg" ? fromU(Math.round((toU(top, "kg") + (big ? 5 : small ? 1 : 2.5)) * 2) / 2, "kg") : Math.round((top + (big ? 10 : small ? 2.5 : 5)) * 2) / 2;
  if (hitAll) return { w: next, u, tgt, last, tip: `${atTop.length === lp.sets.length ? `Hit ${t.hi}+ every set` : `Hit ${t.hi}+ at ${fmtU(top, u)} ${ul}`}. Go up to ${fmtU(next, u)} ${ul}.` };
  return { w: top, u, tgt, last, tip: atTop.some(s => +s.r < t.lo) ? `Stay at ${fmtU(top, u)} ${ul} and own the range.` : `Stay at ${fmtU(top, u)} ${ul}, one more rep per set.` };
}
// A person's working sets in one workout: n, how many, and v, the weight lifted in lb (weight × reps, added up).
// Holds and carries are timed, so they have no reps to count.
const volume = (w, a) => { let v = 0, n = 0; for (const [, e] of exList(w)) { const ex = EXM[e.id]; for (const s of workSets(e, a)) { if (!ex.cardio && !ex.time) v += (+s.w || 0) * (+s.r || 0); n++; } } return { v, n }; };
// Active time: wall time minus any paused stretches.
const durOf = w => { const end = w.finishedAt || Date.now(); return end - w.startedAt - (w.pausedMs || 0) - (w.pausedAt ? end - w.pausedAt : 0); };
const elapsedAttrs = w => `data-elapsed="${w.startedAt + (w.pausedMs || 0)}"${w.pausedAt ? ` data-paused="${w.pausedAt}"` : ""}`;
const cardioMins = (w, a) => exList(w).reduce((n, [, e]) => n + (EXM[e.id].cardio ? workSets(e, a).reduce((x, s) => x + (+s.r || 0), 0) : 0), 0);
/* --- Calories burned ---
   MET × body weight in kg × hours, the method of the Compendium of Physical Activities. Lifting
   is 3.5 METs (resistance training, several exercises, 8–15 reps, rests included); cardio uses a
   moderate-effort value per machine. Paused time doesn't count. No body weight, no estimate. */
const LIFT_MET = 3.5;
const CARDIO_MET = { "tm-incline": 7, stairmaster: 9, "tm-run": 8, bike: 6.8, elliptical: 5, rower: 7, "outdoor-run": 6, "tm-sprints": 8, "bike-sprints": 8, "row-intervals": 8, "jump-rope": 8, burpees: 8, "mtn-climbers": 8, "step-climb": 6 };
// Body weight (lb) nearest a date: the last weigh-in on or before it, else the first one after.
function bwAt(a, ms) {
  const day = dstr(ms), m = Store.body[a] || {}; let before = null, after = null;
  for (const d in m) { if (d <= day) { if (!before || d > before) before = d; } else if (!after || d < after) after = d; }
  const k = before || after; return k ? m[k].w : null;
}
function calOf(w, a) {
  const lb = bwAt(a, w.startedAt); if (!lb) return null;
  const kg = lb / LB; let cMin = 0, cCal = 0, lifted = false;
  for (const [, e] of exList(w)) {
    const ex = EXM[e.id];
    if (ex.cardio) { const m = workSets(e, a).reduce((x, s) => x + (+s.r || 0), 0); cMin += m; cCal += (CARDIO_MET[ex.id] || 7) * kg * m / 60; }
    else if (((e.log && e.log[a]) || []).some(s => s && s.d)) lifted = true;
  }
  // Workout time not spent on logged cardio counts as lifting (rests and the warm-up walk too), up to 4 hours.
  const liftMin = lifted ? Math.min(240, Math.max(0, durOf(w) / 60000 - cMin)) : 0;
  return Math.round(cCal + LIFT_MET * kg * liftMin / 60);
}
// A person's workouts on one day: { cal, n }; cal is null when there's no body weight to go on.
function dayCal(a, day) {
  let cal = 0, n = 0;
  for (const w of sorted()) if (dstr(w.startedAt) === day && (w.athletes || []).includes(a)) { const c = calOf(w, a); if (c == null) return { cal: null, n: 1 }; if (c > 0) { cal += c; n++; } }
  return { cal, n };
}
// Who actually lifted in a workout: people with logged sets, else everyone on it.
function whoOf(w) { const ath = w.athletes || []; const did = ath.filter(a => volume(w, a).n > 0); return did.length ? did : ath; }
const skips = (a, c) => (SKIPS[a] || []).includes(c);
// At home, only what's down there. At the gym, everything except one of your own that's only at home.
const here = (e, where) => where === "home" ? HOME.has(e.id) : !e.homeOnly;
const exFor = a => EX.filter(e => !skips(a, e.cat));
// Short enough to fit on a calendar day.
const CAT_S = { back: "Back", legs: "Legs", arms: "Arms", chest: "Chest", core: "Core", cardio: "Cardio", full: "Full" };
// One of your own workouts, for a plan or a logged workout that came from it. A logged one keeps the
// name too, and shows the current name when it's been changed since.
const mineOf = x => (x && x.mine && Store.moves.w[x.mine]) || null;
const catTitle = w => (mineOf(w) ? mineOf(w).n : w.name) || (CATS[w.focus] && CATS[w.focus].n) || w.title || "Workout";
const okIds = v => v.ids.filter(id => EX.includes(EXM[id]));
// The ones in use, as [id, workout]: yours to do before the other person's, this place before the other.
function myWorkouts() {
  const at = lsGet("spotme.where", "gym"), rank = v => (v.who.includes(me()) ? 0 : 2) + (v.where === at ? 0 : 1);
  return Object.entries(Store.moves.w).filter(([, v]) => !v.off).sort(([, x], [, y]) => rank(x) - rank(y) || x.n.localeCompare(y.n));
}
// The exercises a workout card covers: full body draws on all the lifting groups.
const catEx = cat => cat === "full" ? EX.filter(e => LIFT_CATS.includes(e.cat)) : EX.filter(e => e.cat === cat);
// A full-body day also counts as having trained each group you logged sets in.
function catLast(a, cat) {
  for (const w of sorted()) {
    if (!(w.athletes || []).includes(a)) continue;
    if (w.focus === cat ? volume(w, a).n : w.focus === "full" && cat !== "full" && exList(w).some(([, e]) => EXM[e.id].cat === cat && workSets(e, a).length)) return w.startedAt;
  }
  return null;
}
function catCounts(a, list) { const c = { g: 0, y: 0, r: 0, l: 0 }; list.forEach(e => c[badge(a, e.id).s]++); return c; }
// "Up next" rotates through the lifting groups only; cardio is extra, so a never-done
// cardio day doesn't hog the flag forever.
function suggestCat(a) { let best = null, bs = -1; for (const c of LIFT_CATS) { const t = catLast(a, c); const d = t == null ? 999 : daysAgo(t); if (d > bs) { bs = d; best = c; } } return best; }
function optState(a, cat, opt) { const rank = { g: 3, y: 2, r: 1, l: 0 }; let b = "l"; EX.filter(e => e.cat === cat && e.opt === opt).forEach(e => { const s = badge(a, e.id).s; if (rank[s] > rank[b]) b = s; }); return b; }

/* ================= Plan builder ================= */
// Equipment groups to use first at the gym (Settings-wide, both phones). Cardio machines always count.
const GEAR = [["machine", "Machines"], ["cable", "Cables"], ["free", "Free weights"], ["bodyweight", "Body weight"]];
const gymEqs = () => { const g = Array.isArray(S().gymEq) ? S().gymEq.filter(k => EQ_GROUPS[k] && k !== "cardio") : []; return g.length ? g : GEAR.map(x => x[0]); };
const eqGroup = eq => Object.keys(EQ_GROUPS).find(g => EQ_GROUPS[g].eq.includes(eq)) || "free";
const gymPref = e => e.eq === "cardio" || gymEqs().includes(eqGroup(e.eq));
function buildPlan(p) {
  const rt = ROUTINES[p.cat];
  if (rt && !p.salt) return [...new Set([...(p.force || []).filter(id => EXM[id]), ...rt[p.where === "home" ? "home" : "gym"]])].slice(0, p.n);
  const rnd = rng(dstr(Date.now()) + p.cat + p.salt);
  const home = p.where === "home", full = p.cat === "full";
  // Full body cycles through the lifting groups; other days through the group's focus areas.
  const inCat = e => full ? LIFT_CATS.includes(e.cat) : e.cat === p.cat;
  const key = e => full ? fullKey(e) : e.opt;
  // At home only what's in the basement; at the gym everything, but preferred gear wins every
  // slot it can fill, so free weights only show up where nothing else works.
  let pool = EX.filter(e => inCat(e) && p.opts.includes(key(e)) && here(e, p.where));
  // At home, widen the focus areas rather than adding equipment you don't have.
  if (pool.length < p.n) pool = EX.filter(e => inCat(e) && here(e, p.where));
  const score = e => { let s = rnd() * 2.2 + (e.t === "c" ? (full ? 1.6 : .35) : 0) + (!home && gymPref(e) ? 9 : 0); for (const a of p.athletes) { const st = badge(a, e.id).s; s += st === "r" ? 1.5 : st === "y" ? 1.1 : st === "l" ? (e.own ? 1.3 : .5) : -.7; } return s; }; // one you just added comes up a bit sooner
  const extra = [...new Set(pool.map(key))].filter(o => !p.opts.includes(o));
  const by = {}; [...p.opts, ...extra].forEach(o => { by[o] = pool.filter(e => key(e) === o).map(e => ({ id: e.id, s: score(e) })).sort((x, y) => y.s - x.s); });
  const picked = (p.force || []).filter(id => EXM[id]);
  // A second pass through a group on a full-body day picks a different focus area if it can.
  const fresh = x => !full || !picked.some(id => EXM[id].cat === EXM[x.id].cat && EXM[id].opt === EXM[x.id].opt);
  // Chosen focus areas first; other areas only fill whatever is still short.
  for (const opts of [p.opts, extra]) while (picked.length < p.n) { let added = false; for (const o of opts) { if (picked.length >= p.n) break; const list = (by[o] || []).filter(x => !picked.includes(x.id)); const nx = list.find(fresh) || list[0]; if (nx) { picked.push(nx.id); added = true; } } if (!added) break; }
  return picked.sort((x, y) => (EXM[x].t === "c" ? 0 : 1) - (EXM[y].t === "c" ? 0 : 1));
}
function newPlan(cat, force) {
  const prefs = lsGet("spotme.prefs." + cat, null), rt = ROUTINES[cat];
  // Every focus area; at the gym the preferred gear goes first (see buildPlan).
  const p = { at: Date.now(), cat, opts: Object.keys(CATS[cat].opts), eqs: Object.keys(EQ_GROUPS), n: cat === "cardio" ? Math.min(3, (prefs && prefs.n) || 2) : Math.max(3, (prefs && prefs.n) || 5), athletes: (prefs && prefs.athletes) || (rt ? rt.who.slice() : ["a", "b"]), salt: 0, force: force ? [force] : [], where: rt ? (force && !HOME.has(force) ? "gym" : rt.where) : lsGet("spotme.where", "gym") };
  p.items = buildPlan(p); return p;
}
// A plan from one of your own workouts: its moves, the way you put them.
function minePlan(id) {
  const v = Store.moves.w[id], items = okIds(v), cat = typeOf(items);
  return { at: Date.now(), cat, mine: id, opts: Object.keys(CATS[cat].opts), eqs: Object.keys(EQ_GROUPS), n: items.length, athletes: v.who.slice(), salt: 0, force: [], where: v.where, items };
}
// Swap ideas from the same group: at the gym the preferred gear first, then the same focus
// area, then the same kind of move (compound or isolation).
const alternatives = (id, exclude, where) => { const ex = EXM[id], gym = where !== "home"; return EX.filter(e => e.id !== id && e.cat === ex.cat && !(exclude || []).includes(e.id) && here(e, where)).sort((x, y) => (gym ? (gymPref(x) ? 0 : 1) - (gymPref(y) ? 0 : 1) : 0) || (x.opt === ex.opt ? 0 : 1) - (y.opt === ex.opt ? 0 : 1) || (x.t === ex.t ? 0 : 1) - (y.t === ex.t ? 0 : 1)); };

/* ================= App state & routing ================= */
const savedRest = lsGet("spotme.rest", null);
const state = { view: lsGet("spotme.me", "a"), plan: lsGet("spotme.plan", null), openHist: null, editId: null, confirmDel: null, confirmDiscard: false, confirmRm: null, confirmFinish: false, libQ: "", libC: "", libE: "", progEx: lsGet("spotme.progEx", null), showTable: false, rest: savedRest && savedRest.end > Date.now() - 120000 ? savedRest : null, bFilter: "all", histMode: lsGet("spotme.histMode", "cal"), calMonth: null, calDay: null,
  pad: null, statsTab: "all", statsWho: null, statsOpen: null, liftAll: null, cycDay: null, cycMonth: null, cycEdit: null, cycWas: null, cycNew: null, cycFrom: 0, cycAll: false, bwOpen: {}, bwDel: null, foodWho: null, foodDay: null, foodAll: false };
if (state.plan) { const items = okIds({ ids: state.plan.items || [] }); if (CATS[state.plan.cat] && items.length) state.plan.items = items; else state.plan = null; } // an exercise may have been removed since
const savePlan = () => { if (state.plan) state.plan.t = Date.now(); lsSet("spotme.plan", state.plan); };
// A plan you're putting together waits while you look at another tab, for up to three hours, and the Train tab goes
// back to it. Backing out to the Train page, or going into a workout, lets it go (letGo).
const planOld = p => !(Date.now() - p.t < 3 * 3600e3) || dstr(p.t) !== dstr(Date.now());
const ROUTES = ["train", "plan", "workout", "edit", ...(FOOD_ON ? ["food"] : []), "badges", "history", "progress", "person", "move", "cycle", "library"];
const route = () => { const h = (location.hash || "").slice(1); return ROUTES.includes(h) ? h : "train"; };
if (state.plan && route() !== "plan" && planOld(state.plan)) { state.plan = null; savePlan(); }
// You can still have it back if you'd changed it by hand (mod), or if it was meant for the workout you went back to.
function letGo() {
  const p = state.plan, w = p && route() === "workout" ? intoOf(p) : null, unused = w && exList(w).map(([, e]) => e.id).join() !== p.items.join();
  state.plan = null; savePlan(); if (!p || planOld(p) || !(p.mod || unused)) return;
  toast(unused ? "You left without using the new moves." : `Cleared your ${mineOf(p) ? mineOf(p).n : CATS[p.cat].n} plan.`, () => { state.plan = p; savePlan(); go("plan"); });
}
function go(r) { if (UP[r] === drawnRoute) leftAt[drawnRoute] = scrollY; if (location.hash !== "#" + r) { markSpot(); location.hash = r; } else render(); window.scrollTo(0, 0); }
// How far down you were on a workout or a plan, so coming back from another tab doesn't start over at the top.
const spots = {}, spotOf = r => r === "workout" ? (activeWorkout() || {}).id : r === "plan" && state.plan ? "p" + state.plan.at : ""; let marked = false;
function markSpot() { if (!marked && spotOf(drawnRoute)) spots[drawnRoute] = [spotOf(drawnRoute), scrollY]; marked = true; }

// Redraws that come from the shared log wait while a finger is on the screen: swapping a button out
// from under it would swallow the tap. (Three seconds at most, in case the lift is never reported.)
let holdTill = 0, lastTap = Date.now();
document.addEventListener("pointerdown", () => { lastTap = Date.now(); holdTill = lastTap + 3000; }, { capture: true, passive: true });
for (const t of ["pointerup", "pointercancel"]) document.addEventListener(t, () => { holdTill = Date.now() + 250; }, { capture: true, passive: true });
let rq = false, deferRender = false, drawnDay = "", backTo = null;
const UP = { move: "person", person: "progress" }, leftAt = {}; // each stats page's parent, and how far down it was
function scheduleRender(wait) { if (rq) return; rq = true; setTimeout(() => { rq = false; if (Date.now() < holdTill) { scheduleRender(60); return; } const ae = document.activeElement; if (ae && $("#main").contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) { deferRender = true; renderChrome(); return; } render(); }, wait || 16); }
// The short wait lets a tap that caused the blur (say on a set's check mark) land before the
// page is redrawn underneath it.
document.addEventListener("focusout", () => setTimeout(() => { if (!deferRender) return; const ae = document.activeElement; if (!(ae && $("#main").contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName))) { deferRender = false; render(); } }, 250));

function renderSync() {
  let c = "", t;
  // Failures can be tapped to try again; what's logged meanwhile is kept on the phone and goes up later.
  const again = Store.mode === "local" ? Store.failed : Store.mode === "cloud" && !!Store.err;
  if (Store.mode === "local") { c = "warn"; t = Store.failed ? "Couldn't reach the shared log. Saving on this phone for now. Tap to try again" : "Saving on this phone only"; }
  else if (Store.mode === "connecting") t = "Connecting";
  else if (Store.err) { c = "warn"; t = "Couldn't reach the shared log (" + Store.err + "). Tap to try again"; }
  else if (Store.offline || !navigator.onLine) { c = "warn"; t = "Offline. Changes will sync when you reconnect"; }
  else if (Store.pendingWrites) t = "Syncing";
  else if (Store.fromCache || !Store.loaded) t = "Connecting"; // showing the phone's copy, or nothing yet, until the cloud answers
  else { c = "ok"; t = "Synced"; }
  const el = $("#sync"); if (el) { el.className = "sync " + c; el.setAttribute("aria-label", t); el.title = t; }
  // Only problems get a banner; normal syncing just shows as the dot on the settings gear.
  const bar = $("#syncBar"); if (bar) { bar.hidden = c !== "warn"; if (c === "warn") bar.textContent = t; if (again) bar.dataset.act = "retry"; else delete bar.dataset.act; }
}
function renderChrome() {
  const r = route(), act = activeWorkout();
  const red = EX.filter(e => badge(me(), e.id).s === "r").length;
  document.querySelectorAll("#tabs a").forEach(a => {
    const t = a.dataset.tab; const on = t === r || (t === "train" && (r === "plan" || r === "workout")) || (t === "history" && r === "edit") || (t === "progress" && (r === "person" || r === "move"));
    if (t === "food") a.hidden = !FOOD_ON; // starts hidden in index.html, so it doesn't flash while off
    if (t === "cycle") a.hidden = cycHid();
    a.setAttribute("aria-current", on ? "page" : "false");
    a.querySelectorAll(".live,.cnt").forEach(x => x.remove());
    // Your open workout is one tap away; from there, the same tab goes to the Train page.
    if (t === "train") { a.href = state.plan && !planOld(state.plan) && r !== "plan" && r !== "train" ? "#plan" : act && (act.athletes || []).includes(me()) && r !== "workout" ? "#workout" : "#train"; if (act) a.insertAdjacentHTML("beforeend", '<span class="live" aria-label="Workout in progress"></span>'); }
    if (t === "badges" && red) a.insertAdjacentHTML("beforeend", `<span class="cnt num" aria-label="${red} overdue">${red > 99 ? "99+" : red}</span>`);
    // A dot from the day a period is due until it's logged, on that person's phone only.
    if (t === "cycle" && cycMine() && Store.cycle.on && cyc().last && !cyc().stale && cyc().at(todayStr()).soon) a.insertAdjacentHTML("beforeend", '<span class="live due" aria-label="Period due"></span>');
  });
  renderSync();
}
// The shared log isn't in yet, so nothing should claim there's no history.
const waiting = () => !Store.loaded;
const vWait = r => `<section>${r === "badges" ? pageTitle("badges", "medal", "Badges") : r === "history" ? pageTitle("history", "calendar", "History") : ["progress", "person", "move"].includes(r) ? pageTitle("stats", "chart", "Stats") : ""}<div class="notice">${Store.err ? "The shared log hasn't loaded yet." : "Loading your shared log…"}</div></section>`;
const CHARTED = ["progress", "person", "move", "cycle"]; // pages with charts, drawn to fit the screen's width
let drawnRoute = "";
function render() {
  deferRender = false; renderChrome(); drawnDay = todayStr();
  const r = route(); let h;
  if (waiting() && (["badges", "history", "progress", "person", "move"].includes(r) || (["workout", "edit"].includes(r) && !curWo()))) h = vWait(r);
  else if (r === "plan") h = vPlan(); else if (r === "workout" || r === "edit") h = vWorkout(); else if (r === "food") h = vFood(); else if (r === "badges") h = vBadges(); else if (r === "history") h = vHistory(); else if (r === "progress") h = vProgress(); else if (r === "person") h = vPerson(); else if (r === "move") h = vMove(); else if (r === "cycle") h = vCycle(); else if (r === "library") h = vLibrary(); else h = vTrain();
  const main = $("#main"), rows = [".chip-scroll.one"], at = drawnRoute === r ? [...main.querySelectorAll(rows)].map(x => x.scrollLeft) : [];
  main.innerHTML = `<div class="wrap stack">${h}</div>`; drawnRoute = r;
  if ((r === "workout" || r === "edit") && curWo()) main.dataset.who = state.logWho; else delete main.dataset.who; // blue for one, pink for the other
  if (at.some(x => x)) main.querySelectorAll(rows).forEach((x, i) => { x.scrollLeft = at[i] || 0; }); // sideways rows stay where they were
  if (backTo && Store.loaded) { const [hash, y] = backTo; backTo = null; if (hash === location.hash) scrollTo(0, y); }
  main.classList.toggle("has-bar", !!main.querySelector(".actionbar"));
  renderSync(); // the sync dot lives inside the page now
  if (CHARTED.includes(r)) bindCharts();
  renderRest(); tick();
}

/* ================= Views ================= */
// Gym/Home switch, shown only on the workout picker.
// Page title: a colored icon tile + big heading. Colors live in styles.css as --pc-<page>.
const pageTitle = (page, icon, text, extra = "") => `<div class="page-h"><h1 class="pt"><span class="pt-ic ${page}">${ic(icon)}</span>${esc(text)}</h1>${extra}</div>`;
const gearBtn = () => `<button class="icon-btn gear" data-act="settings" aria-label="Settings">${ic("gear")}<span id="sync" class="sync" role="status"></span></button>`;
const placeSeg = (act, where, label) => `<div class="seg where-seg" role="group" aria-label="${label}">${[["gym", "Gym", "dumbbell"], ["home", "Home", "home"]].map(([k, n, i]) => `<button data-act="${act}" data-w="${k}" aria-pressed="${where === k}">${ic(i)}<span class="t">${n}</span></button>`).join("")}</div>`;
const whereSeg = plan => placeSeg(plan ? "p-where" : "where", plan ? plan.where : lsGet("spotme.where", "gym"), "Where you're training");
// Which gear plans and swaps reach for first at the gym.
// Turned-off gear only fills plan spots nothing else can.
function gymGear() { const on = gymEqs(); return `<div class="gear-row"><span class="label">Equipment</span><div class="gear-grid" role="group" aria-label="Gear that gym plans and swaps use first">${GEAR.map(([g, n]) => `<button class="gear-t" data-act="gym-eq" data-g="${g}" aria-pressed="${on.includes(g)}">${ic(EQ_GROUPS[g].eq[0])}<span>${n}</span></button>`).join("")}</div></div>`; }
// "Machines, cables and bodyweight first, then due badges" for the plan screen.
function gearHint(where) {
  if (where === "home") return "Home gear only. Due badges first";
  const on = gymEqs(); if (on.length === GEAR.length) return "Due and overdue badges are picked first";
  const n = GEAR.filter(([g]) => on.includes(g)).map(([, x]) => x.toLowerCase()), s = n.length > 1 ? n.slice(0, -1).join(", ") + " and " + n[n.length - 1] : n[0];
  return s[0].toUpperCase() + s.slice(1) + " first, then due badges";
}
// Time of the last checked-off set in a workout (0 if none).
const lastDone = w => { let t = 0; for (const [, e] of exList(w)) for (const a of ["a", "b"]) for (const s of ((e.log && e.log[a]) || [])) if (s && s.d && +s.t > t) t = +s.t; return t; };
// Left open long after its last set: someone forgot to tap Finish.
const forgotten = w => Date.now() - (lastDone(w) || w.startedAt) > 2 * 3600e3;
function vTrain() {
  const a = me(), act = activeWorkout(), wait = waiting(); let h = "";
  if (wait && Date.now() - bootAt > 5000) h += `<div class="notice">Still connecting to your shared log. You can start a workout now; it goes up when the log loads.</div>`;
  if (act) {
    const n = ["a", "b"].reduce((s, x) => s + volume(act, x).n, 0), ath = act.athletes || [];
    const whose = ath.includes(a) ? "Workout in progress" : ath.map(nameOf).join(" & ") + "'s workout in progress";
    // A workout left open (say Finish was out of reach) gets a Finish button right here.
    const old = forgotten(act), lt = lastDone(act);
    const stale = old ? `<div class="meta stale">Started ${agoText(act.startedAt)}${lt ? `, last set at ${fmtTime(lt)}` : ""}. ${n ? "Finish saves it to History, ending at the last set." : "Nothing is logged yet. Open it to log sets, or discard it."}</div>` : "";
    h += `<div class="resume"><div><div class="eyebrow">${esc(whose)}</div><h3>${esc(catTitle(act))}</h3><div class="num" style="opacity:.75;font-size:.9rem">${old ? "" : `<span ${elapsedAttrs(act)}></span> · `}${act.pausedAt ? "Paused · " : ""}${n} set${n === 1 ? "" : "s"} logged</div>${stale}</div>${old && n ? `<div class="grid2"><button class="btn" data-act="finish">${ic("flag")}Finish</button><a class="btn alt" href="#workout">${ic("play")}Open</a></div>` : `<a class="btn block" href="#workout">${ic("play")}${ath.includes(a) ? "Resume workout" : "Follow along"}</a>`}</div>`;
  }
  else if (state.plan) h += `<div class="resume"><div><div class="eyebrow">Planned</div><h3>${esc(mineOf(state.plan) ? mineOf(state.plan).n : CATS[state.plan.cat].n)}</h3><div style="opacity:.75;font-size:.9rem">${state.plan.items.length} exercises ready</div></div><a class="btn block" href="#plan">${ic("list")}Open plan</a></div>`;
  const sug = suggestCat(a);
  const atHome = lsGet("spotme.where", "gym") === "home";
  // Body weight lives on Stats; the scale icon gets there with the keypad already open.
  const mine = myWorkouts().filter(([, v]) => v.who.includes(a) || !skips(a, typeOf(okIds(v))));
  const weighBtn = `<button class="icon-btn weigh-btn" data-act="weigh" aria-label="Log body weight" title="Log body weight">${ic("scale")}</button>`;
  // No visible title here: the Gym/Home switch leads the header, body weight + settings on the right.
  h += `<section><div class="page-h train-h"><h1 class="sr-only">Pick a workout</h1>${whereSeg()}<span class="sp"></span>${weighBtn + gearBtn()}</div>${atHome ? "" : gymGear()}${mine.length ? `<div class="cats-h"><span class="label">Your workouts</span><button class="btn small" data-act="rt-new">${ic("plus")}New</button></div><div class="cats">${mine.map(([id, v]) => mineCard(id, v, atHome ? "home" : "gym")).join("")}</div><div class="cats-h"><span class="label">Ready-made</span></div>` : ""}<div class="cats">` + PLAN_ORDER.filter(c => !skips(me(), c)).map(c => {
    const list = catEx(c).filter(e => here(e, atHome ? "home" : "gym")), cc = catCounts(a, list), tot = list.length, last = catLast(a, c);
    const parts = []; if (cc.r) parts.push(`${cc.r} overdue`); if (cc.y) parts.push(`${cc.y} due`); if (cc.g) parts.push(`${cc.g} fresh`);
    return `<button class="cat${c === sug ? " next" : ""}" data-act="cat" data-c="${c}">${c === sug ? '<span class="flag">Up next</span>' : ""}<span class="ci">${catIcon(c, 44)}</span><span><b>${CATS[c].n}</b><div class="sub">${last ? "Last done " + agoText(last) : wait ? "Loading…" : "Not done yet"} · ${tot} moves${parts.length ? "<br>" + parts.join(" · ") : ""}</div>
    <div class="fbar" aria-hidden="true">${["g", "y", "r", "l"].map(k => cc[k] ? `<i class="${k}" style="flex:${cc[k]}"></i>` : "").join("")}</div></span><span class="chev">${ic("chev")}</span></button>`;
  }).join("") + `</div></section>`;
  if (!mine.length) h += `<button class="btn block" data-act="rt-new">${ic("plus")}Make your own workout</button>`;
  h += `<button class="btn block" data-act="playlist">${ic("music")}Suggest a Spotify playlist</button>`;
  const ws = weekStart(Date.now()), sat = new Date(ws); sat.setDate(sat.getDate() + 6);
  const span = sat.getMonth() === new Date(ws).getMonth() ? `${shortD(ws)}–${sat.getDate()}` : `${shortD(ws)} – ${shortD(sat)}`;
  h += `<section><div class="sec-h"><h2>${ic("calendar")}This week</h2><span class="hint">${span}</span></div><div class="week">` + ["a", "b"].map(x => {
    const wk = sorted().filter(w => w.startedAt >= ws && (w.athletes || []).includes(x) && volume(w, x).n > 0);
    let v = 0, n = 0, cal = 0, noBw = false; const days = new Set(); wk.forEach(w => { const r = volume(w, x), c = calOf(w, x); v += r.v; n += r.n; if (c == null) noBw = true; else cal += c; days.add(new Date(w.startedAt).getDay()); });
    return `<div class="wk"><div class="who">${av(x)}<span class="t">${esc(nameOf(x))}</span></div><dl><div><dt>Days</dt><dd class="num">${wait ? "–" : days.size}</dd></div><div><dt>Sets</dt><dd class="num">${wait ? "–" : n}</dd></div><div><dt>Lb</dt><dd class="num">${wait ? "–" : fmtK(v)}</dd></div></dl><div class="wk-cal">${mi("flame")}${wait ? "<span>Loading…</span>" : noBw ? `<span>Log a body weight to see calories</span>` : `<span><b class="num">${fmtN(cal)}</b> cal burned</span>`}</div><div class="days">${[0, 1, 2, 3, 4, 5, 6].map(i => `<i class="${days.has(i) ? "on" : ""}"></i>`).join("")}</div></div>`;
  }).join("") + `</div></section>`;
  return h;
}

// A card for one of your own workouts, like the ready-made ones: its icon is the kind of workout it is.
function mineCard(id, v, at) {
  const a = me(), ids = okIds(v), n = ids.length, cc = catCounts(a, ids.map(x => EXM[x])), all = x => { const d = didIn(x); return n && ids.every(i => d.includes(i)); };
  const w = sorted().find(x => (x.athletes || []).includes(a) && (x.mine === id || all(x)) && volume(x, a).n); // the same moves count, by whatever name
  const parts = []; if (cc.r) parts.push(`${cc.r} overdue`); if (cc.y) parts.push(`${cc.y} due`); if (cc.g) parts.push(`${cc.g} fresh`);
  return `<button class="cat" data-act="mine" data-id="${id}"><span class="ci">${catIcon(typeOf(ids), 44)}</span><span><b>${esc(v.n)}</b><div class="sub">${w ? "Last done " + agoText(w.startedAt) : waiting() ? "Loading…" : "Not done yet"} · ${n} move${n === 1 ? "" : "s"}${parts.length ? "<br>" + parts.join(" · ") : ""}</div>
    ${v.who.length < 2 || v.where !== at ? `<div class="tags">${v.who.length < 2 ? `<span class="pill">${av(v.who[0], 16)}${esc(nameOf(v.who[0]))}</span>` : ""}${v.where !== at ? `<span class="pill">${mi(v.where === "home" ? "home" : "dumbbell")}${v.where === "home" ? "Home" : "Gym"}</span>` : ""}</div>` : ""}<div class="fbar" aria-hidden="true">${["g", "y", "r", "l"].map(k => cc[k] ? `<i class="${k}" style="flex:${cc[k]}"></i>` : "").join("")}</div></span><span class="chev">${ic("chev")}</span></button>`;
}

function vPlan() {
  const p = state.plan; if (!p) return vTrain();
  const C = CATS[p.cat], my = mineOf(p), same = my && p.items.join() === okIds(my).join();
  let h = `<section><div class="row" style="justify-content:space-between"><button class="btn ghost small" data-act="cancel-plan" style="padding-left:0">${ic("backArrow")}Back</button></div>
  <div class="row" style="gap:12px;flex-wrap:nowrap">${catIcon(p.cat, 52)}<h1>${my ? `${esc(my.n)}<button class="icon-btn wo-edit" data-act="rt-edit" data-id="${p.mine}" aria-label="Edit this workout">${ic("edit")}</button>` : `${C.n} day`}</h1></div>${busyNote(p)}</section>
  <section>${my ? "" : `<div class="label">${mi("timer")}How many exercises</div><div class="segbar">${(p.cat === "cardio" ? [1, 2, 3] : [3, 4, 5, 6, 7]).map(n => `<button data-act="p-n" data-n="${n}" aria-pressed="${p.n === n}">${n}</button>`).join("")}</div>`}
  <div class="label">${mi("users")}Who's lifting</div><div class="chips">${["a", "b"].map(a => `<button class="chip" data-act="p-who" data-a="${a}" aria-pressed="${p.athletes.includes(a)}">${av(a)}${esc(nameOf(a))}</button>`).join("")}</div></section>`;
  if (my) h += `<section><div class="row">${whereSeg(p)}</div></section>`;
  else if (ROUTINES[p.cat]) h += `<section><div class="row">${whereSeg(p)}</div><p class="meta" style="margin:0">${p.salt ? "Mixed up for today. Next time it's back to your usual moves." : "The same moves every time, so you can watch the weights go up. Shuffle mixes them up for a day."}</p></section>`;
  h += `<section><div class="sec-h"><h2>${ic("list")}Today's moves</h2><span class="hint">${my || (ROUTINES[p.cat] && !p.salt) ? "" : esc(gearHint(p.where))}</span></div>`;
  if (my && !p.items.length) h += `<div class="notice">The moves in this workout were removed from the app. Add some, or edit the workout.</div>`;
  const lw = my ? null : lastLike(p); if (lw) h += `<button class="btn block" data-act="p-last">${ic("repeat")}Same moves as ${shortD(lw.startedAt)}</button>`;
  h += p.items.map((id, i) => {
    const ex = EXM[id]; if (!ex) return "";
    return `<div class="ex"><div class="ex-h"><div class="grow"><button class="ex-name" data-act="howto" data-id="${id}">${esc(ex.n)}</button><div class="ex-tags">${exTags(ex, p.cat === "full")}</div></div>${miniRings(p.athletes, id)}</div>
    <div class="last">${p.athletes.map(a => { const s = suggest(a, ex); return `<div>${av(a)}<span><b>${esc(nameOf(a))}</b> ${esc(s.tgt)}${s.last ? ` · last ${esc(s.last)}` : ""}<br><span class="tip">${esc(s.tip)}</span></span></div>`; }).join("")}</div>
    <div class="ex-actions"><button class="btn small" data-act="howto" data-id="${id}">${ic("info")}How to</button><button class="btn small" data-act="p-swap" data-i="${i}">${ic("swap")}Swap</button>${p.items.length > 1 ? `<button class="btn small ghost" data-act="ord" data-src="plan" data-i="${i}">${ic("move")}Move</button>` : ""}<button class="btn small ghost danger" data-act="p-rm" data-i="${i}" aria-label="Remove">${ic("trash")}</button></div></div>`;
  }).join("") + `<button class="btn block" data-act="p-add">${ic("plus")}Add an exercise</button>${!p.items.length || same ? "" : my ? `<div class="keep"><span>Changed for today only.</span><button class="btn small" data-act="rt-keep">${ic("save")}Keep it this way</button></div>` : `<button class="btn ghost block" data-act="rt-plan">${ic("save")}Save as my own workout</button>`}</section>`;
  h += `<div class="actionbar"><div class="wrap">${my ? "" : `<button class="btn" data-act="p-shuffle" aria-label="Shuffle exercises">${ic("shuffle")}</button>`}<button class="btn primary" data-act="start" ${p.items.length && p.athletes.length ? "" : "disabled"}>${intoOf(p) ? ic("check") + "Use these moves" : ic("play") + "Start workout"}</button></div></div>`;
  return h;
}
// The last workout like this one (same type and place, with one of the same people), when its moves
// aren't what's planned already.
function lastLike(p) {
  const w = sorted().find(x => x.finishedAt && x.focus === p.cat && (x.where === "home") === (p.where === "home") && whoOf(x).some(a => p.athletes.includes(a)));
  const ids = w ? didIn(w) : []; return ids.length && ids.join() !== p.items.join() ? w : null;
}
// The exercises someone logged sets on, in order.
const didIn = w => [...new Set(exList(w).filter(([, e]) => EX.includes(EXM[e.id]) && ["a", "b"].some(a => workSets(e, a).length)).map(([, e]) => e.id))];
function miniRings(ath, id) {
  return `<div class="row" style="gap:4px">${ath.map(a => { const b = badge(a, id); return ringSvg(b, 26, 3.5, `${nameOf(a)}: ${STATE_N[b.s]}`, a); }).join("")}</div>`;
}
function ringSvg(b, size, sw, label, who) {
  const r = (size - sw) / 2, C = 2 * Math.PI * r, col = b.s === "l" ? "var(--muted)" : `var(--${b.s})`;
  const arc = b.s === "l" ? 0 : Math.max(b.s === "r" ? 0 : .06, b.frac) * C;
  return `<svg class="ring mini-ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${b.s === "l" ? "var(--line)" : b.s === "r" ? "var(--r-bg)" : "var(--sunk)"}" stroke-width="${sw}" ${b.s === "l" ? 'stroke-dasharray="3 3"' : ""}/>${arc ? `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${arc.toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>` : ""}${who ? `<circle cx="${size / 2}" cy="${size / 2}" r="3" fill="var(--${who})"/>` : ""}</svg>`;
}

function vWorkout() {
  const w = curWo(); if (!w) return route() === "edit" ? vHistory() : vTrain();
  const ath = w.athletes || ["a"], late = !!w.finishedAt; // late: editing it from History
  // Log one person at a time; the toggle switches whose sets are shown. The choice is kept with the
  // workout, so it's still there when the phone reloads the app.
  if (state.logFor !== w.id) { const s = lsGet("spotme.logWho", null); state.logFor = w.id; state.logWho = s && s.id === w.id ? s.a : null; }
  if (!ath.includes(state.logWho)) state.logWho = ath.includes(me()) ? me() : ath[0];
  const cur = state.logWho;
  const paused = !!w.pausedAt;
  // The number pad, when it's open on one of this workout's sets.
  const pd = state.pad && state.pad.kind === "set" && state.pad.w === w.id && padCtx(state.pad) ? state.pad : null;
  if (state.pad && state.pad.kind === "set" && !pd) state.pad = null;
  const day = new Date(w.startedAt).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric", ...(new Date(w.startedAt).getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}) });
  const pencil = `<button class="icon-btn wo-edit" data-act="details" aria-label="Change the type, people or times">${ic("edit")}</button>`;
  let h = late ? `<section><div class="row"><button class="btn ghost small" data-act="edit-done" style="padding-left:0">${ic("backArrow")}History</button></div>
  <div class="wo-head"><div><div class="eyebrow">${day} · ${fmtTime(w.startedAt)} · ${fmtDur(durOf(w))}${w.where === "home" ? " · Home" : ""}</div><h1>${esc(catTitle(w))}${pencil}</h1></div></div>
  <div class="paused-note">${ic("edit")}<span><b>Editing a finished workout.</b> Changes save as you go and show on both phones.</span></div></section>`
  : `<section><div class="wo-head"><div><div class="eyebrow">${day}${w.where === "home" ? " · Home" : ""}</div><h1>${esc(catTitle(w))}${pencil}</h1></div><div class="clock num${paused ? " paused" : ""}" ${elapsedAttrs(w)}></div></div>
  <div class="row wo-tools">${paused ? `<button class="btn small primary" data-act="unpause">${ic("play")}Resume</button>` : `<button class="btn small" data-act="pause">${ic("pause")}Pause</button>`}<button class="btn small" data-act="playlist">${ic("music")}Playlist</button><button class="btn small fin" data-act="finish-ask" aria-expanded="${!!state.confirmFinish}">${ic("flag")}Finish</button></div>
  ${state.confirmFinish ? finishConfirm(w) : ""}
  ${paused ? `<div class="paused-note">${ic("pause")}<span><b>Workout paused.</b> The clock is stopped. Tap Resume when you're back.</span></div>` : ""}${warmCard(w)}</section>`;
  h += `<div class="who-tog${ath.length > 1 ? "" : " solo"}" role="group" aria-label="Whose sets to log">${ath.map(a => { const v = volume(w, a), l = lastSet(w, a); return `<button data-act="log-who" data-a="${a}" aria-pressed="${a === cur}">${av(a, 34)}<span><b>${esc(nameOf(a))}</b><span class="num">${w.focus === "cardio" ? `${cardioMins(w, a)} min logged` : `${v.n} set${v.n === 1 ? "" : "s"} · ${fmtK(v.v)} lb`}</span>${l ? `<span class="last-set num"><span>${esc(l.ex.n)}</span> ${esc(fmtSet(l.ex, l.s))}</span>` : ""}</span></button>`; }).join("")}</div>
  ${ath.length > 1 && cur !== me() ? `<p class="meta log-for">You're logging <b>${esc(nameOf(cur))}</b>'s sets.${ath.includes(me()) ? " Tap your name for yours." : ""}</p>` : ""}<section>`;
  const nEx = exList(w).length;
  for (const [k, e] of exList(w)) {
    const ex = EXM[e.id];
    h += `<div class="ex" id="ex-${k}"><div class="ex-h"><div class="grow"><button class="ex-name" data-act="howto" data-id="${ex.id}">${esc(ex.n)}</button><div class="ex-tags">${exTags(ex, w.focus === "full")}</div></div><button class="icon-btn" data-act="howto" data-id="${ex.id}" aria-label="How to do ${esc(ex.n)}">${ic("info")}</button></div>`;
    for (const a of [cur]) {
      const log = (e.log && e.log[a]) || [], t = target(ex, a);
      // Targets, "last time" and tips are for lifting now, not for fixing an old workout.
      const s = late ? null : suggest(a, ex, w.id), lp = late ? null : lastPerf(a, ex.id, w.id), pr = bestIdx(w, e, a);
      // "First time: pick a weight…" is no help once a set is in.
      const tip = s && s.tip && (s.last || !log.some(x => x && x.d)) ? s.tip : "";
      h += `<div class="who-h">${av(a)}${esc(nameOf(a))}${s ? ` <span class="meta">${esc(s.tgt)}${lp ? " · last time " + shortD(lp.date) : ""}</span>` : ""}</div>${tip ? `<div class="meta tip" style="margin-top:-6px">${esc(tip)}</div>` : ""}`;
      h += `<div class="sets">` + log.map((st, i) => {
        const on = pd && pd.k === k && pd.a === a && pd.i === i ? pd.f : "";
        const fld = f => `<button class="fld${on === f ? " on" : ""}" id="f-${f}-${k}-${a}-${i}" data-act="pad" data-f="${f}" data-k="${k}" data-a="${a}" data-i="${i}" aria-label="${f === "r" ? (t.unit === "sec" ? "Seconds" : t.unit === "min" ? "Minutes" : "Reps") : ex.cardio ? "Level or speed (optional)" : "Weight"}, set ${i + 1}">${fldInner(ex, st, f, t, on === f ? pd : null, f === "r" ? rowHint(w, e, a, i) : null)}</button>`;
        return `<div class="set${st.d ? " done" : ""}${on ? " editing" : ""}">
        <button class="setno${st.wu ? " wu" : i === pr ? " pr" : ""}" data-act="wu" data-k="${k}" data-a="${a}" data-i="${i}" aria-label="Set ${i + 1}${st.wu ? ", warm-up" : i === pr ? ", personal best" : ""}. Tap to toggle warm-up">${st.wu ? "W" : i === pr ? ic("trophy") : i + 1}</button>
        ${fld("w")}<span class="x">×</span>${fld("r")}
        <button class="chk" data-act="done" data-k="${k}" data-a="${a}" data-i="${i}" aria-pressed="${!!st.d}" aria-label="Mark set ${i + 1} done">${ic("check")}</button></div>${on ? padHtml(pd) : ""}`;
      }).join("") + `</div>
      <div class="set-tools"><button class="btn small" data-act="add-set" data-k="${k}" data-a="${a}">${ic("plus")}Set</button>${log.length ? `<button class="btn small ghost" data-act="rm-set" data-k="${k}" data-a="${a}">${ic("minus")}Last set</button>` : ""}${ex.eq === "barbell" ? `<button class="btn small ghost" data-act="plates" data-k="${k}" data-a="${a}">${ic("disc")}Plates</button>` : ""}</div>`;
    }
    const ln = late || e.note ? null : lastNote(ex.id, w.id);
    h += `${ex.own && ex.note ? `<div class="meta last-note">${mi("info")}<span>${esc(ex.note)}</span></div>` : ""}${ln ? `<div class="meta last-note">${mi("edit")}<span><b>${shortD(ln.date)}:</b> ${esc(ln.n)}</span></div>` : ""}<textarea class="note-in" id="note-${k}" data-note="${k}" rows="1" placeholder="Notes: seat height, grip, how it felt">${esc(e.note || "")}</textarea>
    <div class="ex-actions">${state.confirmRm === k ? `<span class="hint">Remove it and its logged sets?</span><button class="btn small danger" data-act="wo-rm" data-k="${k}">${ic("trash")}Remove</button><button class="btn small ghost" data-act="wo-rm-no">Keep</button>` : `<button class="btn small ghost" data-act="wo-swap" data-k="${k}">${ic("swap")}${late ? "Change" : "Swap"}</button>${nEx > 1 ? `<button class="btn small ghost" data-act="ord" data-src="wo" data-k="${k}">${ic("move")}Move</button>` : ""}<button class="btn small ghost danger" data-act="wo-rm" data-k="${k}">${ic("trash")}Remove</button>`}</div></div>`;
  }
  h += `</section><button class="btn block" data-act="wo-add">${ic("plus")}Add an exercise</button>
  ${late ? `<button class="btn primary block" data-act="edit-done">${ic("check")}Done</button>` : `<button class="btn primary block" data-act="finish">${ic("flag")}Finish workout</button>`}
  ${late ? "" : `<div class="row" style="justify-content:center">${state.confirmDiscard ? `<span class="hint">Delete this workout and everything in it?</span><button class="btn small danger" data-act="discard-yes">${ic("trash")}Delete it</button><button class="btn small ghost" data-act="discard-no">Keep</button>` : `<button class="btn ghost small danger" data-act="discard">${ic("trash")}Discard workout</button>`}</div>`}`;
  return h;
}
// Sets with reps (or minutes) filled in but never checked off.
const openSets = w => { const out = []; for (const [k, e] of exList(w)) for (const a of (w.athletes || [])) ((e.log && e.log[a]) || []).forEach((s, i) => { if (s && !s.d && s.r != null) out.push([k, a, i]); }); return out; };
// Finish asks right here at the top of the workout, because on iPhones the bar at the bottom
// can end up off screen after typing.
function finishConfirm(w) {
  const ath = w.athletes || [], n = openSets(w).length, one = n === 1, lt = lastDone(w);
  if (!n && !ath.some(a => volume(w, a).n)) return `<div class="fin-box" id="fin-box"><b>Nothing logged yet</b><span class="meta">Check off a set first, or use Discard workout at the bottom.</span><div class="row"><button class="btn small" data-act="finish-no">OK</button></div></div>`;
  const sets = ath.map(a => { const c = volume(w, a).n; return `${esc(nameOf(a))} ${c} set${c === 1 ? "" : "s"}`; }).join(" · ");
  return `<div class="fin-box" id="fin-box"><b>Finish and save this workout?</b><span class="meta num">${sets}${lt && Date.now() - lt > 30 * 60e3 ? ` · ends at your last set, ${fmtTime(lt + 60e3)}` : ""}</span>${n ? `<span class="meta">${n} set${one ? " has" : "s have"} reps filled in but no check mark.</span>` : ""}
  <div class="row">${n ? `<button class="btn small primary" data-act="finish" data-mode="count">${ic("check")}Count ${one ? "it" : "them"} &amp; finish</button><button class="btn small" data-act="finish" data-mode="skip">Finish without</button>` : `<button class="btn small primary" data-act="finish" data-mode="ok">${ic("flag")}Finish</button>`}<button class="btn small ghost" data-act="finish-no">Not yet</button></div></div>`;
}

/* --- Number pad ---
   Sets are typed on this pad instead of the phone keyboard: big keys, no cursor to place, and
   the iPhone keyboard never opens (closing it is what knocks the bottom bars off screen). Every
   key saves right away. state.pad = { kind: "set", w, k, a, i, f: "w"|"r", v, fresh, typed, casc }
   or { kind: "bw", a, v, fresh, typed, u }. `fresh`: the next digit replaces the value. */
const PAD_STEPS = { lb: [5, 2.5, -2.5, -5], kg: [2.5, 1, -1, -2.5], reps: [1, -1], sec: [10, 5, -5, -10], min: [5, 1, -1, -5], lvl: [1, .5, -.5, -1], bwlb: [1, .2, -.2, -1], bwkg: [.5, .1, -.1, -.5] };
const unitName = u => u === "sec" ? "Seconds" : u === "min" ? "Minutes" : "Reps";
// What the pad is editing, looked up fresh from the store each time.
function padCtx(pd) {
  if (!pd) return null;
  if (pd.kind === "bw") return { steps: PAD_STEPS["bw" + pd.u], dec: true };
  const w = Store.workouts[pd.w], e = editable(w) && w.ex && w.ex[pd.k], ex = e && !isOut(e) && EXM[e.id], st = ex && ((e.log && e.log[pd.a]) || [])[pd.i];
  if (!st) return null;
  const t = target(ex, pd.a), c = { w, e, ex, st, t };
  if (pd.f === "r") { const u = unitOf(t); return { ...c, steps: PAD_STEPS[u], dec: u === "min" }; }
  if (ex.cardio) return { ...c, steps: PAD_STEPS.lvl, dec: true };
  const u = setU(ex, st); return { ...c, u, steps: PAD_STEPS[u], dec: true };
}
// What a set's weight or reps button shows; `pd` is the pad while it's typing into this one, `hint`
// what rowHint says about the reps.
function fldInner(ex, st, f, t, pd, hint) {
  const sel = pd && pd.fresh ? ' class="sel"' : "";
  if (f === "r") { const v = pd ? pd.v : st.r == null ? "" : String(st.r), x = hint || {}; return `${v === "" ? `<b class="ph">${x.late ? "–" : x.ghost != null ? esc(x.ghost) : t.lo + "–" + t.hi}</b>` : `<b${sel}>${esc(v)}</b>`}<span>${unitOf(t)}</span>${x.was ? `<i>last ${esc(x.was)}</i>` : ""}`; }
  const u = setU(ex, st), v = pd ? pd.v : st.w == null || st.w === "" ? "" : ex.cardio ? fmtW(st.w) : fmtU(st.w, u), n = parseFloat(v);
  // Both units: the one it's typed in, with the other underneath.
  const alt = !ex.cardio && n > 0 ? `<i>${otherU(n, u)}</i>` : "";
  return `${v === "" ? `<b class="ph">${ex.cardio ? "–" : ex.bw ? "+0" : "0"}</b>` : `<b${sel}>${esc(v)}</b>`}<span>${ex.cardio ? "lvl" : (ex.bw ? "+" : "") + u}</span>${alt}`;
}
// The line beside the pad's label: the other unit, or the rep target.
function padAlt(pd, c) {
  const n = parseFloat(pd.v), other = u => n > 0 ? "= " + otherU(n, u) : "";
  if (pd.kind === "bw") return other(pd.u);
  if (pd.f === "r") return `Target ${c.t.lo}–${c.t.hi}`;
  return c.ex.cardio ? "Optional" : other(c.u);
}
const padVal = pd => `<b${pd.fresh ? ' class="sel"' : ""}>${esc(pd.v || "0")}</b> ${pd.u}`;
function padHtml(pd) {
  const c = padCtx(pd); if (!c) return "";
  const set = pd.kind === "set", wf = set && pd.f === "w";
  const label = !set ? "Body weight" : pd.f === "r" ? unitName(unitOf(c.t)) : c.ex.cardio ? "Level" : c.ex.bw ? "Added weight" : "Weight";
  const units = !set || (wf && !c.ex.cardio) ? `<div class="seg" role="group" aria-label="Type it in">${["lb", "kg"].map(u => `<button data-act="pu" data-u="${u}" aria-pressed="${(set ? c.u : pd.u) === u}">${u}</button>`).join("")}</div>` : "";
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "bs"].map((k, j) => `<button class="pk" data-act="pk" data-k="${k}" style="grid-area:${Math.floor(j / 3) + 1}/${j % 3 + 1}"${k === "." && !c.dec ? " disabled" : ""} aria-label="${k === "bs" ? "Delete" : k === "." ? "Decimal point" : k}">${k === "bs" ? ic("backspace") : k}</button>`).join("");
  const two = c.steps.length === 2;
  const steps = c.steps.map((s, j) => `<button class="pk st" data-act="ps" data-s="${s}" style="grid-area:${two ? `${j * 2 + 1}/4/span 2/5` : `${j + 1}/4`}" aria-label="${s > 0 ? "Plus" : "Minus"} ${fmtW(Math.abs(s))}">${s > 0 ? "+" : "−"}${fmtW(Math.abs(s))}</button>`).join("");
  const go = !set ? `<button class="btn" data-act="pdone">Cancel</button><button class="btn primary" data-act="bw-save">${ic("check")}Save</button>`
    : wf ? `<button class="btn" data-act="pdone">Done</button><button class="btn primary" data-act="pnext">${unitName(unitOf(c.t))}${ic("next")}</button>`
    : !c.st.d ? `<button class="btn" data-act="pdone">Done</button><button class="btn primary" data-act="plog">${ic("check")}Log set</button>`
    : `<button class="btn primary wide" data-act="pdone">${ic("check")}Done</button>`;
  return `<div class="pad" id="pad" role="group" aria-label="${esc(label)} keypad"><div class="pad-h"><span class="label">${esc(label)}</span>${set ? "" : `<span class="pad-v num" id="pad-v">${padVal(pd)}</span>`}<span class="meta num" id="pad-alt">${esc(padAlt(pd, c))}</span>${units}</div><div class="pad-g">${keys}${steps}</div><div class="pad-go">${go}</div></div>`;
}

/* --- Badges --- */
const MILESTONES = [
  { k: "first", n: "First rep", d: "Finish your first workout", ic: "star", goal: 1, v: s => s.workouts },
  { k: "w10", n: "Ten strong", d: "Finish 10 workouts", ic: "medal", goal: 10, v: s => s.workouts },
  { k: "w25", n: "Regular", d: "Finish 25 workouts", ic: "medal", goal: 25, v: s => s.workouts },
  { k: "w50", n: "Half century", d: "Finish 50 workouts", ic: "trophy", goal: 50, v: s => s.workouts },
  { k: "w100", n: "Century club", d: "Finish 100 workouts", ic: "trophy", goal: 100, v: s => s.workouts },
  { k: "wk3", n: "Three-peat", d: "3 workouts in one week", ic: "flame", goal: 3, v: s => s.bestWeek },
  { k: "rot", n: "Full rotation", d: "All 3 lifting workouts within 7 days", ic: "repeat", goal: 3, v: s => s.bestRotation },
  { k: "cardio1", n: "Heart starter", d: "Finish a cardio workout", ic: "heart", goal: 1, v: s => s.cardioW },
  { k: "cardio10", n: "Cardio regular", d: "Finish 10 cardio workouts", ic: "heart", goal: 10, v: s => s.cardioW },
  { k: "cmin300", n: "Engine", d: "Log 300 cardio minutes", ic: "flame", goal: 300, v: s => s.cardioMin },
  { k: "cmin1000", n: "Endurance", d: "Log 1,000 cardio minutes", ic: "trophy", goal: 1000, v: s => s.cardioMin },
  { k: "all6", n: "Total package", d: "All 4 workouts, cardio included, within 7 days", ic: "crown", goal: 4, v: s => s.bestRotationAll },
  { k: "pair", n: "Better together", d: "10 workouts as a pair", ic: "users", goal: 10, v: s => s.together },
  { k: "c25", n: "Collector", d: "Earn 25 different badges", ic: "medal", goal: 25, v: s => s.earned },
  { k: "call", n: "Completionist", d: "Earn every badge", ic: "crown", goal: a => exFor(a).length, v: s => s.earnedMine },
  { k: "s500", n: "500 sets", d: "Log 500 working sets", ic: "bolt", goal: 500, v: s => s.sets },
  { k: "cat", n: "Category complete", d: "Every focus in one category fresh at once", ic: "crown", goal: 1, v: s => s.catComplete },
];
function milestoneStats(a) {
  const ws = sorted().filter(w => w.finishedAt && (w.athletes || []).includes(a) && volume(w, a).n > 0);
  const got = Object.keys(idx()[a]);
  const st = { workouts: ws.length, sets: ws.reduce((s, w) => s + volume(w, a).n, 0), together: ws.filter(w => whoOf(w).length > 1).length, earned: got.length, earnedMine: got.filter(id => EX.includes(EXM[id]) && !skips(a, EXM[id].cat)).length };
  const weeks = {}; ws.forEach(w => { const k = weekStart(w.startedAt); weeks[k] = (weeks[k] || 0) + 1; }); st.bestWeek = Math.max(0, ...Object.values(weeks));
  st.bestRotation = 0; st.bestRotationAll = 0; ws.forEach(w => { const set = new Set(ws.filter(x => x.startedAt <= w.startedAt && x.startedAt > w.startedAt - 7 * DAY).map(x => x.focus)); st.bestRotation = Math.max(st.bestRotation, [...set].filter(c => LIFT_CATS.includes(c)).length); st.bestRotationAll = Math.max(st.bestRotationAll, [...set].filter(c => c === "cardio" || LIFT_CATS.includes(c)).length); });
  st.cardioW = ws.filter(w => w.focus === "cardio").length;
  st.cardioMin = ws.reduce((m, w) => m + exList(w).reduce((n, [, e]) => n + (EXM[e.id].cardio ? workSets(e, a).reduce((x, s) => x + (+s.r || 0), 0) : 0), 0), 0);
  // Core has a single focus area, which would make this one too easy.
  st.catComplete = CAT_ORDER.some(c => c !== "core" && !skips(a, c) && everComplete(a, c)) ? 1 : 0;
  return st;
}
// Milestones don't expire, so this looks at every day so far: were all of a group's focus areas fresh at once?
function everComplete(a, c) {
  const opts = Object.keys(CATS[c].opts), last = {}, Y = +S().yellow || 7;
  for (const w of sorted().slice().reverse()) {
    const day = startOfDay(w.startedAt); for (const [, e] of exList(w)) if (EXM[e.id].cat === c && workSets(e, a).length) last[EXM[e.id].opt] = day;
    if (opts.every(o => last[o] != null && Math.round((day - last[o]) / DAY) < Y)) return true;
  }
  return false;
}
function vBadges() {
  const a = state.view, mine = exFor(a); const all = { g: 0, y: 0, r: 0, l: 0 }; mine.forEach(e => all[badge(a, e.id).s]++);
  const earned = mine.length - all.l; const fresh = all.g;
  const big = { s: "g", frac: mine.length ? fresh / mine.length : 0 };
  let h = `<section>${pageTitle("badges", "medal", "Badges")}
  <div class="segbar" role="group" aria-label="Whose badges">${["a", "b"].map(x => `<button data-act="view" data-a="${x}" aria-pressed="${a === x}">${av(x)}${esc(nameOf(x))}</button>`).join("")}</div>
  <div class="summary">${ringSvgBig(big)}<div><div class="eyebrow">Fresh right now</div><div class="big num">${fresh}<span style="font-size:1.1rem;color:var(--muted)"> / ${mine.length}</span></div><div class="meta">${earned} earned all-time</div>
  <div class="counts">${[["g", "Fresh"], ["y", "Due"], ["r", "Overdue"], ["l", "Locked"]].map(([k, n]) => `<div><b class="num">${all[k]}</b><span><i class="sw ${k}"></i>${n}</span></div>`).join("")}</div></div></div>
  <div class="legend-row"><span><i class="sw g"></i>Done in the last ${S().yellow} days</span><span><i class="sw y"></i>${S().yellow}–${S().red - 1} days</span><span><i class="sw r"></i>${S().red}+ days</span></div>
  <p class="meta" style="margin:0">Each badge's ring drains as days pass. Log a working set of that exercise to refill it.</p>
  <div class="chip-scroll">${[["all", "All"], ["r", "Overdue"], ["y", "Due"], ["g", "Fresh"], ["l", "Not earned"]].map(([k, n]) => `<button class="chip" data-act="bf" data-k="${k}" aria-pressed="${state.bFilter === k}">${k !== "all" ? `<i class="sw ${k}"></i>` : ""}${n}${k !== "all" ? ` <span class="num" style="opacity:.7">${all[k]}</span>` : ""}</button>`).join("")}</div></section>`;
  for (const c of CAT_ORDER) {
    if (skips(a, c)) continue;
    const list = EX.filter(e => e.cat === c).map(e => ({ e, b: badge(a, e.id) })).filter(x => state.bFilter === "all" || x.b.s === state.bFilter);
    const complete = Object.keys(CATS[c].opts).every(o => optState(a, c, o) === "g");
    h += `<section class="cat-block"><div class="sec-h"><h2>${catIcon(c, 28)}${CATS[c].n}</h2>${complete ? `<span class="crown">${mi("crown")}Complete</span>` : `<span class="hint">${list.length} shown</span>`}</div>
    <div class="opt-row">${Object.entries(CATS[c].opts).map(([o, n]) => { const s = optState(a, c, o); return `<span class="opt ${s}">${s === "g" ? mi("check") : ""}${esc(n)}</span>`; }).join("")}</div>`;
    h += list.length ? `<div class="bgrid">${list.map(({ e, b }) => {
      const st = b.s === "l" ? "Not yet" : b.s === "g" ? (b.d === 0 ? "Today" : b.d + "d ago") : b.s === "y" ? "Due · " + b.d + "d" : "Overdue";
      return `<button class="badge ${b.s}" data-act="badge" data-id="${e.id}"><span class="ringwrap">${ringSvg(b, 58, 5, STATE_N[b.s])}<span class="ic">${ic(e.eq)}</span></span><span class="nm">${esc(e.n)}</span><span class="st">${st}</span></button>`;
    }).join("")}</div>` : `<div class="meta">Nothing here in this filter.</div>`;
    h += `</section>`;
  }
  const ms = milestoneStats(a);
  h += `<section><div class="sec-h"><h2>${ic("trophy")}Milestones</h2><span class="hint">These never expire</span></div><div class="trophies">${MILESTONES.map(m => { const goal = typeof m.goal === "function" ? m.goal(a) : m.goal, v = Math.min(goal, m.v(ms)), done = v >= goal; return `<div class="trophy${done ? "" : " locked"}"><span class="ti">${ic(m.ic)}</span><span><b>${esc(m.n)}</b><span>${done ? esc(m.d) : esc(m.d) + (goal > 1 ? ` · <span class="num">${v}/${goal}</span>` : "")}</span></span></div>`; }).join("")}</div></section>`;
  return h;
}
function ringSvgBig(b) { const size = 84, sw = 9, r = (size - sw) / 2, C = 2 * Math.PI * r; return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--sunk)" stroke-width="${sw}"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--g)" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(Math.max(.001, b.frac) * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="48" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)" font-family="Barlow Condensed, sans-serif">${Math.round(b.frac * 100)}%</text></svg>`; }

/* --- History --- */
function vHistory() {
  const list = sorted().filter(w => w.finishedAt);
  const add = `<button class="btn small" data-act="past">${ic("plus")}Add past</button>`;
  if (!list.length) return `<section>${pageTitle("history", "calendar", "History")}<div class="empty"><b>No finished workouts yet</b><span>Pick a workout on the Train tab, log your sets and tap Finish. Already did one? Add it here.</span><a class="btn primary" href="#train">Start training</a><button class="btn" data-act="past">${ic("plus")}Add a past workout</button></div></section>`;
  const mode = state.histMode;
  let h = `<section>${pageTitle("history", "calendar", "History", add)}
  <div class="segbar"><button data-act="hist-mode" data-m="cal" aria-pressed="${mode === "cal"}">${ic("calendar")}Calendar</button><button data-act="hist-mode" data-m="list" aria-pressed="${mode === "list"}">${ic("list")}List</button></div>`;
  if (mode === "cal") return h + vCal(list) + `</section>`;
  h += `<div class="hist">`; let month = "";
  for (const w of list) {
    const m = new Date(w.startedAt).toLocaleDateString(undefined, { month: "long", year: "numeric" });
    if (m !== month) { month = m; const n = list.filter(x => new Date(x.startedAt).toLocaleDateString(undefined, { month: "long", year: "numeric" }) === m).length; h += `<div class="eyebrow" style="margin-top:8px">${esc(m)} · ${n} workout${n === 1 ? "" : "s"}</div>`; }
    h += histItem(w, state.openHist === w.id);
  }
  return h + `</div></section>`;
}
function histItem(w, open) {
  const d = new Date(w.startedAt), ath = whoOf(w);
  const line = a => { const v = volume(w, a), c = calOf(w, a); return [v.v ? `<b>${fmtN(v.v)} lb</b>` : "", w.focus === "cardio" ? cardioMins(w, a) + " min" : plural(v.n, "set"), c ? fmtN(c) + " cal" : ""].filter(Boolean).join(" · "); };
  let h = `<div class="h-item"><button class="h-sum" data-act="hist" data-id="${esc(w.id)}" aria-expanded="${open}"><span class="h-date"><b class="num">${d.getDate()}</b><span>${d.toLocaleDateString(undefined, { weekday: "short" })}</span></span><span class="h-main"><span class="h-top"><b class="h-t">${catIcon(w.focus, 24)}${esc(catTitle(w))}</b>${w.where === "home" ? `<span class="pill">${mi("home")}Home</span>` : ""}<span class="meta num h-dur">${fmtDur(durOf(w))}</span></span>${ath.map(a => `<span class="h-who">${av(a, 20)}<span class="sr-only">${esc(nameOf(a))}: </span><span class="num">${line(a)}</span></span>`).join("")}</span></button>`;
  if (open) {
    const did = didIn(w), tot = ath.map(a => { const v = volume(w, a).v; return v ? `<div>${av(a)}<span class="num">${fmtN(v)} lb · ${fmtN(v / LB)} kg</span></div>` : ""; }).join("");
    h += `<div class="h-body">` + exList(w).map(([, e]) => { const ex = EXM[e.id]; const rows = ath.map(a => { const s = workSets(e, a); return s.length ? `<div>${av(a)}<span class="num">${s.map(x => esc(fmtSet(ex, x))).join(", ")}</span></div>` : ""; }).join(""); return rows || e.note ? `<div class="h-ex"><b>${esc(ex.n)}</b>${rows}${e.note ? `<div><i>${esc(e.note)}</i></div>` : ""}</div>` : ""; }).join("") + (tot ? `<div class="h-ex h-tot"><b>Total weight lifted</b>${tot}</div>` : "") +
      `<div class="row"><button class="btn small" data-act="edit" data-id="${esc(w.id)}">${ic("edit")}Edit</button><button class="btn small" data-act="repeat" data-id="${esc(w.id)}">${ic("repeat")}Repeat</button>${did.length && !(mineOf(w) && !mineOf(w).off && okIds(mineOf(w)).join() === did.join()) ? `<button class="btn small" data-act="rt-hist" data-id="${esc(w.id)}">${ic("save")}Save as my workout</button>` : ""}${state.confirmDel === w.id ? `<button class="btn small danger" data-act="del-yes" data-id="${esc(w.id)}">${ic("trash")}Delete for good</button><button class="btn small ghost" data-act="del-no">Keep</button>` : `<button class="btn small ghost danger" data-act="del" data-id="${esc(w.id)}">${ic("trash")}Delete</button>`}</div></div>`;
  }
  return h + `</div>`;
}
function vCal(list) {
  const now = new Date(), cur = state.calMonth || (now.getFullYear() * 12 + now.getMonth());
  const y = Math.floor(cur / 12), mo = cur % 12, first = new Date(y, mo, 1), days = new Date(y, mo + 1, 0).getDate();
  const byDay = {};
  for (const w of list) { const k = dstr(w.startedAt); (byDay[k] = byDay[k] || { w: [], who: new Set() }).w.unshift(w); whoOf(w).forEach(a => byDay[k].who.add(a)); }
  const inMonth = list.filter(w => { const d = new Date(w.startedAt); return d.getFullYear() === y && d.getMonth() === mo; });
  // Default to the month's latest workout day, also when the picked day's workout was deleted.
  if (!state.calDay || !byDay[state.calDay] || !state.calDay.startsWith(y + "-" + String(mo + 1).padStart(2, "0"))) state.calDay = inMonth.length ? dstr(inMonth[0].startedAt) : null;
  const lead = first.getDay(), today = dstr(Date.now()), isNow = cur === now.getFullYear() * 12 + now.getMonth();
  const label = first.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  // A day shows what was trained (icon, short name, the type's color) and who trained: the left half of
  // the bar at the bottom is Blake, the right half Lauren.
  const whoBar = who => `<span class="cal-who">${["a", "b"].map(a => `<i class="${who.has(a) ? a : ""}"></i>`).join("")}</span>`;
  let h = `<div class="cal"><div class="cal-nav"><button class="icon-btn" data-act="cal-mv" data-d="-1" aria-label="Previous month">${ic("backArrow")}</button><b>${esc(label)}</b><button class="icon-btn" data-act="cal-mv" data-d="1" aria-label="Next month" ${isNow ? "disabled" : ""}>${ic("chev")}</button></div>
  <div class="cal-grid">${["S", "M", "T", "W", "T", "F", "S"].map(d => `<span class="cal-wd">${d}</span>`).join("")}${"<span></span>".repeat(lead)}`;
  for (let d = 1; d <= days; d++) {
    const k = y + "-" + String(mo + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0"), e = byDay[k];
    // An empty day up to today can be tapped to add a workout you did then.
    if (!e) { h += k > today ? `<span class="cal-d"><span class="num">${d}</span></span>` : `<button class="cal-d${k === today ? " today" : ""}" data-act="past" data-d="${k}" aria-label="Add a workout on ${esc(first.toLocaleDateString(undefined, { month: "long" }))} ${d}"><span class="num">${d}</span></button>`; continue; }
    const types = [...new Set(e.w.map(w => w.focus))], more = types.length - 1;
    h += `<button class="cal-d on${k === today ? " today" : ""}" style="--c:${CAT_COLORS[types[0]] || "var(--muted)"}" data-act="cal-day" data-d="${k}" aria-pressed="${state.calDay === k}" aria-label="${esc(new Date(y, mo, d).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }))}: ${e.w.map(w => esc(catTitle(w) + ", " + whoOf(w).map(nameOf).join(" and "))).join("; ")}"><span class="num">${d}</span><span class="cal-ic${more ? " two" : ""}">${types.slice(0, 2).map(c => catIcon(c, 24) || ic("dumbbell")).join("")}</span><span class="cal-t">${esc(CAT_S[types[0]] || "Other")}${more ? "+" + more : ""}</span>${whoBar(e.who)}</button>`;
  }
  const kinds = {}; for (const w of inMonth) kinds[w.focus] = (kinds[w.focus] || 0) + 1;
  h += `</div>`;
  if (inMonth.length) h += `<div class="cal-types">${Object.keys(kinds).sort((x, y) => kinds[y] - kinds[x]).map(c => `<span>${catIcon(c, 22)}${esc(CATS[c] ? CATS[c].n : "Other")} <b class="num">${kinds[c]}</b></span>`).join("")}</div>`;
  h += `<div class="cal-key">${["a", "b"].map(a => `<span><i class="ck ${a}"></i>${av(a, 18)}${esc(nameOf(a))}</span>`).join("")}<span class="meta num" style="margin-left:auto">${inMonth.length} this month</span></div></div>`;
  const sel = state.calDay && byDay[state.calDay];
  if (sel) h += `<div class="eyebrow" style="margin-top:4px">${esc(new Date(sel.w[0].startedAt).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }))}</div><div class="hist">${sel.w.map(w => histItem(w, sel.w.length === 1 || state.openHist === w.id)).join("")}</div>`;
  else h += `<div class="meta" style="text-align:center">No workouts this month. Tap a day to add one.</div>`;
  return h;
}

/* --- Stats ---
   Three levels: Stats shows each person at a glance, a person's page (#person) has the details, and
   every exercise has a page of its own (#move) with both people on it. */
const charts = {};
const chartW = () => Math.max(280, Math.min(($("#main").clientWidth || 360) - 32 - 22, 520));
const statsWho = () => ["a", "b"].includes(state.statsWho) ? state.statsWho : me();
const plural = (n, s) => `${fmtN(n)} ${s}${n === 1 ? "" : "s"}`;
const noonOf = day => new Date(day + "T12:00").getTime();
const sinceD = ms => new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric", ...(new Date(ms).getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}) });
// "▲ 8%", drawn rather than typed so no phone turns the arrow into an emoji.
const FLAT = .005;
const chg = v => `<span class="chg">${Math.abs(v) < FLAT ? "Steady" : `<svg viewBox="0 0 10 8" aria-hidden="true"><path d="${v > 0 ? "M5 0l5 8H0z" : "M0 0h10L5 8z"}"/></svg><span class="sr-only">${v > 0 ? "Up" : "Down"} </span>${Math.max(1, Math.round(Math.abs(v) * 100))}%`}</span>`;

// How strong a set is, for comparing an exercise with itself over time: the estimated 1-rep max, or reps
// when there's no weight. Body-weight moves count your own weight plus anything you added.
function power(ex, s, lb) {
  const r = +s.r || 0, w = +s.w || 0;
  if (ex.time || ex.cardio) return r;
  return ex.bw ? (lb + w) * (1 + Math.min(r, 40) / 30) : w ? e1rm(w, r) : 1 + r / 30;
}
const powerLb = (a, w) => bwAt(a, w.startedAt) || 150;
// The best set of each lift in each workout, the way strength.js wants it. A move done both with and
// without weight counts as two, since those numbers can't be compared.
function strengthRows(a, phaseOf) {
  const out = [];
  for (const w of sorted()) {
    if (!w.finishedAt) continue; const lb = powerLb(a, w), d = dayN(dstr(w.startedAt)), best = {};
    for (const [, e] of exList(w)) { const ex = EXM[e.id]; if (ex.cardio || ex.time) continue; for (const s of workSets(e, a)) { const k = e.id + (ex.bw || +s.w > 0 ? "" : "~"); best[k] = Math.max(best[k] || 0, power(ex, s, lb)); } }
    for (const k in best) out.push({ w: w.id, d, e: k, y: Math.log(best[k]), g: phaseOf ? phaseOf(d) : null });
  }
  return out;
}
// The muscle groups the last-4-weeks chart counts. Shoulders are apart from back; chest is one group.
const muscleOf = ex => ex.cat === "cardio" ? "" : ex.cat === "back" ? (fullKey(ex) === "shoulders" ? "Shoulders" : "Back") : ex.cat === "chest" ? "Chest" : CATS[ex.cat].opts[ex.opt];
const MUSCLES = [...new Set(EX.map(muscleOf))].filter(Boolean);

// Everything the Stats pages say about one person, worked out once per change to the log.
let _ps = {}, _psv = "";
function personStats(a) {
  const key = Store.ver + "|" + todayStr(); if (_psv !== key) { _ps = {}; _psv = key; } if (_ps[a]) return _ps[a];
  const ws = sorted().filter(w => w.finishedAt && volume(w, a).n > 0), T = dayN(todayStr()), age = w => T - dayN(dstr(w.startedAt));
  const best = {}, bests = {};
  for (const w of ws.slice().reverse()) for (const [, e] of exList(w)) {
    const ex = EXM[e.id]; let top = null; for (const s of workSets(e, a)) if (better(ex, s, top)) top = s; if (!top) continue;
    // The first time with an exercise sets the mark; beating it later is a personal best.
    if (best[e.id] && better(ex, top, best[e.id])) (bests[e.id] = bests[e.id] || []).push({ id: e.id, w, s: top, was: best[e.id] });
    if (better(ex, top, best[e.id])) best[e.id] = top;
  }
  const wins = Object.values(bests).flat();
  const sum = list => ({ n: list.length, v: list.reduce((s, w) => s + volume(w, a).v, 0), ms: list.reduce((s, w) => s + durOf(w), 0), pb: wins.filter(x => list.includes(x.w)).length });
  const recent = ws.filter(w => age(w) < 28), first = ws[ws.length - 1];
  // Weeks in a row with a workout, up to this week (or last week, while this one has none yet).
  const wk = new Set(ws.map(w => weekStart(w.startedAt))); let at = weekStart(Date.now()), streak = 0; if (!wk.has(at)) at = weekAdd(at, -1); while (wk.has(at)) { streak++; at = weekAdd(at, -1); }
  const count = (list, f) => { const o = {}; for (const x of list) { const k = f(x); if (k) o[k] = (o[k] || 0) + 1; } return o; };
  const sets = {}; for (const w of recent) for (const [, e] of exList(w)) { const m = muscleOf(EXM[e.id]), n = workSets(e, a).length; if (m && n) sets[m] = (sets[m] || 0) + n; }
  const rows = strengthRows(a), catOf = r => EXM[r.e.replace("~", "")].cat;
  const groups = CAT_ORDER.map(c => {
    const hit = ws.filter(w => exList(w).some(([, e]) => EXM[e.id].cat === c && workSets(e, a).length)); if (!hit.length) return null;
    const moves = {}; for (const w of hit) for (const [, e] of exList(w)) if (EXM[e.id].cat === c && workSets(e, a).length) moves[e.id] = (moves[e.id] || 0) + 1;
    return { c, ws: hit, moves: Object.keys(moves).sort((x, y) => moves[y] - moves[x]), fit: fitStrength(rows.filter(r => catOf(r) === c), PLAIN) };
  }).filter(Boolean).sort((x, y) => y.ws.length - x.ws.length);
  return (_ps[a] = { n: ws.length, first: first ? first.startedAt : 0, ws, streak, fit: fitStrength(rows, PLAIN), now: sum(recent),
    // Only worth comparing with the 4 weeks before when there was training in all of them.
    was: first && age(first) >= 55 ? sum(ws.filter(w => age(w) >= 28 && age(w) < 56)) : null,
    kinds: count(recent, w => w.focus), sets, groups, bests: Object.values(bests).map(l => l[l.length - 1]).sort((x, y) => y.w.startedAt - x.w.startedAt) });
}

// A small line with a dot at its end. pts are [x, y]; low is the smallest height the picture covers, so a
// tiny wobble doesn't look like a big swing.
function spark(pts, W, H, color, low = 0) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs, x0 + 1); let y0 = Math.min(...ys), y1 = Math.max(...ys);
  const lift = Math.max(low, 1e-6) - (y1 - y0); if (lift > 0) { y0 -= lift / 2; y1 += lift / 2; }
  const sx = x => (4 + (x - x0) / (x1 - x0) * (W - 9)).toFixed(1), sy = y => (5 + (1 - (y - y0) / (y1 - y0)) * (H - 10)).toFixed(1), e = pts[pts.length - 1];
  return `<svg class="spark" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${pts.map((p, i) => (i ? "L" : "M") + sx(p[0]) + " " + sy(p[1])).join("")}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${sx(e[0])}" cy="${sy(e[1])}" r="4" fill="${color}" stroke="var(--surface)" stroke-width="2"/></svg>`;
}
const fitSpark = (f, W, H, color) => { const n = 24, pts = []; for (let i = 0; i <= n; i++) { const d = f.from + (f.to - f.from) * i / n; pts.push([d, f.at(d)]); } return spark(pts, W, H, color, .06); };
// The headline: how much stronger, from every lift done more than once.
function strengthHead(a, f, W) {
  if (!f) return `<span class="ov-none">${ic("chart")}<span><b>Strength starts with a repeat</b><span class="meta">Do any lift in a second workout and this shows how it's changing.</span></span></span>`;
  const v = f.at(f.to), word = Math.abs(v) < FLAT ? "since" : v > 0 ? "stronger since" : "down since";
  return `<span class="ov-str"><span><span class="big-n">${chg(v)}</span><span class="meta">${word} ${esc(sinceD(noonOf(dayS(f.from))))}, from ${plural(f.moves, "repeated move")}</span></span>${W ? fitSpark(f, W, 54, `var(--${a})`) : ""}</span>`;
}
const fmtHrs = ms => { const m = Math.round(ms / 60000); return m < 60 ? m + "m" : Math.floor(m / 60) + "h" + (m % 60 && m < 6000 ? " " + m % 60 + "m" : ""); };
const recentTiles = p => [["Workouts", String(p.now.n), p.was && p.now.n - p.was.n, x => String(x)], ["Lb lifted", fmtK(p.now.v), p.was && p.now.v - p.was.v, fmtK], ["Time", fmtHrs(p.now.ms), p.was && p.now.ms - p.was.ms, fmtHrs], ["New bests", String(p.now.pb), p.was && p.now.pb - p.was.pb, x => String(x)]];
function ovCard(a) {
  const p = personStats(a);
  const head = `<span class="ov-h">${av(a, 48)}<span><b>${esc(nameOf(a))}</b><span class="meta">${p.n ? plural(p.n, "workout") + (p.streak > 1 ? ` · ${p.streak}-week streak` : "") : "No finished workouts yet"}</span></span>${p.n ? ic("chev") : ""}</span>`;
  if (!p.n) return `<div class="ov">${head}</div>`;
  const kinds = Object.keys(p.kinds).sort((x, y) => p.kinds[y] - p.kinds[x]);
  return `<button class="ov" data-act="person" data-a="${a}">${head}${strengthHead(a, p.fit, 128)}
    <span class="eyebrow">Last 4 weeks</span><span class="tiles">${recentTiles(p).map(([n, v]) => `<span><b class="num">${v}</b><span>${n}</span></span>`).join("")}</span>
    ${kinds.length ? `<span class="ov-types">${kinds.map(c => `<span>${catIcon(c, 24)}${esc(CAT_S[c] || "Other")} <b class="num">${p.kinds[c]}</b></span>`).join("")}</span>` : ""}</button>`;
}
function volChart(id, who, W) {
  const ws0 = weekStart(Date.now()), weeks = []; for (let i = 7; i >= 0; i--) weeks.push(weekAdd(ws0, -i));
  const vol = who.map(a => ({ a, name: nameOf(a), color: `var(--${a})`, vals: weeks.map(ws => sorted().filter(w => w.startedAt >= ws && w.startedAt < weekAdd(ws, 1)).reduce((s, w) => s + volume(w, a).v, 0)) })).filter(s => s.vals.some(v => v > 0));
  return vol.length ? `<section><div class="sec-h"><h3>${ic("calendar")}Weekly volume</h3><span class="hint">Lifting only, lb lifted</span></div><div class="chart" id="${id}">${vol.length > 1 ? `<div class="legend">${vol.map(s => `<span><i style="background:${s.color};height:10px;width:10px"></i>${esc(s.name)}</span>`).join("")}</div>` : ""}${barChart(id, weeks, vol, W)}</div></section>` : "";
}
function vProgress() {
  const tab = state.statsTab === "body" ? "body" : "all";
  const top = `<section>${pageTitle("stats", "chart", "Stats")}<div class="segbar" role="group" aria-label="What to show"><button data-act="stats-tab" data-t="all" aria-pressed="${tab === "all"}">${ic("users")}Overview</button><button data-act="stats-tab" data-t="body" aria-pressed="${tab === "body"}">${ic("scale")}Body weight</button></div>`;
  if (tab === "body") return top + `</section>` + vBody();
  const who = me() === "b" ? ["b", "a"] : ["a", "b"]; // this phone's owner first
  if (!who.some(a => personStats(a).n)) return top + `<div class="empty"><b>Stats start after your first workout</b><span>You'll each get your strength over time, what you've been training and your personal bests.</span><a class="btn primary" href="#train">Start training</a></div></section>`;
  return top + `<p class="meta" style="margin:0">Tap a name for the details, then any workout or exercise.</p>${who.map(ovCard).join("")}</section>` + volChart("c2", ["a", "b"], chartW());
}

// Best set of one exercise in each workout, oldest first.
function moveRuns(a, id) {
  const ex = EXM[id], out = [];
  for (const w of sorted()) { let b = null; for (const [, e] of exList(w)) if (e.id === id) for (const s of workSets(e, a)) if (better(ex, s, b)) b = s; if (b) out.push({ w, s: b, y: power(ex, b, powerLb(a, w)) }); }
  return out.reverse();
}
function moveRow(a, id) {
  const ex = EXM[id], r = moveRuns(a, id), n = r.length; if (!n) return "";
  const f = r[0], l = r[n - 1], alike = ex.bw || !(+f.s.w > 0) === !(+l.s.w > 0);
  const right = n < 2 ? `<span class="meta">Once</span>` : `${spark(r.map(x => [x.w.startedAt, x.y / f.y]), 62, 30, `var(--${a})`, .1)}${ex.cardio ? `<span class="chg">${n}×</span>` : alike ? chg(l.y / f.y - 1) : ""}`;
  return `<button class="mv" data-act="prog-of" data-id="${id}"><span><b>${esc(ex.n)}</b><span class="meta num">${esc(lastTxt(ex, l.s))} · ${esc(shortD(l.w.startedAt))}</span></span><span class="mv-r">${right}</span>${ic("chev")}</button>`;
}
/* What each person lifted, workout by workout: a column for everyone who has any, newest first, with it all added up
   on top. Each row is { w, sub, v: { a, b } }, where v is null for someone who wasn't there; one marked other is left
   out of the total. u is what's counted: lb, or reps, seconds or minutes for what has no weight. */
const LIFTED = { lb: "Total weight lifted", reps: "Total reps", sec: "Total time", min: "Total minutes" };
const lifted = (v, u) => v == null ? `<span class="meta">–</span>` : u === "min" ? `<b class="num">${fmtN(v)} min</b>` : u === "sec" ? `<b class="num">${restTxt(v)}</b>` : u === "reps" ? `<b class="num">${plural(v, "rep")}</b>`
  : v ? `<b class="num">${fmtN(v)} lb</b><span class="meta num">${fmtN(v / LB)} kg</span>` : `<span class="meta">Body weight</span>`;
const liftDay = w => { const d = new Date(w.startedAt); return d.toLocaleDateString(undefined, { weekday: "short" }) + (d.getFullYear() !== new Date().getFullYear() ? " " + d.getFullYear() : ""); };
function liftedList(key, rows, u, kind) {
  const who = ["a", "b"].filter(a => rows.some(r => r.v[a] != null)), all = state.liftAll === key, main = rows.filter(r => !r.other);
  const cells = f => who.map(a => `<span class="lf-n"><span class="sr-only">${esc(nameOf(a))}: </span>${lifted(f(a), u)}</span>`).join("");
  const sum = a => main.reduce((s, r) => r.v[a] == null ? s : (s || 0) + r.v[a], null);
  const wide = main.length > 1 && who.some(a => sum(a) >= 1e6); // seven figures need a bit more room
  return `<div class="lifted${wide ? " wide" : ""}" style="--n:${who.length}"><div class="lf-r lf-h" aria-hidden="true"><span></span>${who.map(a => `<span class="lf-n">${av(a, 20)}${esc(nameOf(a))}</span>`).join("")}<span></span></div>
  ${main.length > 1 ? `<div class="lf-r lf-sum"><span><b>All time</b><span class="meta">${main.length} ${kind && main.length < rows.length ? esc(kind) + " " : ""}workouts</span></span>${cells(sum)}<span></span></div>` : ""}
  ${(all ? rows : rows.slice(0, 5)).map(r => `<button class="lf-r" data-act="see-wo" data-id="${esc(r.w.id)}"><span><b>${esc(shortD(r.w.startedAt))}</b><span class="meta">${esc(r.sub)}</span></span>${cells(a => r.v[a])}${ic("chev")}</button>`).join("")}
  ${rows.length > 5 ? `<button class="btn small ghost" data-act="lift-all" data-k="${esc(key)}" aria-expanded="${all}">${all ? "Show fewer" : `Show all ${rows.length} workouts`}</button>` : ""}</div>`;
}
// One kind of workout: every workout with a move of that kind in it, by either of you. The weight is for the whole
// workout, the same as in History; one of another kind (say full body) says so and isn't in the total.
function kindLifted(c) {
  const cardio = c === "cardio", mine = (w, a) => exList(w).some(([, e]) => EXM[e.id].cat === c && workSets(e, a).length);
  const rows = sorted().filter(w => w.finishedAt && ["a", "b"].some(a => mine(w, a))).map(w => ({ w, other: !cardio && w.focus !== c, sub: liftDay(w) + (catTitle(w) === CATS[c].n ? "" : " · " + catTitle(w)),
    v: Object.fromEntries(["a", "b"].map(a => [a, cardio ? cardioMins(w, a) || null : volume(w, a).n ? volume(w, a).v : null])) }));
  return `<div class="g-days"><span class="label">${LIFTED[cardio ? "min" : "lb"]}</span>${liftedList("k-" + c, rows, cardio ? "min" : "lb", CAT_S[c])}<p class="meta">${cardio ? "" : `Weight × reps for the whole workout.${rows.some(r => r.v.a === 0 || r.v.b === 0) ? " Your own body weight isn't counted." : ""} `}Tap a workout to see its sets.</p></div>`;
}
function vPerson() {
  const a = statsWho(), p = personStats(a), W = chartW(), col = `var(--${a})`;
  let h = `<section><div class="row stat-top"><a class="btn ghost small" href="#progress">${ic("backArrow")}Stats</a><div class="seg" role="group" aria-label="Whose stats">${["a", "b"].map(x => `<button data-act="stats-who" data-a="${x}" aria-pressed="${a === x}">${av(x, 22)}<span class="t">${esc(nameOf(x))}</span></button>`).join("")}</div></div>
  <div class="ov-h who">${av(a, 56)}<span><h1>${esc(nameOf(a))}</h1><span class="meta">${p.n ? `${plural(p.n, "workout")} since ${esc(sinceD(p.first))}${p.streak > 1 ? ` · ${p.streak}-week streak` : ""}` : "No finished workouts yet"}</span></span></div></section>`;
  if (!p.n) return h + `<div class="empty"><b>Nothing here yet</b><span>${esc(nameOf(a))}'s strength, workouts and personal bests show up after a finished workout.</span></div>`;
  const f = p.fit;
  h += `<section><h2>${ic("chart")}Strength</h2><div class="chart" id="pt">${strengthHead(a, f, 0)}${f ? lineChart("pt", [{ a, name: nameOf(a), color: col, pts: f.days.map(q => ({ x: noonOf(dayS(q.d)), y: ((1 + f.at(q.d)) * (1 + q.v) - 1) * 100, t: Store.workouts[q.w] ? catTitle(Store.workouts[q.w]) : "" })) }], W, v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(Math.round(v)) + "%", { signed: true, trend: x => f.at(f.from + (x - noonOf(dayS(f.from))) / DAY) * 100, tip: q => q.t, label: "Overall strength over time" }) : ""}</div>
  ${f ? `<p class="meta" style="margin:0">Each dot is a workout; the line is the trend. Every lift is only compared with itself, so a leg day and an arm day count the same.</p>` : ""}</section>`;
  h += `<section><div class="sec-h"><h2>${ic("calendar")}Last 4 weeks</h2>${p.was ? `<span class="hint">vs the 4 weeks before</span>` : ""}</div><div class="tiles card">${recentTiles(p).map(([n, v, d, fmt]) => `<span><b class="num">${v}</b><span>${n}</span>${d == null ? "" : `<span class="d num">${d > 0 ? "+" + fmt(d) : d < 0 ? "−" + fmt(-d) : "Same"}</span>`}</span>`).join("")}</div></section>`;
  h += `<section><div class="sec-h"><h2>${ic("dumbbell")}Workouts</h2><span class="hint">Tap one to open it</span></div><div class="grp">${p.groups.map(g => {
    const open = state.statsOpen === g.c;
    return `<div class="g-item"><button class="g-h" data-act="stats-open" data-c="${g.c}" aria-expanded="${open}">${catIcon(g.c, 40)}<span><b>${esc(CATS[g.c].n)}</b><span class="meta">${plural(g.ws.length, "workout")} · last ${esc(agoText(g.ws[0].startedAt))}</span></span>${g.fit ? chg(g.fit.at(g.fit.to)) : "<span></span>"}<span class="chev">${ic("chev")}</span></button>${open ? `<div class="g-b">${g.moves.map(id => moveRow(a, id)).join("")}${kindLifted(g.c)}</div>` : ""}</div>`;
  }).join("")}</div></section>`;
  const mus = MUSCLES.filter(m => p.sets[m]).sort((x, y) => p.sets[y] - p.sets[x]), none = MUSCLES.filter(m => !p.sets[m] && EX.some(e => muscleOf(e) === m && !skips(a, e.cat))), top = mus.length ? p.sets[mus[0]] : 1;
  h += `<section><div class="sec-h"><h2>${ic("list")}Sets by muscle</h2><span class="hint">Last 4 weeks</span></div><div class="mus card">${mus.map(m => `<span>${esc(m)}</span><span class="bar"><i style="width:${(p.sets[m] / top * 100).toFixed(1)}%;background:${col}"></i></span><b class="num">${p.sets[m]}</b>`).join("")}${none.length ? `<span class="meta none">${mus.length ? "None lately: " + esc(none.join(", ")) + "." : "No lifting in the last 4 weeks."}</span>` : ""}</div></section>`;
  if (p.bests.length) h += `<section><div class="sec-h"><h2>${ic("trophy")}Personal bests</h2><span class="hint">Newest first</span></div><div class="grp">${p.bests.slice(0, 5).map(x => { const ex = EXM[x.id]; return `<button class="mv solo" data-act="prog-of" data-id="${x.id}"><span><b>${esc(ex.n)}</b><span class="meta num">${esc(shortD(x.w.startedAt))} · before that ${esc(lastTxt(ex, x.was))}</span></span><span class="mv-r"><b class="num best">${esc(lastTxt(ex, x.s))}</b></span>${ic("chev")}</button>`; }).join("")}</div></section>`;
  if (a === CYC && Store.cycle.on && !cycHid()) h += `<section><a class="g-h cy-link" href="#cycle">${px("o", 40)}<span><b>Strength by cycle phase</b><span class="meta">How lifting changes through the month</span></span><span></span><span class="chev">${ic("chev")}</span></a></section>`;
  return h + volChart("c2", [a], W);
}

/* One exercise, both people: the chart, a table of every workout, and the records. */
function vMove() {
  const counts = {}; for (const w of sorted()) for (const [, e] of exList(w)) if (["a", "b"].some(a => workSets(e, a).length)) counts[e.id] = (counts[e.id] || 0) + 1;
  const ids = Object.keys(counts).sort((x, y) => counts[y] - counts[x]); if (!ids.length) return vProgress();
  if (!state.progEx || !counts[state.progEx]) state.progEx = ids[0];
  const ex = EXM[state.progEx], W = chartW();
  const series = ["a", "b"].map(a => { const pts = []; for (const w of sorted().slice().reverse()) { let best = 0, bs = null; for (const [, e] of exList(w)) if (e.id === ex.id) for (const s of workSets(e, a)) { const m = metric(ex, s); if (m > best) { best = m; bs = s; } } if (best) pts.push({ x: w.startedAt, y: best, s: bs }); } return { a, name: nameOf(a), color: `var(--${a})`, pts }; }).filter(s => s.pts.length);
  const usesReps = !ex.time && !ex.cardio && series.every(s => s.pts.every(p => !(+p.s.w)));
  // Charts are in lb, or in kg when most of this exercise's sets were typed in kg.
  let nKg = 0, nAll = 0; for (const w of sorted()) for (const [, e] of exList(w)) if (e.id === ex.id) for (const a of ["a", "b"]) for (const s of workSets(e, a)) { nAll++; if (setU(ex, s) === "kg") nKg++; }
  const u = nKg * 2 > nAll ? "kg" : "lb", kg = u === "kg" && !ex.time && !usesReps;
  if (kg) series.forEach(s => s.pts.forEach(p => { p.y = p.y / LB; }));
  const label = ex.cardio ? "Longest session (minutes)" : ex.time ? "Longest hold (seconds)" : usesReps ? "Best reps in a set" : `Estimated 1-rep max (${u})`;
  let h = `<section><div class="row stat-top"><a class="btn ghost small" href="#person">${ic("backArrow")}${esc(nameOf(statsWho()))}'s stats</a></div>
  <div class="ov-h who">${catIcon(ex.cat, 48)}<span><h1>${esc(ex.n)}</h1><span class="ex-tags">${exTags(ex)}</span></span></div>
  <div class="mv-pick"><select class="select" id="progSel" aria-label="Exercise">${CAT_ORDER.map(c => { const l = ids.filter(id => EXM[id].cat === c); return l.length ? `<optgroup label="${esc(CATS[c].n)}">${l.map(id => `<option value="${id}"${id === ex.id ? " selected" : ""}>${esc(EXM[id].n)} (${counts[id]})</option>`).join("")}</optgroup>` : ""; }).join("")}</select><button class="btn" data-act="howto" data-id="${ex.id}">${ic("info")}How to</button></div></section>`;
  h += `<section><div class="sec-h"><h3>${esc(label)}</h3><button class="btn small ghost" data-act="tbl">${state.showTable ? "Hide table" : "Show table"}</button></div>
  <div class="chart" id="c1"><div class="legend">${series.map(s => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join("")}</div>${lineChart("c1", series, W, v => fmtN(v), { tip: p => fmtSet(ex, p.s) })}</div>`;
  if (state.showTable) h += `<div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Who</th><th>Best set</th><th>${ex.cardio ? "Min" : usesReps ? "Reps" : ex.time ? "Sec" : "Est. 1RM" + (kg ? " kg" : "")}</th></tr></thead><tbody>${series.flatMap(s => s.pts.map(p => ({ ...p, who: s.name }))).sort((x, y) => y.x - x.x).map(p => `<tr><td>${new Date(p.x).toLocaleDateString()}</td><td>${esc(p.who)}</td><td>${esc(fmtSet(ex, p.s))}</td><td>${fmtN(p.y)}</td></tr>`).join("")}</tbody></table></div>`;
  h += `<p class="meta" style="margin:0">${ex.cardio ? "Longest session from each workout." : ex.time || usesReps ? "Best set from each workout." : "Estimated from your best set each workout: weight × (1 + reps ÷ 30). Warm-ups are left out."}</p></section>`;
  const setsOf = (w, a) => exList(w).filter(([, e]) => e.id === ex.id).flatMap(([, e]) => workSets(e, a)), done = sorted().filter(w => w.finishedAt && ["a", "b"].some(a => setsOf(w, a).length));
  const lu = ex.cardio ? "min" : ex.time ? "sec" : done.some(w => ["a", "b"].some(a => setsOf(w, a).some(s => +s.w > 0))) ? "lb" : "reps";
  const rows = done.map(w => ({ w, sub: liftDay(w), v: Object.fromEntries(["a", "b"].map(a => { const l = setsOf(w, a); return [a, l.length ? l.reduce((n, s) => n + (+s.r || 0) * (lu === "lb" ? +s.w || 0 : 1), 0) : null]; })) }));
  if (rows.length) h += `<section><h3>${ic("dumbbell")}${LIFTED[lu]}</h3><div class="card">${liftedList("m-" + ex.id, rows, lu)}</div><p class="meta" style="margin:0">${lu === "lb" ? `Weight × reps, added up.${ex.bw ? " Your own body weight isn't counted, only what you add." : ""} ` : ""}Tap a workout to see its sets.</p></section>`;
  return h + `<section><h3>${ic("trophy")}Personal records</h3><div class="prs">` + ["a", "b"].map(a => {
    const r = idx()[a][ex.id]; if (!r) return `<div class="wk"><div class="who">${av(a)}<span class="t">${esc(nameOf(a))}</span></div><span class="meta">No sets yet.</span></div>`;
    let heavy = 0; for (const w of sorted()) for (const [, e] of exList(w)) if (e.id === ex.id) for (const s of workSets(e, a)) heavy = Math.max(heavy, +s.w || 0);
    return `<div class="wk"><div class="who">${av(a)}<span class="t">${esc(nameOf(a))}</span></div><dl><div><dt>${ex.cardio ? "Top level" : "Heaviest" + (u === "kg" ? " kg" : "")}</dt><dd class="num">${ex.cardio ? fmtW(heavy || null) : fmtU(heavy || null, u)}</dd></div><div><dt>${ex.cardio ? "Minutes" : ex.time ? "Longest" : usesReps ? "Reps" : "1RM"}</dt><dd class="num">${fmtN(kg ? r.best / LB : r.best)}</dd></div><div><dt>Done</dt><dd class="num">${r.count}×</dd></div></dl><span class="meta">Best: ${esc(fmtSet(ex, r.bestSet))}</span></div>`;
  }).join("") + `</div></section>`;
}
/* --- Body weight --- One weigh-in per person per day, kept in lb; each person picks lb or kg. */
const bwU = a => S().bwUnit && S().bwUnit[a] === "kg" ? "kg" : "lb";
const dayLabel = day => day === dstr(Date.now()) ? "Today" : new Date(day + "T12:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
function vBody() {
  return `<section><p class="meta" style="margin:0">One weigh-in a day each; logging again the same day replaces it. Weigh at the same time of day (say first thing in the morning) so the trend means something.</p>${["a", "b"].map(bodyCard).join("")}</section>`;
}
function bodyCard(a) {
  const u = bwU(a), list = Object.entries(Store.body[a] || {}).map(([day, e]) => ({ day, w: e.w })).sort((x, y) => x.day < y.day ? 1 : -1);
  const last = list[0], prev = list[1], first = list[list.length - 1];
  const pd = state.pad && state.pad.kind === "bw" && state.pad.a === a ? state.pad : null;
  const inU = lb => u === "kg" ? lb / LB : lb, show = lb => fmtW(r1(inU(lb)));
  const other = lb => u === "kg" ? fmtW(r1(lb)) + " lb" : fmtW(r1(lb / LB)) + " kg";
  const diff = (x, y) => { const d = r1(inU(x) - inU(y)); return (d > 0 ? "+" : d < 0 ? "−" : "±") + fmtW(Math.abs(d)) + " " + u; };
  let h = `<div class="bw-card"><div class="bw-h">${av(a, 30)}<b>${esc(nameOf(a))}</b></div>`;
  if (last) h += `<div class="bw-now"><b class="num">${show(last.w)}</b><span>${u}</span><span class="meta num">${other(last.w)} · ${esc(dayLabel(last.day))}</span></div>${prev ? `<div class="meta num">${diff(last.w, prev.w)} since ${esc(dayLabel(prev.day))}${list.length > 2 ? ` · ${diff(last.w, first.w)} since ${esc(dayLabel(first.day))}` : ""}</div>` : ""}`;
  else h += `<p class="meta" style="margin:0">No weigh-ins yet.</p>`;
  h += pd ? padHtml(pd) : `<button class="btn block" data-act="bw-log" data-a="${a}">${ic("scale")}${last && last.day === dstr(Date.now()) ? "Change today's weight" : "Log weight"}</button>`;
  if (list.length > 1) h += `<div class="chart" id="bw-${a}">${lineChart("bw-" + a, [{ a, name: nameOf(a), color: `var(--${a})`, pts: list.slice().reverse().map(x => ({ x: new Date(x.day + "T12:00").getTime(), y: inU(x.w), w: x.w })) }], chartW(), v => fmtW(r1(v)), { tip: p => other(p.w) })}</div>`;
  if (list.length) {
    const open = !!state.bwOpen[a];
    h += `<button class="btn small ghost" data-act="bw-list" data-a="${a}" aria-expanded="${open}">${ic("list")}${open ? "Hide" : "Show"} all ${list.length} weigh-in${list.length === 1 ? "" : "s"}</button>`;
    if (open) h += `<div class="bw-list">${list.map(x => `<div class="bw-row"><span>${esc(dayLabel(x.day))}</span><b class="num">${show(x.w)} ${u}</b>${state.bwDel === a + "|" + x.day ? `<button class="btn small danger" data-act="bw-del-yes" data-a="${a}" data-d="${x.day}">Delete</button><button class="btn small ghost" data-act="bw-del-no">Keep</button>` : `<button class="icon-btn" data-act="bw-del" data-a="${a}" data-d="${x.day}" aria-label="Delete ${esc(dayLabel(x.day))}">${ic("trash")}</button>`}</div>`).join("")}</div>`;
  }
  return h + `</div>`;
}
/* --- Cycle ---
   One person's cycle (CYC), drawn in pixels: where today falls, what's likely next, how each day felt, and whether
   strength changes with the phase. The dates are worked out in cycle.js, the strength in strength.js and
   the pictures come from pixels.js. That person's phone has everything and decides what the other one shows. */
const CYC = "b";
const cycMine = () => me() === CYC;
const cycHid = () => !cycMine() && Store.cycle.share === "none";
const cycNotes = () => cycMine() || Store.cycle.share === "all"; // moods, symptoms and notes show on this phone
const cycReady = () => Store.mode === "local" ? !Store.failed || Store.cycle.on : Store.cycIn;
const phName = g => Store.cycle.ov ? { p: "Period", f: "Follicular", o: "Ovulation", l: "Luteal" }[g] : { p: "Period", f: "First half", l: "Second half" }[g];
// A day's part of the cycle, in words.
const cyPart = x => x.ov ? "Ovulation day" : x.fert ? "Fertile window" : phName(x.ph);
let _cy = null, _cyv = "";
// The dates (see readCycles), worked out again only when something changes or a new day starts.
function cyc() { const k = Store.ver + "|" + todayStr(); if (_cyv !== k) { _cyv = k; _cy = readCycles(Store.cycle, todayStr()); } return _cy; }
function cycFit() { const R = cyc(); if (R.fit === undefined) R.fit = fitStrength(strengthRows(CYC, d => { const x = R.at(d); return x && !x.est ? x.ph : null; })); return R.fit; }
const cycDay = () => state.cycDay || todayStr();
const longD = day => new Date(noonOf(day)).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
const signed = v => Math.abs(v) < FLAT ? "±0%" : (v > 0 ? "+" : "−") + Math.max(1, Math.round(Math.abs(v) * 100)) + "%";

// What the middle of the ring says about a day: [small line, big line, line underneath].
function cycSay(R, day) {
  const x = R.at(day), c = Store.cycle, foot = x ? `Cycle day ${x.n}${x.ph && !x.ov ? " · " + cyPart(x) : ""}` : "", best = x && x.set ? "Ovulation" : "Ovulation likely";
  if (!x) return ["Nothing logged", day < R.today ? "Yet" : "Too far", ""];
  if (x.ph === "p") return [x.est ? "Period likely" : "Period", "Day " + x.per, foot];
  // Countdowns are only for today; "in 5 days" would be misread on any other day.
  if (day !== R.today) return x.ov ? [best, shortD(noonOf(day)), foot] : ["Cycle day", String(x.n), x.ph ? cyPart(x) : ""];
  if (R.stale) return ["Last period logged", shortD(noonOf(dayS(R.last.a))), "Add the ones since then"];
  // The other phone isn't told how late a period is.
  if (x.late) return cycMine() ? ["Period late", plural(x.late, "day"), `Cycle day ${x.n}`] : ["Period due", "Any day", ""];
  if (!x.toNext) return ["Period due", "Today", foot];
  if (x.ov) return [best, "Today", foot];
  return c.ov && x.toOv > 0 ? ["Ovulation in", plural(x.toOv, "day"), foot] : ["Period in", plural(x.toNext, "day"), foot];
}
// The ring: a pixel block for every day of the cycle, day 1 at the top, going clockwise. Days still to come are lighter.
const UN = 4; // one "pixel" of the ring, in viewBox units
function pxBlock(cx, cy, k, fill, extra = "") { const x = Math.round((cx - k * UN / 2) / UN) * UN, y = Math.round((cy - k * UN / 2) / UN) * UN, m = (k - 2) * UN; return `<path d="M${x + UN} ${y}h${m}v${UN}h${UN}v${m}h-${UN}v${UN}h-${m}v-${UN}h-${UN}v-${m}h${UN}z" fill="${fill}"${extra}/>`; }
function cycRing(R, day) {
  const x = R.at(day); if (!x) return "";
  const d = dayN(day), T = dayN(R.today), own = !x.cur && !x.est && R.cycles.find(q => q.a === x.a);
  const N = Math.min(62, own ? own.len : x.cur ? Math.max(R.now, Math.min(T - x.a + 1, R.now + 12)) : R.len), k = N > 44 ? 3 : N > 34 ? 4 : 5, C = 160, rad = 134;
  let s = "", top = "";
  for (let i = 0; i < N; i++) {
    const q = R.at(x.a + i), at = x.a + i, on = at === d || (i === N - 1 && d > at), ang = i / N * 2 * Math.PI - Math.PI / 2, cx = C + rad * Math.cos(ang), cy = C + rad * Math.sin(ang);
    const fill = q && q.ph ? `var(--c${q.ph})` : "var(--cx)", dim = at > T || x.est || R.stale ? ' opacity=".34"' : "";
    if (on) { top = pxBlock(cx, cy, k + 4, "var(--pxl)") + pxBlock(cx, cy, k + 2, fill) + (q && q.ov ? pxBlock(cx, cy, 3, "#ffe9a8") : ""); continue; }
    s += pxBlock(cx, cy, q && q.ov ? Math.max(k, 5) : k, fill, dim);
    if (q && q.ov) s += pxBlock(cx, cy, 3, "#ffe9a8"); // the flower's heart marks ovulation
    else if (!dim && k > 3) s += `<path d="M${Math.round((cx - k * UN / 2) / UN) * UN + UN} ${Math.round((cy - k * UN / 2) / UN) * UN + UN}h${UN}v${UN}h-${UN}z" fill="#fff" opacity=".55"/>`;
  }
  return `<svg class="cy-ring" viewBox="0 0 320 320" shape-rendering="crispEdges" aria-hidden="true">${s + top}</svg>`;
}
// Which days had a workout, for the little dumbbells.
let _cl = null, _clv = -1;
function cycLifts() { if (_clv !== Store.ver) { _clv = Store.ver; _cl = {}; for (const w of sorted()) if (w.finishedAt && volume(w, CYC).n) (_cl[dstr(w.startedAt)] = _cl[dstr(w.startedAt)] || []).push(w); } return _cl; }
// How one day looks, on the week row and in the calendar, and the same in words.
function cycCell(R, k) {
  const x = R.at(k), cls = [], say = [];
  if (x) {
    if (x.ph === "p") { cls.push(x.est ? "pp" : "p"); say.push(x.est ? "period likely" : "period day " + x.per); }
    else if (x.soon) { cls.push("pp"); say.push("period due"); }
    else if (x.ov) { cls.push("ov"); say.push(x.set ? "ovulation day" : "ovulation likely"); }
    else if (x.fert) { cls.push("fe"); say.push("fertile window"); }
  }
  if (k === R.today) { cls.push("today"); say.push("today"); }
  if (cycLifts()[k]) say.push("worked out");
  return { cls: cls.join(" "), say: longD(k) + (say.length ? ": " + say.join(", ") : ""), x };
}
function cycMonth(ym, R, draft) {
  const y = Math.floor(ym / 12), mo = ym % 12, n = new Date(y, mo + 1, 0).getDate(), lifts = cycLifts(), notes = cycNotes();
  let h = `<div class="cy-cal">${["S", "M", "T", "W", "T", "F", "S"].map(d => `<span class="cal-wd">${d}</span>`).join("")}${"<span></span>".repeat(new Date(y, mo, 1).getDay())}`;
  for (let d = 1; d <= n; d++) {
    const k = y + "-" + String(mo + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
    if (draft) { const on = !!draft[k], no = !on && k > R.today && !tapDay(draft, k, R.per, R.today); h += `<button class="cy-d ed${on ? " p" : ""}${k === R.today ? " today" : ""}" data-act="cy-tap" data-d="${k}" aria-pressed="${on}" aria-label="${esc(longD(k))}${on ? ": period" : ""}"${no ? " disabled" : ""}><span class="n">${d}</span></button>`; continue; }
    const { cls, say, x } = cycCell(R, k);
    h += `<button class="cy-d ${cls}" data-act="cy-day" data-d="${k}" aria-pressed="${k === cycDay()}" aria-label="${esc(say)}"><span class="n">${d}</span>${x && x.ov ? px("o", 15, "fl") : ""}<span class="mk">${lifts[k] ? px("bell", 13) : ""}${notes && Store.cyclelog[k] ? `<i></i>` : ""}</span></button>`;
  }
  return h + `</div>`;
}
const ymOf = day => +day.slice(0, 4) * 12 + +day.slice(5, 7) - 1;
const ymName = ym => new Date(Math.floor(ym / 12), ym % 12, 1).toLocaleDateString(undefined, { month: "long", year: "numeric" });
const cycHead = (extra = "") => `<div class="page-h"><h1 class="pt cy-t"><span class="pt-ic cycle">${px("heart", 26)}</span>${cycMine() ? "Cycle" : esc(nameOf(CYC)) + "'s cycle"}</h1>${extra}</div>`;
const cyLens = (id, lo, hi, v) => `<select id="${id}">${Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map(n => `<option value="${n}"${n === v ? " selected" : ""}>${n} days</option>`).join("")}</select>`;
const cyShareF = c => { const other = esc(nameOf("a")), opt = (k, n, d) => `<button class="cy-share" data-act="cy-share" data-k="${k}" aria-pressed="${c.share === k}"><span class="rd"></span><span><b>${n}</b><span class="meta">${d}</span></span></button>`;
  return `<div class="field"><span class="lb">What ${other}'s phone shows</span><div class="cy-shares">${opt("dates", "Cycle and strength", "The dates and phases. No moods, symptoms or notes.")}${opt("all", "Everything", "Moods, symptoms and notes too.")}${opt("none", "Nothing", "The Cycle page goes away on that phone.")}</div></div>`; };
const cyLenF = c => `<div class="grid2"><div class="field"><label for="cy-len">Usual cycle</label>${cyLens("cy-len", 18, 45, c.len)}</div><div class="field"><label for="cy-per">Usual period</label>${cyLens("cy-per", 2, 10, c.per)}</div></div>`;
const cyOvF = c => `<label class="cy-check"><input type="checkbox" id="cy-ov"${c.ov ? " checked" : ""}><span><b>Show ovulation and fertile days</b><span class="meta">Turn this off on hormonal birth control. These can't be estimated then.</span></span></label>`;

function vCycle() {
  if (cycHid()) return `<section>${cycHead()}<div class="notice">${esc(nameOf(CYC))} is keeping this private.</div></section>`;
  if (!cycReady()) return `<section>${cycHead()}<div class="notice">${Store.mode === "local" || Store.err ? "This opens once the shared log has loaded." : "Loading…"}</div></section>`;
  const c = Store.cycle, mine = cycMine(), who = mine ? "your" : esc(nameOf(CYC)) + "'s";
  const n = { ...c, last: "", ...state.cycNew }; // the setup form, kept through redraws
  if (!c.on) return `<section class="cy">${cycHead()}
    <div class="pxb cy-hello"><div class="cy-crew">${PH.map(g => px(g, 58)).join("")}</div><h2 class="pxf">Track ${who} cycle</h2><p>See where you are in the month, what's likely next, and whether strength changes along the way.</p></div>
    <div class="field"><label for="cy-last">First day of the last period</label><input type="date" id="cy-last" max="${todayStr()}" value="${esc(n.last)}"></div>${cyLenF(n)}${cyOvF(n)}${mine ? cyShareF(n) : ""}
    <button class="pxbtn" data-act="cy-start">${px("heart", 20, "w")}Start tracking</button>
    <p class="meta" style="margin:0">${mine ? "You can change any of this later." : `Best set up together. ${esc(nameOf(CYC))}'s phone decides what this one shows, and can hide it.`} It's saved in the log you two share, along with your workouts, so anyone with your invite link could open it.</p></section>`;
  const R = cyc(), T = R.today;
  if (state.cycEdit) return cycEditing(R);
  const gear2 = `<button class="icon-btn" data-act="cy-set" aria-label="Cycle settings">${ic("gear")}</button>`;
  if (!R.last) return `<section class="cy">${cycHead(gear2)}<div class="pxb cy-hello">${px("p", 72)}<h2 class="pxf">No periods logged</h2><p>Add the last one, and any before it you remember.</p><button class="pxbtn" data-act="cy-edit">${ic("calendar")}Add period dates</button></div></section>`;
  const day = cycDay(), x = R.at(day), [a1, a2, a3] = cycSay(R, day), g = x ? x.ph || "l" : "l", sel = dayN(day);
  let h = `<section class="cy">${cycHead(gear2)}<div class="cy-week" role="group" aria-label="Days">${[-3, -2, -1, 0, 1, 2, 3].map(i => { const k = dayS(sel + i), { cls, say } = cycCell(R, k); return `<button class="cy-w ${cls}" data-act="cy-day" data-d="${k}" aria-pressed="${!i}" aria-label="${esc(say)}"><span class="wd">${k === T ? "Today" : new Date(noonOf(k)).toLocaleDateString(undefined, { weekday: "short" })}</span><span class="cy-d ${cls}"><span class="n">${+k.slice(8)}</span></span></button>`; }).join("")}</div>
  <div class="cy-ringbox">${x ? cycRing(R, day) : ""}<div class="cy-mid" role="status"><span class="cy-bob">${px(g, 72)}</span><span class="cy-a">${esc(a1)}</span><b class="cy-b pxf">${esc(a2)}</b><span class="cy-c">${esc(a3).replace(" · ", "<i> · </i>")}</span></div></div>
  ${day === T ? "" : `<div class="cy-back"><span>${esc(longD(day))}</span><button class="btn small" data-act="cy-today">${ic("calendar")}Back to today</button></div>`}
  ${mine ? cycBtns(R, day) : ""}${mine && R.late > 7 && day === T ? `<p class="cy-note">${R.stale ? "If there really hasn't been a period for 3 months, see a doctor." : "Already had it? Tap Edit period dates below and add it. If not, over a week late is worth a closer look. If pregnancy is possible, a test will tell you. If periods stop for 3 months, see a doctor."}</p>` : ""}</section>`;
  // The day's log (or, when shared, a look at it).
  if (day <= T && (mine || (cycNotes() && Store.cyclelog[day]))) h += `<section class="cy">${cycLogCard(day)}</section>`;
  const tips = (mine ? TIPS : PARTNER)[R.late && day === T ? "late" : g], tip = c.ov || tips.length < 3 ? tips : tips.slice(0, 2);
  if (!R.stale && (x && x.ph || R.late)) h += `<section class="cy"><div class="pxb cy-tip">${px(g, 40)}<p>${esc(tip[sel % tip.length].replace(/\{name\}/g, nameOf(CYC)))}</p></div></section>`;
  h += cycStrength(R);
  const ym = state.cycMonth || ymOf(day), end = ymOf(dayS(R.next.length ? R.next[R.next.length - 1].b : dayN(T)));
  h += `<section class="cy" id="cy-cal"><div class="sec-h"><h2 class="pxf">Calendar</h2><button class="btn small" data-act="cy-edit">${ic("edit")}Edit period dates</button></div>
  <div class="pxb"><div class="cal-nav"><button class="icon-btn" data-act="cy-mv" data-d="-1" aria-label="Previous month">${ic("backArrow")}</button><b class="pxf">${esc(ymName(ym))}</b><button class="icon-btn" data-act="cy-mv" data-d="1" aria-label="Next month"${ym >= end ? " disabled" : ""}>${ic("chev")}</button></div>${cycMonth(ym, R)}
  <div class="cy-key"><span><i class="cy-d p"></i>Period</span><span><i class="cy-d pp"></i>Likely</span>${c.ov ? `<span><i class="cy-d fe"></i>Fertile</span><span>${px("o", 17)}Ovulation</span>` : ""}<span>${px("bell", 15)}Workout</span>${cycNotes() ? `<span><i class="lg"></i>Logged</span>` : ""}</div></div>${cycLine(R, day)}
  ${R.lens.length < 3 && !lsGet("spotme.cyTip", false) ? `<div class="pxb cy-tip">${px("f", 40)}<div><p><b>Coming from Flo?</b> Add ${who} past periods here: tap Edit period dates, then the first day of each one. With 3 or more, the dates ahead get a lot better, and workouts from those months count in Strength by phase.${c.ov ? " If Flo has ovulation on a different day, tap that day in the calendar and set it." : ""}</p><button class="btn small ghost" data-act="cy-tipx">Got it</button></div></div>` : ""}</section>`;
  if (mine || cycNotes()) h += cycPast(R) + cycPatterns(R);
  return h + `<p class="meta cy-foot">Dates ahead are estimates from past cycles, and a few days off is normal. Don't use them as birth control.</p>`;
}
// What you can do with the chosen day: start a period, end it, or keep it going.
function cycBtns(R, day) {
  const d = dayN(day), x = R.at(day), L = R.last, today = day === R.today; if (day > R.today) return "";
  const when = today ? "today" : longD(day).replace(/^\w+, /, ""), b = (act, t, main, i) => `<button class="pxbtn${main ? "" : " alt"}" data-act="cy-do" data-k="${act}" data-d="${day}">${i}${t}</button>`;
  if (x && x.ph === "p") {
    if (!x.cur) return "";
    return `<div class="cy-btns">${d < L.b ? b("end", `Last day ${when}`, x.per >= R.per - 1, px("heart", 18, x.per >= R.per - 1 ? "w" : "")) : b("more", "Not over yet", false, px("p", 20))}</div>`;
  }
  if (d > L.b && d - L.b <= 2) return `<div class="cy-btns">${b("on", "Still on my period", false, px("p", 20))}</div>`;
  if (R.cycles.some(q => Math.abs(q.a - d) < 10)) return "";
  // After a long gap, filling in the missing periods comes first.
  return `<div class="cy-btns">${R.stale && today ? `<button class="pxbtn" data-act="cy-edit">${ic("calendar")}Add period dates</button>` : ""}${b("start", `Period started ${when}`, today && d >= R.due - 3 && !R.stale, px("p", 22))}</div>`;
}
function cycLogCard(day) {
  const v = Store.cyclelog[day], mine = cycMine(), T = todayStr(), name = day === T ? "today" : longD(day);
  if (!v) return `<button class="pxb cy-log" data-act="cy-log" data-d="${day}"><span class="cy-faces">${["happy", "calm", "energetic", "sad", "irritated"].map(m => px(m, 34)).join("")}</span><b class="pxf">${day === T ? "How's today?" : "How was " + esc(name) + "?"}</b><span class="meta">Log mood, energy and symptoms</span></button>`;
  const bits = [...(v.f ? [["flow" + v.f, FLOWS[v.f - 1] + " flow"]] : []), ...(v.e ? [["energy" + v.e, ENERGY[v.e - 1] + " energy"]] : []), ...v.m.filter(k => MOODS[k]).map(k => [k, MOODS[k]]), ...v.s.filter(k => SYMPTOMS[k]).map(k => [k, SYMPTOMS[k]])];
  const inner = `<span class="cy-logh"><b class="pxf">${day === T ? "Today" : esc(name)}</b>${mine ? `<span class="meta">${mi("edit")} Edit</span>` : ""}</span><span class="cy-bits">${bits.map(([p, n]) => `<span>${px(p, 36)}<span>${esc(n)}</span></span>`).join("")}</span>${v.n ? `<span class="cy-nt">${esc(v.n)}</span>` : ""}`;
  return mine ? `<button class="pxb cy-log has" data-act="cy-log" data-d="${day}">${inner}</button>` : `<div class="pxb cy-log has">${inner}</div>`;
}
// The line under the calendar: the chosen day in words, with its workouts and how strong they were.
function cycLine(R, day) {
  const x = R.at(day), ws = cycLifts()[day] || [], f = ws.length ? cycFit() : null;
  const say = !x ? "" : x.ph === "p" ? `${x.est ? "Period likely, day" : "Period day"} ${x.per}` : `Cycle day ${x.n}${x.ph ? " · " + cyPart(x) : ""}`;
  // Any day between two periods can be set as the ovulation day.
  const can = Store.cycle.ov && x && !x.est && x.ph !== "p" && !R.stale && (x.cur || x.toNext > 4), byHand = can && x.ov && x.set;
  return `<div class="cy-line"><div class="cy-lh"><span><b>${day === R.today ? "Today" : esc(longD(day))}</b><span class="meta">${esc(say)}</span></span>${can ? `<button class="btn small" data-act="cy-ovset" data-d="${day}" data-k="${byHand ? 0 : 1}">${byHand ? "Use the estimate" : "Set as ovulation day"}</button>` : ""}</div>${ws.map(w => { const q = f && f.days.find(z => z.w === w.id); return `<button class="cy-wo" data-act="see-wo" data-id="${esc(w.id)}">${catIcon(w.focus, 26)}<span>${esc(catTitle(w))}</span>${q ? `<b class="num">${signed(q.v)}</b>` : ""}${ic("chev")}</button>`; }).join("")}</div>`;
}
/* Strength through the cycle. A phase is only called the strongest when the workouts really back it up.
   In simulated logs with no real difference, a score (apart) of 2.4 or more turned up 3% of the time or
   less. A strong effect (5% either way) was found about 2 times in 3 after 12 weeks and nearly always after
   26, so "steady" also needs that many workouts, and phases that really are close. */
const CLEAR = 2.4, STEADY = 50;
function cycStrength(R) {
  const c = Store.cycle, f = cycFit(), name = cycMine() ? "you" : nameOf(CYC), phs = PH.filter(g => c.ov || g !== "o"), days = f ? f.days.filter(q => q.g) : [], P = f ? f.phase : {};
  const n = g => P[g] ? P[g].n : 0, ready = days.length >= 6 && phs.filter(g => n(g) >= 2).length >= 2, clear = ready && f.apart >= CLEAR && n(f.best) >= 2 && n(f.low) >= 2;
  const vs = phs.filter(g => n(g) >= 2).map(g => P[g].v), enough = days.length >= STEADY && phs.every(g => n(g) >= 5) && Math.max(...vs) - Math.min(...vs) < .03;
  const at = g => ({ p: "on period days", f: c.ov ? "in the follicular phase" : "in the first half", o: "around ovulation", l: c.ov ? "in the luteal phase" : "in the second half" })[g];
  const head = !ready ? "Too early to tell" : clear ? `Strongest ${at(f.best)}` : enough ? "Steady all month" : "No clear pattern yet";
  const text = !ready ? `This fills in as ${name === "you" ? "you lift" : esc(name) + " lifts"} in each part of the cycle. A workout counts once its moves have been done more than once. Expect a few months of workouts before there's a clear answer.`
    : clear ? `About ${signed(P[f.best].v).slice(1)} above usual then, and lowest ${at(f.low)} (${signed(P[f.low].v)}).`
    : enough ? "Strength holds about the same in every phase. Studies mostly find small differences or none, too." : "The differences so far could still be chance. More workouts will tell.";
  let h = `<section class="cy"><div class="sec-h"><h2 class="pxf">Strength by phase</h2></div><div class="pxb cy-str"><div><b class="cy-head pxf">${esc(head)}</b><p class="meta">${text}</p></div>
  <div class="cy-phs${phs.length < 4 ? " three" : ""}">${phs.map(g => `<div class="${g}${clear && g === f.best ? " best" : ""}">${clear && g === f.best ? px("crown", 26, "cr") : ""}${px(g, 48)}<b class="v pxf">${n(g) >= 2 ? signed(P[g].v) : "–"}</b><span class="nm"><i></i>${phName(g)}</span><span class="meta num">${plural(n(g), "workout")}</span></div>`).join("")}</div>`;
  if (days.length >= 4) h += `<div class="chart" id="cy1">${phaseChart("cy1", R, days, chartW() - 6)}</div><p class="meta">Each square is one workout, by cycle day. It's measured against ${name === "you" ? "your" : esc(name) + "'s"} own trend, so getting stronger over the months doesn't tilt it.</p>`;
  return h + `</div></section>`;
}
function phaseChart(id, R, days, W) {
  const H = 190, m = { l: 40, r: 8, t: 8, b: 26 }, c = Store.cycle, len = Math.max(R.len, ...days.map(q => R.at(q.d).n));
  const ys = days.map(q => q.v * 100), hi = Math.max(3, ...ys.map(Math.abs)) * 1.12, ticks = niceTicks(-hi, hi, 4), y0 = ticks[0], y1 = ticks[ticks.length - 1];
  const sx = n => m.l + (n - .5) / len * (W - m.l - m.r), sy = y => m.t + (1 - (y - y0) / (y1 - y0)) * (H - m.t - m.b), edge = n => m.l + n / len * (W - m.l - m.r);
  let s = `<svg class="cv" viewBox="0 0 ${W} ${H}" role="img" aria-label="Strength of each workout by cycle day">`;
  for (const [g, a, b] of phaseSpans(R.len, R.per, c.ov, R.win)) s += `<rect x="${edge(a - 1).toFixed(1)}" y="${m.t}" width="${(edge(b) - edge(a - 1)).toFixed(1)}" height="${H - m.t - m.b}" fill="var(--c${g})" opacity=".13"/>`;
  for (const t of ticks) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${sy(t)}" y2="${sy(t)}" stroke="${t ? "var(--line)" : "var(--muted)"}"/><text x="${m.l - 6}" y="${sy(t) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${t > 0 ? "+" : t < 0 ? "−" : ""}${Math.abs(t)}%</text>`;
  for (let n = 1; n <= len - 3; n += 7) s += `<text x="${sx(n)}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--muted)">Day ${n}</text>`;
  s += `<line class="xh" x1="0" x2="0" y1="${m.t}" y2="${H - m.b}" stroke="var(--muted)" stroke-dasharray="3 3" visibility="hidden"/>`;
  const pts = days.map(q => ({ x: R.at(q.d).n, y: q.v * 100, q })); for (const p of pts) s += `<rect x="${(sx(p.x) - 5).toFixed(1)}" y="${(sy(p.y) - 5).toFixed(1)}" width="10" height="10" fill="var(--c${p.q.g})" stroke="var(--surface)" stroke-width="2"/>`;
  s += `<rect x="${m.l}" y="0" width="${W - m.l - m.r}" height="${H}" fill="transparent" class="hit"/></svg>`;
  charts[id] = { type: "line", W, series: [{ pts }], sx, sy, box: p => { const w = Store.workouts[p.q.w]; return `<div style="opacity:.75">${shortD(noonOf(dayS(p.q.d)))} · cycle day ${p.x}</div><div><span class="dot" style="background:var(--c${p.q.g})"></span>${esc(w ? catTitle(w) : "Workout")}: <b>${signed(p.q.v)}</b></div>`; } };
  return s;
}
// Flo calls this "My cycles": how long they run, how much they vary, and each one as a row of pixels.
function cycPast(R) {
  const done = R.cycles.filter(q => q.len).reverse(); if (!done.length) return "";
  const L = R.lens, vary = L.length > 1 ? Math.max(...L) - Math.min(...L) : null, pers = R.cycles.filter(q => q.b < dayN(R.today)), lp = pers.length ? pers[pers.length - 1].b - pers[pers.length - 1].a + 1 : null, last = done[0].len;
  const row = (n, v, ok, range) => `<div class="cy-stat"><span>${n}<span class="meta">${range}</span></span><b class="pxf">${v}</b><span class="tag${ok ? " ok" : ""}">${ok ? mi("check") + "Typical" : "Outside"}</span></div>`;
  const off = last < 21 || last > 35 || (lp != null && (lp < 2 || lp > 7)) || (vary != null && vary > 7);
  const shown = state.cycAll ? done : done.slice(0, 5);
  let h = `<section class="cy"><h2 class="pxf">${cycMine() ? "My cycles" : "Past cycles"}</h2><div class="pxb">${row("Last cycle", plural(last, "day"), last >= 21 && last <= 35, "Usually 21–35")}${lp != null ? row("Last period", plural(lp, "day"), lp >= 2 && lp <= 7, "Usually 2–7") : ""}${vary != null ? row("Varies by", plural(vary, "day"), vary <= 7, "Usually 7 or less") : ""}
  ${off && cycMine() ? `<p class="meta">One odd month is common. If it keeps happening, it's worth asking a doctor about.</p>` : ""}</div><div class="pxb cy-hist">`;
  for (const q of [...(R.last && !R.stale ? [R.last] : []), ...shown]) {
    const n = q.len || dayN(R.today) - q.a + 1, cells = Math.min(n, 60);
    h += `<div><span class="cy-hh"><b>${q.len ? plural(n, "day") : `Day ${n} now`}</b><span class="meta">${esc(shortD(noonOf(dayS(q.a))))}${q.len ? " – " + esc(shortD(noonOf(dayS(q.a + q.len - 1)))) : ""}</span></span><span class="cy-row" aria-hidden="true">${Array.from({ length: cells }, (_, i) => { const y = R.at(q.a + i); return `<i class="${y ? y.ph === "p" ? "p" : y.fert ? "o" : "" : ""}"></i>`; }).join("")}</span></div>`;
  }
  return h + `${done.length > 5 ? `<button class="btn small ghost" data-act="cy-all">${state.cycAll ? "Show fewer" : `Show all ${done.length}`}</button>` : ""}</div></section>`;
}
// Symptoms and moods that keep turning up in the same part of the cycle.
function cycPatterns(R) {
  const seen = {}; for (const k in Store.cyclelog) { const x = R.at(k); if (!x || !x.ph) continue; const v = Store.cyclelog[k]; for (const s of [...v.s, ...v.m]) if (s !== "fine" && (SYMPTOMS[s] || MOODS[s])) { const q = seen[s] = seen[s] || { n: 0, p: 0, f: 0, o: 0, l: 0 }; q.n++; q[x.ph]++; } }
  const list = Object.entries(seen).filter(([, q]) => q.n >= 3).sort((x, y) => y[1].n - x[1].n).slice(0, 6); if (!list.length) return "";
  const when = { p: "during your period", f: "in the follicular phase", o: "around ovulation", l: "before your period" }; if (!Store.cycle.ov) when.f = "in the first half";
  if (!cycMine()) { when.p = "during a period"; when.l = "before a period"; }
  return `<section class="cy"><h2 class="pxf">Patterns</h2><div class="pxb cy-pat">${list.map(([s, q]) => { const g = PH.reduce((x, y) => q[y] > q[x] ? y : x); return `<div>${px(s, 34)}<span><b>${esc(SYMPTOMS[s] || MOODS[s])}</b><span class="meta">${q[g] / q.n >= .6 ? `Mostly ${when[g]}` : "All through the month"}</span></span><b class="num">${q.n}×</b></div>`; }).join("")}</div></section>`;
}
// Editing which days were period days. Nothing is saved until Save (or leaving the page).
function cycEditing(R) {
  const now = ymOf(R.today), from = state.cycFrom, to = Math.max(now, ymOf(dayS(R.last ? R.last.b : 0))); let h = "";
  for (let ym = from; ym <= to; ym++) h += `<div class="pxb"><b class="pxf cy-mn">${esc(ymName(ym))}</b>${cycMonth(ym, R, state.cycEdit)}</div>`;
  return `<section class="cy">${cycHead()}<button class="btn block" data-act="cy-older">${ic("up")}Earlier months</button><div class="cy-months">${h}</div></section>
  <div class="actionbar cy-bar"><div class="wrap"><p>Tap the first day of a period and ${R.per > 1 ? `all ${R.per} days fill in` : "it's marked"}. Tap any day to add it or take it off.</p><button class="pxbtn alt" data-act="cy-cancel">Cancel</button><button class="pxbtn" data-act="cy-save">${ic("check")}Save dates</button></div></div>`;
}
const cycDiff = (n, o) => { const p = {}; for (const k in n) if (n[k] && !o[k]) p[k] = 1; for (const k in o) if (o[k] && !n[k]) p[k] = 0; return p; };
// Change period days, with a way back.
function cycSet(p, msg) {
  if (!Object.keys(p).length) return; const was = Store.cycle.p, back = {}; for (const k in p) back[k] = was[k] ? 1 : 0;
  Store.setCycle({ p }); toast(msg, () => { Store.setCycle({ p: back }); toast("Undone"); });
}
// Sets which day ovulation was in the cycle that day is in, or goes back to the estimate. One day per cycle.
function cycOvSet(day, on) {
  const R = cyc(), c = Store.cycle, x = R.at(day), q = x && R.cycles.find(z => z.a === x.a); if (!q || x.est) return;
  const o = {}, back = {}, ch = { o };
  for (const k in c.o) if (dayN(k) >= q.a && dayN(k) < q.a + (q.len || 60)) o[k] = 0;
  if (on) o[day] = 1; for (const k in o) back[k] = c.o[k] ? 1 : 0;
  // It also says how long a cycle usually is, until there's history. A length somebody picked stays.
  const len = Math.min(45, Math.max(18, dayN(day) - q.a + LUT + 1));
  if (x.cur && R.lens.length < 3 && (c.len === LEN || (q.o != null && c.len === R.now))) ch.len = on ? len : LEN;
  const was = { o: back, len: c.len }; Store.setCycle(ch);
  toast(on ? `Ovulation set to ${shortD(noonOf(day))}` : "Back to the estimate", () => { Store.setCycle(was); toast("Undone"); });
}
// Only the days changed here are saved, so a change made on the other phone in the meantime stays.
function cycSaveEdit() { const d = state.cycEdit; state.cycEdit = null; if (d) cycSet(cycDiff(d, state.cycWas), "Period dates saved"); }
function cycDo(k, day) {
  const R = cyc(), d = dayN(day), p = {}; if (!R.last) return;
  if (k === "start") { cycSet(tapDay(Store.cycle.p, day, R.per, R.today) || {}, `Period started ${day === R.today ? "today" : longD(day)}`); state.cycDay = null; }
  if (k === "end") { for (let i = d + 1; i <= R.last.b; i++) p[dayS(i)] = 0; cycSet(p, "Marked as the last day"); }
  if (k === "more") cycSet({ [dayS(d + 1)]: 1 }, "Added another day");
  if (k === "on") { for (let i = R.last.b + 1; i <= d; i++) p[dayS(i)] = 1; cycSet(p, "Added to your period"); }
}
const cyPick = (g, k, pic, label, on) => `<button class="cy-pick" data-act="cy-tog" data-g="${g}" data-k="${k}" aria-pressed="${on}">${px(pic, 42)}<span>${esc(label)}</span></button>`;
function cycLogSheet(day) {
  const R = cyc(), x = R.at(day), v = clone(Store.cyclelog[day] || { f: 0, e: 0, m: [], s: [], n: "" }), bled = !!(x && x.ph === "p" && !x.est);
  openSheet(`<div class="sheet-top"><h2 class="pxf">${day === R.today ? "How's today?" : esc(longD(day))}</h2>${closeBtn}</div>
  ${bled ? `<div class="field"><span class="lb">Flow</span><div class="cy-picks three">${FLOWS.map((n, i) => cyPick("f", i + 1, "flow" + (i + 1), n, v.f === i + 1)).join("")}</div></div>` : ""}
  <div class="field"><span class="lb">Energy</span><div class="cy-picks three">${ENERGY.map((n, i) => cyPick("e", i + 1, "energy" + (i + 1), n, v.e === i + 1)).join("")}</div></div>
  <div class="field"><span class="lb">Mood</span><div class="cy-picks">${Object.entries(MOODS).map(([k, n]) => cyPick("m", k, k, n, v.m.includes(k))).join("")}</div></div>
  <div class="field"><span class="lb">Symptoms</span><div class="cy-picks">${Object.entries(SYMPTOMS).map(([k, n]) => cyPick("s", k, k, n, v.s.includes(k))).join("")}</div></div>
  <div class="field"><label for="cy-n">Note</label><textarea id="cy-n" rows="2" maxlength="300" placeholder="Anything else about the day">${esc(v.n)}</textarea></div>
  <div class="sheet-go"><button class="pxbtn" data-act="cy-logsave">${px("heart", 20, "w")}Save</button></div>`, { kind: "cyc", day, v });
}
function cycTog(b) {
  const c = sheetCtx; if (!c || c.kind !== "cyc") return; const { g, k } = b.dataset, v = c.v;
  if (g === "f" || g === "e") v[g] = v[g] === +k ? 0 : +k;
  else { v[g] = v[g].includes(k) ? v[g].filter(x => x !== k) : [...v[g], k]; if (g === "s" && v.s.includes(k)) v.s = k === "fine" ? ["fine"] : v.s.filter(x => x !== "fine"); }
  $("#sheetIn").querySelectorAll(`.cy-pick[data-g="${g}"]`).forEach(x => x.setAttribute("aria-pressed", g === "f" || g === "e" ? v[g] === +x.dataset.k : v[g].includes(x.dataset.k)));
}
function cycSettings(ask) {
  const c = Store.cycle, mine = cycMine();
  openSheet(`<div class="sheet-top"><h2 class="pxf">Cycle settings</h2>${closeBtn}</div>
  ${mine ? cyShareF(c) : `<div class="notice">${esc(nameOf(CYC))}'s phone decides what this one shows. Moods, symptoms and notes are ${c.share === "all" ? "shared" : "kept private"}.</div>`}
  ${cyLenF(c)}<p class="meta" style="margin:0">These count until 3 full cycles are logged. After that the app uses the real ones.</p>${cyOvF(c)}
  <button class="pxbtn" data-act="close">${ic("check")}Done</button>
  <p class="meta" style="margin:0">Saved in the log you two share, along with your workouts. Anyone with your invite link could open it.</p>
  ${mine ? ask ? `<div class="field"><span class="lb">Delete every period, mood and note, on both phones? This can't be undone.</span><div class="grid2"><button class="btn danger" data-act="cy-drop">${ic("trash")}Delete it all</button><button class="btn" data-act="cy-set">Keep it</button></div></div>` : `<button class="btn ghost danger" data-act="cy-dropask">${ic("trash")}Delete all cycle data</button>` : ""}`, { kind: "cycset" });
}
/* --- Food --- One log per person per day. Totals use calories and grams per serving × servings. */
const fmtG = v => v >= 10 ? String(Math.round(v)) : String(r1(v));
const todayStr = () => dstr(Date.now());
const shiftDay = (day, n) => { const d = new Date(day + "T12:00"); d.setDate(d.getDate() + n); return dstr(d.getTime()); };
const nextMonth = m => { let [y, mo] = m.split("-").map(Number); if (++mo > 12) { mo = 1; y++; } return y + "-" + String(mo).padStart(2, "0"); };
const foodWho = () => state.foodWho || me();
const foodDay = () => { const t = todayStr(); return state.foodDay && state.foodDay < t ? state.foodDay : t; };
const foodDayLabel = day => day === todayStr() ? "Today" : day === shiftDay(todayStr(), -1) ? "Yesterday" : new Date(day + "T12:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
const foodFor = () => nameOf(foodWho()) + " · " + foodDayLabel(foodDay());
const fmtQ = q => String(+(+q).toFixed(2)); // servings: 0.25, 1.5, 2
const servTxt = e => e.q === 1 ? (e.s || "1 serving") : fmtQ(e.q) + " × " + (e.s || "serving");
const macroTxt = (x, q = 1) => `P ${fmtG(x.p * q)} · C ${fmtG(x.c * q)} · F ${fmtG(x.f * q)}`;
const dayFood = (a, day) => { const m = Store.food[day.slice(0, 7)]; return m ? Object.entries(m[a] || {}).filter(([, e]) => e.d === day).sort((x, y) => x[1].t - y[1].t) : []; };
// Calories add up the rounded row numbers, so the total matches the list.
const foodTot = list => list.reduce((s, [, e]) => ({ k: s.k + Math.round(e.k * e.q), p: s.p + e.p * e.q, c: s.c + e.c * e.q, f: s.f + e.f * e.q }), { k: 0, p: 0, c: 0, f: 0 });
function vFood() {
  const a = foodWho(), today = todayStr(), day = foodDay(), mo = day.slice(0, 7);
  Store.watchFood(mo);
  const list = dayFood(a, day), tot = foodTot(list), burn = dayCal(a, day), kc = 4 * tot.p + 4 * tot.c + 9 * tot.f;
  const loading = Store.mode === "cloud" && !!Store.hid && !Store.foodLoaded[mo] && !list.length;
  let h = `<section>${pageTitle("food", "food", "Food")}
  <div class="segbar" role="group" aria-label="Whose food">${["a", "b"].map(x => `<button data-act="food-who" data-a="${x}" aria-pressed="${a === x}">${av(x)}${esc(nameOf(x))}</button>`).join("")}</div>
  <div class="day-nav"><button class="icon-btn" data-act="food-day" data-d="-1" aria-label="Previous day">${ic("backArrow")}</button><b>${esc(foodDayLabel(day))}</b><button class="icon-btn" data-act="food-day" data-d="1" aria-label="Next day"${day === today ? " disabled" : ""}>${ic("chev")}</button></div>
  <div class="food-sum"><div class="food-big"><b class="num">${fmtN(tot.k)}</b><span>cal eaten</span></div>
  <div class="macros">${[["p", "Protein", 4], ["c", "Carbs", 4], ["f", "Fat", 9]].map(([k, n, m]) => `<div><b class="num">${fmtG(tot[k])} g</b><span>${n}</span>${kc ? `<span class="pct num">${Math.round(m * tot[k] / kc * 100)}% of cal</span>` : ""}</div>`).join("")}</div>
  <div class="burn">${mi("flame")}${burn.cal == null ? `<span>Log a body weight to see calories burned.</span><button class="btn small ghost" data-act="weigh" data-a="${a}">Log weight</button>` : burn.n ? `<span>Burned working out: <b class="num">${fmtN(burn.cal)} cal</b></span>` : `<span>No workout ${day === today ? "yet today" : "this day"}.</span>`}</div></div>
  <div class="food-add">${aiKey() ? `<label class="btn primary block" for="platePhoto">${ic("camera")}Photo of your plate</label>` : `<button class="btn primary block" data-act="ai-setup">${ic("camera")}Photo of your plate</button>`}
  <div class="grid2"><button class="btn" data-act="food-scan">${ic("scan")}Scan barcode</button><button class="btn" data-act="food-manual">${ic("plus")}Add by hand</button></div></div></section>`;
  h += `<section><div class="sec-h"><h2>${ic("list")}Log</h2>${list.length ? `<span class="hint num">${list.length} item${list.length === 1 ? "" : "s"}</span>` : ""}</div>`;
  if (loading) h += `<div class="notice">Loading…</div>`;
  else if (!list.length) h += `<div class="empty"><b>Nothing logged ${day === today ? "yet" : "this day"}</b><span>Take a photo of your plate, scan a barcode, or add a food by hand.</span></div>`;
  else h += `<div class="food-list">${list.map(([id, e]) => `<button class="food-row" data-act="food-entry" data-id="${esc(id)}"><span class="fr-t"><span class="nm">${esc(e.n)}</span><span class="sub">${esc([e.b, servTxt(e)].filter(Boolean).join(" · "))}</span></span><span class="kc"><b class="num">${fmtN(e.k * e.q)}</b><span class="num">${macroTxt(e, e.q)}</span></span></button>`).join("")}</div>`;
  h += `</section>`;
  // Foods used before, newest first: + adds one serving, tapping the name picks the servings.
  const mine = Object.entries(Store.foods).sort((x, y) => y[1].t - x[1].t);
  if (mine.length) {
    const shown = state.foodAll ? mine : mine.slice(0, 8);
    h += `<section><div class="sec-h"><h2>${ic("star")}Your foods</h2><span class="hint">+ adds one serving</span></div><div class="food-list">${shown.map(([fid, f]) => `<div class="my-food"><button class="food-row" data-act="food-pick" data-fid="${esc(fid)}"><span class="fr-t"><span class="nm">${esc(f.n)}</span><span class="sub">${esc([f.b, fmtN(f.k) + " cal per " + (f.s || "serving")].filter(Boolean).join(" · "))}</span></span></button><button class="icon-btn add" data-act="food-quick" data-fid="${esc(fid)}" aria-label="Add one serving of ${esc(f.n)}">${ic("plus")}</button></div>`).join("")}</div>${mine.length > 8 ? `<button class="btn small ghost" data-act="food-all">${state.foodAll ? "Show fewer" : `Show all ${mine.length}`}</button>` : ""}</section>`;
  }
  return h;
}
function niceTicks(min, max, n) { if (max === min) { max = min + 1; min = Math.max(0, min - 1); } const raw = (max - min) / n; const mag = Math.pow(10, Math.floor(Math.log10(raw))); const st = [1, 2, 2.5, 5, 10].map(x => x * mag).find(x => raw <= x); const lo = Math.floor(min / st) * st, hi = Math.ceil(max / st) * st; const t = []; for (let v = lo; v <= hi + st / 2; v += st) t.push(+v.toFixed(6)); return t; }
const shortD = ms => new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric" });
function lineChart(id, series, W, fmt, opts) {
  const H = 200, m = { l: 40, r: 10, t: 10, b: 26 }; const all = series.flatMap(s => s.pts);
  let x0 = Math.min(...all.map(p => p.x)), x1 = Math.max(...all.map(p => p.x)); if (x1 - x0 < DAY) { x0 -= 3 * DAY; x1 += 3 * DAY; }
  const ymin = Math.min(...all.map(p => p.y)), ymax = Math.max(...all.map(p => p.y)); const pad = (ymax - ymin) * .15 || Math.abs(ymax) * .1 || 5, O = opts || {};
  const ticks = niceTicks(O.signed ? ymin - pad : Math.max(0, ymin - pad), ymax + pad, 4); const y0 = ticks[0], y1 = ticks[ticks.length - 1];
  const sx = x => m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r), sy = y => m.t + (1 - (y - y0) / (y1 - y0)) * (H - m.t - m.b);
  let s = `<svg class="cv" viewBox="0 0 ${W} ${H}" role="img" aria-label="${O.label || "Line chart"}">`;
  for (const t of ticks) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${sy(t)}" y2="${sy(t)}" stroke="${O.signed && !t ? "var(--muted)" : "var(--line)"}"/><text x="${m.l - 6}" y="${sy(t) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${fmt(t)}</text>`;
  [x0, (x0 + x1) / 2, x1].forEach((x, i) => s += `<text x="${sx(x)}" y="${H - 6}" font-size="11" fill="var(--muted)" text-anchor="${i === 0 ? "start" : i === 2 ? "end" : "middle"}">${shortD(x)}</text>`);
  s += `<line class="xh" x1="0" x2="0" y1="${m.t}" y2="${H - m.b}" stroke="var(--muted)" stroke-dasharray="3 3" visibility="hidden"/>`;
  // With a trend, the points stay loose and the line shows where they're heading.
  if (O.trend) { const d = []; for (let i = 0; i <= 60; i++) { const x = x0 + (x1 - x0) * i / 60; d.push((i ? "L" : "M") + sx(x).toFixed(1) + " " + sy(O.trend(x)).toFixed(1)); } s += series[0].pts.map(p => `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="4" fill="${series[0].color}" opacity=".4"/>`).join("") + `<path d="${d.join("")}" fill="none" stroke="${series[0].color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`; }
  else for (const se of series) { s += `<path d="${se.pts.map((p, i) => (i ? "L" : "M") + sx(p.x).toFixed(1) + " " + sy(p.y).toFixed(1)).join(" ")}" fill="none" stroke="${se.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`; se.pts.forEach((p, i) => s += `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="${i === se.pts.length - 1 ? 5 : 4}" fill="${se.color}" stroke="var(--surface)" stroke-width="2"/>`); }
  s += `<rect x="${m.l}" y="0" width="${W - m.l - m.r}" height="${H}" fill="transparent" class="hit"/></svg>`;
  charts[id] = { type: "line", W, series, sx, fmt, tip: O.tip }; return s;
}
function barChart(id, weeks, series, W) {
  const H = 180, m = { l: 40, r: 6, t: 8, b: 26 }; const mx = Math.max(1, ...series.flatMap(s => s.vals)); const ticks = niceTicks(0, mx, 3); const y1 = ticks[ticks.length - 1];
  const sy = v => m.t + (1 - v / y1) * (H - m.t - m.b); const bw = (W - m.l - m.r) / weeks.length, n = series.length, inner = Math.min(14, (bw - 8) / n);
  const fk = v => v >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 0 : 1) + "k" : fmtN(v);
  let s = `<svg class="cv" viewBox="0 0 ${W} ${H}" role="img" aria-label="Weekly volume">`;
  for (const t of ticks) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${sy(t)}" y2="${sy(t)}" stroke="var(--line)"/><text x="${m.l - 6}" y="${sy(t) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${fk(t)}</text>`;
  weeks.forEach((wk, i) => { const cx = m.l + bw * i + bw / 2, gw = inner * n + 2 * (n - 1);
    series.forEach((se, j) => { const v = se.vals[i], x = cx - gw / 2 + j * (inner + 2), y = sy(v), hh = Math.max(0, H - m.b - y); if (hh > 0) { const rr = Math.min(4, inner / 2, hh); s += `<path d="M${x} ${H - m.b} V${y + rr} Q${x} ${y} ${x + rr} ${y} H${x + inner - rr} Q${x + inner} ${y} ${x + inner} ${y + rr} V${H - m.b} Z" fill="${se.color}"/>`; } });
    s += `<rect x="${m.l + bw * i}" y="0" width="${bw}" height="${H - m.b}" fill="transparent" class="bh" data-i="${i}"/>`;
    if (i % 2 === 1) s += `<text x="${cx}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--muted)">${shortD(wk)}</text>`; });
  s += `<line x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}" stroke="var(--muted)"/></svg>`;
  charts[id] = { type: "bar", W, weeks, series }; return s;
}
function bindCharts() {
  for (const id in charts) {
    const box = document.getElementById(id); if (!box) continue; const c = charts[id], svg = box.querySelector("svg.cv"); if (!svg) continue;
    const tt = document.createElement("div"); tt.className = "tt"; tt.hidden = true; box.appendChild(tt);
    const place = (html, xv, low) => { tt.innerHTML = html; tt.hidden = false; const br = box.getBoundingClientRect(), sr = svg.getBoundingClientRect(); let left = (xv / c.W) * sr.width + (sr.left - br.left) + 10; if (left + tt.offsetWidth > br.width - 4) left -= tt.offsetWidth + 20; tt.style.left = Math.max(4, left) + "px"; tt.style.top = (low ? sr.bottom - br.top - tt.offsetHeight - 30 : sr.top - br.top + 6) + "px"; };
    const hide = () => { tt.hidden = true; const xh = svg.querySelector(".xh"); if (xh) xh.setAttribute("visibility", "hidden"); };
    if (c.type === "line") {
      const hit = svg.querySelector(".hit"), xh = svg.querySelector(".xh");
      const mv = ev => { const r = svg.getBoundingClientRect(), xv = (ev.clientX - r.left) * (c.W / r.width); let best = null, bd = 1e9; for (const se of c.series) for (const p of se.pts) { const d = Math.abs(c.sx(p.x) - xv); if (d < bd) { bd = d; best = p; } } if (!best) return;
        const X = c.sx(best.x); if (c.sy) { const yv = (ev.clientY - r.top) * (c.W / r.width); let bd2 = 1e9; for (const p of c.series[0].pts) { const d = Math.hypot(c.sx(p.x) - xv, c.sy(p.y) - yv); if (d < bd2) { bd2 = d; best = p; } } } // loose dots: the closest one, not just the closest day
        if (c.box) { const x = c.sx(best.x); xh.setAttribute("x1", x); xh.setAttribute("x2", x); xh.setAttribute("visibility", "visible"); place(c.box(best), x, c.sy(best.y) < svg.viewBox.baseVal.height / 2); return; } // kept clear of the dot
        xh.setAttribute("x1", X); xh.setAttribute("x2", X); xh.setAttribute("visibility", "visible"); const day = dstr(best.x);
        place(`<div style="opacity:.75">${shortD(best.x)}</div>` + c.series.map(se => { const p = se.pts.find(q => dstr(q.x) === day); return p ? `<div><span class="dot" style="background:${se.color}"></span>${esc(se.name)}: <b>${c.fmt(p.y)}</b>${c.tip ? ` (${esc(c.tip(p))})` : ""}</div>` : ""; }).join(""), X); };
      hit.addEventListener("pointermove", mv); hit.addEventListener("pointerdown", mv); hit.addEventListener("pointerleave", hide);
    } else svg.querySelectorAll(".bh").forEach(r => { const show = () => { const i = +r.dataset.i; place(`<div style="opacity:.75">Week of ${shortD(c.weeks[i])}</div>` + c.series.map(se => `<div><span class="dot" style="background:${se.color}"></span>${esc(se.name)}: <b>${fmtN(se.vals[i])} lb</b></div>`).join(""), +r.getAttribute("x") + +r.getAttribute("width") / 2); }; r.addEventListener("pointerenter", show); r.addEventListener("pointerdown", show); r.addEventListener("pointerleave", hide); });
  }
}

/* --- Library --- */
// Every word typed has to turn up in the name, muscles, gear or workout, in any order. Other names
// people use ("rdl", "military press") count too, after those.
const hays = new WeakMap(), hay = e => { if (!hays.has(e)) hays.set(e, [e.n, e.m, EQ[e.eq], CATS[e.cat].opts[e.opt], e.own ? "yours" : ""].join(" ").toLowerCase()); return hays.get(e); };
function findMoves(list, q) {
  const ws = q.toLowerCase().split(/[\s,]+/).filter(Boolean); if (!ws.length) return list;
  const hit = list.filter(e => ws.every(x => hay(e).includes(x))), also = matchName(q, { list: EX }).filter(m => m.s >= .8).map(m => m.id);
  return hit.concat(list.filter(e => also.includes(e.id) && !hit.includes(e)));
}
function libFilter(all) {
  if (state.libC === "own" && !EX.some(e => e.own)) state.libC = "";
  const c = all ? "" : state.libC, g = all ? "" : state.libE;
  const list = findMoves(EX.filter(e => (!c || (c === "own" ? e.own : e.cat === c)) && (!g || eqGroup(e.eq) === g)), state.libQ);
  // Picking a move for a workout: what's at hand comes first (home gear, or the gym gear you use).
  const wh = sheetCtx && sheetCtx.lib && sheetCtx.where; if (!wh) return list;
  const ok = e => here(e, wh) && (wh === "home" || gymPref(e));
  return list.filter(ok).concat(list.filter(e => !ok(e)));
}
// Swap choices under equipment headings: at the gym your gear first, the rest after.
const GROUP_ORDER = ["machine", "cable", "free", "bodyweight", "cardio"];
function groupedRows(list, where) {
  const on = gymEqs(), off = g => where !== "home" && g !== "cardio" && !on.includes(g);
  const order = GROUP_ORDER.filter(g => !off(g)).concat(GROUP_ORDER.filter(off));
  return order.map(g => { const xs = list.filter(e => eqGroup(e.eq) === g); return xs.length ? `<div class="lib-g">${mi(EQ_GROUPS[g].eq[0])}${esc(EQ_GROUPS[g].n)}${off(g) ? `<span class="meta">Not first at the gym</span>` : ""}</div><div class="lib">${libRows(xs, true)}</div>` : ""; }).join("") || `<div class="notice">Nothing else to swap in.</div>`;
}
const yours = e => e.own ? `<span class="pill mu yours">Yours</span>` : "";
function libRows(list, pick) {
  const many = pick && sheetCtx && sheetCtx.many;
  return list.map(e => {
    // Ticked ones show their place in the order.
    if (many) { const at = many.indexOf(e.id); return `<button data-act="tick" data-id="${e.id}" aria-pressed="${at >= 0}"><span class="tk num">${at >= 0 ? at + 1 : ""}</span><span class="tk-n"><b>${esc(e.n)}</b><span class="mu-row">${muPills(e) + yours(e)}</span></span>${eqPill(e.eq)}</button>`; }
    const b = badge(me(), e.id); return `<button data-act="${pick ? "pick" : "howto"}" data-id="${e.id}"><span style="display:flex;gap:10px;align-items:center;min-width:0">${ringSvg(b, 26, 3.5, STATE_N[b.s])}<span style="min-width:0"><b>${esc(e.n)}</b><span class="mu-row">${muPills(e) + yours(e)}</span></span></span>${eqPill(e.eq)}</button>`; }).join("");
}
// Shown near the top of every list you pick from, since the list itself is long and the keyboard may cover it.
const isNew = q => q && !EX.some(e => low(e.n) === low(q));
const addOwn = q => `<button class="btn small add-own" data-act="mx-new">${ic("plus")}<span>${isNew(titled(q)) ? `Add “${esc(titled(q))}”` : "Not in the list? Add your own"}</span></button>`;
function vLibrary(pick, catOnly) {
  return `<section>${pick ? "" : `${pageTitle("moves", "list", "Moves", `<button class="btn small" data-act="mx-new">${ic("plus")}Add your own</button>`)}<p class="meta" style="margin:0"><span class="num">${EX.length}</span> exercises. Tap any of them for how-to steps.</p>`}
  <input class="search" id="libQ" type="search" placeholder="Search: squat, cable, glutes…" value="${esc(state.libQ)}" aria-label="Search exercises" autocomplete="off">${pick ? addOwn(state.libQ) : ""}
  ${catOnly ? "" : `<div class="chip-scroll" role="group" aria-label="Filter by workout"><button class="chip" data-act="libc" data-c="" aria-pressed="${!state.libC}">All</button>${EX.some(e => e.own) ? `<button class="chip" data-act="libc" data-c="own" aria-pressed="${state.libC === "own"}">Yours</button>` : ""}${CAT_ORDER.map(c => `<button class="chip" data-act="libc" data-c="${c}" aria-pressed="${state.libC === c}">${mi(c)}${CATS[c].n}</button>`).join("")}</div>`}
  <div class="chip-scroll one" role="group" aria-label="Filter by equipment"><button class="chip" data-act="libe" data-e="" aria-pressed="${!state.libE}">All gear</button>${GROUP_ORDER.map(g => `<button class="chip" data-act="libe" data-e="${g}" aria-pressed="${state.libE === g}">${mi(EQ_GROUPS[g].eq[0])}${esc(EQ_GROUPS[g].n)}</button>`).join("")}</div>
  <div class="lib" id="libList">${libHtml(pick)}</div></section>`;
}
// A search with nothing under the chosen workout or gear shows what matches everywhere else. When little or
// nothing does, what you typed can be added as an exercise of your own.
function libHtml(pick) {
  const q = titled(state.libQ), list = libFilter(), under = [state.libC && (CATS[state.libC] ? CATS[state.libC].n : "Yours"), state.libE && EQ_GROUPS[state.libE].n].filter(Boolean).join(", ");
  const rest = !list.length && under && q ? libFilter(true) : [], row = n => `<button data-act="mx-new"><b>${esc(n)}</b>${ic("plus")}</button>`, add = isNew(q) ? row(`Add “${q}”`) : "";
  if (list.length) return libRows(list, pick) + (list.length < 7 ? add : "");
  if (rest.length) return `<div class="notice">Nothing under ${esc(under)}, but these match:</div>` + libRows(rest, pick) + (rest.length < 7 ? add : "");
  return `<div class="notice">No exercises match${q ? ` “${esc(state.libQ.trim())}”` : ""}. Try a muscle or equipment name, or add it yourself.</div>` + (add || row("Add your own"));
}
function refreshLib() { const inSheet = !$("#sheet").hidden && sheetCtx && sheetCtx.lib; const root = inSheet ? $("#sheetIn") : $("#main"); const el = root.querySelector("#libList"); if (el) el.innerHTML = libHtml(inSheet); const add = inSheet && root.querySelector(".add-own"); if (add) add.outerHTML = addOwn(state.libQ); }

/* ================= Sheets ================= */
let sheetCtx = null;
// The camera only runs while the scan sheet is showing. A sheet's onClose runs when it closes or
// another sheet replaces it (the plate photo uses it to cancel Claude's answer).
function openSheet(html, ctx) { if (sheetCtx && sheetCtx !== ctx && sheetCtx.onClose) sheetCtx.onClose(); stopScan(); sheetCtx = ctx || null; $("#sheetIn").innerHTML = html; $("#sheet").hidden = false; document.body.style.overflow = "hidden"; $(".sheet-panel").scrollTop = 0; }
function closeSheet(force) {
  const c = sheetCtx; if (c && c.locked && !force) return; stopScan(); if (c && c.onClose) c.onClose(); if (c && c.prev) { state.libC = c.prev.c; state.libQ = c.prev.q; state.libE = c.prev.e; }
  $("#sheet").hidden = true; document.body.style.overflow = ""; sheetCtx = null;
  if (c && c.back) c.back(); // the sheet this one was opened from comes back
}
const closeBtn = `<button class="icon-btn" data-act="close" aria-label="Close">${ic("x")}</button>`;
function howTo(id) {
  const e = EXM[id]; if (!e) return;
  const yt = "https://www.youtube.com/results?search_query=" + encodeURIComponent(e.n + " proper form");
  const like = [...new Set([...alternatives(id, null, lsGet("spotme.where", "gym")), ...alternatives(id)])].slice(0, 4), v = Store.moves.x[id];
  const similar = like.length ? `<div><h3 style="margin-bottom:8px">${ic("swap")}Similar moves</h3><div class="lib">${libRows(like, false)}</div></div>` : "";
  if (v) return openSheet(`<div class="sheet-top"><div><div class="eyebrow">${esc(CATS[e.cat].n)} · ${esc(CATS[e.cat].opts[e.opt])}</div><h1 style="font-size:1.9rem">${esc(e.n)}</h1></div>${closeBtn}</div>
  <div class="row" style="gap:6px">${eqPill(e.eq)}<span class="pill">${v.off ? "Removed" : "Yours"}</span>${v.how === "sec" ? `<span class="pill">${mi("timer")}Timed</span>` : ""}${v.at === "gym" ? "" : `<span class="pill">${mi("home")}${v.at === "home" ? "Home" : "Gym and home"}</span>`}</div>
  <div class="works"><span class="label">Works</span><span class="mu-row">${muPills(e)}</span></div>
  ${v.note ? `<div class="own-note">${esc(v.note)}</div>` : v.off ? "" : `<p class="meta" style="margin:0">No notes yet. Tap Edit to add how to set it up.</p>`}
  <div class="grid2">${v.off ? `<button class="btn" data-act="mx-on" data-id="${id}">${ic("plus")}Add it back</button>` : `<button class="btn" data-act="mx-edit" data-id="${id}">${ic("edit")}Edit</button>`}<a class="btn" href="${yt}" target="_blank" rel="noopener">${ic("video")}Form videos</a></div>${similar}`);
  openSheet(`<div class="sheet-top"><div><div class="eyebrow">${esc(CATS[e.cat].n)} · ${esc(CATS[e.cat].opts[e.opt])}</div><h1 style="font-size:1.9rem">${esc(e.n)}</h1></div>${closeBtn}</div>
  <div class="row" style="gap:6px">${eqPill(e.eq)}<span class="pill">${e.t === "c" ? "Compound" : "Isolation"}</span>${e.time ? `<span class="pill">${mi("timer")}Timed</span>` : ""}</div>
  <div class="works"><span class="label">Works</span><span class="mu-row">${muPills(e)}</span></div>
  <div class="meta where">${mi("pin")}<span><b>Where:</b> ${esc(WHERE[e.eq])}</span></div>
  <div><h3 style="margin-bottom:8px">${ic("list")}Steps</h3><ol class="steps">${e.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>
  <div><h3 style="margin-bottom:6px">${ic("cue")}Cues</h3><ul class="cues">${e.cues.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>
  <div class="avoid">${mi("warn")}<span><b>Avoid:</b> ${esc(e.avoid)}</span></div>
  <a class="btn" href="${yt}" target="_blank" rel="noopener">${ic("video")}Watch form videos</a>${similar}`);
}
/* --- Exercise order: drag a row by its handle, or use the arrows. ---
   src "plan" reorders the plan being built (state.plan.items); src "wo" an open workout, by
   rewriting each exercise's `o`. cur is the exercise whose Move button opened it. */
const ordOn = () => sheetCtx && ["order", "rt"].includes(sheetCtx.kind);
function orderItems(ctx) {
  if (ctx.kind === "rt") return ctx.v.ids.map(id => ({ key: id, id }));
  if (ctx.src === "plan") return state.plan ? state.plan.items.filter(id => EXM[id]).map(id => ({ key: id, id })) : [];
  const w = Store.workouts[ctx.wid]; return editable(w) ? exList(w).map(([k, e]) => ({ key: k, id: e.id })) : [];
}
function orderHtml(ctx) {
  const items = orderItems(ctx), n = items.length;
  return `<div class="sheet-top"><div><div class="eyebrow">${ctx.src === "plan" ? "Today's moves" : "This workout"}</div><h2>${ic("move")}Exercise order</h2></div>${closeBtn}</div>
  <p class="meta" style="margin:0">Drag the ${mi("grip")} handle to move an exercise, or use the arrows.</p>
  <ol class="ord">${items.map((x, i) => { const e = EXM[x.id]; return `<li class="ord-row${x.key === ctx.cur ? " cur" : ""}"><span class="ord-n num">${i + 1}</span><span class="ord-t"><b>${esc(e.n)}</b><span>${esc(muscles(e).join(" · "))}</span></span><button class="icon-btn" data-act="ord-mv" data-i="${i}" data-d="-1" aria-label="Move ${esc(e.n)} up"${i ? "" : " disabled"}>${ic("up")}</button><button class="icon-btn" data-act="ord-mv" data-i="${i}" data-d="1" aria-label="Move ${esc(e.n)} down"${i < n - 1 ? "" : " disabled"}>${ic("down")}</button><span class="ord-h" aria-hidden="true">${ic("grip")}</span></li>`; }).join("")}</ol>
  <button class="btn primary block" data-act="close">${ic("check")}Done</button>`;
}
function orderSheet(ctx) { ctx.kind = "order"; openSheet(orderHtml(ctx), ctx); }
function orderDraw() { const ctx = sheetCtx; if (!ctx || ctx.kind !== "order") return; const pan = $(".sheet-panel"), st = pan.scrollTop; $("#sheetIn").innerHTML = orderHtml(ctx); pan.scrollTop = st; }
function orderMove(ctx, from, to) {
  const items = orderItems(ctx), n = items.length; if (from === to || from < 0 || to < 0 || from >= n || to >= n) return;
  items.splice(to, 0, items.splice(from, 1)[0]);
  if (ctx.kind === "rt") { ctx.v.ids = items.map(x => x.id); return rtDraw(ctx); }
  if (ctx.src === "plan") { state.plan.items = items.map(x => x.id); state.plan.mod = 1; savePlan(); }
  else { const ex = {}; items.forEach((x, i) => { ex[x.key] = { o: i }; }); Store.patch(ctx.wid, { ex }, 250); }
  render(); orderDraw();
}
// The drag: the row follows the finger and the rows it passes slide out of the way. Positions are
// measured once at the start, which is fine for a short list in a sheet that doesn't scroll mid-drag.
let ordDrag = null;
document.addEventListener("pointerdown", ev => {
  const hd = ev.target.closest && ev.target.closest(".ord-h"); if (!hd || !ordOn()) return;
  const row = hd.closest(".ord-row"), rows = [...row.parentElement.children], from = rows.indexOf(row), rects = rows.map(r => r.getBoundingClientRect());
  ev.preventDefault(); try { hd.setPointerCapture(ev.pointerId); } catch (e) {}
  const gap = rows.length > 1 ? rects[1].top - rects[0].bottom : 0;
  ordDrag = { id: ev.pointerId, row, rows, rects, from, to: from, y0: ev.clientY, step: rects[from].height + gap };
  row.classList.add("drag");
});
document.addEventListener("pointermove", ev => {
  const d = ordDrag; if (!d || ev.pointerId !== d.id) return;
  const lo = d.rects[0].top - d.rects[d.from].top, hi = d.rects[d.rects.length - 1].top - d.rects[d.from].top;
  const dy = Math.max(lo - 12, Math.min(hi + 12, ev.clientY - d.y0)), mid = (d.rects[d.from].top + d.rects[d.from].bottom) / 2 + dy;
  d.to = d.rects.reduce((n, r, j) => n + (j !== d.from && (r.top + r.bottom) / 2 < mid ? 1 : 0), 0);
  d.row.style.transform = `translateY(${dy}px)`;
  d.rows.forEach((r, j) => { if (j !== d.from) r.style.transform = d.from < j && j <= d.to ? `translateY(${-d.step}px)` : d.to <= j && j < d.from ? `translateY(${d.step}px)` : ""; });
});
function ordDrop(ev) {
  const d = ordDrag; if (!d || ev.pointerId !== d.id) return; ordDrag = null;
  d.rows.forEach(r => { r.style.transform = ""; }); d.row.classList.remove("drag");
  if (ev.type === "pointerup" && d.to !== d.from && ordOn()) orderMove(sheetCtx, d.from, d.to);
}
document.addEventListener("pointerup", ordDrop); document.addEventListener("pointercancel", ordDrop);
function badgeSheet(id) {
  const e = EXM[id];
  const rows = ["a", "b"].filter(a => !skips(a, e.cat) || idx()[a][id]).map(a => { const b = badge(a, id); let txt;
    if (b.s === "l") txt = "Not earned yet. Log a working set to earn it.";
    else { const toY = b.Y - b.d, toR = b.R - b.d; txt = `Last done ${agoText(b.r.last)} · ${b.r.count} time${b.r.count > 1 ? "s" : ""} · best ${fmtSet(e, b.r.bestSet)}. ` + (b.s === "g" ? `Turns yellow in ${toY} day${toY > 1 ? "s" : ""}.` : b.s === "y" ? `Turns red in ${toR} day${toR > 1 ? "s" : ""}.` : "Overdue: do it soon to refill."); }
    return `<div class="row" style="flex-wrap:nowrap;align-items:flex-start">${ringSvg(b, 44, 5, STATE_N[b.s], a)}<div><b>${esc(nameOf(a))}</b> <span class="pill">${STATE_N[b.s]}</span><div class="meta">${esc(txt)}</div></div></div>`; }).join("");
  openSheet(`<div class="sheet-top"><div><div class="eyebrow">Badge · ${esc(CATS[e.cat].n)}</div><h1 style="font-size:1.8rem">${esc(e.n)}</h1></div>${closeBtn}</div>${rows}
  <div class="grid2"><button class="btn" data-act="howto" data-id="${id}">${ic("info")}How to</button><button class="btn primary" data-act="plan-with" data-id="${id}" style="font-size:1.05rem">${ic("plus")}Plan it</button></div>
  ${idx().a[id] || idx().b[id] ? `<button class="btn block" data-act="prog-of" data-id="${id}">${ic("chart")}See progress</button>` : ""}`);
}
// Exercise picker. With no ids it shows the searchable library, starting on opts.cat; the
// Moves tab's own search and filter are put back when the picker closes.
function pickSheet(title, ids, onPick, opts) {
  opts = opts || {}; const prev = libAt(); if (!ids) libSet(opts.at || { c: opts.cat });
  // Set the context first: the library list sorts by where you're training.
  sheetCtx = { onPick, lib: !ids, prev, where: opts.where, back: opts.back, cat: opts.cat, name: opts.name, again: at => pickSheet(title, ids, onPick, { ...opts, at }) };
  openSheet(`<div class="sheet-top"><h2>${esc(title)}</h2>${closeBtn}</div>` + (opts.note ? `<p class="meta" style="margin:0">${esc(opts.note)}</p>` : "") + (ids ? laterRows(opts.later) + `<div class="row">${opts.later ? `<button class="btn small" data-act="pick-all">${ic("search")}Search all moves</button>` : ""}${addOwn()}</div>` + groupedRows(ids.map(i => EXM[i]), opts.where) : vLibrary(true)), sheetCtx);
  sheetCtx.all = () => pickSheet(title, null, onPick, { ...opts, back: null });
}
// Swapping when the machine is taken: the ones you'd be doing later anyway trade places with it.
const laterRows = ids => ids && ids.length ? `<div class="lib-g">${mi("swap")}Do one of these first<span class="meta">They trade places</span></div><div class="lib">${libRows(ids.map(i => EXM[i]), true)}</div>` : "";
const libAt = () => ({ c: state.libC, q: state.libQ, e: state.libE }), libSet = v => { state.libC = v.c || ""; state.libQ = v.q || ""; state.libE = v.e || ""; };

/* --- Your own exercises (own.js) ---
   One form adds and edits them. It opens from the Moves page, from Edit on one of your own, and from any
   list you pick from: then the new one goes straight where you were picking. The name fills in the rest
   where it can, until you choose something yourself (c.set says what you chose). */
const low = s => String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
const titled = s => String(s || "").replace(/\s+/g, " ").trim().slice(0, 40).trim().replace(/(^|[\s(-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
const KITS = [["machine", "Machine"], ["cable", "Cable"], ["barbell", "Barbell"], ["dumbbell", "Dumbbells"], ["bodyweight", "Body weight"], ["band", "Bands"], ["other", "Other"]], KITS_C = [["cardio", "Machine"], ["bodyweight", "No machine"]];
function moveSheet(o) {
  const v = o.id && Store.moves.x[o.id], cat = v ? v.cat : CATS[o.cat] && WORKS[o.cat] ? o.cat : "";
  const c = { kind: "mx", id: o.id || "", onPick: o.onPick, back: o.back, prev: o.prev, again: o.again, base: cat, place: o.where === "home" ? "home" : "gym", set: v ? { cat: 1, eq: 1, how: 1, big: 1, at: 1 } : {},
    v: v ? { ...v, works: v.m.split(", ").filter(n => WORKS[v.cat].some(x => x[0] === n)) } : { n: titled(o.name), cat, works: [], eq: "", how: "", big: 0, at: "", note: "" } };
  // Sets already logged were typed one way; changing that would turn 10 reps into 10 seconds.
  c.logged = !!(o.id && (idx().a[o.id] || idx().b[o.id]));
  if (v && v.cat === "cardio") c.v.works = [WORKS.cardio.find(x => x[1] === v.opt)[0]];
  if (!v) mxGuess(c);
  c.was = JSON.stringify(c.v);
  // Closed by accident with something typed in? Offer it back.
  c.onClose = () => { if (c.done) return; mxRead(c); if (JSON.stringify(c.v) !== c.was) toast(c.id ? "Closed without saving." : "Closed without adding it.", () => openSheet(mxHtml(c), c)); };
  openSheet(mxHtml(c), c);
}
// What the name says, for whatever hasn't been chosen by hand.
function mxGuess(c) {
  const v = c.v, g = guess(v.n), was = v.cat + v.works + v.eq;
  if (!c.set.cat) { v.cat = g.cat || c.base; v.works = g.cat && g.m ? [g.m] : []; }
  if (!c.set.eq) v.eq = v.cat === "cardio" ? (KITS_C.some(k => k[0] === g.eq) ? g.eq : "cardio") : g.eq || "machine";
  mxDefaults(c); return was !== v.cat + v.works + v.eq;
}
function mxDefaults(c) {
  const v = c.v; if (v.cat === "cardio" ? !KITS_C.some(k => k[0] === v.eq) : v.eq === "cardio") v.eq = v.cat === "cardio" ? "cardio" : "machine";
  if (!c.set.how || (v.how === "min" && v.cat !== "cardio")) v.how = v.eq === "bodyweight" ? "reps" : "lb";
  if (!c.set.at) v.at = v.eq === "bodyweight" && v.cat !== "cardio" ? "both" : c.place;
  if (!c.set.big) v.big = v.works.length > 1 ? 1 : 0; // several muscles: a big lift, so fewer and heavier reps
}
function mxHtml(c) {
  return `<div class="sheet-top"><div>${c.again ? `<button class="btn ghost small" data-act="mx-back" style="padding-left:0;margin-bottom:2px">${ic("backArrow")}Back to the list</button>` : ""}<h2>${ic(c.id ? "edit" : "plus")}${c.id ? "Edit exercise" : "Add a machine or exercise"}</h2></div>${closeBtn}</div>
  <div class="field"><label for="mx-n">Name</label><input id="mx-n" maxlength="40" value="${esc(c.v.n)}" placeholder="Belt Squat Machine" autocomplete="off" autocapitalize="words" enterkeyhint="done"></div>
  <div id="mx-like">${mxLike(c)}</div>
  <div class="mx" id="mx-body">${mxBody(c)}</div>
  <div class="sheet-go"><button class="btn primary block" data-act="mx-save">${ic("check")}${c.id ? "Save" : "Add it"}</button></div>`;
}
// The same thing under a name you may not have thought of.
function mxLike(c) {
  const q = low(c.v.n); if (q.length < 3 || (c.id && q === low(EXM[c.id].n))) return "";
  const hits = matchName(q, { list: EX }).filter(m => m.id !== c.id && m.s >= .7 && !m.odd).slice(0, 3).map(m => EXM[m.id]);
  return hits.length ? `<div class="field"><span class="lb">Already in the app. Is it one of these?</span><div class="lib">${libRows(hits, !!c.onPick)}</div></div>` : "";
}
function mxBody(c) {
  const v = c.v, cardio = v.cat === "cardio", list = WORKS[v.cat] || [], g = GOALS[goalOf(me())], on = x => v.at === "both" || v.at === x;
  const seg = (act, items, cur) => `<div class="segbar">${items.map(([k, n]) => `<button data-act="${act}" data-k="${k}" aria-pressed="${String(cur) === String(k)}">${n}</button>`).join("")}</div>`;
  return `<div class="field"><span class="lb">Which workout is it for?</span><div class="chips">${CAT_ORDER.filter(k => !c.logged || (k === "cardio") === cardio).map(k => `<button class="chip" data-act="mx-cat" data-k="${k}" aria-pressed="${v.cat === k}">${mi(k)}${CATS[k].n}</button>`).join("")}</div></div>
  ${list.length ? `<div class="field"><span class="lb">${cardio ? "What kind of cardio?" : "What does it work? Tap the main muscle first."}</span><div class="chips">${list.map(([n]) => `<button class="chip${v.works.indexOf(n) > 0 ? " also" : ""}" data-act="mx-works" data-k="${n}" aria-pressed="${v.works.includes(n)}">${n}</button>`).join("")}</div></div>` : ""}
  <div class="field"><span class="lb">What do you use?</span><div class="gear-grid">${(cardio ? KITS_C : KITS).map(([k, n]) => `<button class="gear-t" data-act="mx-eq" data-k="${k}" aria-pressed="${v.eq === k}">${ic(k)}<span>${n}</span></button>`).join("")}</div></div>
  ${cardio || c.logged ? "" : `<div class="field"><span class="lb">How do you log it?</span>${seg("mx-how", [["lb", "Weight × reps"], ["reps", "Reps only"], ["sec", "Time"]], v.how)}</div>`}
  ${cardio || v.how === "sec" ? "" : `<div class="field"><span class="lb">Reps to aim for</span>${seg("mx-big", [[1, `${g.c[1]}–${g.c[2]}`], [0, `${g.i[1]}–${g.i[2]}`]], v.big)}</div>`}
  <div class="field"><span class="lb">Where is it?</span><div class="chips">${[["gym", "Gym", "dumbbell"], ["home", "Home", "home"]].map(([k, n, i]) => `<button class="chip" data-act="mx-at" data-k="${k}" aria-pressed="${on(k)}">${mi(i)}${n}</button>`).join("")}</div></div>
  <div class="field"><label for="mx-note">Notes (optional)</label><textarea id="mx-note" rows="2" maxlength="500" placeholder="How to set it up: seat, pads, grip">${esc(v.note)}</textarea></div>
  ${c.id ? `<button class="btn ghost danger" data-act="mx-rm">${ic("trash")}Remove this exercise</button>` : ""}`;
}
function mxRead(c) { const n = $("#mx-n"), t = $("#mx-note"); if (n) c.v.n = n.value; if (t) c.v.note = t.value; }
// The name box is left alone when the rest is redrawn, so typing isn't interrupted.
function mxDraw(c) { mxRead(c); $("#mx-body").innerHTML = mxBody(c); }
function mxTap(act, k) {
  const c = sheetCtx; if (!c || c.kind !== "mx") return; const v = c.v;
  if (act === "mx-cat") { c.set.cat = 1; if (v.cat !== k) { v.cat = k; v.works = []; } }
  else if (act === "mx-works") { c.set.cat = 1; v.works = v.cat === "cardio" ? [k] : v.works.includes(k) ? v.works.filter(x => x !== k) : [...v.works, k]; }
  else if (act === "mx-eq") { c.set.eq = 1; v.eq = k; }
  else if (act === "mx-how") { c.set.how = 1; v.how = k; }
  else if (act === "mx-big") { c.set.big = 1; v.big = +k; }
  else if (act === "mx-at") { c.set.at = 1; const on = ["gym", "home"].filter(x => (v.at === "both" || v.at === x) !== (x === k)); if (!on.length) return toast("Pick at least one place."); v.at = on.length > 1 ? "both" : on[0]; }
  mxDefaults(c); mxDraw(c);
}
function mxSave() {
  const c = sheetCtx; if (!c || c.kind !== "mx") return; mxRead(c); const v = c.v, n = low(v.n);
  if (!n) { toast("Give it a name first."); $("#mx-n").focus(); return; }
  const clash = EX.find(e => e.id !== c.id && low(e.n) === n); if (clash) return toast(`${clash.n} is already in the app.`);
  if (!v.cat) return toast("Pick which workout it's for.");
  if (!v.works.length) return toast(v.cat === "cardio" ? "Pick what kind of cardio it is." : "Pick what it works.");
  // The same name as one you removed brings that one back, with its history.
  const X = Store.moves.x, id = c.id || Object.keys(X).find(k => X[k].off && low(X[k].n) === n) || uid("my"), opt = WORKS[v.cat].find(x => x[0] === v.works[0])[1];
  Store.saveMove("x", id, { ...v, opt, m: v.cat === "cardio" ? "Heart" : v.works.join(", "), off: 0 });
  c.done = true; closeSheet(true);
  if (c.onPick) c.onPick(id); else if (c.id) toast("Saved"); else { libSet({ c: v.cat }); if (route() === "library") window.scrollTo(0, 0); toast(`Added ${EXM[id].n}`); }
  render();
}
function mxRemove(id) {
  const v = Store.moves.x[id], c = sheetCtx, p = state.plan; if (!v) return; if (c) c.done = true;
  Store.saveMove("x", id, { ...v, off: 1 }); if (p) { p.items = p.items.filter(x => x !== id); savePlan(); }
  closeSheet(true); render(); toast(`Removed ${v.n}. Sets you logged stay in History.`, () => { Store.saveMove("x", id, { ...v, off: 0 }); toast(`${v.n} is back`); });
}
// Tick several, in the order you do them. Closing it keeps the ticks: the form behind it has the Save.
function pickMany(ids, onDone, opts, at) {
  const prev = libAt(); libSet(at || { c: opts.cat });
  const c = sheetCtx = { kind: "many", lib: true, many: ids, prev, where: opts.where, cat: opts.cat, again: x => pickMany(ids, onDone, opts, x), back: () => onDone(ids) };
  openSheet(`<div class="sheet-top"><h2>Choose moves</h2>${closeBtn}</div><p class="meta" style="margin:0">Tap them in the order you do them.</p>${vLibrary(true)}<div class="sheet-go"><button class="btn primary block" data-act="close" id="manyGo"></button></div>`, c); manyDraw();
}
function manyDraw() {
  const c = sheetCtx; if (!c || !c.many) return; const go = $("#manyGo"), n = c.many.length; if (go) go.innerHTML = `${ic("check")}Done${n ? ` (${n})` : ""}`;
  $("#sheetIn").querySelectorAll('[data-act="tick"]').forEach(b => { const at = c.many.indexOf(b.dataset.id); b.setAttribute("aria-pressed", at >= 0); b.querySelector(".tk").textContent = at >= 0 ? at + 1 : ""; });
}

/* --- Your own workouts (own.js) ---
   A name, the moves in order, who does it and where. Each is a card on the Train page and opens on the
   plan screen like the others. What you log keeps its name, and counts as the kind of workout most of its
   moves are (for its color, Stats and badges). */
function workoutSheet(o) {
  const v = o.id && Store.moves.w[o.id], from = v || o, c = { kind: "rt", id: v ? o.id : "", from: o.from, v: { n: from.n || "", ids: okIds({ ids: from.ids || [] }), who: from.who && from.who.length ? from.who.slice() : ["a", "b"], where: from.where === "home" ? "home" : "gym" } };
  c.whoSet = !!from.ids; c.was = JSON.stringify(c.v);
  c.onClose = () => { if (c.done) return; rtRead(c); if (JSON.stringify(c.v) !== c.was) toast("Closed without saving.", () => openSheet(rtHtml(c), c)); };
  openSheet(rtHtml(c), c);
}
function rtHtml(c) {
  const v = c.v, n = v.ids.length;
  return `<div class="sheet-top"><h2>${ic(c.id ? "edit" : "plus")}${c.id ? "Edit workout" : "Your own workout"}</h2>${closeBtn}</div>
  <div class="field"><label for="rt-n">Name</label><input id="rt-n" maxlength="30" value="${esc(v.n)}" placeholder="Leg Day A" autocomplete="off" autocapitalize="words" enterkeyhint="done"></div>
  <div class="field"><span class="lb">Moves${n > 1 ? `. Drag ${mi("grip")} to change the order.` : ""}</span>${n ? `<ol class="ord">${v.ids.map((id, i) => { const e = EXM[id]; return `<li class="ord-row"><span class="ord-n num">${i + 1}</span><span class="ord-t"><b>${esc(e.n)}</b><span>${esc(muscles(e).join(" · "))}</span></span><button class="icon-btn" data-act="rt-x" data-id="${id}" aria-label="Take out ${esc(e.n)}">${ic("x")}</button><span class="ord-h" aria-hidden="true">${ic("grip")}</span></li>`; }).join("")}</ol>` : ""}<button class="btn block" data-act="rt-add">${ic("plus")}${n ? "Add moves" : "Choose moves"}</button></div>
  <div class="field"><span class="lb">Who does it?</span>${whoChips("rt-who", v.who)}</div>
  <div class="field"><span class="lb">Where?</span>${placeSeg("rt-where", v.where, "Where you do it")}</div>
  ${c.id ? `<button class="btn ghost danger" data-act="rt-rm">${ic("trash")}Delete this workout</button>` : ""}
  <div class="sheet-go"><button class="btn primary block" data-act="rt-save">${ic("check")}Save</button></div>`;
}
function rtRead(c) { const n = $("#rt-n"); if (n) c.v.n = n.value; }
function rtDraw(c) { rtRead(c); const pan = $(".sheet-panel"), y = pan.scrollTop; $("#sheetIn").innerHTML = rtHtml(c); pan.scrollTop = y; }
function rtAdd(c) {
  rtRead(c); const y = $(".sheet-panel").scrollTop, t = c.v.ids.length ? typeOf(c.v.ids) : "";
  pickMany(c.v.ids, () => { if (!c.whoSet) c.v.who = ["a", "b"].filter(a => !skips(a, typeOf(c.v.ids))); openSheet(rtHtml(c), c); $(".sheet-panel").scrollTop = y; }, { cat: CAT_ORDER.includes(t) ? t : "", where: c.v.where });
}
function rtSave() {
  const c = sheetCtx; if (!c || c.kind !== "rt") return; rtRead(c); const v = c.v, n = low(v.n), W = Store.moves.w, std = PLAN_ORDER.find(k => low(CATS[k].n) === n);
  if (!n) { toast("Give it a name first."); $("#rt-n").focus(); return; }
  if (std) return toast(`${CATS[std].n} is taken by the ready-made one. Try “${CATS[std].n} A”.`);
  if (Object.keys(W).some(id => id !== c.id && !W[id].off && low(W[id].n) === n)) return toast("You already have a workout with that name.");
  if (!v.ids.length) return toast("Choose at least one move.");
  if (!v.who.length) return toast("Pick who does it.");
  const id = c.id || uid("my"), old = W[id], p = state.plan; Store.saveMove("w", id, { ...v, off: 0 }); c.done = true; closeSheet(true);
  // The plan on screen follows: it becomes this workout, or takes the changes made to it. Swaps made just for today stay.
  if (p && c.from === "plan" && !c.id) { state.plan = minePlan(id); savePlan(); }
  else if (p && p.mine === id && old) { const now = Store.moves.w[id]; if (okIds(old).join() !== okIds(now).join()) { p.items = okIds(now); p.cat = typeOf(p.items); } if (old.who.join() !== now.who.join()) p.athletes = now.who.slice(); if (old.where !== now.where) p.where = now.where; savePlan(); }
  if (!c.id && route() === "train") window.scrollTo(0, 0);
  render(); toast(c.id ? "Saved" : `Saved ${Store.moves.w[id].n}${route() === "history" ? ". It's on the Train page." : ""}`);
}
function rtRemove(id) {
  const v = Store.moves.w[id], c = sheetCtx; if (!v) return; if (c) c.done = true; Store.saveMove("w", id, { ...v, off: 1 }); closeSheet(true);
  if (state.plan && state.plan.mine === id) { state.plan = null; savePlan(); go("train"); } else render();
  toast(`Deleted ${v.n}. Ones you logged stay in History.`, () => { Store.saveMove("w", id, { ...v, off: 0 }); toast(`${v.n} is back`); });
}
function settingsSheet() {
  const s = S(), me = lsGet("spotme.me", "a");
  const cloud = Store.mode === "cloud";
  openSheet(`<div class="sheet-top"><h2>${ic("users")}Settings</h2>${closeBtn}</div>
  <div class="field"><label>This phone belongs to</label><div class="segbar">${["a", "b"].map(a => `<button data-act="set-me" data-a="${a}" aria-pressed="${me === a}">${av(a, 24)}${esc(nameOf(a))}</button>`).join("")}</div></div>
  <div class="grid2">${["a", "b"].map(a => `<div class="field"><label for="gl-${a}">${av(a, 20)} ${esc(nameOf(a))}'s goal</label><select id="gl-${a}">${Object.entries(GOALS).map(([k, g]) => `<option value="${k}"${s.athletes[a].goal === k ? " selected" : ""}>${g.n}</option>`).join("")}</select></div>`).join("")}</div>
  <div class="grid2"><div class="field"><label for="st-rest">Rest timer</label><select id="st-rest">${[45, 60, 75, 90, 120, 150, 180].map(v => `<option value="${v}"${s.rest === v ? " selected" : ""}>${restTxt(v)}</option>`).join("")}</select></div>
  <div class="field"><label for="st-bar">Barbell</label><select id="st-bar">${[45, 35, 25, 15].map(v => `<option value="${v}"${s.bar === v ? " selected" : ""}>${v} lb</option>`).join("")}</select></div></div>
  <div class="grid2"><div class="field"><label for="st-y">Badge turns yellow after</label><select id="st-y">${[3, 4, 5, 6, 7, 10, 14].map(v => `<option value="${v}"${s.yellow === v ? " selected" : ""}>${v} days</option>`).join("")}</select></div>
  <div class="field"><label for="st-r">Badge turns red after</label><select id="st-r">${[7, 10, 14, 21, 28].map(v => `<option value="${v}"${s.red === v ? " selected" : ""}>${v} days</option>`).join("")}</select></div></div>
  <button class="btn primary block" data-act="save-settings">${ic("check")}Save</button>
  <h3>${ic("link")}Partner sync</h3>
  ${cloud ? `<p class="meta" style="margin:0">Open this invite on <span id="partnerName">${esc(nameOf(me === "a" ? "b" : "a"))}</span>'s phone (scan the code or send the link). Both phones then share one log.</p>
  <p class="meta" style="margin:0">This phone's log code: <b class="num">${esc((Store.hid || "").slice(0, 6).toUpperCase())}</b>. If both phones show the same code, they're sharing.</p>
  <div class="qr" id="qr"><span class="meta">Loading code…</span></div>
  <div class="code" id="inviteLink">${esc(inviteLink())}</div>
  <div class="grid2"><button class="btn" data-act="copy-invite">${ic("copy")}Copy link</button><button class="btn" data-act="join-other">${ic("link")}Join another</button></div>` : `<div class="notice">Cloud sync isn't set up in this copy of the app, so workouts are saved on this phone only.</div>`}
  ${FOOD_ON ? `<h3>${ic("sparkle")}Photo estimates</h3>
  <p class="meta" style="margin:0">${aiKey() ? `On for this phone. Plate photos go to Claude with this phone's Anthropic API key (${esc(keyHint(aiKey()))}).` : "Take a photo of your plate and Claude, Anthropic's AI, estimates the calories. It needs your own Anthropic API key, saved on each phone."}</p>
  <button class="btn" data-act="ai-setup">${ic("key")}${aiKey() ? "Change or remove the key" : "Set up photo estimates"}</button>` : ""}
  <h3>${ic("download")}Backup</h3>
  <div class="grid2"><button class="btn" data-act="export">${ic("download")}Export</button><label class="btn" for="importFile">${ic("upload")}Import</label></div><input type="file" id="importFile" accept="application/json,.json" hidden>
  <p class="meta" style="margin:0">Spot Me version ${APP_VERSION} · ${EX.length} exercises</p>`);
  if (cloud) drawQR();
  // Load every month of food, so Export has all of it.
  for (let m = FOOD_START; m <= todayStr().slice(0, 7); m = nextMonth(m)) Store.watchFood(m);
}
// The invite names who it's for (the other person), so the partner's phone opens as them.
const inviteLink = () => location.origin + location.pathname + "#join=" + (Store.hid || "") + "&me=" + (lsGet("spotme.me", "a") === "a" ? "b" : "a");
const joinWho = v => { const m = String(v || "").match(/me=([ab])\b/); return m ? m[1] : null; };
// First launch: no setup screen. Quietly start a shared log with this phone as Blake.
function startLog(me) {
  const s = clone(S()); s.athletes.a.name = NAMES.a; s.athletes.b.name = NAMES.b;
  lsSet("spotme.me", me); state.view = me; lsSet("spotme.view", me); lsSet("spotme.onboarded", true);
  if (Store.mode === "cloud") { Store.seed = true; Store.settings = s; Store.setHousehold(newHid()); if (Store.authed) Store.F.setDoc(Store.ref("meta", "settings"), clone(s)).catch(e => Store.fail(e)); }
  else Store.saveSettings(s);
}
function setMe(a) { lsSet("spotme.me", a); state.view = a; lsSet("spotme.view", a); Store.watchCycLog(); }
// The invite is addressed to the other person, so it changes when "This phone belongs to" does.
function refreshInvite() { const l = $("#inviteLink"); if (!l) return; l.textContent = inviteLink(); const p = $("#partnerName"); if (p) p.textContent = nameOf(lsGet("spotme.me", "a") === "a" ? "b" : "a"); drawQR(); }
let qrLib = null;
async function drawQR() {
  try { if (!window.qrcode) await new Promise((res, rej) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"; s.integrity = "sha512-ZDSPMa/JM1D+7kdg2x3BsruQ6T/JpJo3jWDWkCZsP+5yVyp1KfESqLI+7RqB5k24F7p2cV7i2YHh/890y6P6Sw=="; s.crossOrigin = "anonymous"; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    const q = window.qrcode(0, "M"); q.addData(inviteLink()); q.make(); const el = $("#qr"); if (el) el.innerHTML = q.createSvgTag(5, 0);
  } catch (e) { const el = $("#qr"); if (el) el.innerHTML = '<span class="meta">Code unavailable offline. Use the link.</span>'; }
}
function joinSheet() {
  openSheet(`<div class="sheet-top"><h2>${ic("link")}Join a shared log</h2>${closeBtn}</div>
  <p class="meta" style="margin:0">Open the invite from Settings on the other phone, or paste its link here.</p>
  <div class="field"><input id="w-code" placeholder="Paste invite link or code" autocomplete="off"></div>
  <button class="btn primary block" data-act="welcome-join">${ic("link")}Join</button>`);
}
function platesSheet(w) {
  const bar = S().bar; let side = Math.max(0, (w - bar) / 2); const out = []; for (const p of [45, 35, 25, 10, 5, 2.5]) while (side >= p - 1e-9) { out.push(p); side -= p; }
  const H = { 45: 110, 35: 96, 25: 82, 10: 62, 5: 48, 2.5: 38 };
  openSheet(`<div class="sheet-top"><div><div class="eyebrow">Plate math</div><h2>${w ? fmtW(w) + " lb" : "Enter a weight"}</h2></div>${closeBtn}</div>
  <div class="field"><label for="plW">Target weight (lb)</label><input id="plW" inputmode="decimal" value="${w || ""}"></div>
  <div class="plates">${w > bar ? `<span class="barend"></span>${out.map(p => `<span class="plate" style="height:${H[p]}px">${p}</span>`).join("")}<span class="collar"></span>` : '<span class="meta">Just the bar.</span>'}</div>
  <p style="margin:0;text-align:center"><b>Each side:</b> ${out.length ? out.join(" + ") + " lb" : "nothing"}${side > .01 ? ` <span class="meta">(${fmtW(side * 2)} lb left over)</span>` : ""}</p><p class="meta" style="margin:0;text-align:center">${bar} lb bar. Change it in Settings.</p>`);
}
function finishSheet(n) {
  const one = n === 1;
  openSheet(`<div class="sheet-top"><div><div class="eyebrow">Before you finish</div><h2>${n} set${one ? " isn't" : "s aren't"} checked off</h2></div>${closeBtn}</div>
  <p class="meta" style="margin:0">${one ? "It has" : "They have"} reps or minutes filled in but no check mark, so ${one ? "it won't" : "they won't"} count toward badges or stats.</p>
  <button class="btn primary block" data-act="finish" data-mode="count">${ic("check")}Count ${one ? "it" : "them"} and finish</button>
  <button class="btn block" data-act="finish" data-mode="skip">Finish without ${one ? "it" : "them"}</button>`);
}
function summarySheet(w, how) {
  const rows = whoOf(w).map(a => { const v = volume(w, a); const prs = []; const newB = [];
    for (const [, e] of exList(w)) { const ex = EXM[e.id]; if (!workSets(e, a).length) continue;
      if (!bestBefore(a, e.id, w)) { newB.push(ex.n); continue; } const i = bestIdx(w, e, a); if (i >= 0) prs.push(ex.n + " " + lastTxt(ex, e.log[a][i])); }
    const cal = calOf(w, a);
    return `<div class="wk"><div class="who">${av(a)}<span class="t">${esc(nameOf(a))}</span></div><dl><div><dt>Sets</dt><dd class="num">${v.n}</dd></div><div><dt>${w.focus === "cardio" ? "Min" : "Lb"}</dt><dd class="num">${w.focus === "cardio" ? cardioMins(w, a) : v.v < 1e4 ? fmtN(v.v) : fmtK(v.v)}</dd></div><div><dt>PRs</dt><dd class="num">${prs.length}</dd></div></dl><div class="wk-cal">${mi("flame")}${cal == null ? `<span>Log a body weight to see calories</span>` : `<span>About <b class="num">${fmtN(cal)}</b> cal burned</span>`}</div>${newB.map(n => `<div class="pr-flag">${mi("medal")} New badge: ${esc(n)}</div>`).join("")}${prs.map(p => `<div class="pr-flag">${mi("trophy")} Best ever: ${esc(p)}</div>`).join("")}</div>`; }).join("");
  openSheet(`<div class="sheet-top"><div><div class="eyebrow">${how || "Workout complete"} · ${fmtDur(durOf(w))}</div><h1>${esc(catTitle(w))} done</h1></div>${closeBtn}</div><div class="prs">${rows}</div><p class="meta" style="margin:0">Every exercise you logged has its badge refilled.</p><a class="btn primary block" href="#badges" data-act="close">${ic("medal")}See badges</a><button class="btn ghost small block" data-act="reopen" data-id="${esc(w.id)}">${ic("repeat")}Not done yet? Keep going</button>`);
}

/* --- Workout details: type, people, place and times ---
   Opened with the pencil beside a workout's title, while it's going or after it's finished. */
const hm = ms => { const d = new Date(ms); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
const atTime = (day, t) => new Date(day + "T" + (t || "x")).getTime();
// Type menus list the ready-made workouts, then your own as "my:<id>". readType turns a choice into what's saved.
const typeKey = w => mineOf(w) ? "my:" + w.mine : w.focus || "", mineKey = k => String(k || "").startsWith("my:") && Store.moves.w[k.slice(3)] ? k.slice(3) : "";
function readType(k) { const id = mineKey(k), v = id && Store.moves.w[id], focus = v ? typeOf(v.ids) : k; return { focus, opts: Object.keys((CATS[focus] || CATS.full).opts), mine: v ? id : null, name: v ? v.n : null }; }
function focusOpts(cur) {
  const id = mineKey(cur), own = [...new Set([...myWorkouts().map(x => x[0]), ...(id ? [id] : [])])], opt = (k, n) => `<option value="${k}"${k === cur ? " selected" : ""}>${esc(n)}</option>`;
  const std = [...new Set([...PLAN_ORDER, cur])].filter(c => CATS[c]).map(c => opt(c, CATS[c].n)).join("");
  return own.length ? `<optgroup label="Ready-made">${std}</optgroup><optgroup label="Your workouts">${own.map(k => opt("my:" + k, Store.moves.w[k].n)).join("")}</optgroup>` : std;
}
const whoChips = (act, who) => `<div class="chips">${["a", "b"].map(a => `<button class="chip" data-act="${act}" data-a="${a}" aria-pressed="${who.includes(a)}">${av(a)}${esc(nameOf(a))}</button>`).join("")}</div>`;
const flip = (list, x) => (list.includes(x) ? list.filter(y => y !== x) : [...list, x].sort());
function detailsSheet(w) {
  const c = { kind: "details", wid: w.id, focus: typeKey(w), who: (w.athletes || []).slice(), where: w.where === "home" ? "home" : "gym", day: dstr(w.startedAt), time: hm(w.startedAt), mins: Math.max(1, Math.round(durOf(w) / 60000)) };
  c.was = { day: c.day, time: c.time, mins: c.mins }; openSheet(detailsHtml(c), c);
}
function detailsHtml(c) {
  const late = !!(Store.workouts[c.wid] || {}).finishedAt;
  return `<div class="sheet-top"><h2>${ic("edit")}Workout details</h2>${closeBtn}</div>
  <div class="field"><label for="wd-focus">Type</label><select id="wd-focus">${focusOpts(c.focus)}</select></div>
  <div class="field"><span class="lb">Who</span>${whoChips("wd-who", c.who)}</div>
  <div class="grid2"><div class="field"><span class="lb">Where</span>${placeSeg("wd-where", c.where, "Where it was")}</div>${late ? `<div class="field"><label for="wd-day">Date</label><input type="date" id="wd-day" value="${c.day}" max="${todayStr()}"></div>` : ""}
  <div class="field"><label for="wd-time">Started</label><input type="time" id="wd-time" value="${esc(c.time)}"></div>${late ? `<div class="field"><label for="wd-mins">Minutes</label><input id="wd-mins" inputmode="numeric" value="${esc(c.mins)}" autocomplete="off"></div>` : ""}</div>
  ${late ? `<p class="meta" style="margin:0">Calories go by how long it lasted.</p>` : ""}
  <button class="btn primary block" data-act="wd-save">${ic("check")}Save</button>`;
}
function detailsRead(c) { for (const k of ["focus", "day", "time", "mins"]) { const el = $("#wd-" + k); if (el) c[k] = el.value; } }
function detailsDraw(c) { detailsRead(c); const pan = $(".sheet-panel"), y = pan.scrollTop; $("#sheetIn").innerHTML = detailsHtml(c); pan.scrollTop = y; }
function detailsSave() {
  const c = sheetCtx, w = c && c.kind === "details" && Store.workouts[c.wid]; if (!w || !editable(w)) return closeSheet(true);
  detailsRead(c); const now = Date.now(), late = !!w.finishedAt, was = w.athletes || [], p = { where: c.where, athletes: c.who.slice() };
  if (!c.who.length) return toast("Pick who was there.");
  if (c.focus !== typeKey(w)) Object.assign(p, readType(c.focus));
  const moved = c.day !== c.was.day || c.time !== c.was.time || String(c.mins) !== String(c.was.mins);
  if (late && moved) {
    const t = atTime(c.day, c.time), mins = parseInt(c.mins, 10);
    if (!isFinite(t)) return toast("Pick a date and a start time.");
    if (!(mins >= 1 && mins <= 600)) return toast("Minutes should be between 1 and 600.");
    if (t + mins * 60e3 > now + 60e3) return toast("That would end in the future. Check the date and time.");
    Object.assign(p, { startedAt: t, finishedAt: t + mins * 60e3, date: c.day, pausedAt: null, pausedMs: 0 });
  } else if (!late && moved) {
    let t = atTime(todayStr(), c.time); if (t > now) t = atTime(shiftDay(todayStr(), -1), c.time);
    if (!isFinite(t) || now - t > 12 * 3600e3) return toast("Pick a start time in the last 12 hours.");
    // A pause can't be longer than the workout.
    Object.assign(p, { startedAt: t, date: dstr(t), pausedMs: Math.min(w.pausedMs || 0, Math.max(0, now - t)) });
    if (w.pausedAt) p.pausedAt = Math.max(w.pausedAt, t);
  }
  const add = c.who.filter(a => !was.includes(a));
  if (!late) for (const a of add) if (openWorkouts().some(x => x.id !== w.id && (x.athletes || []).includes(a))) return toast(`${nameOf(a)} already has another workout going.`);
  if (add.length) { p.ex = {}; for (const [k, e] of exList(w)) for (const a of add) if (!((e.log && e.log[a]) || []).length) (p.ex[k] = p.ex[k] || { log: {} }).log[a] = startSets(a, EXM[e.id], w.id); }
  Store.patch(w.id, p, 0); if (late) showDay(w); closeSheet(true); render(); toast("Saved");
}
// Point History at a workout: its month and day on the calendar, opened up.
function showDay(w) { const d = new Date(w.startedAt); state.calMonth = d.getFullYear() * 12 + d.getMonth(); state.calDay = dstr(w.startedAt); state.openHist = w.id; }

/* ================= Add a past workout =================
   From History: type or paste what you did (notes.js reads it) and check it over, or tick the
   exercises and fill in the sets. What's typed stays on this phone until it's saved, because an
   iPhone may reload the app while you're off copying your notes. */
const PAST = "spotme.past", PAST_MINS = [15, 20, 30, 40, 45, 50, 60, 75, 90, 120];
const pastTime = d => { if (d.time) return d.time; if (d.day !== todayStr()) return "17:00"; const t = Math.max(startOfDay(Date.now()), Date.now() - d.mins * 60e3); return hm(t - t % 300e3); };
function pastSheet(day) {
  const d = { mode: "notes", day: todayStr(), time: "", mins: 45, where: lsGet("spotme.where", "gym"), text: "", as: me(), cat: suggestCat(me()), who: ["a", "b"], ids: [], all: false, ...(lsGet(PAST, null) || {}) };
  if (day) d.day = day; if (!/^\d{4}-\d\d-\d\d$/.test(d.day) || d.day > todayStr()) d.day = todayStr();
  if (!CATS[d.cat] && !mineKey(d.cat)) d.cat = "legs"; d.ids = (d.ids || []).filter(id => EX.includes(EXM[id]));
  const c = { kind: "past", step: "form", d }; openSheet(pastHtml(c), c);
}
const pastKeep = d => lsSet(PAST, d);
function pastDraw(top) { const c = sheetCtx; if (!c || c.kind !== "past") return; const pan = $(".sheet-panel"), y = pan.scrollTop; $("#sheetIn").innerHTML = pastHtml(c); pan.scrollTop = top ? 0 : y; }
function pastHtml(c) { return c.step === "check" ? pastCheckHtml(c) : pastFormHtml(c); }
// The exercises to tick: the ones you've done most come first, then what's at hand. One of your own
// workouts starts with its moves.
function pastPicks(d) {
  const m = Store.moves.w[mineKey(d.cat)], own = m ? okIds(m).map(id => EXM[id]) : [];
  const n = e => d.who.reduce((s, a) => s + (idx()[a][e.id] ? idx()[a][e.id].count : 0), 0), ok = e => here(e, d.where) && (d.where === "home" || gymPref(e)) ? 1 : 0;
  return own.concat(catEx(m ? typeOf(m.ids) : d.cat).filter(e => !own.includes(e)).map((e, i) => ({ e, i, n: n(e), ok: ok(e) })).sort((x, y) => y.n - x.n || y.ok - x.ok || x.i - y.i).map(x => x.e));
}
function pastFormHtml(c) {
  const d = c.d; let h = `<div class="sheet-top"><h2>${ic("calendar")}Add a past workout</h2>${closeBtn}</div>
  <div class="grid2"><div class="field"><label for="pw-day">Date</label><input type="date" id="pw-day" value="${d.day}" max="${todayStr()}"></div><div class="field"><label for="pw-time">Started about</label><input type="time" id="pw-time" value="${pastTime(d)}"></div></div>
  <div class="grid2"><div class="field"><label for="pw-mins">How long</label><select id="pw-mins">${PAST_MINS.map(m => `<option value="${m}"${+d.mins === m ? " selected" : ""}>${m} min</option>`).join("")}</select></div><div class="field"><span class="lb">Where</span>${placeSeg("pw-where", d.where, "Where it was")}</div></div>
  <div class="segbar" role="group" aria-label="How to add it"><button data-act="pw-mode" data-m="notes" aria-pressed="${d.mode !== "pick"}">${ic("edit")}From notes</button><button data-act="pw-mode" data-m="pick" aria-pressed="${d.mode === "pick"}">${ic("list")}Pick moves</button></div>`;
  if (d.mode !== "pick") return h + `<div class="field"><div class="lb-row"><label for="pw-text">Type or paste what you did</label><button class="btn small ghost" data-act="pw-clear"${d.text ? "" : " hidden"}>Clear</button></div><textarea id="pw-text" rows="9" spellcheck="false" autocapitalize="sentences" placeholder="Leg press&#10;B 100x12 120x12&#10;L 50x12 60x12&#10;&#10;Calf raises&#10;Both 3x15">${esc(d.text)}</textarea></div>
  <p class="meta" style="margin:0">Name an exercise, then its sets as weight x reps. Put B or L (or a name) in front to say whose they are; sets with no name are yours. You can check it over before it's saved.</p>
  <button class="btn primary block" data-act="pw-read">${ic("next")}Next</button>`;
  const list = pastPicks(d), shown = d.all ? list : list.filter((e, i) => i < 10 || d.ids.includes(e.id));
  return h + `<div class="field"><label for="pw-cat">Type</label><select id="pw-cat">${focusOpts(d.cat)}</select></div>
  <div class="field"><span class="lb">Who</span>${whoChips("pw-who", d.who)}</div>
  <div class="field"><span class="lb">What did you do?</span><div class="lib">${shown.map(e => `<button data-act="pw-tick" data-id="${e.id}" aria-pressed="${d.ids.includes(e.id)}"><span class="tk">${ic("check")}</span><span class="tk-n"><b>${esc(e.n)}</b><span class="mu-row">${muPills(e)}</span></span></button>`).join("")}</div>${shown.length < list.length ? `<button class="btn small ghost" data-act="pw-all">Show all ${list.length}</button>` : ""}</div>
  <div class="sheet-go"><button class="btn primary block" data-act="pw-make"${d.ids.length && d.who.length ? "" : " disabled"}>${ic("next")}${d.ids.length ? `Type the sets (${d.ids.length} move${d.ids.length === 1 ? "" : "s"})` : "Tick what you did"}</button></div>`;
}
// The kind of workout a list of exercises makes: the group most of them are in, else full body.
function focusOf(ids) {
  const n = {}; ids.forEach(id => { n[EXM[id].cat] = (n[EXM[id].cat] || 0) + 1; });
  const top = Object.keys(n).sort((x, y) => n[y] - n[x])[0]; return top && PLAN_ORDER.includes(top) && n[top] * 2 > ids.length ? top : "full";
}
function pastRead(as) {
  const c = sheetCtx, d = c.d, names = {}, done = {}; if (as) { d.as = as; pastKeep(d); }
  for (const a of ["a", "b"]) { names[a] = [nameOf(a).toLowerCase(), nameOf(a)[0].toLowerCase()]; for (const id in idx()[a]) done[id] = (done[id] || 0) + idx()[a][id].count; }
  const res = readNotes(d.text, { list: EX, names, me: d.as || me(), done, says: { ...S().says, ...c.says } });
  if (!res.items.length) return toast(d.text.trim() ? "Couldn't find any sets in that. Try it like: Leg press 100x12" : "Type or paste what you did first.");
  // Switching whose sets they are keeps the ones you left out, left out.
  if (as && c.res) { const kept = c.res.items.map(x => x.said); res.items = res.items.filter(x => kept.includes(x.said)); }
  c.res = res; c.step = "check"; const ae = document.activeElement; if (ae && ae.blur) ae.blur(); pastDraw(!as);
}
// Notes with just the moves of one of your own workouts are taken for that one.
function pastFocus(c) {
  if (c.focus) return c.focus; const ids = [...new Set(c.res.items.filter(x => x.id).map(x => x.id))];
  const own = myWorkouts().find(([, v]) => { const m = okIds(v); return m.length === ids.length && m.every(id => ids.includes(id)); }); return own ? "my:" + own[0] : focusOf(ids);
}
const pastWho = c => ["a", "b"].filter(a => c.res.items.some(x => x.log[a].length));
function pastCheckHtml(c) {
  const d = c.d, r = c.res, dupe = sorted().find(w => w.finishedAt && dstr(w.startedAt) === d.day);
  const sets = (x, a) => x.log[a].map(s => { const ex = EXM[x.id] || {}, w = fromU(s.w, s.u); return (s.wu ? "warm-up " : "") + (s.r == null ? fmtSet(ex, { w, u: s.u, r: "?" }) : lastTxt(ex, { w, u: s.u, r: s.r })); }).join(", ");
  return `<div class="sheet-top"><div><div class="eyebrow">${esc(new Date(d.day + "T12:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }))} · ${d.mins} min · ${d.where === "home" ? "Home" : "Gym"}</div><h2>Does this look right?</h2></div>${closeBtn}</div>
  ${dupe ? `<div class="notice">There's already a ${esc(catTitle(dupe))} workout on this day.</div>` : ""}
  <div class="field"><label for="pw-focus">Type</label><select id="pw-focus">${focusOpts(pastFocus(c))}</select></div>
  ${r.named ? "" : `<div class="field"><span class="lb">Whose sets are these?</span>${whoChips("pw-as", (d.as || me()).split(""))}</div>`}
  <div class="rv">${r.items.map((x, i) => `<div class="rv-i${x.id ? "" : " miss"}"><div class="rv-h"><span><b>${x.id ? esc(EXM[x.id].n) : "Which exercise is this?"}</b>${x.id && x.sure ? "" : `<span class="meta">${x.id ? "Best guess for " : "You wrote "}“${esc(x.said)}”</span>`}</span><button class="btn small${x.id ? "" : " primary"}" data-act="pw-fix" data-i="${i}">${x.id ? "Change" : "Choose"}</button><button class="icon-btn" data-act="pw-rm" data-i="${i}" aria-label="Leave out ${esc(x.id ? EXM[x.id].n : x.said)}">${ic("x")}</button></div>
    ${["a", "b"].map(a => x.log[a].length ? `<button class="rv-s" data-act="pw-flip" data-i="${i}" data-a="${a}" aria-label="${esc(nameOf(a) + ": " + sets(x, a))}. Tap if these aren't ${esc(nameOf(a))}'s">${av(a)}<span class="num">${esc(sets(x, a))}</span></button>` : "").join("")}${x.note ? `<div class="meta">${esc(x.note)}</div>` : ""}</div>`).join("")}</div>
  ${r.twice ? `<p class="meta" style="margin:0">The same list was in there twice, so it's counted once.</p>` : ""}
  ${r.unread.length ? `<div class="notice"><b>Not used:</b> ${esc(r.unread.map(s => s.length > 60 ? s.slice(0, 60) + "…" : s).join(" · "))}</div>` : ""}
  <p class="meta" style="margin:0">Wrong person? Tap the face. You can also fix any set after it's saved.</p>
  <div class="sheet-go grid-go"><button class="btn" data-act="pw-back">${ic("backArrow")}Back</button><button class="btn primary" data-act="pw-save"${r.items.length ? "" : " disabled"}>${ic("check")}Save</button></div>`;
}
// Start and end from the form. One that would still be going now ends now.
function pastTimes(d) {
  const now = Date.now(), start = atTime(d.day, pastTime(d)); if (!isFinite(start)) { toast("Pick a date and a start time."); return null; }
  if (start > now - 60e3) { toast("That start time hasn't happened yet. Check the date and time."); return null; }
  return { start, end: Math.min(now, start + d.mins * 60e3) };
}
function pastCreate(d, t, focus, who, ex, extra) {
  const ty = readType(focus), id = uid("w"), w = { id, focus: ty.focus, ...(ty.mine ? { mine: ty.mine, name: ty.name } : {}), opts: ty.opts, athletes: who, where: d.where === "home" ? "home" : "gym", startedAt: t.start, finishedAt: t.end, date: d.day, ex, ...extra };
  Store.create(w); try { localStorage.removeItem(PAST); } catch (e) {} closeSheet(true); showDay(w); return w;
}
function pastSave() {
  const c = sheetCtx, d = c.d, items = c.res.items, miss = items.findIndex(x => !x.id);
  if (miss >= 0) { toast(`Choose the exercise for “${items[miss].said}”, or leave it out.`); const el = $("#sheetIn").querySelectorAll(".rv-i")[miss]; if (el) el.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
  const t = pastTimes(d); if (!t) return;
  const who = pastWho(c), focus = pastFocus(c), ex = {}; let gaps = false;
  items.forEach((x, i) => {
    const log = {}; for (const a of who) log[a] = x.log[a].map(s => { const st = { w: s.w == null ? null : fromU(s.w, s.u), r: s.r, d: s.r != null }; if (st.w != null) putU(st, s.u); if (s.wu) st.wu = true; if (st.d) st.t = t.end; else gaps = true; return st; });
    ex["e" + i] = { id: x.id, o: i, log }; if (x.note) ex["e" + i].note = x.note.slice(0, 500);
  });
  // A name you corrected is remembered, on both phones.
  const says = {}; items.forEach(x => { const k = nameWords(x.said).join(" "); if (c.says && c.says[k]) says[k] = x.id; });
  if (Object.keys(says).length) { const s = clone(S()); s.says = { ...s.says, ...says }; Store.saveSettings(s); }
  const w = pastCreate(d, t, focus, who, ex);
  if (gaps) { state.editId = w.id; go("edit"); toast("Some sets had no reps. Type those in."); } else { go("history"); toast(`Added ${catTitle(w)}, ${shortD(w.startedAt)}`); }
}
function pastMake() {
  const c = sheetCtx, d = c.d, t = pastTimes(d); if (!t) return;
  const ex = {}; d.ids.forEach((id, i) => { ex["e" + i] = newEntry(id, d.who, i, null); });
  // `past` marks one that starts out blank, so it can be dropped if nothing gets filled in.
  const w = pastCreate(d, t, d.cat, d.who.slice(), ex, { past: true }); state.editId = w.id; go("edit");
}
// Leaving a workout that was started from History and never filled in: don't keep it.
function dropBlank(id) { const w = Store.workouts[id]; if (w && w.past && w.finishedAt && !["a", "b"].some(a => volume(w, a).n)) { Store.remove(id); toast("Nothing was filled in, so that workout wasn't kept."); } }
function pastInput(t) {
  const c = sheetCtx, d = c.d, k = t.id.slice(3); if (k === "focus") { c.focus = t.value; return; }
  if (!["day", "time", "mins", "text", "cat"].includes(k)) return;
  if (k === "day" && !t.value) { t.value = d.day; return; } // the date picker's Clear button
  d[k] = k === "mins" ? +t.value : t.value; if (k === "cat") { const m = Store.moves.w[mineKey(d.cat)]; d.ids = m ? okIds(m) : []; if (m) d.who = m.who.slice(); d.all = false; } pastKeep(d);
  if (k === "text") { const b = $('[data-act="pw-clear"]'); if (b) b.hidden = !d.text; }
  else if (k === "cat") pastDraw(); else if (k !== "time" && !d.time) { const el = $("#pw-time"); if (el) el.value = pastTime(d); }
}

/* ================= Food: scanning and adding =================
   Barcodes are read on the phone (the browser's BarcodeDetector where it has one, otherwise the
   zxing-wasm build of it, fetched once from jsDelivr), then looked up in Open Food Facts, a free,
   open food database. Your own foods are checked first, so anything scanned or typed in once is
   found again, even offline. */
const BD_URL = "https://fastly.jsdelivr.net/npm/barcode-detector@3.2.3/dist/es/ponyfill.min.js";
const OFF_API = "https://world.openfoodfacts.org/api/v2/product/";
const FOOD_FORMATS = ["ean_13", "ean_8", "upc_a", "upc_e"];
let detP = null;
function detector() {
  return detP || (detP = (async () => {
    if ("BarcodeDetector" in window) { try { const f = await window.BarcodeDetector.getSupportedFormats(); if (FOOD_FORMATS.every(x => f.includes(x))) return new window.BarcodeDetector({ formats: FOOD_FORMATS }); } catch (e) {} }
    const m = await import(BD_URL); return new m.BarcodeDetector({ formats: FOOD_FORMATS });
  })().catch(e => { detP = null; throw e; }));
}
let scanS = null, scanResume = false;
const scanMsg = t => { const m = $("#scanMsg"); if (m) m.textContent = t; };
const scanOpen = () => !!(sheetCtx && sheetCtx.kind === "scan" && $("#scanV"));
async function startScan() {
  stopScan();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { scanMsg("The camera isn't available here. Take a photo or type the number instead."); return; }
  let det; try { det = await detector(); } catch (e) { scanMsg("Couldn't load the scanner. Check your connection, or type the number."); return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false }); }
  catch (e) { if (scanOpen()) scanMsg(e && e.name === "NotAllowedError" ? "Camera access is off for Spot Me. Allow it in your phone's settings, or take a photo instead." : "Couldn't start the camera. Take a photo or type the number instead."); return; }
  if (!scanOpen() || scanS) { stream.getTracks().forEach(t => t.stop()); return; }
  const v = $("#scanV"), s = scanS = { stream, on: true, t: 0 };
  v.srcObject = stream; try { await v.play(); } catch (e) {}
  scanMsg("Point the camera at the barcode");
  const loop = async () => {
    if (!s.on) return;
    try { if (v.readyState >= 2) { const hit = (await det.detect(v)).find(x => /^\d{6,14}$/.test(x.rawValue)); if (hit && s.on) { try { navigator.vibrate && navigator.vibrate(40); } catch (e) {} foodLookup(hit.rawValue, hit.format); return; } } } catch (e) {}
    if (s.on) s.t = setTimeout(loop, 150);
  };
  loop();
}
function stopScan() { const s = scanS; if (!s) return; scanS = null; s.on = false; clearTimeout(s.t); s.stream.getTracks().forEach(t => t.stop()); const v = $("#scanV"); if (v) v.srcObject = null; }
// A photo instead of the live camera (sharper up close, and works if camera access is off).
async function scanPhoto(file) {
  stopScan(); scanMsg("Reading the barcode…");
  try {
    const det = await detector(), bmp = await createImageBitmap(file);
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), cv = document.createElement("canvas");
    cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k); cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height); if (bmp.close) bmp.close();
    const hit = (await det.detect(cv)).find(x => /^\d{6,14}$/.test(x.rawValue));
    if (hit) return foodLookup(hit.rawValue, hit.format);
    scanMsg("No barcode found in that photo. Try closer, with the barcode flat and sharp, or type the number.");
  } catch (e) { scanMsg("Couldn't read that photo. Try again, or type the number."); }
}
// UPC-E (the short code on small packages) written out as the full 12-digit UPC-A.
function upcE2A(c) {
  if (!/^[01]\d{7}$/.test(c)) return null; const d = c.slice(1, 7), x = +d[5];
  const m = x <= 2 ? d.slice(0, 2) + x + "0000" + d.slice(2, 5) : x === 3 ? d.slice(0, 3) + "00000" + d.slice(3, 5) : x === 4 ? d.slice(0, 4) + "00000" + d[4] : d.slice(0, 5) + "0000" + x;
  return c[0] + m + c[7];
}
// The ways one product's code can be written: Open Food Facts files UPC-A codes as 13 digits.
function codeVariants(code, format) {
  const out = [code];
  if (code.length === 12) out.unshift("0" + code);
  if (code.length === 13 && code[0] === "0") out.push(code.slice(1));
  if (code.length === 8 && format !== "ean_8") { const a = upcE2A(code); if (a) out.push("0" + a, a); }
  return [...new Set(out)];
}
const offName = p => cleanStr(p.product_name_en || p.product_name || p.generic_name, 80);
// Nutrition per serving from an Open Food Facts product; per 100 g when there's no serving size.
function offFood(p, code) {
  const n = isObj(p.nutriments) ? p.nutriments : {}, num = v => { const x = parseFloat(v); return isFinite(x) && x >= 0 ? x : null; };
  const kcal = sfx => { const k = num(n["energy-kcal" + sfx]); if (k != null) return k; const kj = num(n["energy-kj" + sfx]) ?? num(n["energy" + sfx]); return kj == null ? null : kj / 4.184; };
  const per = sfx => ({ k: kcal(sfx), p: num(n["proteins" + sfx]), c: num(n["carbohydrates" + sfx]), f: num(n["fat" + sfx]) });
  const has = x => [x.k, x.p, x.c, x.f].some(v => v != null), mul = (v, m) => v == null ? null : v * m;
  const sq = num(p.serving_quantity), ss = cleanStr(p.serving_size, 40);
  let v = per("_serving"), s = ss || "1 serving";
  if (!has(v)) {
    const h = per("_100g"); if (!has(h)) return null;
    if (sq > 0 && sq < 2000) { const m = sq / 100; v = { k: mul(h.k, m), p: mul(h.p, m), c: mul(h.c, m), f: mul(h.f, m) }; s = ss || fmtW(r1(sq)) + " g"; }
    else { v = h; s = "100 g"; }
  }
  const P = v.p || 0, C = v.c || 0, Fa = v.f || 0, K = v.k != null ? v.k : 4 * P + 4 * C + 9 * Fa;
  if (K > 5000 || P > 500 || C > 500 || Fa > 500) return null;
  return { n: offName(p) || "Unnamed product", b: cleanStr(String(p.brands || "").split(",")[0], 60), s, k: r1(K), p: r1(P), c: r1(C), f: r1(Fa), code };
}
async function offLookup(code, format) {
  let name = "";
  for (const c of codeVariants(code, format)) {
    const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 12000); let j = null;
    try { const r = await fetch(OFF_API + c + ".json?fields=product_name,product_name_en,generic_name,brands,serving_size,serving_quantity,nutriments", { signal: ctl.signal }); if (r.ok) j = await r.json(); else if (r.status !== 404) throw new Error("HTTP " + r.status); }
    finally { clearTimeout(tm); }
    if (!j || j.status !== 1 || !isObj(j.product)) continue;
    const f = offFood(j.product, c); if (f) return { food: f };
    name = name || offName(j.product);
  }
  return { name };
}
function ownFood(code, format) { for (const c of codeVariants(code, format)) { const f = Store.foods["bc" + c]; if (f) return ["bc" + c, f]; } return null; }
async function foodLookup(raw, format) {
  stopScan();
  const code = String(raw || "").replace(/\D/g, "");
  if (code.length < 6 || code.length > 14) { scanMsg("That number doesn't look right. Check the digits under the bars."); return; }
  const own = ownFood(code, format); if (own) { foodSheet({ food: own[1], fid: own[0], q: 1, src: "mine" }); return; }
  scanMsg("Looking up " + code + "…");
  let r = null, offline = false;
  try { r = await offLookup(code, format); } catch (e) { offline = true; }
  if (!sheetCtx || sheetCtx.kind !== "scan") return; // closed while it was looking
  if (r && r.food) foodSheet({ food: r.food, fid: "bc" + r.food.code, q: 1, src: "off" });
  else manualSheet({ code, name: r && r.name, why: offline ? "offline" : "missing" });
}
function scanSheet() {
  openSheet(`<div class="sheet-top"><div><div class="eyebrow">${esc(foodFor())}</div><h2>${ic("scan")}Scan a barcode</h2></div>${closeBtn}</div>
  <div class="scan"><video id="scanV" playsinline muted autoplay></video><div class="scan-frame" aria-hidden="true"></div><p class="scan-msg" id="scanMsg" role="status">Starting the camera…</p></div>
  <div class="grid2"><label class="btn" for="scanPhoto" data-act="scan-photo">${ic("camera")}Take a photo</label><button class="btn" data-act="scan-type">${ic("edit")}Type it in</button></div>
  <input type="file" id="scanPhoto" accept="image/*" capture="environment" hidden>
  <div class="code-row" id="codeRow" hidden><div class="field"><label for="codeIn">Barcode number</label><input id="codeIn" inputmode="numeric" pattern="[0-9]*" maxlength="14" autocomplete="off" placeholder="The digits under the bars"></div><button class="btn primary block" data-act="scan-lookup">${ic("check")}Look it up</button></div>
  <p class="meta" style="margin:0">Nutrition facts come from Open Food Facts, a free food database. If it doesn't have something, copy the label in once and Spot Me remembers it.</p>`, { kind: "scan" });
  startScan();
}
// One food: pick the servings, then add it (or, for something already logged, save or remove).
function foodSheet(ctx) {
  ctx.kind = "food"; const f = ctx.food, q = ctx.q, ed = ctx.entry;
  openSheet(`<div class="sheet-top"><div><div class="eyebrow">${esc(ed ? nameOf(ed.a) + " · " + foodDayLabel(f.d) : foodFor())}</div><h2 class="food-title">${esc(f.n)}</h2>${f.b ? `<div class="meta">${esc(f.b)}</div>` : ""}</div>${closeBtn}</div>
  <div class="meta">Per ${esc(f.s || "serving")}: <b class="num">${fmtN(f.k)} cal</b> · protein ${fmtG(f.p)} g · carbs ${fmtG(f.c)} g · fat ${fmtG(f.f)} g</div>
  <div class="label">Servings</div>
  <div class="qty"><button class="btn" data-act="fq-step" data-d="-0.25" aria-label="A quarter serving less"${q <= .25 ? " disabled" : ""}>${ic("minus")}</button><b class="num">${fmtQ(q)}</b><button class="btn" data-act="fq-step" data-d="0.25" aria-label="A quarter serving more">${ic("plus")}</button></div>
  <div class="chips qchips">${[.5, 1, 1.5, 2, 3].map(v => `<button class="chip" data-act="fq-set" data-q="${v}" aria-pressed="${q === v}">${fmtQ(v)}</button>`).join("")}</div>
  <div class="food-tot"><b class="num">${fmtN(f.k * q)} cal</b><span class="meta num">Protein ${fmtG(f.p * q)} g · Carbs ${fmtG(f.c * q)} g · Fat ${fmtG(f.f * q)} g</span></div>
  ${ed ? `<div class="grid2"><button class="btn danger" data-act="food-del">${ic("trash")}Remove</button><button class="btn primary" data-act="food-save">${ic("check")}Save</button></div>` : `<button class="btn primary block" data-act="food-add">${ic("plus")}Add</button>`}
  <div class="row" style="justify-content:center"><button class="btn small ghost" data-act="food-fix">${ic("edit")}${ctx.src === "off" ? "Numbers wrong? Fix them" : "Edit the numbers"}</button>${ctx.src === "mine" ? `<button class="btn small ghost danger" data-act="food-forget">Forget this food</button>` : ""}</div>`, ctx);
}
// Typing a food in: something new, a barcode the database doesn't have, or fixing the numbers.
function manualSheet(o) {
  const f = o.food || {}, v = x => x == null ? "" : esc(String(x));
  const lead = o.why === "missing" ? `<div class="notice">Barcode ${esc(o.code)} isn't in the food database${o.name ? ` with nutrition facts (it's listed as “${esc(o.name)}”)` : ""}. Copy the numbers from the label once and it's remembered next time.</div>`
    : o.why === "offline" ? `<div class="notice">Couldn't reach the food database. Check your connection, or copy the numbers from the label.</div>` : "";
  openSheet(`<div class="sheet-top"><div><div class="eyebrow">${esc(o.entry ? nameOf(o.entry.a) + " · " + foodDayLabel(f.d) : foodFor())}</div><h2>${o.food ? "Edit the numbers" : "Add a food"}</h2></div>${closeBtn}</div>${lead}
  <div class="field"><label for="mf-n">Name</label><input id="mf-n" maxlength="80" autocomplete="off" value="${v(f.n || o.name)}" placeholder="Chicken burrito bowl"></div>
  <div class="field"><label for="mf-s">Serving size</label><input id="mf-s" maxlength="40" autocomplete="off" value="${v(f.s)}" placeholder="1 bowl, 2 tbsp (32 g)…"></div>
  <div class="grid2"><div class="field"><label for="mf-k">Calories</label><input id="mf-k" inputmode="decimal" autocomplete="off" value="${v(f.k)}"></div><div class="field"><label for="mf-p">Protein (g)</label><input id="mf-p" inputmode="decimal" autocomplete="off" value="${v(f.p)}"></div></div>
  <div class="grid2"><div class="field"><label for="mf-c">Carbs (g)</label><input id="mf-c" inputmode="decimal" autocomplete="off" value="${v(f.c)}"></div><div class="field"><label for="mf-f">Fat (g)</label><input id="mf-f" inputmode="decimal" autocomplete="off" value="${v(f.f)}"></div></div>
  <p class="meta" style="margin:0">For one serving, as on the label. Leave calories blank to work them out from protein, carbs and fat.</p>
  <button class="btn primary block" data-act="mf-save">${ic("check")}${o.entry ? "Save" : "Save and add"}</button>`, { ...o, kind: "manual" });
}
function manualSave() {
  const o = sheetCtx; if (!o || o.kind !== "manual") return;
  const val = id => numOrNull($("#" + id).value), n = cleanStr($("#mf-n").value, 80), s = cleanStr($("#mf-s").value, 40) || "1 serving";
  let k = val("mf-k"); const p = val("mf-p"), c = val("mf-c"), fa = val("mf-f");
  if (!n) { toast("Give the food a name."); return; }
  if ([k, p, c, fa].every(x => x == null)) { toast("Enter the calories, or the protein, carbs and fat."); return; }
  if (k == null) k = 4 * (p || 0) + 4 * (c || 0) + 9 * (fa || 0);
  if (!(k >= 0 && k <= 5000) || [p, c, fa].some(x => x != null && !(x >= 0 && x <= 500))) { toast("Those numbers look off. Check them against the label."); return; }
  const old = o.food || {}, code = okCode(o.code) ? String(o.code) : okCode(old.code) ? old.code : "";
  const food = { n, b: old.b || "", s, k: r1(k), p: r1(p || 0), c: r1(c || 0), f: r1(fa || 0), code };
  const fid = o.fid || (code ? "bc" + code : uid("m"));
  closeSheet(true);
  if (o.entry) {
    const { a, m, id } = o.entry; Store.updFood(a, m, id, { n: food.n, s: food.s, k: food.k, p: food.p, c: food.c, f: food.f });
    if (Store.foods[fid]) Store.saveFood(fid, { ...Store.foods[fid], ...food }); toast("Saved"); return;
  }
  addEntry(fid, food, o.q || 1);
}
// A past day gets the same time of day, so things added in a row stay in order.
const entryTime = (day, now) => day === dstr(now) ? now : new Date(day + "T" + new Date(now).toTimeString().slice(0, 8)).getTime();
// Log servings of a food on the day being viewed, and remember the food for next time.
function addEntry(fid, f, q) {
  const a = foodWho(), day = foodDay(), now = Date.now();
  const e = { d: day, t: entryTime(day, now), n: f.n, b: f.b || "", s: f.s || "", q, k: f.k, p: f.p, c: f.c, f: f.f, fid };
  if (okCode(f.code)) e.code = f.code;
  Store.addFood(a, uid("f"), e);
  Store.saveFood(fid, { n: f.n, b: f.b || "", s: f.s || "", k: f.k, p: f.p, c: f.c, f: f.f, code: okCode(f.code) ? f.code : "", t: now, u: ((Store.foods[fid] || {}).u || 0) + 1 });
  toast(`Added ${f.n}: ${fmtN(f.k * q)} cal${a !== me() ? " for " + nameOf(a) : ""}`);
}

/* ================= Plate photos (Claude) =================
   A photo of a plate goes to Claude, Anthropic's AI, with an API key pasted in once per phone (kept in
   localStorage and sent only to Anthropic). Claude lists each food it sees with a portion, calories and
   macros. You adjust or remove items, or tell Claude what it got wrong, then add them to the log as
   separate entries marked "Photo estimate". They aren't saved to Your foods. */
const AI_KEY = "spotme.aikey", AI_MODEL = "claude-opus-5-5";
const SDK_URL = "https://fastly.jsdelivr.net/npm/@anthropic-ai/sdk@1.17.0/+esm";
const aiKey = () => { const k = lsGet(AI_KEY, ""); return typeof k === "string" ? k : ""; };
const keyHint = k => k.slice(0, 7) + "…" + k.slice(-4);
let sdkP = null, Sdk = null;
// The Anthropic SDK loads the first time it's needed; the service worker keeps a copy.
function loadSdk() {
  return sdkP || (sdkP = import(SDK_URL).then(m => { const A = m.default || m.Anthropic; if (typeof A !== "function") throw new Error("no SDK"); return Sdk = A; })
    .catch(() => { sdkP = null; throw { plate: "sdk" }; }));
}
const aiClient = (A, key, timeout) => new A({ apiKey: key, dangerouslyAllowBrowser: true, timeout, maxRetries: 1 });
// Shrink the photo to the most Claude reads (2576 px on the long side, about 3.7 megapixels), as JPEG.
async function photoData(file) {
  const src = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("decode")); i.src = src; });
    const W = img.naturalWidth, H = img.naturalHeight; if (!W || !H) throw new Error("empty");
    const k = Math.min(1, 2576 / Math.max(W, H), Math.sqrt(3.7e6 / (W * H))), cv = document.createElement("canvas");
    cv.width = Math.max(1, Math.round(W * k)); cv.height = Math.max(1, Math.round(H * k));
    const g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height);
    const blob = await new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error("encode")), "image/jpeg", .85));
    const data = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1] || ""); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
    return { data, url: URL.createObjectURL(blob), w: cv.width, h: cv.height };
  } finally { URL.revokeObjectURL(src); }
}
const PLATE_SCHEMA = { type: "object", additionalProperties: false, required: ["items", "note"], properties: {
  items: { type: "array", items: { type: "object", additionalProperties: false, required: ["name", "portion", "calories", "protein_g", "carbs_g", "fat_g"], properties: {
    name: { type: "string" }, portion: { type: "string" }, calories: { type: "number" }, protein_g: { type: "number" }, carbs_g: { type: "number" }, fat_g: { type: "number" } } } },
  note: { type: "string" } } };
const PLATE_SYSTEM = `You estimate calories and macros from a photo of a meal, for a personal food log.

List each distinct food or drink you can see as its own item. For each, give a short plain name (under 40 characters), the portion pictured in everyday units ("1 cup", "6 oz", "2 slices", "1 medium"), and the calories and grams of protein, carbs and fat for that whole portion. Give one best estimate for each number, not a range.

Judge portion sizes from the plate, bowl, utensils, hands and packaging in the photo. Count cooking oil, butter, dressing and sauce that you can see or that the dish almost always has, inside the dish or as its own item. If a nutrition label is readable, use its numbers.

In note, write one short sentence on what would change the estimate most, such as a hidden sauce, the bowl size, or whether a drink is diet. If the photo shows no food or drink, return no items and say so in note.

If the person adds details or a correction, trust it over what you see.`;
const plateLine = x => `${x.n} (${x.q === 1 ? x.s : fmtQ(x.q) + " × " + x.s}), ${fmtN(x.k * x.q)} cal`;
async function plateEstimate(data, hint, prev, signal) {
  const A = await loadSdk();
  let text = "Estimate this meal.";
  if (hint) text += (prev.length ? "\n\nYour earlier estimate: " + prev.map(plateLine).join("; ") + "." : "") + "\n\nThe person who ate it says: " + hint;
  const msg = await aiClient(A, aiKey(), 90e3).beta.messages.create({
    model: AI_MODEL, max_tokens: 16000,
    // If Claude's safety check declines a photo, Anthropic retries it on the model it recommends.
    betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
    output_config: { effort: "low", format: { type: "json_schema", schema: PLATE_SCHEMA } },
    system: PLATE_SYSTEM,
    messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data } }, { type: "text", text }] }]
  }, { signal });
  if (msg.stop_reason === "refusal") throw { plate: "refusal" };
  if (msg.stop_reason === "max_tokens") throw { plate: "long" };
  // The answer is the text after the last model switch, if there was one.
  const c = msg.content || [], at = c.map(b => b.type).lastIndexOf("fallback");
  let j; try { j = JSON.parse(c.slice(at + 1).filter(b => b.type === "text").map(b => b.text).join("")); } catch (e) { throw { plate: "parse" }; }
  const items = (Array.isArray(j && j.items) ? j.items : []).map(x => isObj(x) ? { n: cleanStr(x.name, 80) || "Food", s: cleanStr(x.portion, 40) || "1 serving", k: clampN(x.calories, 0, 5000), p: r1(clampN(x.protein_g, 0, 500) || 0), c: r1(clampN(x.carbs_g, 0, 500) || 0), f: r1(clampN(x.fat_g, 0, 500) || 0), q: 1 } : null)
    .filter(x => x && x.k != null).slice(0, 20).map(x => ({ ...x, k: Math.round(x.k) }));
  return { items, note: cleanStr(j && j.note, 300) };
}
function plateErr(e) {
  const s = e && e.status, body = e && isObj(e.error) && isObj(e.error.error) ? e.error.error : {}, msg = String(body.message || (e && e.message) || "");
  if (e && e.plate === "refusal") return { text: "Claude couldn't estimate this photo. Try another photo, or add the food by hand." };
  if (e && e.plate === "long") return { text: "Claude's answer got cut off. Try again." };
  if (e && e.plate === "parse") return { text: "Claude's answer didn't come through right. Try again." };
  if (e && e.plate === "sdk") return { text: "Couldn't load the photo estimator. Check your connection and try again." };
  if (s === 401) return { key: true, text: "Anthropic didn't accept the API key saved on this phone." };
  if (s === 403) return { key: true, text: "This API key isn't allowed to use Claude. Check it at platform.claude.com." };
  if (s === 402 || body.type === "billing_error" || /credit balance/i.test(msg)) return { text: "Your Anthropic account is out of credit. Add some under Billing at platform.claude.com, then try again." };
  if (s === 429) return { text: "Your Anthropic account hit its limit for now. Wait a minute and try again." };
  if (s === 413) return { text: "That photo is too big to send. Try another one." };
  if (s >= 500) return { text: "Claude is busy right now. Try again in a minute." };
  if (s) return { text: "Claude couldn't take that photo: " + cleanStr(msg, 160) };
  if (Sdk && Sdk.APIConnectionTimeoutError && e instanceof Sdk.APIConnectionTimeoutError) return { text: "Claude took too long to answer. Try again." };
  return { text: navigator.onLine === false ? "You're offline. Connect to the internet and try again." : "Couldn't reach Claude. Check your connection and try again." };
}
let plate = null, plateTick = 0;
const plateOpen = P => !!(P && plate === P && sheetCtx && sheetCtx.plate === P);
const plateTot = list => list.reduce((s, x) => ({ k: s.k + Math.round(x.k * x.q), p: s.p + x.p * x.q, c: s.c + x.c * x.q, f: s.f + x.f * x.q }), { k: 0, p: 0, c: 0, f: 0 });
function plateStart(file) {
  if (!aiKey()) { aiKeySheet(); return; }
  loadSdk().catch(() => {}); // loads while the photo is being shrunk
  const P = plate = { busy: true, items: [], got: 0, note: "", err: "", hint: "", url: "", data: "" };
  openSheet(plateHtml(P), { kind: "plate", plate: P, onClose: () => plateEnd(P) });
  photoData(file).then(d => { if (plate !== P) { URL.revokeObjectURL(d.url); return; } Object.assign(P, d); plateRun(P); },
    () => { if (plate !== P) return; P.busy = false; P.err = "Couldn't open that photo. Try taking it again."; plateDraw(P); });
}
// Closing the sheet (or opening another) cancels Claude's answer and lets the photo go.
function plateEnd(P) { if (P.ctl) P.ctl.abort(); if (P.url) URL.revokeObjectURL(P.url); P.url = ""; if (plate === P) { plate = null; clearInterval(plateTick); } }
async function plateRun(P) {
  if (P.ctl) P.ctl.abort();
  const ctl = P.ctl = new AbortController();
  P.busy = true; P.err = ""; P.key = false; P.t0 = Date.now(); plateDraw(P);
  clearInterval(plateTick); plateTick = setInterval(() => { if (!P.busy || plate !== P) { clearInterval(plateTick); return; } const el = $("#plateT"); if (el) el.textContent = Math.round((Date.now() - P.t0) / 1000) + "s"; }, 1000);
  try { const r = await plateEstimate(P.data, P.hint, P.items, ctl.signal); if (ctl.signal.aborted) return; P.items = r.items; P.got = r.items.length; P.note = r.note; P.hint = ""; }
  catch (e) { if (ctl.signal.aborted) return; const m = plateErr(e); P.err = m.text; P.key = !!m.key; }
  P.busy = false; plateDraw(P);
}
// Redraw in place, keeping the scroll spot and anything typed in the "Something off?" box.
function plateDraw(P) {
  if (!plateOpen(P)) return;
  const hi = $("#plateHint"); if (hi) P.hint = hi.value;
  const pan = $(".sheet-panel"), st = pan.scrollTop; $("#sheetIn").innerHTML = plateHtml(P); pan.scrollTop = st;
}
function plateHtml(P) {
  const list = P.items, n = list.length, t = plateTot(list);
  let h = `<div class="sheet-top"><div><div class="eyebrow">${esc(foodFor())}</div><h2>${ic("sparkle")}Plate estimate</h2></div>${closeBtn}</div>`;
  if (P.url) h += `<img class="plate-img${P.busy || P.err ? "" : " sm"}" src="${P.url}" alt="Your plate photo">`;
  if (P.busy) return h + `<div class="plate-wait" role="status"><span class="spin" aria-hidden="true"></span><span>${P.url ? "Claude is looking at your plate…" : "Getting the photo ready…"}</span><span class="num" id="plateT"></span></div><button class="btn block" data-act="close">${ic("x")}Cancel</button>`;
  if (P.err) return h + `<div class="notice plate-err" role="alert">${esc(P.err)}</div><div class="grid2">${P.key ? `<button class="btn" data-act="ai-setup">${ic("key")}Check the key</button>` : `<label class="btn" for="platePhoto">${ic("camera")}New photo</label>`}<button class="btn primary" data-act="plate-redo"${P.data ? "" : " disabled"}>${ic("repeat")}Try again</button></div>`;
  if (n) h += `<div class="food-list">${list.map((x, i) => `<div class="plate-item"><div class="pi-top"><span class="fr-t"><span class="nm">${esc(x.n)}</span><span class="sub">${esc(x.q === 1 ? x.s : fmtQ(x.q) + " × " + x.s)}</span></span><span class="kc"><b class="num">${fmtN(x.k * x.q)}</b><span class="num">${macroTxt(x, x.q)}</span></span></div>
    <div class="pi-ctl"><button class="icon-btn" data-act="pi-step" data-i="${i}" data-d="-0.25" aria-label="Less ${esc(x.n)}"${x.q <= .25 ? " disabled" : ""}>${ic("minus")}</button><b class="num">${fmtQ(x.q)}×</b><button class="icon-btn" data-act="pi-step" data-i="${i}" data-d="0.25" aria-label="More ${esc(x.n)}">${ic("plus")}</button><button class="btn small ghost danger rm" data-act="pi-rm" data-i="${i}" aria-label="Remove ${esc(x.n)}">${ic("trash")}Remove</button></div></div>`).join("")}</div>
    <div class="food-tot"><b class="num">${fmtN(t.k)} cal</b><span class="meta num">Protein ${fmtG(t.p)} g · Carbs ${fmtG(t.c)} g · Fat ${fmtG(t.f)} g</span></div>
    ${P.note ? `<p class="plate-note">${mi("sparkle")}<span>${esc(P.note)}</span></p>` : ""}
    <button class="btn primary block" data-act="plate-add">${ic("plus")}Add ${n === 1 ? "it" : n + " items"} · ${fmtN(t.k)} cal</button>`;
  else h += P.got ? `<div class="empty"><b>Nothing left to add</b><span>You removed every item. Estimate again, or close this.</span></div>`
    : `<div class="empty"><b>No food found</b><span>${esc(P.note || "Claude didn't find any food in this photo.")}</span></div>`;
  return h + `<div class="field"><label for="plateHint">Something off? Tell Claude</label><input id="plateHint" maxlength="300" autocomplete="off" placeholder="It's brown rice, about 2 cups" value="${esc(P.hint)}"></div>
  <div class="grid2"><button class="btn" data-act="plate-redo">${ic("repeat")}Estimate again</button><label class="btn" for="platePhoto">${ic("camera")}New photo</label></div>
  <p class="meta" style="margin:0">Photo estimates can be off, most of all for oil, sauce and portion size. Each one costs a few cents on your Anthropic account.</p>`;
}
function plateAdd() {
  const P = plate; if (!plateOpen(P) || P.busy || !P.items.length) return;
  const a = foodWho(), day = foodDay(), t = entryTime(day, Date.now()), list = P.items, k = plateTot(list).k;
  list.forEach((x, i) => Store.addFood(a, uid("f"), { d: day, t: t + i, n: x.n, b: "Photo estimate", s: x.s, q: x.q, k: x.k, p: x.p, c: x.c, f: x.f, fid: "ai" }));
  closeSheet(true);
  toast(`Added ${list.length === 1 ? list[0].n : list.length + " items"}: ${fmtN(k)} cal${a !== me() ? " for " + nameOf(a) : ""}`);
}
// Setting up: the key is pasted in once per phone and checked with Anthropic (free) before it's saved.
function aiKeySheet(ctx) {
  ctx = ctx && ctx.kind === "aikey" ? ctx : { kind: "aikey" };
  const k = aiKey();
  openSheet(`<div class="sheet-top"><div><div class="eyebrow">Food · this phone</div><h2>${ic("sparkle")}Photo estimates</h2></div>${closeBtn}</div>
  <p style="margin:0">Take a photo of your plate and Claude, Anthropic's AI, lists what's on it with calories, protein, carbs and fat. You check the portions, then add it to the log.</p>
  ${k ? `<div class="notice ai-on">${ic("check")}<span>Ready on this phone (key ${esc(keyHint(k))}).</span></div><label class="btn primary block" for="platePhoto">${ic("camera")}Photo of your plate</label><h3>Change the key</h3>` : `<h3>Set it up</h3>`}
  <ol class="ai-steps">
    <li>Sign in at <a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener">platform.claude.com</a>, Anthropic's site for developers. It's a separate account from Spot Me.</li>
    <li>Add a little credit under Billing. Each photo costs about 3 to 5 cents, so $5 covers about 100 photos.</li>
    <li>Create an API key and copy it. It starts with sk-ant-.</li>
    <li>Paste it below. It's saved on this phone only, so do this once on each phone.</li>
  </ol>
  <div class="field"><label for="aiKeyIn">Anthropic API key</label><input id="aiKeyIn" class="key-in" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="sk-ant-…"></div>
  <button class="btn ${k ? "" : "primary "}block" data-act="ai-save">${ic("check")}Save key</button>
  ${!k ? "" : ctx.confirm ? `<div class="notice">Remove the key from this phone? Anthropic shows a key only once, so you'd create a new one to turn photo estimates back on.</div><div class="grid2"><button class="btn danger" data-act="ai-forget-yes">${ic("trash")}Remove</button><button class="btn" data-act="ai-forget-no">Keep it</button></div>`
    : `<button class="btn small ghost danger" data-act="ai-forget">${ic("trash")}Remove the key from this phone</button>`}
  <p class="meta" style="margin:0">Photos go to Anthropic to be read and aren't kept in Spot Me. Leave auto-reload off in your Anthropic billing, so spending can't go past the credit you add.</p>`, ctx);
}
async function aiSave() {
  const ctx = sheetCtx; if (!ctx || ctx.kind !== "aikey" || ctx.busy) return;
  const i = $("#aiKeyIn"), k = (i ? i.value : "").replace(/\s+/g, "");
  if (!/^sk-ant-[\w-]{20,}$/.test(k)) { toast(k ? "That doesn't look like an Anthropic API key. It starts with sk-ant-." : "Paste your API key first."); return; }
  const btn = $('[data-act="ai-save"]'); ctx.busy = true;
  if (btn) { btn.disabled = true; btn.innerHTML = `<span class="spin" aria-hidden="true"></span>Checking the key…`; }
  let unchecked = false;
  try { const A = await loadSdk(); await aiClient(A, k, 15e3).models.retrieve(AI_MODEL); }
  catch (e) {
    if (e && (e.status === 401 || e.status === 403)) {
      ctx.busy = false; if (btn) { btn.disabled = false; btn.innerHTML = ic("check") + "Save key"; }
      toast(e.status === 401 ? "Anthropic didn't accept that key. Copy it again from platform.claude.com." : "That key isn't allowed to use Claude. Check it at platform.claude.com.");
      return;
    }
    unchecked = true; // offline or Anthropic unreachable: save it, and the first photo checks it
  }
  ctx.busy = false; ctx.confirm = false; lsSet(AI_KEY, k); render();
  if (sheetCtx === ctx) aiKeySheet(ctx);
  toast(unchecked ? "Key saved. It couldn't be checked just now; your first photo will." : "Key saved on this phone");
}

/* ================= Playlist ideas ================= */
// Real Spotify playlists (IDs checked against Spotify on 2026-11-25). Each opens directly.
const PLAYLISTS = [
  { n: "Beast Mode", id: "37i9dQZF1DX76Wlfdnj7AP", v: "Hip hop for heavy sets" },
  { n: "Beast Mode Hip-Hop", id: "37i9dQZF1DX9oh43oAzkyx", v: "High-energy rap" },
  { n: "Workout", id: "37i9dQZF1DX70RN3TfWWJh", v: "Pop hits" },
  { n: "Power Workout", id: "37i9dQZF1DWUVpAXiEPK8P", v: "High-intensity mix" },
  { n: "Gym Hits", id: "37i9dQZF1DXdxcBWuJkbcy", v: "Made for lifting" },
  { n: "Heavy Workout", id: "37i9dQZF1DXe6bgV3TmZOL", v: "Aggressive rock and metal" },
  { n: "Energy Booster: Rock", id: "37i9dQZF1DWZVAVMhIe3pV", v: "Upbeat rock" },
  { n: "Kickass Metal", id: "37i9dQZF1DWTcqUzwhNmKv", v: "Current metal" },
  { n: "Get Turnt", id: "37i9dQZF1DWY4xHQp97fN6", v: "Trap and rap" },
  { n: "Workout Twerkout", id: "37i9dQZF1DX0HRj9P7NxeE", v: "Hip hop and R&B" },
  { n: "Locked In", id: "37i9dQZF1DWTl4y3vgJOXW", v: "Game-day hype" },
  { n: "Pumped Pop", id: "37i9dQZF1DX5gQonLbZD9s", v: "Uptempo pop" },
  { n: "Hype", id: "37i9dQZF1DX4eRPd9frC1m", v: "Trap and bass" },
  { n: "Cardio", id: "37i9dQZF1DWSJHnPb1f0X3", v: "Dance pop" },
  { n: "Walk Like A Badass", id: "37i9dQZF1DX1tyCD9QhIWF", v: "Big riffs and drums" },
  { n: "VOLUME", id: "37i9dQZF1DWWJOmJ7nRx0C", v: "New rock" },
  { n: "mint", id: "37i9dQZF1DX4dyzvuaRJ0n", v: "Dance and electronic" },
  { n: "Rock Classics", id: "37i9dQZF1DWXRqgorJj26U", v: "Classic rock" },
  { n: "Hot Country", id: "37i9dQZF1DX1lVhptIYRda", v: "Current country" },
  { n: "Baila Reggaeton", id: "37i9dQZF1DWY7IeIP1cdjF", v: "Reggaeton" },
];
function playlistSheet() {
  // Never the same one twice in a row.
  let pick; do { pick = PLAYLISTS[Math.floor(Math.random() * PLAYLISTS.length)]; } while (pick === state.lastPlaylist);
  state.lastPlaylist = pick;
  openSheet(`<div class="sheet-top"><div><div class="eyebrow">Try this playlist</div><h2>${esc(pick.n)}</h2><div class="meta">${esc(pick.v)}</div></div>${closeBtn}</div>
  <iframe class="pl-embed" src="https://open.spotify.com/embed/playlist/${pick.id}?utm_source=generator&theme=0" height="352" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" title="${esc(pick.n)} on Spotify"></iframe>
  <a class="btn primary block" href="https://open.spotify.com/playlist/${pick.id}" target="_blank" rel="noopener">${ic("ext")}Open in Spotify</a>
  <button class="btn block" data-act="playlist">${ic("shuffle")}Suggest another</button>`);
}

/* ================= Rest timer ================= */
let actx = null;
function beep() { try { if (actx) { const t = actx.currentTime; [0, .22, .44].forEach(d => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(actx.destination); g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.3, t + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d + .16); o.start(t + d); o.stop(t + d + .18); }); } } catch (e) {} try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {} }
document.addEventListener("pointerdown", () => { try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); else if (actx.state === "suspended") actx.resume(); } catch (e) {} }, { passive: true });
function startRest(sec) { state.rest = { end: Date.now() + sec * 1000, len: sec, beeped: false }; renderRest(); }
// The rest timer is saved on this phone so it survives the app reloading (iPhones often reload
// a home-screen app after you switch to Spotify and back).
let restSaved = null;
function renderRest() {
  const el = $("#rest"), r = state.rest; $("#main").classList.toggle("resting", !!r);
  const js = JSON.stringify(r); if (js !== restSaved) { restSaved = js; lsSet("spotme.rest", r); }
  if (!r) { el.hidden = true; return; }
  el.hidden = false;
  if (!el.firstChild) el.innerHTML = `<div class="bar"></div><div class="wrap">${ic("timer")}<span class="t num"></span><button data-act="rest-sub">−15</button><button data-act="rest-add">+15</button><button data-act="rest-skip">Done</button></div>`;
  const left = Math.round((r.end - Date.now()) / 1000);
  el.querySelector(".t").textContent = (left < 0 ? "+" : "") + Math.floor(Math.abs(left) / 60) + ":" + String(Math.abs(left) % 60).padStart(2, "0");
  el.classList.toggle("over", left <= 0); el.querySelector(".bar").style.width = Math.max(0, Math.min(100, (1 - left / r.len) * 100)) + "%";
  if (left <= 0 && !r.beeped) { r.beeped = true; beep(); }
  if (left < -120) { state.rest = null; renderRest(); }
}
/* ================= Warm-up walk ================= */
// Optional countdown shown at the top of each new workout. Kept on this phone only.
// warm = { id: workout id, len: seconds, end: ms when running, rem: seconds left when paused, done }
let warm = lsGet("spotme.warm", null);
const saveWarm = () => lsSet("spotme.warm", warm);
function warmFor(w) { if (!warm || warm.id !== w.id) { warm = { id: w.id, len: 300, end: null, rem: null, done: Date.now() - w.startedAt > 30 * 60e3 }; saveWarm(); } return warm; }
const warmLeft = () => Math.max(0, warm.end ? Math.ceil((warm.end - Date.now()) / 1000) : (warm.rem != null ? warm.rem : warm.len));
const mmss = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
function warmCard(w) {
  const x = warmFor(w); if (x.done || (!x.end && lastDone(w))) return "";
  const running = !!x.end, started = running || x.rem != null;
  return `<div class="warm" id="warm"><div class="warm-h"><span class="warm-ic">${ic("timer")}</span><div><div class="eyebrow">Optional warm-up</div><b>Warm-up walk</b></div><button class="icon-btn" data-act="warm-x" aria-label="Skip warm-up">${ic("x")}</button></div>
  <div class="warm-row"><button class="btn small" data-act="warm-adj" data-d="-60" aria-label="One minute less">${ic("minus")}1 min</button><span class="warm-t num" id="warmT">${mmss(warmLeft())}</span><button class="btn small" data-act="warm-adj" data-d="60" aria-label="One minute more">${ic("plus")}1 min</button></div>
  <div class="warm-row">${running ? `<button class="btn block" data-act="warm-pause">${ic("pause")}Pause</button>` : `<button class="btn primary block" data-act="warm-go">${ic("play")}${started ? "Resume" : "Start walk"}</button>`}<button class="btn ghost" data-act="warm-x">${started ? "Cancel" : "Skip"}</button></div></div>`;
}
function warmTick() {
  if (!warm || !warm.end || warm.done) return;
  const el = $("#warmT"); if (el) el.textContent = mmss(warmLeft());
  if (Date.now() >= warm.end) { warm.done = true; warm.end = null; saveWarm(); beep(); toast("Warm-up done. Time to lift!"); render(); }
}
function warmAct(act, d) {
  if (!warm) return;
  if (act === "warm-go") { warm.end = Date.now() + warmLeft() * 1000; warm.rem = null; }
  else if (act === "warm-pause") { warm.rem = warmLeft(); warm.end = null; }
  else if (act === "warm-x") warm.done = true;
  else if (act === "warm-adj") {
    if (warm.end) { warm.end = Math.max(Date.now() + 1000, warm.end + d * 1000); }
    else if (warm.rem != null) warm.rem = Math.max(60, Math.min(3600, warm.rem + d));
    else warm.len = Math.max(60, Math.min(3600, warm.len + d));
  }
  saveWarm(); render();
}

function tick() { warmTick(); document.querySelectorAll("[data-elapsed]").forEach(el => { const ms = (el.dataset.paused ? +el.dataset.paused : Date.now()) - +el.dataset.elapsed, m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60; el.textContent = m >= 60 ? Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0") + ":" + String(s).padStart(2, "0") : m + ":" + String(s).padStart(2, "0"); }); if (state.rest) renderRest(); if (drawnDay && drawnDay !== todayStr()) scheduleRender(); /* past midnight: "today" and the week move on */ }
setInterval(tick, 1000);
/* The screen stays on while you're on your own workout. The phone drops that whenever the app leaves
   the screen, so it's asked for again on the way back and with the next tap, and it's let go when
   the workout is paused or an hour goes by without a tap. */
let wakeLock = null, wakeBusy = false;
function wantAwake() { const w = document.visibilityState === "visible" && route() === "workout" && activeWorkout(); return !!w && !w.pausedAt && (w.athletes || []).includes(me()) && Date.now() - lastTap < 3600e3; }
async function keepAwake() {
  const on = wantAwake(); if (wakeBusy || on === !!wakeLock || !navigator.wakeLock) return; wakeBusy = true;
  try { if (on) { const l = await navigator.wakeLock.request("screen"); wakeLock = l; l.addEventListener("release", () => { if (wakeLock === l) wakeLock = null; }); } else { const l = wakeLock; wakeLock = null; await l.release(); } } catch (e) {}
  wakeBusy = false;
}
document.addEventListener("click", () => setTimeout(keepAwake, 50)); setInterval(keepAwake, 60e3);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") keepAwake(); if (document.visibilityState === "hidden") Store.flushAll();
  // The camera stops while the app is in the background and picks up again on return.
  if (document.visibilityState === "hidden" && scanS) { stopScan(); scanResume = true; }
  else if (document.visibilityState === "visible" && scanResume) { scanResume = false; if (scanOpen()) startScan(); } });

/* ================= Actions ================= */
const logOf = (w, k, a) => clone((w.ex[k].log && w.ex[k].log[a]) || []);
const hasLogged = e => !!e && Object.values(e.log || {}).some(l => (l || []).some(s => s && s.d));
const setLog = (w, k, a, arr, delay) => Store.patch(w.id, { ex: { [k]: { log: { [a]: arr } } } }, delay);
// The rows an exercise starts with: last time's sets one by one, warm-ups too, so a climb like
// 90, 110, 130 comes back the way it was. When it's time to go up, only the sets at the top weight
// change. There are at least as many sets as the goal asks for.
function startSets(a, ex, skipId) {
  const t = target(ex, a), s = suggest(a, ex, skipId), lp = lastPerf(a, ex.id, skipId);
  const row = (w, u, wu) => { const st = { w: blank(w) ? null : w, r: null, d: false }; if (st.w != null) putU(st, u); if (wu) st.wu = true; return st; };
  // What goes up is the heaviest sets, or for cardio the longest one.
  const top = lp && !ex.cardio ? Math.max(0, ...lp.sets.map(x => +x.w || 0)) : 0, long = lp && ex.cardio ? Math.max(...lp.sets.map(x => +x.r || 0)) : -1;
  const rows = lp ? lp.all.map(x => !x.wu && (top ? near(x.w, top) : +x.r === long) ? row(s.w, s.u) : row(x.w, x.u, x.wu)) : [], work = rows.filter(x => !x.wu);
  for (let i = work.length; i < t.sets; i++) rows.push(work.length ? { ...work[work.length - 1] } : row(null));
  return rows;
}
const setsOn = e => ["a", "b"].reduce((n, a) => n + ((e.log && e.log[a]) || []).filter(s => s && s.d).length, 0), setsTxt = n => `${n} set${n === 1 ? " is" : "s are"}`;
// The change that takes a change back, except for sets logged since. Nothing in a workout is ever deleted, so an
// exercise it added is marked removed.
function undoOf(p, was, now) {
  const out = {}; for (const k in p) if (k !== "ex") out[k] = was[k] === undefined ? null : clone(was[k]);
  if (p.ex) out.ex = {}; for (const k in p.ex || {}) {
    const e = (was.ex || {})[k], x = out.ex[k] = {}; if (!e) { x.removed = Date.now(); continue; }
    for (const f in p.ex[k]) {
      if (f !== "log") { x[f] = f === "removed" ? e.removed || false : clone(e[f] === undefined ? null : e[f]); continue; }
      if (setsOn(((now || {}).ex || {})[k] || {}) > setsOn(e)) continue;
      x.log = {}; for (const a in p.ex[k].log) x.log[a] = clone((e.log || {})[a] || []);
    }
  }
  return out;
}
// Changes the exercises of a workout that's going, and says so with an Undo.
function change(wid, p, msg, show) {
  const was = clone(Store.workouts[wid]); if (state.pad && state.pad.w === wid) state.pad = null;
  Store.patch(wid, p, 250); render(); toast(msg, () => { Store.patch(wid, undoOf(p, was, Store.workouts[wid]), 250); render(); });
  if (show) showEx(show);
}
const showEx = k => setTimeout(() => { const el = document.getElementById("ex-" + k); if (el) glide(() => el.scrollIntoView({ behavior: "smooth", block: "center" })); }, 60);
// Swap one exercise for another while a workout is going. One that's further down trades places with it. Logged sets
// are never thrown away: if it has any, either it was the other exercise all along, or that one comes next (how).
function swapTo(wid, k, id, how) {
  const w = Store.workouts[wid], e = w && !w.finishedAt && (w.ex || {})[k]; if (!e || isOut(e) || e.id === id) return;
  const list = exList(w), at = list.findIndex(([x]) => x === k), j = list.findIndex(([, v]) => v.id === id), there = j < 0 ? null : list[j], n = EXM[id].n, old = EXM[e.id].n, sets = setsOn(e);
  const ordered = (keys, more) => { const ex = { ...more }; keys.forEach((x, i) => { ex[x] = { ...ex[x], o: i }; }); return { ex }; }, keys = list.map(([x]) => x);
  if (sets && !how) {
    const ctx = { kind: "was", wid, k, id }, logged = there && hasLogged(there[1]);
    return openSheet(`<div class="sheet-top"><div><div class="eyebrow">${esc(old)} · ${sets} set${sets === 1 ? "" : "s"} logged</div><h2>Swap to ${esc(n)}</h2></div>${closeBtn}</div>
    <button class="btn block two" data-act="was" data-how="was"><b>It was ${esc(n)} all along</b><span>${sets === 1 ? "That set moves" : `Those ${sets} sets move`} to ${esc(n)}.</span></button>
    ${logged ? "" : `<button class="btn block two" data-act="was" data-how="next"><b>I'm doing ${esc(n)} next</b><span>${esc(old)} keeps ${sets === 1 ? "its set" : "its sets"}.</span></button>`}`, ctx);
  }
  if (how === "was") return change(wid, { ex: { [k]: { id }, ...(there && !hasLogged(there[1]) ? { [there[0]]: { removed: Date.now() } } : {}) } }, `${sets === 1 ? "That set is" : `Those ${sets} sets are`} on ${n} now.`);
  if (there && hasLogged(there[1])) { toast(`You've already logged sets on ${n}. It's further ${j < at ? "up" : "down"}.`); return showEx(there[0]); }
  if (how === "next") {
    const key = there ? there[0] : "e" + Date.now().toString(36), rest = keys.filter(x => x !== key); rest.splice(rest.indexOf(k) + 1, 0, key);
    return change(wid, ordered(rest, there ? {} : { [key]: newEntry(id, w.athletes, 0, wid) }), `${n} is next.`, key);
  }
  if (there) { [keys[at], keys[j]] = [keys[j], keys[at]]; return change(wid, ordered(keys), `${n} and ${old} traded places.`); }
  change(wid, { ex: { [k]: { id, log: newEntry(id, w.athletes, 0, wid).log } } }, `${n} instead of ${old}.`);
}
function newEntry(exId, ath, o, woId) { const log = {}; for (const a of ath) log[a] = startSets(a, EXM[exId], woId); return { id: exId, o, log }; }
// (One of your own workouts keeps its moves, whatever else is changed.)
function rebuildPlan() { const p = state.plan; if (!p.mine) { p.items = buildPlan(p); p.mod = 0; p.no = []; savePrefs(p); } savePlan(); render(); }
const savePrefs = p => lsSet("spotme.prefs." + p.cat, { opts: p.opts, eqs: p.eqs, n: p.n, athletes: p.athletes });
// My workout that's already going, for the plan's moves to go into. One left open and forgotten has to be finished
// first, unless nothing was logged in it.
function intoOf(p) { const w = activeWorkout(); return w && p.athletes.includes(me()) && (w.athletes || []).includes(me()) && (!forgotten(w) || !lastDone(w)) ? w : null; }
// Above a plan, when a workout is going already: what the button below will do.
function busyNote(p) {
  const w = activeWorkout(); if (!w || !(w.athletes || []).includes(me())) return "";
  const n = exList(w).reduce((s, [, e]) => s + setsOn(e), 0), into = intoOf(p), when = dstr(w.startedAt) === todayStr() ? "at " + fmtTime(w.startedAt) : agoText(w.startedAt);
  return `<div class="busy"><div><b>${esc(catTitle(w))} is ${into ? "already going" : "still open"}.</b> <span>Started ${when}, ${n ? `${n} set${n === 1 ? "" : "s"} logged` : "nothing logged yet"}. ${into ? n ? "What you've logged stays, and the rest of it becomes these moves." : "It gets these moves instead of the ones it has." : "Finish it before you start another."}</span></div>
  <div class="row">${into || !n ? "" : `<button class="btn small" data-act="finish">${ic("flag")}Finish it</button>`}<a class="btn small" href="#workout">${ic("play")}Back to it</a></div></div>`;
}
// The plan's moves go into the workout that's going. Exercises with sets logged stay, first and in the order they
// were in; the rest of it becomes the plan's, in the plan's order. What was typed on one that's in both is kept.
function planInto(w, p) {
  const was = clone(w), list = exList(w), kept = list.filter(([, e]) => hasLogged(e)), rest = list.filter(([, e]) => !hasLogged(e)), ex = {}, stamp = "e" + Date.now().toString(36);
  const ath = ["a", "b"].filter(a => p.athletes.includes(a) || kept.some(([, e]) => ((e.log || {})[a] || []).some(s => s && s.d))); let o = 0;
  const rows = e => { const log = {}; for (const a of ath) if (!((e.log || {})[a] || []).length) log[a] = startSets(a, EXM[e.id], w.id); return Object.keys(log).length ? { log } : {}; }; // for someone who wasn't in it
  for (const [k, e] of kept) ex[k] = { o: o++, ...rows(e) };
  for (const id of p.items) {
    if (!EXM[id] || kept.some(([, e]) => e.id === id)) continue;
    const i = rest.findIndex(([, e]) => e.id === id), key = i < 0 ? stamp + o : rest[i][0];
    ex[key] = i < 0 ? newEntry(id, ath, o, w.id) : { o, ...rows(rest.splice(i, 1)[0][1]) }; o++;
  }
  for (const [k] of rest) ex[k] = { removed: Date.now() };
  const c = { athletes: ath, ex }; if (!kept.length) Object.assign(c, { focus: p.cat, opts: p.opts, where: p.where === "home" ? "home" : "gym" }, w.mine || p.mine ? { mine: p.mine || null, name: mineOf(p) ? mineOf(p).n : null } : {});
  if (!kept.length && forgotten(w)) Object.assign(c, { startedAt: Date.now(), date: dstr(Date.now()), pausedAt: null, pausedMs: 0 }); // opened hours ago and never used
  state.plan = null; savePlan(); if (state.pad) state.pad = null; delete spots.workout; Store.patch(w.id, c, 0); go("workout");
  toast("Your workout has these moves now.", () => { Store.patch(w.id, undoOf(c, was, Store.workouts[w.id]), 0); render(); });
}
function startWorkout() {
  const p = state.plan; if (!p || !p.items.length || !p.athletes.length) return;
  // Only a workout that already has one of these people in it blocks a new one. My own takes the plan's moves instead.
  const into = intoOf(p), clash = openWorkouts().find(x => x !== into && (x.athletes || []).some(a => p.athletes.includes(a)));
  if (clash) {
    const who = (clash.athletes || []).filter(a => p.athletes.includes(a)), names = who.map(nameOf).join(" and ");
    return toast(who.includes(me()) ? "Finish or discard your workout in progress first." : `${names} already ${who.length > 1 ? "have" : "has"} a workout going. Take ${names} off this plan, or finish that workout first.`);
  }
  if (into) return planInto(into, p);
  const id = uid("w"), ex = {}; p.items.forEach((exId, i) => { ex["e" + i] = newEntry(exId, p.athletes, i, id); });
  Store.create({ id, focus: p.cat, ...(mineOf(p) ? { mine: p.mine, name: mineOf(p).n } : {}), opts: p.opts, athletes: p.athletes.slice(), where: p.where === "home" ? "home" : "gym", startedAt: Date.now(), finishedAt: null, date: dstr(Date.now()), ex });
  state.plan = null; savePlan(); go("workout");
}
// Exercises that make no sense without a weight.
const takesWeight = ex => !ex.bw && !ex.time && !ex.cardio && ["barbell", "dumbbell", "machine", "cable", "other"].includes(ex.eq);
// Fixing a finished workout: a set with reps typed in counts, one without doesn't. There's no check
// mark to remember, and it's timed at the workout's finish.
function lateDone(w, st) { st.d = st.r != null; if (st.d) st.t = st.t || w.finishedAt; else delete st.t; }
// Check a set off (or back on). A working set starts the rest timer; the pad closes.
function doneSet(w, k, a, i) {
  const log = logOf(w, k, a), st = log[i]; if (!st) return;
  const late = !!w.finishedAt, e = w.ex[k], ex = EXM[e.id];
  if (!st.d) {
    // A missing weight or number of reps is filled in from last time, or asked for when there's nothing to go by.
    if (st.r == null && !late) st.r = fillReps(lastPerf(a, e.id, w.id), log, i);
    const ask = blank(st.w) && takesWeight(ex) ? "w" : st.r == null ? "r" : "";
    if (ask) {
      const pd = state.pad; if (!pd || pd.k !== k || pd.a !== a || pd.i !== i || pd.f !== ask) openPad(w, k, a, i, ask);
      toast(`Type the ${ask === "w" ? "weight" : unitName(unitOf(target(ex, a))).toLowerCase()} first.`); return;
    }
  }
  st.d = !st.d; if (st.d) st.t = late ? w.finishedAt : Date.now(); else delete st.t;
  if (st.d) {
    if (log[i + 1] && log[i + 1].w == null && st.w != null) { log[i + 1].w = st.w; putU(log[i + 1], st.u); }
    if (!st.wu && !ex.cardio && !late) startRest(S().rest);
  }
  state.pad = null; setLog(w, k, a, log, 250);
  const pr = st.d && !late && bestIdx(w, e, a) === i;
  if (pr) toast(`Personal best for ${nameOf(a)}! ${ex.n} ${lastTxt(ex, st)}`);
  if (st.d) try { navigator.vibrate && navigator.vibrate(pr ? [30, 60, 30, 60, 90] : 30); } catch (err) {}
  render();
}

/* --- Number pad actions --- */
const blank = v => v == null || v === "";
const near = (x, y) => blank(x) ? blank(y) : !blank(y) && Math.abs(+x - +y) < .01;
function openPad(w, k, a, i, f) {
  const e = w.ex[k], ex = e && EXM[e.id], log = (e && e.log && e.log[a]) || [], st = log[i]; if (!ex || !st) return;
  const v = f === "r" ? (st.r == null ? "" : String(st.r)) : blank(st.w) ? "" : ex.cardio ? String(+st.w) : fmtU(st.w, setU(ex, st));
  // Later sets, not done yet, at this set's weight follow it as it changes.
  const casc = f === "w" ? log.map((s, j) => j > i && s && !s.d && near(s.w, st.w) ? j : -1).filter(j => j >= 0) : [];
  state.pad = { kind: "set", w: w.id, k, a, i, f, v, fresh: true, typed: false, casc };
  state.confirmFinish = false; render(); showPad();
}
function padClose() { state.pad = null; render(); }
function padKey(key) {
  const pd = state.pad, c = padCtx(pd); if (!c) return padClose();
  let v = pd.fresh ? "" : pd.v;
  if (key === "bs") v = v.slice(0, -1);
  else if (key === ".") { if (!c.dec || v.includes(".")) return; v = (v || "0") + "."; }
  else { v = v === "0" ? key : v + key; if (/\.\d{3}/.test(v) || v.replace(".", "").length > (pd.kind === "set" && pd.f === "r" ? 3 : 5)) return; }
  pd.v = v; pd.fresh = false; pd.typed = true; padApply();
}
function padStep(s) {
  const pd = state.pad, c = padCtx(pd); if (!c) return padClose();
  let cur = parseFloat(pd.v);
  // From an empty reps box, count from the number it's showing in gray.
  if (!isFinite(cur)) { cur = 0; if (pd.kind === "set" && pd.f === "r") { const g = rowHint(c.w, c.e, pd.a, pd.i).ghost; cur = g != null ? +g : c.t.lo; } }
  const n = Math.max(0, r2(cur + s));
  pd.v = n > 0 ? String(n) : ""; pd.fresh = true; pd.typed = true; padApply();
}
// Each key saves at once (sets go to the shared log; a body weight waits for Save).
function padApply() {
  const pd = state.pad;
  if (pd.kind === "set") {
    const c = padCtx(pd); if (!c) return padClose();
    const log = logOf(c.w, pd.k, pd.a), n = pd.v === "" || pd.v === "." ? null : parseFloat(pd.v);
    if (pd.f === "r") { const st = log[pd.i]; st.r = n > 0 ? n : null; if (c.w.finishedAt) lateDone(c.w, st); }
    else { const val = c.ex.cardio ? n : fromU(n, c.u); log[pd.i].w = val; for (const j of pd.casc) if (log[j] && !log[j].d) { log[j].w = val; if (!c.ex.cardio) putU(log[j], c.u); } }
    setLog(c.w, pd.k, pd.a, log, 600);
  }
  padPaint();
}
// Redraw just the fields being typed into and the pad's header, not the whole page.
function padPaint() {
  const pd = state.pad, c = padCtx(pd); if (!c) return;
  if (pd.kind === "bw") { const el = $("#pad-v"); if (el) el.innerHTML = padVal(pd); }
  else { const log = (c.e.log && c.e.log[pd.a]) || []; for (const j of [pd.i, ...(pd.f === "w" ? pd.casc : [])]) { const el = document.getElementById(`f-${pd.f}-${pd.k}-${pd.a}-${j}`); if (el && log[j]) el.innerHTML = fldInner(c.ex, log[j], pd.f, c.t, j === pd.i ? pd : null, pd.f === "r" ? rowHint(c.w, c.e, pd.a, j) : null); } }
  const alt = $("#pad-alt"); if (alt) alt.textContent = padAlt(pd, c);
}
function padNext() { const pd = state.pad, c = padCtx(pd); if (!c || pd.kind !== "set") return padClose(); state.pad = { ...pd, f: "r", v: c.st.r == null ? "" : String(c.st.r), fresh: true, typed: false, casc: [] }; render(); showPad(); }
function padLog() { const pd = state.pad, c = padCtx(pd); if (!c || pd.kind !== "set" || c.st.d) return padClose(); doneSet(c.w, pd.k, pd.a, pd.i); }
// lb/kg picks the unit you type in; both are always shown. A number you just typed keeps its
// digits (you typed what the machine or scale says); anything filled in for you is the same weight
// in the other unit. The unit is saved on the set (and the sets following it); new sets start in lb.
// Body weight units are per person.
function padUnit(u) {
  const pd = state.pad, c = padCtx(pd); if (!c) return;
  if (pd.kind === "bw") {
    if (pd.u === u) return;
    if (!pd.typed && pd.v !== "") pd.v = String(r1(u === "kg" ? +pd.v / LB : +pd.v * LB));
    pd.u = u; pd.fresh = true;
    const s = clone(S()); s.bwUnit = { ...s.bwUnit, [pd.a]: u };
    Store.saveSettings(s); return;
  }
  if (pd.f !== "w" || c.ex.cardio || c.u === u) return;
  const log = logOf(c.w, pd.k, pd.a);
  for (const j of [pd.i, ...pd.casc]) {
    const s = log[j]; if (!s || (j !== pd.i && s.d)) continue;
    if (pd.typed && !blank(s.w)) s.w = fromU(toU(s.w, c.u), u);
    putU(s, u);
  }
  setLog(c.w, pd.k, pd.a, log, 250);
  if (!pd.typed) pd.v = blank(c.st.w) ? "" : fmtU(c.st.w, u);
  pd.fresh = true; render(); showPad();
}
// Scroll so the set being typed and the whole pad sit above the bottom bars.
function showPad() {
  requestAnimationFrame(() => {
    const pad = $("#pad"); if (!pad) return;
    const prev = pad.previousElementSibling, row = prev && prev.classList.contains("set") ? prev : pad;
    let limit = VV ? VV.height + VV.offsetTop : innerHeight;
    document.querySelectorAll(".actionbar, #rest:not([hidden]), .tabs").forEach(el => { const r = el.getBoundingClientRect(); if (r.height && r.top > 0 && r.top < limit) limit = r.top; });
    const tog = $(".who-tog"), minTop = Math.max(topInset(), tog ? tog.getBoundingClientRect().bottom : 0) + 8;
    const top = row.getBoundingClientRect().top, bottom = pad.getBoundingClientRect().bottom;
    let dy = Math.max(0, bottom - (limit - 8)); if (top - dy < minTop) dy = top - minTop;
    if (Math.abs(dy) > 2) glide(() => window.scrollBy({ top: dy, behavior: "smooth" }));
  });
}
function bwOpen(a) {
  const u = bwU(a), last = Object.entries(Store.body[a] || {}).sort((x, y) => x[0] < y[0] ? 1 : -1)[0];
  state.pad = { kind: "bw", a, u, v: last ? String(r1(u === "kg" ? last[1].w / LB : last[1].w)) : "", fresh: true, typed: false };
  render(); showPad();
}
function bwSave() {
  const pd = state.pad; if (!pd || pd.kind !== "bw") return;
  const n = parseFloat(pd.v), lb = pd.u === "kg" ? n * LB : n;
  if (!(lb >= 50 && lb <= 700)) { toast(pd.u === "kg" ? "Enter a weight between 23 and 317 kg." : "Enter a weight between 50 and 700 lb."); return; }
  const now = Date.now(); state.pad = null;
  Store.setBody(pd.a, dstr(now), { t: now, w: Math.round(lb * 1000) / 1000 });
  render(); toast(`Saved ${nameOf(pd.a)}: ${fmtW(r1(n))} ${pd.u}`);
}
function parseJoin(v) { const m = String(v || "").match(/join=([A-Za-z0-9]{20,})/) || String(v || "").trim().match(/^([A-Za-z0-9]{20,})$/); return m ? m[1] : null; }

document.addEventListener("click", ev => {
  holdTill = 0; // the tap has landed
  const b = ev.target.closest("[data-act]"); if (!b) return;
  const act = b.dataset.act, w = curWo(), p = state.plan;
  switch (act) {
    case "close": closeSheet(); break;
    case "view": state.view = b.dataset.a; render(); break;
    case "settings": settingsSheet(); break;
    case "warm-go": case "warm-pause": case "warm-x": case "warm-adj": warmAct(act, +b.dataset.d || 0); break;
    case "where": lsSet("spotme.where", b.dataset.w); if (p) { p.where = b.dataset.w; p.force = []; rebuildPlan(); } else render(); break;
    case "cat": state.plan = newPlan(b.dataset.c); savePlan(); go("plan"); break;
    case "plan-with": { const e = EXM[b.dataset.id]; closeSheet(); if (openWorkouts().some(x => (x.athletes || []).includes(me()))) { toast("Finish the current workout first."); break; } state.plan = newPlan(e.cat, e.id); savePlan(); go("plan"); break; }
    case "cancel-plan": go("train"); break;
    case "p-opt": { const k = b.dataset.k; if (p.opts.includes(k)) { if (p.opts.length > 1) p.opts = p.opts.filter(x => x !== k); else { toast("Pick at least one focus."); break; } } else p.opts.push(k); p.force = []; rebuildPlan(); break; }
    case "p-eq": { const k = b.dataset.k; if (p.eqs.includes(k)) { if (p.eqs.length > 1) p.eqs = p.eqs.filter(x => x !== k); else { toast("Pick at least one type of equipment."); break; } } else p.eqs.push(k); p.force = []; rebuildPlan(); break; }
    case "p-n": { p.n = +b.dataset.n; if (!p.mod || p.mine) { rebuildPlan(); break; }
      // You've changed it by hand, so what's there stays: it only gets longer, or is cut short.
      const more = buildPlan({ ...p, n: p.n + p.items.length + (p.no || []).length }).filter(id => !p.items.includes(id) && !(p.no || []).includes(id));
      p.items = [...p.items, ...more].slice(0, p.n); savePrefs(p); savePlan(); render(); break; }
    case "p-who": { const a = b.dataset.a; p.athletes = p.athletes.includes(a) ? p.athletes.filter(x => x !== a) : [...p.athletes, a].sort(); if (!p.mine) savePrefs(p); savePlan(); render(); break; }
    case "p-shuffle": p.salt = (p.salt || 0) + 1; p.force = []; rebuildPlan(); break;
    case "p-rm": p.no = [...(p.no || []), ...p.items.splice(+b.dataset.i, 1)]; p.mod = 1; savePlan(); render(); break;
    case "ord": if (b.dataset.src === "plan") { if (p) orderSheet({ src: "plan", cur: p.items[+b.dataset.i] }); } else if (w) orderSheet({ src: "wo", wid: w.id, cur: b.dataset.k }); break;
    case "ord-mv": { const c = sheetCtx; if (c && c.kind === "order") orderMove(c, +b.dataset.i, +b.dataset.i + +b.dataset.d); break; }
    case "p-swap": { const cur = p.items[+b.dataset.i]; pickSheet("Swap " + EXM[cur].n, alternatives(cur, p.items, p.where).map(e => e.id), id => {
      const i = p.items.indexOf(cur), j = p.items.indexOf(id); if (i < 0 || i === j) return;
      p.items[i] = id; if (j >= 0) p.items[j] = cur; else p.no = [...(p.no || []).filter(x => x !== id), cur];
      p.mod = 1; savePlan(); render(); if (j >= 0) toast(`${EXM[id].n} and ${EXM[cur].n} traded places.`); }, { later: p.items.filter(x => x !== cur), where: p.where, cat: EXM[cur].cat }); break; }
    case "p-add": pickSheet("Add an exercise", null, id => { if (!p.items.includes(id)) p.items.push(id); p.mod = 1; savePlan(); render(); }, { cat: CAT_ORDER.includes(p.cat) ? p.cat : "", where: p.where }); break;
    // Your own workouts
    case "mine": if (Store.moves.w[b.dataset.id]) { state.plan = minePlan(b.dataset.id); savePlan(); go("plan"); } break;
    case "rt-new": workoutSheet({ who: ["a", "b"], where: lsGet("spotme.where", "gym") }); break;
    case "rt-edit": workoutSheet({ id: b.dataset.id }); break;
    case "rt-plan": if (p) workoutSheet({ ids: p.items, who: p.athletes, where: p.where, from: "plan" }); break;
    case "rt-hist": { const x = Store.workouts[b.dataset.id]; if (x) workoutSheet({ ids: didIn(x), who: whoOf(x), where: x.where }); break; }
    case "rt-keep": { const v = mineOf(p); if (!v) break; Store.saveMove("w", p.mine, { ...v, ids: p.items, who: p.athletes.length ? p.athletes : v.who, where: p.where }); p.cat = typeOf(p.items); savePlan(); render(); toast(`Saved. ${v.n} stays this way.`); break; }
    case "rt-who": case "rt-where": case "rt-x": { const c = sheetCtx; if (!c || c.kind !== "rt") break; if (act === "rt-who") { c.whoSet = true; c.v.who = flip(c.v.who, b.dataset.a); } else if (act === "rt-where") c.v.where = b.dataset.w; else c.v.ids = c.v.ids.filter(x => x !== b.dataset.id); rtDraw(c); break; }
    case "rt-add": if (sheetCtx && sheetCtx.kind === "rt") rtAdd(sheetCtx); break;
    case "rt-save": rtSave(); break;
    case "rt-rm": if (sheetCtx && sheetCtx.kind === "rt") rtRemove(sheetCtx.id); break;
    case "tick": { const c = sheetCtx; if (!c || !c.many) break; const i = c.many.indexOf(b.dataset.id); if (i >= 0) c.many.splice(i, 1); else c.many.push(b.dataset.id); manyDraw(); break; }
    // Your own exercises
    case "pick-all": if (sheetCtx && sheetCtx.all) { const f = sheetCtx.all; sheetCtx.done = true; f(); } break;
    case "mx-new": { const c = sheetCtx, at = libAt(), q = (c ? c.lib : route() === "library") ? state.libQ : ""; // from a list you're picking from, or the Moves page
      moveSheet(c && c.many ? { name: q, cat: c.cat, where: c.where, prev: c.prev, back: () => c.again(at), again: () => c.again(at), onPick: id => { if (!sheetCtx.many.includes(id)) sheetCtx.many.push(id); manyDraw(); } }
        : c ? { name: q || c.name, cat: c.cat, where: c.where, prev: c.prev, back: c.back, again: () => c.again(at), onPick: c.onPick }
        : { name: q, cat: state.libC, where: lsGet("spotme.where", "gym") }); break; }
    case "mx-back": { const c = sheetCtx; if (!c || !c.again) break; c.done = true; const go = c.again; libSet(c.prev || {}); go(); break; }
    case "mx-cat": case "mx-works": case "mx-eq": case "mx-how": case "mx-big": case "mx-at": mxTap(act, b.dataset.k); break;
    case "mx-save": mxSave(); break;
    case "mx-edit": moveSheet({ id: b.dataset.id }); break;
    case "mx-rm": if (sheetCtx && sheetCtx.kind === "mx") mxRemove(sheetCtx.id); break;
    case "mx-on": { const id = b.dataset.id, v = Store.moves.x[id]; if (!v) break; Store.saveMove("x", id, { ...v, off: 0 }); toast(`${v.n} is back`); howTo(id); break; }
    case "start": startWorkout(); break;
    case "howto": howTo(b.dataset.id); break;
    case "retry": Store.flushAll(); setTimeout(() => location.reload(), 200); break;
    case "details": if (w) detailsSheet(w); break;
    case "wd-who": { const c = sheetCtx, a = b.dataset.a, x = c && Store.workouts[c.wid]; if (!x) break; if (c.who.includes(a) && volume(x, a).n) { toast(`${nameOf(a)} has sets logged in this workout.`); break; } c.who = flip(c.who, a); detailsDraw(c); break; }
    case "wd-where": if (sheetCtx) { sheetCtx.where = b.dataset.w; detailsDraw(sheetCtx); } break;
    case "wd-save": detailsSave(); break;
    case "past": pastSheet(b.dataset.d); break;
    case "pw-mode": case "pw-where": case "pw-who": case "pw-tick": case "pw-all": case "pw-clear": { const c = sheetCtx; if (!c || c.kind !== "past") break; const d = c.d;
      if (act === "pw-mode") d.mode = b.dataset.m; else if (act === "pw-where") d.where = b.dataset.w; else if (act === "pw-who") d.who = flip(d.who, b.dataset.a); else if (act === "pw-all") d.all = true; else if (act === "pw-clear") d.text = "";
      else d.ids = d.ids.includes(b.dataset.id) ? d.ids.filter(x => x !== b.dataset.id) : [...d.ids, b.dataset.id];
      pastKeep(d); pastDraw(); break; }
    case "pw-read": pastRead(); break;
    case "pw-as": { const c = sheetCtx, as = flip((c.d.as || me()).split(""), b.dataset.a).join(""); if (as) pastRead(as); else toast("Pick whose sets they are."); break; }
    case "pw-back": sheetCtx.step = "form"; pastDraw(true); break;
    case "pw-rm": sheetCtx.res.items.splice(+b.dataset.i, 1); pastDraw(); break;
    case "pw-fix": { const c = sheetCtx, x = c.res.items[+b.dataset.i], f = readType(pastFocus(c)).focus, y = $(".sheet-panel").scrollTop; pickSheet(x.id ? "Change exercise" : "Choose the exercise", null, id => { x.id = id; x.sure = true; const k = nameWords(x.said).join(" "); if (k) c.says = { ...c.says, [k]: id }; notesToLog(x, EXM[id]); pastDraw(); }, { cat: CAT_ORDER.includes(f) ? f : "", where: c.d.where, name: x.said, note: `You wrote “${x.said}”. The app will remember your pick.`, back: () => { openSheet(pastHtml(c), c); $(".sheet-panel").scrollTop = y; } }); break; }
    case "pw-flip": { // these sets are the other person's
      const x = sheetCtx.res.items[+b.dataset.i], a = b.dataset.a, both = x.runs.every(r => r.who === "ab"), other = { a: "b", b: "a", ab: "ab" };
      x.runs.forEach(r => { r.who = both ? other[a] : other[r.who]; }); notesToLog(x, EXM[x.id]); pastDraw(); break; }
    case "pw-save": pastSave(); break;
    case "pw-make": pastMake(); break;
    case "p-last": { const x = p && lastLike(p); if (!x) break; p.items = didIn(x); p.force = []; p.mod = 1; savePlan(); render(); break; }
    case "prog-of": state.progEx = b.dataset.id; lsSet("spotme.progEx", state.progEx); closeSheet(); go("move"); break;
    case "person": state.statsWho = b.dataset.a; state.statsOpen = null; go("person"); break;
    case "stats-who": state.statsWho = b.dataset.a; render(); break;
    case "lift-all": state.liftAll = state.liftAll === b.dataset.k ? null : b.dataset.k; render(); break;
    case "stats-open": state.statsOpen = state.statsOpen === b.dataset.c ? null : b.dataset.c; render(); break;
    case "see-wo": { const x = Store.workouts[b.dataset.id]; if (!x) break; showDay(x); go("history"); break; }
    case "reopen": { const x = Store.workouts[b.dataset.id]; if (!x || !x.finishedAt) break;
      if (openWorkouts().some(o => (o.athletes || []).some(a => (x.athletes || []).includes(a)))) { toast("Finish the workout in progress first."); break; }
      // The time since Finish doesn't count.
      Store.patch(x.id, { finishedAt: null, pausedAt: null, pausedMs: (x.pausedMs || 0) + Math.max(0, Date.now() - x.finishedAt) }, 0); closeSheet(true); go("workout"); break; }
    case "badge": badgeSheet(b.dataset.id); break;
    case "bf": state.bFilter = b.dataset.k; render(); break;
    case "pick": { const ctx = sheetCtx; if (ctx) ctx.done = true; closeSheet(); if (ctx && ctx.onPick) ctx.onPick(b.dataset.id); break; }
    case "libc": state.libC = b.dataset.c; if (sheetCtx && sheetCtx.lib) { $("#sheetIn").querySelectorAll('[data-act="libc"]').forEach(c => c.setAttribute("aria-pressed", c.dataset.c === state.libC)); refreshLib(); } else render(); break;
    case "libe": state.libE = b.dataset.e; if (sheetCtx && sheetCtx.lib) { $("#sheetIn").querySelectorAll('[data-act="libe"]').forEach(c => c.setAttribute("aria-pressed", c.dataset.e === state.libE)); refreshLib(); } else render(); break;
    case "done": if (w) doneSet(w, b.dataset.k, b.dataset.a, +b.dataset.i); break;
    case "pad": if (w) openPad(w, b.dataset.k, b.dataset.a, +b.dataset.i, b.dataset.f); break;
    case "pk": padKey(b.dataset.k); break;
    case "ps": padStep(+b.dataset.s); break;
    case "pu": padUnit(b.dataset.u); break;
    case "pnext": padNext(); break;
    case "plog": padLog(); break;
    case "pdone": padClose(); break;
    case "bw-log": bwOpen(b.dataset.a); break;
    case "bw-save": bwSave(); break;
    case "bw-list": state.bwOpen[b.dataset.a] = !state.bwOpen[b.dataset.a]; state.bwDel = null; render(); break;
    case "bw-del": state.bwDel = b.dataset.a + "|" + b.dataset.d; render(); break;
    case "bw-del-no": state.bwDel = null; render(); break;
    case "bw-del-yes": Store.delBody(b.dataset.a, b.dataset.d); state.bwDel = null; toast("Weigh-in deleted"); break;
    case "undo": { const f = undoFn; undoFn = null; $("#toast").hidden = true; if (f) f(); break; }
    case "cy-day": { const d = b.dataset.d; state.cycDay = d === todayStr() ? null : d; state.cycMonth = ymOf(d); render(); break; }
    case "cy-today": state.cycDay = null; state.cycMonth = null; render(); break;
    case "cy-mv": state.cycMonth = (state.cycMonth || ymOf(cycDay())) + +b.dataset.d; render(); break;
    case "cy-do": cycDo(b.dataset.k, b.dataset.d); break;
    case "cy-ovset": cycOvSet(b.dataset.d, b.dataset.k === "1"); break;
    case "cy-start": { const d = $("#cy-last").value, len = +$("#cy-len").value, per = +$("#cy-per").value, ov = $("#cy-ov").checked; if (!d || d > todayStr()) { toast(d ? "Pick a day up to today." : "Pick the first day of the last period."); break; }
      if (dayN(todayStr()) - dayN(d) > 90) { toast("Pick a period from the last 3 months."); break; }
      Store.setCycle({ on: true, len, per, ov, share: (state.cycNew && state.cycNew.share) || Store.cycle.share, p: tapDay({}, d, per, todayStr()) }); state.cycNew = null; state.cycDay = null; render(); window.scrollTo(0, 0); break; }
    case "cy-edit": { const R = cyc(); state.cycEdit = { ...Store.cycle.p }; state.cycWas = { ...Store.cycle.p }; state.cycFrom = Math.min(ymOf(todayStr()) - 2, state.cycMonth || Infinity); render(); if (R) { const l = document.querySelectorAll(".cy-months>.pxb"); const el = l[Math.max(0, l.length - 2)]; if (el) el.scrollIntoView({ block: "start" }); } break; }
    case "cy-older": { const h0 = document.documentElement.scrollHeight, y = scrollY; state.cycFrom -= 3; render(); window.scrollTo(0, y + document.documentElement.scrollHeight - h0); break; }
    case "cy-tap": { const R = cyc(), ch = tapDay(state.cycEdit, b.dataset.d, R.per, R.today); if (!ch) break; for (const k in ch) if (ch[k]) state.cycEdit[k] = 1; else delete state.cycEdit[k]; render(); break; }
    case "cy-cancel": state.cycEdit = null; render(); { const el = $("#cy-cal"); if (el) el.scrollIntoView({ block: "start" }); } break;
    case "cy-save": cycSaveEdit(); render(); window.scrollTo(0, 0); break;
    case "cy-tipx": lsSet("spotme.cyTip", true); render(); break;
    case "cy-all": state.cycAll = !state.cycAll; render(); break;
    case "cy-log": cycLogSheet(b.dataset.d); break;
    case "cy-tog": cycTog(b); break;
    case "cy-logsave": { const c = sheetCtx; if (!c || c.kind !== "cyc") break; c.v.n = $("#cy-n").value.trim(); closeSheet(true); Store.setCycDay(c.day, { ...c.v, t: Date.now() }); toast("Saved"); break; }
    case "cy-set": cycSettings(); break;
    case "cy-dropask": cycSettings(true); { const s = $(".sheet-panel"); s.scrollTop = s.scrollHeight; } break;
    case "cy-share": if (cycMine()) { if (sheetCtx && sheetCtx.kind === "cycset") Store.setCycle({ share: b.dataset.k }); else state.cycNew = { ...state.cycNew, share: b.dataset.k }; b.parentElement.querySelectorAll(".cy-share").forEach(x => x.setAttribute("aria-pressed", x === b)); } break;
    case "cy-drop": if (cycMine()) { closeSheet(true); state.cycDay = null; state.cycMonth = null; Store.dropCycle(); toast("Cycle data deleted"); window.scrollTo(0, 0); } break;
    case "weigh": state.statsTab = "body"; state.weighFor = b.dataset.a || me(); go("progress"); break;
    case "food-who": state.foodWho = b.dataset.a; render(); break;
    case "food-day": { const d = shiftDay(foodDay(), +b.dataset.d); state.foodDay = d >= todayStr() ? null : d; render(); break; }
    case "food-all": state.foodAll = !state.foodAll; render(); break;
    case "food-scan": scanSheet(); break;
    case "food-manual": manualSheet({}); break;
    case "food-entry": { const a = foodWho(), m = foodDay().slice(0, 7), e = Store.food[m] && Store.food[m][a][b.dataset.id]; if (e) foodSheet({ food: e, fid: e.fid, q: e.q, entry: { a, m, id: b.dataset.id } }); break; }
    case "food-pick": { const f = Store.foods[b.dataset.fid]; if (f) foodSheet({ food: f, fid: b.dataset.fid, q: 1, src: "mine" }); break; }
    case "food-quick": { const f = Store.foods[b.dataset.fid]; if (f) addEntry(b.dataset.fid, f, 1); break; }
    case "fq-step": if (sheetCtx && sheetCtx.kind === "food") { sheetCtx.q = Math.max(.25, Math.min(50, r2(sheetCtx.q + +b.dataset.d))); foodSheet(sheetCtx); } break;
    case "fq-set": if (sheetCtx && sheetCtx.kind === "food") { sheetCtx.q = +b.dataset.q; foodSheet(sheetCtx); } break;
    case "food-add": { const c = sheetCtx; if (!c || c.kind !== "food") break; closeSheet(true); addEntry(c.fid, c.food, c.q); break; }
    case "food-save": { const c = sheetCtx; if (!c || !c.entry) break; closeSheet(true); Store.updFood(c.entry.a, c.entry.m, c.entry.id, { q: c.q }); toast("Saved"); break; }
    case "food-del": { const c = sheetCtx; if (!c || !c.entry) break; closeSheet(true); Store.delFood(c.entry.a, c.entry.m, c.entry.id); toast("Removed " + c.food.n); break; }
    case "food-fix": { const c = sheetCtx; if (!c || c.kind !== "food") break; manualSheet({ food: c.food, fid: c.fid, code: c.food.code, entry: c.entry, q: c.q }); break; }
    case "food-forget": { const c = sheetCtx; if (!c || c.kind !== "food") break; closeSheet(true); Store.forgetFood(c.fid); toast("Removed from your foods"); break; }
    case "mf-save": manualSave(); break;
    case "ai-setup": aiKeySheet(); break;
    case "ai-save": aiSave(); break;
    case "ai-forget": case "ai-forget-no": if (sheetCtx && sheetCtx.kind === "aikey") { sheetCtx.confirm = act === "ai-forget"; aiKeySheet(sheetCtx); } break;
    case "ai-forget-yes": try { localStorage.removeItem(AI_KEY); } catch (e) {} aiKeySheet(); render(); toast("Key removed from this phone"); break;
    case "plate-redo": { const P = plate; if (!plateOpen(P) || P.busy || !P.data) break; const hi = $("#plateHint"); P.hint = cleanStr(hi ? hi.value : P.hint, 300); plateRun(P); break; }
    case "plate-add": plateAdd(); break;
    case "pi-step": { const P = plate, x = plateOpen(P) && !P.busy && P.items[+b.dataset.i]; if (!x) break; x.q = Math.max(.25, Math.min(20, r2(x.q + +b.dataset.d))); plateDraw(P); break; }
    case "pi-rm": { const P = plate; if (!plateOpen(P) || P.busy) break; P.items.splice(+b.dataset.i, 1); plateDraw(P); break; }
    case "scan-photo": stopScan(); scanMsg("Take a photo of the barcode"); break;
    case "scan-type": { stopScan(); scanMsg("Camera off. Type the number below."); const r = $("#codeRow"); if (r) { r.hidden = false; const i = $("#codeIn"); if (i) i.focus(); } break; }
    case "scan-lookup": { const i = $("#codeIn"); foodLookup(i ? i.value : ""); break; }
    case "stats-tab": state.statsTab = b.dataset.t; state.pad = null; render(); break;
    case "gym-eq": { const g = b.dataset.g, on = gymEqs(), s = clone(S()); s.gymEq = on.includes(g) ? on.filter(x => x !== g) : GEAR.map(x => x[0]).filter(x => x === g || on.includes(x)); if (!s.gymEq.length) { toast("Keep at least one kind of gear on."); break; } Store.saveSettings(s); break; }
    case "wu": { if (!w) break; const { k, a } = b.dataset, i = +b.dataset.i, log = logOf(w, k, a); log[i].wu = !log[i].wu; setLog(w, k, a, log); render(); break; }
    case "add-set": { if (!w) break; const { k, a } = b.dataset, log = logOf(w, k, a), prev = log[log.length - 1], from = prev || suggest(a, EXM[w.ex[k].id], w.id), st = { w: from.w, r: null, d: false }; if (from.w != null) putU(st, from.u); log.push(st); setLog(w, k, a, log); render(); break; }
    case "rm-set": { if (!w) break; const { k, a } = b.dataset, log = logOf(w, k, a); log.pop(); if (state.pad && state.pad.k === k) state.pad = null; setLog(w, k, a, log); render(); break; }
    case "plates": { if (!w) break; const { k, a } = b.dataset, log = (w.ex[k].log && w.ex[k].log[a]) || [], cur = log.find(s => !s.d) || log[log.length - 1]; platesSheet(cur && cur.w ? +cur.w : 0); break; }
    case "wo-add": if (!w) break; pickSheet("Add an exercise", null, id => { const o = Math.max(-1, ...Object.values(w.ex || {}).map(e => e.o || 0)) + 1, k = "e" + Date.now().toString(36); Store.patch(w.id, { ex: { [k]: newEntry(id, w.athletes, o, w.id) } }, 250); render(); setTimeout(() => { const el = document.getElementById("ex-" + k); if (el) glide(() => el.scrollIntoView({ behavior: "smooth", block: "start" })); }, 60); }, { cat: CAT_ORDER.includes(w.focus) ? w.focus : "", where: w.where }); break;
    case "wo-swap": { if (!w) break; const k = b.dataset.k, cur = w.ex[k].id;
      if (w.finishedAt) { pickSheet("Change " + EXM[cur].n, null, id => { if (state.pad && state.pad.k === k) state.pad = null; Store.patch(w.id, { ex: { [k]: { id } } }, 250); render(); }, { cat: CAT_ORDER.includes(w.focus) ? w.focus : EXM[cur].cat, where: w.where, note: "Pick what it really was. The sets logged on it stay as they are." }); break; }
      pickSheet("Swap " + EXM[cur].n, alternatives(cur, exList(w).map(([, e]) => e.id), w.where).map(e => e.id), id => swapTo(w.id, k, id), {
        note: hasLogged(w.ex[k]) ? `${setsTxt(setsOn(w.ex[k]))} logged on it. They won't be lost.` : "", later: exList(w).filter(([x, e]) => x !== k && !hasLogged(e)).map(([, e]) => e.id), where: w.where, cat: EXM[cur].cat }); break; }
    case "was": { const c = sheetCtx; closeSheet(true); if (c && c.kind === "was") swapTo(c.wid, c.k, c.id, b.dataset.how); break; }
    case "wo-rm": { if (!w) break; const k = b.dataset.k;
      // Removing an exercise drops its logged sets too, so ask first when there are any.
      if (hasLogged(w.ex[k]) && state.confirmRm !== k) { state.confirmRm = k; render(); break; }
      if (state.pad && state.pad.k === k) state.pad = null;
      state.confirmRm = null; Store.patch(w.id, { ex: { [k]: { removed: true } } }, 250); render(); break; }
    case "wo-rm-no": state.confirmRm = null; render(); break;
    case "finish-ask": state.confirmFinish = !state.confirmFinish; state.pad = null; render(); if (state.confirmFinish) { const el = $("#fin-box"); if (el) glide(() => el.scrollIntoView({ block: "nearest", behavior: "smooth" })); } break;
    case "finish-no": state.confirmFinish = false; render(); break;
    case "finish": {
      if (!w) break;
      const mode = b.dataset.mode, ath = w.athletes || [];
      // Sets with reps (or minutes) typed in but never checked off don't count yet. Ask first.
      const open = openSets(w);
      if (open.length && (!mode || mode === "ok")) { finishSheet(open.length); break; }
      if (mode) closeSheet(true);
      // Finished long after the last set (Finish was out of reach, or forgotten): end the workout
      // a minute after its last set so its time and length come out right.
      const now = Date.now(), lastT = lastDone(w), end = lastT && now - lastT > 30 * 60e3 ? lastT + 60e3 : now;
      const patch = { finishedAt: end }; if (w.pausedAt) { patch.pausedAt = null; patch.pausedMs = (w.pausedMs || 0) + Math.max(0, end - w.pausedAt); }
      const counting = mode === "count" && open.length > 0;
      if (counting) { patch.ex = {}; for (const [k, a, i] of open) { const pe = patch.ex[k] || (patch.ex[k] = { log: {} }), log = pe.log[a] || (pe.log[a] = logOf(w, k, a)); log[i].d = true; log[i].t = end; } }
      if (!counting && !ath.some(a => volume(w, a).n)) { toast("Nothing logged yet. Check off a set first, or use Discard workout."); break; }
      state.pad = null; state.confirmFinish = false;
      Store.patch(w.id, patch, 0); Store.bump(); state.rest = null; showDay(w); if (route() === "plan") render(); else go("history"); summarySheet(Store.workouts[w.id]); // finished to start the next one: stay with its plan
      if (end < now) toast("Saved, ending at the last set: " + fmtTime(end));
      break;
    }
    case "discard": state.confirmDiscard = true; render(); break;
    case "discard-no": state.confirmDiscard = false; render(); break;
    case "discard-yes": if (w) Store.remove(w.id); state.confirmDiscard = false; state.pad = null; state.rest = null; go("train"); keepAwake(); break;
    case "edit": { const x = Store.workouts[b.dataset.id]; if (!x || !x.finishedAt) break; state.editId = x.id; state.confirmDel = null; state.confirmRm = null; state.pad = null; go("edit"); break; }
    case "edit-done": if (editWo()) showDay(editWo()); state.pad = null; go("history"); break;
    case "hist": state.openHist = state.openHist === b.dataset.id ? null : b.dataset.id; state.confirmDel = null; render(); break;
    case "del": state.confirmDel = b.dataset.id; render(); break;
    case "del-no": state.confirmDel = null; render(); break;
    case "del-yes": Store.remove(b.dataset.id); state.confirmDel = null; state.openHist = null; toast("Workout deleted"); break;
    case "repeat": { const src = Store.workouts[b.dataset.id]; if (!src) break; const m = mineOf(src), pl = m && !m.off ? minePlan(src.mine) : newPlan(CATS[src.focus] ? src.focus : "back"); pl.items = exList(src).map(([, e]) => e.id).filter(id => EX.includes(EXM[id])); pl.athletes = (src.athletes || ["a"]).slice(); pl.where = src.where === "home" ? "home" : "gym"; state.plan = pl; savePlan(); go("plan"); break; }
    case "tbl": state.showTable = !state.showTable; render(); break;
    case "rest-add": if (state.rest) { state.rest.end += 15000; state.rest.len += 15; state.rest.beeped = false; renderRest(); } break;
    case "rest-sub": if (state.rest) { state.rest.end -= 15000; renderRest(); } break;
    case "rest-skip": state.rest = null; renderRest(); break;
    case "set-me": setMe(b.dataset.a); b.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); refreshInvite(); render(); break;
    case "save-settings": { const s = clone(S()); for (const a of ["a", "b"]) { s.athletes[a].goal = $("#gl-" + a).value; } s.rest = +$("#st-rest").value; s.bar = +$("#st-bar").value; s.yellow = +$("#st-y").value; s.red = Math.max(s.yellow + 1, +$("#st-r").value); Store.saveSettings(s); closeSheet(); toast("Settings saved"); break; }
    case "copy-invite": { const t = inviteLink(); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => toast("Invite link copied"), () => toast("Long-press the link to copy it")); else toast("Long-press the link to copy it"); break; }
    case "join-other": closeSheet(); joinSheet(); break;
    case "export": { const blob = new Blob([JSON.stringify({ app: "spot-me", v: 1, exported: new Date().toISOString(), settings: S(), moves: Store.moves, workouts: Store.workouts, body: Store.body, ...(Store.cycle.on && !cycHid() ? { cycle: Store.cycle, ...(cycNotes() ? { cyclelog: Store.cyclelog } : {}) } : {}), food: Store.food, foods: Store.foods }, null, 1)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "spot-me-backup-" + dstr(Date.now()) + ".json"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); break; }
    case "welcome-join": { const v = $("#w-code").value, hid = parseJoin(v); if (!hid) { toast("That doesn't look like an invite link or code."); break; } closeSheet(true); handleJoin(hid, joinWho(v)); break; }
    case "log-who": state.logWho = b.dataset.a; if (w) lsSet("spotme.logWho", { id: w.id, a: state.logWho }); state.pad = null; state.confirmFinish = false; render(); break;
    case "hist-mode": state.histMode = b.dataset.m; lsSet("spotme.histMode", state.histMode); render(); break;
    case "cal-mv": { const n = new Date(); state.calMonth = (state.calMonth || n.getFullYear() * 12 + n.getMonth()) + +b.dataset.d; state.calDay = null; state.openHist = null; render(); break; }
    case "cal-day": state.calDay = b.dataset.d; state.openHist = null; state.confirmDel = null; render(); break;
    case "pause": if (!w || w.pausedAt) break; Store.patch(w.id, { pausedAt: Date.now() }, 0); state.rest = null; keepAwake(); render(); break;
    case "unpause": if (!w || !w.pausedAt) break; Store.patch(w.id, { pausedAt: null, pausedMs: (w.pausedMs || 0) + (Date.now() - w.pausedAt) }, 0); keepAwake(); render(); break;
    case "playlist": playlistSheet(); break;
    case "p-where": p.where = b.dataset.w; if (!p.mine && !ROUTINES[p.cat]) lsSet("spotme.where", p.where); p.force = []; rebuildPlan(); break;
  }
});

document.addEventListener("input", ev => {
  const t = ev.target;
  if (sheetCtx && sheetCtx.kind === "past" && t.id.startsWith("pw-")) { pastInput(t); return; }
  if (t.id === "mx-n") { const c = sheetCtx; c.v.n = t.value; $("#mx-like").innerHTML = mxLike(c); if (!c.id) { const note = $("#mx-note"); if (note) c.v.note = note.value; if (mxGuess(c)) mxDraw(c); } return; }
  if (t.id === "libQ") { state.libQ = t.value; refreshLib(); return; }
  if (t.id === "plW") { const v = numOrNull(t.value) || 0, pos = t.selectionStart; platesSheet(v); const n = $("#plW"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} return; }
  const w = curWo(); if (!w) return;
  if (t.dataset.note) Store.patch(w.id, { ex: { [t.dataset.note]: { note: t.value.slice(0, 500) } } }, 900);
});
document.addEventListener("change", async ev => {
  // Cycle settings save as they change; the setup form saves when it's sent.
  if (/^cy-(last|len|per|ov)$/.test(ev.target.id)) {
    const v = { len: +$("#cy-len").value, per: +$("#cy-per").value, ov: $("#cy-ov").checked };
    if (sheetCtx && sheetCtx.kind === "cycset") Store.setCycle(v); else state.cycNew = { ...state.cycNew, ...v, last: $("#cy-last").value };
    return;
  }
  if (ev.target.id === "progSel") { state.progEx = ev.target.value; lsSet("spotme.progEx", state.progEx); render(); }
  if (ev.target.id === "scanPhoto") { const f = ev.target.files[0]; ev.target.value = ""; if (f) scanPhoto(f); else if (scanOpen()) startScan(); return; }
  if (ev.target.id === "platePhoto") { const f = ev.target.files[0]; ev.target.value = ""; if (f) plateStart(f); return; }
  if (ev.target.id === "importFile" && ev.target.files[0]) {
    try { const data = JSON.parse(await ev.target.files[0].text()); if (data.app !== "spot-me") throw new Error("not a backup");
      // Your own exercises and workouts: what isn't here, or was removed here.
      const mv = normMoves(data.moves); let nm = 0; for (const k of ["x", "w"]) for (const id in mv[k]) { const v = mv[k][id], have = Store.moves[k][id]; if (!have || (have.off && !v.off)) { Store.saveMove(k, id, v); if (!v.off) nm++; } }
      // Anything that isn't a well-formed workout is skipped.
      let n = 0; for (const id in (data.workouts || {})) { const x = data.workouts[id]; if (Store.workouts[id] || !okWorkout(id, x)) continue; x.id = id; Store.create(x); n++; }
      // Weigh-ins: only days not already logged here.
      const bd = normBody(data.body); let nb = 0; for (const a of ["a", "b"]) for (const day in bd[a]) if (!(Store.body[a] || {})[day]) { Store.setBody(a, day, bd[a][day]); nb++; }
      // Cycle: period days and daily notes that aren't here yet.
      const cy = normCyc(data.cycle), cl = normCycLog(data.cyclelog); if (cy.on) { const p = {}, o = {}; for (const k in cy.p) if (!Store.cycle.p[k]) p[k] = 1; for (const k in cy.o) if (!Store.cycle.o[k]) o[k] = 1; Store.setCycle(Store.cycle.on ? { p, o } : { ...cy, p, o }); if (cycNotes()) for (const k in cl) if (!Store.cyclelog[k]) Store.setCycDay(k, cl[k]); }
      // Food: entries not already in the log, and saved foods not already saved.
      let nf = 0; const fd = isObj(data.food) ? data.food : {};
      for (const m in fd) { if (!/^\d{4}-\d\d$/.test(m)) continue; const d = normFood(fd[m]); for (const a of ["a", "b"]) for (const id in d[a]) { const e = d[a][id], em = e.d.slice(0, 7); if (!okId(id) || (Store.food[em] && Store.food[em][a][id])) continue; Store.watchFood(em); Store.addFood(a, id, e); nf++; } }
      const fs = normFoods(data.foods); for (const fid in fs) if (okId(fid) && !Store.foods[fid]) Store.saveFood(fid, fs[fid]);
      if (data.settings) Store.saveSettings(normSettings(data.settings)); closeSheet(); toast(`Imported ${n} workout${n === 1 ? "" : "s"}${nm ? `, ${nm} of your own moves and plans` : ""}${nb ? `, ${nb} weigh-in${nb === 1 ? "" : "s"}` : ""}${nf ? `, ${nf} food${nf === 1 ? "" : "s"}` : ""}.`);
    } catch (e) { toast("That file isn't a Spot Me backup."); }
  }
});
document.addEventListener("keydown", ev => {
  if (ev.key === "Escape" && !$("#sheet").hidden) { closeSheet(); return; }
  if (ev.key === "Enter" && ev.target.id === "codeIn") { ev.preventDefault(); foodLookup(ev.target.value); return; }
  if (ev.key === "Enter" && /^(mx|rt)-n$/.test(ev.target.id)) { ev.preventDefault(); ev.target.blur(); return; } // puts the keyboard away
  // A hardware keyboard types on the number pad too.
  if (!state.pad || typing() || ev.metaKey || ev.ctrlKey || ev.altKey || !$("#sheet").hidden) return;
  if (/^[0-9]$/.test(ev.key)) padKey(ev.key); else if (ev.key === "." || ev.key === ",") padKey("."); else if (ev.key === "Backspace") padKey("bs");
  else if (ev.key === "Escape") padClose(); else if (ev.key === "Enter") { const go = $("#pad .pad-go .primary"); if (go) go.click(); } else return;
  ev.preventDefault();
});
window.addEventListener("hashchange", () => { markSpot(); marked = false; const j = parseJoin(location.hash); if (j) { handleJoin(j, joinWho(location.hash)); return; } let edited = null; if (route() !== "edit") { edited = state.editId; state.editId = null; } state.confirmDiscard = false; state.confirmRm = null; state.confirmFinish = false; state.pad = null;
  if (state.plan && route() !== "plan" && (["train", "workout"].includes(route()) || planOld(state.plan))) letGo();
  // Stats opens on the overview, and going back up a level lands where you left off.
  const to = route(), up = UP[drawnRoute] === to; if (to !== "progress") state.statsTab = "all";
  if (to !== "cycle") { cycSaveEdit(); state.cycDay = null; state.cycMonth = null; }
  render(); window.scrollTo(0, up ? leftAt[to] || 0 : spots[to] && spots[to][0] === spotOf(to) ? spots[to][1] : 0); keepAwake(); if (edited) dropBlank(edited);
  if (state.weighFor) { const a = state.weighFor; state.weighFor = null; if (route() === "progress") bwOpen(a); } });
let rsT; window.addEventListener("resize", () => { clearTimeout(rsT); rsT = setTimeout(() => { if (CHARTED.includes(route())) render(); }, 200); });
window.addEventListener("pagehide", () => Store.flushAll());

function handleJoin(hid, who) {
  history.replaceState(null, "", location.pathname + "#train");
  if (who) setMe(who);
  if (Store.hid === hid) { toast("This phone is already on that log."); render(); return; }
  Store.setHousehold(hid); lsSet("spotme.onboarded", true); render();
  toast("Joined the shared log" + (who ? " as " + nameOf(who) : "") + ".");
}

/* ================= iPhone fixed-bar fix =================
   After the keyboard closes, iOS 26 can keep laying the page out as if the keyboard were still
   up (WebKit bugs 297779 and 300523, Apple developer forums thread 800125). The fixed bars (tabs,
   Finish, the rest timer, sheets) then float partway up the screen or sit too low, and the
   visualViewport numbers can be stuck too, so they can't be trusted on their own. A screenshot on
   2026-12-08 showed the tab bar stuck about where the top of the keyboard had been.
   So: remember the tallest the page has been this session (the real screen), look at where the
   tab bar actually is, and shift every bottom bar by the difference (--vvgap; below 0 moves them
   down). When the page itself got shorter, first try to make WebKit measure again: nudge the
   scroll and take #main out of the layout for a moment. Sets use the in-app number pad, so the
   keyboard only opens for notes, search and settings. */
const VV = window.visualViewport;
// How much of the page's top iOS covers with the clock: 0 when it starts the page below the status bar.
const topInset = () => parseFloat(getComputedStyle(document.body, "::before").height) || 0;
const standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
let gapNow = 0, gapT, fullH = 0, fullTop = 0, healAt = 0, healN = 0;
// An iframe (the Spotify player) can have the keyboard up too.
function typing() { const ae = document.activeElement; return !!ae && (/^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(ae.tagName) || ae.isContentEditable); }
function setGap(g) { if (g !== gapNow) { gapNow = g; document.documentElement.style.setProperty("--vvgap", g + "px"); } }
// Installed to the Home Screen, upright, full width and not zoomed: the only case this handles.
const barsOn = () => standalone && (!VV || Math.abs(VV.scale - 1) < .01) && Math.abs(innerWidth - screen.width) < 2 && innerHeight > innerWidth;
// It waits for a scroll that's on its way (the number pad coming into view), which it would cut short.
// Smooth scrolls are started with glide(), because their first movement can be a while coming.
let movedAt = 0;
function glide(start) { movedAt = Date.now() + 400; start(); }
function nudge(tries = 0) {
  if (tries < 12 && Date.now() - movedAt < 120) { setTimeout(() => { if (!typing()) nudge(tries + 1); }, 120); return; }
  const y = scrollY; scrollTo(0, y > 0 ? y - 1 : y + 1); requestAnimationFrame(() => { if (Date.now() >= movedAt) scrollTo(0, y); });
}
function heal() { const m = $("#main"), y = scrollY; if (!m) return; m.style.display = "none"; void m.offsetHeight; m.style.display = ""; scrollTo(0, y); }
function barFix() {
  if (!barsOn() || typing()) return setGap(0);
  // Page moved below the clock, or back behind it: a different full height, so learn it again.
  const top = topInset(); if (top !== fullTop) { fullTop = top; fullH = 0; }
  if (innerHeight > fullH) fullH = Math.min(innerHeight, screen.height);
  // Two tries per spell of being stuck, so scrolling a stuck page doesn't keep redoing the layout.
  if (innerHeight >= fullH - 40) healN = 0;
  else if (healN < 2 && Date.now() - healAt > 2000) { healN++; healAt = Date.now(); heal(); nudge(); setTimeout(barFix, 80); return; }
  // Where the tab bar's bottom edge would be on screen with no shift, and how far that is from the bottom.
  const t = $(".tabs"), r = t && t.getBoundingClientRect();
  const natural = (r && r.height ? r.bottom + gapNow : innerHeight) - (VV ? VV.offsetTop : 0);
  let g = Math.round(natural - fullH);
  if (Math.abs(g) < 3 || Math.abs(g) > 480) g = 0;
  setGap(g);
}
const barSoon = () => { clearTimeout(gapT); gapT = setTimeout(barFix, 120); };
document.addEventListener("focusin", () => { if (typing()) setGap(0); });
// Only what brings the keyboard up: a button losing its focus says nothing about the keyboard.
document.addEventListener("focusout", e => { if (e.target.matches && e.target.matches("input,textarea,select,iframe,[contenteditable]")) setTimeout(() => { if (typing()) return; nudge(); barSoon(); setTimeout(() => { if (!typing()) { nudge(); barSoon(); } }, 500); }, 150); });
if (VV) { VV.addEventListener("resize", barSoon); VV.addEventListener("scroll", barSoon); }
window.addEventListener("resize", barSoon);
window.addEventListener("scroll", () => { movedAt = Math.max(movedAt, Date.now()); barSoon(); }, { passive: true });
window.addEventListener("pageshow", barSoon);
document.addEventListener("visibilitychange", barSoon);

/* ================= Boot ================= */
const bootAt = Date.now();
try { backTo = JSON.parse(sessionStorage.getItem("spotme.back")); sessionStorage.removeItem("spotme.back"); } catch (e) {}
render(); setTimeout(() => { if (waiting()) scheduleRender(); }, 5200);
barSoon(); // learn the full screen height while the page is fresh
Store.init().then(() => {
  const j = parseJoin(location.hash);
  if (j) handleJoin(j, joinWho(location.hash));
  else if (!lsGet("spotme.onboarded", false) || (Store.mode === "cloud" && !Store.hid)) startLog(lsGet("spotme.me", "a"));
  render();
});
// Updates download in the background (see sw.js), checked for whenever the app comes back to the
// screen. Once a new version is ready the app reloads itself at a quiet moment, never mid-tap, while
// typing, or with a sheet, the number pad, an old workout or unsaved period dates open, and comes back
// to the same spot.
if ("serviceWorker" in navigator && location.protocol === "https:") {
  const hadSW = !!navigator.serviceWorker.controller; let waitT = 0;
  const swap = () => {
    if (state.pad || !$("#sheet").hidden || typing() || route() === "edit" || (route() === "cycle" && (state.cycEdit || state.cycNew)) || Date.now() - lastTap < 4000) return;
    clearInterval(waitT); try { Store.flushAll(); sessionStorage.setItem("spotme.back", JSON.stringify([location.hash, scrollY])); } catch (e) {}
    setTimeout(() => location.reload(), 400);
  };
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => {
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
  }).catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (!hadSW || waitT) return; waitT = setInterval(swap, 1000); swap(); });
}
