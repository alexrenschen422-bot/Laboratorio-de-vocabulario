/* modismos.js: Modismos graciosos = funny but useful Spain idioms. Learn (cards) + Juega (quiz). */
/* [idiom, literally, meaning, group, cheeky, use it when] */
const MODS=[
['Estar más perdido que un pulpo en un garaje','more lost than an octopus in a garage','totally lost or confused','sit',0,'your friend has no idea what\'s going on in class'],
['Ser más lento que el caballo del malo','slower than the villain\'s horse','super slow','ami',0,'someone takes forever to get ready'],
['Tener más cuento que Calleja','more stories than Calleja (a storybook publisher)','to exaggerate or make excuses','ami',0,'a friend has a dramatic excuse for being late'],
['Estar como un fideo','to be like a noodle','to be very skinny','ami',0,'joking about someone who eats a lot and stays thin'],
['Ser un cero a la izquierda','to be a zero on the left','to be useless in a situation','sit',0,'«En la cocina soy un cero a la izquierda.»'],
['Tener la cabeza llena de pájaros','to have a head full of birds','to be a daydreamer, scatterbrained','ami',0,'someone forgets everything'],
['Ser la leche','to be the milk','to be amazing (or unbelievable)','com',1,'«¡Este bocadillo es la leche!»'],
['Importar un pimiento','to matter a pepper','to not care at all','com',0,'«Me importa un pimiento el fútbol.»'],
['Estar como un queso','to be like a cheese','to be good-looking','com',1,'teasing a friend who dressed up'],
['Dar calabazas','to give pumpkins','to reject someone (or fail someone in an exam)','com',0,'a friend got turned down for a date'],
['Ser del año de la pera','to be from the year of the pear','to be really old','com',0,'an old phone or old clothes'],
['Con las manos en la masa','with your hands in the dough','caught red-handed','com',0,'you catch a friend eating your snacks'],
['No hay ni un gato','there isn\'t even a cat','the place is empty','lug',0,'you arrive and nobody is there'],
['Tener memoria de pez','to have a fish memory','to forget everything','ani',0,'«Lo siento, tengo memoria de pez.»'],
['Estar como una vaca sin cencerro','like a cow without a bell','to wander around aimlessly','ani',0,'someone walking in circles at the station'],
['Ser un gallina','to be a hen','to be a chicken (scared)','ani',0,'a friend won\'t try the rollercoaster'],
['Buscarle tres pies al gato','to look for three feet on the cat','to overcomplicate things','ani',0,'someone overthinks a simple plan'],
['Estudiar a última hora','to study at the last hour','to cram','cla',0,'the night before a control'],
['Hincar los codos','to dig in your elbows','to study hard','cla',0,'«Esta semana tengo que hincar los codos.»'],
['Hacer novillos','to make young bulls','to skip class','cla',0,'joking (not doing it 😉)'],
['Me suena a chino','it sounds like Chinese to me','it\'s all Greek to me','cla',0,'grammar you don\'t understand'],
['Salir por la puerta grande','to leave through the big door','to succeed in style','cla',0,'you crushed your presentation'],
['Tener menos luces que un barco pirata','to have fewer lights than a pirate ship','to not be very bright','ami',0,'teasing a friend'],
['Tener más peligro que un mono con dos pistolas','more dangerous than a monkey with two pistols','to be a walking disaster','ami',0,'the clumsy friend'],
['Ser más pesado que una vaca en brazos','heavier than a cow in your arms','to be really annoying','ami',0,'someone won\'t stop bothering you'],
['Estar como una regadera','to be like a watering can','to be crazy (in a fun way)','ami',0,'your funny, wild friend'],
['Ser más agarrado que un chotis','tighter than a chotis (Madrid\'s dance, done very close)','to be stingy with money','ami',0,'a friend never pays. Very Madrid!'],
['Tener más cara que espalda','to have more face than back','to be shameless','ami',0,'someone takes the last slice without asking'],
['Tener un morro que se lo pisa','a snout so big he steps on it','to have so much nerve','ami',0,'someone cuts in line'],
['Ser más falso que un duro de madera','faker than a wooden coin','to be totally fake','ami',0,'a fake friend or fake story'],
['Estar más sordo que una tapia','deafer than a wall','to not hear anything (or pretend not to)','ami',0,'someone ignores you'],
['Donde Cristo perdió el mechero','where Christ lost his lighter','in the middle of nowhere','lug',0,'any far-away metro stop'],
['En el quinto pino','at the fifth pine tree','really far away','lug',0,'«Tu piso está en el quinto pino.»'],
['Estar hasta en la sopa','to be even in the soup','to be everywhere','lug',0,'a song or a person you see everywhere'],
['Pasar más hambre que el perro de un ciego','hungrier than a blind man\'s dog','to be starving','sen',0,'you\'re waiting for lunch'],
['Se me va la olla','my pot is leaving','I\'m losing it / I forgot','sen',0,'you forget what you were saying'],
['Comerse el coco','to eat your coconut','to overthink','sen',0,'«No te comas el coco.»'],
['Ahogarse en un vaso de agua','to drown in a glass of water','to overreact','sen',0,'someone panics over something small'],
['Ponerse como un tomate','to turn into a tomato','to blush','sen',0,'someone gets embarrassed'],
['Estar en Babia','to be in Babia (a region in León)','to be daydreaming','sen',0,'you weren\'t listening'],
['Tener más moral que el Alcoyano','more spirit than Alcoyano (a tiny team that never gives up)','to stay hopeful even when losing badly','sen',0,'a friend still thinks they can pass'],
['Ser un culo inquieto','to be a restless butt','to never sit still','pic',1,'a friend can\'t sit still'],
['Mear fuera del tiesto','to pee outside the flowerpot','to say something totally off-topic','pic',1,'someone\'s comment makes no sense'],
['Dormir la mona','to sleep the monkey','to sleep it off after a party','pic',1,'the morning after a party']];
const MODG={ami:['🤪','Para describir a tus amigos','describing your friends'],sit:['😅','Situaciones','situations'],lug:['📍','Lugares','places'],sen:['😩','Cómo te sientes','how you feel'],com:['🍽️','Con comida','food idioms'],ani:['🐮','Con animales','animal idioms'],cla:['🎒','Para clase','for students'],pic:['🌶️','Pícaros: solo con amigos','cheeky: friends only']};
BL['g-mod']={label:'Aprende',noUnit:1,render(){return {t:'Modismos graciosos',en:'Funny idioms',icon:'😂',noCheck:1,noBank:1,noNew:1,
 body:`<p class="sub">Modismos de España: divertidos y útiles. 🌶️ = solo con amigos, no con profesores. ${tEn('Funny but useful Spain idioms. 🌶️ = friends only, not teachers.')}</p>
 ${Object.entries(MODG).map(([g,[ic,t,en]])=>`<h4 class="sec">${ic} ${t} ${tEn(en)}</h4><div class="mods">${MODS.filter(m=>m[3]==g).map(([es,lit,mean,,ch,use])=>`<div class="mod${ch?' pic':''}"><p class="mes">${ch?'🌶️ ':''}${esc(es)} ${spk(es)}</p><p class="mlit">«${esc(lit)}»</p><p class="mmean">= ${esc(mean)}</p><p class="muse">💡 ${esc(use)}</p></div>`).join('')}</div>`).join('')}`}}};
let MQ=null;
function mqNew(){const qs=shuf(MODS).slice(0,10).map(m=>({m,o:shuf([m,...shuf(MODS.filter(x=>x[2]!=m[2])).slice(0,3)])}));MQ={qs,k:0,ok:0,ans:null}}
function mqBody(){if(!MQ)mqNew();if(MQ.k>=MQ.qs.length)return `<div class="qcard done"><p class="qw">😂 ${MQ.ok}/10</p><p class="qk">${MQ.ok>=8?'¡Eres un crack!':MQ.ok>=5?'¡Nada mal!':'¡Sigue practicando!'}</p><div class="row"><button class="btn pri big" data-mq="again">🔁 Otra vez<small>Play again</small></button></div></div>`;
 const q=MQ.qs[MQ.k],a=MQ.ans;return `<div class="qtop"><div class="qbar"><span style="width:${MQ.k*10}%"></span></div><span class="qcount">${MQ.k+1} de 10</span></div>
 <div class="qcard"><p class="qk">¿Qué significa? ${tEn('what does it mean?')}</p><p class="qw mq">${esc(q.m[0])} ${spk(q.m[0])}</p>
 <div class="sgopts">${q.o.map((x,i)=>`<button class="btn sgo${a!=null?(x==q.m?' ok':i==a?' bad':''):''}" data-mqo="${i}"${a!=null?' disabled':''}>${esc(x[2])}</button>`).join('')}</div>
 ${a!=null?`<p class="qfb">Literalmente: «${esc(q.m[1])}»</p><div class="row"><button class="btn pri" data-mq="next">Siguiente ▶<small>Next</small></button></div>`:''}</div>`}
function mqDraw(){const e=$('#mq');if(e)e.innerHTML=mqBody()}
BL['g-modq']={label:'Juega',noUnit:1,render(){return {t:'¿Qué significa?',en:'Idiom quiz',icon:'🎯',noCheck:1,noBank:1,noNew:1,body:`<div id="mq">${mqBody()}</div>`}}};
document.addEventListener('click',e=>{let t;
 if(t=e.target.closest('[data-mqo]')){if(!MQ||MQ.ans!=null)return;const q=MQ.qs[MQ.k],i=+t.dataset.mqo;MQ.ans=i;if(q.o[i]==q.m){MQ.ok++;addStars(2)}mqDraw();return}
 if(t=e.target.closest('[data-mq]')){if(t.dataset.mq=='again')mqNew();else{MQ.k++;MQ.ans=null;if(MQ.k>=10&&MQ.ok>=8)confetti()}mqDraw()}});
