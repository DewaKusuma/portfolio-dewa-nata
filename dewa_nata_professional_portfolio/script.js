const menuToggle=document.getElementById("menuToggle");
const mobileMenu=document.getElementById("mobileMenu");
const header=document.getElementById("siteHeader");
const progress=document.getElementById("progress");

menuToggle.addEventListener("click",()=>{
  const open=mobileMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",open);
});
mobileMenu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  mobileMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
}));

let previous=window.scrollY;
window.addEventListener("scroll",()=>{
  const y=window.scrollY;
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(max>0?(y/max)*100:0)+"%";
  if(y>previous && y>180 && !mobileMenu.classList.contains("open")) header.style.transform="translateY(-100%)";
  else header.style.transform="translateY(0)";
  previous=y;
},{passive:true});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const sections=[...document.querySelectorAll("main section[id]")];
const links=[...document.querySelectorAll(".desktop-nav a")];
const activeObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      links.forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+entry.target.id));
    }
  });
},{rootMargin:"-40% 0px -50% 0px"});
sections.forEach(s=>activeObserver.observe(s));
