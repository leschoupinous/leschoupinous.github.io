// Les Choupinous : fonctionne sans réseau. Le cœur de l'appli et tout le bouton Aide sont gardés dès la première visite,
// le reste (images des jeux, sons) est gardé au fur et à mesure qu'on s'en sert.
const V='choupinous-dff4430bf9';
const CORE=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./raccourci-carte-96.png", "./raccourci-carte-192.png", "./aide/attends.webp", "./aide/autrechose.webp", "./aide/bouton-aide.webp", "./aide/bruit.webp", "./aide/calin.webp", "./aide/calme.webp", "./aide/chaud.webp", "./aide/choupinou-soin.webp", "./aide/corps-dos-1.webp", "./aide/corps-dos-2.webp", "./aide/corps-dos-3.webp", "./aide/corps-dos-4.webp", "./aide/corps-dos-5.webp", "./aide/corps-dos-6.webp", "./aide/corps-dos-7.webp", "./aide/corps-dos-8.webp", "./aide/corps-face-1.webp", "./aide/corps-face-2.webp", "./aide/corps-face-3.webp", "./aide/corps-face-4.webp", "./aide/corps-face-5.webp", "./aide/corps-face-6.webp", "./aide/corps-face-7.webp", "./aide/corps-face-8.webp", "./aide/encore.webp", "./aide/faim.webp", "./aide/fatigue.webp", "./aide/fini.webp", "./aide/froid.webp", "./aide/jesaispas.webp", "./aide/jsqr.js", "./aide/m-animal.webp", "./aide/m-calin.webp", "./aide/m-copain.webp", "./aide/m-dehors.webp", "./aide/m-dessin.webp", "./aide/m-joue.webp", "./aide/m-mange.webp", "./aide/m-ri.webp", "./aide/non.webp", "./aide/oui.webp", "./aide/soif.webp", "./aide/stop.webp", "./aide/toilettes.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){ // la page : d'abord le réseau pour avoir la dernière version, sinon la copie gardée
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('./index.html',cp));return res}).catch(()=>caches.match('./index.html')));return}
  if(r.headers.get('range'))return; // sons lus par morceaux : laisser faire le navigateur
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')&&(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))
});
