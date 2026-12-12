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
 function bind(d){const nav=d.querySelector('header.top nav, .storehead nav:last-child, .top nav');if(nav&&!d.querySelector('.cv-music')){const b=d.createElement('button');b.type='button';b.className='header-link icon-link cv-music';b.innerHTML='<i class="fas fa-music" aria-hidden="true"></i>';nav.insertBefore(b,nav.lastElementChild);b.addEventListener('click',toggle);controls.add(b);update()}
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