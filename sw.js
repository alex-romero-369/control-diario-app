const CACHE_NAME = "control-diario-pwa-v4";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

// En iOS Safari (icono en pantalla de inicio), interceptar navegaciones con
// event.respondWith puede provocar "el servidor no responde". Dejamos que el
// navegador gestione la carga de forma nativa; la cola offline sigue activa en localStorage.
self.addEventListener("fetch", (event) => {
  if (event.request.mode === "navigate") return;
  if (event.request.method !== "GET") return;
});
