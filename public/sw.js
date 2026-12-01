// FuelDesk service worker — exists to make the app installable.
// Deliberately caches NOTHING: sales, stock and money figures must always
// come live from the server, never from a stale offline copy.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

// Network passthrough. If a page navigation fails (device offline), show a
// small offline notice instead of the browser's error page.
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(
    fetch(event.request).catch(
      () =>
        new Response(
          '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FuelDesk — Offline</title><body style="font-family:system-ui;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;color:#111"><div><h2>You are offline</h2><p>FuelDesk needs an internet connection. Reconnect and try again.</p><button onclick="location.reload()" style="padding:10px 20px;border:0;border-radius:8px;background:#1d4ed8;color:#fff;font-size:16px">Retry</button></div></body>',
          { headers: { "Content-Type": "text/html; charset=utf-8" } }
        )
    )
  );
});
