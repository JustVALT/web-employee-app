// Service worker minimal agar bisa dipasang (PWA). Semua data tetap online lewat Supabase.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of clients) {
      if ("focus" in client) {
        await client.focus();
        return;
      }
    }
    await self.clients.openWindow(self.registration.scope);
  })());
});
self.addEventListener("fetch", () => {});
