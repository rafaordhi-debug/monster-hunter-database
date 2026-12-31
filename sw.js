/* Monster Hunter Database - service worker (GitHub Pages).
   Sin conexion de verdad: a peticion de la pagina (mensaje mh-precache)
   descarga la portada y las 311 imagenes a mh-images-v1 con progreso.
   Navegacion network-first; recursos cache-first con revalidacion. */
var CORE_CACHE = "mh-core-v2";
var IMG_CACHE = "mh-images-v1";
var CORE = ["./", "index.html", "manifest.webmanifest",
  "assets/icon-192.png", "assets/icon-512.png", "assets/og-image.png"];
var IMAGES = ["assets/hero.svg", "assets/monsters/agnaktor-glacial.svg", "assets/monsters/agnaktor.svg", "assets/monsters/ahtal-ka.svg", "assets/monsters/ajarakan.svg", "assets/monsters/akantor.svg", "assets/monsters/aknosom.svg", "assets/monsters/alatreon.svg", "assets/monsters/almudron-magma.svg", "assets/monsters/almudron.svg", "assets/monsters/altaroth.svg", "assets/monsters/amatsu.svg", "assets/monsters/anjanath-fulgureo-guardian.svg", "assets/monsters/anjanath-fulgureo.svg", "assets/monsters/anjanath.svg", "assets/monsters/anteka.svg", "assets/monsters/apceros.svg", "assets/monsters/aptonoth.svg", "assets/monsters/arkveld-curtido.svg", "assets/monsters/arkveld-guardian.svg", "assets/monsters/arkveld.svg", "assets/monsters/arzuros-ambar.svg", "assets/monsters/arzuros-apex.svg", "assets/monsters/arzuros.svg", "assets/monsters/astalos.svg", "assets/monsters/baggi.svg", "assets/monsters/balahara.svg", "assets/monsters/banbaro.svg", "assets/monsters/barioth-gelido.svg", "assets/monsters/barioth.svg", "assets/monsters/barnos.svg", "assets/monsters/barroth.svg", "assets/monsters/basarios-bermejo.svg", "assets/monsters/basarios.svg", "assets/monsters/bazelgeuse-curtido.svg", "assets/monsters/bazelgeuse-magma.svg", "assets/monsters/bazelgeuse.svg", "assets/monsters/behemoth.svg", "assets/monsters/beotodus.svg", "assets/monsters/bishaten-sanguina.svg", "assets/monsters/bishaten.svg", "assets/monsters/blango.svg", "assets/monsters/blangonga.svg", "assets/monsters/bnahabra.svg", "assets/monsters/bombadgy.svg", "assets/monsters/brachydios-colerico.svg", "assets/monsters/brachydios.svg", "assets/monsters/bulaqchi.svg", "assets/monsters/bulldrome.svg", "assets/monsters/bullfango.svg", "assets/monsters/ceadeus.svg", "assets/monsters/ceanataur-ferreo.svg", "assets/monsters/ceanataur.svg", "assets/monsters/cephadrome.svg", "assets/monsters/cephalos.svg", "assets/monsters/ceratonoth.svg", "assets/monsters/chameleos-elevado.svg", "assets/monsters/chameleos.svg", "assets/monsters/chatacabra.svg", "assets/monsters/comaqchi.svg", "assets/monsters/conga.svg", "assets/monsters/congalala.svg", "assets/monsters/dah-ren-mohran.svg", "assets/monsters/daimyo-hermitaur.svg", "assets/monsters/dalamadur.svg", "assets/monsters/dalthydon.svg", "assets/monsters/deviljho-curtido.svg", "assets/monsters/deviljho-salvaje.svg", "assets/monsters/deviljho.svg", "assets/monsters/diablos-apex.svg", "assets/monsters/diablos-curtido.svg", "assets/monsters/diablos-negra.svg", "assets/monsters/diablos-sanguinario.svg", "assets/monsters/diablos.svg", "assets/monsters/dodogama.svg", "assets/monsters/doshaguma-curtido.svg", "assets/monsters/doshaguma-guardian.svg", "assets/monsters/doshaguma.svg", "assets/monsters/duramboros.svg", "assets/monsters/espinas-llameante.svg", "assets/monsters/espinas.svg", "assets/monsters/fatalis-blanco.svg", "assets/monsters/fatalis-carmesi.svg", "assets/monsters/fatalis.svg", "assets/monsters/felyne.svg", "assets/monsters/fulmen-astalos.svg", "assets/monsters/gaismagorm.svg", "assets/monsters/gajau.svg", "assets/monsters/gammoth-glacial.svg", "assets/monsters/gammoth.svg", "assets/monsters/garangolm.svg", "assets/monsters/gargwa.svg", "assets/monsters/gastodon.svg", "assets/monsters/gendrome.svg", "assets/monsters/genprey.svg", "assets/monsters/giaprey.svg", "assets/monsters/gigginox-aterrador.svg", "assets/monsters/gigginox.svg", "assets/monsters/girros.svg", "assets/monsters/glavenus-acidico.svg", "assets/monsters/glavenus-inferno.svg", "assets/monsters/glavenus.svg", "assets/monsters/gobul.svg", "assets/monsters/gogmazios.svg", "assets/monsters/gore-magala-caotico.svg", "assets/monsters/gore-magala-curtido.svg", "assets/monsters/gore-magala.svg", "assets/monsters/goss-harag.svg", "assets/monsters/gran-baggi.svg", "assets/monsters/gran-girros.svg", "assets/monsters/gran-izuchi.svg", "assets/monsters/gran-jaggi.svg", "assets/monsters/gran-jagras.svg", "assets/monsters/gran-maccao.svg", "assets/monsters/gran-wroggi.svg", "assets/monsters/gravios-negro.svg", "assets/monsters/gravios.svg", "assets/monsters/gypceros.svg", "assets/monsters/hermitaur-petreo.svg", "assets/monsters/hermitaur.svg", "assets/monsters/hirabami.svg", "assets/monsters/hornetaur.svg", "assets/monsters/hypnocatrice.svg", "assets/monsters/ibushi-de-viento.svg", "assets/monsters/iodrome.svg", "assets/monsters/ioprey.svg", "assets/monsters/izuchi.svg", "assets/monsters/jaggi.svg", "assets/monsters/jaggia.svg", "assets/monsters/jagras.svg", "assets/monsters/jhen-mohran.svg", "assets/monsters/jin-dahaad-curtido.svg", "assets/monsters/jin-dahaad.svg", "assets/monsters/jyuratodus.svg", "assets/monsters/kecha-wacha.svg", "assets/monsters/kelbi.svg", "assets/monsters/kestodon.svg", "assets/monsters/khezu-rojo.svg", "assets/monsters/khezu.svg", "assets/monsters/kirin-archicurtido.svg", "assets/monsters/kirin-curtido.svg", "assets/monsters/kirin.svg", "assets/monsters/konchu.svg", "assets/monsters/kulu-ya-ku.svg", "assets/monsters/kulve-taroth.svg", "assets/monsters/kushala-daora-archicurtido.svg", "assets/monsters/kushala-daora-curtido.svg", "assets/monsters/kushala-daora-elevado.svg", "assets/monsters/kushala-daora.svg", "assets/monsters/lagiacrus-curtido.svg", "assets/monsters/lagiacrus-marmoreo.svg", "assets/monsters/lagiacrus.svg", "assets/monsters/lagombi-alud.svg", "assets/monsters/lagombi.svg", "assets/monsters/lala-barina.svg", "assets/monsters/lao-shan-lung.svg", "assets/monsters/lavasioth.svg", "assets/monsters/legiana-aullador.svg", "assets/monsters/legiana.svg", "assets/monsters/leshen-ancestral.svg", "assets/monsters/leshen.svg", "assets/monsters/ludroth-real.svg", "assets/monsters/ludroth.svg", "assets/monsters/lunagaron.svg", "assets/monsters/lunastra-archicurtida.svg", "assets/monsters/lunastra-curtida.svg", "assets/monsters/lunastra.svg", "assets/monsters/maccao.svg", "assets/monsters/magnamalo-maldito.svg", "assets/monsters/magnamalo.svg", "assets/monsters/malfestio-nebula.svg", "assets/monsters/malfestio.svg", "assets/monsters/malzeno-primordial.svg", "assets/monsters/malzeno.svg", "assets/monsters/melynx.svg", "assets/monsters/mizutsune-apex.svg", "assets/monsters/mizutsune-curtido.svg", "assets/monsters/mizutsune-violeta.svg", "assets/monsters/mizutsune.svg", "assets/monsters/monoblos-blanco.svg", "assets/monsters/monoblos.svg", "assets/monsters/moofah.svg", "assets/monsters/mosswine.svg", "assets/monsters/najarala.svg", "assets/monsters/nakarkos.svg", "assets/monsters/namielle-archicurtida.svg", "assets/monsters/namielle-curtida.svg", "assets/monsters/namielle.svg", "assets/monsters/nargacuga-argenteo.svg", "assets/monsters/nargacuga-curtido.svg", "assets/monsters/nargacuga-lunar.svg", "assets/monsters/nargacuga.svg", "assets/monsters/narwa-de-trueno.svg", "assets/monsters/narwa-la-creadora.svg", "assets/monsters/nergigante-archicurtido.svg", "assets/monsters/nergigante-curtido.svg", "assets/monsters/nergigante-regio.svg", "assets/monsters/nergigante.svg", "assets/monsters/nerscylla.svg", "assets/monsters/nibelsnarf.svg", "assets/monsters/nu-udra-archicurtido.svg", "assets/monsters/nu-udra-curtido.svg", "assets/monsters/nu-udra.svg", "assets/monsters/odogaron-ebano-guardian.svg", "assets/monsters/odogaron-ebano.svg", "assets/monsters/odogaron.svg", "assets/monsters/omega-planetes.svg", "assets/monsters/paolumu-sombrio.svg", "assets/monsters/paolumu.svg", "assets/monsters/plesioth-verde.svg", "assets/monsters/plesioth.svg", "assets/monsters/popo.svg", "assets/monsters/pukei-pukei-coral.svg", "assets/monsters/pukei-pukei.svg", "assets/monsters/quematrice.svg", "assets/monsters/qurupeco-carmesi.svg", "assets/monsters/qurupeco.svg", "assets/monsters/radobaan.svg", "assets/monsters/rajang-curtido.svg", "assets/monsters/rajang-rabioso.svg", "assets/monsters/rajang.svg", "assets/monsters/rakna-kadaki-pira.svg", "assets/monsters/rakna-kadaki.svg", "assets/monsters/rathalos-apex.svg", "assets/monsters/rathalos-celeste.svg", "assets/monsters/rathalos-curtido.svg", "assets/monsters/rathalos-guardian.svg", "assets/monsters/rathalos-maldito.svg", "assets/monsters/rathalos-plateado.svg", "assets/monsters/rathalos.svg", "assets/monsters/rathian-apex.svg", "assets/monsters/rathian-curtida.svg", "assets/monsters/rathian-dorada.svg", "assets/monsters/rathian-maldita.svg", "assets/monsters/rathian-rosa.svg", "assets/monsters/rathian.svg", "assets/monsters/remobra.svg", "assets/monsters/rey-dau-archicurtido.svg", "assets/monsters/rey-dau-curtido.svg", "assets/monsters/rey-dau.svg", "assets/monsters/rhenoplos.svg", "assets/monsters/rompopolo.svg", "assets/monsters/safi-jiiva.svg", "assets/monsters/seltas-reina.svg", "assets/monsters/seltas.svg", "assets/monsters/seregios-curtido.svg", "assets/monsters/seregios.svg", "assets/monsters/shagaru-magala-elevado.svg", "assets/monsters/shagaru-magala.svg", "assets/monsters/shamos.svg", "assets/monsters/shara-ishvalda.svg", "assets/monsters/shen-gaoren.svg", "assets/monsters/shogun-ceanataur.svg", "assets/monsters/slagtoth.svg", "assets/monsters/somnacanth-aurora.svg", "assets/monsters/somnacanth.svg", "assets/monsters/talioth.svg", "assets/monsters/tengen-mizutsune.svg", "assets/monsters/teostra-archicurtido.svg", "assets/monsters/teostra-curtido.svg", "assets/monsters/teostra-elevado.svg", "assets/monsters/teostra.svg", "assets/monsters/tetranadon.svg", "assets/monsters/tetsucabra-toro.svg", "assets/monsters/tetsucabra.svg", "assets/monsters/tigrex-curtido.svg", "assets/monsters/tigrex-guadana.svg", "assets/monsters/tigrex-pardo.svg", "assets/monsters/tigrex.svg", "assets/monsters/tobi-kadachi-vipero.svg", "assets/monsters/tobi-kadachi.svg", "assets/monsters/tzitzi-ya-ku.svg", "assets/monsters/ukanlos.svg", "assets/monsters/uragaan-vitreo.svg", "assets/monsters/uragaan.svg", "assets/monsters/uroktor.svg", "assets/monsters/uth-duna-archicurtido.svg", "assets/monsters/uth-duna-curtido.svg", "assets/monsters/uth-duna.svg", "assets/monsters/vaal-hazak-archicurtido.svg", "assets/monsters/vaal-hazak-esporeo.svg", "assets/monsters/vaal-hazak.svg", "assets/monsters/valstrax-carmesi-elevado.svg", "assets/monsters/valstrax-carmesi.svg", "assets/monsters/valstrax.svg", "assets/monsters/velkhana-archicurtida.svg", "assets/monsters/velkhana-curtida.svg", "assets/monsters/velkhana.svg", "assets/monsters/velocidrome.svg", "assets/monsters/velociprey.svg", "assets/monsters/vespoid.svg", "assets/monsters/volvidon.svg", "assets/monsters/wroggi.svg", "assets/monsters/wudwud.svg", "assets/monsters/xeno-jiiva-archicurtido.svg", "assets/monsters/xeno-jiiva.svg", "assets/monsters/xu-wu.svg", "assets/monsters/yama-tsukami.svg", "assets/monsters/yian-garuga-ciclope.svg", "assets/monsters/yian-garuga.svg", "assets/monsters/yian-kut-ku.svg", "assets/monsters/zamite.svg", "assets/monsters/zamtrios.svg", "assets/monsters/zinogre-apex.svg", "assets/monsters/zinogre-curtido.svg", "assets/monsters/zinogre-estigio.svg", "assets/monsters/zinogre-tormenta.svg", "assets/monsters/zinogre.svg", "assets/monsters/zoh-shia.svg", "assets/monsters/zorah-magdaros-archicurtido.svg", "assets/monsters/zorah-magdaros.svg"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CORE_CACHE).then(function(c){
    return Promise.all(CORE.map(function(u){ return c.add(u).catch(function(){}); }));
  }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){
      return (k === CORE_CACHE || k === IMG_CACHE) ? null : caches.delete(k);
    }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("message", function(e){
  if(!e.data || e.data.type !== "mh-precache") return;
  var port = e.ports && e.ports[0];
  function report(cached, failed, done){
    if(port) port.postMessage({type:"mh-offline-progress", cached:cached,
      total:IMAGES.length, failed:failed, done:!!done});
  }
  e.waitUntil(caches.open(IMG_CACHE).then(function(cache){
    return cache.keys().then(function(keys){
      var have = {};
      keys.forEach(function(req){ have[new URL(req.url).pathname] = true; });
      var todo = IMAGES.filter(function(u){
        return !have[new URL(u, self.registration.scope).pathname];
      });
      var cached = IMAGES.length - todo.length, failed = 0, i = 0;
      report(cached, failed, todo.length === 0);
      function worker(){
        if(i >= todo.length) return Promise.resolve();
        var u = todo[i++];
        return cache.add(u).then(function(){ cached++; },
          function(){ failed++; }).then(function(){
            report(cached, failed, cached + failed >= IMAGES.length);
            return worker();
          });
      }
      var workers = [];
      for(var w = 0; w < 6; w++) workers.push(worker());
      return Promise.all(workers);
    });
  }).catch(function(){ report(0, IMAGES.length, true); }));
});
self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET") return;
  var url;
  try{ url = new URL(req.url); }catch(err){ return; }
  if(url.origin !== self.location.origin) return;
  if(req.mode === "navigate"){
    e.respondWith(fetch(req).then(function(res){
      var copy = res.clone();
      caches.open(CORE_CACHE).then(function(c){ c.put("index.html", copy); });
      return res;
    }).catch(function(){
      return caches.match("index.html").then(function(hit){
        return hit || caches.match("./");
      });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function(hit){
    var network = fetch(req).then(function(res){
      if(res && res.ok){
        var copy = res.clone();
        var name = url.pathname.indexOf("/assets/") >= 0 ? IMG_CACHE : CORE_CACHE;
        caches.open(name).then(function(c){ c.put(req, copy); });
      }
      return res;
    }).catch(function(){ return hit; });
    return hit || network;
  }));
});
