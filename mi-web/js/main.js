/* ═══════════════════════════════════
   BUFETE ZÁRATE v2 — PREMIUM JS
   ═══════════════════════════════════ */

// ── CUSTOM CURSOR ──
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  if(cursorDot){ cursorDot.style.left=mx+'px'; cursorDot.style.top=my+'px'; }
});
function animRing(){
  rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
  if(cursorRing){ cursorRing.style.left=rx+'px'; cursorRing.style.top=ry+'px'; }
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('a,button,.flip-card,.nav-cta').forEach(el=>{
  el.addEventListener('mouseenter',()=>{ if(cursorRing){ cursorRing.style.transform='translate(-50%,-50%) scale(1.8)'; cursorRing.style.borderColor='rgba(201,151,42,.5)'; } });
  el.addEventListener('mouseleave',()=>{ if(cursorRing){ cursorRing.style.transform='translate(-50%,-50%) scale(1)'; cursorRing.style.borderColor='var(--gold)'; } });
});

// ── CLICK SPARKS (refined — single gold ring burst) ──
document.addEventListener('click',e=>{
  const s=document.createElement('div');
  s.style.cssText=`position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:28px;height:28px;border-radius:50%;border:1.5px solid rgba(201,151,42,0.85);pointer-events:none;z-index:99998;transform:translate(-50%,-50%) scale(0)`;
  document.body.appendChild(s);
  s.animate([
    {transform:'translate(-50%,-50%) scale(0)',opacity:.9},
    {transform:'translate(-50%,-50%) scale(3)',opacity:0}
  ],{duration:460,easing:'ease-out',fill:'forwards'}).onfinish=()=>s.remove();
});

// ── FLOATING LEGAL BG SYMBOLS (reduced — solo ⚖, muy sutil) ──
const lbg=document.getElementById('legalBg');
if(lbg){
  const count=5;
  for(let i=0;i<count;i++){
    const el=document.createElement('div');
    el.className='sym';
    el.textContent='⚖';
    const left=10+i*18+Math.random()*8;
    const dur=20+Math.random()*20;
    const delay=-(Math.random()*dur);
    const size=60+Math.random()*80;
    el.style.cssText=`left:${left}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;`;
    lbg.appendChild(el);
  }
}

// ── INTRO SPLASH ──
window.addEventListener('load',()=>{
  setTimeout(()=>{
    const splash=document.getElementById('intro-splash');
    if(splash){
      splash.classList.add('hide');
      setTimeout(()=>{ splash.style.display='none'; },900);
    }
  },2600);
});

// ── NAVBAR SCROLL ──
window.addEventListener('scroll',()=>{
  const nav=document.getElementById('navbar');
  if(nav) nav.classList.toggle('scrolled',window.scrollY>30);
});

// ── MOBILE MENU ──
function toggleMobile(){
  const m=document.getElementById('mobileMenu');
  const h=document.getElementById('hamburger');
  if(m) m.classList.toggle('open');
  if(h) h.classList.toggle('active');
}

// ── SCROLL REVEAL ──
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible')}});
},{threshold:.1});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(el=>obs.observe(el));

// ── COUNTER ANIMATION ──
function animateCounter(el,target,suffix=''){
  let start=0;
  const dur=2200;
  const step=timestamp=>{
    if(!start) start=timestamp;
    const prog=Math.min((timestamp-start)/dur,1);
    const ease=1-Math.pow(1-prog,4);
    const val=Math.floor(ease*target);
    el.textContent=val.toLocaleString()+suffix;
    if(prog<1) requestAnimationFrame(step);
    else el.textContent=target.toLocaleString()+suffix;
  };
  requestAnimationFrame(step);
}
const cobs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const el=e.target;
      const target=parseInt(el.dataset.target);
      const suffix=el.dataset.suffix||'';
      animateCounter(el,target,suffix);
      cobs.unobserve(el);
    }
  });
},{threshold:.5});
document.querySelectorAll('[data-target]').forEach(el=>cobs.observe(el));

// ── 3D TILT ON CARDS ──
document.querySelectorAll('.tilt-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=e.clientX-r.left-r.width/2;
    const y=e.clientY-r.top-r.height/2;
    const rx2=(-y/r.height)*12;
    const ry2=(x/r.width)*12;
    card.style.transform=`perspective(800px) rotateX(${rx2}deg) rotateY(${ry2}deg) translateY(-6px)`;
    card.style.boxShadow=`${-ry2}px ${-rx2}px 30px rgba(201,151,42,.2)`;
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transform='perspective(800px) rotateX(0) rotateY(0) translateY(0)';
    card.style.boxShadow='';
  });
});

// ── FLIP CARDS TOUCH ──
document.querySelectorAll('.flip-card').forEach(card=>{
  card.addEventListener('click',function(){
    const inner=this.querySelector('.flip-inner');
    inner.style.transform=inner.style.transform==='rotateY(180deg)'?'':'rotateY(180deg)';
  });
});

// ── REVIEWS INFINITE CLONE ──
const track=document.querySelector('.reviews-track');
if(track){
  const clone=track.innerHTML;
  track.innerHTML=clone+clone;
}

// ── CHAT PANEL ──
function toggleChat(){
  const p=document.getElementById('chatPanel');
  if(p) p.classList.toggle('open');
}
async function sendMsg(){
  const input=document.getElementById('chatInput');
  const msgs=document.getElementById('chatMsgs');
  if(!input||!msgs) return;
  const text=input.value.trim();
  if(!text) return;
  input.value='';
  const u=document.createElement('div');
  u.className='cmsg user';u.textContent=text;msgs.appendChild(u);
  const t=document.createElement('div');
  t.className='cmsg bot';
  t.innerHTML='<div class="typing"><span></span><span></span><span></span></div>';
  msgs.appendChild(t);msgs.scrollTop=msgs.scrollHeight;
  try{
    const res=await fetch('https://api.anthropic.com/v1/messages',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'claude-sonnet-4-20250514',max_tokens:1000,
        system:`Eres el asistente virtual del Bufete Zárate & Asociados, despacho legal premium en Costa Rica. Orientas amablemente sobre: Familia, Empresarial, Inmobiliario, Penal, Laboral, Migratorio, Administrativo, Notaría y Mediación. Responde en español costarricense, cálido y profesional, máximo 3-4 oraciones. No des asesoría legal detallada. Siempre invita a agendar consulta gratuita. Tel: 2356-0623.`,
        messages:[{role:'user',content:text}]
      })
    });
    const d=await res.json();
    t.innerHTML='';t.textContent=d.content?.[0]?.text||'Le invitamos a llamarnos al 2356-0623.';
  }catch{
    t.innerHTML='';t.textContent='Por favor llámenos al 2356-0623 o escríbanos a info@bufetezarate.com.';
  }
  msgs.scrollTop=msgs.scrollHeight;
}

// ── FORM SUBMIT ──
function submitForm(btn){
  if(btn){btn.querySelector('span').textContent='Enviando...';btn.disabled=true}
  setTimeout(()=>{
    const msg=document.getElementById('formSuccessMsg');
    if(msg) msg.style.display='block';
    if(btn) btn.querySelector('span').textContent='✅ Enviado';
  },1200);
}

// ── SCROLL PROGRESS BAR ──
const prog=document.getElementById('scrollProg');
if(prog){
  window.addEventListener('scroll',()=>{
    const h=document.documentElement.scrollHeight-window.innerHeight;
    prog.style.width=(window.scrollY/h*100)+'%';
  });
}

// ── HOVER SLIDER ──
(function(){
  function initSliders(){
    document.querySelectorAll('.hover-slider').forEach(function(slider){
      var items=slider.querySelectorAll('.hs-item');
      var imgs=slider.querySelectorAll('.hs-img');
      var infos=slider.querySelectorAll('.hs-info');

      // Split each title into per-character spans for stagger animation
      items.forEach(function(item,idx){
        var title=item.querySelector('.hs-title');
        if(!title) return;
        var text=title.textContent.trim();
        title.innerHTML=text.split('').map(function(ch,i){
          var esc=ch===' '?'&nbsp;':ch.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
          var d=(i*0.018)+'s';
          return '<span class="hsc"><span class="hsc-o" style="transition-delay:'+d+'">'+esc+'</span><span class="hsc-i" style="transition-delay:'+d+'">'+esc+'</span></span>';
        }).join('');
        item.addEventListener('mouseenter',function(){ setActive(slider,idx); });
      });

      function setActive(sl,idx){
        sl.querySelectorAll('.hs-item').forEach(function(it,i){ it.classList.toggle('hs-active',i===idx); });
        sl.querySelectorAll('.hs-img').forEach(function(img,i){ img.classList.toggle('hs-img-on',i===idx); });
        sl.querySelectorAll('.hs-info').forEach(function(inf,i){ inf.classList.toggle('hs-info-on',i===idx); });
      }
    });
  }
  initSliders();
})();

// ── HERO SCROLL EXPANSION ──
// Escala .hero-media hacia afuera conforme el usuario hace scroll
// Respeta prefers-reduced-motion
(function(){
  const heroMedia=document.getElementById('heroMedia');
  const heroSection=document.getElementById('heroSection');
  if(!heroMedia||!heroSection) return;
  if(window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;

  let ticking=false;
  function onScroll(){
    if(!ticking){
      requestAnimationFrame(()=>{
        const scrollY=window.scrollY;
        const heroH=heroSection.offsetHeight||window.innerHeight;
        const ratio=Math.min(scrollY/(heroH*0.65),1);
        // scale 1.0 → 1.18 mientras scrollY va 0 → 65% de la altura del hero
        const scale=1+ratio*0.18;
        heroMedia.style.transform=`scale(${scale})`;
        // parallax leve del contenido
        const content=heroSection.querySelector('.hero-content');
        if(content) content.style.transform=`translateY(${scrollY*0.28}px)`;
        ticking=false;
      });
      ticking=true;
    }
  }
  window.addEventListener('scroll',onScroll,{passive:true});
})();

// ── QH HORIZONTAL CAROUSEL ──
(function(){
  var section=document.getElementById('qhCarousel');
  var track=document.getElementById('qhTrack');
  var fill=document.getElementById('qhFill');
  if(!section||!track) return;
  var ticking=false;
  function update(){
    var rect=section.getBoundingClientRect();
    var total=section.offsetHeight-window.innerHeight;
    var scrolled=Math.max(0,-rect.top);
    var progress=Math.min(scrolled/total,1);
    var maxX=track.scrollWidth-window.innerWidth;
    track.style.transform='translateX(-'+(progress*maxX)+'px)';
    if(fill) fill.style.width=(progress*100)+'%';
  }
  window.addEventListener('scroll',function(){
    if(!ticking){requestAnimationFrame(function(){update();ticking=false;});ticking=true;}
  },{passive:true});
  update();
})();

// ── REVIEWS CARD STACK ──
(function(){
  var section=document.getElementById('reviewsStackSection');
  var stack=document.getElementById('rsStack');
  var counter=document.getElementById('rsCounter');
  if(!section||!stack) return;
  var cards=Array.from(stack.querySelectorAll('.rs-card'));
  var n=cards.length;

  function clamp(v,lo,hi){return Math.max(lo,Math.min(hi,v));}

  function update(){
    var rect=section.getBoundingClientRect();
    var total=section.offsetHeight-window.innerHeight;
    var scrolled=Math.max(0,-rect.top);
    var progress=Math.min(scrolled/total,1);

    var activeIdx=Math.floor(progress*n);
    if(activeIdx>=n) activeIdx=n-1;
    if(counter) counter.textContent=(activeIdx+1)+' / '+n;

    cards.forEach(function(card,i){
      var start=i/(n+1);
      var end=(i+1)/(n+1);

      // Departure: card slides up and out during its range
      var departureProg=clamp((progress-start)/(end-start),0,1);
      var yPct=-departureProg*185;

      // Initial fan rotation converges to 0 just before departure starts
      var rProg=clamp((progress-(start-0.65))/(end*0.85-(start-0.65)),0,1);
      var initRot=(n-i)*2.2-4;
      var rotate=initRot*(1-rProg)+(departureProg*-6);

      var z=(n-i)*8;
      var topOff=i*9;

      card.style.top=topOff+'px';
      card.style.zIndex=(n-i)*8;
      card.style.transform='translateZ('+z+'px) translateY('+yPct+'%) rotate('+rotate+'deg)';
      card.style.boxShadow=(i===activeIdx&&departureProg<0.1)?'0 24px 70px rgba(201,151,42,.18),0 0 0 1px rgba(201,151,42,.22)':'';
    });
  }

  var ticking=false;
  window.addEventListener('scroll',function(){
    if(!ticking){requestAnimationFrame(function(){update();ticking=false;});ticking=true;}
  },{passive:true});
  update();
})();