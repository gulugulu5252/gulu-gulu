self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch {}
  const options = { body: d.body || 'Something new for you', icon: 'icon.png' };
  if (d.tag) { options.tag = d.tag; options.renotify = true; }
  e.waitUntil(self.registration.showNotification(d.title || 'GULUGULU', options));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(list => list[0] ? list[0].focus() : clients.openWindow('./')));
});
