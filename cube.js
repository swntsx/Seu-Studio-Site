// Lower layers settle first, then the upper layers lock into place.
function layerOffset(i, distance) {
 const progress=1-distance/.48;
 const y=[0];
 for(let n=1;n<=3;n++)y.push(y[n-1]+.48*Math.min(1,Math.max(0,n-progress*3)));
 return y[i]-y[3]/2;
}
const LOGO_SRC='data:image/png;base64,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';

const Studio3D = (() => {

 

 const vs=`attribute vec3 aPos,aNormal; attribute vec2 aUV; attribute float aCap;

 uniform mat3 uView; uniform vec3 uOffset; uniform vec2 uScale; uniform float uFloat;

 varying vec3 vN,vP; varying vec2 vUV; varying float vCap;

 void main(){vec3 p=uView*(aPos+uOffset); vP=p;vN=uView*aNormal;vUV=aUV;vCap=aCap;

 gl_Position=vec4(p.x*uScale.x,(p.y+uFloat)*uScale.y,-p.z*.22,1.);}`;

 const fs=`precision mediump float; uniform sampler2D uLogo; uniform float uTint;

 varying vec3 vN,vP; varying vec2 vUV; varying float vCap;

 float lamp(vec3 d,vec3 l,float power){return pow(max(dot(d,normalize(l)),0.),power);}

 vec3 studio(vec3 d){vec3 c=vec3(.08,.075,.09);c+=vec3(1.1,1.08,1.04)*lamp(d,vec3(-.55,.8,.65),7.);c+=vec3(.9,.9,.93)*lamp(d,vec3(.75,.55,.5),24.);c+=vec3(1.,.035,.34)*lamp(d,vec3(-.95,.05,-.35),11.);c+=vec3(.02,.47,.8)*lamp(d,vec3(.85,-.15,-.45),13.);c+=vec3(.7,.56,.12)*lamp(d,vec3(.1,-.9,.2),18.);return c;}

 void main(){vec3 n=normalize(vN), eye=vec3(0.,0.,1.);float nv=max(dot(n,eye),0.);float fr=.04+.96*pow(1.-nv,4.);vec3 r=reflect(-eye,n);vec3 tr=refract(-eye,n,1./1.48);

 float key=max(dot(n,normalize(vec3(-.5,.8,.9))),0.);float fill=max(dot(n,normalize(vec3(.8,-.15,.7))),0.);

 vec3 base=vec3(.60,.60,.62)+key*.26+fill*.10;

 vec3 tint=vec3(.82,.16,.47)*lamp(n,vec3(-1.,.1,.1),3.)+vec3(.08,.48,.73)*lamp(n,vec3(1.,-.35,.05),3.);

 vec3 refl=studio(r);vec3 transmitted=studio(tr);vec3 dispersion=vec3(studio(normalize(tr+vec3(.015,0.,0.))).r,transmitted.g,studio(normalize(tr-vec3(.015,0.,0.))).b);

 vec3 col=base*(1.-fr*.7)+refl*(.10+fr*.83)+dispersion*.12+tint*.18*uTint;

 float softbox=pow(max(dot(r,normalize(vec3(-.45,.75,.6))),0.),60.);col+=softbox*.28;

 if(vCap>.5){col=mix(col,vec3(.20,.13,.20)+refl*.36,.56);}

 vec2 uv=(vUV-.5)/vec2(.72,.37)+.5;

 float inside=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);

 float logo=texture2D(uLogo,clamp(uv,0.,1.)).a*inside*(1.-vCap);

 col=mix(col,vec3(.027,.022,.026)+refl*.025,logo);

 gl_FragColor=vec4(clamp(col,0.,1.),1.);}`;

 const radius=.26, N=36;

 const add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>v*k), norm=a=>{const l=Math.hypot(...a)||1;return mul(a,1/l);};

 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

 const faces=[[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]]];

 function vertex(f,u,v){const q=add(f[0],add(mul(f[1],u),mul(f[2],v)));const core=q.map(x=>clamp(x,-1+radius,1-radius));const n=norm(q.map((x,i)=>x-core[i]));return [...add(core,mul(n,radius)),...n,(u+1)/2,(v+1)/2,0];}

 const triangles=[];for(const f of faces){for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=-1+2*i/N,v=-1+2*j/N,d=2/N;const a=vertex(f,u,v),b=vertex(f,u+d,v),c=vertex(f,u+d,v+d),e=vertex(f,u,v+d);triangles.push([a,b,c],[a,c,e]);}}

 function clip(poly,y,above){const result=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ina=above?a[1]>=y-1e-7:a[1]<=y+1e-7,inb=above?b[1]>=y-1e-7:b[1]<=y+1e-7;if(ina)result.push(a);if(ina!==inb){const t=(y-a[1])/(b[1]-a[1]);result.push(a.map((v,k)=>v+(b[k]-v)*t));}}return result;}

 function mesh(lo=-1,hi=1){const data=[];for(const tri of triangles){let p=clip(clip(tri,lo,true),hi,false);for(let i=1;i+1<p.length;i++)data.push(...p[0],...p[i],...p[i+1]);}for(const [y,sign] of [[lo,-1],[hi,1]]){if(Math.abs(y)>.99)continue;const c=[0,y,0,0,sign,0,0,0,1], ring=[];for(let k=0;k<4;k++){const a=k*Math.PI/2;for(let j=0;j<=12;j++){const t=a+j*Math.PI/24;ring.push([(1-radius)*Math.cos(a+Math.PI/4)*Math.SQRT2+radius*Math.cos(t),y,(1-radius)*Math.sin(a+Math.PI/4)*Math.SQRT2+radius*Math.sin(t),0,sign,0,0,0,1]);}}for(let i=0;i<ring.length;i++)data.push(...c,...ring[i],...ring[(i+1)%ring.length]);}return new Float32Array(data);}

 function view(yaw,pitch){const c=Math.cos(yaw),s=Math.sin(yaw),p=Math.cos(pitch),q=Math.sin(pitch);return new Float32Array([c,-s*q,s*p,0,p,q,-s,-c*q,c*p]);}

 function create(canvas,process=false){if(!canvas)return null;let gl;try{gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});}catch(e){return null;}if(!gl)return null;

   function shader(type,src){const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh;}

   let program;try{program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));}catch(e){console.warn('SEU 3D fallback',e);return null;}

   gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);const attrs=['aPos','aNormal','aUV','aCap'].map(n=>gl.getAttribLocation(program,n));const uni=Object.fromEntries(['uView','uOffset','uScale','uFloat','uLogo','uTint'].map(n=>[n,gl.getUniformLocation(program,n)]));

   const buffers=(process?[[-1,-.5],[-.5,0],[0,.5],[.5,1]]:[[-1,1]]).map(([a,b])=>{const data=mesh(a,b);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);return {buf,count:data.length/9};});

   const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);

   let ready=false;const img=new Image();img.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);ready=true;draw(0);canvas.classList.add('is-rendered');};img.src=LOGO_SRC;

   let yaw=Math.PI/4,pitch=.61548,ty=yaw,tp=pitch,expl=process?.48:0,target=expl,visible=true,raf=0,last=0,drag=null;

   function draw(now){if(!ready||gl.isContextLost())return;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const dpr=Math.min(devicePixelRatio||1,1.6);const rw=Math.round(w*dpr),rh=Math.round(h*dpr);if(canvas.width!==rw||canvas.height!==rh){canvas.width=rw;canvas.height=rh;}gl.viewport(0,0,rw,rh);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);const fit=process?(.26-expl*.075):.30;const scale=fit*Math.min(w,h);gl.uniform2f(uni.uScale,scale/w*2,scale/h*2);gl.uniformMatrix3fv(uni.uView,false,view(yaw,pitch));gl.uniform1f(uni.uFloat,process?0:Math.sin(now*.0011)*.018);gl.uniform1f(uni.uTint,1.);gl.uniform1i(uni.uLogo,0);

     buffers.forEach((b,i)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b.buf);[3,3,2,1].forEach((n,k)=>{gl.enableVertexAttribArray(attrs[k]);gl.vertexAttribPointer(attrs[k],n,gl.FLOAT,false,36,[0,12,24,32][k]);});gl.uniform3f(uni.uOffset,0,process?layerOffset(i,expl):0,0);gl.drawArrays(gl.TRIANGLES,0,b.count);});}

   function frame(now){raf=0;if(!visible||document.hidden)return;const dt=Math.min((now-last)/1000||.016,.05);last=now;const k=1-Math.exp(-dt*8);yaw+=(ty-yaw)*k;pitch+=(tp-pitch)*k;expl+=(target-expl)*k;draw(now);if((!process||Math.abs(target-expl)+Math.abs(ty-yaw)>.001))raf=requestAnimationFrame(frame);}

   function wake(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(frame);}

   new ResizeObserver(()=>{draw(performance.now());wake();}).observe(canvas);

   new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();else if(raf){cancelAnimationFrame(raf);raf=0;}},{rootMargin:'80px'}).observe(canvas);

   document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else wake();});

   canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();canvas.classList.remove('is-rendered');if(raf)cancelAnimationFrame(raf);raf=0;});

   if(!process){const home=()=>{ty=Math.PI/4;tp=.61548;wake();};canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();if(drag){ty=clamp(drag.yaw+(e.clientX-drag.x)*.004,.35,1.22);tp=clamp(drag.pitch-(e.clientY-drag.y)*.004,.28,.95);}else if(e.pointerType==='mouse'){ty=Math.PI/4+clamp((e.clientX-r.left)/r.width-.5,-.5,.5)*.28;tp=.61548-clamp((e.clientY-r.top)/r.height-.5,-.5,.5)*.18;}wake();});canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;drag={x:e.clientX,y:e.clientY,yaw:ty,pitch:tp};canvas.setPointerCapture(e.pointerId);});const release=()=>{drag=null;home();};canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);canvas.addEventListener('pointerleave',()=>{if(!drag)home();});}

   wake();return {progress(p){target=.48*(1-p);ty=Math.PI/4+.25*Math.sin(p*Math.PI*2);wake();},draw};

 }

 // Software 3D fallback: orthographic projection of the same rounded surface.

 // No WebGL or network required; only rasterizing when the view changes.

 function software(canvas,process=false){

   let ctx=canvas.getContext('2d');if(!ctx){const replacement=canvas.cloneNode();canvas.replaceWith(replacement);canvas=replacement;ctx=canvas.getContext('2d');}if(!ctx)return null;

   const logo=new Image();let yaw=Math.PI/4,pitch=.61548,ty=yaw,tp=pitch,expl=process?.48:0,target=expl,raf=0,visible=true,drag=null;

   const divs=[-1,-.97,-.92,-.86,-.80,-.74,0,.74,.80,.86,.92,.97,1];

   const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);

   let low=[];for(const f of faces){for(let i=0;i<divs.length-1;i++)for(let j=0;j<divs.length-1;j++){let a=divs[i],b=divs[i+1],c=divs[j],d=divs[j+1];low.push([vertex(f,a,c),vertex(f,b,c),vertex(f,b,d),vertex(f,a,d)]);}}

   function part(lo,hi){const result=[];for(const q of low){let p=clip(clip(q,lo,true),hi,false);if(p.length>=3)result.push(p);}for(const [y,sgn] of [[lo,-1],[hi,1]]){if(Math.abs(y)>.99)continue;let ring=[];for(let k=0;k<4;k++){let a=k*Math.PI/2;for(let j=0;j<=10;j++){let t=a+j*Math.PI/20;ring.push([(1-radius)*Math.cos(a+Math.PI/4)*Math.SQRT2+radius*Math.cos(t),y,(1-radius)*Math.sin(a+Math.PI/4)*Math.SQRT2+radius*Math.sin(t),0,sgn,0,0,0,1]);}}result.push(ring);}return {lo,hi,quads:result};}

   const parts=process?[part(-1,-.5),part(-.5,0),part(0,.5),part(.5,1)]:[part(-1,1)];

   function draw(){if(!logo.complete||!logo.naturalWidth)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const dpr=Math.min(devicePixelRatio||1,1.5);if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);const scale=Math.min(w,h)*(process?(.26-expl*.075):.30),m=view(yaw,pitch);

     const tr=v=>[m[0]*v[0]+m[3]*v[1]+m[6]*v[2],m[1]*v[0]+m[4]*v[1]+m[7]*v[2],m[2]*v[0]+m[5]*v[1]+m[8]*v[2]];

     const project=(v,offset=0)=>{let p=tr([v[0],v[1]+offset,v[2]]);return [w/2+p[0]*scale,h/2-p[1]*scale,p[2]];};

     const poly=(points)=>{ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();};

     function color(n,cap){const key=Math.max(0,dot(n,norm([-.55,.8,.9]))),fill=Math.max(0,dot(n,norm([.8,-.15,.7]))),edge=Math.pow(1-Math.max(0,n[2]),3),l=Math.max(0,-n[0])**2,r=Math.max(0,n[0])**2;let k=160+key*68+fill*28+edge*20;let c=[k+17*l,k-7*l+11*r,k+9*l+20*r];if(cap)c=c.map((x,i)=>x*.52+[34,15,37][i]);return 'rgb('+c.map(v=>Math.round(clamp(v,0,255))).join(',')+')';}

     const ordered=parts.map((p,i)=>({p,offset:process?layerOffset(i,expl):0})).sort((a,b)=>a.offset-b.offset);

     for(const {p,offset} of ordered){const quads=[];for(const q of p.quads){const n=norm(q.reduce((sum,v)=>add(sum,v.slice(3,6)),[0,0,0]));const nv=tr(n);if(nv[2]<.005)continue;const pp=q.map(v=>project(v,offset));quads.push({pp,nv,z:pp.reduce((s,v)=>s+v[2],0)/pp.length,cap:q[0][8]>.5});}quads.sort((a,b)=>a.z-b.z);for(const q of quads){const col=color(q.nv,q.cap);poly(q.pp);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1.15;ctx.stroke();}

       for(const f of faces){const [n,u,v]=f;if(tr(n)[2]<.03)continue;if(n[1]===1&&p.hi<.999||n[1]===-1&&p.lo>-.999)continue;const corners=[[-.74,-.74],[.74,-.74],[.74,.74],[-.74,.74]].map(([a,b])=>[...add(n,add(mul(u,a),mul(v,b))),0,0,0,0,0,0]);const clipped=clip(clip(corners,p.lo,true),p.hi,false);if(clipped.length<3)continue;ctx.save();poly(clipped.map(v=>project(v,offset)));ctx.clip();const a=project(add(n,add(mul(u,-.72),mul(v,.37))),offset),b=project(add(n,add(mul(u,.72),mul(v,.37))),offset),c=project(add(n,add(mul(u,-.72),mul(v,-.37))),offset);ctx.transform((b[0]-a[0])/logo.width,(b[1]-a[1])/logo.width,(c[0]-a[0])/logo.height,(c[1]-a[1])/logo.height,a[0],a[1]);ctx.drawImage(logo,0,0);ctx.restore();}

     }canvas.classList.add('is-rendered');}

   function frame(){raf=0;if(!visible||document.hidden)return;const k=.2;yaw+=(ty-yaw)*k;pitch+=(tp-pitch)*k;expl+=(target-expl)*k;draw();if(Math.abs(ty-yaw)+Math.abs(tp-pitch)+Math.abs(target-expl)>.002)wake();}

   function wake(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(frame);}

   logo.onload=()=>{draw();wake();};logo.src=LOGO_SRC;new ResizeObserver(wake).observe(canvas);new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();},{rootMargin:'80px'}).observe(canvas);

   if(!process){const home=()=>{ty=Math.PI/4;tp=.61548;wake();};canvas.addEventListener('pointermove',e=>{let r=canvas.getBoundingClientRect();if(drag){ty=clamp(drag.yaw+(e.clientX-drag.x)*.004,.35,1.22);tp=clamp(drag.pitch-(e.clientY-drag.y)*.004,.28,.95);}else if(e.pointerType==='mouse'){ty=Math.PI/4+clamp((e.clientX-r.left)/r.width-.5,-.5,.5)*.28;tp=.61548-clamp((e.clientY-r.top)/r.height-.5,-.5,.5)*.18;}wake();});canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;drag={x:e.clientX,y:e.clientY,yaw:ty,pitch:tp};canvas.setPointerCapture(e.pointerId);});canvas.addEventListener('pointerup',()=>{drag=null;home();});canvas.addEventListener('pointercancel',()=>{drag=null;home();});canvas.addEventListener('pointerleave',()=>{if(!drag)home();});}

   return {progress(p){target=.48*(1-p);ty=Math.PI/4+.25*Math.sin(p*Math.PI*2);wake();},draw};

 }



 return {create(canvas,process=false){return create(canvas,process)||software(canvas,process);}};

})();

