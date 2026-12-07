# Spot Me

A phone-first workout log for two people. Pick Back, Legs, Arms, Chest, Shoulders, Full body or Cardio, log sets together (or for each other), and keep every exercise badge fresh.

- **Plans:** pick a workout and the app fills it with exercises, due and overdue badges first. Full body takes one move from each lifting group, big compound lifts first. Swap, reorder, add or remove moves. Choose Gym or Home; Home only uses the moves listed in `HOME` in `exercises.js`. At the gym, plans and Swap use the gear picked on the Train page first (machines, cables and bodyweight to start); turned-off gear only fills spots nothing else can.
- **Workouts:** weight and reps go in on a built-in number pad (big keys, +/- steps, no phone keyboard). Each exercise can be shown in lb or kg; kg weights also show the pounds. Rest timer, optional warm-up walk, pause, plate math and playlist ideas. Finish sits at the top of the workout. A workout left open long after its last set can be finished from the Train page, and it ends at the last set. Each person can have their own workout going at the same time.
- **Body weight:** a weigh-in a day for each person, in lb or kg, with a trend chart and change since the last and first weigh-in (Stats → Body weight). The Body weight button at the top of the Train page goes straight there with the number pad open.
- **Busy now?:** buttons on the Train page open VASA Clinton and VASA Layton in Google Maps, which shows a live busyness bar. Apps can't read that data directly.
- **Badges:** every exercise is a badge whose ring drains over time. It is green for 7 days, then yellow, then red after 14 (adjustable in Settings).
- **Milestones:** awards that never expire.
- **History and Stats:** a calendar (blue for Blake, pink for Lauren, orange for both), a list view, strength trends, personal records and weekly volume.
- **Moves:** 107 exercises with how-to steps, filterable by workout and by equipment.
- **Sync:** both phones share one log through Firebase (Firestore with anonymous sign-in). It also works offline at the gym and catches up when the phone reconnects.
- **Install:** add it to your home screen from Safari or Chrome.

Static site with no build step. `config.js` holds the Firebase web config. Those values are public identifiers, not secrets; access is controlled by the Firestore rules. When you release a change, bump `APP_VERSION` in `app.js` and `CACHE` in `sw.js` together so phones pick up the new version.

Weights are always stored in lb. Data lives in Firestore under `households/{id}`: `workouts/{id}`, `meta/settings` (goals, timers, `units` for exercises shown in kg, `gymEq`, `bwUnit`) and `meta/body` (weigh-ins: `{ a: { "YYYY-MM-DD": { t, w } }, b: { … } }`).
