/* ── Cursor ── */
const cur=document.getElementById('cur'),curR=document.getElementById('cur-r');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px';});
(function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;curR.style.left=rx+'px';curR.style.top=ry+'px';requestAnimationFrame(loop);})();
document.querySelectorAll('a,button,.pcard,.svcc,.bhl,.slnk,.ski,.bst').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur.classList.add('big');curR.classList.add('big');});
  el.addEventListener('mouseleave',()=>{cur.classList.remove('big');curR.classList.remove('big');});
});

/* ── Navbar ── */
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>{nav.classList.toggle('solid',scrollY>60);updateNav();});
function updateNav(){
  const secs=document.querySelectorAll('section[id]'),links=document.querySelectorAll('.nav-links a');
  let cur='';
  secs.forEach(s=>{if(scrollY>=s.offsetTop-200)cur=s.id;});
  links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
}

/* ── Scroll Reveal ── */
const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target);}});},{threshold:.07,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.rv').forEach(el=>obs.observe(el));

/* ── Canvas ── */
const canvas=document.getElementById('bg-canvas');
const ctx=canvas.getContext('2d');
let W,H,pts=[];
function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight;}
resize();window.addEventListener('resize',()=>{resize();initPts();});
class P{constructor(){this.r();}r(){this.x=Math.random()*W;this.y=Math.random()*H;this.vx=(Math.random()-.5)*.18;this.vy=(Math.random()-.5)*.18;this.sz=Math.random()*1+.3;this.a=Math.random()*.2+.05;}u(){this.x+=this.vx;this.y+=this.vy;if(this.x<0||this.x>W||this.y<0||this.y>H)this.r();}d(){ctx.beginPath();ctx.arc(this.x,this.y,this.sz,0,Math.PI*2);ctx.fillStyle=`rgba(124,106,247,${this.a})`;ctx.fill();}}
function initPts(){pts=[];const n=Math.min(Math.floor(W*H/14000),110);for(let i=0;i<n;i++)pts.push(new P());}
initPts();
(function anim(){ctx.clearRect(0,0,W,H);for(let i=0;i<pts.length;i++){pts[i].u();pts[i].d();for(let j=i+1;j<pts.length;j++){const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<115){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle=`rgba(124,106,247,${.06*(1-d/115)})`;ctx.lineWidth=.5;ctx.stroke();}}}requestAnimationFrame(anim);})();

/* ── Form ── */
function sendEmail(e){
  e.preventDefault();
  const n=document.getElementById('fn').value,em=document.getElementById('fe').value,
        s=document.getElementById('fs').value,m=document.getElementById('fm').value;
  window.location.href=`mailto:andresejimenezleo@gmail.com?subject=${encodeURIComponent(s)}&body=${encodeURIComponent('Nombre: '+n+'\nEmail: '+em+'\n\n'+m)}`;
  document.getElementById('cform').style.display='none';
  document.getElementById('fok').style.display='block';
}

/* ── Smooth scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}});
});

/* ── Stagger hero tags ── */
window.addEventListener('load',()=>{
  document.querySelectorAll('.htag').forEach((el,i)=>{
    el.style.cssText=`opacity:0;transform:translateY(8px);transition:opacity .4s ${.5+i*.05}s ease,transform .4s ${.5+i*.05}s ease`;
    requestAnimationFrame(()=>{el.style.opacity='1';el.style.transform='none';});
  });
});
