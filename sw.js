const CACHE = "pixel-studio-5db8e5caf4fd";
const FILES = ["./","./assets/AnimationExport.worker-wHY2iP5w.js","./assets/WorkRender.worker-CMhWRTHf.js","./assets/core-BCBCSzK3.js","./assets/index-B1CWZPuS.js","./assets/index-Bp3gC88I.css","./assets/index-CExC6WRD.js","./assets/index-COrgPaa1.js","./icon-180.png","./icon-512.png","./index.html","./licenses/WebView2-LICENSE.txt","./licenses/_tauri-apps_api-LICENSE-MIT.txt","./licenses/fast-png-LICENSE.txt","./licenses/fflate-LICENSE.txt","./licenses/gifenc-LICENSE.md.txt","./licenses/iobuffer-LICENSE.txt","./licenses/react-LICENSE.txt","./licenses/react-dom-LICENSE.txt","./licenses/scheduler-LICENSE.txt","./manifest.webmanifest"];
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))),
    ),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("pixel-studio-") && k !== CACHE)
          .map((k) => caches.delete(k)),
      ),
    ),
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      // ignoreVary: サーバーの Vary ヘッダーで保存分が一致しなくなるのを防ぐ
      const hit = await c.match(e.request, {
        ignoreSearch: true,
        ignoreVary: true,
      });
      return hit || fetch(e.request);
    }),
  );
});
