'use strict';
(()=> {
 const config=JSON.parse(document.getElementById('edition-data').textContent);
 const {places,messages,lang}=config;
 const q=id=>document.getElementById(id);
 const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
 const panels=all('.home-panel');
 const tracks=all('audio');
 const storageKey='bqTranslatedProgress:'+lang;
 let done=new Set(),trigger=null,map=null,mapLoad=null,userLayer=null,requestId=0;
 try{const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(saved))done=new Set(saved.filter(id=>places.some(p=>p.id===id)));}catch{}
 const clearAudio=()=>tracks.forEach(a=>a.pause());
 function save(){try{localStorage.setItem(storageKey,JSON.stringify([...done]))}catch{}}
 function renderProgress(){
  q('progress-count').textContent=done.size+' / '+places.length;
  q('progress-points').textContent=String(done.size*100);
  q('progress-bar').value=done.size;
  for(const p of places){
   const state=document.querySelector('[data-progress="'+p.id+'"]');
   state.textContent=done.has(p.id)?messages.done:'';
   const feedback=document.querySelector('[data-feedback="'+p.id+'"]');
   if(done.has(p.id)){feedback.textContent=messages.done;feedback.dataset.correct='true';
    all('[data-stop="'+p.id+'"]').forEach(b=>{b.disabled=true;if(Number(b.dataset.answer)===p.answer)b.dataset.right='true'});}
  }
 }
 function closePanels(focus=true){
  clearAudio();requestId++;
  panels.forEach(p=>p.hidden=true);
  all('[data-open]').forEach(b=>b.setAttribute('aria-expanded','false'));
  if(focus&&trigger)trigger.focus();
 }
 function open(name,button,scroll=true){
  closePanels(false);if(button)trigger=button;
  const panel=q('panel-'+name);if(!panel)return;
  panel.hidden=false;
  all('[data-open]').forEach(b=>b.setAttribute('aria-expanded',String(b===button)));
  if(scroll){panel.scrollIntoView({block:'start'});q('title-'+name).focus({preventScroll:true});}
  if(name==='explore')ensureMap();
  if(name==='progress')renderProgress();
  if(name==='audio')filterAudio();
 }
 function openGuide(id,button){
  q('audioSearch').value='';
  open('audio',button||q('welcomeAudio'),false);
  const el=q(id);if(el){el.scrollIntoView({block:'start'});el.focus({preventScroll:true});}
 }
 function filterAudio(){
  const query=q('audioSearch').value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
  let n=0;for(const p of places){
   const card=q(p.id), target=(p.name+' '+p.address+' Antoni Gaudí').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
   card.hidden=!target.includes(query);if(card.hidden)card.querySelector('audio').pause();else n++;
  }
  q('audio-count').textContent=n?String(n)+' / '+places.length:messages.empty;
 }
 function loadLeaflet(){
  if(window.L)return Promise.resolve(window.L);
  if(mapLoad)return mapLoad;
  mapLoad=new Promise((resolve,reject)=>{
   const link=document.createElement('link');link.rel='stylesheet';link.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.append(link);
   const script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
   let settled=false;const finish=(error)=>{if(settled)return;settled=true;clearTimeout(timer);error?reject(error):resolve(window.L)};
   const timer=setTimeout(()=>finish(new Error('Map timeout')),8000);
   script.onload=()=>window.L?finish():finish(new Error('Map unavailable'));script.onerror=()=>finish(new Error('Map unavailable'));document.head.append(script);
  });
  return mapLoad;
 }
 async function ensureMap(){
  try{
   const L=await loadLeaflet();
   if(q('panel-explore').hidden)return null;
   if(map){map.invalidateSize();return map;}
   q('edition-map').hidden=false;
   map=L.map('edition-map',{scrollWheelZoom:false}).setView([41.3976,2.1697],14);
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
   const bounds=[];
   for(const p of places){
    const marker=L.marker([p.lat,p.lng],{title:p.name,alt:p.name}).addTo(map);
    const popup=document.createElement('div'), label=document.createElement('strong'), button=document.createElement('button');
    label.textContent=p.name;button.type='button';button.textContent=messages.guide;button.addEventListener('click',()=>openGuide(p.id,q('welcomeAudio')));popup.append(label,document.createElement('br'),button);marker.bindPopup(popup);bounds.push([p.lat,p.lng]);
   }
   map.fitBounds(bounds,{padding:[28,28],maxZoom:15});return map;
  }catch{q('edition-map').hidden=true;q('map-status').textContent=messages.mapFallback;return null;}
 }
 function distance(lat,lng,p){const rad=Math.PI/180,dLat=(p.lat-lat)*rad,dLng=(p.lng-lng)*rad;const a=Math.sin(dLat/2)**2+Math.cos(lat*rad)*Math.cos(p.lat*rad)*Math.sin(dLng/2)**2;return 6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));}
 function locate(){
  const id=++requestId,status=q('gps-status');status.textContent=messages.gpsWait;
  if(!navigator.geolocation){status.textContent=messages.gpsError;return;}
  navigator.geolocation.getCurrentPosition(async pos=>{
   if(id!==requestId||q('panel-explore').hidden)return;
   const {latitude:lat,longitude:lng,accuracy}=pos.coords;
   const nearest=places.map(p=>({p,km:distance(lat,lng,p)})).sort((a,b)=>a.km-b.km)[0];
   status.textContent=messages.gpsOk+' (±'+Math.round(accuracy)+' m). '+messages.near+': '+nearest.p.name+' · '+messages.distance+': '+new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(nearest.km)+' km.';
   const m=await ensureMap();if(!m||id!==requestId||q('panel-explore').hidden)return;
   const L=window.L;if(userLayer)userLayer.remove();
   userLayer=L.layerGroup([L.circle([lat,lng],{radius:accuracy,color:'#1677db',fillOpacity:.12}),L.circleMarker([lat,lng],{radius:7,color:'#fff',weight:2,fillColor:'#1677db',fillOpacity:1})]).addTo(m);
   m.fitBounds([[lat,lng],[nearest.p.lat,nearest.p.lng]],{padding:[24,24],maxZoom:16});
  },()=>{if(id===requestId)status.textContent=messages.gpsError},{enableHighAccuracy:true,timeout:12000,maximumAge:30000});
 }
 function foodLink(){const p=places.find(x=>x.id===q('food-area').value)||places[0];const query=q('food-cuisine').value+' '+p.name+' Barcelona';const u=new URL('https://www.google.com/maps/search/');u.searchParams.set('api','1');u.searchParams.set('query',query);u.searchParams.set('hl',lang);q('food-search').href=u.href;}
 all('[data-open]').forEach(b=>b.addEventListener('click',()=>{open(b.dataset.open,b);if(b.dataset.gps)locate();}));
 all('[data-close]').forEach(b=>b.addEventListener('click',()=>closePanels()));
 all('[data-guide-open]').forEach(b=>b.addEventListener('click',()=>openGuide(b.dataset.guideOpen,q('welcomeAudio'))));
 q('audioSearch').addEventListener('input',filterAudio);
 q('locate-user').addEventListener('click',locate);
 q('food-cuisine').addEventListener('change',foodLink);q('food-area').addEventListener('change',foodLink);foodLink();
 for(const a of tracks){
  a.addEventListener('play',()=>tracks.forEach(b=>{if(a!==b)b.pause()}));
  a.addEventListener('error',()=>{a.nextElementSibling.textContent=lang==='ca'?'No s’ha pogut carregar l’àudio. Comprova la connexió o llegeix la transcripció.':'Audio could not be loaded. Check your connection or read the transcript.'});
  a.addEventListener('playing',()=>{a.nextElementSibling.textContent=''});
 }
 all('[data-answer]').forEach(b=>b.addEventListener('click',()=>{
  const p=places.find(x=>x.id===b.dataset.stop);if(!p||done.has(p.id))return;
  const feedback=document.querySelector('[data-feedback="'+p.id+'"]');
  if(Number(b.dataset.answer)!==p.answer){feedback.textContent=messages.incorrect;feedback.dataset.correct='false';return;}
  done.add(p.id);save();renderProgress();feedback.textContent=messages.correct;
 }));
 all('[data-bq-language]').forEach(select=>select.addEventListener('change',()=>{
  const value=select.value;if(!['es','ca','en'].includes(value))return;
  try{localStorage.setItem('bqPreferredLanguage',value)}catch{}
  location.assign(new URL(select.dataset.root+value+'/'+(value==='es'?'?welcome=1':''),document.baseURI).href);
 }));
 window.addEventListener('pagehide',clearAudio);
 renderProgress();filterAudio();
 if('serviceWorker' in navigator)navigator.serviceWorker.register('../sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});
})();
