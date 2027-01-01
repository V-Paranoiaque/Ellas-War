// Push notifications of the website only: no cache, no fetch handler
self.addEventListener('push', (event) => {
  const { title, body, tag } = event.data.json().notification;
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      tag,
      icon: '/assets/favicon-normal.png',
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then(([tab]) => (tab ? tab.focus() : self.clients.openWindow('/')))
  );
});
