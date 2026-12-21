const dialog=document.querySelector('#start'),choices=[...document.querySelectorAll('.choice')],next=document.querySelector('#next'),step1=document.querySelector('#step1'),step2=document.querySelector('#step2'),number=document.querySelector('#step-num');let chosen='';
function select(value){chosen=value;choices.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.choice===value)));next.disabled=!chosen}
function reset(){step1.hidden=false;step2.hidden=true;number.textContent='1';select('')}
choices.forEach(c=>c.addEventListener('click',()=>select(c.dataset.choice)));
document.querySelectorAll('[data-journey]').forEach(b=>b.addEventListener('click',()=>{reset();select(b.dataset.journey)}));
next.addEventListener('click',()=>{if(!chosen)return;step1.hidden=true;step2.hidden=false;number.textContent='2';document.querySelector('#journey-result').textContent=chosen==='For myself'?'You selected exploring care for yourself.':chosen==='For someone I love'?'You selected finding information for someone you love.':'You selected learning more about Sunny.'});
document.querySelector('#back').addEventListener('click',()=>{step1.hidden=false;step2.hidden=true;number.textContent='1'});dialog.addEventListener('close',reset);reset();
