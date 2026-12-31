MATHVERSE — MODULAR BUILD
=========================

This package was created from the index.html you supplied. It preserves the original
HTML interface, CSS, game registrations and application logic while separating the
stylesheet, shared JavaScript, game registration sections, manifest and service worker.

CONTENTS
--------
index.html              Application shell
css/styles.css          Original stylesheet, extracted from the supplied HTML
js/core.js              Shared foundation and common helpers
js/main.js              Application orchestration and startup logic
js/games/               Individual game registration files (23 original games + Sky Builder)
manifest.json            Installable web-app metadata
service-worker.js        Same-origin app-shell caching for offline use
assets/                  Folders ready for artwork, 3D models, textures, sounds and fonts
icons/                   Folder ready for app icons

IMPORTANT IMPLEMENTATION NOTES
-------------------------------
- The original game logic is preserved; this is a structural extraction, not a full rewrite.
- Some helper code originally sat between game registrations. To preserve execution order
  and avoid breaking existing gameplay, that adjacent helper code remains beside the
  corresponding game registration.
- The original app uses browser localStorage for saved progress.
- The service worker caches the app shell. External libraries/assets loaded from third-party
  CDNs may still require an internet connection unless later vendored locally.
- App icons (192, 512, maskable, Apple touch, favicon) are included in icons/ and listed in manifest.json. Replace them with your own artwork any time, keeping the same file names.
- The service worker is network-first: a new deploy is picked up on the next load, and the cache is only the offline fallback. Bump CACHE_NAME in service-worker.js when you add or rename files.
- The original source contains Sky Builder in addition to the 23 individually registered
  GAMES.push entries, so the package includes 24 game files total.

UPLOAD TO RENDER
----------------
1. Download and unzip this package.
2. Open the extracted MathVerse-Modular folder.
3. Upload the CONTENTS of that folder to the ROOT of your GitHub repository.
   Do not upload the outer MathVerse-Modular folder as a nested folder.
4. Keep Render settings as:
   Branch: main
   Root Directory: blank
   Build Command: blank
   Publish Directory: .
5. Commit the uploaded files and allow Render to deploy.
6. Test the deployed site. Keep a copy of your previous working index.html so you can
   roll back if needed.

Do not delete the currently live version until the replacement has been tested.
