// Lentera Cendekia Student PWA Service Worker
// Immediate activation to satisfy PWA installability requirements
self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

// Essential fetch handler for PWA criteria
self.addEventListener('fetch', () => {})
