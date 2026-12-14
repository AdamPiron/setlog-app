// Replaces the old offline copy of the app, then removes itself, so people see that Setlog has moved.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil((async () => {
  // Only this app's copies: other sites share this address.
  for (const k of await caches.keys()) if (k.endsWith(self.registration.scope)) await caches.delete(k)
  await self.registration.unregister()
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url)
})()))
