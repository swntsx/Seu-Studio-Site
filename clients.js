(()=>{
 const clients=[
 ['pudim-passion.webp','Pudim Passion','Criação de logo e mídia','#9a4926','Criamos o logo da Pudim Passion e as peças de mídia para divulgar os pudins da marca nas redes sociais.'],
 ['maria-clara-icone.webp','Maria Clara','Web design e Midia Social','#881f30','Desenvolvemos a identidade visual e o site da psicóloga Maria Clara, traduzindo a essência do seu trabalho em uma marca acolhedora e profissional, com uma experiência digital que transmite confiança e aproxima seus pacientes.'],
 ['up.png','Up Impressão','Design e social media','#ae124f','Atuamos como equipe criativa da Up Impressão na produção recorrente de campanhas, peças gráficas e conteúdo para redes sociais.'],
 ['bite-films.png','Bite Films','Audiovisual','#535260','Trabalhamos na captação e edição de vídeos e na criação de materiais comerciais para a equipe apresentar seus serviços a novos clientes.']
 ];
 const stage=$('#cvArc'),section=$('#clientes'),modal=$('#client-focus');
 let active=0,drag=null,swipe=false,visible=false,timer,wheelTime=0;
 const host=section.querySelector('.cv-inner');
 const colors=['#ec008b','#00acef','#ffdc00'];
 const points=[[6,18,1,3],[10,13,2,1.5],[90,23,0,3.6],[95,17,1,1.6],[20,83,0,2],[81,88,2,2.5]];
 points.forEach(([x,y,c,w],i)=>{
  host.insertAdjacentHTML('beforeend','<svg aria-hidden="true" class="cv-glint" viewBox="0 0 32 32"><use href="#seu-star"/></svg>');
  const el=host.lastElementChild;
  Object.assign(el.style,{left:x+'%',top:y+'%',width:w+'%',color:colors[c],animationDelay:-(i*.83+c*.4)+'s',animationDuration:(3.2+i*.39)+'s'});
 });
 const cards=clients.map(([file,name],i)=>{
  const slot=document.createElement('button');
  slot.className='cv-slot';
  slot.innerHTML='<div class="cv-sculpture"><img draggable="false" src="assets/'+file+'" alt="'+name+'"></div>';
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
  section.dataset.brand=clients[active][0].split('.')[0];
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
  $('#brand-image').src='assets/'+file;
  $('#brand-name').textContent=name;
  $('#brand-service').textContent=service;
  $('#brand-text').textContent=description;
  modal.showModal();if(typeof scrollFX!=="undefined")scrollFX?.stop();schedule();
 }
 $('#details').onclick=focusClient;
 $('#close-focus').onclick=()=>modal.close();
 modal.onclick=e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()};
 modal.onclose=()=>{if(typeof scrollFX!=="undefined")scrollFX?.start();schedule()};
 section.onkeydown=e=>{
  if(modal.open||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();select(active+(e.key==='ArrowLeft'?-1:1));cards[active].focus({preventScroll:true});
 };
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
