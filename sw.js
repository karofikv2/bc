/* Service worker tối giản — chỉ để Chrome nhận diện là ứng dụng cài được.
   KHÔNG lưu cache nội dung app, nên app luôn chạy bản mới nhất. */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { /* để trình duyệt tự xử lý */ });
