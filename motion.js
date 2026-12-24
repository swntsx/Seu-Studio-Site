// Original studio artwork, clipped inside its silhouette to remove the orbit.
(()=>{
 const canvas=document.querySelector('#studio-cube'),photo=new Image();
 let active=false,frame=0;
 function artwork(){
  const ctx=canvas.getContext('2d');
  const cut=new Path2D('M85 221 Q75 158 139 132 L310 62 Q347 46 382 66 L474 127 Q503 143 508 193 L532 372 Q538 423 489 451 L319 525 Q263 550 221 512 L141 436 Q121 414 116 390 Z');
  photo.src='assets/orbita.webp';
  return (t,w)=>{
   if(!photo.naturalWidth)return;
   ctx.setTransform(w/720,0,0,w/720,w/2,w/2);ctx.clearRect(-360,-360,720,720);
   ctx.save();ctx.translate(0,-20*Math.sin(1.32*t));ctx.rotate(.082*Math.sin(1.04*t));
   const breath=.985+.032*Math.sin(t*1.58);ctx.scale(breath,breath);ctx.translate(-313,-300);ctx.clip(cut);ctx.drawImage(photo,0,0,627,627);
   const x=340+420*Math.sin(t*.74),shine=ctx.createLinearGradient(x-110,0,x+110,80);
   shine.addColorStop(0,'#fff0');shine.addColorStop(.5,'#fff4');shine.addColorStop(1,'#fff0');
   ctx.fillStyle=shine;ctx.fillRect(0,0,627,627);ctx.restore();
  };
 }
 function tick(ms){
  frame=0;if(!active)return;
  const w=Math.min(1100,Math.round(canvas.clientWidth*Math.max(1.5,devicePixelRatio)));
  if(canvas.width!==w)canvas.width=canvas.height=w;
  render(ms*.001,w);frame=requestAnimationFrame(tick);
 }
 const render=artwork();
 new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active&&!frame)frame=requestAnimationFrame(tick)}).observe(canvas);
})();
const stagger=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  const item=e.target;
  item.animate([
   {opacity:0,transform:'translateY(45px) rotate(2deg)',clipPath:'inset(0 0 95% 0)'},
   {opacity:1,transform:'translateY(0) rotate(0)',clipPath:'inset(0 0 0% 0)'}
  ],{duration:780,delay:Math.min(4,[...item.parentElement.children].indexOf(item))*65,easing:'cubic-bezier(.19,1,.22,1)',fill:'backwards'});
  stagger.unobserve(item);
 }
},{threshold:.06});
document.querySelectorAll('.row,.manifesto-eyebrow,.manifesto-star-divider,.manifesto-main,.manifesto-row,.block small,.model,#contato p,#contato a,footer').forEach(item=>stagger.observe(item));
;
(()=>{
 const hero=document.querySelector('.hero'),logo=hero.querySelector('.signature img');
 const ink=document.querySelector('#brush').getContext('2d'),foil=document.querySelector('#foil').getContext('2d');
 const metal=document.createElement('canvas').getContext('2d');
 let dpr,frame=0,last,points=[],demo=0,auto=true;
 function fit(){
  dpr=Math.min(devicePixelRatio,2);
  for(const c of [ink,foil]){
   c.canvas.width=Math.round(c.canvas.clientWidth*dpr);
   c.canvas.height=Math.round(c.canvas.clientHeight*dpr);
  }
  const w=metal.canvas.width=foil.canvas.width,h=metal.canvas.height=foil.canvas.height;
  if(!logo.naturalWidth||!w||!h)return;
  const g=metal.createLinearGradient(0,0,0,h);
  ['#640036','#ff0090','#ffbced','#ef0088','#94004f','#30001b','#ff008c','#ff6bb2','#fff','#ff008a','#750041'].forEach((color,i)=>g.addColorStop(i/10,color));
  metal.fillStyle=g;
  for(let x=0;x<w;x++){
   const t=x/h,dy=h*(.17*Math.sin(t*6)+.06*Math.cos(t*14)+.03*Math.sin(t*23));
   metal.setTransform(1,0,0,1,0,dy);metal.fillRect(x,-h,1,3*h);
  }
  metal.resetTransform();metal.globalCompositeOperation='destination-in';metal.drawImage(logo,0,0,w,h);
  metal.globalCompositeOperation='source-over';
 }
 new ResizeObserver(fit).observe(hero);logo.addEventListener('load',fit);fit();
 function run(){if(!frame)frame=requestAnimationFrame(draw)}
 function add(x,y,now){
  if(last&&now-last.time>710)last=null;
  const gap=last?Math.hypot(x-last.x,y-last.y):0;
  if(gap<1&&last)return;
  const n=Math.max(1,Math.ceil(gap/7));
  for(let i=1;i<=n;i++){
   const f=i/n;
   points.push({x:last?last.x+(x-last.x)*f:x,y:last?last.y+(y-last.y)*f:y,t:now,r:.87+Math.random()*.25,d:Math.random()<.14?Math.random()*4-2:0});
  }
  last={x,y,time:now};run();
 }
 function draw(now){
  frame=0;
  const rect=hero.getBoundingClientRect(),r=logo.getBoundingClientRect(),left=r.left-rect.left,top=r.top-rect.top;
  if(auto&&demo){
   const t=Math.min(1,(now-demo)/1150);
   add(left+r.width*(.04+.92*t),top+r.height*(.45+.49*Math.cos(t*8)),now);
   if(t>=1){auto=false;last=null}
  }
  points=points.filter(p=>now-p.t<710);
  ink.setTransform(dpr,0,0,dpr,0,0);ink.clearRect(0,0,rect.width,rect.height);
  ink.fillStyle='#0c0a10';ink.beginPath();
  for(const p of points){
   const size=Math.max(20,Math.min(100,r.height*.46))*p.r*(1-Math.pow(Math.max(0,now-p.t)/710,1.6));
   ink.moveTo(p.x+size,p.y);ink.arc(p.x,p.y,size,0,Math.PI*2);
   if(p.d){ink.moveTo(p.x+size*.14,p.y+size*p.d);ink.arc(p.x,p.y+size*p.d,size*.14,0,Math.PI*2)}
  }
  ink.fill();
  const fade=ink.createLinearGradient(0,top-r.height,0,top+r.height*1.55);
  fade.addColorStop(0,"#0000");fade.addColorStop(.39,"#000");fade.addColorStop(.79,"#000");fade.addColorStop(1,"#0000");
  ink.globalCompositeOperation="destination-in";ink.fillStyle=fade;ink.fillRect(0,0,rect.width,rect.height);ink.globalCompositeOperation="source-over";
  foil.clearRect(0,0,foil.canvas.width,foil.canvas.height);
  foil.drawImage(metal.canvas,0,0);foil.globalCompositeOperation='destination-in';
  foil.drawImage(ink.canvas,-left*dpr,-top*dpr);foil.globalCompositeOperation='source-over';
  if(points.length)run();
 }
 function end(){last=null}
 function move(e){
  if(e.target.closest('a,button'))return end();
  if(auto){auto=false;last=null}
  const r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  add(x,y,performance.now());
 }
 hero.addEventListener('pointermove',move,{passive:true});
 hero.addEventListener('pointerdown',move);
 for(const ev of ['pointerleave','pointercancel','pointerup'])hero.addEventListener(ev,end);
 setTimeout(()=>{if(auto){demo=performance.now();run()}},1250);
})();
