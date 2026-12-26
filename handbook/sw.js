// The handbook moved. This clears the old offline copy away.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.delete('jims-handbook-2').then(()=>self.registration.unregister())));
