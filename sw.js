// Service worker minimal : permet l'installation comme appli, sans mise en cache (toujours les derniers messages).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
