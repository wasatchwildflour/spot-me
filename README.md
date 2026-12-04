# Spot Me

A phone-first workout log for two people. Pick Back, Legs, Arms, Chest, Shoulders or Cardio, log sets together (or for each other), and keep every exercise badge fresh.

- **Plans:** pick a workout and the app fills it with exercises, due and overdue badges first. Swap, reorder, add or remove moves. Choose Gym or Home; Home only uses the moves listed in `HOME` in `exercises.js`.
- **Workouts:** log weight and reps (minutes for cardio) per person, with a rest timer, an optional warm-up walk, pause, plate math and playlist ideas. Each person can have their own workout going at the same time.
- **Badges:** every exercise is a badge whose ring drains over time. It is green for 7 days, then yellow, then red after 14 (adjustable in Settings).
- **Milestones:** awards that never expire.
- **History and Stats:** a calendar (blue for Blake, pink for Lauren, orange for both), a list view, strength trends, personal records and weekly volume.
- **Sync:** both phones share one log through Firebase (Firestore with anonymous sign-in). It also works offline at the gym and catches up when the phone reconnects.
- **Install:** add it to your home screen from Safari or Chrome.

Static site with no build step. `config.js` holds the Firebase web config. Those values are public identifiers, not secrets; access is controlled by the Firestore rules. When you release a change, bump `APP_VERSION` in `app.js` and `CACHE` in `sw.js` together so phones pick up the new version.
