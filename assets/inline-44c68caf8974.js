(function(){
  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn,{once:true});}
  ready(function(){
    var title=document.getElementById('checkoutTitle'); if(title) title.textContent='Quick Reserve Form';
    var help=document.querySelector('#checkoutOverlay .muted'); if(help) help.textContent='Quick reservation only. Final schedule, delivery fee and payment are confirmed in Messenger.';
    var form=document.getElementById('customerForm');
    if(form){ var notes=form.querySelector('textarea[name="notes"]'); if(notes) notes.placeholder='Dedication, occasion, cookie packaging request (single pouch or mini pouch), or other special requests'; }

  });
})();