/* Announcements: once per active browsing visit, shared between tabs. */
(()=>{
 if(window.CVAnnouncementVisit)return;
 const seenKey='cv-announcement-visit-seen-v3', activeKey='cv-announcement-active-v3', globalKey='cv-announcement-shown-v3';
 const gate='cv-announcement-visit-gate-v3', presence='cv-announcement-visit-active-v3';
 const id=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
 const read=(store,k)=>{try{return window[store].getItem(k)}catch{return null}};
 const write=(store,k,v)=>{try{window[store].setItem(k,v)}catch{}};
 let seen=read('sessionStorage',seenKey)==='1', live=false, release=null, heartbeat=null, ready;
 const mark=()=>{seen=true;write('sessionStorage',seenKey,'1')};
 const locks=typeof navigator.locks?.request==='function'&&typeof navigator.locks?.query==='function';
 function peers(){try{const a=JSON.parse(read('localStorage',activeKey)||'{}');return Object.fromEntries(Object.entries(a).filter(([k,t])=>k!==id&&Date.now()-t<120000))}catch{return {}}}
 function pulse(){write('localStorage',activeKey,JSON.stringify({...peers(),[id]:Date.now()}))}
 function fallbackStart(){const other=Object.keys(peers()).length>0;if(!other&&!seen)write('localStorage',globalKey,'0');if(seen||read('localStorage',globalKey)==='1'){mark();write('localStorage',globalKey,'1')}pulse();heartbeat=setInterval(pulse,15000);}
 function start(){if(live)return ready;live=true;ready=(async()=>{
   if(locks){try{await navigator.locks.request(gate,async()=>{
     if(!live)return;
     const held=(await navigator.locks.query()).held||[];
     const other=held.some(x=>x.name===presence);
     if(!other&&!seen)write('localStorage',globalKey,'0');
     if(seen||read('localStorage',globalKey)==='1'){mark();write('localStorage',globalKey,'1')}
     await new Promise((resolve,reject)=>{navigator.locks.request(presence,{mode:'shared'},()=>{resolve();return new Promise(r=>{release=r;if(!live)r()})}).catch(reject)});
   });return}catch{}}
   if(live)fallbackStart();
 })();return ready;}
 async function claim(){await start();if(!live||seen)return false;
   const take=()=>{if(!live||seen)return false;if(read('localStorage',globalKey)==='1'){mark();return false}mark();write('localStorage',globalKey,'1');return true};
   if(locks){try{return await navigator.locks.request(gate,take)}catch{}}
   return take();
 }
 function stop(){live=false;if(release){release();release=null}if(heartbeat){clearInterval(heartbeat);heartbeat=null;write('localStorage',activeKey,JSON.stringify(peers()))}}
 window.addEventListener('storage',e=>{if(e.key===globalKey&&e.newValue==='1'&&live)mark()});
 window.addEventListener('pagehide',stop);window.addEventListener('pageshow',()=>{if(!live)start()});
 window.CVAnnouncementVisit={claim};start();
})();
(()=>{
 if(window.CVBiteFinished)return;
 // Shopping and reservation routes must never wait for the decorative intro.
 // Accept .html, extensionless, trailing slash, and legacy hash routes.
 const routeName=value=>{let path=String(value||'').split(/[?#]/)[0];try{path=decodeURIComponent(path)}catch{}return (path.split('/').filter(Boolean).pop()||'index').toLowerCase().replace(/\.html?$/,'')};
 const page=routeName(location.pathname);
 const fastRoutes=new Set(['cake','cakes','cheesecake','cheesecakes','chiffon','cookie','cookies','cupcake','cupcakes','bread','breads','signature','masterpiece','masterpieces','catering','covatelle-catering','mini-cakes','create-cake','gift-boxes','featured-product','configure','checkout','order','orders','my-order','my-orders','pricelist']);
 let legacy='';if(location.hash.startsWith('#page=')){try{legacy=routeName(decodeURIComponent(location.hash.slice(6)))}catch{}}
 const collectionTitle=/\b(?:cakes?|cheesecakes?|chiffon|cookies?|cupcakes?|breads?|signature|masterpieces?)\s+collection\b|\b(?:quick reserve|checkout|complete pricelist)\b/i.test(document.title||'');
 const params=new URLSearchParams(location.search);
 if(fastRoutes.has(page)||fastRoutes.has(legacy)||collectionTitle||document.body?.hasAttribute('data-category')||params.get('checkout')==='1'){
  document.documentElement.classList.remove('cv-bite-active');
  window.CVBiteFinished=()=>true;
  return;
 }
 let done=false, layer, started=false; window.CVBiteFinished=()=>done;
 const css=document.createElement('style');css.textContent=`html.cv-bite-active::before{content:'';position:fixed;inset:0;z-index:2147482999;background:#fff5f8 url('assets/home-v2/marble-desktop.webp') center/cover no-repeat}html.cv-bite-active{overflow:hidden}#cvBiteLoader{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:#fff5f8 url('assets/home-v2/marble-desktop.webp') center/cover no-repeat;transition:opacity .25s}#cvBiteLoader img{width:min(74vw,340px,55dvh);height:auto;object-fit:contain;animation:cvBiteIn 2.8s ease-out both!important}@keyframes cvBiteIn{from{transform:scale(.88)}to{transform:scale(1.03)}}@media(max-width:800px){html.cv-bite-active::before,#cvBiteLoader{background-image:url('assets/home-v2/marble-mobile.webp')}}`;
 document.head.append(css);document.documentElement.classList.add('cv-bite-active');
 const frames=Array.from({length:5},(_,i)=>{const im=new Image();im.src='assets/loading/bite-'+i+'.png';return im});
 function finish(){if(done)return;done=true;document.documentElement.classList.remove('cv-bite-active');if(layer){layer.style.opacity='0';setTimeout(()=>layer.remove(),260)} }
 function start(){if(started||done||!document.body)return;started=true;layer=document.createElement('div');layer.id='cvBiteLoader';layer.setAttribute('role','status');layer.setAttribute('aria-label','Loading COVATELLÉ');const im=new Image();im.alt='';layer.append(im);document.body.prepend(layer);let began=0;const tick=t=>{if(done)return;if(!began){if(!frames[0].complete||!frames[0].naturalWidth){requestAnimationFrame(tick);return}began=t;im.src=frames[0].src}const elapsed=t-began;const i=elapsed<450?0:elapsed<1050?1:elapsed<1650?2:elapsed<2250?3:4;if(frames[i].complete&&frames[i].naturalWidth&&im.src!==frames[i].src)im.src=frames[i].src;if(elapsed>=2800)finish();else requestAnimationFrame(tick)};requestAnimationFrame(tick)}
 const obs=new MutationObserver(()=>{if(document.body){obs.disconnect();start()}});if(document.body)start();else obs.observe(document.documentElement,{childList:true,subtree:true});setTimeout(finish,6500);window.addEventListener('pagehide',finish,{once:true});window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
})();
window.CVSavePNG=(()=>{
 const mobile=()=>/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 function download(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}
 function show(blob,name,force=false){if(!mobile()&&!force){download(blob,name);return}let d=document.getElementById('cvPngSaveDialog');if(!d){d=document.createElement('dialog');d.id='cvPngSaveDialog';d.style.cssText='width:min(92vw,480px);max-height:90dvh;overflow:auto;border:1px solid #c49b57;border-radius:16px;background:#fff8fb;color:#79502d;padding:16px;text-align:center;box-sizing:border-box';document.body.append(d)}if(d.open)d.close();d.replaceChildren();const url=URL.createObjectURL(blob);const title=document.createElement('h3');title.textContent='Your COVATELLÉ image';const note=document.createElement('p');note.style.cssText='font-size:13px;line-height:1.4;margin:6px 0 12px';note.textContent='Tap Save / Share image, then choose Save Image or Save to Photos if offered. You can also press and hold the preview to save it.';const im=new Image();im.src=url;im.alt='Generated COVATELLÉ PNG';im.style.cssText='display:block;max-width:100%;max-height:50dvh;object-fit:contain;margin:8px auto';const bar=document.createElement('div');bar.style.cssText='display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:12px 0';function btn(label,fn){const e=document.createElement('button');e.type='button';e.textContent=label;e.style.cssText='border:1px solid #c49b57;border-radius:9px;background:#f7e0b3;color:#65451d;padding:10px 12px;font:600 13px system-ui';e.onclick=fn;bar.append(e);return e}let file;try{file=new File([blob],name,{type:'image/png'})}catch{}const canShare=()=>{try{return !!(file&&navigator.share&&navigator.canShare?.({files:[file]}))}catch{return false}};function share(){if(!canShare()){note.textContent='Native image sharing is unavailable. Press and hold the image to save it, or use Download PNG.';return}navigator.share({files:[file]}).catch(e=>{if(e.name!=='AbortError')note.textContent='Sharing unavailable. Press and hold the image or download it instead.'})}if(canShare())btn('Save / Share image',share);btn('Download PNG',()=>download(blob,name));btn('Close',()=>d.close());d.append(title,note,im,bar);d.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true});d.showModal();if(canShare()&&navigator.userActivation?.isActive&&!force)share()}
 return {save:show,download,mobile};})();
window.CVLocation={get href(){return location.href},set href(v){location.href=v},get pathname(){return location.pathname.endsWith('/')?location.pathname+'index.html':location.pathname},get search(){return location.search},get hash(){return location.hash},set hash(v){location.hash=v},get origin(){return location.origin},get protocol(){return location.protocol},assign:v=>location.assign(v),replace:v=>location.replace(v)};
window.CVBundle={asset:v=>v,go:v=>location.assign(v)};
if(location.hash.startsWith('#page=')){try{const t=decodeURIComponent(location.hash.slice(6)),u=new URL(t,location.href);if(u.origin===location.origin&&/^[a-z0-9-]+\.html$/i.test(t.split(/[?#]/)[0]))location.replace(u.href)}catch{}}
function createCVMusic(resolve,season){
 const month=Number(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Manila',month:'numeric'}).format(new Date()));
 const tune=season==='christmas'?'christmas':season==='valentine'?'valentine':season==='mothers-day'?'spring':month===12?'christmas':month===2?'valentine':month===5?'spring':'cozy';
 const a=document.createElement('audio');a.id='cv-global-music';a.loop=true;a.preload='metadata';a.volume=.18;a.src=resolve('assets/music/'+tune+'.mp3');document.body.append(a);
 let muted=false, pending=false, mediaHold=false, controls=new Set();try{muted=localStorage.getItem('cv-music-muted')==='1'}catch{}
 const save=()=>{try{sessionStorage.setItem('cv-music-position',JSON.stringify({tune,time:a.currentTime}))}catch{}};
 a.addEventListener('loadedmetadata',()=>{try{const p=JSON.parse(sessionStorage.getItem('cv-music-position')||'null');if(p?.tune===tune&&Number.isFinite(p.time)&&p.time>=0&&a.duration>0&&a.currentTime<.1)a.currentTime=p.time%a.duration}catch{}},{once:true});
 const update=()=>{for(const b of controls){if(!b.isConnected){controls.delete(b);continue}const on=!a.paused&&!muted;const title=muted?'Enable background music':on?'Mute background music':mediaHold?'Background music paused for video':'Tap to play background music';b.title=title;b.setAttribute('aria-label',title);b.setAttribute('aria-pressed',String(on));b.classList.toggle('is-muted',!on)}};
 function play(){if(muted||mediaHold||document.hidden||pending||!a.paused)return;pending=true;try{const p=a.play();Promise.resolve(p).then(()=>{if(muted||mediaHold||document.hidden)a.pause()}).catch(()=>{}).finally(()=>{pending=false;update()})}catch{pending=false;update()}}
 function toggle(){if(!a.paused&&!muted){muted=true;a.pause()}else{muted=false;play()}try{localStorage.setItem('cv-music-muted',muted?'1':'0')}catch{}update()}
 function bind(d){const nav=d.querySelector('header.top nav, .storehead nav:last-child, .top nav');if(nav&&!d.querySelector('.cv-music')){const b=d.createElement('button');b.type='button';b.className='header-link icon-link cv-music';b.innerHTML='<i class="fas fa-music" aria-hidden="true"></i>';nav.append(b);b.addEventListener('click',toggle);controls.add(b);update()}
 if(d.__cvMusicBound)return;d.__cvMusicBound=true;
 const gesture=e=>{if(e.target?.closest?.('.cv-music'))return;if(e.isTrusted)play()};
 // Click/touchend runs synchronously within a browser-approved activation.
 for(const name of ['click','touchend','keydown'])d.addEventListener(name,gesture,{capture:true,passive:true});
 d.defaultView?.addEventListener('cv-loader-dismissed',play,{once:true});
 play();}
 a.addEventListener('play',update);a.addEventListener('pause',()=>{save();update()});a.addEventListener('error',update);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){save();a.pause()}else play()});window.addEventListener('pagehide',()=>{save();a.pause()});window.addEventListener('pageshow',play);window.addEventListener('storage',e=>{if(e.key==='cv-music-muted'){muted=e.newValue==='1';if(muted)a.pause();else play();update()}});
 bind(document);
 return {bind,play,toggle,hold(v){mediaHold=!!v;if(mediaHold)a.pause();else play();update()},audio:a,tune};
}
document.addEventListener('DOMContentLoaded',()=>{const m=createCVMusic(v=>v,'none');window.CVBundle.music=m;m.bind(document);for(const v of document.querySelectorAll('video'))for(const name of ['play','pause','volumechange','ended'])v.addEventListener(name,()=>m.hold([...document.querySelectorAll('video')].some(x=>!x.paused&&!x.muted&&!x.ended&&x.volume>0)));});