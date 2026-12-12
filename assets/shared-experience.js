(()=>{
 const key='covatelle-cake-cart-v1', pages=['cake.html','cheesecake.html','chiffon.html','cookies.html','cupcakes.html','breads.html','signature.html','catering.html'];
 const valid=new Set(CV_PRODUCTS.map(p=>p.id));
 const clean=x=>Object.fromEntries(Object.entries(x&&typeof x==='object'?x:{}).filter(([id,n])=>(valid.has(id)||!!window.CV_resolveProduct(id))&&Number.isInteger(n)&&n>0).map(([id,n])=>[id,Math.min(999,n)]));
 try{localStorage.removeItem('covatelle-last-order-v1')}catch{}
 let memory={};try{memory=clean(JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
 if(CVLocation.hash.startsWith('#cv-transfer=')){try{const x=JSON.parse(decodeURIComponent(CVLocation.hash.slice(13)));memory=clean(x.cart);localStorage.setItem(key,JSON.stringify(memory))}catch{}try{history.replaceState(null,'',CVLocation.href.split('#')[0])}catch{}}
 function readCart(){try{const raw=localStorage.getItem(key);if(raw!==null)memory=clean(JSON.parse(raw))}catch{}return {...memory}}
 function writeCart(x){memory=clean(x);try{localStorage.setItem(key,JSON.stringify(memory))}catch{}window.dispatchEvent(new CustomEvent('cv-cart-update',{detail:{...memory}}))}
 function go(url){let target=new URL(url,CVLocation.href);CVLocation.href=target.href}
 window.CV={key,pages,readCart,writeCart,go};
 document.addEventListener('click',e=>{let a=e.target.closest('a[data-cv-nav]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0){e.preventDefault();window.CV.go(a.getAttribute('href'))}});
 function load(){const home=CVLocation.pathname.endsWith('/index.html');const ready=()=>{if(home&&parent.CVBiteFinished&&!parent.CVBiteFinished()){setTimeout(ready,80);return}window.dispatchEvent(new CustomEvent('cv-page-ready'));window.dispatchEvent(new CustomEvent('cv-loader-dismissed',{detail:{completed:home}}));};setTimeout(ready,30)} load();})();