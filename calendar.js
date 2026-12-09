// Calendar: local-time date helpers and a month grid, with nothing tied to workouts, so another app
// (such as Barnacle Bank) can reuse them. No dependencies; plain ES module.
//
// Dates are the phone's local time. A day is keyed "YYYY-MM-DD"; a month is one number, year × 12 + month
// (month 0 to 11), so stepping months is just + or -.

export const DAY = 864e5;

/* --- Days --- */
export const dstr = ms => { const d = new Date(ms); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
export const startOfDay = ms => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); };
export const daysAgo = ms => Math.round((startOfDay(Date.now()) - startOfDay(ms)) / DAY);

/* --- Weeks --- */
// Weeks run Sunday to Saturday, the US way. weekAdd steps whole weeks; the extra half day keeps a
// daylight-saving change (a 23 or 25 hour day) from landing on the wrong Sunday.
export const weekStart = ms => { const d = new Date(startOfDay(ms)); d.setDate(d.getDate() - d.getDay()); return d.getTime(); };
export const weekAdd = (ws, n) => weekStart(ws + (n * 7 + .5) * DAY);

/* --- Months --- */
export const monthOf = ms => { const d = new Date(ms); return d.getFullYear() * 12 + d.getMonth(); };
const pad2 = n => String(n).padStart(2, "0");
// "YYYY-MM", the start every day key in that month shares.
export const monthPrefix = m => Math.floor(m / 12) + "-" + pad2(m % 12 + 1);
export const inMonth = (ms, m) => monthOf(ms) === m;

/* --- Month grid --- */
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

// HTML for one month: a header with previous/next buttons, a Sunday-first grid, then `footer` (HTML).
// `day(key, date)` says how to show a day: null for a plain day, or { cls, label } for a marked one,
// which becomes a button (class "cal-d on <cls>", aria-label "<long date>: <label>"). Buttons carry
// data-act="cal-mv" data-d="±1" (month arrows) and data-act="cal-day" data-d="<key>" (days) for the
// page's click handler. Styling is the .cal* rules in styles.css.
export function monthGrid({ month, day = () => null, selected = null, canNext = true, prevIcon = "", nextIcon = "", footer = "" }) {
  const y = Math.floor(month / 12), mo = month % 12, first = new Date(y, mo, 1), days = new Date(y, mo + 1, 0).getDate();
  const lead = first.getDay(), today = dstr(Date.now()), pre = monthPrefix(month);
  const label = first.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  let h = `<div class="cal"><div class="cal-nav"><button class="icon-btn" data-act="cal-mv" data-d="-1" aria-label="Previous month">${prevIcon}</button><b>${esc(label)}</b><button class="icon-btn" data-act="cal-mv" data-d="1" aria-label="Next month" ${canNext ? "" : "disabled"}>${nextIcon}</button></div>
  <div class="cal-grid">${WEEKDAYS.map(d => `<span class="cal-wd">${d}</span>`).join("")}${"<span></span>".repeat(lead)}`;
  for (let d = 1; d <= days; d++) {
    const k = pre + "-" + pad2(d), e = day(k, new Date(y, mo, d));
    if (!e) { h += `<span class="cal-d${k === today ? " today" : ""}"><span class="num">${d}</span></span>`; continue; }
    h += `<button class="cal-d on ${e.cls}${k === today ? " today" : ""}" data-act="cal-day" data-d="${k}" aria-pressed="${selected === k}" aria-label="${esc(new Date(y, mo, d).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }))}: ${esc(e.label)}"><span class="num">${d}</span></button>`;
  }
  return h + `</div>${footer}</div>`;
}
