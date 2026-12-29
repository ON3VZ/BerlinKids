{
const $=i=>document.getElementById(i);
const lees=()=>{try{return JSON.parse(localStorage.getItem('berlijnapp')||'{}')}catch(e){return{}}};
const S=lees();S.v??={};
/* persoonlijke instellingen: staan enkel op dit toestel, nooit in de code van de site */
if(!S.p&&self.PRIVE)S.p=self.PRIVE;
const P=S.p||{},D=structuredClone(DATA),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function veilig(x){if(Array.isArray(x))return x.map(veilig);if(typeof x!=='string')return x;const d=new DOMParser().parseFromString(x,'text/html');d.querySelectorAll('script,iframe,object,embed,link,meta,style,form,base').forEach(e=>e.remove());d.querySelectorAll('*').forEach(e=>[...e.attributes].forEach(a=>{if(/^on/i.test(a.name)||/^\s*javascript:/i.test(a.value))e.removeAttribute(a.name)}));return d.body.innerHTML}
for(const [k,v] of Object.entries(P.o||{})){const a=k.split('.');let x=D;while(a.length>1)x=x?.[a.shift()];if(x&&!/^(__proto__|constructor|prototype)$/.test(a[0]))x[a[0]]=veilig(v)}
D.days.forEach((d,i)=>{if(P.tl?.[d.id])d.tl=P.tl[d.id];if(P.start){const t=new Date(P.start+'T12:00');t.setDate(t.getDate()+i);if(!isNaN(t)){const s=t.toLocaleDateString('nl-BE',{weekday:'long',day:'numeric',month:'long'});d.d=s[0].toUpperCase()+s.slice(1)}}});
const W=D.days.flatMap(d=>d.w.map(w=>({...w,d}))),hotel=P.hotel||{};
/* dagboek: eigen sleutel, los van de instellingen */
const BK='berlijndagboek',B0=()=>({dev:Math.random().toString(36).slice(2,10),s:{},n:{},tel:0,op:0});
let B;try{B=JSON.parse(localStorage.getItem(BK))}catch(e){}if(!B?.dev)B=B0();
const wie=()=>{const r=Array.isArray(P.wie)?P.wie.filter(x=>typeof x==='string'&&x.trim()):[];return r.length?r:['Wij']};
const boekweg=(tel=1)=>{B.tel+=tel;try{localStorage.setItem(BK,JSON.stringify(B));return true}catch(e){alert('Bewaren lukt niet op dit toestel. Maak een reservekopie in Dagboek.');return false}};
const sleutels=()=>new Set([...W.flatMap(x=>x.s.map((_,i)=>x.id+':'+i)),...D.days.map(d=>'dag:'+d.id)]);
const mijn=k=>B.n[k]?.[B.dev]?.x||'',ander=k=>Object.entries(B.n[k]||{}).filter(([d,o])=>d!==B.dev&&o.x).map(([,o])=>o.x);
const punten=k=>Object.entries(B.s[k]||{}).filter(([,o])=>o.v),gem=k=>{const p=punten(k);return p.length?p.reduce((a,[,o])=>a+o.v,0)/p.length:0};
const ster=(v,m=5)=>'★'.repeat(v)+'☆'.repeat(m-v);
const sterrij=(k,p,j)=>{const v=B.s[k]?.[p]?.v||0;return `<div class="sr" role="group" aria-label="Score van ${esc(p)}"><span>${teken1(DIER[P.dier?.[p]]?P.dier[p]:'beer')}${esc(p)}</span>${[1,2,3,4,5].map(i=>`<button type="button" data-p="${j}" data-s="${i}" class="${i<=v?'vol':''}" aria-label="${i} van 5" aria-pressed="${i===v}">${i<=v?'★':'☆'}</button>`).join('')}</div>`};
const schrijf=(k,t)=>`<label class="vld" for="n-${k.replace(':','-')}">${t}<textarea rows="3" data-n="${k}" id="n-${k.replace(':','-')}">${esc(mijn(k))}</textarea></label>${ander(k).map(x=>`<p class="ander">${esc(x)}</p>`).join('')}`;
function boekvak(k){return `<div class="boek" data-k="${k}"><h2>${DOE[k].stil?'Hoeveel indruk maakte dit?':'Jullie score'}</h2><div class="srs">${wie().map((p,j)=>sterrij(k,p,j)).join('')}</div>${schrijf(k,'Voor het dagboek')}</div>`}
addEventListener('input',e=>{const k=e.target.dataset?.n;if(!k)return;(B.n[k]??={})[B.dev]={x:e.target.value.slice(0,5000),t:Date.now()};boekweg()});
addEventListener('click',e=>{const b=e.target.closest?.('.sr button');if(!b)return;const k=b.closest('.boek').dataset.k,p=wie()[b.dataset.p],v=+b.dataset.s,o=(B.s[k]??={});o[p]={v:o[p]?.v===v?0:v,t:Date.now()};boekweg();const r=b.closest('.sr'),i=[...r.children].indexOf(b);r.outerHTML=sterrij(k,p,b.dataset.p);document.querySelector(`.boek[data-k="${k}"] .srs`).children[b.dataset.p].children[i].focus({preventScroll:true})});
function samen(o){const ok=sleutels(),leeg=!Object.keys(B.s).length&&!Object.keys(B.n).length;if(leeg&&/^[a-z0-9]{4,12}$/.test(o.b?.dev||''))B.dev=o.b.dev;
  for(const [k,m] of Object.entries(o.b?.s||{}))if(ok.has(k))for(const [p,x] of Object.entries(m||{})){const v=Math.round(x?.v),t=+x?.t||0;if(p==='__proto__'||!(v>=0&&v<=5))continue;const h=(B.s[k]??={});if(!(h[p]?.t>=t))h[p]={v,t}}
  for(const [k,m] of Object.entries(o.b?.n||{}))if(ok.has(k))for(const [d,x] of Object.entries(m||{})){const t=+x?.t||0;if(!/^[a-z0-9]{4,12}$/.test(d)||typeof x?.x!=='string')continue;const h=(B.n[k]??={});if(!(h[d]?.t>=t))h[d]={x:x.x.slice(0,5000),t}}
  for(const k in o.v||{})if(o.v[k]===true&&/^[\w-]+$/.test(k))S.v[k]=true;
  if(!S.p&&o.p&&typeof o.p==='object')S.p=o.p;bewaar();if(leeg)B.op=Date.now();return boekweg(leeg?0:1)}
async function deel(inhoud,naam,type){const f=new File([inhoud],naam,{type});try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return true}}catch(e){if(e.name==='AbortError')return false}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=naam;a.click();return true}
const kopie=()=>JSON.stringify({soort:'berlijn-dagboek',b:{dev:B.dev,s:B.s,n:B.n},v:S.v,p:S.p||null});
async function veiligstellen(){const t=B.tel,d=new Date().toLocaleDateString('sv');if(await deel(kopie(),`Berlijn dagboek ${d}.txt`,'text/plain')){B.tel-=t;B.op=Date.now();boekweg(0)}if(view==='boek')boek()}
const stand=()=>B.tel?`Nog geen reservekopie van je laatste ${B.tel===1?'wijziging':'wijzigingen'}.`:B.op?`Reservekopie gemaakt op ${new Date(B.op).toLocaleDateString('nl-BE',{day:'numeric',month:'long'})}.`:'Nog niets ingevuld.';
function verhaal(img){const top=W.flatMap(x=>x.s.map((s,i)=>[s.n,gem(x.id+':'+i)])).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,5);
  let h=top.length?`<h2>Onze top ${top.length}</h2><ol>${top.map(x=>`<li>${x[0]} (${x[1].toFixed(1).replace('.',',')} van 5)</li>`).join('')}</ol>`:'';
  for(const d of D.days){const dn=[mijn('dag:'+d.id),...ander('dag:'+d.id)].filter(Boolean);let q='';
    for(const x of d.w)x.s.forEach((s,i)=>{const k=x.id+':'+i,p=punten(k),t=[mijn(k),...ander(k)].filter(Boolean);if(!p.length&&!t.length)return;
      q+=`<article class="bl"><h3>${s.n}</h3>${s.f?`<figure><img src="${img(s.f)}" alt=""><figcaption>Foto: ${s.cr}, via Wikimedia Commons</figcaption></figure>`:''}${p.map(([a,o])=>`<p class="pt"><b>${esc(a)}</b> <span aria-label="${o.v} van 5">${ster(o.v)}</span></p>`).join('')}${t.map(y=>`<p class="nt">${esc(y)}</p>`).join('')}</article>`});
    if(q||dn.length)h+=`<h2>${d.d}</h2>${dn.map(y=>`<p class="nt">${esc(y)}</p>`).join('')}${q}`}
  return h}
function boek(){const v=$('v-boek'),h=verhaal(f=>`img/${f}.jpg`);
  v.innerHTML=`<h1>Ons dagboek</h1><p>${wie().map(esc).join(', ')}</p><p id="kop-st" class="${B.tel?'nog':'goed'}">${stand()}</p><div class="rij"><button type="button" id="b-kop">Bewaar reservekopie</button><button type="button" class="z" id="b-pag">Dagboek met foto's</button></div>
  <details><summary>Zo blijft het dagboek veilig</summary><p>Je scores en teksten staan op dit toestel. Enkel je surfgeschiedenis wissen raakt ze niet. Wis je ook cookies en sitegegevens, of verwijder je de app, dan zijn ze hier weg.</p><p>Bewaar daarom elke avond een reservekopie in Bestanden, je mail of WhatsApp. Dat bestand staat los van de browser. Hieronder zet je het terug. Bewaar het ook na de reis: elke score en tekst hangt vast aan de juiste stop, dus er kan een fotoboek van gemaakt worden. Je kan zo ook het dagboek van de andere gsm toevoegen.</p></details>
  <label class="vld" for="b-in">Reservekopie terugzetten of dagboek toevoegen<input type="file" id="b-in" accept=".txt,.json,text/plain,application/json"></label><p id="b-zeg" role="status"></p>
  <div class="boek">${schrijf('dag:'+w.d.id,`Hoe was ${w.d.d.toLowerCase()}?`)}</div>
  ${h||'<p>Geef bij een stop sterren of schrijf iets op. Dan verschijnt het hier.</p>'}`;
  $('b-kop').onclick=veiligstellen;
  $('b-in').onchange=async e=>{let o;try{o=JSON.parse(await e.target.files[0].text())}catch(x){}if(o?.soort!=='berlijn-dagboek')return $('b-zeg').textContent='Dit is geen dagboekbestand van deze app.';const nieuw=!S.p;if(samen(o)){if(nieuw&&S.p)return location.reload();boek();meter();$('b-zeg').textContent='Toegevoegd aan het dagboek.'}};
  $('b-pag').onclick=async()=>{const k=$('b-pag');k.disabled=true;k.textContent='Even geduld...';const m={};for(const x of W)for(const [i,s] of x.s.entries())if(s.f&&!m[s.f]&&(punten(x.id+':'+i).length||[mijn(x.id+':'+i),...ander(x.id+':'+i)].some(Boolean)))try{const b=await(await fetch(`img/${s.f}.jpg`)).blob();m[s.f]=await new Promise(r=>{const l=new FileReader();l.onload=()=>r(l.result);l.readAsDataURL(b)})}catch(e){}
    const t=`<!DOCTYPE html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Ons dagboek van Berlijn</title><style>body{font:17px/1.5 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:20px;color:#222}h1{color:#a81d13;font-size:36px}h2{border-top:5px solid #c8281c;padding-top:10px;margin-top:36px}figure{margin:0}img{width:100%;max-height:320px;object-fit:cover;border-radius:8px}figcaption{font-size:12px;color:#555}.pt{margin:4px 0}.pt span{color:#b07400;font-size:20px}.nt{white-space:pre-wrap}article{break-inside:avoid;margin-bottom:28px}</style><h1>Ons dagboek van Berlijn</h1><p>${wie().map(esc).join(', ')}</p>${verhaal(f=>m[f]||'')}</html>`;
    k.disabled=false;k.textContent='Klaar, tik om te delen';k.onclick=()=>deel(t,'Berlijn dagboek met foto.html','text/html')}}
const bewaar=()=>{try{localStorage.setItem('berlijnapp',JSON.stringify(S))}catch(e){}};
let w=W.find(x=>x.id===S.w)||W[0],n=Math.min(S.n??0,w.s.length+1),view='route',pos=null,volg=null,mee=false,laatst='',levend=false;
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
const nav=(p,m='walking')=>`https://www.google.com/maps/dir/?api=1&travelmode=${m}&destination=${p[0]}%2C${p[1]}`,kijk=s=>'https://www.google.com/maps/search/?api=1&query='+s.p.join('%2C'),thuis=()=>'https://www.google.com/maps/dir/?api=1&travelmode=transit&destination='+encodeURIComponent([hotel.naam,hotel.adres].filter(Boolean).join(', '));
const eind=()=>n===w.s.length+1;

/* kaart */
const map=L.map('kaart',{zoomControl:false,minZoom:11,maxZoom:19,zoomSnap:.5});
map.attributionControl.setPrefix('');map.createPane('gids').style.zIndex=150;
const BRON='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers';
D.maps.forEach((k,i)=>L.imageOverlay(k.f,k.b,{pane:'gids',zIndex:i+1,attribution:BRON}).addTo(map));
const osm=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,crossOrigin:true,attribution:BRON});
let fout=0;osm.on('tileload',()=>{levend=true;fout=0}).on('tileerror',()=>{if(++fout>5&&!levend)map.removeLayer(osm)});osm.addTo(map);
const laag=L.layerGroup().addTo(map);let ik,ring;
const icoon=(t,nu)=>L.divIcon({className:'',iconSize:[34,34],html:`<div class="speld${nu?' nu':''}" style="--k:${w.d.c}">${t}</div>`});
function teken(){laag.clearLayers();
  L.polyline(w.r,{color:'#fff',weight:10,opacity:.9}).addTo(laag);L.polyline(w.r,{color:w.d.c,weight:6}).addTo(laag);
  L.circleMarker(w.r[0],{radius:8,color:w.d.c,weight:4,fillColor:'#fff',fillOpacity:1}).addTo(laag).on('click',()=>ga(0));
  w.s.forEach((s,i)=>L.marker(s.p,{icon:icoon(i+1,n===i+1),zIndexOffset:n===i+1?500:0,title:s.n,alt:s.n}).addTo(laag).on('click',()=>ga(i+1)))}
const pas=()=>map.fitBounds(L.latLngBounds([...w.r,...w.s.map(s=>s.p)]),{padding:[34,34],animate:false});
function meld(h,t){const m=$('melding');m.innerHTML=h;m.hidden=false;clearTimeout(meld.t);if(t)meld.t=setTimeout(()=>m.hidden=true,t)}
const afst=p=>pos?map.distance(pos,p):null,ms=m=>m<1000?Math.round(m/10)*10+' m':(m/1000).toFixed(1).replace('.',',')+' km';
function plek(g){pos=[g.coords.latitude,g.coords.longitude];
  if(!ik){ik=L.marker(pos,{icon:L.divIcon({className:'',iconSize:[22,22],html:'<div class="ik"></div>'}),zIndexOffset:900,interactive:false}).addTo(map);ring=L.circle(pos,{radius:20,weight:1,color:'#1a62c9',fillOpacity:.12,interactive:false}).addTo(map);mee=true;map.setView(pos,17)}
  ik.setLatLng(pos);ring.setLatLng(pos).setRadius(Math.min(g.coords.accuracy,300));if(mee)map.panTo(pos);
  const a=document.querySelector('.afst');if(a&&n>0&&!eind())a.textContent=`Nog ${ms(afst(w.s[n-1].p))} in rechte lijn`;
  let i=-1,b=45;w.s.forEach((s,j)=>{const m=afst(s.p);if(m<b){b=m;i=j}});
  const id=w.id+i;if(i>=0&&id!==laatst){laatst=id;if(n!==i+1){meld(`Jullie zijn bij ${w.s[i].n}. <button type="button" id="toon">Lees erover</button>`,20000);$('toon').onclick=()=>{$('melding').hidden=true;ga(i+1,true)}}}}
function gpsfout(e){stop();const p=n>0&&!eind()?w.s[n-1].p:w.r[0];
  meld(e&&e.code===1&&location.hostname.includes('claude')||!isSecureContext||self!==top?`GPS werkt niet in deze voorproef. <a href="${nav(p)}">Open Google Maps</a>`:e&&e.code===1?'GPS staat uit voor deze app. Zet locatie aan in de instellingen van je browser.':'Geen GPS gevonden. Ga even buiten staan en probeer opnieuw.',12000)}
function stop(){if(volg!=null)navigator.geolocation.clearWatch(volg);volg=null;mee=false;pos=null;ik?.remove();ring?.remove();ik=ring=null;$('gps').classList.remove('aan');$('gps').textContent='Waar ben ik?'}
$('gps').onclick=()=>{if(volg!=null){if(mee)stop();else{mee=true;if(pos)map.setView(pos,17)}return}
  if(!navigator.geolocation)return gpsfout();$('gps').classList.add('aan');$('gps').textContent='GPS aan';volg=navigator.geolocation.watchPosition(plek,gpsfout,{enableHighAccuracy:true,maximumAge:5000,timeout:20000});wakker()};
map.on('dragstart',()=>mee=false);$('heel').onclick=()=>{mee=false;pas()};
$('groot').onclick=()=>{const g=$('v-route').classList.toggle('groot');$('groot').textContent=g?'Kleine kaart':'Grote kaart';map.invalidateSize();pas()};
let lock;async function wakker(){try{lock=await navigator.wakeLock?.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&volg!=null)wakker()});

/* voorlezen */
const kan='speechSynthesis'in self&&'SpeechSynthesisUtterance'in self;
const zwijg=()=>{if(kan)speechSynthesis.cancel();const b=$('lees');if(b)b.textContent='Lees voor'};
function spreek(h){if(speechSynthesis.speaking)return zwijg();const t=document.createElement('div');$('lees').textContent='Stop';
  const v=speechSynthesis.getVoices(),st=v.find(x=>/nl.BE/i.test(x.lang))||v.find(x=>/^nl/i.test(x.lang));
  h.forEach((x,i)=>{t.innerHTML=x;const u=new SpeechSynthesisUtterance(t.textContent);u.lang='nl-BE';if(st)u.voice=st;u.rate=.95;if(i===h.length-1)u.onend=()=>{const b=$('lees');if(b)b.textContent='Lees voor'};speechSynthesis.speak(u)})}

/* missies en stickers */
const sl=(x,i)=>x.id+':'+i,vid=(k,i)=>'d-'+k.replace(':','-')+'-'+i,qid=k=>'q-'+k.replace(':','-');
const klaar=k=>DOE[k].t.every((_,i)=>S.v[vid(k,i)])&&(!DOE[k].q||S.v[qid(k)]===true);
const alles=()=>W.flatMap(x=>x.s.map((_,i)=>sl(x,i))),stand1=()=>alles().filter(klaar).length;
const RANG=[[0,'Nieuwkomer'],[5,'Spoorzoeker'],[12,'Straatkenner'],[20,'Stadsvos'],[30,'Insider'],[43,'Echte Berliner']];
const rang=a=>RANG.filter(r=>r[0]<=a).pop(),volgend=a=>RANG.find(r=>r[0]>a);
const sticker=(x,i,extra='')=>{const s=x.s[i],k=sl(x,i),d=DOE[k];return `<span class="stk ${extra}" style="--r:${(i*37%13)-6}deg;--k:${x.d.c}">${d.stil?teken1('bloem'):STICK[k]?teken1(STICK[k]):s.f?`<img src="img/${s.f}.jpg" alt="">`:teken1('uur')}</span>`};
const SOORT={z:'Zoek',d:'Doe',f:'Foto',p:'Praat',s:'Stil'};
const mix=(k,a)=>{let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))%997;return a.map((x,i)=>[x,(i*7+h)%3]).sort((p,q)=>p[1]-q[1]).map(p=>p[0])};
function missies(k){const d=DOE[k];return `<section class="mis" data-k="${k}"><h2>${d.stil?'Stil moment':'Missies'}</h2>${d.stil?'<p>Hier stierven of leden mensen. Doe het rustig aan.</p>':''}${d.t.map((m,i)=>`<label class="taak" for="${vid(k,i)}"><input type="checkbox" id="${vid(k,i)}"${S.v[vid(k,i)]?' checked':''}><span><b>${SOORT[m[0]]}</b>${m[1]}</span></label>`).join('')}${d.q?vraag(k):''}<div class="buit">${buit(k)}</div></section>`}
function vraag(k){const q=DOE[k].q,g=S.v[qid(k)]===true;return `<div class="vraag"><h3>${q[0]}</h3>${mix(k,q[1]).map(a=>`<button type="button" class="${g&&a===q[1][0]?'juist':''}"${g?' disabled':''}>${a}</button>`).join('')}<p class="uitleg" role="status">${g?'Juist. '+q[2]:''}</p></div>`}
function buit(k){const [a,b]=k.split(':'),x=W.find(y=>y.id===a),d=DOE[k];if(klaar(k))return `${sticker(x,+b)}<p><b>${d.stil?'Dank je om hier stil te staan.':'Sticker binnen!'}</b><br>Hij hangt op jullie stickerwand.</p>`;const r=d.t.filter((_,i)=>!S.v[vid(k,i)]).length,q=d.q&&!S.v[qid(k)];return `<span class="stk leeg"></span><p>Nog ${[r?`${r} ${r===1?'missie':'missies'}`:'',q?'de vraag':''].filter(Boolean).join(' en ')} voor deze sticker.</p>`}
function feest(k){if(DOE[k].stil||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const e=document.querySelector('.buit .stk');e?.classList.add('plak');navigator.vibrate?.(60);const p=document.createElement('div');p.className='spat';p.innerHTML=Array.from({length:18},(_,i)=>`<i style="--a:${i*20}deg;--d:${70+i*29%60}px;background:${['#ffd400','#e23b2e','#1a62c9','#2f9e57'][i%4]}"></i>`).join('');e?.append(p);setTimeout(()=>p.remove(),1200)}
function gedaan(k,voor){bewaar();boekweg();document.querySelector('.mis .buit').innerHTML=buit(k);if(!voor&&klaar(k))feest(k);meter()}
$('blad').addEventListener('change',e=>{if(!e.target.closest('.taak'))return;const k=e.target.closest('.mis').dataset.k,v=klaar(k);S.v[e.target.id]=e.target.checked;gedaan(k,v)});
$('blad').addEventListener('click',e=>{const b=e.target.closest('.vraag button');if(!b)return;const k=b.closest('.mis').dataset.k,q=DOE[k].q,v=klaar(k);if(b.textContent===q[1][0]){S.v[qid(k)]=true;b.closest('.vraag').outerHTML=vraag(k);gedaan(k,v)}else{b.classList.add('mis1');b.disabled=true;document.querySelector('.uitleg').textContent='Niet juist. Kijk nog eens in het verhaal.'}});
function meter(){const a=stand1();$('meter').innerHTML=`<b>${a}</b><span>/${alles().length}</span>`;$('meter').setAttribute('aria-label',`${a} van ${alles().length} stickers. Open de stickerwand.`)}

/* route */
const lijn=()=>`<ol class="lijnk">${w.s.map((s,i)=>`<li class="${klaar(sl(w,i))?'af':''}${n===i+1?' nu':''}"><button type="button" data-s="${i+1}" aria-label="Stop ${i+1}: ${s.n}"></button></li>`).join('')}</ol>`;
function blad(){const m=w.s.length+1;let h=`<div class="pag"><button id="vor" type="button"${n?'':' disabled'}>Vorige</button><span>${n===0?'':eind()?'Einde':`Stop ${n} van ${m-1}`}</span><button id="vol" type="button"${eind()?' disabled':''}>${n===0?'Start':'Volgende'}</button></div>${lijn()}`;
  if(n===0)h+=`<h1 class="bord"><small>Wandeling ${w.nr}</small>${w.t}</h1><p class="snel">${w.sub}.</p><p>${w.km} km, ${w.mn} min stappen, ${w.tot}.</p><div class="rij"><a href="${nav(w.r[0],'transit')}">Metro of bus naar de start</a><a class="z" href="${nav(w.r[0])}">Te voet naar de start</a></div><section class="mis"><h2>Zoek onderweg</h2><p>${w.hunt.length} dingen op deze route. Wie ziet ze eerst?</p><div class="rij"><button type="button" id="naarspeur">Open de zoeklijst</button></div></section>
  <details><summary>Zo geraak je aan de start</summary><ol>${li(w.go)}</ol></details><details><summary>Waarom deze route?</summary><p>${w.why}</p></details><details><summary>Voor de volwassenen</summary><h3>Moe of weinig tijd?</h3><p>${w.short}</p><h3>Pauze en toilet</h3><p>${w.rest}</p><p><a href="${w.g}">Hele route in Google Maps</a></p></details>`;
  else if(eind()){const a=w.s.filter((_,i)=>klaar(sl(w,i))).length,z=w.hunt.filter((_,i)=>S.v[w.id+i]).length;h+=`<h1 class="bord"><small>Eindhalte</small>${w.t}</h1><p class="snel">${a} van ${w.s.length} stickers en ${z} van ${w.hunt.length} zoekdingen.</p><div class="rij muurtje">${w.s.map((s,i)=>klaar(sl(w,i))?sticker(w,i):'<span class="stk leeg"></span>').join('')}</div><div class="rij"><button type="button" id="naarmuur">Naar de stickers</button><button type="button" class="z" id="naarspeur">Zoeklijst</button><button type="button" class="z" id="naarboek">Dagboek</button></div>${w.back.length?`<h2>Hoe nu verder</h2><ol>${li(w.back)}</ol>`:''}${hotel.naam||hotel.adres?`<div class="rij"><a class="z" href="${esc(thuis())}">Terug naar het hotel</a></div>`:''}`}
  else{const s=w.s[n-1],a=afst(s.p),k=sl(w,n-1);
    if(s.on.length)h+=`<div class="on"><b class="k">Onderweg zie je</b><ul>${li(s.on)}</ul></div>`;
    h+=`<h1 class="bord"><small>Stop ${n}</small>${s.n}</h1><p class="afst">${a==null?'':`Nog ${ms(a)} in rechte lijn`}</p><div class="rij"><a href="${nav(s.p)}">Te voet erheen</a><a class="z" href="${nav(s.p,'transit')}">Metro of bus</a></div>${s.f?`<figure><img src="img/${s.f}.jpg" alt="${s.n}"><figcaption>Foto: ${s.cr}, via Wikimedia Commons</figcaption></figure>`:''}<p class="snel">${s.q}</p>${kan?'<div class="rij"><button class="z" id="lees" type="button">Lees voor</button></div>':''}
    <details${S.open?' open':''} id="verhaal"><summary>Het hele verhaal</summary>${s.v}${s.u.map(x=>`<p>${x}</p>`).join('')}${s.x?`<figure class="toen"><img src="img/${s.x[0]}.jpg" alt=""><figcaption><b>Toen.</b> ${s.x[1]} Foto: ${s.x[2]}, via Wikimedia Commons</figcaption></figure>`:''}</details>
    ${missies(k)}${boekvak(k)}<details><summary>Uren, prijs en links</summary>${`<table>${[['Halte',s.ov],...s.i].map(x=>`<tr><th>${x[0]}</th><td>${x[1]}</td></tr>`).join('')}</table>`}<div class="rij">${s.l.map(x=>`<a class="z" href="${x[1]}">${x[0]}</a>`).join('')}<a class="z" href="${kijk(s)}">Toon op Google Maps</a></div></details>`}
  $('blad').innerHTML=h;$('vor').onclick=()=>ga(n-1,true);$('vol').onclick=()=>ga(n+1,true);$('blad').querySelector('.lijnk').onclick=e=>{const b=e.target.closest('button');if(b)ga(+b.dataset.s,true)};
  const v=$('verhaal');if(v)v.ontoggle=()=>{S.open=v.open;bewaar()};if($('lees'))$('lees').onclick=()=>{const s=w.s[n-1];spreek([s.n+'.',s.q,...($('verhaal').open?s.u:[])])};for(const [i,x] of[['naarboek','boek'],['naarspeur','speur'],['naarmuur','muur']])if($(i))$(i).onclick=()=>toon(x)}
function ga(i,z){zwijg();n=Math.max(0,Math.min(i,w.s.length+1));S.w=w.id;S.n=n;bewaar();teken();blad();if(n===0||eind())pas();else if(!mee)map.setView(w.s[n-1].p,Math.max(map.getZoom(),16),{animate:false});if(z)scrollTo(0,0)}
function kies(id){w=W.find(x=>x.id===id);laatst='';kop();ga(0,true);toon(view)}

/* andere delen */
function kop(){document.documentElement.style.setProperty('--c',w.d.c);
  $('dagen').innerHTML=D.days.map(d=>`<button type="button" data-d="${d.id}" class="${d===w.d?'aan':''}" aria-label="${d.d}">${d.id[0].toUpperCase()+d.id[1]}</button>`).join('');
  $('wand').innerHTML=w.d.w.map(x=>`<button type="button" data-w="${x.id}" class="${x.id===w.id?'aan':''}"><i class="nr">${x.nr}</i>${x.t}</button>`).join('')}
$('dagen').onclick=e=>{const b=e.target.closest('button');if(b)kies(D.days.find(d=>d.id===b.dataset.d).w[0].id)};
$('wand').onclick=e=>{const b=e.target.closest('button');if(b)kies(b.dataset.w)};
function dag(){const d=w.d,leeg=!d.tl.some(t=>t[0]);$('v-dag').innerHTML=`<h1>${d.d}</h1><p class="snel">${d.h}</p><p>${d.i}</p><ul class="tl">${d.tl.map(t=>`<li><b>${esc(t[0])||'...'}</b><span>${esc(t[1])}</span></li>`).join('')}</ul>${leeg?'<p>Nog geen uren ingevuld. Vul ze hier in of laad jullie bestand bij Instellingen.</p>':''}<div class="rij"><button type="button" id="pas">Uren aanpassen</button><a class="z" href="https://www.bvg.de/de">Metro en bus (BVG)</a>${hotel.naam||hotel.adres?`<a class="z" href="${esc(thuis())}">Naar het hotel</a>`:''}</div>${d.e.length?`<div class="tip"><h3 style="margin-top:0">Goed om weten</h3>${d.e.map(x=>`<p>${x}</p>`).join('')}</div>`:''}`;$('pas').onclick=pasaan}
function pasaan(){const d=w.d,rij=(t,i)=>`<div class="ur"><input type="time" id="u-${i}" aria-label="Uur" value="${esc((t[0]||'').replace('.',':').padStart(t[0]?5:0,'0'))}"><input type="text" id="x-${i}" aria-label="Wat" value="${esc(t[1])}"></div>`;let k=d.tl.length;
  $('v-dag').innerHTML=`<h1>${d.d}</h1><p>Maak een regel leeg om ze te schrappen. Alles blijft op dit toestel.</p><div id="uren">${d.tl.map(rij).join('')}</div><div class="rij"><button class="z" type="button" id="bij">Regel toevoegen</button></div><div class="rij"><button type="button" id="ok">Bewaren</button><button class="z" type="button" id="weg">Annuleren</button></div>`;
  $('bij').onclick=()=>{$('uren').insertAdjacentHTML('beforeend',rij(['',''],k));$('x-'+k++).focus()};$('weg').onclick=dag;
  $('ok').onclick=()=>{const r=[];for(let i=0;i<k;i++){const x=$('x-'+i).value.trim();if(x)r.push([$('u-'+i).value.replace(':','.').replace(/^0(\d)/,'$1'),x])}
    r.sort((a,b)=>a[0]&&b[0]?parseFloat(a[0])-parseFloat(b[0]):0);d.tl=r;S.p={...P,...S.p,tl:{...(S.p?.tl||{}),[d.id]:r}};bewaar();dag();scrollTo(0,0)}}
function speur(){const t=W.flatMap(x=>x.hunt.map((_,i)=>x.id+i)),tel=()=>t.filter(k=>S.v[k]).length;
  $('v-speur').innerHTML=`<h1 class="bord"><small>Zoeklijst wandeling ${w.nr}</small>${w.t}</h1><p><b class="score">${tel()} van ${t.length}</b> gevonden op de hele reis.</p>${w.hunt.map((h,i)=>`<label class="taak" for="s-${w.id+i}"><input type="checkbox" id="s-${w.id+i}"${S.v[w.id+i]?' checked':''}><span>${h}</span></label>`).join('')}`;
  $('v-speur').onchange=e=>{S.v[e.target.id.slice(2)]=e.target.checked;bewaar();boekweg();document.querySelector('.score').textContent=`${tel()} van ${t.length}`}}
function muur(){const a=stand1(),r=rang(a),v=volgend(a);$('v-muur').innerHTML=`<div class="rang"><p>Jullie rang</p><h1>${r[1]}</h1><p>${a} van ${alles().length} stickers.${v?` Nog ${v[0]-a} tot ${v[1]}.`:' Hoger kan niet.'}</p><div class="balk"><i style="width:${a/alles().length*100}%"></i></div></div>${W.map(x=>`<section class="wandje"><h2><i class="nr" style="--k:${x.d.c}">${x.nr}</i>${x.t}</h2><div>${x.s.map((s,i)=>`<button type="button" data-w="${x.id}" data-s="${i+1}" aria-label="${s.n}${klaar(sl(x,i))?', sticker binnen':', nog te halen'}">${klaar(sl(x,i))?sticker(x,i):`<span class="stk leeg">${i+1}</span>`}</button>`).join('')}</div></section>`).join('')}`;
  $('v-muur').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;w=W.find(x=>x.id===b.dataset.w);laatst='';kop();toon('route');ga(+b.dataset.s,true)}}
/* wie speelt mee */
function ploeg(){const oud=(Array.isArray(P.wie)?P.wie:[]).map(x=>({o:x,n:x,d:P.dier?.[x]})),K=Object.keys(DIER);let L=oud.length?oud:[{n:''},{n:''}];L.forEach((x,i)=>{if(!DIER[x.d])x.d=K[i%6]});
  const pak=()=>L.forEach((x,i)=>x.n=$('p-'+i).value),pr=()=>{$('v-ploeg').innerHTML=`<h1 class="bord"><small>Berlijn te voet</small>Wie gaat er mee?</h1><p class="snel">Doe missies, verdien stickers en geef elke plek een score.</p>${L.map((x,i)=>`<div class="speler"><label class="vld" for="p-${i}">Naam<input type="text" id="p-${i}" maxlength="20" autocomplete="off" value="${esc(x.n)}"></label><div class="dieren" role="group" aria-label="Kies een stadsdier">${K.map(k=>`<button type="button" data-i="${i}" data-d="${k}" class="${k===x.d?'aan':''}" aria-label="${DIER[k]}" aria-pressed="${k===x.d}">${teken1(k)}</button>`).join('')}</div></div>`).join('')}<p>Deze dieren leven echt in en rond Berlijn. Behalve de beer: die staat op het wapenschild.</p><div class="rij">${L.length<8?'<button type="button" class="z" id="p-bij">Nog iemand</button>':''}<button type="button" id="p-ok">Klaar</button></div>`;
    $('v-ploeg').querySelectorAll('.dieren').forEach(d=>d.onclick=e=>{const b=e.target.closest('button');if(b){pak();L[b.dataset.i].d=b.dataset.d;pr()}});if($('p-bij'))$('p-bij').onclick=()=>{pak();L.push({n:'',d:K[L.length%6]});pr();$('p-'+(L.length-1)).focus()};
    $('p-ok').onclick=()=>{pak();const G=[];for(const x of L){x.n=x.n.trim();if(x.n&&!G.some(y=>y.n===x.n)&&!/^(__proto__|constructor|prototype)$/.test(x.n))G.push(x)}
      for(const m of Object.values(B.s)){const c={...m};for(const x of G)if(x.o&&x.o!==x.n&&c[x.o]){m[x.n]=c[x.o];if(!G.some(y=>y.n===x.o))delete m[x.o]}if(!oud.length&&G[0]&&c.Wij){m[G[0].n]=c.Wij;delete m.Wij}}
      boekweg(0);S.p={...(S.p||{}),wie:G.map(x=>x.n),dier:Object.fromEntries(G.map(x=>[x.n,x.d]))};S.begin=1;bewaar();location.reload()}};pr()}
/* offline: staat elk bestand op dit toestel? */
async function offline(){const z=$('offl'),zeg=(t,ok)=>{z.textContent=t;z.className=ok?'goed':'nog'};
  if(self!==top||!('serviceWorker'in navigator)||!isSecureContext)return zeg('Dit is de voorproef. Offline werkt enkel in de echte app op je beginscherm.');
  zeg('Even nakijken...');const f=['index.html','app.css','app.js','data.js','kids.js','font/barlow-latin-500-normal.woff2','font/barlow-latin-700-normal.woff2','font/barlow-condensed-latin-800-normal.woff2','leaflet.js','leaflet.css',...new Set(JSON.stringify(DATA).match(/img\/[\w-]+\.jpg/g).concat(W.flatMap(x=>x.s.flatMap(s=>[s.f,s.x?.[0]].filter(Boolean).map(y=>`img/${y}.jpg`)))))];
  try{await Promise.race([navigator.serviceWorker.ready,new Promise(r=>setTimeout(r,8000))]);navigator.storage?.persist?.();const k=(await caches.keys()).find(x=>x.startsWith('berlijn-')),c=await caches.open(k||'berlijn-hulp');let m=0;
    for(const x of f)if(!await c.match(x))try{await c.add(x)}catch(e){m++}
    m?zeg(`Nog niet klaar voor offline: ${m} van ${f.length} bestanden ontbreken. Zoek wifi en tik op Offline nakijken.`):zeg(`Klaar voor offline. Alle ${f.length} bestanden staan op deze gsm.`,true)}
  catch(e){zeg('Nakijken lukt niet. Open de app opnieuw met internet.')}}
function info(){const v=$('v-info');if(v.innerHTML)return;v.className='info';v.innerHTML='<h1>Meer</h1><p id="offl" role="status"></p><div class="rij"><button type="button" id="i-dag">Dagplan</button><button type="button" id="i-pl">Wie speelt mee</button><button type="button" class="z" id="inst">Instellingen</button><button type="button" class="z" id="klaar">Offline nakijken</button></div>'+D.info.map(x=>`<details><summary>${x[0]}</summary>${x[1]}</details>`).join('')+'<p><small>Kaart: © OpenStreetMap-bijdragers. Foto\'s: Wikimedia Commons, maker en licentie staan erbij. Prijzen en uren zijn van eind december 2026.</small></p>';
  $('inst').onclick=()=>toon('inst');$('i-dag').onclick=()=>toon('dag');$('i-pl').onclick=()=>toon('ploeg');$('klaar').onclick=offline;offline();v.querySelectorAll('input').forEach(c=>{c.checked=!!S.v[c.id];c.onchange=()=>{S.v[c.id]=c.checked;bewaar()}})}
const pakket=()=>JSON.stringify({soort:'berlijn-te-voet',...(S.p||{})});
function laad(t){let p;try{p=JSON.parse(t)}catch(e){}if(!p||p.soort!=='berlijn-te-voet')return 'Dit is geen instellingenbestand van deze app.';if(!p.wie?.length&&S.p?.wie){p.wie=S.p.wie;p.dier=S.p.dier}S.p=p;bewaar();location.reload();return 'Geladen.'}
function inst(){const h=S.p?.hotel||{},v=$('v-inst'),zeg=x=>$('zeg').textContent=x;
  v.innerHTML=`<h1>Instellingen</h1><p>Dit staat enkel op dit toestel. Op de site zelf staat niets over jullie reis.</p><label class="vld" for="i-start">Eerste reisdag (maandag)<input type="date" id="i-start" value="${esc(S.p?.start)}"></label><label class="vld" for="i-naam">Hotel<input type="text" id="i-naam" autocomplete="off" value="${esc(h.naam)}"></label><label class="vld" for="i-adres">Adres van het hotel<input type="text" id="i-adres" autocomplete="off" value="${esc(h.adres)}"></label><div class="rij"><button type="button" id="i-ok">Bewaren</button></div><p id="zeg" role="status"></p>
  <h2>Jullie bestand laden</h2><p>In het bestand zitten hotel, datums, uren, boekingslijst en restaurants. Laad het één keer op elke gsm.</p><label class="vld" for="i-bestand">Kies het bestand<input type="file" id="i-bestand" accept=".json,application/json,text/plain"></label><details><summary>Of plak de tekst</summary><textarea id="i-tekst" rows="4" aria-label="Tekst van de instellingen"></textarea><div class="rij"><button type="button" class="z" id="i-plak">Laad deze tekst</button></div></details>
  <h2>Doorgeven aan een andere gsm</h2><p>Heb je uren of hotel aangepast? Geef ze zo door.</p><div class="rij">${self===top?'<button type="button" id="i-deel">Deel als bestand</button>':''}<button type="button" class="z" id="i-kopie">Kopieer als tekst</button></div>
  <h2>Wissen</h2><p>Het dagboek blijft staan.</p><div class="rij"><button type="button" class="z" id="i-wis">Wis instellingen op dit toestel</button></div>`;
  $('i-ok').onclick=()=>{S.p={...(S.p||{}),start:$('i-start').value,hotel:{naam:$('i-naam').value.trim(),adres:$('i-adres').value.trim()}};bewaar();location.reload()};
  $('i-bestand').onchange=async e=>{const f=e.target.files[0];if(f)zeg(laad(await f.text()))};$('i-plak').onclick=()=>zeg(laad($('i-tekst').value));
  $('i-kopie').onclick=()=>navigator.clipboard.writeText(pakket()).then(()=>zeg('Gekopieerd. Plak het in een bericht aan de andere gsm.'),()=>zeg('Kopiëren lukt niet op dit toestel.'));
  if($('i-deel'))$('i-deel').onclick=async()=>{await deel(pakket(),'Berlijn instellingen.txt','text/plain')};
  let z=0;$('i-wis').onclick=()=>{if(!z++){$('i-wis').textContent='Zeker? Tik nog eens';return}S.p={leeg:1};bewaar();location.reload()}}
function toon(v){view=v;zwijg();for(const x of['route','dag','speur','muur','boek','info','inst','ploeg'])$('v-'+x).hidden=x!==v;document.querySelectorAll('#onder button').forEach(b=>b.classList.toggle('aan',b.dataset.v===(['inst','dag','ploeg'].includes(v)?'info':v)));if(v==='dag')dag();if(v==='speur')speur();if(v==='muur')muur();if(v==='ploeg')ploeg();if(v==='boek')boek();if(v==='info')info();if(v==='inst')inst();if(v==='route')map.invalidateSize();scrollTo(0,0)}
$('onder').onclick=e=>{const b=e.target.closest('button');if(b)toon(b.dataset.v)};
kop();map.setView(w.r[0],15);ga(n);meter();$('meter').onclick=()=>toon('muur');if(!S.begin&&!(P.wie||[]).length)toon('ploeg');else{toon('route');if(n===0)pas()}
const net=()=>{$('net').hidden=navigator.onLine;$('net').textContent='Geen internet. Kaart, gps, foto\'s en uitleg werken gewoon verder.';if(navigator.onLine&&!map.hasLayer(osm)&&self===top){fout=0;osm.addTo(map)}};
addEventListener('online',net);addEventListener('offline',net);net();
addEventListener('click',e=>{const a=e.target.closest?.('a[href^="http"]');if(a&&!navigator.onLine){e.preventDefault();$('net').textContent='Deze link heeft internet nodig. Volg intussen de lijn op de kaart in de app.';$('net').scrollIntoView({block:'nearest'})}});
if('serviceWorker'in navigator&&self===top&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
