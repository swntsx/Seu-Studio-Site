const clamp01=x=>Math.max(0,Math.min(1,x));
const fine=matchMedia('(pointer:fine)');
const scrollFX=fine.matches && window.Lenis ? new Lenis({autoRaf:true,lerp:.115,anchors:{offset:0}}) : null;
const work=$('#work'),sample=$('#sample');
const mockups=[
 ['Dobra Café','<div class="coffee" role="img" aria-label="Identidade Dobra aplicada em pacote de café e copo"><div class="palette"><b></b><b></b><b></b></div></div>'],
 ['Maria Clara','<img class="maria" width="1400" height="1015" src="assets/maria-clara-design.webp" alt="Cinco telas do site da Maria Clara apresentadas em smartphones">'],
 ['SEU Studio',`<div class="edit"><div class="film"><video muted loop playsinline preload="auto" poster="assets/anuncio-capa.jpg" aria-label="Anúncio do SEU Studio sobre criação de logos, sites e vídeos." src="assets/seu-studio-anuncio.mp4"></video></div>
 <div class="transport"><button type="button" aria-label="Reproduzir prévia">▶</button><output>00:00:00</output><span>SEU STUDIO　/　30 FPS</span><button class="sound" type="button" aria-label="Ativar som">Sem som</button><button class="expand" aria-label="Tela cheia" type="button">⛶</button></div>
 <div class="tracks"><div></div><div></div><div></div><i></i><input type="range" aria-label="Posição na prévia de edição" min="0" max="434" value="0"></div></div>`],
 ['Corre Clube',`<div class="social"><div class="post"><div>CC®　　01/03</div><b>RUA<br>LIVRE</b><span>05 KM　•　06H30</span></div><div class="post"><div>CORRE CLUBE®</div><b>CORRE<br>CLUBE.</b><span>ITAJAÍ　/　SC</span></div><div class="post"><div>CC®　　03/03</div><b>06:30<br>5 KM</b><span>BEIRA-RIO　↗</span></div></div>`]
];
let release=()=>{};
function preview(){
 const START_AT=10;
 const PLAYBACK_RATE=.8;
 const FPS=30;
 const edit=$('.edit'),video=edit.querySelector('video'),toggle=$('.transport button'),sound=$('.sound'),slider=$('.tracks input'),time=$('.transport output');
 let frame=0,requested=true;
 const pad=n=>String(n).padStart(2,'0');
 const duration=()=>Number.isFinite(video.duration)?video.duration:START_AT;
 const segmentFrames=()=>Math.max(1,Math.floor((duration()-START_AT)*FPS));
 function draw(){
  const current=Math.max(START_AT,Math.min(video.currentTime,duration()));
  const elapsed=current-START_AT;
  const total=segmentFrames();
  const f=Math.min(total,Math.floor(elapsed*FPS+.001));
  edit.style.setProperty('--frame',f/total);
  slider.max=total;
  slider.value=f;
  const seconds=Math.floor(current);
  time.value='00:'+pad(Math.floor(seconds/60))+':'+pad(seconds%60);
 }
 function tick(){draw();if(!video.paused)frame=requestAnimationFrame(tick)}
 function sync(){
  cancelAnimationFrame(frame);
  toggle.textContent=video.paused?'▶':'Ⅱ';
  toggle.setAttribute('aria-label',video.paused?'Reproduzir prévia':'Pausar prévia');
  tick();
 }
 function play(){
  if(video.readyState>=1&&(video.currentTime<START_AT||video.currentTime>=duration()))video.currentTime=START_AT;
  video.playbackRate=PLAYBACK_RATE;
  video.play().catch(()=>{if(video.isConnected)sync()});
 }
 video.loop=false;
 video.playbackRate=PLAYBACK_RATE;
 video.addEventListener('loadedmetadata',()=>{
  video.currentTime=START_AT;
  draw();
  if(requested)play();
 },{once:true});
 video.addEventListener('timeupdate',()=>{
  if(video.duration>START_AT&&video.currentTime>=video.duration-.045){
   video.currentTime=START_AT;
   if(requested)play();
  }
 });
 video.onplay=video.onpause=sync;
 video.onseeked=draw;
 toggle.onclick=video.onclick=()=>{requested=video.paused;if(requested)play();else video.pause()};
 sound.onclick=()=>{
  video.muted=!video.muted;
  sound.textContent=video.muted?'Sem som':'Com som';
  sound.setAttribute('aria-label',video.muted?'Ativar som':'Desativar som');
  if(!video.muted){requested=true;play()}
 };
 $('.expand').onclick=()=>{
  if(document.fullscreenElement)document.exitFullscreen();
  else if(edit.requestFullscreen)edit.requestFullscreen().catch(()=>window.open(video.src,'_blank'));
  else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();
  else window.open(video.src,'_blank');
 };
 slider.oninput=()=>{requested=false;video.pause();video.currentTime=START_AT+(+slider.value/FPS);draw()};
 const io=new IntersectionObserver(([e])=>{
  if(!e.isIntersecting)video.pause();
  else if(requested)play();
 });
 io.observe(video);
 sync();
 if(video.readyState>=1){video.currentTime=START_AT;play()}
 else play();
 release=()=>{io.disconnect();video.onpause=video.onplay=video.onseeked=null;video.pause();cancelAnimationFrame(frame)};
}
function display(i){
 release();release=()=>{};
 sample.innerHTML=mockups[i][1];
 $('#project-name').textContent=mockups[i][0];
 $('#work figcaption span:last-child').textContent=['Projeto conceitual','Web design','Filme de marca','Projeto conceitual'][i];
 sample.className=['','website','cinema',''][i];
 if(i===2)preview();
}
function list(id,rows,action){
 const parent=$(id);
 parent.innerHTML=rows.map(([title,description],i)=>'<div class="row"><button data-no="0'+(i+1)+'" aria-controls="'+id.slice(1)+i+'">'+title+'</button><p id="'+id.slice(1)+i+'">'+description+'</p></div>').join('');
 const buttons=[...parent.querySelectorAll('button')];
 let current=-1;
 function select(i){
  if(i===current)return;
  current=i;
  buttons.forEach((b,n)=>{b.setAttribute('aria-expanded',n===i);b.nextElementSibling.hidden=i!==n});
  if(id==='#services')display(i);
 }
 buttons.forEach((b,i)=>b.onclick=()=>{select(i);action?.(i)});
 select(0);return select;
}
const serviceSection=$('#servicos'),servicePin=$('.service-pin');
const principles=[...document.querySelectorAll('.manifesto-row')];
const selectService=list('#services',services,i=>{
 if(getComputedStyle(servicePin).position==='sticky'){
  const y=serviceSection.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(servicePin).top)
   +(serviceSection.offsetHeight-servicePin.offsetHeight)*(i+.5)/4;
  if(scrollFX)scrollFX.scrollTo(y,{immediate:true});else window.scrollTo({top:y,behavior:'instant'});
 }else if(innerWidth<=760&&work.getBoundingClientRect().top<76)work.scrollIntoView({block:'center'});
});
function story(section,content,change){
 let previous=-1;
 return ()=>{
  const r=section.getBoundingClientRect();
  if(r.top>innerHeight||r.bottom<0)return;
  const css=getComputedStyle(content);
  if(css.position!=='sticky')return;
  const distance=section.offsetHeight-content.offsetHeight;
  if(distance<=0)return;
  const p=clamp01((parseFloat(css.top)-r.top)/distance);
  content.style.setProperty('--progress',p);
  const index=Math.min(3,Math.floor(p*4));
  if(previous!==index){
   if(previous!==-1||p>0)change(index,previous);
   previous=index;
  }
 };
}
const serviceStory=story(serviceSection,servicePin,i=>selectService(i));
function markPrinciple(i){principles.forEach((el,n)=>el.classList.toggle('current',i===n))}
markPrinciple(0);
const manifestoStory=story($('#manifesto'),$('#manifesto .container-xl'),markPrinciple);
const initialService=new URLSearchParams(location.search).get('servico');
if(initialService==='video')selectService(2);
if(initialService==='web')selectService(1);
const processSection=$('#processo'),pin=$('.pin');
let cube,progress=-1;
const travel=()=>processSection.offsetHeight-pin.offsetHeight;
const selectStep=list('#steps',steps,i=>{
 if(travel()>1){
  const top=processSection.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(pin).top)+travel()*i/3;
  if(scrollFX)scrollFX.scrollTo(top,{immediate:true});else window.scrollTo({top,behavior:'instant'});
 }
 assemble(i/3);
});
function assemble(p){
 progress=p;selectStep(Math.round(p*3));cube?.progress(p);
 pin.style.setProperty('--assembled',p);
}
new IntersectionObserver(([entry],io)=>{
 if(!entry.isIntersecting)return;
 io.disconnect();cube=Studio3D.create($('.model canvas'),true);cube?.progress(progress);
},{rootMargin:'300px'}).observe(pin);
let pending=false;
function update(){
 pending=false;
 serviceStory();manifestoStory();
 $('header').classList.toggle('compact',scrollY>36);
 $('#tracker').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';
 const len=travel(),r=processSection.getBoundingClientRect();
 if(progress<0)assemble(0);
 if(len>1){
  const p=clamp01((parseFloat(getComputedStyle(pin).top)-r.top)/len);
  if(Math.abs(p-progress)>.0001)assemble(p);
 }
 
 const hero=$('.hero').getBoundingClientRect();
 const shift=clamp01(-hero.top/hero.height);
 $('.intro').style.translate='0 '+shift*62+'px';
 $('.hero').style.setProperty('--exit',shift);
 const title=$('.manifesto-main');
 title.style.setProperty('--fill',clamp01((innerHeight-title.getBoundingClientRect().top)/(innerHeight*.52))*100+'%');
}
function request(){if(!pending){pending=true;requestAnimationFrame(update)}}
addEventListener('scroll',request,{passive:true});addEventListener('resize',request);update();
const enter=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');enter.unobserve(e.target)}}));
document.querySelectorAll('#servicos h2,#processo h2,#contato h2,#work').forEach(e=>enter.observe(e));
document.querySelectorAll('.row').forEach(item=>stagger.observe(item));
if(fine.matches){
 const cursor=$('#pointer');
 document.addEventListener('pointermove',e=>{
  cursor.style.opacity='1';cursor.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';
  cursor.classList.toggle('over',!!e.target.closest('a,button,[role=button],input'));
 });
 document.documentElement.onpointerleave=()=>cursor.style.opacity='0';
}
