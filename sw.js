// Copia sin conexión. Siempre intenta primero la red, para que las actualizaciones lleguen solas.
const C="comanda-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.webmanifest","icon-192.png","icon-512.png"])));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
// Las voces grabadas no cambian: primero la copia guardada, así suenan al instante y sin conexión.
const V="comanda-voz-1";
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(/\/audio\/v\/[ej]\//.test(u.pathname)){e.respondWith(caches.open(V).then(c=>c.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.status===200)c.put(e.request,r.clone());return r}))));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./"))))});

// Recordatorio: si hoy no se ha hecho la clase y ya es mediodía, avisa (una vez por día).
const pad=n=>String(n).padStart(2,"0");
const dia=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
async function recordar(){const c=await caches.open("comanda-state");const r=await c.match("estado");if(!r)return;const st=await r.json();
  const now=new Date(),hoy=dia(now);if(st.fin||st.last===hoy||now.getHours()<12)return;
  const a=await c.match("avisado");if(a&&(await a.text())===hoy)return;
  await c.put("avisado",new Response(hoy));
  const ayer=dia(new Date(now-864e5));const viva=st.last===ayer&&st.streak>0;
  return self.registration.showNotification("Hey, ¿qué pasa contigo hoy?",{body:viva?"Te espera la Clase "+st.cls+". 15 minutos y salvas tu racha de "+st.streak+(st.streak===1?" día.":" días."):"Hoy no has hecho la Clase "+st.cls+". Son 15 minutos: entra y la quitamos de en medio.",icon:"icon-192.png",badge:"icon-192.png",tag:"comanda"})}
self.addEventListener("periodicsync",e=>{if(e.tag==="comanda-recordar")e.waitUntil(recordar())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window"}).then(l=>l.length?l[0].focus():self.clients.openWindow("./")))});
