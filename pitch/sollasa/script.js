const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
function closeMenu(){ if(!toggle||!nav)return; toggle.setAttribute('aria-expanded','false'); nav.classList.remove('open'); }
if(toggle&&nav){
  toggle.addEventListener('click',()=>{const isOpen=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!isOpen));nav.classList.toggle('open',!isOpen)});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  window.addEventListener('resize',()=>{if(window.innerWidth>780)closeMenu()});
}
const ingredients=document.querySelectorAll('.ingredients details');
ingredients.forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)ingredients.forEach(other=>{if(other!==detail)other.open=false})}));
