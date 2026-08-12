const menu=document.getElementById("menu"),header=document.querySelector("header");
if(menu&&header){menu.addEventListener("click",()=>header.classList.toggle("open"));document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>header.classList.remove("open")));}
const topButton=document.getElementById("top");if(topButton){window.addEventListener("scroll",()=>topButton.style.display=scrollY>400?"grid":"none");topButton.onclick=()=>scrollTo({top:0,behavior:"smooth"});}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();