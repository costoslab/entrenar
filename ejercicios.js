// Biblioteca de ejercicios animados. Para sumar uno se agrega otro bloque a esta lista.
// u = dirección del brazo, f = dirección del antebrazo: [adelante, arriba, afuera], en la mitad y al final del recorrido.
const EJERCICIOS=[{
 id:'face-pull',nombre:'Face pull',grupo:'Hombro y espalda alta',series:2,rmin:12,rmax:15,desc:60,rir:2,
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
},{
 id:'sentadilla-bulgara',nombre:'Sentadilla búlgara',grupo:'Piernas: cuádriceps y glúteos',series:2,rmin:8,rmax:12,desc:90,rir:'1 a 2',lado:' por pierna',suma:'el peso de las mancuernas',tipo:'bulgara',
 musculos:'Cuádriceps y glúteo mayor de la pierna de adelante. Ayudan isquiotibiales y abdomen.',
 armado:'De espaldas a un banco a la altura de la rodilla, apoyá encima el empeine de un pie. Adelantá el otro lo suficiente para que, abajo, la rodilla no se pase mucho de la punta. Una mancuerna en cada mano, a los lados. Una serie son las dos piernas: descansá 60 s al cambiar de pierna y 90 s al terminar la serie.',
 seguridad:'Es un ejercicio de nivel intermedio. Empezá sin peso, agarrado de algo firme o con un banco más bajo, hasta dominar el equilibrio. Arrancá siempre con la pierna más débil y repetí la misma cantidad con la otra.',
 molestia:'Revisá la distancia del pie de adelante y bajá menos. Si lo que molesta es el empeine sobre el banco, apoyá solo la punta del pie. Si el dolor sigue, pará y consultá.',zona:'la rodilla',
 vistas:[['3/4',-38,.2],['Lado',0,.06],['Frente',-90,.1]],giro:[-90,40],fases:[.8,2,.5,1.3],
 pasos:[['Encontrá el equilibrio','Pecho erguido, abdomen firme y el peso sobre el pie de adelante.',0],['Bajá derecho','Tomá aire y flexioná la rodilla de adelante. La cadera baja, no se va hacia adelante.',.55],['Muslo paralelo al piso','La rodilla de atrás queda cerca del piso, sin golpearlo.',1],['Subí con la de adelante','Empujá con toda la planta del pie y exhalá. Completá las reps y cambiá de pierna.',.45]],
 modos:[
 {n:'Técnica correcta',d:'Pecho erguido, bajada vertical y fuerza en la pierna de adelante.'},
 {n:'Error: pie muy cerca del banco',d:'La rodilla se va muy adelante y se carga más. Dá un paso más largo.',cerca:1},
 {n:'Error: inclinar mucho el tronco',d:'Carga la espalda baja y perdés equilibrio. Pecho arriba y bajá en vertical.',pecho:50},
 {n:'Error: empujar con la pierna de atrás',d:'La de atrás solo da equilibrio. Concentrá la fuerza en la de adelante.',atras:1}]
},{
 id:'remo-polea',nombre:'Remo en polea baja',grupo:'Espalda',series:3,rmin:8,rmax:12,desc:90,rir:2,tipo:'remo',
 musculos:'Dorsal ancho, trapecio medio y romboides. Ayudan el deltoides posterior y el bíceps.',
 armado:'Sentate frente a la polea baja con el agarre en V, palmas enfrentadas. Pies en las plataformas y rodillas apenas flexionadas. Para agarrar y soltar el peso, flexioná las rodillas en vez de redondear la espalda.',
 seguridad:'Elegí un peso que puedas frenar en la vuelta sin que te tire hacia adelante. Al terminar, acompañá el agarre hasta que las pesas apoyen.',
 molestia:'Bajá el peso y revisá que la espalda no se redondee. También podés probar un remo con el pecho apoyado. Si el dolor sigue, pará y consultá.',zona:'la espalda baja',
 vistas:[['3/4',42,.2],['Lado',0,.06],['Espalda',90,.12]],giro:[0,90],fases:[.7,1.2,.9,2.2],
 pasos:[['Sentate firme','Pecho erguido, abdomen firme y brazos estirados. Dejá que los hombros vayan un poco hacia adelante.',0],['Llevá los codos hacia atrás','Pasan cerca del cuerpo. Pensá en tirar con los codos, no con las manos. Exhalá.',.5],['Agarre al abdomen','Juntá los omóplatos un segundo, con los hombros lejos de las orejas.',1],['Volvé lento','Estirá los brazos en unos 2 segundos, sin que el peso te arrastre el tronco. Inhalá.',.4]],
 modos:[
 {n:'Técnica correcta',d:'Tronco casi quieto, codos cerca del cuerpo y agarre al abdomen.'},
 {n:'Error: hamacar el tronco',d:'El impulso le saca trabajo a la espalda. Bajá el peso y mové solo los brazos y los omóplatos.',tronco:[34,-20],fases:[.4,.7,.3,1]},
 {n:'Error: redondear la espalda',d:'Carga la zona baja. Sacá pecho y flexioná un poco más las rodillas.',curva:42},
 {n:'Error: encoger los hombros',d:'Trabaja de más el trapecio superior. Bajá los hombros antes de tirar.',encoge:15},
 {n:'Error: recorrido corto',d:'Los codos no pasan el tronco y los omóplatos no se juntan. Usá menos peso y llegá al abdomen.',corto:.5}]
},{
 id:'press-hombros',nombre:'Press de hombros con mancuernas',grupo:'Hombros',series:3,rmin:8,rmax:12,desc:90,rir:2,suma:'el peso de las mancuernas',tipo:'fig',pose:'hombros',centro:[14,168,1.08],piso:[-70,115,60],mus:{delt:1,triceps:.7},
 musculos:'Deltoides anterior y lateral. Ayudan el tríceps y el trapecio superior.',
 armado:'Sentate en un banco con el respaldo casi vertical, espalda apoyada y pies firmes. Mancuernas a la altura de las orejas, codos debajo de las manos y apenas adelante del cuerpo.',
 seguridad:'Subí las mancuernas apoyándolas primero en los muslos y ayudándote con las rodillas. Si no podés terminar una repetición, bajalas a los hombros, no las tires hacia atrás.',
 molestia:'Bajá el peso, girá las palmas para que se enfrenten y no bajes tanto. Si el dolor sigue, pará y consultá.',
 vistas:[['3/4',-42,.12],['Lado',0,.06],['Frente',-90,.06]],giro:[-90,20],fases:[.7,1.2,.4,2],
 pasos:[['Acomodate','Espalda contra el respaldo, abdomen firme y mancuernas a la altura de las orejas.',0],['Empujá hacia arriba','Las manos suben y se acercan un poco entre sí. Exhalá.',.5],['Brazos arriba','Casi extendidos, sin chocar las mancuernas ni trabar los codos.',1],['Bajá en 2 segundos','Frená el peso hasta la altura de las orejas. Inhalá.',.4]],
 modos:[{n:'Técnica correcta',d:'Espalda apoyada y codos apenas adelante del cuerpo.'},
 {n:'Error: arquear la espalda',d:'Carga la zona baja. Bajá el peso y apretá abdomen y glúteos.',arquea:1},
 {n:'Error: codos muy atrás',d:'Se ve mejor de lado. Incomoda el hombro: llevalos un poco adelante.',atras:1},
 {n:'Error: no terminar arriba',d:'Queda medio recorrido. Usá menos peso y extendé los brazos.',corto:.5}]
},{
 id:'triceps-polea',nombre:'Tríceps en polea',grupo:'Brazos: tríceps',series:2,rmin:10,rmax:15,desc:60,rir:2,tipo:'fig',pose:'triceps',centro:[50,175,1.08],piso:[-50,162,55],cab:115,mus:{triceps:1},
 musculos:'Tríceps.',
 armado:'Polea alta con barra corta. Parate cerca, con el tronco apenas inclinado, y agarrá con las palmas hacia abajo. Pegá los codos a los costados.',
 molestia:'Probá con la soga en lugar de la barra y bajá el peso. Si el dolor sigue, pará y consultá.',zona:'el codo o la muñeca',
 vistas:[['3/4',35,.1],['Lado',0,.05],['Espalda',80,.08]],giro:[0,90],fases:[.5,1,.7,1.8],
 pasos:[['Codos al cuerpo','Antebrazos arriba y hombros lejos de las orejas.',0],['Empujá hacia abajo','Se mueve solo el antebrazo. Exhalá.',.5],['Brazos extendidos','Apretá el tríceps un segundo.',1],['Volvé lento','Subí hasta que el antebrazo pase la horizontal, sin despegar los codos.',.4]],
 modos:[{n:'Técnica correcta',d:'Codos quietos al costado: solo se mueve el antebrazo.'},
 {n:'Error: mover los codos',d:'Ayudan los hombros y la espalda. Dejalos clavados al costado.',codos:1},
 {n:'Error: empujar con el cuerpo',d:'Te colgás de la barra. Bajá el peso y dejá el tronco quieto.',cuerpo:1},
 {n:'Error: no extender del todo',d:'Se pierde la parte final. Usá menos peso y estirá los brazos.',corto:.55}]
},{
 id:'gemelos',nombre:'Elevación de talones',grupo:'Piernas: gemelos',series:3,rmin:10,rmax:15,desc:60,rir:2,tipo:'fig',pose:'gemelos',centro:[14,180,1.06],piso:[-50,85,60],mus:{gemelo:1},
 musculos:'Gemelos y sóleo.',
 armado:'Apoyá la mitad delantera de los pies en un escalón firme, con los talones en el aire. Agarrate de algo con una mano y sostené una mancuerna en la otra. Cambiá la mancuerna de mano en cada serie. También sirve la máquina de gemelos.',
 molestia:'Hacelo en el piso, sin escalón y sin peso. Si el dolor sigue, pará y consultá.',zona:'el tendón de Aquiles',
 vistas:[['3/4',40,.12],['Lado',0,.05],['Espalda',88,.08]],giro:[0,90],fases:[.7,1,1,2],
 pasos:[['Talones abajo','Por debajo del escalón, hasta sentir que se estira la pantorrilla.',0],['Subí derecho','Empujá con la base de los dedos, sin doblar las rodillas. Exhalá.',.5],['Bien arriba','Aguantá un segundo en puntas de pie.',1],['Bajá en 2 segundos','Controlá hasta volver a sentir el estiramiento.',.4]],
 modos:[{n:'Técnica correcta',d:'Recorrido completo, pausa arriba y rodillas casi extendidas.'},
 {n:'Error: rebotar',d:'Trabaja el envión y no el músculo. Pausa arriba y bajada lenta.',fases:[.05,.35,.03,.35]},
 {n:'Error: recorrido corto',d:'Bajá el talón por debajo del escalón y subí hasta la punta.',corto:1},
 {n:'Error: doblar las rodillas',d:'El impulso sale de los muslos. Dejalas casi extendidas y quietas.',rodilla:1}]
},{
 id:'peso-muerto-rumano',nombre:'Peso muerto rumano',grupo:'Piernas: isquiotibiales y glúteos',series:3,rmin:8,rmax:12,desc:90,rir:2,suma:'el peso de las mancuernas',tipo:'fig',pose:'rumano',centro:[12,172,1.1],piso:[-85,110,60],mus:{isquio:1,gluteo:1,lumbar:.6},
 musculos:'Isquiotibiales y glúteo mayor. La espalda baja trabaja para sostener la posición.',
 armado:'De pie, pies al ancho de la cadera y una mancuerna en cada mano, delante de los muslos. Rodillas apenas flexionadas: ese ángulo casi no cambia.',
 seguridad:'Aprendelo con muy poco peso y pedile al profe que te mire de costado. Bajá solo hasta donde la espalda siga recta: para muchos es a mitad de la canilla.',
 molestia:'Pará la serie. Volvé con menos peso y menos recorrido, y solo si no molesta. Si el dolor sigue o baja por la pierna, consultá.',zona:'la espalda baja',
 vistas:[['3/4',35,.12],['Lado',0,.05],['Frente',-70,.1]],giro:[-90,90],fases:[.7,2.2,.4,1.4],
 pasos:[['Parate firme','Pecho erguido, abdomen firme y hombros atrás. Tomá aire.',0],['Cadera hacia atrás','Como si cerraras una puerta con la cola. Las mancuernas bajan pegadas a las piernas.',.55],['Sentí el estiramiento','Atrás del muslo, con la espalda recta y el cuello alineado.',1],['Subí con la cadera','Empujá el piso y llevá la cadera hacia adelante. Exhalá.',.45]],
 modos:[{n:'Técnica correcta',d:'La cadera va hacia atrás, la espalda queda recta y el peso va cerca de las piernas.'},
 {n:'Error: redondear la espalda',d:'Es el más riesgoso. Bajá menos, sacá pecho y usá menos peso.',cur:68},
 {n:'Error: alejar las mancuernas',d:'Multiplica la carga en la espalda baja. Tienen que rozar las piernas.',lejos:1},
 {n:'Error: hacerlo sentadilla',d:'Las rodillas se doblan de más. Mandá la cadera hacia atrás, no hacia abajo.',sentado:1}]
},{
 id:'banco-romano',nombre:'Extensión de cadera en banco romano',grupo:'Piernas: isquiotibiales y glúteos',series:3,rmin:10,rmax:15,desc:90,rir:2,suma:'el peso: abrazá un disco contra el pecho',tipo:'fig',pose:'romano',centro:[0,145,1.08],piso:[-150,125,60],mus:{isquio:1,gluteo:1,lumbar:.6},
 musculos:'Isquiotibiales y glúteo mayor. La espalda baja trabaja para sostener la posición. Son los mismos que en el peso muerto rumano, pero sin peso en las manos.',
 armado:'También se llama banco de hiperextensiones o de lumbares, a 45 grados. Regulá la almohadilla para que quede justo debajo del pliegue de la cadera: si queda más arriba, no te deja doblarte. Talones trabados, rodillas casi estiradas y brazos cruzados sobre el pecho.',
 seguridad:'Empezá sin peso y dejá vacía la casilla de kilos. Subí y bajá lento. Si te mareás al tener la cabeza abajo, bajá menos o pará.',
 molestia:'Bajá menos y no pases de la línea recta arriba. Si el dolor sigue o baja por la pierna, pará y consultá.',zona:'la espalda baja',
 vistas:[['3/4',35,.12],['Lado',0,.05],['Atrás',70,.1]],giro:[-60,85],fases:[.4,1.4,.8,2.2],
 pasos:[['Cuerpo en línea','De la cabeza a los talones, con el abdomen firme.',1],['Bajá doblando la cadera','La espalda sigue recta. Inhalá.',.45],['Sentí el estiramiento','Atrás del muslo. Bajá solo hasta donde la espalda siga recta.',0],['Subí apretando los glúteos','Empujá la cadera contra la almohadilla y frená en la línea. Exhalá.',.6]],
 modos:[{n:'Técnica correcta',d:'Se dobla la cadera, no la espalda, y arriba frenás en línea recta.'},
 {n:'Error: pasarse arriba',d:'Arquearte carga la espalda baja y no suma nada. Frená en la línea.',pasa:1},
 {n:'Error: redondear la espalda',d:'Trabaja la espalda en lugar de los glúteos. Sacá pecho y bajá menos.',redonda:62},
 {n:'Error: subir con envión',d:'Dos segundos para bajar y una subida pareja, sin rebotar abajo.',fases:[.05,.45,.05,.5]}]
},{
 id:'jalon-pecho',nombre:'Jalón al pecho',grupo:'Espalda',series:3,rmin:8,rmax:12,desc:90,rir:2,tipo:'fig',pose:'jalon',centro:[42,178,1.06],piso:[-55,150,60],cab:40,mus:{dorsal:1,trapecio:.6,biceps:.6},
 musculos:'Dorsal ancho. Ayudan el trapecio medio e inferior, los romboides y el bíceps.',
 armado:'Ajustá el rodillo para que te trabe los muslos. Agarrá la barra un poco más ancho que los hombros, con las palmas hacia adelante, y sentate con los brazos estirados.',
 seguridad:'No sueltes la barra arriba: levantate con ella hasta que las pesas apoyen.',
 molestia:'Probá un agarre más cerrado o con las palmas enfrentadas, y menos peso. Si el dolor sigue, pará y consultá.',
 vistas:[['3/4',42,.1],['Lado',0,.05],['Espalda',90,.06]],giro:[0,90],fases:[.7,1.2,.8,2.2],
 pasos:[['Brazos estirados','Muslos trabados, pecho erguido y abdomen firme.',0],['Bajá los hombros y tirá','Llevá los codos hacia abajo, a los bolsillos. Exhalá.',.5],['Barra a la parte alta del pecho','Tronco apenas inclinado hacia atrás. Apretá un segundo.',1],['Volvé lento','Dejá subir la barra en 2 segundos hasta estirar los brazos. Inhalá.',.4]],
 modos:[{n:'Técnica correcta',d:'Barra a la parte alta del pecho, codos hacia abajo y tronco casi quieto.'},
 {n:'Error: hamacarse hacia atrás',d:'Tira el peso del cuerpo. Bajá la carga y dejá el tronco quieto.',hamaca:1,fases:[.4,.7,.3,1]},
 {n:'Error: bajar la barra a la nuca',d:'Fuerza el hombro y el cuello sin ninguna ventaja. Siempre por delante.',nuca:1},
 {n:'Error: recorrido corto',d:'La barra queda a la altura de la cara. Usá menos peso y llevala al pecho.',corto:.55}]
},{
 id:'camilla-isquios',nombre:'Camilla de isquiotibiales',grupo:'Piernas: isquiotibiales',series:3,rmin:10,rmax:15,desc:75,rir:2,tipo:'fig',pose:'camilla',centro:[-2,82,1.06],piso:[-175,175,55],mus:{isquio:1,gemelo:.4},
 musculos:'Isquiotibiales. Ayudan los gemelos.',
 armado:'Acostate boca abajo con las rodillas justo afuera del borde, alineadas con el eje de la máquina. El rodillo va apenas arriba de los talones. Agarrate de las manijas. Si en tu gimnasio es sentado, vale igual.',
 molestia:'Revisá que la rodilla esté alineada con el eje y bajá el peso. Si el dolor sigue, pará y consultá.',zona:'la rodilla',
 vistas:[['3/4',28,.3],['Lado',0,.06],['Arriba',0,1]],giro:[-20,55],fases:[.6,1.1,.8,2.2],
 pasos:[['Acomodate','Cadera apoyada, abdomen firme y piernas casi estiradas.',0],['Llevá los talones a la cola','Sin despegar la cadera. Exhalá.',.5],['Apretá arriba','Un segundo, con la cadera pegada a la camilla.',1],['Bajá en 2 segundos','Frená el peso: esta parte vale tanto como subir.',.4]],
 modos:[{n:'Técnica correcta',d:'Cadera apoyada, recorrido completo y bajada lenta.'},
 {n:'Error: levantar la cola',d:'Carga la espalda baja. Bajá el peso y apretá la cadera contra la camilla.',cola:26},
 {n:'Error: soltar de golpe',d:'Perdés la mitad del ejercicio. Contá dos segundos al bajar.',fases:[.2,.9,.1,.3]},
 {n:'Error: recorrido corto',d:'Usá menos peso y llevá los talones lo más cerca posible de la cola.',corto:.5}]
},{
 id:'biceps',nombre:'Bíceps con mancuernas',grupo:'Brazos: bíceps',series:2,rmin:10,rmax:15,desc:60,rir:2,suma:'el peso de las mancuernas',tipo:'fig',pose:'biceps',centro:[14,172,1.1],piso:[-60,90,60],mus:{biceps:1},
 musculos:'Bíceps y braquial. Ayuda el antebrazo.',
 armado:'De pie, una mancuerna en cada mano, palmas hacia adelante y codos al costado del cuerpo.',
 molestia:'Probá con las palmas enfrentadas, tipo martillo, y menos peso. Si el dolor sigue, pará y consultá.',zona:'el codo o la muñeca',
 vistas:[['3/4',-40,.1],['Lado',0,.05],['Frente',-90,.06]],giro:[-90,20],fases:[.6,1.1,.6,2],
 pasos:[['Brazos estirados','Hombros atrás, abdomen firme y codos al costado.',0],['Subí doblando el codo','El brazo queda quieto. Exhalá.',.5],['Apretá arriba','Un segundo, sin adelantar los codos.',1],['Bajá en 2 segundos','Hasta estirar el brazo por completo. Inhalá.',.4]],
 modos:[{n:'Técnica correcta',d:'Codos quietos, tronco quieto y bajada lenta.'},
 {n:'Error: hamacar el cuerpo',d:'Si necesitás envión, es mucho peso. Apoyá la espalda en una pared para probar.',cuerpo:1,fases:[.3,.7,.2,.8]},
 {n:'Error: adelantar los codos',d:'Trabaja el hombro y el bíceps descansa arriba. Dejalos al costado.',codos:1},
 {n:'Error: no bajar del todo',d:'Estirá el brazo en cada repetición, aunque tengas que usar menos peso.',corto:.6}]
},{
 id:'plancha',sp:true,nombre:'Plancha',grupo:'Abdomen',series:2,rmin:20,rmax:40,desc:60,seg:true,suma:'la dificultad: levantá un pie unos segundos, alternando',tipo:'fig',pose:'plancha',centro:[2,70,1.02],piso:[-185,195,60],mus:{abdomen:1,gluteo:.5,delt:.3},
 musculos:'Abdomen y zona media. Ayudan glúteos y hombros.',
 armado:'Boca abajo, apoyado en los antebrazos y las puntas de los pies. Codos justo debajo de los hombros. Anotá los segundos que aguantaste.',
 seguridad:'La serie termina cuando se cae la cadera, no cuando se acaba el tiempo. No aguantes la respiración.',
 molestia:'Apoyá las rodillas o hacela con los antebrazos sobre un banco. Si el dolor sigue, pará y consultá.',zona:'la espalda baja',
 vistas:[['Lado',0,.05],['3/4',28,.25],['Arriba',0,1]],giro:[-35,50],fases:[.4,1.2,2.4,1.2],
 pasos:[['Ubicá los codos','Debajo de los hombros, con los antebrazos paralelos.',0],['Armá la tabla','Apretá glúteos y abdomen, como si te fueran a pegar en la panza.',.6],['Aguantá respirando','Una línea recta de la cabeza a los talones.',1],['Cortá a tiempo','Cuando la cadera empieza a caer, apoyá las rodillas y descansá.',.3]],
 modos:[{n:'Técnica correcta',d:'Línea recta de cabeza a talones, respirando normal.'},
 {n:'Error: dejar caer la cadera',d:'Carga la espalda baja. Apretá glúteos o cortá la serie.',dy:-24},
 {n:'Error: levantar la cola',d:'Queda más fácil y el abdomen trabaja menos. Bajá la cadera hasta la línea.',dy:42},
 {n:'Error: colgar la cabeza',d:'Tensiona el cuello. Mirá el piso, apenas adelante de las manos.',cuello:1}]
},{
 id:'crunch',nombre:'Crunch',grupo:'Abdomen: parte media y alta',series:2,rmin:12,rmax:20,desc:45,rir:2,suma:'la dificultad: sostené un disco liviano sobre el pecho',tipo:'fig',pose:'crunch',centro:[-20,62,1.2],piso:[-180,140,60],mus:{abdomen:1},
 musculos:'Recto abdominal, con más trabajo en la parte media y alta.',
 armado:'Boca arriba, rodillas dobladas y pies apoyados. Las yemas de los dedos tocan los costados de la cabeza, sin entrelazarlas atrás. Si es sin peso, dejá vacía la casilla de kilos.',
 molestia:'Cruzá los brazos sobre el pecho y subí menos. Si el dolor sigue, pará y consultá.',zona:'el cuello',
 vistas:[['3/4',-28,.3],['Lado',0,.06],['Arriba',0,1]],giro:[-50,40],fases:[.5,1.1,.8,1.8],
 pasos:[['Zona baja apoyada','Espalda baja contra el piso y mentón separado del pecho.',0],['Enrollá el tronco','Acercá las costillas a la cadera. Exhalá.',.5],['Omóplatos en el aire','Subí solo hasta ahí y apretá un segundo.',1],['Bajá lento','Vértebra por vértebra, sin dejarte caer. Inhalá.',.4]],
 modos:[{n:'Técnica correcta',d:'Se despegan solo los omóplatos. La espalda baja queda apoyada.'},
 {n:'Error: tirar del cuello',d:'La cabeza se dobla y el abdomen trabaja menos. Mirá al techo y aflojá las manos.',cuello:1},
 {n:'Error: sentarse del todo',d:'Terminan trabajando los flexores de la cadera. Subí menos y apretá más.',sube:1},
 {n:'Error: hacerlo con envión',d:'Muchas y rápidas rinden poco. Pausa arriba y bajada lenta.',fases:[.05,.35,.02,.35]}]
},{
 id:'encogimiento-inverso',sp:true,nombre:'Encogimiento inverso',grupo:'Abdomen: parte baja',series:2,rmin:8,rmax:15,desc:45,rir:2,suma:'la dificultad: bajá más lento, en 4 segundos',tipo:'fig',pose:'inverso',centro:[-40,72,1.2],piso:[-180,105,60],mus:{abdomen:1},
 musculos:'Recto abdominal, con más énfasis en la parte baja. Ayudan los flexores de la cadera.',
 armado:'Boca arriba, brazos al costado con las palmas en el piso. Muslos en vertical y rodillas a 90 grados.',
 molestia:'Hacé menos recorrido y no bajes los pies más allá de la posición inicial. Si el dolor sigue, pará y consultá.',zona:'la espalda baja',
 vistas:[['3/4',-28,.25],['Lado',0,.06],['Arriba',0,1]],giro:[-50,40],fases:[.5,1.1,.6,2],
 pasos:[['Muslos en vertical','Espalda baja apoyada y abdomen firme.',0],['Enrollá la cadera','Llevá las rodillas hacia el pecho. Exhalá.',.5],['La cola se despega','Unos centímetros alcanzan. Apretá un segundo.',1],['Bajá en 2 segundos','Apoyá la cola despacio y frená con los muslos en vertical. Inhalá.',.4]],
 modos:[{n:'Técnica correcta',d:'La cadera se enrolla y la cola se despega apenas del piso.'},
 {n:'Error: revolear las piernas',d:'Sube el envión, no el abdomen. Arrancá quieto en cada repetición.',envion:1,fases:[.05,.45,.05,.5]},
 {n:'Error: mover solo las piernas',d:'Si la cola no se despega, trabaja sobre todo la cadera. Enrollá la pelvis.',solo:1},
 {n:'Error: bajar de más y arquear',d:'La espalda baja se despega del piso. Frená con los muslos en vertical.',bajo:1}]
},{
 id:'piernas-obstaculo',sp:true,nombre:'Piernas sobre obstáculo, de costado',grupo:'Abdomen: oblicuos',series:2,rmin:8,rmax:12,desc:45,rir:2,lado:' por lado',suma:'la dificultad: usá un obstáculo un poco más alto',tipo:'fig',pose:'obstaculo',mini:.5,centro:[172,62,.94],piso:[-24,366,118],mus:{oblicuo:1,abdomen:.7},
 musculos:'Oblicuos y recto abdominal. También trabajan bastante los flexores de la cadera y el costado del glúteo.',
 armado:'Acostado de costado, piernas juntas y estiradas. El brazo de abajo va estirado hacia adelante, apoyado en el piso, y la mano de arriba detrás de la cabeza. Poné una mancuerna parada a la altura de las pantorrillas. Una repetición es ida y vuelta.',
 seguridad:'Empezá con un obstáculo bajo y blando, como una toalla enrollada. Pasá a la mancuerna cuando no lo toques nunca, así no te golpeás los tobillos.',
 molestia:'Doblá un poco las rodillas y usá un obstáculo más bajo. Si el dolor sigue, pará y consultá.',zona:'la espalda baja o la cadera',
 vistas:[['3/4',-28,.32],['Frente',0,.1],['Arriba',0,1]],giro:[-45,45],fases:[.4,1.3,.4,1.3],
 pasos:[['Piernas adelante del obstáculo','Juntas y estiradas, con el abdomen firme.',0],['Levantá las dos juntas','Pasalas por arriba, sin separarlas. Exhalá.',.5],['Bajá del otro lado','Tocá apenas el piso, sin descansar el peso.',1],['Volvé por arriba','El mismo arco, a la misma velocidad. Inhalá al bajar.',.6]],
 modos:[{n:'Técnica correcta',d:'Piernas juntas en arco y tronco quieto, de costado.'},
 {n:'Error: rodar el tronco',d:'Si el pecho se abre hacia el techo, los oblicuos trabajan menos. Dejá un hombro arriba del otro.',gira:1},
 {n:'Error: levantar poco',d:'Las piernas chocan el obstáculo. Bajá la altura del obstáculo antes que perder el arco.',bajo:1},
 {n:'Error: revolear las piernas',d:'Con envión trabaja la inercia. Frená la bajada de cada lado.',fases:[.03,.4,.03,.4]}]
},{
 id:'plancha-lateral',sp:true,nombre:'Plancha lateral',grupo:'Abdomen: oblicuos',series:2,rmin:15,rmax:30,desc:45,seg:true,lado:' por lado',suma:'la dificultad: levantá la pierna de arriba',tipo:'fig',pose:'lateral',centro:[172,72,1.02],piso:[-20,364,66],mus:{oblicuo:1,delt:.3},
 musculos:'Oblicuos y zona media. Ayudan el glúteo medio y el hombro de apoyo.',
 armado:'De costado, apoyado en un antebrazo, con el codo justo debajo del hombro y los pies uno sobre el otro. Una serie son los dos lados: anotá los segundos del lado que menos aguantó.',
 seguridad:'Empezá por el lado más débil y hacé el mismo tiempo con el otro. No aguantes la respiración.',
 molestia:'Hacela con las rodillas apoyadas y dobladas. Si el dolor sigue, pará y consultá.',
 vistas:[['Frente',0,.08],['3/4',-28,.22],['Arriba',0,1]],giro:[-45,45],fases:[.5,1.1,2.4,1.1],
 pasos:[['Ubicá el codo','Debajo del hombro, con el antebrazo hacia adelante.',0],['Levantá la cadera','Empujá el piso con el antebrazo y apretá el costado.',.6],['Aguantá respirando','Una línea recta de los pies a la cabeza.',1],['Cortá a tiempo','Cuando la cadera empieza a caer, bajá y cambiá de lado.',.3]],
 modos:[{n:'Técnica correcta',d:'Línea recta de pies a cabeza, cadera arriba y pecho al frente.'},
 {n:'Error: dejar caer la cadera',d:'El oblicuo deja de sostener. Subila o cortá la serie.',cae:1},
 {n:'Error: girar el pecho al piso',d:'Se vuelve una plancha común. Un hombro va justo arriba del otro.',gira:1},
 {n:'Error: codo lejos del hombro',d:'Carga el hombro de más. Acercalo hasta que quede justo debajo.',lejos:1}]
},{
 id:'press-inclinado',nombre:'Press inclinado con mancuernas',grupo:'Pecho: parte alta',series:3,rmin:8,rmax:12,desc:90,rir:2,suma:'el peso de las mancuernas',tipo:'fig',pose:'inclinado',centro:[-30,125,1.15],piso:[-140,120,60],mus:{pecto:1,delt:.8,triceps:.6},
 musculos:'Pectoral mayor, con más trabajo en la parte alta. Ayudan el deltoides anterior y el tríceps.',
 armado:'Banco inclinado a unos 30 grados: si lo ponés más vertical, trabaja más el hombro. Pies firmes, omóplatos juntos y una mancuerna en cada mano a los costados del pecho.',
 seguridad:'Subí las mancuernas apoyándolas en los muslos y ayudándote con las rodillas. Si no podés terminar, bajalas al pecho y después a los muslos.',
 molestia:'Bajá la inclinación, acercá más los codos al cuerpo y usá menos peso. Si el dolor sigue, pará y consultá.',
 vistas:[['3/4',-38,.2],['Lado',0,.06],['Arriba',0,1]],giro:[-80,25],fases:[.6,1.2,.4,2.2],
 pasos:[['Mancuernas al costado del pecho','Codos en diagonal, ni pegados ni abiertos del todo. Inhalá.',0],['Empujá hacia arriba','Las manos suben y se acercan un poco. Exhalá.',.5],['Brazos arriba','Sobre los hombros, sin chocar las mancuernas.',1],['Bajá en 2 segundos','Hasta sentir el estiramiento en el pecho.',.4]],
 modos:[{n:'Técnica correcta',d:'Codos en diagonal, omóplatos juntos y cola apoyada.'},
 {n:'Error: codos muy abiertos',d:'Se ve mejor desde arriba. Carga el hombro: acercalos en diagonal.',abre:1},
 {n:'Error: despegar la cola',d:'Lo convertís en press plano y arqueás la espalda. Bajá el peso.',cola:1},
 {n:'Error: recorrido corto',d:'Usá menos peso y extendé los brazos en cada repetición.',corto:.55}]
},{
 id:'vuelos-laterales',nombre:'Vuelos laterales',grupo:'Hombros',series:2,rmin:12,rmax:15,desc:60,rir:2,suma:'el peso de las mancuernas, de a poco',tipo:'fig',pose:'vuelos',centro:[4,175,1.06],piso:[-60,70,75],mus:{delt:1,trapecio:.3},
 musculos:'Deltoides lateral. Ayuda el trapecio.',
 armado:'De pie, una mancuerna liviana en cada mano, a los costados. Codos apenas flexionados y tronco un poquito inclinado hacia adelante.',
 molestia:'Subí un poco menos y llevá los brazos algo hacia adelante. Si el dolor sigue, pará y consultá.',
 vistas:[['Frente',-90,.06],['3/4',-45,.1],['Lado',0,.05]],giro:[-90,20],fases:[.5,1.1,.5,2],
 pasos:[['Brazos al costado','Hombros lejos de las orejas y abdomen firme.',0],['Abrí los brazos','Guiá el movimiento con los codos. Exhalá.',.5],['A la altura del hombro','Pausa corta, sin subir más.',1],['Bajá en 2 segundos','Frená el peso, no lo dejes caer. Inhalá.',.4]],
 modos:[{n:'Técnica correcta',d:'Brazos hasta la altura del hombro y tronco quieto.'},
 {n:'Error: subir de más',d:'Pasando el hombro trabaja más el trapecio. Frená en la línea.',alto:1},
 {n:'Error: hamacar el cuerpo',d:'Se ve mejor de lado. Si necesitás envión, es mucho peso.',cuerpo:1,fases:[.2,.6,.1,.7]},
 {n:'Error: encoger los hombros',d:'Bajá los hombros antes de empezar y mantenelos ahí.',encoge:1}]
},{
 id:'aductores-cajones',nombre:'Aductores con pesa rusa en cajones',grupo:'Piernas: aductores y glúteos',series:3,rmin:8,rmax:12,desc:90,rir:2,suma:'a una pesa rusa más pesada',tipo:'fig',pose:'aductores',centro:[0,185,1],piso:[-60,75,95],mus:{aductor:1,gluteo:.8,cuad:.6},
 musculos:'Aductores, glúteo mayor y cuádriceps.',
 armado:'Un pie en cada cajón, bien separados y con las puntas hacia afuera. La pesa rusa cuelga entre las piernas, con los brazos estirados. Los cajones dejan que la pesa baje más que los pies.',
 seguridad:'Usá cajones bajos, firmes, iguales y que no patinen: probalos antes sin peso. Aprendelo primero en el piso y subí a los cajones cuando te salga parejo. Que alguien te alcance la pesa la primera vez.',
 molestia:'Bajá menos y juntá un poco los pies. Si sentís un tirón en la ingle, pará la serie. Si el dolor sigue, consultá.',zona:'la ingle o la rodilla',
 vistas:[['Frente',-90,.1],['3/4',-45,.18],['Lado',0,.06]],giro:[-90,20],fases:[.7,2.2,.5,1.4],
 pasos:[['Encontrá el equilibrio','Pies enteros apoyados, pecho erguido y abdomen firme. Tomá aire.',0],['Bajá entre los cajones','Las rodillas se abren hacia las puntas de los pies.',.55],['Muslos casi paralelos','Bajá solo hasta donde la espalda siga recta.',1],['Subí apretando','Empujá con toda la planta y juntá los muslos. Exhalá.',.45]],
 modos:[{n:'Técnica correcta',d:'Rodillas hacia afuera, espalda recta y bajada lenta.'},
 {n:'Error: rodillas hacia adentro',d:'Se ve mejor de frente. Empujalas hacia la punta de los pies.',mete:1},
 {n:'Error: redondear la espalda',d:'Se ve mejor de lado. Bajá menos y sacá pecho.',cur:55},
 {n:'Error: caer de golpe',d:'Estira el aductor de un tirón. Contá dos segundos al bajar.',fases:[.3,.45,.05,.8]}]
},{
 id:'estocadas',nombre:'Estocadas hacia atrás',grupo:'Piernas: cuádriceps y glúteos',series:3,rmin:8,rmax:12,desc:90,rir:2,lado:' por pierna',suma:'el peso de las mancuernas',tipo:'fig',pose:'estocadas',centro:[-30,170,1.08],piso:[-165,75,60],mus:{cuad:1,gluteo:.9,isquio:.4},
 musculos:'Cuádriceps y glúteo mayor de la pierna de adelante. Ayudan isquiotibiales y aductores.',
 armado:'De pie, una mancuerna en cada mano. El paso va hacia atrás, que suele ser más amable con la rodilla que hacia adelante. Una serie son las dos piernas.',
 seguridad:'Hacé la primera serie sin peso. Separá los pies al ancho de la cadera, como sobre dos rieles, para no perder el equilibrio.',
 molestia:'Hacé el paso más largo y bajá menos. Si el dolor sigue, pará y consultá.',zona:'la rodilla',
 vistas:[['3/4',-38,.2],['Lado',0,.06],['Frente',-90,.1]],giro:[-90,40],fases:[.6,1.6,.4,1.2],
 pasos:[['Parate firme','Pecho erguido y peso sobre la pierna que queda adelante.',0],['Paso largo hacia atrás','Apoyá la punta del pie y bajá derecho. Inhalá.',.55],['Rodilla cerca del piso','Muslo de adelante paralelo al piso, talón apoyado.',1],['Volvé con la de adelante','Empujá con toda la planta. Exhalá.',.45]],
 modos:[{n:'Técnica correcta',d:'Paso largo, bajada vertical y fuerza en la pierna de adelante.'},
 {n:'Error: paso corto',d:'La rodilla se va muy adelante. Alargá el paso.',corto:1},
 {n:'Error: inclinar mucho el tronco',d:'Carga la espalda baja y perdés equilibrio. Pecho arriba.',pecho:1},
 {n:'Error: rodilla hacia adentro',d:'Se ve mejor de frente. Llevala en línea con la punta del pie.',mete:1}]
},{
 id:'fondos',nombre:'Fondos en paralelas',grupo:'Pecho y tríceps',series:3,rmin:6,rmax:12,desc:90,rir:2,suma:'la dificultad: menos ayuda, o peso agregado',tipo:'fig',pose:'fondos',centro:[-8,185,1.06],piso:[-85,85,60],mus:{triceps:1,pecto:.9,delt:.5},
 musculos:'Tríceps, pectoral y deltoides anterior.',
 armado:'Manos en las paralelas, brazos extendidos y hombros lejos de las orejas. Rodillas dobladas y tronco apenas inclinado. En kilos anotá solo el peso agregado.',
 seguridad:'Es exigente para el hombro. Si no te salen 6 limpios, usá la máquina asistida o una banda elástica. No bajes más que el codo a 90 grados.',
 molestia:'No lo fuerces: cambialo por press inclinado o tríceps en polea. Si el dolor sigue, consultá.',
 vistas:[['3/4',-38,.12],['Lado',0,.05],['Espalda',80,.08]],giro:[-90,90],fases:[.6,2,.3,1.2],
 pasos:[['Brazos extendidos','Hombros abajo, abdomen firme y cuerpo quieto.',0],['Bajá controlado','Los codos van hacia atrás, no hacia afuera. Inhalá.',.55],['Codos a 90 grados','El hombro no baja más que el codo.',1],['Empujá','Hasta extender los brazos, sin balancearte. Exhalá.',.45]],
 modos:[{n:'Técnica correcta',d:'Codos hacia atrás, hombros abajo y profundidad controlada.'},
 {n:'Error: bajar demasiado',d:'Fuerza la parte de adelante del hombro. Frená con el codo a 90 grados.',hondo:1},
 {n:'Error: hombros en las orejas',d:'Empujá las barras hacia abajo y alargá el cuello antes de empezar.',encoge:1},
 {n:'Error: abrir los codos',d:'Se ve mejor de atrás. Llevalos hacia atrás, cerca del cuerpo.',abre:1}]
},{
 id:'mov-gato',nombre:'Gato y camello',grupo:'Movilidad: columna',series:1,rmin:8,rmax:10,desc:0,cal:true,sp:true,tipo:'fig',pose:'gato',centro:[-20,75,1.2],piso:[-165,130,60],mus:{lumbar:.7,trapecio:.5,abdomen:.7},
 musculos:'Moviliza toda la columna y despierta el abdomen.',
 armado:'En cuatro apoyos: manos debajo de los hombros y rodillas debajo de la cadera.',
 molestia:'Hacé el movimiento más chico. Si el dolor sigue, pará y consultá.',zona:'la espalda',
 vistas:[['3/4',-30,.2],['Lado',0,.06],['Arriba',0,1]],giro:[-50,50],fases:[.6,2,.6,2],
 pasos:[['Hundí la panza','Pecho y mirada hacia adelante. Inhalá.',0],['Pasá despacio','Vértebra por vértebra, empezando por la cadera.',.5],['Redondeá la espalda','Empujá el piso y llevá el mentón al pecho. Exhalá.',1],['Volvé sin apuro','Una repetición es ida y vuelta.',.5]],
 modos:[{n:'Técnica correcta',d:'Se mueve toda la columna, lento y con la respiración.'},
 {n:'Error: mover solo el cuello',d:'Arrancá desde la cadera y que la cabeza acompañe al final.',cuello:1},
 {n:'Error: hacerlo rápido',d:'Es movilidad, no fuerza. Dos segundos de ida y dos de vuelta.',fases:[.05,.4,.05,.4]}]
},{
 id:'mov-cadera',nombre:'Balanceo de cadera de rodillas',grupo:'Movilidad: cadera',series:1,rmin:8,rmax:10,desc:0,cal:true,sp:true,lado:' por lado',tipo:'fig',pose:'flexor',centro:[-30,130,1.15],piso:[-160,95,60],mus:{cuad:1,abdomen:.4},
 musculos:'Estira la parte de adelante de la cadera y del muslo de la pierna de atrás.',
 armado:'Una rodilla en el piso, sobre algo blando, y el otro pie adelante. Manos en la cintura y glúteo de atrás apretado.',
 molestia:'Doblá la colchoneta para apoyarla mejor y avanzá menos. Si el dolor sigue, pará y consultá.',zona:'la rodilla',
 vistas:[['3/4',-35,.15],['Lado',0,.06],['Atrás',40,.15]],giro:[-60,60],fases:[.5,1.5,1.2,1.5],
 pasos:[['Tronco derecho','Apretá el glúteo de la pierna de atrás.',0],['Llevá la cadera adelante','Todo el tronco avanza junto.',.5],['Sentí el estiramiento','Adelante de la cadera de atrás. Respirá.',1],['Volvé','Y repetí. Después cambiá de pierna.',.5]],
 modos:[{n:'Técnica correcta',d:'Glúteo apretado y tronco vertical: avanza la cadera.'},
 {n:'Error: arquear la espalda',d:'Se mueve la zona baja y no la cadera. Apretá glúteo y abdomen.',arquea:1},
 {n:'Error: inclinarse hacia adelante',d:'Se pierde el estiramiento. Mantené el pecho arriba.',pecho:1}]
},{
 id:'mov-hombros',nombre:'Deslizamiento de brazos en la pared',grupo:'Movilidad: hombros',series:1,rmin:8,rmax:10,desc:0,cal:true,sp:true,tipo:'fig',pose:'pared',centro:[-4,195,.98],piso:[-40,60,95],mus:{delt:.8,trapecio:.6},
 musculos:'Moviliza hombros y omóplatos. Trabajan suave el trapecio inferior y el deltoides.',
 armado:'De espaldas a una pared, con cola, espalda y cabeza apoyadas. Brazos en forma de W, con el dorso de las manos contra la pared.',
 molestia:'Subí solo hasta donde no moleste. Si el dolor sigue, pará y consultá.',
 vistas:[['Frente',-90,.05],['3/4',-45,.08],['Lado',0,.05]],giro:[-90,10],fases:[.6,1.8,.5,1.8],
 pasos:[['Brazos en W','Codos y manos contra la pared, abdomen firme.',0],['Deslizá hacia arriba','Sin despegar las manos. Exhalá.',.5],['Brazos casi estirados','Llegá hasta donde puedas sin arquearte.',1],['Bajá despacio','Llevá los codos hacia las costillas.',.5]],
 modos:[{n:'Técnica correcta',d:'Manos y espalda pegadas a la pared todo el recorrido.'},
 {n:'Error: arquear la espalda',d:'Se ve mejor de lado. Metés la espalda para ganar altura: subí menos.',arquea:1},
 {n:'Error: despegar las manos',d:'Se ve mejor de lado. Frená donde todavía tocan la pared.',despega:1},
 {n:'Error: encoger los hombros',d:'Mantenelos lejos de las orejas.',encoge:1}]
},{
 id:'serrucho',nombre:'Serrucho',grupo:'Espalda: dorsal',series:3,rmin:8,rmax:12,desc:90,rir:2,lado:' por brazo',suma:'el peso de la mancuerna',tipo:'fig',pose:'serrucho',centro:[12,112,1.15],piso:[-125,170,60],mus:{dorsal:1,trapecio:.7,biceps:.6,delt:.4},
 musculos:'Dorsal ancho, trapecio medio y romboides. Ayudan el bíceps y el deltoides posterior.',
 armado:'También se llama remo a un brazo. Apoyá en el banco una rodilla y la mano del mismo lado; el otro pie va firme en el piso. La mancuerna cuelga del brazo libre, debajo del hombro. Una serie son los dos brazos.',
 seguridad:'Para levantar la mancuerna del piso, doblá las rodillas y mantené la espalda recta. Empezá por el brazo más débil y hacé lo mismo con el otro.',
 molestia:'Bajá el peso y apretá el abdomen antes de tirar. También podés hacer remo con el pecho apoyado. Si el dolor sigue, pará y consultá.',zona:'la espalda baja',
 vistas:[['3/4',32,.2],['Lado',0,.06],['Atrás',75,.12]],giro:[-40,85],fases:[.6,1.1,.6,2],
 pasos:[['Espalda como una mesa','Brazo estirado, abdomen firme y mirada al piso, un poco adelante.',0],['Tirá hacia la cadera','El codo sube pegado al cuerpo, como serruchando. Exhalá.',.5],['Mancuerna al costado de la panza','Apretá el omóplato un segundo, sin girar el tronco.',1],['Bajá en 2 segundos','Hasta estirar el brazo por completo. Inhalá.',.4]],
 modos:[{n:'Técnica correcta',d:'Espalda recta y quieta, codo cerca del cuerpo y mancuerna hacia la cadera.'},
 {n:'Error: tirar hacia el hombro',d:'El codo se abre y el dorsal trabaja menos. Llevá la mancuerna a la cadera.',hombro:1},
 {n:'Error: redondear la espalda',d:'Carga la zona baja. Sacá pecho y alargá el cuello.',cur:1},
 {n:'Error: dar tirones',d:'Si arrancás con envión, es mucho peso. Subí parejo y bajá lento.',fases:[.05,.35,.05,.4]}]
},{
 id:'cinta-inclinada',sp:true,min:true,nombre:'Caminata en cinta con inclinación',grupo:'Cardio',series:1,rmin:20,rmax:30,desc:0,suma:'un punto de inclinación o un poco la velocidad',tipo:'fig',pose:'cinta',mini:.05,centro:[0,175,1.05],piso:[-125,125,60],mus:{gluteo:.8,isquio:.6,cuad:.6,gemelo:1},
 musculos:'Corazón y pulmones, glúteos, muslos y gemelos. De los tres de cintura, es el que más energía gasta.',
 armado:'Empezá con 3 a 5 % de inclinación y una velocidad de caminata rápida. El ritmo justo: podés hablar en frases cortas, pero no cantar. Hacelo después de las pesas o en un día libre. También sirve caminar rápido afuera.',
 seguridad:'Usá la llave de seguridad y subí de a poco. Si sentís dolor en el pecho, mareo o falta de aire que no es normal, pará y consultá. Si hace mucho que no hacés cardio, pedí un control antes.',
 molestia:'Bajá la inclinación a cero y acortá el paso. Si el dolor sigue, pará y consultá.',zona:'la rodilla, el tendón de Aquiles o la espalda',
 vistas:[['3/4',-35,.12],['Lado',0,.05],['Frente',-80,.08]],giro:[-90,50],fases:[0,.62,0,.62],
 pasos:[['Postura alta','Pecho erguido y mirada al frente, no a los pies.',0],['Paso corto y firme','Apoyá el talón y empujá con toda la planta.',.35],['Soltá las barandas','Los brazos se mueven al revés que las piernas.',1],['Ritmo parejo','Respirá sin cortarte. Los últimos 3 minutos, bajá la velocidad.',.6]],
 modos:[{n:'Técnica correcta',d:'Tronco derecho, brazos sueltos y pasos cortos.'},
 {n:'Error: colgarse de las barandas',d:'Gastás bastante menos. Si no podés soltarte, bajá la inclinación.',agarra:1},
 {n:'Error: inclinarse hacia adelante',d:'Carga la espalda baja. Bajá la inclinación y levantá el pecho.',inclina:1},
 {n:'Error: pasos muy largos',d:'Frenás en cada apoyo y sufre la rodilla. Dá pasos más cortos y seguidos.',largo:1}]
},{
 id:'escaladores',sp:true,seg:true,nombre:'Escaladores',grupo:'Cardio y abdomen',series:3,rmin:20,rmax:30,desc:45,suma:'el ritmo',tipo:'fig',pose:'escalador',centro:[-10,75,1.08],piso:[-190,160,60],mus:{abdomen:1,delt:.6,cuad:.6},
 musculos:'Abdomen y zona media, hombros y flexores de la cadera. Además sube las pulsaciones.',
 armado:'Posición de plancha con los brazos estirados y las manos debajo de los hombros. Llevás una rodilla al pecho y después la otra, alternando.',
 seguridad:'Empezá caminando, no corriendo: un pie apoya antes de que salga el otro.',
 molestia:'Apoyá las manos en un banco en lugar del piso. Si el dolor sigue, pará y consultá.',zona:'la muñeca, el hombro o la espalda baja',
 vistas:[['3/4',28,.22],['Lado',0,.05],['Arriba',0,1]],giro:[-35,50],fases:[.12,.65,.12,.65],
 pasos:[['Armá la plancha','Línea recta de la cabeza a los talones, abdomen firme.',0],['Rodilla al pecho','La cadera queda quieta. Exhalá.',.6],['Cambiá de pierna','Una vuelve mientras la otra entra.',1],['Mantené el ritmo','Cortá cuando la cadera empiece a moverse.',.4]],
 modos:[{n:'Técnica correcta',d:'Cadera quieta y baja, manos debajo de los hombros.'},
 {n:'Error: levantar la cola',d:'El abdomen trabaja menos. Bajá la cadera hasta la línea.',cola:1},
 {n:'Error: hundir la cadera',d:'Carga la espalda baja. Apretá glúteos y abdomen o cortá la serie.',cae:1},
 {n:'Error: ir a las corridas',d:'Rebotás y perdés la postura. Más lento y controlado.',fases:[0,.2,0,.2]}]
},{
 id:'vacio-abdominal',sp:true,seg:true,nombre:'Vacío abdominal',grupo:'Abdomen: transverso',series:3,rmin:10,rmax:20,desc:30,suma:'la dificultad: hacelo en cuatro apoyos o de pie',tipo:'fig',pose:'vacio',centro:[-20,55,1.2],piso:[-180,140,60],mus:{abdomen:1},
 musculos:'Transverso, el músculo profundo que rodea la cintura como una faja. No quema grasa: mejora el control y la postura.',
 armado:'Boca arriba, rodillas dobladas y pies apoyados. Es más fácil con el estómago vacío, antes de entrenar.',
 seguridad:'No aguantes el aire: respirá cortito mientras sostenés. Si tenés presión alta, un problema cardíaco o una hernia, consultá antes.',
 molestia:'Hacelo más suave, sin mover la cadera. Si el dolor sigue, pará y consultá.',zona:'la espalda baja',
 vistas:[['Lado',0,.05],['3/4',-28,.3],['Arriba',0,1]],giro:[-45,40],fases:[1,1.6,2.4,1.4],
 pasos:[['Inflá suave la panza','Inhalá por la nariz, sin levantar el pecho.',0],['Soltá todo el aire','Llevá el ombligo hacia la columna.',.55],['Sostené respirando cortito','Los segundos cuentan acá, con la panza hundida.',1],['Aflojá despacio','Volvé a inhalar y repetí.',.3]],
 modos:[{n:'Técnica correcta',d:'La panza se hunde y la espalda y la cadera no se mueven.'},
 {n:'Error: empujar la panza afuera',d:'Es lo contrario. Soltá el aire antes de meter el ombligo.',infla:1},
 {n:'Error: arquear la espalda',d:'Parece que se hunde, pero trabaja la espalda. Dejala apoyada.',arquea:1}]
},{
 id:'cal-jacks',nombre:'Jumping jacks',grupo:'Calentamiento general',series:2,rmin:30,rmax:30,seg:true,desc:20,cal:true,sp:true,tipo:'fig',pose:'jacks',centro:[0,200,.94],piso:[-55,60,75],mus:{delt:.8,gemelo:.8,cuad:.5},
 musculos:'Sube las pulsaciones y calienta hombros, piernas y gemelos.',
 armado:'De pie, pies juntos y brazos al costado. Si no querés saltar, abrí una pierna por vez mientras subís los brazos: calienta igual.',
 molestia:'Hacelo sin salto o cambialo por elevación de rodillas caminando. Si el dolor sigue, pará y consultá.',zona:'la rodilla, el tobillo o el hombro',
 vistas:[['Frente',-90,.05],['3/4',-50,.1],['Lado',0,.05]],giro:[-90,0],fases:[.08,.42,.08,.42],
 pasos:[['Pies juntos','Brazos al costado y abdomen firme.',0],['Abrí piernas y brazos','Todo a la vez, con un salto corto.',.5],['Manos arriba','Caé suave, con las rodillas flojas.',1],['Volvé al centro','Ritmo parejo, sin cortar la respiración.',.4]],
 modos:[{n:'Técnica correcta',d:'Saltos cortos, caída suave y brazos hasta arriba.'},
 {n:'Error: brazos a medias',d:'Calientan menos los hombros. Llevá las manos arriba de la cabeza.',corto:1},
 {n:'Error: rodillas hacia adentro',d:'Al caer, apuntalas hacia la punta de los pies.',mete:1}]
},{
 id:'cal-soga',nombre:'Saltar la soga',grupo:'Calentamiento general',series:2,rmin:30,rmax:30,seg:true,desc:20,cal:true,sp:true,tipo:'fig',pose:'soga',mini:.75,centro:[0,190,.98],piso:[-70,75,70],mus:{gemelo:1,cuad:.5,delt:.4},
 musculos:'Sube las pulsaciones y calienta gemelos, tobillos y hombros.',
 armado:'Medida de la soga: si la pisás con un pie en el medio, los mangos llegan a las axilas. Codos cerca del cuerpo y manos a la altura de la cintura. Si te enganchás seguido, hacé el mismo salto sin soga.',
 seguridad:'Usá zapatillas con amortiguación y un piso que no sea de cemento, si podés. Las primeras veces, 2 vueltas de 15 a 20 segundos: los gemelos y el tendón de Aquiles tardan en acostumbrarse.',
 molestia:'Cambialo por elevación de rodillas marchando, que no tiene impacto. Si el dolor sigue, pará y consultá.',zona:'la rodilla, el tobillo o el talón',
 vistas:[['3/4',-45,.1],['Lado',0,.05],['Frente',-90,.05]],giro:[-90,10],fases:[0,.42,0,.42],
 pasos:[['Saltito bajo','Apenas lo justo para que pase la soga.',.04],['Girá con las muñecas','Los brazos casi no se mueven.',.5],['Caé suave','Con la punta del pie y las rodillas flojas.',1],['Mantené el ritmo','Respirá parejo y mirá al frente.',.6]],
 modos:[{n:'Técnica correcta',d:'Saltos bajos, codos cerca del cuerpo y giro de muñecas.'},
 {n:'Error: saltar muy alto',d:'Te cansás antes y castigás las rodillas. Con 2 o 3 centímetros alcanza.',alto:1},
 {n:'Error: abrir los brazos',d:'La soga se acorta y te enganchás. Acercá los codos al cuerpo.',abre:1}]
},{
 id:'cal-circulos',nombre:'Círculos de brazos',grupo:'Calentamiento: hombros',series:2,rmin:20,rmax:20,desc:20,cal:true,sp:true,tipo:'fig',pose:'circulos',centro:[4,175,1.02],piso:[-60,70,80],mus:{delt:1,trapecio:.4},
 musculos:'Hombros y omóplatos. Viene bien antes de los press.',
 armado:'De pie, brazos abiertos a la altura de los hombros. Hacé 10 círculos hacia adelante y 10 hacia atrás.',
 molestia:'Hacé círculos más chicos o con los brazos un poco más bajos. Si el dolor sigue, pará y consultá.',
 vistas:[['3/4',-40,.1],['Lado',0,.05],['Frente',-90,.05]],giro:[-90,20],fases:[0,.7,0,.7],
 pasos:[['Brazos abiertos','A la altura de los hombros, cuello largo.',0],['Dibujá un círculo','Chico y parejo.',.5],['Agrandalo de a poco','Sin que duela ni haga ruido.',1],['Cambiá el sentido','La segunda mitad, hacia atrás.',.5]],
 modos:[{n:'Técnica correcta',d:'Círculos parejos, hombros bajos y tronco quieto.'},
 {n:'Error: encoger los hombros',d:'Se carga el cuello. Bajalos antes de empezar.',encoge:1},
 {n:'Error: revolear los brazos',d:'Círculos enormes y rápidos con el hombro frío. Empezá chico y lento.',grande:1,fases:[0,.25,0,.25]}]
},{
 id:'cal-sentadilla',nombre:'Sentadilla sin peso',grupo:'Calentamiento: piernas',series:2,rmin:15,rmax:15,desc:20,cal:true,sp:true,tipo:'fig',pose:'sentpeso',centro:[14,175,1.06],piso:[-85,110,65],mus:{cuad:1,gluteo:.8},
 musculos:'Cuádriceps y glúteos. Prepara cadera, rodillas y tobillos.',
 armado:'Pies al ancho de los hombros, puntas apenas hacia afuera y brazos estirados al frente para el equilibrio.',
 molestia:'Bajá menos, o sentate y parate de un banco. Si el dolor sigue, pará y consultá.',zona:'la rodilla',
 vistas:[['3/4',-38,.12],['Lado',0,.05],['Frente',-90,.08]],giro:[-90,30],fases:[.2,1.2,.2,1],
 pasos:[['Parate firme','Brazos al frente y abdomen firme.',0],['Bajá la cadera','Hacia atrás y abajo, como para sentarte.',.55],['Hasta donde llegues cómodo','Talones apoyados y espalda recta.',1],['Subí parejo','Empujá con toda la planta. Exhalá.',.45]],
 modos:[{n:'Técnica correcta',d:'Talones apoyados, pecho arriba y rodillas hacia la punta de los pies.'},
 {n:'Error: rodillas hacia adentro',d:'Se ve mejor de frente. Empujalas hacia afuera.',mete:1},
 {n:'Error: redondear la espalda',d:'Bajá menos y sacá pecho.',cur:50}]
},{
 id:'cal-rodillas',nombre:'Elevación de rodillas',grupo:'Calentamiento general',series:2,rmin:30,rmax:30,seg:true,desc:20,cal:true,sp:true,tipo:'fig',pose:'rodillas',mini:0,centro:[14,180,1.04],piso:[-55,85,60],mus:{cuad:.8,abdomen:.7,gemelo:.5},
 musculos:'Sube las pulsaciones y calienta la cadera, los muslos y el abdomen.',
 armado:'De pie, llevá una rodilla hasta la cadera y después la otra, moviendo los brazos al revés que las piernas. Empezá marchando y después, si querés, al trote.',
 molestia:'Hacelo marchando, sin saltar, y subí menos. Si el dolor sigue, pará y consultá.',zona:'la cadera o la rodilla',
 vistas:[['3/4',-35,.1],['Lado',0,.05],['Frente',-90,.05]],giro:[-90,40],fases:[.1,.75,.1,.75],
 pasos:[['Una rodilla arriba','Hasta la altura de la cadera.',0],['Apoyá suave','Con la parte de adelante del pie.',.5],['La otra rodilla','Brazo contrario adelante.',1],['Seguí alternando','Tronco derecho y respiración pareja.',.8]],
 modos:[{n:'Técnica correcta',d:'Tronco derecho y rodillas a la altura de la cadera.'},
 {n:'Error: tirarse hacia atrás',d:'Compensás con la espalda. Subí menos la rodilla y quedate derecho.',atras:1},
 {n:'Error: rodillas bajas',d:'La cadera casi no se mueve. Más lento y más alto.',baja:1}]
},{
 id:'cal-zancadas',nombre:'Zancadas dinámicas',grupo:'Calentamiento: piernas',series:2,rmin:10,rmax:10,desc:20,lado:' por pierna',cal:true,sp:true,tipo:'fig',pose:'zancada',centro:[45,170,1.04],piso:[-45,170,60],mus:{cuad:1,gluteo:.8},
 musculos:'Cuádriceps y glúteos. También estira la parte de adelante de la cadera.',
 armado:'De pie, manos en la cintura. Paso largo hacia adelante, bajás y volvés empujando. Alterná las piernas. No lleva peso.',
 molestia:'Hacé el paso hacia atrás en lugar de hacia adelante y bajá menos. Si el dolor sigue, pará y consultá.',zona:'la rodilla',
 vistas:[['3/4',-38,.15],['Lado',0,.05],['Frente',-85,.1]],giro:[-90,40],fases:[.2,1,.15,.9],
 pasos:[['Parate derecho','Pies al ancho de la cadera.',0],['Paso largo adelante','Apoyá primero el talón.',.55],['Bajá derecho','La rodilla de atrás cerca del piso, sin golpearla.',1],['Volvé y cambiá','Empujá con la de adelante.',.45]],
 modos:[{n:'Técnica correcta',d:'Paso largo, pecho arriba y bajada controlada.'},
 {n:'Error: paso corto',d:'La rodilla se va muy adelante. Alargá el paso.',corto:1},
 {n:'Error: inclinar el tronco',d:'Perdés equilibrio y cargás la espalda. Pecho arriba.',pecho:1}]
}];
// Flexiones: van en Pecho y, en versión suave, en Calentamiento.
EJERCICIOS.push({
 id:'flexiones',sp:true,nombre:'Flexiones de brazos',grupo:'Pecho y tríceps',series:3,rmin:6,rmax:15,desc:90,rir:2,suma:'la dificultad: bajá en 4 segundos o apoyá los pies en un banco',tipo:'fig',pose:'flexiones',centro:[-10,72,1.08],piso:[-185,165,70],mus:{pecto:1,triceps:.8,delt:.6,abdomen:.4},
 musculos:'Pectoral, tríceps y deltoides anterior. El abdomen trabaja para sostener la línea.',
 armado:'Manos en el piso, un poco más abiertas que los hombros, y cuerpo en línea recta. Si no te salen 6 limpias, apoyá las manos en un banco: cuanto más alto, más fácil. También podés apoyar las rodillas.',
 molestia:'Acercá los codos al cuerpo, bajá menos o apoyá las manos en un banco. Si el dolor sigue, pará y consultá.',zona:'el hombro o la muñeca',
 vistas:[['3/4',28,.22],['Lado',0,.05],['Arriba',0,1]],giro:[-35,50],fases:[.4,1.6,.25,1],
 pasos:[['Armá la línea','Abdomen y glúteos firmes, manos debajo del pecho.',0],['Bajá en bloque','Los codos van en diagonal hacia atrás. Inhalá.',.55],['Pecho cerca del piso','Sin apoyarte ni hundir la cadera.',1],['Empujá el piso','Subí todo junto hasta estirar los brazos. Exhalá.',.45]],
 modos:[{n:'Técnica correcta',d:'Cuerpo en línea recta y codos en diagonal.'},
 {n:'Error: hundir la cadera',d:'Carga la espalda baja. Apretá glúteos y abdomen, o pasá al banco.',cae:1},
 {n:'Error: abrir los codos',d:'Se ve mejor desde arriba. Carga el hombro: llevalos en diagonal hacia atrás.',abre:1},
 {n:'Error: bajar poco',d:'Mejor pocas completas. Si no llegás, apoyá las manos en un banco.',corto:.45}]
});
EJERCICIOS.push({...EJERCICIOS.at(-1),id:'cal-flexiones',nombre:'Flexiones suaves',grupo:'Calentamiento: pecho y brazos',cal:true,series:1,rmin:8,rmax:10,rir:null,desc:20,armado:'Para calentar, hacelas fáciles: manos apoyadas en un banco o en la pared. Tenés que terminar sin cansarte.'});
// Escaladores para calentar: el mismo ejercicio, más corto y lento, con registro propio.
EJERCICIOS.push({...EJERCICIOS.find(e=>e.id==='escaladores'),id:'cal-escaladores',nombre:'Escaladores suaves',grupo:'Calentamiento general',cal:true,series:1,rmin:20,rmax:20,desc:20,fases:[.15,.9,.15,.9]});
// Preparación para fútbol 5
EJERCICIOS.push({
 id:'fut-pelota',nombre:'Apretar la pelota',grupo:'Aductores',series:5,rmin:10,rmax:10,seg:true,desc:30,suma:'la fuerza con la que apretás, sin que duela',sp:true,tipo:'fig',pose:'pelota',centro:[-20,58,1.15],piso:[-180,140,60],mus:{aductor:1},
 musculos:'Aductores, la parte de adentro del muslo.',
 armado:'Boca arriba, rodillas dobladas y pies apoyados. Poné una pelota de fútbol o un almohadón entre las rodillas.',
 seguridad:'Sirve también como prueba: si apretar te duele más de 3 en una escala de 10, ese día no trotes ni juegues.',
 molestia:'Apretá más suave o poné algo más blando. Si el dolor sigue, pará y consultá.',zona:'la ingle',
 vistas:[['3/4',32,.3],['Lado',0,.08],['Arriba',0,1]],giro:[-30,60],fases:[.6,.8,2.4,.8],
 pasos:[['Pelota entre las rodillas','Espalda baja apoyada y abdomen firme.',0],['Apretá de a poco','Subí la fuerza en 2 segundos.',.5],['Sostené 10 segundos','Respirando normal.',1],['Aflojá despacio','Sin que se caiga la pelota.',.3]],
 modos:[{n:'Técnica correcta',d:'Presión pareja con las dos piernas y la espalda apoyada.'},
 {n:'Error: arquear la espalda',d:'Estás ayudándote con otra zona. Apretá menos y apoyá la espalda.',arquea:1},
 {n:'Error: apretar de golpe',d:'El tirón irrita la ingle. Subí la fuerza de a poco.',fases:[.2,.12,.5,.12]}]
},{
 id:'fut-copenhague',nombre:'Plancha Copenhague',grupo:'Aductores',series:2,rmin:10,rmax:20,seg:true,desc:60,lado:' por lado',suma:'la dificultad: apoyá el tobillo en lugar de la rodilla',sp:true,tipo:'fig',pose:'copen',centro:[172,72,1.02],piso:[-40,364,66],mus:{aductor:1,oblicuo:.7},
 musculos:'Aductores de la pierna de arriba y oblicuos. Es de los ejercicios más estudiados para prevenir lesiones de ingle en futbolistas.',
 armado:'De costado, antebrazo en el piso debajo del hombro. La pierna de arriba va sobre un banco, apoyada desde la rodilla; la de abajo queda debajo del banco.',
 seguridad:'Es exigente. Empezala recién en la semana 3, cuando apretar la pelota no te moleste. No la hagas el día antes de jugar.',
 molestia:'Volvé a apretar la pelota una semana más. Si el dolor sigue, pará y consultá.',zona:'la ingle o el hombro',
 vistas:[['Frente',0,.08],['3/4',-28,.22],['Arriba',0,1]],giro:[-45,45],fases:[.5,1.1,2.2,1.1],
 pasos:[['Rodilla sobre el banco','Toda la rodilla apoyada, no el borde.',0],['Levantá la cadera','Empujá el banco hacia abajo con la pierna de arriba.',.6],['Sostené en línea','Hombro, cadera y rodilla alineados. Respirá.',1],['Bajá controlado','Apoyá la cadera y cambiá de lado.',.3]],
 modos:[{n:'Técnica correcta',d:'Cadera arriba y cuerpo en línea recta.'},
 {n:'Error: dejar caer la cadera',d:'El aductor deja de sostener. Subila o cortá la serie.',cae:1},
 {n:'Error: girar el pecho al piso',d:'Un hombro va justo arriba del otro.',gira:1}]
},{
 id:'fut-trote',nombre:'Trote y caminata',grupo:'Resistencia',min:true,series:1,rmin:24,rmax:24,desc:0,suma:'el tiempo de trote de cada vuelta, no la velocidad',sp:true,tipo:'fig',pose:'trote',mini:.15,centro:[0,175,1.05],piso:[-95,90,55],mus:{gemelo:.9,cuad:.7,gluteo:.6,isquio:.6},
 musculos:'Corazón y pulmones, muslos y gemelos.',
 armado:'Semanas 1 y 2: 1 minuto de trote y 2 caminando, 8 veces. Semanas 3 y 4: 2 de trote y 1 caminando, 8 veces. Mejor en césped o tierra que en cemento. El trote es suave: tenés que poder hablar.',
 seguridad:'Si sentís dolor en el pecho, mareo o una falta de aire que no es normal, pará y consultá. Hacete el control médico antes de pasar a los piques.',
 molestia:'Acortá el paso o volvé a caminar. Si el dolor sigue, pará y consultá.',zona:'la ingle, la rodilla o el talón',
 vistas:[['3/4',-35,.1],['Lado',0,.05],['Frente',-85,.05]],giro:[-90,40],fases:[0,.42,0,.42],
 pasos:[['Arrancá caminando','Dos o tres minutos para entrar en calor.',.1],['Trote corto','El pie cae debajo del cuerpo.',.4],['Brazos sueltos','Codos doblados, hombros flojos.',.8],['Caminá para recuperar','Sin frenar de golpe.',.5]],
 modos:[{n:'Técnica correcta',d:'Pasos cortos, tronco apenas inclinado y ritmo parejo.'},
 {n:'Error: pasos muy largos',d:'Frenás en cada apoyo y castigás la rodilla. Pasos más cortos y seguidos.',largo:1},
 {n:'Error: tirarse hacia atrás',d:'Carga la espalda y los talones. Inclinate apenas hacia adelante.',atras:1}]
},{
 id:'fut-laterales',nombre:'Desplazamientos laterales',grupo:'Agilidad',series:4,rmin:20,rmax:30,seg:true,desc:45,suma:'la velocidad, de a poco',sp:true,tipo:'fig',pose:'laterales',mini:0,centro:[8,165,1.02],piso:[-70,75,125],mus:{gluteo:1,aductor:.9,cuad:.7},
 musculos:'Glúteos, aductores y cuádriceps. Prepara la ingle para moverte de costado, que es lo que más la exige en el fútbol 5.',
 armado:'Marcá dos puntos a 4 o 5 metros. Andá y volvé de costado, siempre mirando al frente.',
 seguridad:'Las dos primeras semanas, al 50 %. Que el piso no patine.',
 molestia:'Hacé pasos más cortos y lentos. Si el dolor sigue, pará y consultá.',zona:'la ingle',
 vistas:[['Frente',-90,.08],['3/4',-50,.14],['Arriba',-90,.9]],giro:[-90,-30],fases:[.1,1,.1,1],
 pasos:[['Posición baja','Rodillas flexionadas, peso en la parte de adelante del pie.',0],['Paso al costado','Separás una pierna y la otra la sigue.',.3],['Sin juntar los pies','Siempre queda espacio entre ellos.',.6],['Frená y volvé','Doblando las rodillas, sin quedarte duro.',1]],
 modos:[{n:'Técnica correcta',d:'Cadera baja, pies que no se cruzan y pecho al frente.'},
 {n:'Error: cruzar los pies',d:'Te podés tropezar y forzás la ingle. Pasos más cortos.',cruza:1},
 {n:'Error: ir parado',d:'No podés frenar ni arrancar. Flexioná las rodillas.',parado:1}]
},{
 id:'fut-cambios',nombre:'Cambios de dirección',grupo:'Agilidad',series:3,rmin:6,rmax:10,desc:60,lado:' por lado',suma:'la velocidad de entrada, de a poco',sp:true,tipo:'fig',pose:'cambios',mini:0,centro:[4,160,1],piso:[-70,75,130],mus:{cuad:1,gluteo:1,aductor:.9},
 musculos:'Cuádriceps, glúteos y aductores: los que frenan y vuelven a arrancar.',
 armado:'Desde la semana 3. Trotá 5 metros, frená apoyando el pie de afuera y salí hacia el otro lado. Empezá al 60 %.',
 seguridad:'Primero en calor. Suela que agarre, pero que no se trabe. No lo hagas cansado, al final de todo.',
 molestia:'Bajá la velocidad y el ángulo del giro. Si el dolor sigue, pará y consultá.',zona:'la ingle o la rodilla',
 vistas:[['Frente',-90,.08],['3/4',-50,.14],['Arriba',-90,.9]],giro:[-90,-30],fases:[.35,.7,.35,.7],
 pasos:[['Frená con el pie de afuera','Rodilla flexionada y apuntando a la punta del pie.',0],['Bajá la cadera','Cargá el peso sobre esa pierna.',.15],['Empujá hacia el otro lado','Con toda la planta.',.5],['Repetí del otro lado','Mismo control en las dos piernas.',1]],
 modos:[{n:'Técnica correcta',d:'Cadera baja, rodilla alineada con el pie y pecho al frente.'},
 {n:'Error: rodilla hacia adentro',d:'Es el gesto que más lesiona la rodilla. Bajá la velocidad hasta que no pase.',mete:1},
 {n:'Error: frenar con las piernas duras',d:'El golpe va a la rodilla y a la ingle. Flexioná para frenar.',dura:1}]
},{
 id:'fut-piques',nombre:'Piques progresivos',grupo:'Velocidad',series:3,rmin:4,rmax:6,desc:90,suma:'la velocidad, de a poco',sp:true,tipo:'fig',pose:'pique',mini:.1,centro:[6,172,1.02],piso:[-100,100,55],mus:{isquio:1,gluteo:.9,cuad:.8,gemelo:.9},
 musculos:'Isquiotibiales, glúteos, cuádriceps y gemelos.',
 armado:'Desde la semana 5. Piques de 15 a 20 metros: los primeros 5 metros suaves, después acelerás y al final frenás de a poco. Volvé caminando. Empezá al 70 %.',
 seguridad:'Nunca en frío ni a fondo de entrada: ahí se desgarran los isquiotibiales. Hacelo con el control médico hecho.',
 molestia:'Cortá la sesión y volvé al trote una semana más. Si el dolor sigue, consultá.',zona:'la ingle o atrás del muslo',
 vistas:[['3/4',-35,.1],['Lado',0,.05],['Frente',-85,.05]],giro:[-90,40],fases:[0,.27,0,.27],
 pasos:[['Salí suave','Pasos cortos y tronco inclinado.',.1],['Acelerá de a poco','Empujá el piso hacia atrás.',.4],['Movés fuerte los brazos','Codos doblados, sin apretar los puños.',.8],['Frená en varios pasos','Nunca de golpe.',.5]],
 modos:[{n:'Técnica correcta',d:'Tronco apenas inclinado, rodillas al frente y brazos activos.'},
 {n:'Error: correr tirado atrás',d:'Perdés fuerza y cargás la espalda. Inclinate desde los tobillos.',atras:1},
 {n:'Error: doblarse por la cintura',d:'Carga los isquiotibiales estirados. Pecho arriba.',dobla:1}]
});
// Grupos de la pantalla Ejercicios. Un ejercicio que no figure acá aparece en "Otros".
const GRUPOS=[
 ['piernas','Piernas',['sentadilla-goblet','sentadilla-bulgara','estocadas','aductores-cajones','banco-romano','peso-muerto-rumano','camilla-isquios','gemelos']],
 ['pecho','Pecho',['press-plano-barra','press-inclinado','flexiones','fondos']],
 ['espalda','Espalda',['remo-polea','serrucho','jalon-pecho']],
 ['hombros','Hombros',['press-hombros','vuelos-laterales','face-pull']],
 ['brazos','Brazos',['biceps','triceps-polea']],
 ['abdomen','Abdomen',['crunch','encogimiento-inverso','plancha','plancha-lateral','piernas-obstaculo','vacio-abdominal']],
 ['cardio','Cardio',['cinta-inclinada','escaladores']],
 ['calentamiento','Calentamiento',['mov-gato','mov-cadera','mov-hombros','cal-jacks','cal-soga','cal-rodillas','cal-circulos','cal-sentadilla','cal-zancadas','cal-flexiones','cal-escaladores']],
 ['futbol','Fútbol',['fut-trote','fut-laterales','fut-cambios','fut-piques','fut-pelota','fut-copenhague']],
 ['otros','Otros',[]]];
