self.addEventListener('install', event =>
  event.waitUntil(self.skipWaiting())
);

self.addEventListener('activate', event =>
  event.waitUntil(self.clients.claim())
);

self.addEventListener('push', event => {
  event.waitUntil(
    self.registration.showNotification(
      '🐶 הגיע הזמן להוציא את הוגו!',
      {
        body: 'אל תשכח לצאת עם הוגו לטיול היום.',
        tag: 'hugo-daily',
        data: { type: 'hugo' }
      }
    )
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const url = new URL('./', self.registration.scope).href;
    const windows = await self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    });
    for (const client of windows) {
      if (client.url.startsWith(self.registration.scope) && 'focus' in client) {
        return client.focus();
      }
    }
    if (self.clients.openWindow) {
      return self.clients.openWindow(url);
    }
  })());
});
