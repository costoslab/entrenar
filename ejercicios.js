// Biblioteca de ejercicios animados. Para sumar uno se agrega otro bloque a esta lista.
// u = dirección del brazo, f = dirección del antebrazo: [adelante, arriba, afuera], en la mitad y al final del recorrido.
const EJERCICIOS=[{
 id:'face-pull',nombre:'Face pull',grupo:'Hombro y espalda alta',series:3,rmin:12,rmax:15,desc:60,rir:2,
 musculos:'Deltoides posterior, trapecio medio e inferior y romboides. Ayuda el manguito rotador.',
 armado:'Polea alta con soga. Agarrá los extremos con las palmas hacia abajo y da uno o dos pasos atrás para generar tensión.',
 polea:[250,112,0],u0:[.95,.27,-.1],f0:[.95,.27,-.12],
 pasos:[['Parate firme','Pies al ancho de hombros, abdomen firme, brazos extendidos hacia la polea.',0],['Traccioná hacia la cara','Los codos van hacia atrás y afuera, a la altura del hombro. Exhalá.',.5],['Manos al lado de las orejas','Rotá los hombros hacia atrás y apretá las escápulas un segundo.',1],['Volvé lento','Frená el peso hasta estirar los brazos. Inhalá.',.35]],
 modos:[
 {n:'Técnica correcta',d:'Tronco quieto, codos altos, manos que terminan junto a las orejas.',u:[[.45,.05,.9],[-.25,.05,.97]],f:[[.78,.3,-.55],[.25,.72,-.65]]},
 {n:'Error: usar el impulso del cuerpo',d:'El tronco se tira hacia atrás. Bajá el peso y anclá los pies.',lean:.36,u:[[.45,.05,.9],[-.25,.05,.97]],f:[[.78,.3,-.55],[.25,.72,-.65]]},
 {n:'Error: codos hacia abajo',d:'Se vuelve un remo. Subí los codos hasta la altura del hombro.',guia:'mal',u:[[.5,-.6,.5],[-.35,-.85,.4]],f:[[.85,.5,-.2],[.6,.78,-.1]]},
 {n:'Error: no rotar al final',d:'Las manos quedan adelante del cuello. Al final, rotá los hombros hacia atrás.',u:[[.45,.02,.9],[-.15,.02,.98]],f:[[.8,.05,-.6],[.76,-.08,-.62]]}]
}];
