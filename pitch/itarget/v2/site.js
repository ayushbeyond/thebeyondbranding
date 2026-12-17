(() => {
  const cards = [...document.querySelectorAll('.product')];
  const filters = [...document.querySelectorAll('.filter-chip')];
  const count = document.querySelector('#filter-count');
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    let visible=0;
    cards.forEach(card => {
      const show=filter==='all'||card.dataset.cat===filter;
      card.hidden=!show;
      if(show) visible++;
    });
    if(count) count.textContent=visible+' of '+cards.length+' reference products';
  }));
  const dialog=document.getElementById('image-dialog');
  if(dialog){
    let opener=null;
    document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{
      opener=button;
      const card=button.closest('.product');
      const image=card.querySelector('img');
      dialog.querySelector('h2').textContent=card.querySelector('h3').textContent;
      const photo=dialog.querySelector('img');
      photo.src=image.src;
      photo.alt=image.alt;
      dialog.showModal();
      dialog.querySelector('button').focus();
    }));
    dialog.querySelector('button').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
    dialog.addEventListener('close',()=>{if(opener)opener.focus()});
  }
  document.querySelectorAll('.mobile-menu a').forEach(link=>link.addEventListener('click',()=>link.closest('details').removeAttribute('open')));
})();
