const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";

});

const card=document.querySelector(".card");

document.addEventListener("mousemove",(e)=>{

let x=(window.innerWidth/2-e.clientX)/20;
let y=(window.innerHeight/2-e.clientY)/20;

card.style.transform=
`rotateY(${-x}deg) rotateX(${y}deg)`;

});

const reveals=document.querySelectorAll(".reveal");

window.addEventListener("scroll",()=>{

reveals.forEach(el=>{

let top=el.getBoundingClientRect().top;

if(top<window.innerHeight-100){
el.classList.add("active");
}

});

});