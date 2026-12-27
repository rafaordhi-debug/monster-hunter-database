/* Monster Hunter Database - service worker.
   Estrategia: la página (navegación) va network-first para no quedarse
   atrapado en una versión vieja al actualizar; los recursos propios
   (assets/, manifest, iconos) van stale-while-revalidate. Funciona igual
   con imágenes .webp (Muse) o .svg (GitHub Pages): solo cachea lo que
   la página pide de verdad y un recurso que falte no rompe nada. */
var CACHE = "mh-database-v1";
var CORE = ["./", "index.html", "manifest.webmanifest",
  "assets/icon-192.png", "assets/icon-512.png", "assets/og-image.png"];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){
      return Promise.all(CORE.map(function(u){
        return c.add(u).catch(function(){ /* si falta, se cacheará al pedirlo */ });
      }));
    }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET") return;
  var url;
  try{ url = new URL(req.url); }catch(err){ return; }
  if(url.origin !== self.location.origin) return; /* externos: red directa */

  if(req.mode === "navigate"){
    e.respondWith(
      fetch(req).then(function(res){
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put("index.html", copy); });
        return res;
      }).catch(function(){
        return caches.match("index.html").then(function(hit){
          return hit || caches.match("./");
        });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function(hit){
      var network = fetch(req).then(function(res){
        if(res && res.ok){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); });
        }
        return res;
      }).catch(function(){ return hit; });
      return hit || network;
    })
  );
});
