// Fatless · recibe las notificaciones aunque la app esté cerrada
const ICON = { fastStart: 'n-tape.png', meas: 'n-tape.png', water: 'n-water.png', eat: 'n-salad.png' };
const URL_ = { meas: './#progreso', water: './', eat: './#ayuno', fastStart: './#ayuno' };
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  const img = ICON[d.tag] || 'icon-192.png';
  e.waitUntil(self.registration.showNotification(d.title || 'Fatless', {
    body: d.body || '',
    icon: img,
    image: ICON[d.tag] ? img : undefined,
    badge: 'icon-192.png',
    tag: d.tag || undefined,
    data: { url: d.url || URL_[d.tag] || './' },
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) { c.navigate && c.navigate(url).catch(() => {}); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
