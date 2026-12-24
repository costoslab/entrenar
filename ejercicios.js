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
},{
 id:'press-plano-barra',nombre:'Press plano con barra',grupo:'Pecho',series:3,rmin:8,rmax:12,desc:90,rir:2,suma:'2,5 kg',tipo:'banco',
 musculos:'Pectoral mayor. Ayudan el deltoides anterior y el tríceps.',
 armado:'Acostate con los ojos debajo de la barra y los pies firmes en el piso. Agarrala un poco más ancho que los hombros, con el pulgar rodeándola: abajo, los antebrazos tienen que quedar verticales. Juntá los omóplatos y llevalos hacia abajo, con un arco natural en la espalda baja.',
 seguridad:'Usá topes de seguridad regulados a la altura del pecho o pedí que alguien te cuide. No llegues al fallo si estás solo.',
 molestia:'Probá con mancuernas o con un agarre algo más cerrado y menos peso. Si el dolor sigue, pará y consultá.',
 vistas:[['3/4',-32,.6],['Lado',0,.13],['Arriba',0,1.38]],giro:[-60,60],fases:[.8,2.2,.6,1.3],
 pasos:[['Barra arriba','Codos extendidos y barra sobre los hombros. Omóplatos juntos y abajo. Inspirá.',0],['Bajá controlado','Llevá la barra a la parte media-baja del pecho, con los codos entre 45 y 60 grados del cuerpo.',.55],['Pausa de medio segundo','La barra toca el pecho sin rebotar. Antebrazos verticales.',1],['Empujá','Hacia arriba y un poco hacia atrás, sin trabar los codos de golpe. Exhalá.',.45]],
 modos:[
 {n:'Técnica correcta',d:'Codos en diagonal, glúteos apoyados y pausa abajo.'},
 {n:'Error: codos a 90 grados',d:'Carga mucho el hombro. Meté los codos hasta que apunten en diagonal hacia abajo.',codos:88},
 {n:'Error: rebotar la barra en el pecho',d:'Le quita trabajo al músculo y es peligroso. Bajá en 2 segundos y hacé una micropausa.',fases:[.3,.45,.02,.6],hunde:5},
 {n:'Error: levantar la cola del banco',d:'Carga la espalda baja. Glúteos pegados al banco y pies firmes contra el piso.',cola:30},
 {n:'Error: hombros adelantados',d:'Los hombros se despegan del banco al subir. Mantené los omóplatos juntos y abajo toda la serie.',suelto:14}]
},{
 id:'sentadilla-goblet',nombre:'Sentadilla goblet',grupo:'Piernas: cuádriceps y glúteos',series:3,rmin:8,rmax:15,desc:90,rir:2,suma:'a una mancuerna más pesada',tipo:'sentadilla',
 musculos:'Cuádriceps. Ayudan glúteo mayor, aductores y abdomen.',
 armado:'Sostené una mancuerna o pesa rusa en vertical contra el pecho, con las dos manos, como una copa. Pies al ancho de hombros con las puntas un poco hacia afuera. Codos hacia abajo, cerca del cuerpo.',
 seguridad:'Hacé la primera serie sin peso. Bajá solo hasta donde mantengas la espalda recta y los talones apoyados: la profundidad se gana de a poco.',
 molestia:'Fijate que sigan la línea de los pies y bajá menos, sin peso. Si el dolor sigue, pará y consultá.',zona:'la rodilla',
 vistas:[['3/4',-38,.2],['Lado',0,.06],['Frente',-90,.1]],giro:[-90,20],fases:[.8,2.1,.5,1.3],
 pasos:[['Preparate','Pecho erguido y mancuerna pegada al cuerpo. Tomá aire y contraé el abdomen.',0],['Bajá la cadera','Hacia atrás y abajo. Las rodillas siguen la línea de los pies.',.55],['Llegá al fondo','La cadera apenas por debajo de las rodillas, si tu movilidad lo permite. Talones apoyados.',1],['Subí','Empujá con toda la planta del pie. Exhalá al final del esfuerzo.',.45]],
 modos:[
 {n:'Técnica correcta',d:'Pecho erguido, talones apoyados y rodillas en línea con los pies.'},
 {n:'Error: rodillas hacia adentro',d:'Se ve mejor de frente. Empujá las rodillas hacia afuera, en línea con la punta del pie.',rodilla:-10},
 {n:'Error: dejar caer el pecho',d:'Carga la espalda baja. Mantené la mancuerna bien pegada al cuerpo.',pecho:62},
 {n:'Error: bajar muy poco',d:'Trabaja menos el músculo. Usá menos peso y bajá todo lo que puedas sin perder la forma.',prof:.5},
 {n:'Error: levantar los talones',d:'Perdés estabilidad. Repartí el peso en toda la planta del pie.',talon:17}]
}];
