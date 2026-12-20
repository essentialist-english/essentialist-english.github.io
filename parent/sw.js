// 설치용 최소 서비스워커: 캐시 없이 통과. 앱은 항상 최신으로 열려요.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){});
