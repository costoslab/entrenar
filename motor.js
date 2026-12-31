// ---- Figura genérica: cada ejercicio de tipo "fig" describe su postura en POSES y sus aparatos en "fondo" ----
// p: cad [x,y] cadera, le inclinación del tronco en grados (0 parado, 90 boca abajo), cur curvatura, pie tobillo, pt ángulo del pie, man mano, codo hacia dónde apunta (o E codo fijo).
const ptl=(p,g,l)=>[p[0]+l*Math.sin(g*Math.PI/180),p[1]-l*Math.cos(g*Math.PI/180)]; // desde p, l unidades; g=0 hacia abajo, 90 hacia adelante
const POSES={
 hombros(t,m){const q=t*(m.corto||1),le=m.arquea?-8-14*q:-8,S=ptl([0,78],180-le,113),z=1-q,o=m.atras?-24:12;
  return{cad:[m.arquea?14*q:0,78],le,cur:m.arquea?-34*q:0,pie:[84,9,20],rod:[.4,1,.2],man:[S[0]+o*z+4*q,S[1]+20*z+105*q,50*z+20*q],codo:[m.atras?-.6:.3,-1,.9],manc:'z',
   guia:m.arquea?[[-14,82,0],[-34,215,0]]:m.corto?[[4,S[1]+99,-60],[4,S[1]+99,60]]:null}},
 triceps(t,m){const q=t*(m.corto||1),le=m.cuerpo?8+30*q:9,br=m.codos?52*(1-q)+4:4,S=[Math.sin(le*Math.PI/180)*113+3,172.5+Math.cos(le*Math.PI/180)*113],E=ptl(S,br,55),H=ptl(E,m.codos?118-108*q:112-104*q,52);
  return{cad:[m.cuerpo?-10*q:0,172.5],le,pie:[0,9,17],E:[...E,29],man:[...H,17],barra:[[...H,-24],[...H,24]],cable:[H[0],H[1]],guia:m.codos||!(m.cuerpo||m.corto)?[[S[0]+4,S[1]-55,-1],[S[0]+4+.1,S[1]+10,-1]]:m.cuerpo?[[0,170,0],[0,320,0]]:[[58,150,0],[10,150,0]]}},
 gemelos(t,m){const c=m.corto?.35:1,an=(-20+62*t)*c+(m.corto?6:0),r=an*Math.PI/180,b=[24,27],T=[b[0]-26*Math.cos(r),b[1]+5+26*Math.sin(r)],fl=m.rodilla?46*Math.sin(Math.PI*Math.min(1,t*1.2+.1)):0;
  return{cad:[T[0]+4-(m.rodilla?fl*.25:0),T[1]+163-fl*.75],le:2+(m.rodilla?fl*.2:0),pie:[...T,14],punta:[b[0]+8,b[1]-2,16],manA:[T[0]+10,T[1]+163-fl*.75+8,35],manB:[52,215,-34],codo:[-1,-.4,.2],mancA:1,
   guia:m.corto?[[-16,57,0],[46,57,0]]:m.rodilla?[[T[0]+4,T[1],0],[T[0]+4,T[1]+175,0]]:[[-24,22,0],[52,22,0]]}},
 rumano(t,m){const s=m.sentado,le=s?4+46*t:4+(m.cur?60:70)*t,cad=s?[-34*t,172.5-74*t]:[-46*t,172.5-15*t],S=[cad[0]+Math.sin(le*Math.PI/180)*113+(m.cur?10*t:0),cad[1]+Math.cos(le*Math.PI/180)*113-(m.cur?12*t:0)],x=(22+(m.lejos?52:8)*t),d=x-S[0];
  return{cad,le,cur:(m.cur||0)*t,pie:[0,9,17],man:[x,S[1]-Math.sqrt(Math.max(100,104*104-d*d)),30],codo:[-1,0,.2],manc:'z',hl:le*.72+(m.cur?25*t:0),
   guia:m.lejos?[[16,20,0],[16,190,0]]:s?[[-62,cad[1],0],[40,cad[1],0]]:m.cur?[[cad[0]-20,cad[1]+20,0],[cad[0]+88,cad[1]+62,0]]:null}},
 jalon(t,m){const q=t*(m.corto||1),le=m.hamaca?-4-38*q:-4-9*q,S=ptl([0,78],180-le,113),H0=[S[0]+14,78+113+88],H1=m.nuca?[S[0]-24,196]:[S[0]+34,176];if(m.hamaca)H1[1]=160;
  const H=[H0[0]+(H1[0]-H0[0])*q,H0[1]+(H1[1]-H0[1])*q];
  return{cad:[0,78],le,cur:0,hl:m.nuca?26*q:0,pie:[78,9,18],rod:[.4,1,.1],man:[...H,48],codo:[-.35,-1,.45],su:5*(1-q),barra:[[...H,-72],[...H,72]],cable:H,
   guia:m.hamaca?[[0,80,0],[0,225,0]]:m.nuca?[[S[0]+30,175,-60],[S[0]+30,175,60]]:m.corto?[[S[0]+36,176,-55],[S[0]+36,176,55]]:null}},
 romano(t,m){const a=128-83*t,le=m.pasa?128-108*t:a,fr=[Math.cos(le*Math.PI/180),-Math.sin(le*Math.PI/180)];
  // piernas fijas a 45 grados; t=0 abajo, t=1 cuerpo en línea
  return{cad:[5,147],le,cur:m.pasa?-52*t:(m.redonda||0)*(1-t*.75),hl:m.pasa?0:m.redonda?le+34*(1-t):le,pie:[-110,32,13],rod:[1,-1,0],pt:null,manL:[90,24,-13],codo:[fr[0],fr[1],.7],guia:m.redonda?null:[[-85,82,0],[120,287,0]]}},
 camilla(t,m){const q=t*(m.corto||1),up=(m.cola||0)*q,cad=[0,71+up],k=[-83,66+up*.35];
  const T=ptl(k,-(88+116*q),80);
  return{cad,le:90+up*.35,hl:80,pie:[...T,14],R:[k[0],k[1],15],pt:null,man:[142,34,24],codo:[-.2,-1,.6],rodillo:T,guia:m.cola?[[-30,76,0],[125,76,0]]:m.corto?[[-83,66,15],[-70,155,15]]:null}},
 biceps(t,m){const q=t*(m.corto?m.corto:1)+(m.corto?.4:0),le=m.cuerpo?2-22*Math.sin(Math.PI*Math.min(1,t*.7)):2,S=[Math.sin(le*Math.PI/180)*113+(m.cuerpo?6*t:0),172.5+Math.cos(le*Math.PI/180)*113],br=m.codos?46*q:0,E=ptl(S,br,55),H=ptl(E,8+132*Math.min(1,q)+(m.codos?10*q:0),52);
  return{cad:[m.cuerpo?8*t:0,172.5],le,pie:[0,9,17],E:[...E,29],man:[...H,33],manc:'z',guia:m.cuerpo?[[0,170,0],[0,325,0]]:m.corto?[[14,176,35],[60,176,35]]:[[S[0],S[1]-62,36],[S[0]+.1,S[1]+8,36]]}},
crunch(t,m){const q=t*(m.corto||1),cu=m.cuello?14*q:m.sube?22*q:28*q,le=-90+cu*.45+(m.sube?52*q:0);
  return{cad:[0,18],le,cur:cu,hl:-90+cu*1.5+(m.sube?52*q:0)+(m.cuello?62*q:0),pie:[96,9,17],rod:[0,1,0],manL:m.cuello?[134+14*q,8+16*q,25]:[140,4,27],codo:[-.2,.25,1],guia:m.cuello?[[-172,30,0],[-60,30,0]]:m.sube?[[-128,40,0],[20,40,0]]:[[0,5,24],[-62,5,24]]}},
 inverso(t,m){const q=t,solo=m.solo,cad=solo?[0,18]:[-8*q,18+24*q],a0=m.bajo?28:m.envion?38:86,mu=(a0+((solo?122:134)-a0)*q)*Math.PI/180,k=[cad[0]+84*Math.cos(mu),cad[1]+84*Math.sin(mu)],b0=m.bajo?20:m.envion?25:0,ca=(b0+((solo?28:52)-b0)*q)*Math.PI/180,le=Math.atan2(-113-cad[0],18-cad[1])*180/Math.PI,ar=m.bajo?1-q:0;
  return{cad,le:le+6*ar,cur:-24*ar,hl:-90,pie:[k[0]+80*Math.cos(ca),k[1]+80*Math.sin(ca),12],R:[...k,13],pt:null,man:[-14,9,46],codo:[0,-.1,1],guia:solo||!m.bajo&&!m.envion?[[-60,18,24],[40,18,24]]:[[-100,6,30],[10,6,30]]}},
 obstaculo(t,m){const R=Math.PI/180,Sy=285.5,H=172.5,al=t=>(m.bajo?12:28)*Math.sqrt(Math.sin(Math.PI*Math.max(0,Math.min(1,t))))*R,fi=t=>(34-46*t)*R,w=m.gira?38*Math.sin(Math.PI*t):0;
  // acostado de costado: el largo del cuerpo va en x; las piernas pasan de adelante hacia atrás en arco
  const G=(a,W)=>([x,y,z])=>{const g=W*Math.max(0,Math.min(1,(y-150)/90))*R,X=x*Math.cos(g)-z*Math.sin(g)*(z>0?1:.25),Z=z*Math.cos(g)+x*Math.sin(g)*.2,d=H-y,b=17+19*(y-9)/(Sy-9)-Math.max(0,y-Sy)*.28;return d>0?[H-d*Math.cos(a)+Z*Math.sin(a)*.6,b+Z*Math.cos(a)+d*Math.sin(a),X]:[y,b+Z,X]};
  const pie=u=>[163*Math.sin(fi(u)),H-163*Math.cos(fi(u))],T=pie(t);
  return{cad:[0,H],le:0,hl:0,inten:.35+.65*Math.sin(Math.PI*t),pie:[...T,8],rod:[1,0,0],manA:[-12,Sy+38,24],codo:[.15,.2,1],EB:[52,Sy-6,-27],manB:[103,Sy-14,-28],giro:G(al(t),w),
   guia:Array.from({length:15},(_,i)=>G(al(i/14),0)([...pie(i/14),0]))}},
 lateral(t,m){const w=m.gira?34*t:0,dy=m.cae?-26:-30*(1-t),le0=m.lejos?46:0,Sy=172.5+113;
  // la figura parada se acuesta de costado: su altura pasa a ser el largo
  return{cad:[0,172.5],le:0,hl:0,pie:[0,9,8],manA:[12,182,31],codo:[-.3,0,1],EB:[0,Sy+le0,82-(m.lejos?20:0)],manB:[50,Sy+le0+4,-82+(m.lejos?20:0)],
   giro:([x,y,z])=>{const k=Math.max(0,Math.min(1,(y-9)/(Sy-9))),g=w*Math.max(0,Math.min(1,(y-60)/170))*Math.PI/180,X=x*Math.cos(g)-z*Math.sin(g)*(z>0?1:.25),Z=z*Math.cos(g)+x*Math.sin(g)*.4;return[y,Z+16+(m.lejos?52:72)*(y-9)/(Sy-9)+dy*Math.sin(Math.PI*k),X]},
   guia:m.lejos?[[Sy,95,20],[Sy,4,20]]:[[4,16,22],[Sy,m.gira?88:88,22]]}},
inclinado(t,m){const q=t*(m.corto||1),up=m.cola?24*q:0,asi=[0,66],cad=[0+up*.3,66+up],S=[-92.6,131];
  return{asi,cad,le:Math.atan2(S[0]-cad[0],S[1]-cad[1])*180/Math.PI,hl:-55,cur:0,pie:[86,9,24],rod:[.4,1,.3],man:[S[0]+(m.abre?0:16)*(1-q)+4,S[1]+(m.abre?30:34)+(m.abre?74:70)*q,(m.abre?74:56)+(22-(m.abre?74:56))*q],codo:m.abre?[-.5,-.2,1]:[.45,-1,.6],manc:'z',
   guia:m.cola?[[-30,66,24],[60,66,24]]:m.corto?[[S[0]-30,S[1]+104,0],[S[0]+45,S[1]+104,0]]:null}},
 vuelos(t,m){const an=(8+(m.alto?122:78)*t)*Math.PI/180,le=m.cuerpo?14-30*Math.sin(Math.PI*Math.min(1,t*.75)):5,S=[Math.sin(le*Math.PI/180)*113,172.5+Math.cos(le*Math.PI/180)*113],su=m.encoge?15*t:0;
  return{cad:[0,172.5],le,su,pie:[0,9,17],man:[S[0]+14,S[1]+su-103*Math.cos(an),27+103*Math.sin(an)],codo:[-1,.1,0],manc:'x',guia:m.cuerpo?[[0,170,0],[0,325,0]]:[[S[0],286,-145],[S[0],286,145]]}},
 aductores(t,m){const cad=[-4-24*t,195-103*t],le=5+(m.cur?34:21)*t,b=(le+(m.cur?18*t:0))*Math.PI/180,S=[cad[0]+Math.sin(b)*(m.cur?108:113),cad[1]+Math.cos(b)*(m.cur?108:113)];
  return{cad,le,cur:(m.cur||0)*t,pie:[0,39,54],abre:15,rod:m.mete?[1,0,-.35]:[.45,0,1],man:[S[0]+4,S[1]-103,7],codo:[-.6,0,.5],pesa:1,guia:m.mete?[[30,40,54],[30,135,54]]:m.cur?[[cad[0]-20,cad[1]+15,0],[cad[0]+50,cad[1]+135,0]]:null}},
 estocadas(t,m){const c=m.corto,xb=(c?-66:-118)*t,cad=[(c?-10:-48)*t,172.5-(c?74:79)*t],le=3+(m.pecho?44:7)*t,S=[cad[0]+Math.sin(le*Math.PI/180)*113,cad[1]+Math.cos(le*Math.PI/180)*113],yb=9+23*t+16*Math.sin(Math.PI*t);
  return{cad,le,una:1,A:{pie:[0,9,14],rod:m.mete?[1,.1,-.75*t]:[1,.1,0]},B:{pie:[xb,yb,14],punta:[xb+25-10*t,yb-4-22*t,16],rod:[1,-.4,0]},man:[S[0]+2,S[1]-105,37],codo:[-1,0,0],manc:'x',
   guia:c?[[29,4,14],[29,125,14]]:m.mete?[[25,6,16],[25,110,16]]:m.pecho?[[cad[0]-22,cad[1],0],[cad[0]-22,cad[1]+150,0]]:[[cad[0]-40,87,14],[62,87,14]]}},
 fondos(t,m){const hy=180,Sy=m.encoge?hy+88-34*t:hy+103-(m.hondo?84:52)*t,le=6+16*t,S=[10*t,Sy],cad=[S[0]-Math.sin(le*Math.PI/180)*113,S[1]-Math.cos(le*Math.PI/180)*113],k=ptl(cad,14,84),T=ptl(k,-78,80);
  return{cad,le,su:m.encoge?16:0,hl:le*.5,R:[...k,12],pie:[...T,11],pt:null,man:[0,hy,37],codo:m.abre?[-.35,.1,1]:[-1,.15,.12],guia:m.hondo?[[-60,hy+48,37],[50,hy+48,37]]:m.encoge?[[-45,hy+103,0],[60,hy+103,0]]:null}},
 gato(t,m){const k=m.cuello?.12:1,fi=(-22+58*t)*k,cad=[-52,94];
  return{cad,le:77+5*t-.4*fi,cur:fi/.75,hl:(m.cuello?35:55)+(m.cuello?105:72)*t,R:[-52,10,14],pie:[-130,11,14],punta:[-154,7,15],man:[58,7,24],codo:m.codos?[-1,0,.3]:[-1,0,.1],su:m.codos?-4:0,guia:[[-52,112,0],[60,122,0]]}},
 flexor(t,m){const x=-40+36*t,y=10+Math.sqrt(84*84-(x+40)**2),le=m.arquea?-4-10*t:m.pecho?6+36*t:2-3*t;
  return{cad:[x,y],le,cur:m.arquea?-40*t:0,hl:m.arquea?-6:le*.35,una:-1,A:{pie:[46,9,15],rod:[1,.6,0]},B:{R:[-40,10,14],pie:[-118,11,14],punta:[-142,7,15]},man:[x+12,y+13,31],codo:[-.5,0,1],guia:[[x-26,y,0],[x-26,y+140,0]]}},
 pared(t,m){const S=[-2,285],su=m.encoge?14:4*t,x=m.despega?26*t:-8;
  return{cad:[m.arquea?14*t:0,172.5],le:m.arquea?-1-6*t:0,cur:m.arquea?-26*t:0,hl:0,su,pie:[12,9,17],man:[x,S[1]+30+72*t,82-34*t],codo:[0,-.6,1],guia:m.encoge?[[0,286,-70],[0,286,70]]:m.arquea||m.despega?[[-20,150,60],[-20,385,60]]:null}},
 serrucho(t,m){const fi=m.cur?26:0,S=[112,158],f=m.hombro?[104,124]:[56,128];
  return{cad:[0,142],le:82-.4*fi,cur:fi/.75,hl:m.cur?95:62,una:1,solo:1,A:{pie:[-14,9,24],rod:[1,0,.1]},B:{R:[0,58,18],pie:[-78,57,18],punta:[-102,54,19]},manB:[113,56,-26],
   manA:[S[0]+(f[0]-S[0])*t,54+(f[1]-54)*t+(m.hombro?0:-10*Math.sin(Math.PI*t)),32+(m.hombro?22*t:0)],codo:m.hombro?[-.3,.6,1]:[-.45,1,.1],mancA:1,guia:m.hombro?[[60,128,34],[140,128,34]]:[[-8,172,0],[118,188,0]]}},
 cinta(t,m,st){const A0=m.largo?64:38,h=x=>31+.1*x,sw=t=>24*Math.sin(Math.PI*t),v=st===3,xa=A0-2*A0*t,xb=-xa,hy=m.largo?181:191-2*Math.abs(1-2*t),le=m.inclina?26:m.agarra?-7:5,S=[Math.sin(le*Math.PI/180)*113,hy+Math.cos(le*Math.PI/180)*113],br=k=>[S[0]+14+k*30,S[1]-76+Math.abs(k)*8,30];
  return{cad:[0,hy],le,hl:m.inclina?14:2,inten:.7,A:{pie:[xa,h(xa)+(v?sw(t):0),12],rod:[1,.1,0]},B:{pie:[xb,h(xb)+(v?0:sw(t)),12],rod:[1,.1,0]},codo:[-1,-.3,.1],...(m.agarra?{man:[58,208,36]}:{manA:br(2*t-1),manB:br(1-2*t).map((q,i)=>i===2?-q:q)}),
   guia:m.inclina?[[0,hy,0],[0,hy+150,0]]:m.largo?[[4,30,40],[4,130,40]]:null}},
 escalador(t,m){const S=[104,116],y=74+(m.cola?44:0)-(m.cae?30:0),cad=[S[0]-Math.sqrt(113*113-(S[1]-y)**2),y],le=Math.atan2(S[0]-cad[0],S[1]-y)*180/Math.PI,X=cad[0]-Math.sqrt(163*163-(y-24)**2),a0=Math.atan2(24-y,X-cad[0]),pi=t=>{const a=a0+(-.36-a0)*t,x=84*Math.cos(a),dy=Math.max(84*Math.sin(a),13-y),z=Math.sqrt(Math.max(0,84*84-x*x-dy*dy)),b=a0+(-2.9-a0)*t-.6*Math.sin(Math.PI*t),K=[cad[0]+x,y+dy,13+z],w=[K[0]+80*Math.cos(b),Math.max(24,K[1]+80*Math.sin(b))];return{R:K,pie:[...w,13+z*.5],punta:[w[0]+4,w[1]-20,14+z*.5]}};
  return{cad,le,cur:m.cae?-26:0,hl:74,inten:.8,A:pi(t),B:pi(1-t),man:[106,9,27],codo:[-1,0,.2],guia:[[-150,38,0],[112,122,0]]}},
 vacio(t,m){return{cad:[0,18],le:-90+(m.arquea?14*t:0),cur:m.arquea?-46*t:0,hl:-90,vacio:m.infla?-1.1*t:m.arquea?.3*t:-.3+1.35*t,inten:t,pie:[96,9,17],rod:[0,1,0],man:[-12,9,50],codo:[0,-.1,1],guia:[[-88,m.infla?46:32,0],[-10,m.infla?46:32,0]]}},
 flexiones(t,m){const q=t*(m.corto||1),Sy=112-68*q,A=[-166,24],g=Math.asin((Sy-24)/276),S=[A[0]+276*Math.cos(g),Sy],cad=[A[0]+163*Math.cos(g),24+163*Math.sin(g)-(m.cae?26:0)],le=Math.atan2(S[0]-cad[0],S[1]-cad[1])*180/Math.PI;
  return{cad,le,cur:m.cae?-24:0,hl:76,pie:[...A,13],punta:[-162,4,14],rod:[0,-1,0],man:[98,9,m.abre?54:38],codo:m.abre?[.1,.1,1]:[-1,.15,.55],guia:m.corto?[[70,44,40],[150,44,40]]:[[A[0],A[1]+14,0],[S[0],Sy+18,0]]}},
 soga(t,m,st){const k=.5-Math.sin(Math.asin(1-2*t)/3),a=(st===3?-1:1)*Math.PI*k,h=(m.alto?52:15)*Math.max(0,Math.cos(a))**.7,w=m.abre?92:50,H=[14,m.abre?205:184+h],r=H[1]-3;
  // la soga gira por atrás, arriba y adelante; pasa bajo los pies en el punto más alto del salto
  return{cad:[0,169+h],le:4,inten:.8,pie:[0,9+h,11],rod:[1,0,.1],man:[...H,w],codo:[-1,-.2,.5],
   cuerda:Array.from({length:25},(_,i)=>{const f=i*Math.PI/24,q=r*Math.sin(f)**.55;return[H[0]-q*Math.sin(a),H[1]-q*Math.cos(a),(w+6)*Math.cos(f)]}),
   guia:m.alto?[[-30,62,0],[45,62,0]]:m.abre?[[0,172,-95],[0,172,95]]:null}},
 pelota(t,m){return{cad:[0,18],le:-90+(m.arquea?14*t:0),cur:m.arquea?-46*t:0,hl:-90,inten:t,pie:[92,9,22],rod:[0,1,.34-.1*t],man:[-12,9,50],codo:[0,-.1,1],bola:18-2.5*t,guia:m.arquea?[[-88,34,0],[-10,34,0]]:null}},
 copen(t,m){const Sy=285.5,w=m.gira?34*t:0,dy=m.cae?-30:-30*(1-t),q=m.cae?.35:t;
  // de costado, la pierna de arriba apoyada en el banco y la de abajo colgando por debajo
  return{cad:[0,172.5],le:0,hl:0,inten:t,A:{pie:[0,9,8]},B:{pie:[-6,12,42-12*q],rod:[1,0,.1]},manA:[12,182,31],codo:[-.3,0,1],EB:[0,Sy,82],manB:[50,Sy+4,-82],
   giro:([x,y,z])=>{const k=Math.max(0,Math.min(1,(y-70)/(Sy-70))),g=w*Math.max(0,Math.min(1,(y-90)/150))*Math.PI/180,X=x*Math.cos(g)-z*Math.sin(g)*(z>0?1:.25),Z=z*Math.cos(g)+x*Math.sin(g)*.4;return[y,Z+56+32*(y-9)/(Sy-9)+dy*Math.sin(Math.PI*k),X]},
   guia:[[20,58,26],[Sy,88,26]]}},
 trote(t,m,st){const v=st===3,pq=m.pique,a0=pq?46:30,a1=pq?-66:-44,ab=m.largo?26:0,x0=a0+ab,h=pq?56:38,sw=u=>{const x=a1+(x0-a1)*u;return[x-14*Math.sin(Math.PI*u),9+h*Math.sin(Math.PI*u)**.8+(1-u)*6]},ap=u=>{const x=x0+(a1-x0)*u;return[x,9+10*Math.max(0,u-.6)]},f=v?[sw(1-t),ap(1-t)]:[ap(t),sw(t)],hy=(pq?160:166)-(m.largo?9:0)+5*Math.sin(Math.PI*t),
   le=m.atras?-12:m.dobla?34:pq?17:7,S=[Math.sin(le*Math.PI/180)*113,hy+Math.cos(le*Math.PI/180)*113],k=(1-2*t)*(pq?1.25:.9),br=k=>[S[0]+10+36*k,S[1]-68+32*Math.max(0,k)-4*Math.max(0,-k),28];
  return{cad:[0,hy],le,hl:le*.3,inten:.8,A:{pie:[...f[0],12],rod:[1,.15,0]},B:{pie:[...f[1],12],rod:[1,.15,0]},manA:br(-k),manB:br(k).map((q,i)=>i===2?-q:q),codo:[-1,-.35,.1],
   guia:m.largo?[[4,8,40],[4,120,40]]:m.atras||m.dobla?[[0,hy,0],[0,hy+150,0]]:null}},
 pique(t,m,st){return POSES.trote(t,{...m,pique:1},st)},
 laterales(t,m){const dz=-44+88*t,s=Math.abs(Math.sin(2*Math.PI*t)),u=m.parado,w=m.cruza?30-38*s:27+15*s,L=11*Math.max(0,Math.sin(4*Math.PI*t)),cad=[u?0:-20,u?171:145],le=u?2:25,S=[cad[0]+Math.sin(le*Math.PI/180)*113,cad[1]+Math.cos(le*Math.PI/180)*113];
  return{cad,le,hl:6,inten:.8,A:{pie:[m.cruza?14*s:0,9+L,w],rod:[1,0,.3]},B:{pie:[m.cruza?-14*s:0,9+11*Math.max(0,-Math.sin(4*Math.PI*t)),w],rod:[1,0,.3]},abre:6,man:[S[0]+38,S[1]-52,30],codo:[-.4,-1,.7],giro:([x,y,z])=>[x,y,z+dz],guia:u?[[0,300,-70],[0,300,70]]:null}},
 cambios(t,m){const d=m.dura?26:38,dz=-d+2*d*t,c=Math.sin(Math.PI*t),u=m.dura,cad=[u?-4:-22,(u?147:128)+(u?6:16)*c],le=u?3:27-6*c,S=[cad[0]+Math.sin(le*Math.PI/180)*113,cad[1]+Math.cos(le*Math.PI/180)*113],r=m.mete?[1,0,-.75]:[1,0,.45];
  return{cad,le,hl:6,inten:.8,A:{pie:[0,9,62-dz],rod:r},B:{pie:[0,9,62+dz],rod:r},abre:8,man:[S[0]+36,S[1]-56,30],codo:[-.4,-1,.7],giro:([x,y,z])=>[x,y,z+dz],guia:m.mete?[[34,10,62],[34,115,62]]:null}},
 jacks(t,m){const z=13+42*t,h=10*Math.sin(Math.PI*t),an=(8+(m.corto?82:160)*t)*Math.PI/180,y=9+Math.sqrt(163.5*163.5-(z-13)**2)+h-(m.mete?20*t:0);
  return{cad:[0,y],le:2,pie:[0,9+h,z],abre:5+9*t,rod:m.mete?[1,0,-1.4]:[.6,0,1],man:[8,y+113-103*Math.cos(an),27+103*Math.sin(an)],codo:[.3,.2,1],guia:m.corto?[[0,390,-60],[0,390,60]]:m.mete?[[20,10,z],[20,120,z]]:null}},
 circulos(t,m,st){const a=(st===3?-1:1)*Math.PI*t,r=m.grande?46:24,S=[Math.sin(.05)*113,285],su=m.encoge?15:0,pt=a=>[S[0]+6+r*Math.sin(a),S[1]+su+r*Math.cos(a),27+Math.sqrt(103*103-r*r)];
  return{cad:[0,172.5],le:3,su,inten:.8,pie:[0,9,20],man:pt(a),codo:[-1,-.3,0],guia:m.encoge?[[0,286,-70],[0,286,70]]:Array.from({length:21},(_,i)=>pt(i*Math.PI/10))}},
 sentpeso(t,m){const cad=[-44*t,172-82*t],le=4+(m.cur?44:34)*t,b=(le+(m.cur?16*t:0))*Math.PI/180,S=[cad[0]+Math.sin(b)*(m.cur?107:113),cad[1]+Math.cos(b)*(m.cur?107:113)];
  return{cad,le,cur:(m.cur||0)*t,pie:[0,9,24],abre:12,rod:m.mete?[1,0,-.5]:[1,0,.4],man:[S[0]+102,S[1]-4,20],codo:[0,-1,.2],guia:m.mete?[[28,10,24],[28,125,24]]:m.cur?[[cad[0]-20,cad[1]+15,0],[cad[0]+62,cad[1]+130,0]]:[[-80,90,24],[70,90,24]]}},
 rodillas(t,m){const le=m.atras?-17:3,cad=[0,172.5],al=k=>{const q=Math.max(0,k)*(m.baja?.5:1),K=ptl(cad,94*q,84);return{R:[...K,13],pie:[K[0]-10*q,K[1]-79.5,13]}},S=[Math.sin(le*Math.PI/180)*113,cad[1]+Math.cos(le*Math.PI/180)*113],br=(k,z)=>[S[0]+12+34*k,S[1]-74+34*Math.max(0,k),30*z];
  return{cad,le,inten:.8,A:al(1-2*t),B:al(2*t-1),manA:br(2*t-1,1),manB:br(1-2*t,-1),codo:[-1,-.4,.1],guia:m.atras?[[0,172,0],[0,325,0]]:[[-20,172,0],[105,172,0]]}},
 zancada(t,m){const c=m.corto,x=(c?66:118)*t,cad=[(c?56:70)*t,172.5-(c?74:79)*t],le=3+(m.pecho?44:6)*t,s=Math.sin(Math.PI*t);
  return{cad,le,A:{pie:[x,9+15*s,14],rod:[1,.1,0]},B:{pie:[0,9+23*t,14],punta:[25-10*t,5-t,16],rod:[1,-.4,0]},man:[cad[0]+12,cad[1]+14,32],codo:[-.6,0,1],
   guia:c?[[x+29,4,14],[x+29,125,14]]:m.pecho?[[cad[0]-22,cad[1],0],[cad[0]-22,cad[1]+150,0]]:[[cad[0]-20,88,14],[x+45,88,14]]}},
 plancha(t,m){const d=m.dy?m.dy*Math.min(1,.55+.45*t):Math.sin(t*3.14)*1.2,cad=[0,50+d],S=[112,67],le=Math.atan2(S[0]-cad[0],S[1]-cad[1])*180/Math.PI;
  return{cad,le,cur:0,hl:m.cuello?128:84,pie:[-160,28,14],punta:[-156,5,15],rod:[0,-1,0],E:[110,12,26],man:[160,11,18],guia:m.cuello?[[60,75,0],[175,88,0]]:[[-150,45,0],[112,82,0]]}}
};
// Figura quieta y chica para las listas.
function miniatura(E){const c=document.createElement('div'),p=['','',E.mini??.9];crearVisor(c,{...E,modos:[E.modos[0]],pasos:[p,p,p,p]})();c.querySelector('.pasos button').onclick();const s=c.querySelector('svg');s.setAttribute('aria-hidden','true');s.removeAttribute('role');s.setAttribute('class','mini');return s.outerHTML}
// Dibuja y anima la figura de un ejercicio dentro de "caja". Devuelve una función para apagarla.
function crearVisor(caja,E0){
const INK='#17130a',SK='#f7e3cf',STEPS=E0.pasos,M=E0.modos,UP0=E0.u0,FO0=E0.f0,q=s=>caja.querySelector(s),qa=s=>caja.querySelectorAll(s);
const VS=E0.vistas||[['3/4',45,0],['Lado',0,0],['Espalda',90,0]],[YA,YB]=E0.giro||[0,90];
let mode=0,vi=0,yaw=VS[0][1],goal=yaw,pit=VS[0][2],gp=pit,T=0,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches,slow=false,fix=playing?-1:2,last=0,vivo=true,dx=null;
caja.innerHTML=`<div class="escena"><svg class="fig" viewBox="-215 -165 430 475" role="img" aria-label="Figura haciendo el ejercicio"></svg><p class="cap"></p><div class="ctl"><button data-p>Pausar</button><button data-s aria-pressed="false">Lento</button>${VS.map((v,i)=>`<button data-v="${i}">${v[0]}</button>`).join('')}</div></div><section><h2>Comparar con los errores</h2><div class="lista modos">${M.map(m=>`<button><b>${m.n}</b>${m.d}</button>`).join('')}</div></section><section><h2>Paso a paso</h2><div class="lista pasos">${STEPS.map((x,i)=>`<button><b>${i+1}. ${x[0]}</b>${x[1]}</button>`).join('')}</div></section>`;
const fig=q('.fig'),cap=q('.cap');
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},ez=k=>k*k*(3-2*k);
const dir=(a,ks,t)=>nrm(t<.5?mix(a,ks[0],t*2):mix(ks[0],ks[1],t*2-1));
const add=(p,d,l)=>p.map((v,i)=>v+d[i]*l);
const FS=()=>M[mode].fases||E0.fases||[.9,1.5,1.1,2.6];
function phase(){ // quieto, ida, pausa, vuelta
 const f=FS();let x=T%(f[0]+f[1]+f[2]+f[3]);if(x<f[0])return[0,0];x-=f[0];if(x<f[1])return[ez(x/f[1]),1];x-=f[1];if(x<f[2])return[1,2];x-=f[2];return[1-ez(x/f[3]),3]}
function textos(st){const m=M[mode],key=mode+'/'+st;if(cap.dataset.k!==key){cap.dataset.k=key;cap.innerHTML=mode?`<b>${m.n}</b>${m.d}`:`<b>${st+1}. ${STEPS[st][0]}</b>${STEPS[st][1]}`;qa('.pasos button').forEach((b,i)=>b.setAttribute('aria-pressed',!mode&&i===st))}}
const cruz=()=>mode?'<g transform="translate(-180 -130)" stroke="#b8152f" stroke-width="10" stroke-linecap="round"><path d="M-14-14 14 14M14-14-14 14"/></g>':'';
const draw=()=>{let[t,st]=phase();if(fix>=0){st=fix;t=STEPS[fix][2]}({banco:dibBanco,sentadilla:dibSentadilla,remo:dibRemo,bulgara:dibBulgara,fig:dibFig}[E0.tipo]||dibParado)(t,st);textos(st)};
function dibParado(t){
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
}
// envolvente convexa de puntos en pantalla
function casco(p){p=[...p].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const h=q=>{const o=[];for(const c of q){while(o.length>1){const a=o[o.length-2],b=o[o.length-1];if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<=0)o.pop();else break}o.push(c)}o.pop();return o};return[...h(p),...h(p.reverse())]}
// Acostado boca arriba: x va de la cabeza (-) a los pies (+), y es altura, z es ancho.
function dibBanco(t){
 const m=M[mode],a=yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a),cp=Math.cos(pit),sp=Math.sin(pit),BR='#6b5a2a';
 const P=([x,y,z])=>{x-=70;y-=20;const d=z*c-x*s;return[x*c+z*s,-y*cp+d*sp,d*cp+y*sp]};
 const f=n=>n.toFixed(1),path=(ps,k)=>'M'+ps.map(p=>f(p[0])+' '+f(p[1])).join('L')+(k?'Z':''),it=[],put=(d,h)=>it.push([d,h]);
 const seg=(A,B,w,col,k=0,bor=1)=>{const p=P(A),q=P(B),d=path([p,q]);put((p[2]+q[2])/2+k,(bor?`<path d="${d}" stroke="${INK}" stroke-width="${w+4}"/>`:'')+`<path d="${d}" stroke="${col}" stroke-width="${w}"/>`)};
 const pol=(ps,col,o=1)=>`<path d="${path(casco(ps),1)}" fill="${col}" fill-opacity="${o}" stroke="${INK}" stroke-width="3"/>`;
 const caja=(x0,x1,y0,y1,z)=>[x0,x1].flatMap(x=>[y0,y1].flatMap(y=>[-z,z].map(w=>P([x,y,w]))));
 const G=-92,U=52,F=48,ang=(m.codos||52)*Math.PI/180,cola=(m.cola||0)*Math.min(1,t*1.6);
 // fondo: piso, soporte y banco
 let fondo=`<path d="${path([[-85,G,-95],[232,G,-95],[232,G,95],[-85,G,95]].map(P),1)}" fill="#dc9c14"/>`;
 const fl=(A,B,w)=>fondo+=`<path d="${path([P(A),P(B)])}" stroke="${BR}" stroke-width="${w}"/>`;
 for(const z of[-1,1]){fl([-58,G,78*z],[-58,92,78*z],8);fl([-58,86,78*z],[-46,86,78*z],7)}fl([-58,G,-78],[-58,G,78],8);
 fl([112,G,-34],[112,G,34],9);fl([112,G,0],[112,-12,0],10);fl([-40,G,0],[-40,-12,0],10);
 fondo+=pol(caja(-66,138,-15,-3,23),'#5b4b86');
 // tronco
 const an=[[-6,20,13,14],[14,31,17,14],[50,27,17,14],[88,22,14,18+cola*.55],[124,25,16,14+cola]];
 const aro=([x,w,d,y])=>Array.from({length:14},(_,i)=>P([x,y+d*Math.sin(i*Math.PI/7),w*Math.cos(i*Math.PI/7)]));
 let tr=pol(an.slice(3).flatMap(aro),'#2a4b9b')+pol(an.slice(0,4).flatMap(aro),'#fff');
 const op=(.35+.65*t)*(mode?.6:1),Y=(x,z)=>{const i=x<14?0:1,A=an[i],B=an[i+1],k=(x-A[0])/(B[0]-A[0]),w=A[1]+(B[1]-A[1])*k,d=A[2]+(B[2]-A[2])*k;return 14+d*Math.sqrt(Math.max(0,1-(z/w)**2))};
 if(pit>.05)for(const z of[-1,1])tr+=`<path d="${path([[6,3],[7,15],[13,26],[28,27],[42,20],[48,10],[47,3]].map(([x,w])=>P([x,Y(x,w),w*z])),1)}" fill="#d4213d" fill-opacity="${f(op)}" stroke="#d4213d" stroke-width="1.5"/>`;
 put(P([50,14,0])[2],tr);
 // barra y brazos (codo por geometría: la barra manda)
 const sh=[0,18+(m.suelto||0)*(1-t),27],hor=42.5,cb=[hor*Math.cos(ang),-30,hor*Math.sin(ang)],zg=27+cb[2],yb=36-(m.hunde||0);
 const alto=18+(m.suelto||0)+Math.sqrt(99*99-cb[2]**2-25),bar=[5+(cb[0]-5)*t,alto+(yb-alto)*t,0],E=[],S=[],H=[];
 for(const z of[1,-1]){const h=[bar[0],bar[1],zg],v=h.map((q,i)=>q-sh[i]),D=Math.min(U+F-.2,Math.hypot(...v)),n=nrm(v),k=(U*U-F*F+D*D)/(2*D),R=Math.sqrt(Math.max(0,U*U-k*k)),pj=cb.reduce((o,q,i)=>o+q*n[i],0),pe=nrm(cb.map((q,i)=>q-n[i]*pj));
  const e=sh.map((q,i)=>q+n[i]*k+pe[i]*R);for(const[o,p]of[[S,sh],[E,e],[H,h]])o.push([p[0],p[1],p[2]*z])}
 [0,1].forEach(i=>{const z=i?-1:1;seg(S[i],E[i],18,SK,3);seg(E[i],H[i],14,SK,4);
  const A=mix(S[i],E[i],.04),B=mix(S[i],E[i],.3),C=mix(S[i],E[i],.45),D=mix(S[i],E[i],.9),dp=(P(S[i])[2]+P(E[i])[2])/2+3.5;
  put(dp,`<path d="${path([P(A),P(B)])}" stroke="#d4213d" stroke-width="16" opacity="${f(op*.8)}"/><path d="${path([P(C),P(D)])}" stroke="#d4213d" stroke-width="7" opacity="${f(op*.6)}"/>`);
  const g=P(H[i]);put(g[2]+6,`<circle cx="${f(g[0])}" cy="${f(g[1])}" r="9" fill="${SK}" stroke="${INK}" stroke-width="2.5"/>`);
  // discos: el que tapa la vista se ve translúcido
  const di=w=>Array.from({length:20},(_,k)=>P([bar[0]+31*Math.cos(k*Math.PI/10),bar[1]+31*Math.sin(k*Math.PI/10),w*z]));
  const pc=P([bar[0],bar[1],104*z]);put(pc[2]+(z*c>0?60:-60),pol([...di(100),...di(109)],INK,z*c*cp>.6?.18:.92))
 });
 seg([bar[0],bar[1],-128],[bar[0],bar[1],128],5,'#fff',5);
 // piernas
 for(const z of[1,-1]){const h=[124,13+cola,13*z],k=[196,10+cola*.4,30*z],w=[190,-78,34*z];seg(k,w,17,SK);seg(h,k,26,'#2a4b9b',1);seg([186,-84,34*z],[212,-85,39*z],12,'#fff',1)}
 // cabeza
 seg([-2,14,0],[-18,15,0],17,SK,-1);
 {const h=P([-38,19,0]),r=P([-44,12,0]);let x=`<circle cx="${f(r[0])}" cy="${f(r[1])}" r="23" fill="#4a3a2c" stroke="${INK}" stroke-width="3"/>`;const n=P([-37,43,0]);
  x+=`<circle cx="${f(h[0])}" cy="${f(h[1])}" r="21" fill="${SK}"/><circle cx="${f(n[0])}" cy="${f(n[1])}" r="4.5" fill="${SK}" stroke="${INK}" stroke-width="2"/>`;
  for(const z of[1,-1]){const o=P([-44,38,8*z]),e=P([-38,15,22*z]);if(sp>.25)x+=`<circle cx="${f(o[0])}" cy="${f(o[1])}" r="2.4" fill="${INK}"/>`;if(e[2]>h[2]-6)x+=`<ellipse cx="${f(e[0])}" cy="${f(e[1])}" rx="6" ry="5" fill="${SK}" stroke="${INK}" stroke-width="2"/>`}
  put(h[2]+1,x)}
 it.sort((x,y)=>x[0]-y[0]);
 // guía del ángulo del codo, al bajar
 let g='';if(t>.45&&(!mode||m.codos)){const i=c-s>0||s<0?0:1,z=i?-1:1,col=m.codos?'#b8152f':INK,o=S[i],R=74,pt=k=>P([o[0]+R*Math.cos(k),34,o[2]*1+z*R*Math.sin(k)]);
  const arc=Array.from({length:9},(_,k)=>pt(ang*k/8)),l=P([o[0]+(R+20)*Math.cos(ang*.5),34,o[2]+z*(R+20)*Math.sin(ang*.5)]);
  g=`<g opacity="${f(Math.min(1,(t-.45)*3))}"><path d="${path([P([o[0],34,o[2]]),...arc,P([o[0],34,o[2]])])}" stroke="${col}" stroke-width="2.5" stroke-dasharray="5 6"/>${sp>.4?`<text x="${f(l[0])}" y="${f(l[1]+6)}" text-anchor="middle" fill="${col}" stroke="#f4b92f" stroke-width="5" paint-order="stroke" font-size="18" font-weight="600" font-family="Barlow,sans-serif">${m.codos?'90°':'45 a 60°'}</text>`:''}</g>`}
 fig.innerHTML=`<g transform="translate(0 78) scale(1.22)" fill="none" stroke-linecap="round" stroke-linejoin="round">${fondo}${it.map(x=>x[1]).join('')}${g}</g>`+cruz();
}
// De pie, mirando hacia +x: el tobillo queda fijo y de ahí salen rodilla, cadera y tronco.
function dibSentadilla(t){
 const m=M[mode],a=yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a),cp=Math.cos(pit),sp=Math.sin(pit),R=Math.PI/180,AZ='#2a4b9b',RO='#d4213d';
 const P=([x,y,z])=>{y-=168;const d=z*c-x*s;return[x*c+z*s,-y*cp+d*sp,d*cp+y*sp]};
 const f=n=>n.toFixed(1),path=(ps,k)=>'M'+ps.map(p=>f(p[0])+' '+f(p[1])).join('L')+(k?'Z':''),it=[],put=(d,h)=>it.push([d,h]);
 const seg=(A,B,w,col,k=0,bor=1,o=1)=>{const p=P(A),q=P(B),d=path([p,q]);put((p[2]+q[2])/2+k,(bor?`<path d="${d}" stroke="${INK}" stroke-width="${w+4}"/>`:'')+`<path d="${d}" stroke="${col}" stroke-width="${w}" opacity="${f(o)}"/>`)};
 const pol=(ps,col)=>`<path d="${path(casco(ps),1)}" fill="${col}" stroke="${INK}" stroke-width="3"/>`;
 const q=t*(m.prof||1),op=(.3+.7*q)*(mode?.65:1),tal=(m.talon||0)*q,al=(22+((m.rodilla??22)-22)*Math.min(1,q*1.3))*R,pu=22*R;
 const sh=(3+((m.talon?46:33)-3)*q)*R,el=(87-96*q)*R,le=(3+((m.pecho||27)-3)*q)*R;
 const K=[],C=[],T=[];
 for(const z of[1,-1]){const an=[0,9+tal,20],k=[80*Math.sin(sh)*Math.cos(al),an[1]+80*Math.cos(sh),20+80*Math.sin(sh)*Math.sin(al)],dz=13-k[2],r=Math.sqrt(84*84-dz*dz),h=[k[0]-r*Math.cos(el),k[1]+r*Math.sin(el),13],e=p=>[p[0],p[1],p[2]*z];
  T.push(e(an));K.push(e(k));C.push(e(h));
  seg(e([-7*Math.cos(pu),6+tal*1.25,20-7*Math.sin(pu)]),e([25*Math.cos(pu),5,20+25*Math.sin(pu)]),12,'#fff',-1);
  seg(e(an),e(k),17,SK);// muslo en una sola pieza: piel, short y cuádriceps sobre la cara de adelante
  const n=nrm([h[1]-k[1],k[0]-h[0],0]),li=(A,B,w,col,o=1)=>`<path d="${path([P(e(A)),P(e(B))])}" stroke="${col}" stroke-width="${w}" opacity="${f(o)}"/>`,su=(k2)=>mix(k,h,k2).map((v,j)=>v+n[j]*4);
  put((P(e(k))[2]+P(e(h))[2])/2+.5,li(k,h,29,INK)+li(k,h,25,SK)+li(mix(k,h,.5),h,25,AZ)+li(su(.12),su(.72),12,RO,op));
 }
 const cad=[C[0][0],C[0][1],0],L=(u,v,z)=>[cad[0]+u*Math.sin(le)+v*Math.cos(le),cad[1]+u*Math.cos(le)-v*Math.sin(le),z]; // u: a lo largo del tronco, v: hacia adelante
 const aro=([u,w,d])=>Array.from({length:14},(_,i)=>P(L(u,d*Math.sin(i*Math.PI/7),w*Math.cos(i*Math.PI/7)))),an=[[-4,24,16],[34,22,14],[70,27,17],[104,31,17],[120,20,13]];
 put(P(L(60,0,0))[2],pol(an.slice(0,2).flatMap(aro),AZ)+pol(an.slice(1).flatMap(aro),'#fff'));
 for(const z of[1,-1]){const g=P([cad[0]-9,cad[1]+2,19*z]);if(z*c>.3)put(g[2]+9,`<circle cx="${f(g[0])}" cy="${f(g[1])}" r="11" fill="${RO}" opacity="${f(op*.8)}"/>`)}
 // mancuerna pegada al pecho y brazos
 const dis=(u0,u1)=>[u0,u1].flatMap(u=>Array.from({length:14},(_,i)=>P(L(u,36+15*Math.cos(i*Math.PI/7),15*Math.sin(i*Math.PI/7))))),dm=P(L(90,36,0));
 {const p=P(L(110,36,0)),r=P(L(74,36,0));put(dm[2]+9,pol(dis(66,77),INK)+`<path d="${path([p,r])}" stroke="#fff" stroke-width="8"/>`+pol(dis(105,116),INK)+`<path d="${path(casco(dis(110,111)),1)}" stroke="#fff" stroke-width="1.5" opacity=".5"/>`)}
 for(const z of[1,-1]){const S=L(114,0,26*z),E=L(66,15,21*z),H=L(99,33,11*z);seg(S,E,18,SK,3);seg(E,H,14,SK,12);seg(S,mix(S,E,.3),19,'#fff',3.2);const g=P(H);put(g[2]+14,`<circle cx="${f(g[0])}" cy="${f(g[1])}" r="8.5" fill="${SK}" stroke="${INK}" stroke-width="2.5"/>`)}
 // cabeza: la mirada sigue al frente
 const cu=L(120,0,0),ca=[cu[0]+5+10*Math.sin(le),cu[1]+39,0];seg(cu,[ca[0]-3,ca[1]-22,0],17,SK,-1);
 {const h=P(ca),r=P([ca[0]-8,ca[1]+7,0]),n=P([ca[0]+25,ca[1]-2,0]),ho=`<circle cx="${f(r[0])}" cy="${f(r[1])}" r="23" fill="#4a3a2c" stroke="${INK}" stroke-width="3"/>`,fr=s<-.3;
  let x=(fr?'':`<circle cx="${f(n[0])}" cy="${f(n[1])}" r="5" fill="${SK}" stroke="${INK}" stroke-width="2.5"/>`)+ho+`<circle cx="${f(h[0]+(fr?0:2*c))}" cy="${f(h[1]+3)}" r="21" fill="${SK}"/>`;
  if(fr){x+=`<circle cx="${f(n[0])}" cy="${f(n[1])}" r="4.5" fill="${SK}" stroke="${INK}" stroke-width="2"/>`;for(const z of[1,-1]){const o=P([ca[0]+20,ca[1]+5,8*z]);x+=`<circle cx="${f(o[0])}" cy="${f(o[1])}" r="2.4" fill="${INK}"/>`}}
  for(const z of[1,-1]){const e=P([ca[0]-1,ca[1]-2,22*z]);if(e[2]>h[2]-9)x+=`<ellipse cx="${f(e[0])}" cy="${f(e[1])}" rx="4.5" ry="6.5" fill="${SK}" stroke="${INK}" stroke-width="2"/>`}put(h[2]+1,x)}
 it.sort((x,y)=>x[0]-y[0]);
 // guías: altura de rodilla (profundidad) o línea del pie (alineación)
 let g='';const o=f(Math.max(0,Math.min(1,(t-.45)*3)));
 if(t>.45){if(s<-.75||m.rodilla!=null)for(const i of[0,1]){const z=i?-1:1,b=z*(20+25*Math.sin(pu)),X=25*Math.cos(pu);g+=`<path d="${path([P([X,6,b]),P([X,105,b*1.02])])}" stroke="${m.rodilla!=null?'#b8152f':INK}" stroke-width="2.5" stroke-dasharray="6 6" opacity="${o}"/>`}
  else{const y=K[0][1];g=`<path d="${path([P([cad[0]-42,y,0]),P([K[0][0]+34,y,0])])}" stroke="${m.prof?'#b8152f':INK}" stroke-width="2.5" stroke-dasharray="6 6" opacity="${o}"/>`}}
 const piso=path([[-95,0,-85],[95,0,-85],[95,0,85],[-95,0,85]].map(P),1);
 fig.innerHTML=`<g transform="translate(0 78) scale(1.18)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${piso}" fill="#dc9c14" stroke="#dc9c14" stroke-width="8"/>${it.map(x=>x[1]).join('')}${g}</g>`+cruz();
}
// Sentado, mirando hacia +x (la polea): cadera y pies fijos, se mueven tronco, hombros y brazos.
function dibRemo(t){
 const m=M[mode],a=yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a),cp=Math.cos(pit),sp=Math.sin(pit),R=Math.PI/180,AZ='#2a4b9b',RO='#d4213d',MAL='#b8152f',BR='#6b5a2a';
 const P=([x,y,z])=>{x-=112;y-=122;const d=z*c-x*s;return[x*c+z*s+45*s,-y*cp+d*sp,d*cp+y*sp]};
 const f=n=>n.toFixed(1),path=(ps,k)=>'M'+ps.map(p=>f(p[0])+' '+f(p[1])).join('L')+(k?'Z':''),it=[],put=(d,h)=>it.push([d,h]);
 const tra=(A,B,w,col)=>`<path d="${path([P(A),P(B)])}" stroke="${col}" stroke-width="${w}"/>`,bor=(A,B,w,col)=>tra(A,B,w+4,INK)+tra(A,B,w,col);
 const med=(A,B)=>(P(A)[2]+P(B)[2])/2,seg=(A,B,w,col,k=0)=>put(med(A,B)+k,bor(A,B,w,col));
 const pol=(ps,col)=>`<path d="${path(casco(ps),1)}" fill="${col}" stroke="${INK}" stroke-width="3"/>`;
 const caja=(x0,x1,y0,y1,z0,z1)=>[x0,x1].flatMap(x=>[y0,y1].flatMap(y=>[z0,z1].map(z=>P([x,y,z]))));
 const q=t*(m.corto||1),op=(.3+.7*q)*(mode?.65:1),pul=[212,92,0],CA=[0,60,0];
 // dos huesos: codo o rodilla a partir de los extremos y de hacia dónde apunta
 const codo=(A,B,u,v,hac)=>{const w=B.map((x,i)=>x-A[i]),D=Math.min(u+v-.2,Math.hypot(...w)),n=nrm(w),k=(u*u-v*v+D*D)/(2*D),r=Math.sqrt(Math.max(0,u*u-k*k)),j=hac.reduce((o,x,i)=>o+x*n[i],0),pe=nrm(hac.map((x,i)=>x-n[i]*j));return A.map((x,i)=>x+n[i]*k+pe[i]*r)};
 // columna: inclinación de la cadera más curvatura repartida hacia arriba
 const [l0,l1]=m.tronco||[9,-3],cu=m.curva||0,le=u=>(l0+(l1-l0)*q-cu*.45+cu*1.5*Math.max(0,Math.min(1,u/120)))*R;
 const eje=u=>{let x=0,y=0;const n=12,h=u/n;for(let i=0;i<n;i++){const b=le((i+.5)*h);x+=h*Math.sin(b);y+=h*Math.cos(b)}return[CA[0]+x,CA[1]+y]};
 const L=(u,v,z)=>{const o=eje(u),b=le(u);return[o[0]+v*Math.cos(b),o[1]-v*Math.sin(b),z]};
 // piso y máquina
 let fondo=`<path d="${path([[-62,0,-62],[285,0,-62],[285,0,62],[-62,0,62]].map(P),1)}" fill="#dc9c14" stroke="#dc9c14" stroke-width="8"/>`;
 fondo+=tra([-20,4,0],[262,4,0],10,BR)+tra([-20,3,-36],[-20,3,36],9,BR)+tra([0,4,0],[0,34,0],10,BR);
 for(const z of[-30,30])fondo+=tra([252,3,z],[252,226,z],8,BR);fondo+=tra([252,226,-30],[252,226,30],9,BR)+tra([238,92,0],pul,9,BR);
 // brazos
 const S=[],E=[],H=[],su=(m.encoge||0)*q;
 {const sh=L(114+su,8-18*q,26-2*q),b=L(50,24,7),y0=122,al=107.6,h0=[L(114,8,0)[0]+Math.sqrt(al*al-(L(114,8,0)[1]-y0)**2-19*19),y0,7],hq=h0.map((v,i)=>v+(b[i]-v)*q);
  const d=Math.hypot(...hq.map((v,i)=>v-sh[i])),h=d>107.7?sh.map((v,i)=>v+(hq[i]-v)*107.7/d):hq,e=codo(sh,h,56,52,[-1,-.35,.12+(m.encoge?.55*q:0)]);
  for(const z of[1,-1])for(const[o,p]of[[S,sh],[E,e],[H,h]])o.push([p[0],p[1],p[2]*z])}
 const man=mix(H[0],H[1],.5),haz=nrm(pul.map((v,i)=>v-man[i])),mos=add(man,haz,24),rec=Math.hypot(...pul.map((v,i)=>v-mos[i]));
 const yp=26+Math.max(0,rec-72)*.62;
 for(let i=0;i<4;i++)fondo+=pol(caja(243,261,8+i*11,17+i*11,-23,23),INK);
 for(let i=0;i<4;i++)fondo+=pol(caja(243,261,yp+28+i*11,yp+37+i*11,-23,23),INK)+tra([242,yp+37+i*11,-21],[242,yp+37+i*11,21],1.5,'#f4b92f');
 fondo+=tra([252,yp+74,0],[252,224,0],2.5,INK);
 for(const z of[-1,1])fondo+=tra([176,4,24*z],[176,28,24*z],8,BR)+pol(caja(171,177,26,76,12*z,38*z),'#5b4b86');
 fondo+=pol(caja(-28,40,33,43,-25,25),'#5b4b86');
 {const p=P(pul);fondo+=`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="11" fill="#fff" stroke="${INK}" stroke-width="3"/>`}
 put(med(mos,pul),tra(mos,pul,2.5,INK));
 H.forEach(h=>{const k=[0,1,0];put(med(h,mos)+1,tra(h,mos,5,INK)+tra(add(h,k,-11),add(h,k,11),8,INK))});
 // piernas: rodillas apenas flexionadas
 for(const z of[1,-1]){const h=[4,60,13*z],w=[156,46,24*z],k=codo(h,w,84,80,[0,1,.25*z]),y=mix(h,k,.5);
  seg([160,38,24*z],[164,68,26*z],12,'#fff',-1);seg(k,w,17,SK);put(med(h,k)+.5,tra(h,k,29,INK)+tra(h,k,25,SK)+tra(h,y,25,AZ))}
 // tronco
 const an=[[-6,24,16],[26,22,14],[58,26,16],[92,30,17],[112,27,14],[121,17,11]],w=u=>{let i=0;while(i<an.length-2&&u>an[i+1][0])i++;const A=an[i],B=an[i+1],k=(u-A[0])/(B[0]-A[0]);return[A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k]};
 const pt=(u,g)=>{const[W,D]=w(u);return L(u,-D*Math.cos(g),W*Math.sin(g))},aro=u=>Array.from({length:14},(_,i)=>P(pt(u,i*Math.PI/7)));
 let tr=pol([-6,10,26].flatMap(aro),AZ);
 const cor=[26,42,58,75,92,104,112,121];
 tr+=`<g>${cor.slice(1).map((u,i)=>{const d=path(casco([...aro(cor[i]),...aro(u)]),1);return`<path d="${d}" stroke="${INK}" stroke-width="6"/>`}).join('')}${cor.slice(1).map((u,i)=>`<path d="${path(casco([...aro(cor[i]),...aro(u)]),1)}" fill="#fff" stroke="#fff" stroke-width=".8"/>`).join('')}</g>`;
 // músculos pintados sobre la superficie: se ve solo la parte que mira a la cámara
 const piel=(B,o)=>{let d='';for(const z of[1,-1])for(let i=0;i<B.length-1;i++)for(let j=0;j<5;j++){const g=(n,k)=>z*(B[n][1]+(B[n][2]-B[n][1])*k/5)*R,C=[pt(B[i][0],g(i,j)),pt(B[i][0],g(i,j+1)),pt(B[i+1][0],g(i+1,j+1)),pt(B[i+1][0],g(i+1,j))].map(P);
   const ar=(C[2][0]-C[0][0])*(C[3][1]-C[1][1])-(C[2][1]-C[0][1])*(C[3][0]-C[1][0]);if(ar*z<0)d+=path(C,1)}
  return d?`<path d="${d}" fill="${RO}" stroke="${RO}" stroke-width="1" opacity="${f(o)}"/>`:''};
 tr+=piel([[22,0,10],[40,0,42],[58,3,72],[76,12,88],[92,34,92]],op)+piel([[70,0,4],[84,0,20],[98,0,42],[112,0,48]],op*.75);
 if(s>.3)tr+=`<path d="${path([24,42,60,78,96,112].map(u=>P(pt(u,0))))}" stroke="#fff" stroke-width="2"/>`;
 put(P(L(60,0,0))[2],tr);
 // brazos, con deltoides posterior y bíceps
 [0,1].forEach(i=>{const z=i?-1:1;seg(S[i],E[i],18,SK,s>.5?6:3);seg(E[i],H[i],14,SK,4);
  put(med(S[i],E[i])+(s>.5?6.5:3.5),bor(S[i],mix(S[i],E[i],.26),18,'#fff')+`<path d="${path([P(add(S[i],[-4,0,0],1)),P(add(mix(S[i],E[i],.22),[-4,0,0],1))])}" stroke="${RO}" stroke-width="11" opacity="${f(op*.7)}"/><path d="${path([P(add(mix(S[i],E[i],.45),[3,0,0],1)),P(add(mix(S[i],E[i],.85),[3,0,0],1))])}" stroke="${RO}" stroke-width="7" opacity="${f(op*.5)}"/>`);
  const g=P(H[i]);put(g[2]+6,`<circle cx="${f(g[0])}" cy="${f(g[1])}" r="9" fill="${SK}" stroke="${INK}" stroke-width="2.5"/>`)});
 // cabeza
 const cq=L(119,0,0),ca=[cq[0]+5+(cu?9:0),cq[1]+(cu?33:39),0];seg(cq,[ca[0]-3,ca[1]-20,0],17,SK,-1);
 {const h=P(ca),r=P([ca[0]-8,ca[1]+7,0]),n=P([ca[0]+25,ca[1]-2,0]);
  let x=`<circle cx="${f(n[0])}" cy="${f(n[1])}" r="5" fill="${SK}" stroke="${INK}" stroke-width="2.5"/>`;
  const pe=`<circle cx="${f(r[0])}" cy="${f(r[1])}" r="${s>.5?22:23}" fill="#4a3a2c" stroke="${INK}" stroke-width="3"/>`,ca2=`<circle cx="${f(h[0]+2*c)}" cy="${f(h[1]+3)}" r="21" fill="${SK}"${s>.5?` stroke="${INK}" stroke-width="3"`:''}/>`;
  x+=s>.5?ca2+pe:pe+ca2;
  for(const z of[1,-1]){const e=P([ca[0]-1,ca[1]-2,22*z]);if(e[2]>h[2]-9)x+=`<ellipse cx="${f(e[0])}" cy="${f(e[1])}" rx="4.5" ry="6.5" fill="${SK}" stroke="${INK}" stroke-width="2"/>`}put(h[2]+1,x)}
 it.sort((x,y)=>x[0]-y[0]);
 // guías: vertical de la cadera (tronco), recta de la espalda o altura de los hombros
 const gu=(A,B,col,o=1)=>`<path d="${path([P(A),P(B)])}" stroke="${col}" stroke-width="2.5" stroke-dasharray="6 6" opacity="${f(o)}"/>`,o=Math.max(0,Math.min(1,(t-.3)*3));
 let g='';
 if(m.curva)g=gu([-28,50,0],[-28,205,0],MAL);
 else if(m.encoge)g=gu([-10,174,-58],[-10,174,58],MAL,o)+gu([-55,174,0],[45,174,0],MAL,o);
 else if(m.corto)g=gu([27,75,0],[27,150,0],MAL,o);
 else if(m.tronco||s<.9)g=gu([-32,50,0],[-32,205,0],m.tronco?MAL:INK,m.tronco?1:o);
 fig.innerHTML=`<g transform="translate(5 82) scale(1.1)" fill="none" stroke-linecap="round" stroke-linejoin="round">${fondo}${it.map(x=>x[1]).join('')}${g}</g>`+cruz();
}
// Sentadilla búlgara, mirando hacia +x: pie de adelante (z+) y empeine de atrás fijos; la cadera sube y baja.
function dibBulgara(t){
 const m=M[mode],a=yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a),cp=Math.cos(pit),sp=Math.sin(pit),R=Math.PI/180,AZ='#2a4b9b',RO='#d4213d',MAL='#b8152f',BR='#6b5a2a';
 const P=([x,y,z])=>{x+=68;y-=135;const d=z*c-x*s;return[x*c+z*s,-y*cp+d*sp,d*cp+y*sp]};
 const f=n=>n.toFixed(1),path=(ps,k)=>'M'+ps.map(p=>f(p[0])+' '+f(p[1])).join('L')+(k?'Z':''),it=[],put=(d,h)=>it.push([d,h]);
 const tra=(A,B,w,col,o=1)=>`<path d="${path([P(A),P(B)])}" stroke="${col}" stroke-width="${w}" opacity="${f(o)}"/>`,med=(A,B)=>(P(A)[2]+P(B)[2])/2;
 const seg=(A,B,w,col,k=0)=>put(med(A,B)+k,tra(A,B,w+4,INK)+tra(A,B,w,col)),pol=(ps,col)=>`<path d="${path(casco(ps),1)}" fill="${col}" stroke="${INK}" stroke-width="3"/>`;
 const codo=(A,B,u,v,hac)=>{const w=B.map((x,i)=>x-A[i]),D=Math.min(u+v-.2,Math.hypot(...w)),n=nrm(w),k=(u*u-v*v+D*D)/(2*D),r=Math.sqrt(Math.max(0,u*u-k*k)),j=hac.reduce((o,x,i)=>o+x*n[i],0),pe=nrm(hac.map((x,i)=>x-n[i]*j));return A.map((x,i)=>x+n[i]*k+pe[i]*r)};
 const op=(.3+.7*t)*(m.atras?.35:mode?.65:1),px=m.cerca?-45:0,h0=m.cerca?[-62,157]:[-38,156],h1=m.cerca?[-75,92]:m.atras?[-70,92]:[-56,90];
 const cad=mix(h0,h1,t),le=(4+((m.pecho??(m.atras?-6:12))-4)*t)*R,L=(u,v,z)=>[cad[0]+u*Math.sin(le)+v*Math.cos(le),cad[1]+u*Math.cos(le)-v*Math.sin(le),z];
 // piso y banco (cruzado, detrás)
 let banco='';const pata=(A,B)=>banco+=tra(A,B,8,BR);
 for(const z of[-46,46]){pata([-190,3,z],[-160,3,z]);pata([-175,3,z],[-175,36,z])}
 banco+=pol([-196,-153].flatMap(x=>[36,47].flatMap(y=>[-60,60].map(z=>P([x,y,z])))),'#5b4b86');put(s<-.3?-999:P([-175,40,-40])[2]-40,banco);
 // piernas
 const pierna=(h,w,k,at)=>{const n=nrm([h[1]-k[1],k[0]-h[0],0]).map(v=>at&&!m.atras?0:v),li=(p,q,d,W,o)=>tra(add(mix(k,h,p),n,d),add(mix(k,h,q),n,d),W,RO,o);
  seg(k,w,17,SK);put(med(k,h)+.5,tra(k,h,29,INK)+tra(k,h,25,SK)+tra(mix(k,h,.5),h,25,AZ)+(at?(m.atras?li(.12,.72,4,12,.3+.7*t):''):li(.12,.72,4,12,op)+li(.15,.6,-9,5,op*.5)))};
 const ta=[px,9,13],hA=[cad[0],cad[1],13],kA=codo(hA,ta,84,80,[1,.3,0]),em=[-156,56,-13],hB=[cad[0],cad[1],-13],kB=codo(hB,em,84,80,[.35,-1,0]);
 seg([px-7,6,13],[px+25,5,16],12,'#fff',-1);pierna(hA,ta,kA);
 seg(em,[-181,53,-13],12,'#fff',1);pierna(hB,em,kB,1);
 // tronco y glúteo
 const aro=([u,w,d])=>Array.from({length:14},(_,i)=>P(L(u,d*Math.sin(i*Math.PI/7),w*Math.cos(i*Math.PI/7)))),an=[[-4,24,16],[34,22,14],[70,27,17],[104,31,17],[120,20,13]];
 put(P(L(60,0,0))[2],pol(an.slice(0,2).flatMap(aro),AZ)+pol(an.slice(1).flatMap(aro),'#fff'));
 {const g=P([cad[0]-9,cad[1]+2,19]);if(c>.3&&s>-.8)put(Math.max(g[2],med(kA,hA))+9,`<circle cx="${f(g[0])}" cy="${f(g[1])}" r="11" fill="${RO}" opacity="${f(op*.85)}"/>`)}
 // brazos colgando y mancuernas a los lados
 for(const z of[1,-1]){const S=L(113,0,27*z),H=[S[0]+3,S[1]-105,36*z],E=codo(S,H,55,52,[-1,0,0]);seg(S,E,18,SK,3);seg(E,H,14,SK,5);seg(S,mix(S,E,.3),19,'#fff',4.6);
  const y=H[1]-4,dis=(x0,x1)=>[x0,x1].flatMap(x=>Array.from({length:14},(_,i)=>P([H[0]+x,y+11*Math.sin(i*Math.PI/7),H[2]+11*Math.cos(i*Math.PI/7)]))),pz=[pol(dis(-24,-13),INK),pol(dis(13,24),INK)],g=P([H[0],y,H[2]]);
  if(s>0)pz.reverse();const mano=`<circle cx="${f(g[0])}" cy="${f(g[1])}" r="9" fill="${SK}" stroke="${INK}" stroke-width="2.5"/>`,brd=`<path d="${path(casco(s>0?dis(-24,-23.5):dis(23.5,24)),1)}" stroke="#fff" stroke-width="1.5" opacity=".6"/>`;
  put(g[2]+14,pz[0]+tra([H[0]-14,y,H[2]],[H[0]+14,y,H[2]],7,INK)+mano+pz[1]+brd)}
 // cabeza: la mirada sigue al frente
 const cu=L(120,0,0),ca=[cu[0]+5+10*Math.sin(le),cu[1]+39,0];seg(cu,[ca[0]-3,ca[1]-22,0],17,SK,-1);
 {const h=P(ca),r=P([ca[0]-8,ca[1]+7,0]),n=P([ca[0]+25,ca[1]-2,0]),fr=s<-.3;
  let x=(fr?'':`<circle cx="${f(n[0])}" cy="${f(n[1])}" r="5" fill="${SK}" stroke="${INK}" stroke-width="2.5"/>`)+`<circle cx="${f(r[0])}" cy="${f(r[1])}" r="23" fill="#4a3a2c" stroke="${INK}" stroke-width="3"/><circle cx="${f(h[0]+(fr?0:2*c))}" cy="${f(h[1]+3)}" r="21" fill="${SK}"/>`;
  if(fr){x+=`<circle cx="${f(n[0])}" cy="${f(n[1])}" r="4.5" fill="${SK}" stroke="${INK}" stroke-width="2"/>`;for(const z of[1,-1]){const o=P([ca[0]+20,ca[1]+5,8*z]);x+=`<circle cx="${f(o[0])}" cy="${f(o[1])}" r="2.4" fill="${INK}"/>`}}
  for(const z of[1,-1]){const e=P([ca[0]-1,ca[1]-2,22*z]);if(e[2]>h[2]-9)x+=`<ellipse cx="${f(e[0])}" cy="${f(e[1])}" rx="4.5" ry="6.5" fill="${SK}" stroke="${INK}" stroke-width="2"/>`}put(h[2]+1,x)}
 it.sort((x,y)=>x[0]-y[0]);
 // guías: muslo paralelo, punta del pie, vertical del tronco o empuje de atrás
 const o=Math.max(0,Math.min(1,(t-.45)*3)),gu=(A,B,col)=>`<path d="${path([P(A),P(B)])}" stroke="${col}" stroke-width="2.5" stroke-dasharray="6 6" opacity="${f(o)}"/>`;let g='';
 if(m.cerca)g=gu([px+29,4,13],[px+29,125,13],MAL);
 else if(m.pecho)g=gu([cad[0]-22,cad[1],0],[cad[0]-22,cad[1]+150,0],MAL);
 else if(m.atras){const A=P([-172,112,-13]),B=P([-172,74,-13]);g=`<path d="${path([A,B])}M${f(B[0]-9)} ${f(B[1]-10)}L${f(B[0])} ${f(B[1])}L${f(B[0]+9)} ${f(B[1]-10)}" stroke="${MAL}" stroke-width="5" opacity="${f(o)}"/>`}
 else g=gu([cad[0]-40,kA[1]+3,13],[kA[0]+34,kA[1]+3,13],INK);
 const piso=path([[-205,0,-75],[62,0,-75],[62,0,75],[-205,0,75]].map(P),1);
 fig.innerHTML=`<g transform="translate(0 74) scale(1.18)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${piso}" fill="#dc9c14" stroke="#dc9c14" stroke-width="8"/>${it.map(x=>x[1]).join('')}${g}</g>`+cruz();
}
function dibFig(t,st){
 const m=M[mode],a=yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a),cp=Math.cos(pit),sp=Math.sin(pit),R=Math.PI/180,AZ='#2a4b9b',RO='#d4213d',MAL='#b8152f',BR='#6b5a2a',VI='#5b4b86',[CX,CY,ES]=E0.centro;
 let gir=false;const P=q=>{let[x,y,z]=gir?p.giro(q):q;x-=CX;y-=CY;const d=z*c-x*s;return[x*c+z*s,-y*cp+d*sp,d*cp+y*sp]};
 const f=n=>n.toFixed(1),path=(ps,k)=>'M'+ps.map(p=>f(p[0])+' '+f(p[1])).join('L')+(k?'Z':''),it=[],put=(d,h)=>it.push([d,h]);
 const tra=(A,B,w,col,o=1)=>`<path d="${path([P(A),P(B)])}" stroke="${col}" stroke-width="${w}" opacity="${f(o)}"/>`,med=(A,B)=>(P(A)[2]+P(B)[2])/2,bor=(A,B,w,col)=>tra(A,B,w+4,INK)+tra(A,B,w,col);
 const seg=(A,B,w,col,k=0)=>put(med(A,B)+k,bor(A,B,w,col)),pol=(ps,col)=>`<path d="${path(casco(ps),1)}" fill="${col}" stroke="${INK}" stroke-width="3"/>`;
 const caja=(x0,x1,y0,y1,z0,z1)=>[x0,x1].flatMap(x=>[y0,y1].flatMap(y=>[z0,z1].map(z=>P([x,y,z]))));
 const ik=(A,B,u,v,hac)=>{const w=B.map((x,i)=>x-A[i]),D=Math.max(8,Math.min(u+v-.2,Math.hypot(...w))),n=nrm(w),k=(u*u-v*v+D*D)/(2*D),r=Math.sqrt(Math.max(0,u*u-k*k)),j=hac.reduce((o,x,i)=>o+x*n[i],0),pe=nrm(hac.map((x,i)=>x-n[i]*j));return A.map((x,i)=>x+n[i]*k+pe[i]*r)};
 const p=POSES[E0.pose](t,m,st),mu=E0.mus||{},op=(.3+.7*(p.inten??t*(m.corto||1)))*(mode?.65:1),V=k=>op*(mu[k]||0);
 // músculo pintado sobre un hueso (A abajo, B arriba): lado 1 adelante, -1 atrás; se oculta si queda del otro lado
 const raya=(A,B,i,j,l,d,w,k)=>{if(!mu[k])return'';const n=nrm([(B[1]-A[1])*l,(A[0]-B[0])*l,0]);if((-n[0]*s)*cp+n[1]*sp<-.45)return'';return tra(add(mix(A,B,i),n,d),add(mix(A,B,j),n,d),w,RO,V(k))};
 const cu=p.cur||0,le=u=>(p.le-cu*.45+cu*1.5*Math.max(0,Math.min(1,u/120)))*R;
 const eje=u=>{let x=0,y=0;const h=u/12;for(let i=0;i<12;i++){const b=le((i+.5)*h);x+=h*Math.sin(b);y+=h*Math.cos(b)}return[p.cad[0]+x,p.cad[1]+y]};
 const L=(u,v,z)=>{const o=eje(u),b=le(u);return[o[0]+v*Math.cos(b),o[1]-v*Math.sin(b),z]};
 // aparatos
 let fd='';const T=(A,B,w=9,col=BR)=>fd+=tra(A,B,w,col),K=(...b)=>fd+=pol(caja(...b.slice(0,6)),b[6]||VI);
 const [f0,f1,fz]=E0.piso;fd+=`<path d="${path([[f0,0,-fz],[f1,0,-fz],[f1,0,fz],[f0,0,fz]].map(P),1)}" fill="#dc9c14" stroke="#dc9c14" stroke-width="8"/>`;
 // columna con pesas: x, altura, polea [x,y], punto de enganche
 const torre=(x,al,pu,en)=>{const re=Math.hypot(pu[0]-en[0],pu[1]-en[1]);for(const z of[-28,28])T([x,3,z],[x,al,z],8);T([x,al,-28],[x,al,28]);T([x,al,0],[pu[0],al,0]);T([x-22,3,-28],[x+22,3,-28],8);T([x-22,3,28],[x+22,3,28],8);
  const y=52+Math.max(0,re-E0.cab)*.62;for(let i=0;i<4;i++)K(x-9,x+9,8+i*11,17+i*11,-21,21,INK);for(let i=0;i<4;i++){K(x-9,x+9,y+i*11,y+9+i*11,-21,21,INK);T([x-10,y+9+i*11,-19],[x-10,y+9+i*11,19],1.5,'#f4b92f')}T([x,y+46,0],[x,al,0],2.5,INK);
  const q=P([...pu,0]);put(q[2]+1,`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="11" fill="#fff" stroke="${INK}" stroke-width="3"/>`);const A=[...en,0],B=[...pu,0];put(med(A,B),tra(A,B,2.5,INK))};
 ({hombros(){T([-46,4,0],[40,4,0]);T([-46,4,-28],[-46,4,28]);T([40,4,-28],[40,4,28]);T([2,4,0],[2,52,0],10);K(-20,42,52,61,-24,24);const b=[[-19,62],[-28,60],[-49,186],[-39,188]];fd+=pol(b.flatMap(q=>[-22,22].map(z=>P([...q,z]))),VI)},
  triceps(){torre(130,345,[80,332],p.cable)},
  gemelos(){K(10,56,0,22,-44,44);T([56,3,-40],[56,216,-40],8);T([56,216,-46],[56,216,-10],8)},
  jalon(){torre(116,352,[p.cable[0]*.5+8,340],p.cable);T([-6,4,0],[116,4,0]);T([4,4,0],[4,52,0],10);T([96,4,0],[96,116,0],8);T([96,114,0],[54,114,0],8);K(-24,38,52,61,-24,24);for(const z of[-19,19]){const q=P([52,112,z]);put(q[2]+16,tra([52,112,z-11],[52,112,z+11],24,INK)+tra([52,112,z-11],[52,112,z+11],19,VI))}},
  romano(){const v=[.707,.707],n=[.707,-.707],q=(k,d)=>[5-v[0]*k+n[0]*d,147-v[1]*k+n[1]*d],B=(k0,k1,d0,d1,z,c)=>pol([q(k0,d0),q(k0,d1),q(k1,d0),q(k1,d1)].flatMap(e=>[-z,z].map(y=>P([...e,y]))),c);
   T([-128,4,0],[70,4,0]);T([-128,4,-30],[-128,4,30]);T([70,4,-30],[70,4,30]);const a=q(38,30),b=q(172,4);T([a[0],4,0],[...a,0],10);T([-104,4,0],[...a,0],10);
   fd+=B(14,60,15,29,24,VI)+B(171,177,-14,34,26,INK);const r=q(140,-17);put(P([...r,0])[2]+18*Math.abs(s),tra([...r,-26],[...r,26],20,INK)+tra([...r,-26],[...r,26],15,VI))},
  camilla(){T([-70,4,0],[130,4,0]);T([-60,4,-26],[-60,4,26]);T([125,4,-26],[125,4,26]);T([-52,4,0],[-52,44,0],10);T([104,4,0],[104,44,0],10);T([130,20,-24],[130,44,-24],7);T([130,20,24],[130,44,24],7);K(-66,128,43,53,-25,25);
   const k=[-83,60],r=p.rodillo,d=[r[0]-p.R[0],r[1]-p.R[1]],n=[d[1]/80,-d[0]/80],q=[r[0]+n[0]*18-d[0]*.06,r[1]+n[1]*18-d[1]*.06];const pv=[p.R[0],p.R[1]-4];T([-60,46,-33],[...pv,-33],8);put(-60*c,tra([...pv,-33],[...q,-33],8,BR));put(P([...q,0])[2]+20*Math.abs(s),tra([...q,-33],[...q,24],22,INK)+tra([...q,-33],[...q,24],17,VI))},
  inclinado(){const C=p.asi,v=[.574,.819],u=[-.819,.574],q=(k,n)=>[C[0]+u[0]*k-v[0]*n,C[1]+u[1]*k-v[1]*n];T([-70,4,0],[34,4,0]);T([-70,4,-28],[-70,4,28]);T([34,4,-28],[34,4,28]);T([10,4,0],[10,42,0],10);T([-70,4,0],[-70,96,0],10);K(-12,42,38,48,-24,24);fd+=pol([q(2,17),q(2,27),q(160,17),q(160,27)].flatMap(e=>[-22,22].map(z=>P([...e,z]))),VI)},
  aductores(){for(const z of[-1,1])K(-30,40,0,30,Math.min(z*32,z*78),Math.max(z*32,z*78))},
  fondos(){for(const z of[-37,37]){T([-50,3,z],[-50,175,z],8);T([50,3,z],[50,175,z],8);T([-62,3,z],[62,3,z],8);const A=[-58,171,z],B=[58,171,z];put(med(A,B)-2,bor(A,B,7,BR))}},
  pared(){K(-34,-25,0,395,-95,95,'#c98a12')},
  serrucho(){for(const x of[-85,118]){T([x,4,-46],[x,4,0],8);T([x,4,-23],[x,40,-23],9)}K(-110,138,38,49,-45,-1)},
  gato(){fd+=pol(caja(-150,105,0,2,-42,42),VI)},flexor(){fd+=pol(caja(-150,-10,0,2,-40,40),VI)},
  obstaculo(){fd+=pol(caja(-14,358,0,3,-48,112),VI);const x=35,z=27,di=(a,b)=>pol([a,b].flatMap(y=>Array.from({length:14},(_,i)=>P([x+12*Math.cos(i*Math.PI/7),y,z+12*Math.sin(i*Math.PI/7)]))),INK);
   put(P([x,18,z])[2],di(3,13)+tra([x,12,z],[x,30,z],7,INK)+tra([x,13,z],[x,29,z],3,'#fff')+di(29,39)+`<path d="${path(Array.from({length:14},(_,i)=>P([x+12*Math.cos(i*Math.PI/7),39,z+12*Math.sin(i*Math.PI/7)])),1)}" stroke="#fff" stroke-width="1.5" opacity=".6"/>`)},
  cinta(){const y=x=>22+.1*x,q=(x,d)=>[-32,32].map(z=>P([x,y(x)-d,z]));for(const x of[-98,92])T([x,3,-28],[x,3,28],8);T([92,4,0],[92,24,0],9);
   fd+=pol([-108,-108,102,102].flatMap((x,i)=>q(x,i%2?13:0)),INK)+tra([-104,y(-104)+1,0],[96,y(96)+1,0],3,'#7a6f5c');
   for(const z of[-37,37]){const A=[98,30,z],B=[104,228,z],C=[44,206,z],D=[103,206,z];put(med(A,B)+z*c*.1,tra(A,B,8,BR));put(med(C,D),bor(C,D,6,BR))}put(P([106,232,0])[2]-4,pol(caja(100,110,222,250,-37,37),VI))},
  escalador(){fd+=pol(caja(-176,140,0,3,-38,38),VI)},vacio(){fd+=pol(caja(-172,132,0,2,-42,42),VI)},
  soga(){const q=p.cuerda;for(let i=0;i<q.length-1;i++)put(med(q[i],q[i+1]),tra(q[i],q[i+1],4,VI));for(const z of[1,-1]){const h=[...p.man.slice(0,2),p.man[2]*z];put(P(h)[2]+16,tra(h,[h[0],h[1],h[2]+15*z],7,INK))}},
  pelota(){fd+=pol(caja(-172,132,0,2,-46,46),VI);const q=P([60,74,0]),r=p.bola;put(q[2]+2,`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="${f(r)}" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M${f(q[0]-r*.8)} ${f(q[1]-r*.3)}Q${f(q[0])} ${f(q[1]+r*.35)} ${f(q[0]+r*.8)} ${f(q[1]-r*.3)}" stroke="${VI}" stroke-width="3"/>`)},
  copen(){fd+=pol(caja(150,358,0,3,-40,60),VI);for(const x of[-22,84])for(const z of[-22,22])put(P([x,20,z])[2]-(z<0?30:-6),tra([x,3,z],[x,44,z],7,BR));put(P([30,46,0])[2]-1,pol(caja(-34,98,42,52,-25,25),VI))},
  lateral(){fd+=pol(caja(-14,358,0,3,-40,60),VI)},crunch(){fd+=pol(caja(-172,132,0,2,-42,42),VI)},inverso(){fd+=pol(caja(-172,60,0,2,-46,46),VI)},
  plancha(){fd+=pol(caja(-178,186,0,3,-38,38),VI)}}[E0.pose]||(()=>{}))();
 gir=!!p.giro;// piernas
 for(const z of[1,-1]){const Q={...p,...(z>0?p.A:p.B)},e=q=>[q[0],q[1],q[2]*z],h=[p.cad[0],p.cad[1],13*z],w=e(Q.pie),k=Q.R?e(Q.R):ik(h,w,84,80,(Q.rod||[1,.1,0]).map((v,i)=>i===2?v*z:v));
  let A,B;if(Q.punta){B=e(Q.punta);A=mix(w,B,-.22);if(E0.pose==='gemelos')A=[w[0]-7,w[1]-4,w[2]]}else if(Q.pt===null){const d=nrm(w.map((v,i)=>v-k[i]));A=[w[0]-d[1]*-6+d[0]*4,w[1]-d[0]*6+d[1]*4,w[2]];B=[w[0]-d[1]*24+d[0]*6,w[1]+d[0]*24+d[1]*6,w[2]+3*z]}else{A=[w[0]-7,w[1]-3,w[2]];B=[w[0]+25,w[1]-4,w[2]+(p.abre||5)*z]}
  seg(A,B,12,'#fff',-1);put(med(k,w),bor(k,w,17,SK)+raya(w,k,.5,.88,-1,3,11,'gemelo'));
  put(med(k,h)+.5,tra(k,h,29,INK)+tra(k,h,25,SK)+tra(mix(k,h,.5),h,25,AZ)+(p.una&&p.una!==z?'':raya(k,h,.12,.72,1,4,12,'cuad')+raya(k,h,.1,.78,-1,4,12,'isquio')+(mu.aductor?tra(add(mix(k,h,.15),[4,-5,-5*z],1),add(mix(k,h,.8),[4,-5,-3*z],1),11,RO,V('aductor')):'')))}
 // tronco
 const an=[[-6,24,16],[26,22,14],[58,26,16],[92,30,17],[112,27,14],[121,17,11]],an2=u=>{let i=0;while(i<an.length-2&&u>an[i+1][0])i++;const A=an[i],B=an[i+1],k=(u-A[0])/(B[0]-A[0]);return[A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k]};
 const pt=(u,g)=>{const[W,D]=an2(u);return L(u,-D*Math.cos(g)*(p.vacio&&Math.cos(g)<0&&u>20&&u<92?1-p.vacio*Math.sin(Math.PI*(u-20)/72):1),W*Math.sin(g))},aro=u=>Array.from({length:14},(_,i)=>P(pt(u,i*Math.PI/7)));
 let tr=pol([-6,10,26].flatMap(aro),AZ);const cor=[26,42,58,75,92,104,112,121],tz=cor.slice(1).map((u,i)=>path(casco([...aro(cor[i]),...aro(u)]),1));
 tr+=tz.map(d=>`<path d="${d}" stroke="${INK}" stroke-width="6"/>`).join('')+tz.map(d=>`<path d="${d}" fill="#fff" stroke="#fff" stroke-width="2"/>`).join('');
 const piel=(B,k)=>{if(!mu[k])return'';let d='';for(const z of[1,-1])for(let i=0;i<B.length-1;i++)for(let j=0;j<5;j++){const g=(n,q)=>z*(B[n][1]+(B[n][2]-B[n][1])*q/5)*R,C=[pt(B[i][0],g(i,j)),pt(B[i][0],g(i,j+1)),pt(B[i+1][0],g(i+1,j+1)),pt(B[i+1][0],g(i+1,j))].map(P);
   if(((C[2][0]-C[0][0])*(C[3][1]-C[1][1])-(C[2][1]-C[0][1])*(C[3][0]-C[1][0]))*z<0)d+=path(C,1)}return d?`<path d="${d}" fill="${RO}" stroke="${RO}" stroke-width="1" opacity="${f(V(k))}"/>`:''};
 tr+=piel([[22,0,10],[40,0,42],[58,3,72],[76,12,88],[92,34,92]],'dorsal')+piel([[70,0,4],[84,0,20],[98,0,42],[112,0,48]],'trapecio')+piel([[4,0,30],[24,0,34],[44,0,22]],'lumbar')+piel([[8,150,180],[30,130,180],[52,125,180],[70,140,180]],'abdomen')+piel([[78,118,172],[90,104,176],[102,100,176],[111,112,172]],'pecto')+piel([[16,95,128],[34,88,126],[54,86,124],[72,92,126]],'oblicuo')+piel([[14,0,70],[-4,0,75]].reverse(),'gluteo');
 put(P(L(60,0,0))[2],tr);
 if(mu.gluteo)for(const z of[1,-1]){const g=P(L(-4,-9,19*z));if(z*c>.3)put(g[2]+12,`<circle cx="${f(g[0])}" cy="${f(g[1])}" r="11" fill="${RO}" opacity="${f(V('gluteo'))}"/>`)}
 // brazos
 const H=[];
 for(const z of[1,-1]){const S0=L(113+(p.su||0),0,27*z);const EZ=p.E||(z>0?p.EA:p.EB)&&[...(z>0?p.EA:p.EB).slice(0,2),(z>0?p.EA:p.EB)[2]];let h=(z>0?p.manA:p.manB)||(p.manL&&L(p.manL[0],p.manL[1],p.manL[2]*z))||[p.man[0],p.man[1],p.man[2]*z];const v=h.map((x,i)=>x-S0[i]),D=Math.hypot(...v);if(!EZ&&D>106.5)h=S0.map((x,i)=>x+v[i]*106.5/D);
  const E=EZ?[EZ[0],EZ[1],EZ[2]*z]:ik(S0,h,55,52,(p.codo||[-1,0,.2]).map((x,i)=>i===2?x*z:x)),atr=s>.5?4:0;H.push(h);
  put(med(S0,E)+3+atr,bor(S0,E,18,SK)+bor(S0,mix(S0,E,.28),18,'#fff')+raya(E,S0,.12,.62,-1,3,9,'triceps')+(p.solo&&p.solo!==z?'':raya(E,S0,.15,.65,1,3,9,'biceps'))+(mu.delt&&!(p.solo&&p.solo!==z)?tra(S0,mix(S0,E,.24),12,RO,V('delt')):''));
  put(med(E,h)+5+atr,bor(E,h,14,SK));const g=P(h);
  const manc=p.manc||(p.mancA&&z>0?'x':0);let x=`<circle cx="${f(g[0])}" cy="${f(g[1])}" r="9" fill="${SK}" stroke="${INK}" stroke-width="2.5"/>`;
  if(manc){const dis=(q0,q1)=>[q0,q1].flatMap(q=>Array.from({length:14},(_,i)=>{const C=11*Math.cos(i*Math.PI/7),Q=11*Math.sin(i*Math.PI/7);return P(manc==='x'?[h[0]+q,h[1]+Q,h[2]+C]:[h[0]+C,h[1]+Q,h[2]+q])})),fr=manc==='x'?s<=0:c>0,z0=[pol(dis(-23,-13),INK),pol(dis(13,23),INK)];if(!fr)z0.reverse();
   const e=manc==='x'?[14,0,0]:[0,0,14];x=z0[0]+tra(add(h,e,-1),add(h,e,1),7,INK)+x+z0[1]+`<path d="${path(casco(fr?dis(22.5,23):dis(-23,-22.5)),1)}" stroke="#fff" stroke-width="1.5" opacity=".6"/>`}
  put(g[2]+14,x)}
 if(p.pesa){const h=mix(H[0],H[1],.5),w=[h[0],h[1]-34,h[2]],q=P(w),d=P(h);put(q[2]+15,`<path d="M${f(d[0]-10)} ${f(q[1]-8)}L${f(d[0]-9)} ${f(d[1]+2)}Q${f(d[0])} ${f(d[1]-5)} ${f(d[0]+9)} ${f(d[1]+2)}L${f(d[0]+10)} ${f(q[1]-8)}" stroke="${INK}" stroke-width="6"/><circle cx="${f(q[0])}" cy="${f(q[1])}" r="18" fill="${INK}"/><circle cx="${f(q[0])}" cy="${f(q[1])}" r="8" stroke="#f4b92f" stroke-width="2"/>`)}
 if(p.barra)put(med(...p.barra)+12,bor(p.barra[0],p.barra[1],3,'#fff'));
 // cabeza: di va del cuello a la coronilla, ca hacia donde mira
 const hl=(p.hl??p.le*.35)*R,di=[Math.sin(hl),Math.cos(hl),0],mi=[Math.cos(hl),-Math.sin(hl),0],cq=L(119,0,0),ce=add(add(cq,di,37),mi,5);seg(cq,add(ce,di,-20),17,SK,-1);
 {const h=P(ce),r=P(add(add(ce,mi,-8),di,7)),n=P(add(ce,mi,25)),fr=n[2]>h[2]+8,at=n[2]<h[2]-12,q=P(add(ce,mi,2)),nz=`<circle cx="${f(n[0])}" cy="${f(n[1])}" r="5" fill="${SK}" stroke="${INK}" stroke-width="2.5"/>`,pe=`<circle cx="${f(r[0])}" cy="${f(r[1])}" r="${at?22:23}" fill="#4a3a2c" stroke="${INK}" stroke-width="3"/>`,ca=`<circle cx="${f(q[0])}" cy="${f(q[1]+(p.le>60?0:3))}" r="21" fill="${SK}"${at?` stroke="${INK}" stroke-width="3"`:''}/>`;
  let x=at?nz+ca+pe:fr?pe+ca+nz:nz+pe+ca;
  if(fr)for(const z of[1,-1]){const o=P(add(add([ce[0],ce[1],8*z],mi,20),di,5));x+=`<circle cx="${f(o[0])}" cy="${f(o[1])}" r="2.4" fill="${INK}"/>`}
  for(const z of[1,-1]){const e=P(add([ce[0],ce[1],22*z],di,-2));if(e[2]>h[2]-9)x+=`<ellipse cx="${f(e[0])}" cy="${f(e[1])}" rx="4.5" ry="6.5" fill="${SK}" stroke="${INK}" stroke-width="2"/>`}put(h[2]+1,x)}
 it.sort((x,y)=>x[0]-y[0]);
 gir=false;const g=p.guia?`<path d="${path(p.guia.map(P))}" stroke="${mode?MAL:INK}" stroke-width="2.5" stroke-dasharray="6 6" opacity="${f(Math.max(0,Math.min(1,(t-.15)*3)))}"/>`:'';
 fig.innerHTML=`<g transform="translate(0 72) scale(${ES})" fill="none" stroke-linecap="round" stroke-linejoin="round">${fd}${it.map(x=>x[1]).join('')}${g}</g>`+cruz();
}
function ui(){q('[data-p]').textContent=playing?'Pausar':'Seguir';q('[data-s]').setAttribute('aria-pressed',slow);qa('[data-v]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===vi));qa('.modos button').forEach((b,i)=>b.setAttribute('aria-pressed',i===mode));draw()}
const up=()=>{if(caja.isConnected)scrollTo(0,0)};
qa('.modos button').forEach((b,i)=>b.onclick=()=>{mode=i;fix=-1;T=.6;playing=true;ui();up()});
qa('.pasos button').forEach((b,i)=>b.onclick=()=>{mode=0;fix=i;playing=false;ui();up()});
q('[data-p]').onclick=()=>{playing=!playing;if(playing&&fix>=0){const f=FS();T=[0,f[0]+f[1]*.5,f[0]+f[1],f[0]+f[1]+f[2]+f[3]*.5][fix];fix=-1}ui()};
q('[data-s]').onclick=()=>{slow=!slow;ui()};
qa('[data-v]').forEach(b=>b.onclick=()=>{vi=+b.dataset.v;goal=VS[vi][1];gp=VS[vi][2];ui()});
fig.onpointerdown=e=>{dx=e.clientX;fig.setPointerCapture(e.pointerId)};fig.onpointermove=e=>{if(dx===null)return;vi=-1;goal=yaw=Math.max(YA,Math.min(YB,yaw+(e.clientX-dx)*.4));dx=e.clientX;ui()};fig.onpointerup=fig.onpointercancel=()=>dx=null;
function loop(n){if(!vivo)return;const d=Math.min(.05,(n-last)/1000);last=n;const mv=Math.abs(goal-yaw)>.2||Math.abs(gp-pit)>.005;if(mv){const k=Math.min(1,d*8);yaw+=(goal-yaw)*k;pit+=(gp-pit)*k};if(playing)T+=d*(slow?.45:1);if(playing||mv)draw();requestAnimationFrame(loop)}
ui();requestAnimationFrame(loop);
return()=>{vivo=false};
}
