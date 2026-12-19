const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* ---------- content data ---------- */
const skills=[['HTML5',95],['CSS3',92],['JavaScript',88],['React.js',85],['Tailwind CSS',90],['Bootstrap',88],['Git & GitHub',82],['Responsive Web Design',95]];
const svcs=[['</>','Frontend Web Development','Clean, fast, maintainable interfaces built with modern tooling.'],['▭','Responsive Website Design','Layouts that look right on phones, tablets and desktops.'],['⚡','Landing Page Development','High-impact pages that load fast and convert visitors.'],['⚛','React.js Development','Reusable component-based apps and interactive UIs.'],['↻','Website Redesign','Refresh outdated sites with better design and performance.'],['✎','UI Implementation','Pixel-accurate builds from Figma or any design file.']];
const vibes=[['✦','Prompt with intent','I describe layout, behavior and edge cases clearly so AI tools generate useful first drafts.'],['⚡','Prototype in hours','Ideas become working pages fast, then I refine the details by hand.'],['✔','Review every line','I read, test and clean up all generated code so it stays fast, accessible and maintainable.'],['◎','Design stays human','Taste, structure and user experience are my decisions, not the model’s.']];

$('#sk').innerHTML=skills.map(s=>`<div class="glass skill tilt"><h3>${s[0]}<em>${s[1]}%</em></h3><div class="track"><div class="fill" data-w="${s[1]}"></div></div></div>`).join('');
$('#vb').innerHTML=vibes.map(s=>`<div class="glass svc tilt"><i>${s[0]}</i><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');
$('#sv').innerHTML=svcs.map(s=>`<div class="glass svc tilt"><i>${s[0]}</i><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');

/* ---------- typing animation ---------- */
const words=['Vibe Coder','Frontend Developer','Web Designer','Creative Coder'];let wi=0,ci=0,del=false;
(function t(){const w=words[wi];$('#type').textContent=w.slice(0,ci);
 if(!del&&ci===w.length){del=true;return setTimeout(t,1400)}
 if(del&&ci===0){del=false;wi=(wi+1)%words.length}
 ci+=del?-1:1;setTimeout(t,del?45:85)})();

/* ---------- nav + scroll progress ---------- */
$('#burger').onclick=()=>$('#links').classList.toggle('open');
$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=scrollY/(h.scrollHeight-innerHeight)*100+'%'},{passive:true});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)$$('#links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+x.target.id))}),{threshold:.4});
$$('section').forEach(s=>io.observe(s));

/* ---------- custom cursor ---------- */
const cur=$('#cur'),dot=$('#dot');let mx=0,my=0,cx=0,cy=0;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx}px,${my}px)`});
(function l(){cx+=(mx-cx)*.15;cy+=(my-cy)*.15;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(l)})();
$$('a,button,input,textarea').forEach(e=>{e.addEventListener('mouseenter',()=>cur.classList.add('big'));e.addEventListener('mouseleave',()=>cur.classList.remove('big'))});

/* ---------- magnetic buttons + 3D tilt ---------- */
$$('.mag').forEach(b=>{b.onmousemove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`};b.onmouseleave=()=>b.style.transform=''});
$$('.tilt,#frame').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*12}deg) rotateX(${-y*12}deg)`};c.onmouseleave=()=>c.style.transform=''});

/* ---------- animated particle background ---------- */
const cv=$('#bg'),cx2=cv.getContext('2d');let P=[];
function rs(){cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:Math.min(70,innerWidth/18)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
rs();let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;rs()}});
(function d(){cx2.clearRect(0,0,cv.width,cv.height);P.forEach((p,i)=>{p.x=(p.x+p.vx+cv.width)%cv.width;p.y=(p.y+p.vy+cv.height)%cv.height;cx2.fillStyle='rgba(10,26,92,.45)';cx2.fillRect(p.x,p.y,2,2);
 for(let j=i+1;j<P.length;j++){const q=P[j],dd=Math.hypot(p.x-q.x,p.y-q.y);if(dd<120){cx2.strokeStyle=`rgba(30,79,216,${.14*(1-dd/120)})`;cx2.beginPath();cx2.moveTo(p.x,p.y);cx2.lineTo(q.x,q.y);cx2.stroke()}}});requestAnimationFrame(d)})();

/* ---------- GSAP animations ---------- */
if(window.gsap){
 gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
 if(window.ScrollToPlugin){gsap.registerPlugin(ScrollToPlugin);$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();gsap.to(window,{scrollTo:{y:t,offsetY:70,autoKill:true},duration:1,ease:'power3.inOut',overwrite:true})}))}
 gsap.to('#pt',{yPercent:-100,duration:.9,ease:'power4.inOut'});
 gsap.from('#home .big',{y:60,opacity:0,duration:1,delay:.5,ease:'power3.out'});
 gsap.from('#portrait',{y:80,opacity:0,duration:1.2,delay:.7,ease:'power3.out'});
 gsap.from('#home .side,#home .hc',{y:30,opacity:0,stagger:.12,duration:.9,delay:1.1,ease:'power3.out'});
 gsap.to('#home .big',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',scrub:true}});
 $$('.rv,.skill,.svc').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
 $$('.fill').forEach(f=>gsap.to(f,{width:f.dataset.w+'%',duration:1.4,ease:'power3.out',scrollTrigger:{trigger:f,start:'top 92%'}}));
 $$('h2').forEach(h=>{gsap.from(h,{x:-40,opacity:0,duration:.8,scrollTrigger:{trigger:h,start:'top 90%'}});ScrollTrigger.create({trigger:h,start:'top 90%',onEnter:()=>h.classList.add('in')})});
 gsap.to('.tl',{'--p':1,ease:'none',scrollTrigger:{trigger:'.tl',start:'top 80%',end:'bottom 70%',scrub:true}});
 gsap.to('.mt',{x:()=>-innerWidth*.05,ease:'none',scrollTrigger:{trigger:'.marq',scrub:true}});
 $$('.skill').forEach((c,i)=>gsap.from(c,{scale:.9,duration:.7,delay:(i%4)*.08,scrollTrigger:{trigger:c,start:'top 90%'}}));
}else{$$('.fill').forEach(f=>f.style.width=f.dataset.w+'%');$('#pt').remove()}

/* ---------- contact form: opens the visitor's email app ---------- */
$('#form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 location.href=`mailto:usmanjahangeer78@gmail.com?subject=${encodeURIComponent(f.get('s'))}&body=${encodeURIComponent(f.get('m')+'\n\n— '+f.get('n')+' ('+f.get('e')+')')}`;
 $('#ok').textContent='Opening your email app. Your message is ready to send.';e.target.reset()};