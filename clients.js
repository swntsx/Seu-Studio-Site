(()=>{
 const clients=[
 ['ambev','Ambev','Design editorial','#1551c0','Criamos peças editoriais e materiais de comunicação seguindo as regras de tipografia, cor e aplicação do manual da Ambev.'],
 ['maxline','MaxLine','Comunicação visual','#23659a','Levamos a identidade da MaxLine Colchões e Estofados da fachada à sinalização interna da loja.'],
 ['up','Up Impressão','Design e social media','#ae124f','Atuamos como equipe criativa da Up Impressão na produção recorrente de campanhas, peças gráficas e conteúdo para redes sociais.'],
 ['bite-films','Bite Films','Audiovisual','#535260','Trabalhamos na captação e edição de vídeos e na criação de materiais comerciais para a equipe apresentar seus serviços a novos clientes.']
 ];
 const stage=$('#cvArc'),section=$('#clientes'),modal=$('#client-focus');
 let active=0,drag=null,swipe=false,visible=false,timer,wheelTime=0;
 const cards=clients.map(([file,name],i)=>{
  const slot=document.createElement('button');
  slot.className='cv-slot';
  slot.innerHTML='<div class="cv-sculpture"><img draggable="false" src="assets/'+file+'.png" alt="'+name+'"></div>';
  slot.onclick=()=>{if(!swipe){if(i===active)focusClient();else select(i)}};
  stage.append(slot);return slot;
 });
 function render(){
  const width=stage.clientWidth,scale=Math.min(.98,width/590,innerHeight/930);
  cards.forEach((slot,i)=>{
   let n=(i-active+4)%4;if(n===3)n=-1;
   const center=n===0,hidden=n===2;
   slot.style.transform='translate3d('+(hidden?0:n*Math.min(width*.354,350))+'px,'+(center?-4:10)+'px,'+(center?82:-60)+'px) rotateY('+(-n*24)+'deg) rotateZ('+(n*4)+'deg) scale('+scale*(center?1.09:.80)+')';
   slot.style.opacity=hidden?0:center?1:.62;
   slot.style.zIndex=hidden?0:center?3:1;
   slot.inert=hidden;
   slot.setAttribute('aria-label',(center?'Ver serviços para ':'Mostrar ')+clients[i][1]);
   slot.setAttribute('aria-pressed',center);
  });
  $('#cvName').textContent=clients[active][1];
  section.style.setProperty('--brand',clients[active][3]);
 }
 function schedule(){
  clearTimeout(timer);
  if(visible&&!modal.open&&!document.hidden&&drag===null&&!stage.matches(':focus-visible')&&!stage.querySelector(':focus-visible'))
   timer=setTimeout(()=>select(active+1),2800);
 }
 function select(n){
  if(modal.open)return;
  active=(n+4)%4;render();schedule();
  $('#cvName').animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:400});
 }
 function focusClient(){
  const [file,name,service,color,description]=clients[active];
  $('#brand-image').src='assets/'+file+'.png';
  $('#brand-name').textContent=name;
  $('#brand-service').textContent=service;
  $('#brand-text').textContent=description;
  modal.showModal();scrollFX?.stop();schedule();
 }
 $('#details').onclick=focusClient;
 $('#close-focus').onclick=()=>modal.close();
 modal.onclick=e=>{if(e.target===modal&&!modal.matches(':hover'))modal.close()};
 modal.onclose=()=>{scrollFX?.start();schedule()};
 section.onkeydown=e=>{
  if(modal.open||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();select(active+(e.key==='ArrowLeft'?-1:1));cards[active].focus({preventScroll:true});
 };
 stage.addEventListener('advance',e=>select(active+e.detail));
 stage.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<4)return;
  e.preventDefault();
  if(Date.now()-wheelTime>550)select(active+Math.sign(e.deltaX));
  wheelTime=Date.now();
 },{passive:false});
 stage.onfocusin=stage.onfocusout=()=>queueMicrotask(schedule);
 stage.onpointerdown=e=>{if(!e.isPrimary)return;drag=e.clientX;swipe=false;clearTimeout(timer);e.target.setPointerCapture(e.pointerId)};
 stage.onpointermove=e=>{
  if(drag===null||!e.isPrimary)return;
  const dx=e.clientX-drag;if(Math.abs(dx)>6)swipe=true;
  for(const slot of cards)slot.style.translate=96*Math.tanh(dx/130)+'px 0';
 };
 stage.onpointerup=stage.onpointercancel=e=>{
  if(drag===null||!e.isPrimary)return;
  const dx=e.clientX-drag;drag=null;
  for(const slot of cards)slot.style.translate='';
  if(Math.abs(dx)>25&&e.type==='pointerup')select(active-Math.sign(dx));
  schedule();setTimeout(()=>swipe=false,80);
 };
 new IntersectionObserver(([e])=>{
  visible=e.isIntersecting;schedule();
  if(visible)section.querySelectorAll('.cv-header,.cv-footer').forEach(el=>el.classList.add('in'));
 },{threshold:.25}).observe(stage);
 document.addEventListener('visibilitychange',schedule);
 new ResizeObserver(render).observe(stage);render();
})();
