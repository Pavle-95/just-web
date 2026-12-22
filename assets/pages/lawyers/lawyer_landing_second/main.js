// CURSOR
const cur = document.getElementById('cursor'), ring = document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; cur.style.left=mx+'px'; cur.style.top=my+'px'; });
(function animRing(){ rx+=(mx-rx)*.13; ry+=(my-ry)*.13; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(animRing); })();
document.querySelectorAll('a,button,.srv-card,.rev-card,.about-item').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur.classList.add('big');ring.classList.add('big');});
  el.addEventListener('mouseleave',()=>{cur.classList.remove('big');ring.classList.remove('big');});
});

// NAVBAR
const nav = document.getElementById('nav');
window.addEventListener('scroll',()=>nav.classList.toggle('scrolled', window.scrollY>50));

// MOBILE
document.getElementById('navToggle').addEventListener('click',()=>document.getElementById('mobileMenu').classList.add('open'));
document.getElementById('mobileClose').addEventListener('click',()=>document.getElementById('mobileMenu').classList.remove('open'));
function closeMob(){ document.getElementById('mobileMenu').classList.remove('open'); }

// REVEAL
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('v'); obs.unobserve(e.target); }
  });
},{threshold:0.1});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>obs.observe(el));

// COUNTERS
function count(el,target,dur){
  let s=0; const step=target/(dur/16);
  const t=setInterval(()=>{ s=Math.min(s+step,target); el.textContent=Math.floor(s); if(s>=target)clearInterval(t); },16);
}
const heroObs = new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){
    setTimeout(()=>count(document.getElementById('s1'),20,1400),800);
    setTimeout(()=>count(document.getElementById('s2'),850,1600),1000);
    setTimeout(()=>count(document.getElementById('s3'),98,1200),1200);
    heroObs.disconnect();
  }
},{threshold:.3});
heroObs.observe(document.getElementById('hero'));

// TILT CARDS
document.querySelectorAll('.srv-card').forEach(c=>{
  c.addEventListener('mousemove',e=>{
    const r=c.getBoundingClientRect();
    const x=((e.clientX-r.left)/r.width-.5)*8;
    const y=((e.clientY-r.top)/r.height-.5)*-8;
    c.style.transform=`perspective(700px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  c.addEventListener('mouseleave',()=>c.style.transform='');
});

// ACTIVE NAV
const secs=[...document.querySelectorAll('section[id],div[id]')];
const nls=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let cur=''; secs.forEach(s=>{ if(window.scrollY>=s.offsetTop-200) cur=s.id; });
  nls.forEach(a=>{ a.style.color=a.getAttribute('href')==='#'+cur?'var(--navy)':''; });
});
