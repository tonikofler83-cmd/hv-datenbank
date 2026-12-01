// Installierbare App (PWA): Service Worker registrieren und Installationsknopf anbieten.
// Nur in index.html eingebunden – die claude.ai-Online-Fassung (online.html) lädt diese Datei nicht.
(function () {
  "use strict";
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(e => console.warn("Service Worker nicht registriert:", e)));
  }
  if (standalone) return;

  // Android / Chrome / Edge: eigener Installationsknopf
  const btn = document.getElementById("install");
  let deferred = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferred = e;
    btn.hidden = false;
  });
  btn.addEventListener("click", async () => {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice;
    deferred = null;
    btn.hidden = true;
  });
  window.addEventListener("appinstalled", () => { btn.hidden = true; });

  // iPhone/iPad: kein Installationsdialog, daher kurzer Hinweis (einmal pro Gerät ausblendbar)
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const hint = document.getElementById("iosHint");
  let seen = false;
  try { seen = localStorage.getItem("hvdb-ios-hint") === "1"; } catch (e) { /* privater Modus */ }
  if (ios && hint && !seen) {
    hint.hidden = false;
    document.getElementById("iosClose").addEventListener("click", () => {
      hint.hidden = true;
      try { localStorage.setItem("hvdb-ios-hint", "1"); } catch (e) { /* egal */ }
    });
  }
})();
