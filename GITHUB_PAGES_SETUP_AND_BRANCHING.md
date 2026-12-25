# GitHub Pages TEST PWA Setup & Branching Guide
1. Create a **separate** GitHub repository or `test-pwa` branch (do NOT touch any existing live Production repo).
2. Upload the contents of this ZIP (`index.html`, `config.js`, `manifest.json`, `sw.js`, `offline.html`, `icons/`).
3. Open `config.js` and paste **only** your private Apps Script **TEST** Web App URL (`access: "MYSELF"`). Production URL is actively blocked by `BLOCKED_PROD_MARKER`.
4. Enable **Settings → Pages → Branch: `test-pwa` / `(root)`** to serve over HTTPS.
5. **What updates via GitHub Wrapper vs Apps Script Deployment:**
   - **GitHub Wrapper update only (no GAS deploy):** PWA Logo/Icons, `manifest.json` name/theme colors, `offline.html`, `sw.js` caching/update banner, wrapper shell.
   - **Requires new Apps Script Deployment:** `Code.gs` backend/RBAC/API changes, `Index.html` UI/dashboard/exam changes, `ReceiptTemplate.html`, `AppFont.html`, `appsscript.json`.
6. Bump `CACHE_VERSION` in `sw.js` and `?v=X.Y.Z` in `index.html` & `manifest.json` on every icon/release change so old caches & logos are automatically purged on `activate`.
