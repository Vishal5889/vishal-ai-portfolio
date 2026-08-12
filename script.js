const menu=document.getElementById('menu'),header=document.querySelector('header');
if(menu&&header){menu.onclick=()=>header.classList.toggle('open');document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>header.classList.remove('open'));}
const top=document.getElementById('top');if(top){addEventListener('scroll',()=>top.style.display=scrollY>400?'grid':'none');top.onclick=()=>scrollTo({top:0,behavior:'smooth'});}
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
