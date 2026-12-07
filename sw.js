/* おぼえるドリル：お休み中（2026-12-07〜）。ページは まず通信して、いちばん新しいものを出す（お休みの画面がすぐ出るように）。
   再開するときは publish_停止前_20261207 のファイルを使い、make_publish.py で作りなおす（VERが新しくなる）。 */
var VER = 'obo-pause-20261207';
self.addEventListener('install', function (e) { e.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VER && k !== 'obo-tr'; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { if (r && r.ok) { var cp = r.clone(); caches.open(VER).then(function (c) { c.put(e.request, cp); }); } return r; })
    .catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
