// Clean-up service worker.
// Removes the old offline layer (which was showing a blank screen on the
// iPhone Home Screen app) and lets every page load straight from GitHub.
// It does NOT touch saved logs (those live in localStorage, not here).
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(cs => cs.forEach(c => { try { c.navigate(c.url); } catch (err) {} }))
      .catch(() => {})
  );
});
// No fetch handler: every request goes straight to the network.
