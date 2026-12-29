// Keep stock, credentials and configuration out of offline storage.
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate'||!event.request.url.startsWith(self.registration.scope))return;
 event.respondWith(fetch(event.request).catch(()=>new Response(
  '<!doctype html><html lang="id"><meta name="viewport" content="width=device-width, initial-scale=1"><title>StockFlow</title><body style="font:16px system-ui;color:#122348;padding:9%"><h1>StockFlow</h1><p>Sambungkan perangkat ke internet untuk melihat stok terbaru.</p><button style="background:#235cf0;color:white;padding:14px 24px;border:0;border-radius:14px;font:inherit" onclick="location.reload()">Coba lagi</button></body></html>',
  {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
 )))
});
