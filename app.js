'use strict';
const $=i=>document.getElementById(i),CL='entrenar-v1';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num=x=>{const n=parseFloat(String(x??'').replace(',','.'));return Number.isFinite(n)&&n>=0?n:null};
const ver=n=>String(n).replace('.',','),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const ent=(x,a,b,d)=>{const n=Math.round(num(x)??d);return Math.min(b,Math.max(a,n))};
const arr=x=>Array.isArray(x)?x:[];
// Plan de 4 días. "pares" son los ejercicios que se hacen alternados, una serie de cada uno.
const CALOR=['mov-gato','mov-cadera','mov-hombros'],ABD=['crunch','plancha-lateral','encogimiento-inverso','plancha'];
const PLAN=()=>[
 {id:'d13',nombre:'Días 1 y 3',items:[...CALOR,'crunch','plancha-lateral','press-plano-barra','sentadilla-goblet','press-inclinado','aductores-cajones','triceps-polea','gemelos','vuelos-laterales'],pares:[['crunch','plancha-lateral'],['press-plano-barra','sentadilla-goblet'],['press-inclinado','aductores-cajones'],['triceps-polea','gemelos']]},
 {id:'d24',nombre:'Días 2 y 4',items:[...CALOR,'encogimiento-inverso','plancha','peso-muerto-rumano','jalon-pecho','remo-polea','camilla-isquios','face-pull','biceps'],pares:[['encogimiento-inverso','plancha'],['peso-muerto-rumano','jalon-pecho'],['remo-polea','camilla-isquios'],['face-pull','biceps']]}];
// ---- datos (quedan solo en este teléfono) ----
function limpiar(o){
 o=o&&typeof o==='object'?o:{};
 const propios=arr(o.propios).map(e=>({id:String(e.id),nombre:String(e.nombre),grupo:'Sin animación',gr:String(e.gr||'otros'),series:ent(e.series,1,10,3),rmin:ent(e.rmin,1,100,8),rmax:ent(e.rmax,1,100,12),desc:ent(e.desc,0,600,60)}));
 let rutinas=arr(o.rutinas).map(r=>({id:String(r.id),nombre:String(r.nombre),items:arr(r.items).map(String),pares:arr(r.pares).filter(p=>Array.isArray(p)&&p.length===2).map(p=>p.map(String))}));
 if(!rutinas.length)rutinas=PLAN();
 // Plan 2: suma los abdominales a las rutinas que ya estaban, sin tocar el resto.
 else if(o.plan===1)for(const[id,par]of[['d13',['crunch','plancha-lateral']],['d24',['encogimiento-inverso','plancha']]]){const r=rutinas.find(r=>r.id===id);if(r){r.items=[...r.items.filter(x=>!par.includes(x)),...par];r.pares.push(par)}}
 // Plan 3: calentamiento primero, después abdominales y después el resto, en el orden que estaba.
 if(o.plan<3)for(const r of rutinas)if(r.id==='d13'||r.id==='d24'){const q=r.items.filter(x=>!CALOR.includes(x));r.items=[...CALOR,...q.filter(x=>ABD.includes(x)),...q.filter(x=>!ABD.includes(x))]}
 // Plan 4: cambios en los días 1 y 3 (press inclinado, aductores y vuelos laterales).
 if(o.plan<4){const r=rutinas.find(r=>r.id==='d13'),C={'press-hombros':'press-inclinado','sentadilla-bulgara':'aductores-cajones'},f=x=>C[x]||x;if(r){r.items=[...new Set([...r.items.map(f),'vuelos-laterales'])];r.pares=r.pares.map(p=>p.map(f))}}
 const sesiones=arr(o.sesiones).map(s=>({id:String(s.id),fecha:Number(s.fecha)||0,rutina:String(s.rutina),items:arr(s.items).map(i=>({id:String(i.id),nombre:String(i.nombre),sets:arr(i.sets).map(t=>({kg:num(t.kg),reps:num(t.reps)||0}))}))}));
 return{v:1,plan:4,propios,rutinas,sesiones,actual:rutinas.some(r=>r.id===o.actual)?o.actual:rutinas[0].id,borr:o.borr&&typeof o.borr==='object'?o.borr:{},fin:Number(o.fin)||0,copia:Number(o.copia)||0};
}
let S;try{const g=localStorage.getItem(CL),o=JSON.parse(g);
 // Una sola vez: reemplaza los datos de prueba por el plan de 4 días y deja lo anterior guardado aparte.
 if(o&&!o.plan){localStorage.setItem(CL+'-previo',g);S=limpiar();localStorage.setItem(CL,JSON.stringify(S))}else S=limpiar(o)}catch{S=limpiar()}
function guardar(){try{localStorage.setItem(CL,JSON.stringify(S))}catch{avisar('No se pudo guardar. Revisá el espacio del teléfono.')}}
const todos=()=>[...EJERCICIOS,...S.propios],ej=id=>todos().find(e=>e.id===id),rut=()=>S.rutinas.find(r=>r.id===S.actual);
const ultima=id=>{for(let i=S.sesiones.length-1;i>=0;i--){const x=S.sesiones[i].items.find(t=>t.id===id);if(x)return x}};
const txt=(s,id)=>s.map(t=>ej(id)?.seg?(t.kg?ver(t.kg)+' kg, ':'')+t.reps+' s':(t.kg?ver(t.kg)+' kg':'sin peso')+' × '+t.reps).join(', ');
const par=(r,L,i)=>L[i]&&L[i+1]&&arr(r.pares).some(p=>p.includes(L[i].id)&&p.includes(L[i+1].id));
const subir=(e,u)=>u&&!e.cal&&u.sets.length>=e.series&&u.sets.every(t=>t.reps>=e.rmax);
function series(e){if(!Array.isArray(S.borr[e.id])){const u=ultima(e.id);S.borr[e.id]=Array.from({length:e.series},(_,i)=>({kg:u?.sets[Math.min(i,u.sets.length-1)]?.kg??'',reps:'',ok:false}))}return S.borr[e.id]}
const dosis=e=>`${e.series} × ${e.rmin} a ${e.rmax} ${e.seg?'segundos':'reps'}${e.lado||''}${e.desc?`, descanso ${e.desc} s`:''}`+(e.rir!=null?`, RIR ${e.rir}`:'');
// ---- pantallas ----
// Calentamiento: una sola ficha con un renglón por ejercicio
const calor=C=>`<div class="calor"><p><b>Calentamiento</b>Una vuelta de cada uno, sin apuro. Tocá el nombre para ver cómo se hace.</p>${C.map(e=>{const k=!!series(e)[0]?.ok;return`<div><a href="#ver-${esc(e.id)}">${esc(e.nombre)}<span>${e.rmin} a ${e.rmax} veces${e.lado||''}</span></a><button data-a="calor" data-e="${esc(e.id)}" aria-pressed="${k}" aria-label="${esc(e.nombre)}: hecho">${k?'✓':''}</button></div>`}).join('')}</div>`;
function hoy(){const r=rut(),L=r.items.map(ej).filter(Boolean);
 return`<header><h1>${esc(r.nombre)}</h1><p>${new Date().toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})}</p></header>
 <section><div class="fila"><select class="crece" id="selrut" aria-label="Rutina">${S.rutinas.map(x=>`<option value="${esc(x.id)}" ${x.id===r.id?'selected':''}>${esc(x.nombre)}</option>`).join('')}</select><a class="btn" href="#rutina">Editar</a></div>
 <details ${S.sesiones.length?'':'open'}><summary>Cómo se usa</summary><ol><li>Arriba ya aparece el día que te toca. Si querés otro, cambialo ahí.</li><li>Después de cada serie, anotá peso y reps y tocá <b>Marcar</b>. Arranca el descanso.</li><li>Antes del primer ejercicio con peso, hacé 1 o 2 series livianas sin anotarlas.</li><li>Al final de todo, tocá <b>Guardar entrenamiento de hoy</b>.</li></ol></details></section>
 <section>${L.map((e,i)=>{if(e.cal){if(L[i-1]?.cal)return'';let j=i;while(L[j]?.cal)j++;return calor(L.slice(i,j))}const u=ultima(e.id);return`${par(r,L,i)?`<p class="alt"><b>Alterná estos dos</b>Una serie de ${esc(e.nombre)}, una de ${esc(L[i+1].nombre)}, y repetís.</p>`:''}<div class="ej"><div class="fila"><h3>${esc(e.nombre)}</h3>${e.modos?`<a class="btn" href="#ver-${esc(e.id)}">Ver técnica</a>`:''}</div><p class="mut">${dosis(e)}</p>${u?`<p>Última vez: ${esc(txt(u.sets,e.id))}</p>`:''}${subir(e,u)?'<p class="ok">Completaste el máximo de '+(e.seg?'segundos':'reps')+' en todas las series. Hoy subí '+(e.suma||'el peso')+'.</p>':''}
 <div class="set cab${e.sp?' sp':''}"><span></span>${e.sp?'':'<span>Peso (kg)</span>'}<span>${e.seg?'Segundos':'Reps'}</span><span></span></div>${series(e).map((s,i)=>`<div class="set${e.sp?' sp':''}"><b>${i+1}</b><input ${e.sp?'hidden ':''}inputmode="decimal" data-c="kg" data-e="${esc(e.id)}" data-i="${i}" value="${esc(ver(s.kg??''))}" aria-label="Peso serie ${i+1}"><input inputmode="numeric" data-c="reps" data-e="${esc(e.id)}" data-i="${i}" value="${esc(s.reps)}" placeholder="${e.rmax}" aria-label="Repeticiones serie ${i+1}"><button data-a="hecha" data-e="${esc(e.id)}" data-i="${i}" aria-pressed="${!!s.ok}">${s.ok?'Hecha':'Marcar'}</button></div>`).join('')}</div>`}).join('')||'<p>Esta rutina está vacía. Tocá Editar para sumar ejercicios.</p>'}</section>
 ${L.length?'<section><button class="pri ancho" data-a="terminar">Guardar entrenamiento de hoy</button><p class="mut" style="margin-top:8px">Tocalo una sola vez, cuando termines todos los ejercicios. Pasa a Historial y la app queda lista en el día siguiente.</p></section>':''}`}
const grupoDe=e=>(GRUPOS.find(g=>g[2].includes(e.id)||g[0]===e.gr)||GRUPOS.at(-1))[0];
const delGrupo=g=>{const o=GRUPOS.find(x=>x[0]===g)[2],n=e=>(o.indexOf(e.id)+1)||99;return todos().filter(e=>grupoDe(e)===g).sort((a,b)=>n(a)-n(b))};
const minis={},mini=e=>e.modos?minis[e.id]??=miniatura(e):'';
const cuantos=n=>n+(n===1?' ejercicio':' ejercicios');
function lista(){return`<header><h1>Ejercicios</h1><p>${cuantos(todos().length)}, por grupo</p></header>
 <section class="grupos">${GRUPOS.map(([g,n])=>{const L=delGrupo(g),c=L.find(e=>e.modos);return L.length?`<a href="#grupo-${g}">${c?mini(c):''}<b>${n}</b><span>${cuantos(L.length)}</span></a>`:''}).join('')}</section>
 <section><details><summary>Agregar un ejercicio propio</summary><p class="mut">Queda sin animación, pero podés llevar el registro.</p><form id="fej"><label>Nombre<input id="f-n" required maxlength="50"></label><label>Grupo<select id="f-g">${GRUPOS.map(([g,n])=>`<option value="${g}">${n}</option>`).join('')}</select></label><div class="trio"><label>Series<input id="f-s" inputmode="numeric" value="3"></label><label>Reps mín.<input id="f-a" inputmode="numeric" value="8"></label><label>Reps máx.<input id="f-b" inputmode="numeric" value="12"></label><label>Desc. (s)<input id="f-d" inputmode="numeric" value="60"></label></div><button class="pri ancho">Agregar a mi lista y a ${esc(rut().nombre)}</button></form></details></section>`}
const volver=(h,n)=>`<a class="volver" href="#${h}">‹ ${n}</a>`;
function grupo(g){const G=GRUPOS.find(x=>x[0]===g);if(!G)return lista();const L=delGrupo(g);
 return`<header>${volver('ejercicios','Ejercicios')}<h1>${G[1]}</h1><p>${cuantos(L.length)}</p></header><section>${L.map(e=>{const id=esc(e.id);return`<div class="ej">${e.modos?`<a class="ficha" href="#ver-${id}">${mini(e)}<span><b>${esc(e.nombre)}</b><span class="mut">${dosis(e)}<br>${donde(e.id)}</span></span></a><div class="fila"><a class="btn crece" href="#ver-${id}">Ver técnica</a><a class="btn crece pri" href="#sumar-${id}">Agregar a rutina</a></div>`:`<b>${esc(e.nombre)}</b><p class="mut">Tuyo, sin animación<br>${dosis(e)}<br>${donde(e.id)}</p><div class="fila"><button class="crece" data-a="borraej" data-e="${id}">Borrar</button><a class="btn crece pri" href="#sumar-${id}">Agregar a rutina</a></div>`}</div>`}).join('')||'<p>No hay ejercicios en este grupo.</p>'}</section>`}
const donde=id=>{const r=S.rutinas.filter(r=>r.items.includes(id)).map(r=>esc(r.nombre));return r.length?'Está en: '+r.join(', '):'No está en ninguna rutina'};
function sumar(id){const e=ej(id);if(!e)return lista();return`<header><h1>Agregar a rutina</h1><p>${esc(e.nombre)}</p></header><section><p>Tocá los días en que hacés este ejercicio. Si lo tocás de nuevo, lo saca.</p><div class="lista">${S.rutinas.map(r=>{const y=r.items.includes(id);return`<button data-a="enrut" data-r="${esc(r.id)}" data-e="${esc(id)}" aria-pressed="${y}"><b>${esc(r.nombre)}</b>${y?'Agregado':'Tocá para agregar'}</button>`}).join('')}</div></section>
 <section class="fila"><button class="crece" data-a="nuevacon" data-e="${esc(id)}">Crear otra rutina</button><a class="btn crece pri" href="#grupo-${grupoDe(e)}">Listo</a></section>`}
let abierto='';
function rutina(){const r=rut();return`<header><h1>Editar rutina</h1></header><section><label>Nombre<input id="rn" maxlength="40" value="${esc(r.nombre)}"></label>
 <p class="mut">Arrastrá de las rayitas para cambiar el orden. Para alternar dos ejercicios, ponelos uno debajo del otro y tocá Combinar.</p><div id="orden">${r.items.map((id,i)=>{const e=ej(id),L=r.items.map(ej);return e?`<div class="it" data-i="${i}"><button class="asa" data-asa aria-label="Mover ${esc(e.nombre)}. También con las flechas arriba y abajo"><i></i></button><span><b>${esc(e.nombre)}</b>${par(r,L,i)?`<button class="une" data-a="separa" data-i="${i}">Alterna con el de abajo. <u>Separar</u></button>`:par(r,L,i-1)?'<small>Alterna con el de arriba</small>':L[i+1]&&!e.cal&&!L[i+1].cal&&!par(r,L,i+1)?`<button class="une" data-a="combina" data-i="${i}"><u>Combinar con el de abajo</u></button>`:''}</span><button data-a="saca" data-i="${i}" aria-label="Sacar ${esc(e.nombre)}">Sacar</button></div>`:''}).join('')}</div></section>
 <section><h2>Sumar a esta rutina</h2><div class="lista">${GRUPOS.map(([g,n])=>{const L=delGrupo(g).filter(e=>!r.items.includes(e.id));return L.length?`<details class="gr" data-g="${g}" ${abierto===g?'open':''}><summary>${n} (${L.length})</summary><div class="lista">${L.map(e=>`<button data-a="suma" data-e="${esc(e.id)}"><b>${esc(e.nombre)}</b>${dosis(e)}</button>`).join('')}</div></details>`:''}).join('')||'<p class="mut">Ya están todos. Podés crear más en Ejercicios.</p>'}</div></section>
 <section class="fila"><button class="crece" data-a="nuevarut">Nueva rutina</button><button class="crece" data-a="borrarut">Borrar esta</button></section><section><a class="btn pri ancho" style="justify-content:center" href="#hoy">Listo</a></section>`}
function historial(){return`<header><h1>Historial</h1><p>${S.sesiones.length} ${S.sesiones.length===1?'entrenamiento':'entrenamientos'}</p></header>
 <section>${S.sesiones.slice(-60).reverse().map(s=>`<div class="ej"><div class="fila"><h3>${esc(new Date(s.fecha).toLocaleDateString('es-AR',{weekday:'short',day:'numeric',month:'short',year:'numeric'}))}</h3><button data-a="borrases" data-e="${esc(s.id)}">Borrar</button></div><p class="mut">${esc(s.rutina)}</p>${s.items.map(i=>`<p><b>${esc(i.nombre)}:</b> ${esc(txt(i.sets,i.id))}</p>`).join('')}</div>`).join('')||'<p>Acá van a aparecer tus entrenamientos cuando toques Guardar entrenamiento de hoy.</p>'}</section>
 <section><h2>Copia de seguridad</h2><p>Los datos están solo en este teléfono. Guardá una copia por semana.</p><p class="mut">${S.copia?'Última copia: '+new Date(S.copia).toLocaleDateString('es-AR',{day:'numeric',month:'long',year:'numeric'}):'Todavía no hiciste ninguna copia.'}</p><div class="lista"><button class="pri" data-a="drive"><b>Guardar en Google Drive</b>Se abre el menú Compartir: elegí Drive. Necesita internet.</button><button data-a="exportar"><b>Guardar en el teléfono</b>Queda en Descargas.</button><button data-a="importar"><b>Restaurar una copia</b>Elegí el archivo del teléfono o de Drive.</button></div><input type="file" id="arch" accept=".json,.txt,application/json,text/plain" hidden></section>`}
let apagar=null;
function pintar(){if(apagar){apagar();apagar=null}
 const h=location.hash.slice(1)||'hoy',V=$('vista');
 if(h.startsWith('ver-')){const e=EJERCICIOS.find(x=>x.id===h.slice(4));if(e){V.innerHTML=`<header>${volver('grupo-'+grupoDe(e),GRUPOS.find(g=>g[0]===grupoDe(e))[1])}<h1>${e.nombre}</h1><a class="btn" style="margin-top:10px;background:#17130a;color:#fff" href="#sumar-${e.id}">Agregar a rutina</a></header><div id="visor"></div><section><h2>Cómo se arma</h2><p>${e.armado}</p>${e.seguridad?`<p><b>Seguridad:</b> ${e.seguridad}</p>`:''}${e.molestia?`<p><b>Si te molesta ${e.zona||'el hombro'}:</b> ${e.molestia}</p>`:''}</section><section><h2>Qué trabaja</h2><p>${e.musculos}</p></section><section><h2>Cuánto</h2><p>${dosis(e)}. ${e.cal?'Es calentamiento: no hace falta subir nada.':`Cuando hacés ${e.rmax} ${e.seg?'segundos cómodos':'cómodas'} en todas las series, subís ${e.suma||'el peso'}.`}</p></section>`;apagar=crearVisor($('visor'),e)}else V.innerHTML=lista()}
 else if(h.startsWith('grupo-'))V.innerHTML=grupo(h.slice(6));
 else if(h.startsWith('sumar-'))V.innerHTML=sumar(decodeURIComponent(h.slice(6)));
 else V.innerHTML=({ejercicios:lista,rutina,historial}[h]||hoy)();
 const t=h==='historial'?h:h==='ejercicios'||/^(ver|sumar|grupo)-/.test(h)?'ejercicios':'hoy';
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
addEventListener('hashchange',()=>{pintar();scrollTo(0,0)});
let tav;function avisar(m,b){const a=$('aviso');a.textContent=m;if(b){const x=document.createElement('button');x.textContent=b[0];x.onclick=b[1];a.append(x)}a.hidden=false;clearTimeout(tav);if(!b)tav=setTimeout(()=>a.hidden=true,3500)}
// ---- descanso ----
let audio,candado;
async function despierta(){try{candado??=await navigator.wakeLock?.request('screen');candado?.addEventListener('release',()=>candado=null)}catch{}}
function descansar(s){if(!s)return;S.fin=Date.now()+s*1000;guardar();$('reloj').classList.remove('fin');try{audio??=new AudioContext();audio.resume()}catch{}despierta();tic()}
function parar(){S.fin=0;guardar();$('reloj').hidden=true;$('reloj').classList.remove('fin');candado?.release().catch(()=>{})}
function pitar(){try{navigator.vibrate?.([300,150,300,150,500])}catch{}if(audio)[0,.3,.6].forEach(d=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+d;o.frequency.value=880;g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.22)})}
function tic(){if(!S.fin)return;const q=Math.ceil((S.fin-Date.now())/1000),R=$('reloj');R.hidden=false;
 if(q>0){R.classList.remove('fin');$('seg').textContent=Math.floor(q/60)+':'+String(q%60).padStart(2,'0')}
 else if(q<-20)parar();else if(!R.classList.contains('fin')){R.classList.add('fin');$('seg').textContent='A la próxima';pitar()}}
setInterval(tic,250);document.addEventListener('visibilitychange',()=>{if(!document.hidden){tic();if(S.fin)despierta()}});
// ---- acciones ----
const nomCopia=()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return`entrenar-${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`};
function copiado(m){S.copia=Date.now();guardar();pintar();avisar(m)}
const A={
 mas15(){S.fin=Math.max(S.fin,Date.now())+15000;guardar();tic()},saltar:parar,
 combina(b){const r=rut(),i=+b.dataset.i,d=[r.items[i],r.items[i+1]];r.pares=[...arr(r.pares).filter(p=>!p.some(x=>d.includes(x))),d];guardar();pintar()},
 separa(b){const r=rut(),i=+b.dataset.i,d=[r.items[i],r.items[i+1]];r.pares=arr(r.pares).filter(p=>!d.every(x=>p.includes(x)));guardar();pintar()},
 calor(b){const e=ej(b.dataset.e),s=series(e),k=!s[0].ok;s.forEach(t=>{t.ok=k;t.reps=k?t.reps||e.rmax:''});b.setAttribute('aria-pressed',k);b.textContent=k?'✓':'';guardar()},
 hecha(b){const e=ej(b.dataset.e),s=series(e)[b.dataset.i];
  if(!s.ok&&!num(s.reps)){avisar('Anotá cuántas repeticiones hiciste.');b.previousElementSibling.focus();return}
  s.ok=!s.ok;b.setAttribute('aria-pressed',s.ok);b.textContent=s.ok?'Hecha':'Marcar';const n=series(e)[+b.dataset.i+1];
  if(s.ok){if(n&&!n.ok&&(n.kg===''||n.kg==null)&&s.kg!==''){n.kg=s.kg;const i=document.querySelector(`[data-c=kg][data-e="${CSS.escape(e.id)}"][data-i="${+b.dataset.i+1}"]`);if(i)i.value=ver(s.kg)}descansar(e.desc)}guardar()},
 terminar(){const r=rut(),L=r.items.map(ej).filter(Boolean),items=L.map(e=>({id:e.id,nombre:e.nombre,sets:series(e).filter(s=>s.ok).map(s=>({kg:num(s.kg),reps:num(s.reps)||0}))})).filter(i=>i.sets.length);
  if(!items.length)return avisar('Primero marcá al menos una serie.');
  const f=L.filter(e=>!e.cal).reduce((a,e)=>a+series(e).filter(s=>!s.ok).length,0);if(f&&!confirm(`Quedan ${f} series sin marcar y no se van a guardar. ¿Guardar el resto?`))return;
  S.sesiones.push({id:uid(),fecha:Date.now(),rutina:r.nombre,items});L.forEach(e=>delete S.borr[e.id]);S.actual=S.rutinas[(S.rutinas.indexOf(r)+1)%S.rutinas.length].id;parar();navigator.storage?.persist?.();location.hash='historial';avisar('Entrenamiento guardado.')},
 suma(b){abierto=b.closest('details')?.dataset.g||'';rut().items.push(b.dataset.e);guardar();pintar()},saca(b){rut().items.splice(b.dataset.i,1);guardar();pintar()},
 enrut(b){const r=S.rutinas.find(r=>r.id===b.dataset.r),id=b.dataset.e;r.items=r.items.includes(id)?r.items.filter(x=>x!==id):[...r.items,id];guardar();pintar()},
 nuevacon(b){const n=prompt('Nombre de la rutina (por ejemplo, 3 días - B):','');if(!n?.trim())return;S.rutinas.push({id:uid(),nombre:n.trim().slice(0,40),items:[b.dataset.e],pares:[]});guardar();pintar()},
 nuevarut(){const r={id:uid(),nombre:'Día '+String.fromCharCode(65+S.rutinas.length%26),items:[]};S.rutinas.push(r);S.actual=r.id;guardar();pintar()},
 borrarut(){if(S.rutinas.length<2)return avisar('Tiene que quedar al menos una rutina.');if(!confirm('¿Borrar esta rutina? El historial se conserva.'))return;S.rutinas=S.rutinas.filter(r=>r.id!==S.actual);S.actual=S.rutinas[0].id;guardar();pintar()},
 borraej(b){if(!confirm('¿Borrar el ejercicio? El historial se conserva.'))return;const id=b.dataset.e;S.propios=S.propios.filter(e=>e.id!==id);S.rutinas.forEach(r=>r.items=r.items.filter(x=>x!==id));delete S.borr[id];guardar();pintar()},
 borrases(b){if(!confirm('¿Borrar este entrenamiento?'))return;S.sesiones=S.sesiones.filter(s=>s.id!==b.dataset.e);guardar();pintar()},
 exportar(){const u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'})),x=document.createElement('a');x.href=u;x.download=nomCopia()+'.json';x.click();setTimeout(()=>URL.revokeObjectURL(u),9e3);copiado('Copia guardada en Descargas.')},
 // Se comparte como .txt porque Chrome no permite compartir archivos .json
 async drive(){const f=new File([JSON.stringify(S)],nomCopia()+'.txt',{type:'text/plain'});
  if(!navigator.canShare?.({files:[f]}))return avisar('Este navegador no puede compartir archivos. Usá Guardar en el teléfono y subilo a Drive.');
  try{await navigator.share({files:[f],title:f.name});copiado('Copia enviada. Fijate en Drive que haya quedado.')}catch(e){if(e.name!=='AbortError')avisar('No se pudo compartir. Usá Guardar en el teléfono.')}},
 importar(){$('arch').click()}
};
// ---- arrastrar para ordenar la rutina ----
function ordenar(){const t=rut().items,v=[...document.querySelectorAll('#orden .it')].map(x=>+x.dataset.i),r=t.filter((_,i)=>!v.includes(i));rut().items=[...v.map(i=>t[i]),...r];guardar();pintar()}
let arr0=null;
function mover(){const d=arr0;if(!d)return;const y=d.y+scrollY;d.el.style.transform=`translateY(${y-d.y0}px)`;
 for(;;){const n=d.el.nextElementSibling,p=d.el.previousElementSibling,off=y-d.y0;
  if(n&&off>n.offsetHeight/2){const h=n.offsetHeight;d.el.before(n);d.y0+=h;desliza(n,h)}else if(p&&-off>p.offsetHeight/2){const h=p.offsetHeight;d.el.after(p);d.y0-=h;desliza(p,-h)}else break;
  d.el.style.transform=`translateY(${y-d.y0}px)`}}
const desliza=(x,h)=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches)x.animate([{transform:`translateY(${h}px)`},{transform:'none'}],{duration:130,easing:'ease-out'})};
function autoscroll(){const d=arr0;if(!d)return;const a=90,b=innerHeight-150,v=d.y<a?d.y-a:d.y>b?d.y-b:0;if(v){scrollBy(0,Math.max(-14,Math.min(14,v/5)));mover()}requestAnimationFrame(autoscroll)}
document.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-asa]');if(!h||arr0||e.button)return;e.preventDefault();h.setPointerCapture(e.pointerId);const el=h.closest('.it');arr0={el,id:e.pointerId,y:e.clientY,y0:e.clientY+scrollY};el.classList.add('va');navigator.vibrate?.(15);requestAnimationFrame(autoscroll)});
document.addEventListener('pointermove',e=>{if(arr0?.id===e.pointerId){arr0.y=e.clientY;mover()}});
for(const n of['pointerup','pointercancel'])document.addEventListener(n,e=>{if(arr0?.id!==e.pointerId)return;arr0=null;ordenar()});
document.addEventListener('keydown',e=>{const h=e.target.closest?.('[data-asa]'),k={ArrowUp:-1,ArrowDown:1}[e.key];if(!h||!k||arr0)return;e.preventDefault();const x=h.closest('.it'),o=k<0?x.previousElementSibling:x.nextElementSibling;if(!o)return;k<0?o.before(x):o.after(x);const n=[...x.parentNode.children].indexOf(x);ordenar();document.querySelectorAll('[data-asa]')[n].focus()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b)});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.c){const s=series(ej(t.dataset.e))[t.dataset.i];s[t.dataset.c]=t.value.replace(',','.');guardar()}else if(t.id==='rn'){rut().nombre=t.value.trim()||'Rutina';guardar()}});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.id==='selrut'){S.actual=t.value;guardar();pintar()}
 if(t.id==='arch'&&t.files[0]){try{const o=JSON.parse(await t.files[0].text());if(!Array.isArray(o.sesiones)||!Array.isArray(o.rutinas))throw 0;if(confirm(`La copia tiene ${o.sesiones.length} entrenamientos guardados y reemplaza todo lo que hay ahora. ¿Seguir?`)){S=limpiar(o);S.fin=0;guardar();pintar();avisar('Copia restaurada.')}}catch{avisar('Ese archivo no es una copia válida.')}t.value=''}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id!=='fej')return;const n=$('f-n').value.trim();if(!n)return;const a=ent($('f-a').value,1,100,8),x={id:uid(),nombre:n,grupo:'Sin animación',gr:$('f-g').value,series:ent($('f-s').value,1,10,3),rmin:a,rmax:Math.max(a,ent($('f-b').value,1,100,12)),desc:ent($('f-d').value,0,600,60)};S.propios.push(x);rut().items.push(x.id);guardar();pintar();avisar(n+' agregado.')});
pintar();tic();
// ---- uso sin conexión y actualizaciones ----
if('serviceWorker'in navigator){const habia=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('sw.js').then(r=>{const w=()=>r.waiting&&habia&&avisar('Hay una versión nueva.',['Actualizar',()=>r.waiting.postMessage('ya')]);w();r.addEventListener('updatefound',()=>r.installing?.addEventListener('statechange',w))}).catch(()=>{});
 navigator.serviceWorker.addEventListener('controllerchange',()=>habia&&location.reload())}
