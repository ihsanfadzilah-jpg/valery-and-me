/* ================== PENGATURAN (edit di sini) ================== */
const FOTO = [
  ["foto01.jpg","vibes only"],
  ["foto04.jpg","kamu = WiFi, aku betah"],
  ["foto07.jpg","main character era"],
  ["foto02.jpg","plot twist: kita lucu"],
  ["foto16.jpg","senyummu gratis, efeknya mahal"],
  ["foto08.jpg","pelan-pelan, asal gas"],
  ["foto18.jpg","kamu kopi, bikin melek"],
  ["foto03.jpg","konsisten > sempurna"],
  ["foto11.jpg","kamu bintang, aku begadang"],
  ["foto17.jpg","no cap, ini bagus"],
  ["foto05.jpg","gagal itu cuma tikungan"],
  ["foto13.jpg","slay hari ini"],
  ["foto19.jpg","bukan peta, tapi senyummu"],
  ["foto06.jpg","percaya prosesnya"],
  ["foto09.jpg","satu langkah dulu"],
  ["foto10.jpg","cuaca gloomy, kamu cerah"],
  ["foto12.jpg","era baru dimulai"],
  ["foto14.jpg","healing dulu, gas lagi"],
  ["foto15.jpg","terus tumbuh"]
];
const LAND = new Set(["foto16.jpg","foto17.jpg"]);   // foto landscape

const BIGWORDS = ["GAS","VIBES","SLAY","NO CAP","MOOD","ON FIRE","GLOW UP","FOKUS","LEGIT","SIUUU"];
const MARQUEE = ["no cap","vibes only","main character","terus gas","slay","jangan nyerah","glow up","kamu lebih kuat dari yang kamu kira","era baru"];

const QUOTES = [
  ["GOMBAL","Kamu pasti jago matematika, soalnya cuma kamu yang bikin hariku berarti."],
  ["MOTIVASI","Kamu nggak harus hebat buat mulai, tapi harus mulai buat jadi hebat."],
  ["POV","Kamu lagi baca ini sambil senyum-senyum sendiri."],
  ["MOTIVASI","Pelan-pelan nggak apa-apa. Yang penting nggak berhenti."],
  ["GOMBAL","Kamu kayak sinyal kuat: dekat dikit, hatiku langsung full bar."],
  ["REMINDER","Main character energy itu pilihan. Pilih hari ini."]
];

/* ---------- LIRIK BERGERAK ----------
   Format: [detik, "teks"]. Audio berdurasi sekitar 60 detik dan diulang.
   Baris di bawah ini CONTOH BUATAN SENDIRI sebagai pengisi.
   GANTI dengan lirik lagu yang kamu tulis sendiri, atur detiknya sesuai lagu. */
const LIRIK = [
  [0,  "lagu mulai, hari ikut cerah"],
  [5,  "langkah kecil tetap maju"],
  [10, "jangan buru-buru, nikmati prosesnya"],
  [15, "kamu lebih kuat dari kemarin"],
  [20, "senyum dulu, sisanya gampang"],
  [25, "mimpi besar mulai hari ini"],
  [30, "tetap jalan walau pelan"],
  [35, "yang baik pasti datang"],
  [40, "percaya sama dirimu sendiri"],
  [45, "satu hari lagi, satu cerita lagi"],
  [50, "terus gas, jangan berhenti"],
  [55, "sampai ketemu di bagian berikutnya"]
];

const VOLUME = 0.85;
/* =============================================================== */

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const rand=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const bgm=$('#bgm'), vid=$('#vid'), stage=$('#stage'), bigword=$('#bigword'), lyricEl=$('#lyric'), lyricText=$('#lyricText');
let started=false, wasPlaying=false, heroVisible=true;

/* ---------- confetti ---------- */
const fx=$('#fx'), cx=fx.getContext('2d'); let W,H,parts=[],raf=0;
const resize=()=>{W=fx.width=innerWidth;H=fx.height=innerHeight}; resize(); addEventListener('resize',resize);
const COL=['#d4ff3f','#b89cff','#ff7a45','#f5f1e8'];
function burst(x,y,n=40,power=1){
  for(let i=0;i<n;i++){const a=rand(0,Math.PI*2),s=rand(3,10)*power;
    parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-3*power,g:.28,r:rand(3,7),rot:rand(0,6),vr:rand(-.3,.3),c:COL[i%4],l:0,max:rand(40,75)});}
  if(!raf) raf=requestAnimationFrame(drawFx);
}
function drawFx(){
  cx.clearRect(0,0,W,H);
  parts=parts.filter(p=>p.l<p.max);
  parts.forEach(p=>{p.l++;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.vx*=.98;p.rot+=p.vr;
    cx.globalAlpha=1-p.l/p.max;cx.fillStyle=p.c;cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.fillRect(-p.r,-p.r/2,p.r*2,p.r);cx.restore();});
  raf = parts.length ? requestAnimationFrame(drawFx) : 0;
  if(!raf) cx.clearRect(0,0,W,H);
}

/* ---------- kolase hero ---------- */
let order=shuffle([...FOTO.keys()]), ptr=0, z=10, wi=0;
const MAXC = innerWidth<600 ? 6 : 9;
function slam(){
  if(ptr && ptr%order.length===0) order=shuffle(order);
  const [f,c]=FOTO[order[ptr++%order.length]];
  const land=LAND.has(f);
  const cw=Math.max(150,Math.min(300,innerWidth*.27));
  const ch=(land?cw*.75:cw*1.333)+42;
  const Wd=stage.clientWidth, Hd=stage.clientHeight;
  const x=rand(0,Math.max(0,Wd-cw)), y=rand(46,Math.max(46,Hd-ch-96));
  const card=document.createElement('div');
  card.className='card'+(land?' land':'');
  card.style.cssText=`left:${x}px;top:${y}px;--r:${rand(-14,14).toFixed(1)}deg;z-index:${++z}`;
  card.innerHTML=`<img src="assets/foto/${f}" alt=""><span>${c}</span>`;
  stage.appendChild(card);
  const cards=stage.querySelectorAll('.card:not(.out)');
  if(cards.length>MAXC){ const old=cards[0]; old.classList.add('out'); setTimeout(()=>old.remove(),400); }
  bigword.textContent=BIGWORDS[wi++%BIGWORDS.length];
  bigword.classList.remove('pop'); void bigword.offsetWidth; bigword.classList.add('pop');
  const r=stage.getBoundingClientRect();
  burst(r.left+x+cw/2, r.top+y+ch/2, 10, .6);
  enableDrag(card);
}
function enableDrag(card){
  card.addEventListener('pointerdown',e=>{
    card.style.zIndex=++z;
    if(e.pointerType!=='mouse') return;
    const sx=e.clientX-card.offsetLeft, sy=e.clientY-card.offsetTop; card.classList.add('drag'); card.setPointerCapture(e.pointerId);
    const mv=ev=>{card.style.left=(ev.clientX-sx)+'px';card.style.top=(ev.clientY-sy)+'px'};
    const up=()=>{card.classList.remove('drag');card.removeEventListener('pointermove',mv);card.removeEventListener('pointerup',up)};
    card.addEventListener('pointermove',mv);card.addEventListener('pointerup',up);
  });
}
new IntersectionObserver(es=>{heroVisible=es[0].isIntersecting},{threshold:.1}).observe($('#hero'));
function startCollage(){
  for(let k=0;k<7;k++) setTimeout(slam,k*230);
  (function loop(){ if(heroVisible && !document.hidden) slam(); setTimeout(loop,1300); })();
}
FOTO.forEach(([f])=>{const i=new Image();i.src='assets/foto/'+f});

/* ---------- konten ---------- */
$('#marquee').innerHTML=[...MARQUEE,...MARQUEE].map(t=>`<span>${t}</span>`).join('');
$('#qwrap').innerHTML=QUOTES.map(([t,q],i)=>`<div class="qcard pop" style="--r:${(i%2?1:-1)*rand(1,2.5).toFixed(1)}deg"><small>${t}</small><p>${q}</p></div>`).join('');
FOTO.forEach(([f,c],i)=>{
  const g=document.createElement('figure'); g.className='g pop';
  g.style.setProperty('--r',rand(-4,4).toFixed(1)+'deg');
  g.innerHTML=`<img loading="lazy" src="assets/foto/${f}" alt=""><figcaption>${c}</figcaption>`;
  g.onclick=()=>openLb(i); $('#grid').appendChild(g);
});

/* ---------- start & musik ---------- */
$('#startBtn').onclick=async()=>{
  started=true;
  burst(innerWidth/2,innerHeight/2,110,1.4);
  $('#intro').classList.add('out');
  document.body.classList.remove('locked');
  $('#musicBtn').classList.remove('hidden');
  bgm.volume=0;
  try{await bgm.play();fade(VOLUME)}catch(e){$('#musicBtn').classList.add('paused')}
  startCollage();
};
function fade(to,ms=1500){const from=bgm.volume,t0=performance.now();
  (function s(t){const k=Math.min(1,(t-t0)/ms);bgm.volume=from+(to-from)*k;if(k<1)requestAnimationFrame(s)})(t0)}
$('#musicBtn').onclick=()=>{
  if(bgm.paused){bgm.play();$('#musicBtn').classList.remove('paused')}
  else{bgm.pause();$('#musicBtn').classList.add('paused')}
};
vid.addEventListener('play',()=>{wasPlaying=!bgm.paused;bgm.pause();$('#musicBtn').classList.add('paused')});
const resume=()=>{if(wasPlaying){bgm.play();$('#musicBtn').classList.remove('paused');wasPlaying=false}};
vid.addEventListener('pause',resume);vid.addEventListener('ended',resume);

/* ---------- lirik bergerak ---------- */
let lastIdx=-2, lastOn=0, words=[];
function setLyric(idx){
  words=LIRIK[idx][1].split(' ');
  lyricText.innerHTML=words.map((w,i)=>`<span class="w" style="--i:${i}">${w}</span>`).join(' ');
  lastOn=0;
}
(function tick(){
  if(started && LIRIK.length){
    const playing=!bgm.paused, t=bgm.currentTime;
    let idx=-1; for(let k=0;k<LIRIK.length;k++) if(t>=LIRIK[k][0]) idx=k;
    if(idx!==lastIdx){ lastIdx=idx; if(idx>=0) setLyric(idx); }
    lyricEl.classList.toggle('off',!playing||idx<0);
    if(idx>=0){
      const s=LIRIK[idx][0], e=LIRIK[idx+1]?LIRIK[idx+1][0]:(bgm.duration||s+5);
      const p=Math.min(1,(t-s)/Math.max(.6,(e-s)*.8)), n=Math.ceil(p*words.length);
      if(n!==lastOn){ lastOn=n; [...lyricText.children].forEach((el,i)=>el.classList.toggle('on',i<n)); }
    }
  }
  requestAnimationFrame(tick);
})();

/* ---------- reveal & progress ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){const t=e.target; setTimeout(()=>t.classList.add('in'),(t.dataset.d||0)); io.unobserve(t)}
}),{threshold:.15});
$$('.pop').forEach((el,i)=>{ el.dataset.d=(i%3)*90; io.observe(el); });
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});

/* ---------- lightbox ---------- */
let li=0;
function openLb(i){li=i;$('#lbImg').src='assets/foto/'+FOTO[i][0];$('#lbCap').textContent=FOTO[i][1];$('#lb').classList.remove('hidden');document.body.classList.add('locked')}
function closeLb(){$('#lb').classList.add('hidden');if(started)document.body.classList.remove('locked')}
function stepLb(d){openLb((li+d+FOTO.length)%FOTO.length)}
$('#lbClose').onclick=closeLb;$('#lbPrev').onclick=()=>stepLb(-1);$('#lbNext').onclick=()=>stepLb(1);
$('#lb').onclick=e=>{if(e.target.id==='lb')closeLb()};
addEventListener('keydown',e=>{if($('#lb').classList.contains('hidden'))return;
  if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')stepLb(-1);if(e.key==='ArrowRight')stepLb(1)});
let tx=0;$('#lb').addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
$('#lb').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)stepLb(dx<0?1:-1)});
