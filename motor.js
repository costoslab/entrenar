// Dibuja y anima la figura de un ejercicio dentro de "caja". Devuelve una función para apagarla.
function crearVisor(caja,E0){
const INK='#17130a',SK='#f7e3cf',STEPS=E0.pasos,M=E0.modos,UP0=E0.u0,FO0=E0.f0,q=s=>caja.querySelector(s),qa=s=>caja.querySelectorAll(s);
let mode=0,yaw=45,goal=45,T=0,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches,slow=false,fix=playing?-1:2,last=0,vivo=true,dx=null;
caja.innerHTML=`<div class="escena"><svg class="fig" viewBox="-215 -165 430 475" role="img" aria-label="Figura haciendo el ejercicio"></svg><p class="cap"></p><div class="ctl"><button data-p>Pausar</button><button data-s aria-pressed="false">Lento</button><button data-v="45">3/4</button><button data-v="0">Lado</button><button data-v="90">Espalda</button></div></div><section><h2>Comparar con los errores</h2><div class="lista modos">${M.map(m=>`<button><b>${m.n}</b>${m.d}</button>`).join('')}</div></section><section><h2>Paso a paso</h2><div class="lista pasos">${STEPS.map((x,i)=>`<button><b>${i+1}. ${x[0]}</b>${x[1]}</button>`).join('')}</div></section>`;
const fig=q('.fig'),cap=q('.cap');
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},ez=k=>k*k*(3-2*k);
const dir=(a,ks,t)=>nrm(t<.5?mix(a,ks[0],t*2):mix(ks[0],ks[1],t*2-1));
const add=(p,d,l)=>p.map((v,i)=>v+d[i]*l);
function phase(){ // 0.9 inicio, 1.5 tirón, 1.1 pausa, 2.6 vuelta
 let s=T%6.1;if(s<.9)return[0,0];s-=.9;if(s<1.5)return[ez(s/1.5),1];s-=1.5;if(s<1.1)return[1,2];s-=1.1;return[1-ez(s/2.6),3]}
function draw(){
 let[t,st]=phase();if(fix>=0){st=fix;t=STEPS[fix][2]}
 const m=M[mode],a=yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a),off=95*c;
 const P=p=>[p[0]*c+p[2]*s-off,-p[1]+(p[2]*c-p[0]*s)*.12,p[2]*c-p[0]*s];
 const L=(m.lean||0)*t,hy=-118,ln=p=>{const y=p[1]-hy,x=p[0];return[x*Math.cos(L)-y*Math.sin(L),hy+x*Math.sin(L)+y*Math.cos(L),p[2]]};
 const it=[],put=(d,h)=>it.push([d,h]),f=n=>n.toFixed(1);
 const path=(ps,close)=>'M'+ps.map(p=>f(p[0])+' '+f(p[1])).join('L')+(close?'Z':'');
 const limb=(A,B,w,col,k=0)=>{const p=P(A),q=P(B),d=path([p,q]);put((p[2]+q[2])/2+k,`<path d="${d}" stroke="${INK}" stroke-width="${w+4}"/><path d="${d}" stroke="${col}" stroke-width="${w}"/>`)};
 const line=(A,B,w,col,k=0)=>{const p=P(A),q=P(B);put((p[2]+q[2])/2+k,`<path d="${path([p,q])}" stroke="${col}" stroke-width="${w}"/>`)};
 const G=-292,pul=E0.polea;
 // brazos
 const H=[],E=[],S=[];
 for(const z of[1,-1]){const sh=[-6*t,0,(27-2*t)],el=add(sh,dir(UP0,m.u,t),60),ha=add(el,dir(FO0,m.f,t),54);
  for(const[o,p]of[[S,sh],[E,el],[H,ha]])o.push(ln([p[0],p[1],p[2]*z]))}
 // soga y cable
 const mid=mix(H[0],H[1],.5),half=Math.hypot(...H[0].map((v,i)=>v-H[1][i]))/2,car=add(mid,nrm(pul.map((v,i)=>v-mid[i])),Math.sqrt(Math.max(200,62*62-half*half)));
 const travel=Math.hypot(...pul.map((v,i)=>v-car[i]))-75;
 line(car,pul,2.5,INK);H.forEach(h=>{line(h,car,7,INK,1);const e=add(h,nrm(h.map((v,i)=>v-car[i])),9);line(h,e,12,INK,1)});
 // máquina
 line([285,G,0],[285,140,0],13,'#6b5a2a',-60);line([285,136,0],[245,136,0],11,'#6b5a2a',-60);line([250,G+2,-45],[320,G+2,45],9,'#6b5a2a',-60);
 {const p=P(pul);put(p[2]-1,`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="12" fill="#fff" stroke="${INK}" stroke-width="3"/>`);
 const y=G+18+Math.max(0,travel)*.7;for(let i=0;i<5;i++)line([285,y+i*13,-20],[285,y+i*13,20],10,INK,-40);for(let i=0;i<5;i++){const q=P([285,y+i*13,0]);put(q[2]-39,`<rect x="${f(q[0]-20)}" y="${f(q[1]-5)}" width="40" height="10" rx="2" fill="${INK}" stroke="#f4b92f"/>`)}}
 // piernas
 for(const z of[1,-1]){const h=[0,hy-4,13*z],k=[9,-203,20*z],an=[0,-280,22*z];limb(k,an,17,SK);limb(h,k,26,'#2a4b9b',.5);limb([-3,-285,22*z],[20,-285,25*z],12,'#fff',1)}
 // tronco
 const W=(w,d)=>Math.hypot(w*s,d*c),lv=[[4,20,13],[-14,31,17],[-50,26,17],[-88,22,14],[-120,25,17]].map(([y,w,d])=>{const p=P(ln([0,y,0]));return[p,W(w,d)]});
 const poly=(q)=>path([...q.map(([p,w])=>[p[0]-w,p[1]]),...q.slice().reverse().map(([p,w])=>[p[0]+w,p[1]])],1);
 let tr=`<path d="${poly(lv)}" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="${poly(lv.slice(3))}" fill="#2a4b9b" stroke="${INK}" stroke-width="3"/>`;
 const op=(.25+.75*t)*(mode?.55:1);
 if(s>.3){const B=(y,z,x=-16)=>P(ln([x,y,z]));
  tr+=`<g fill="#d4213d" opacity="${f(op*10/10)}"><path d="${path([B(12,0,-10),B(-4,21),B(-24,17-5*t),B(-78,0),B(-24,-17+5*t),B(-4,-21)],1)}" stroke="#d4213d" stroke-width="4"/></g><path d="${path([B(8,0,-10),B(-76,0)])}" stroke="#fff" stroke-width="2"/>`}
 put(0,tr);
 // brazos, deltoides
 [0,1].forEach(i=>{limb(S[i],E[i],18,SK,2);limb(E[i],H[i],14,SK,3);const u=nrm(E[i].map((v,j)=>v-S[i][j])),A=add(S[i],u,2),Z=add(S[i],u,20),b=[-4,0,0],p=P(A.map((v,j)=>v+b[j])),q=P(Z.map((v,j)=>v+b[j]));
  put((P(S[i])[2]+P(E[i])[2])/2+2.5,`<path d="${path([p,q])}" stroke="#d4213d" stroke-width="16" opacity="${f(op)}"/>`);
  const h=P(H[i]);put(h[2]+4,`<circle cx="${f(h[0])}" cy="${f(h[1])}" r="9" fill="${SK}" stroke="${INK}" stroke-width="2.5"/>`)});
 // cabeza
 limb(ln([-2,4,0]),ln([1,26,0]),17,SK,-1);
 {const h=P(ln([3,49,0])),n=P(ln([27,46,0])),r=P(ln([-6,57,0]));let x='';
 x+=`<circle cx="${f(n[0])}" cy="${f(n[1])}" r="5" fill="${SK}" stroke="${INK}" stroke-width="2.5"/><circle cx="${f(h[0])}" cy="${f(h[1])}" r="24" fill="${SK}" stroke="${INK}" stroke-width="3"/><circle cx="${f(r[0])}" cy="${f(r[1])}" r="20" fill="#4a3a2c"/>`;
 for(const z of[1,-1]){const e=P(ln([1,46,23*z]));if(e[2]>-3)x+=`<ellipse cx="${f(e[0])}" cy="${f(e[1])}" rx="4.5" ry="7" fill="${SK}" stroke="${INK}" stroke-width="2"/>`}
 put(h[2]+1,x)}
 it.sort((x,y)=>x[0]-y[0]);
 const fl=P([0,G,0]),lvY=P(S[0])[1]/2+P(S[1])[1]/2,x0=P([0,0,0])[0];
 const g=t>.3&&!m.lean?`<path d="M${f(x0-105)} ${f(lvY)}H${f(x0+105)}" stroke="${m.guia==='mal'?'#b8152f':INK}" stroke-width="2" stroke-dasharray="6 6" opacity="${f((t-.3)/.7)}"/>`:'';
 const v=m.lean?`<path d="M${f(P([0,hy,0])[0])} ${f(P([0,hy,0])[1])}V-90" stroke="#b8152f" stroke-width="2.5" stroke-dasharray="6 6"/>`:'';
 fig.innerHTML=`<path d="M-215 ${f(fl[1]+6)}H215V310H-215Z" fill="#dc9c14"/><g fill="none" stroke-linecap="round" stroke-linejoin="round">${it.map(x=>x[1]).join('')}${g}${v}</g>`+(mode?`<g transform="translate(-180 -130)" stroke="#b8152f" stroke-width="10" stroke-linecap="round"><path d="M-14-14 14 14M14-14-14 14"/></g>`:'');
 const key=mode+'/'+st;if(cap.dataset.k!==key){cap.dataset.k=key;cap.innerHTML=mode?`<b>${m.n}</b>${m.d}`:`<b>${st+1}. ${STEPS[st][0]}</b>${STEPS[st][1]}`;qa('.pasos button').forEach((b,i)=>b.setAttribute('aria-pressed',!mode&&i===st))}
}
function ui(){q('[data-p]').textContent=playing?'Pausar':'Seguir';q('[data-s]').setAttribute('aria-pressed',slow);qa('[data-v]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===goal));qa('.modos button').forEach((b,i)=>b.setAttribute('aria-pressed',i===mode));draw()}
const up=()=>scrollTo(0,0);
qa('.modos button').forEach((b,i)=>b.onclick=()=>{mode=i;fix=-1;T=.6;playing=true;ui();up()});
qa('.pasos button').forEach((b,i)=>b.onclick=()=>{mode=0;fix=i;playing=false;ui();up()});
q('[data-p]').onclick=()=>{playing=!playing;if(playing&&fix>=0){T=[0,1.6,2.5,4.8][fix];fix=-1}ui()};
q('[data-s]').onclick=()=>{slow=!slow;ui()};
qa('[data-v]').forEach(b=>b.onclick=()=>{goal=+b.dataset.v;ui()});
fig.onpointerdown=e=>{dx=e.clientX;fig.setPointerCapture(e.pointerId)};fig.onpointermove=e=>{if(dx===null)return;goal=yaw=Math.max(0,Math.min(90,yaw+(e.clientX-dx)*.4));dx=e.clientX;ui()};fig.onpointerup=fig.onpointercancel=()=>dx=null;
function loop(n){if(!vivo)return;const d=Math.min(.05,(n-last)/1000);last=n;const mv=Math.abs(goal-yaw)>.2;if(mv)yaw+=(goal-yaw)*Math.min(1,d*8);if(playing)T+=d*(slow?.45:1);if(playing||mv)draw();requestAnimationFrame(loop)}
ui();requestAnimationFrame(loop);
return()=>{vivo=false};
}
