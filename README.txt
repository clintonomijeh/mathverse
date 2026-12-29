MATHVERSE — ARCADE UNIVERSE REBUILD

Files:
- index.html: complete standalone application (HTML, CSS and modular game functions)
- manifest.webmanifest: installable web app metadata
- sw.js: offline app-shell cache

Deploy:
1. Extract this ZIP.
2. Upload the three files inside mathverse_batch1 to the root of your GitHub Pages repository.
3. Commit changes and open the GitHub Pages URL.
4. On Android Chrome, use menu > Add to Home screen / Install app.

Batch status:
- Ten game portals are included: Target Sum, Math Merge, Balance Scale, Close Enough,
  Number Grid, Factor Capture, Equation Snake, Venn Sort, Angle Shot and Sequence Bridge.
- Each portal has a distinct visual atmosphere and its own interactive mechanic.
- Local profile, XP, coins, records and theme preferences are persisted in browser storage.
- Offline shell caching is enabled after the first successful online load.

Limitations:
- Online accounts, synchronized multiplayer and global leaderboards require a real backend and are not represented as available.
- This is an evolving arcade build; full physical-device performance and gameplay QA should be completed after deployment.
