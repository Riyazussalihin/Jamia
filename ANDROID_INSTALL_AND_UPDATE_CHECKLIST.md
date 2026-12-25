# Android Chrome PWA Install & Update Checklist (ALL PENDING)
- [ ] PENDING: Wrapper hosted on HTTPS GitHub Pages `test-pwa` branch with valid TEST Web App URL in `config.js`
- [ ] PENDING: Chrome DevTools → Application → Manifest shows zero errors, `192x192`, `512x512`, `maskable` icons loaded
- [ ] PENDING: Chrome DevTools → Application → Service Workers shows `sw.js` active with scope `./`
- [ ] PENDING: Android Chrome "Install app" / "Add to Home screen" installs with Burgundy + Ivory + Gold icon
- [ ] PENDING: Home Screen launch opens standalone (`display: standalone`) and loads private `MYSELF` TEST Web App
- [ ] PENDING: Bump `CACHE_VERSION` (`v2.0.0` → `v2.0.1`) and confirm Update Banner appears & reloads cleanly
- [ ] PENDING: Change icon version (`?v=2.0.1`) and confirm old icon cache is deleted on `activate`
- [ ] PENDING: Confirm Production URL pasted into `config.js` is actively blocked by `BLOCKED_PROD_MARKER`
