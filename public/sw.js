// Zakat Calculator Hanafi - Service Worker (Version 3.0)
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// جب ایڈمن کی طرف سے نوٹیفکیشن بھیجا جائے
self.addEventListener('push', (event) => {
  let data = {
    title: 'Zakat Calculator Hanafi',
    body: 'سونے چاندی کے ریٹس اور زکوٰۃ کی نئی معلومات',
    icon: '/icon-192.png?v=3.0',
    badge: '/favicon.png?v=3.0',
    url: '/'
  };

  try {
    if (event.data) {
      const payload = event.data.json();
      data = { ...data, ...payload };
    }
  } catch (e) {
    if (event.data) {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    icon: data.icon || '/icon-192.png?v=3.0',
    badge: data.badge || '/favicon.png?v=3.0',
    dir: 'rtl',
    lang: 'ur',
    vibrate: [100, 50, 100],
    data: {
      url: data.url || '/'
    }
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// جب صارف نوٹیفکیشن پر کلک کرے
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});

// Fetch handler required for Chrome installability. Network-only:
// no caching, so pages and prices are never stale.
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
