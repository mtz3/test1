document.addEventListener("DOMContentLoaded", () => {
  const year=document.querySelector(".year"); if(year) year.textContent=new Date().getFullYear();
  const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".navigation");
  if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close menu":"Open menu");});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));}
  const form=document.getElementById("contactForm"),button=document.querySelector(".submit-button");
  if(form&&button) form.addEventListener("submit",()=>{button.innerHTML="SENDING…";button.disabled=true;});
  if(window.gsap&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){gsap.from(".contact-top .eyebrow",{y:15,opacity:0,duration:.7});gsap.from(".contact-top h1",{y:35,opacity:0,duration:1,ease:"power3.out",delay:.1});gsap.from(".lead",{y:20,opacity:0,duration:.8,delay:.25});gsap.from(".contact-grid > *",{y:25,opacity:0,duration:.8,stagger:.15,delay:.35});}
});