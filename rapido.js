/* rapido.js: ⚡ Conjugación rápida = rapid-fire conjugation with every tense.
   Settings (type, source, tenses, persons, mode, accents) on the right; streak + total bars on top;
   wrong answers come back a few questions later and are remembered for next time. */
const RPERS=['yo','tú','él / ella / usted','nosotros/as','vosotros/as','ellos / ellas / ustedes'];
const RTYPES=[['reg','Regulares','regular'],['irr','Irregulares','irregular'],['stem','Cambio de raíz','stem-changing (e→ie, o→ue…)'],['refl','Reflexivos','reflexive (-se)']];
const RSRC=[['voc','Verbos del libro','from your units'],['com','Los 300 más comunes','300 most common']];
const RMODES=[['free','∞ Libre','no timer'],['60','⏱️ 60 s','1 minute'],['180','⏱️ 3 min','3 minutes']];
const RMILES=[5,10,15,25,40,60,100];
const rcfgDef={types:['reg','irr','stem'],src:['voc','com'],tenses:['pres','pret','impf','fut'],pers:[0,1,2,3,4,5],mode:'free',acc:'flex',en:true};
const rcfg=()=>Object.assign({},rcfgDef,jget('rapcfg',{}));
const rcfgSave=c=>store.set('rapcfg',JSON.stringify(c));
const rstats=()=>Object.assign({best:0,total:0,day:'',today:0,tright:0,ttried:0},jget('rapstats',{}));
const rstatsSave=s=>store.set('rapstats',JSON.stringify(s));
let RQ={q:null,streak:0,right:0,tried:0,n:0,retry:[],state:'ask',t0:0,end:false,sec:0,last:null};
function rCat(v){const t=vType(v);return t=='reg'?'reg':t=='irr'?'irr':'stem'}
function rPool(c){const L=verbList();let vs=[];if(c.src.includes('voc'))vs=vs.concat(L.voc);if(c.src.includes('com'))vs=vs.concat(L.com);
 const seen=new Set();return vs.filter(x=>{if(seen.has(x.v))return false;seen.add(x.v);const r=isRefl(x.v),k=rCat(x.v);
  if(r)return c.types.includes('refl')&&(c.types.length==1||c.types.includes(k));return c.types.includes(k)})}
/* reflexive alternatives: "me estoy levantando" = "estoy levantándome", "me voy a levantar" = "voy a levantarme" */
function rAlts(f,t){const a=[f];const m=f.match(/^(me|te|se|nos|os) (.+)$/);if(!m)return a;const [,pr,rest]=m;
 if(t=='prog'){const w=rest.split(' ');const g=w[w.length-1].replace(/ando$/,'ándo').replace(/yendo$/,'yéndo').replace(/iendo$/,'iéndo');w[w.length-1]=g+pr;a.push(w.join(' '))}
 if(t=='ira'){a.push(rest+pr)}return a}
function rNewQ(){const c=rcfg();RQ.n++;
 const due=RQ.retry.findIndex(r=>r.due<=RQ.n);if(due>=0){const r=RQ.retry.splice(due,1)[0];const f=cj(r.v,r.t)[r.p];if(f){RQ.q={...r,a:rAlts(f,r.t),en:vEn(r.v),re:1};return}}
 const pool=rPool(c),ts=c.tenses.length?c.tenses:['pres'],ps=c.pers.length?c.pers:[0];
 if(!pool.length){RQ.q=null;return}
 for(let k=0;k<40;k++){const x=pick(pool),t=pick(ts),p=pick(ps);const f=cj(x.v,t)[p];if(!f)continue;
  if(RQ.q&&RQ.q.v==x.v&&RQ.q.t==t)continue;RQ.q={v:x.v,t,p,a:rAlts(f,t),en:x.en};return}
 RQ.q=null}
function rMissAdd(q){const m=jget('rapmiss',[]).filter(x=>!(x.v==q.v&&x.t==q.t&&x.p==q.p));m.push({v:q.v,t:q.t,p:q.p});store.set('rapmiss',JSON.stringify(m.slice(-60)))}
function rMissDel(q){store.set('rapmiss',JSON.stringify(jget('rapmiss',[]).filter(x=>!(x.v==q.v&&x.t==q.t&&x.p==q.p))))}
function rStart(){const c=rcfg();RQ={q:null,streak:0,right:0,tried:0,n:0,retry:[],state:'ask',t0:0,end:false,sec:0,last:null};
 /* mistakes from last time come back early */
 jget('rapmiss',[]).filter(m=>c.tenses.includes(m.t)).slice(-8).forEach((m,i)=>RQ.retry.push({...m,due:2+i*3}));rNewQ()}
function rNext(){const ms=RMILES.find(x=>x>RQ.streak)||RQ.streak+50;const prev=[0,...RMILES].filter(x=>x<=RQ.streak).pop()||0;return {ms,prev}}
function rTop(){const s=rstats(),{ms,prev}=rNext(),c=rcfg();const tl=c.mode=='free'?null:Math.max(0,+c.mode-Math.floor(RQ.sec));
 const acc=RQ.tried?Math.round(RQ.right/RQ.tried*100):0;
 return `<div class="rtop"><div class="rbar fire"><div class="rbl"><span>🔥 Racha <b id="rstk">${RQ.streak}</b></span><span class="sub">próxima meta ${tEn('next goal')}: ${ms}</span></div><div class="rtrack"><span style="width:${Math.min(100,(RQ.streak-prev)/(ms-prev)*100)}%"></span></div></div>
 <div class="rbar tot"><div class="rbl"><span>✅ Correctas <b>${RQ.right}</b>${RQ.tried?` <small>/ ${RQ.tried} · ${acc}%</small>`:''}</span><span class="sub">hoy ${tEn('today')} ${s.day==today()?s.today:0} · total ${s.total}</span></div><div class="rtrack"><span style="width:${RQ.tried?acc:0}%"></span></div></div>
 <div class="rchips"><span class="rchip">🏅 Mejor racha <b>${s.best}</b></span>${tl!=null?`<span class="rchip time${tl<=10&&RQ.t0?' hurry':''}">⏱️ <b id="rtime">${fmtT(tl)}</b></span>`:''}${RQ.retry.length?`<span class="rchip">🔁 ${RQ.retry.length} ${tEn('to retry')}</span>`:''}</div></div>`}
function rCard(){const c=rcfg();
 if(RQ.end){const vpm=RQ.sec?Math.round(RQ.right/(RQ.sec/60)):0;return `<div class="rcard done"><p class="rbig">🏁 ${RQ.right}</p><p class="qk">correctas en ${fmtT(RQ.sec)} · ${RQ.tried?Math.round(RQ.right/RQ.tried*100):0}% · <b>${vpm}</b> verbos/min ${tEn('verbs per minute')}</p><div class="row"><button class="btn pri big" data-rq="again">⚡ Otra ronda<small>Play again</small></button></div></div>`}
 const q=RQ.q;if(!q)return `<div class="rcard"><p class="qk">No hay verbos con estos ajustes. Elige más tipos o tiempos. ${tEn('No verbs match these settings.')}</p></div>`;
 const tk=TENSES.find(x=>x[0]==q.t);const w=RQ.state=='wrong';
 return `<div class="rcard${w?' bad':''}" id="rcard">${q.re?`<span class="rretry">🔁 ¡Otra vez! ${tEn('try again')}</span>`:''}
 <div class="rchipsq"><span class="rt t-${q.t}">${TIC[q.t]} ${tk[1]} ${tEn(tk[2])}</span><span class="rp">${RPERS[q.p]}</span></div>
 <p class="rverb">${esc(q.v)} ${spk(q.v)}</p>${c.en?`<p class="ren">${esc((q.en||'').split(' / ')[0])}</p>`:''}
 <div class="rin"><input id="rinp" class="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Escribe la forma (write the form)" placeholder="${esc(RPERS[q.p].split(' ')[0])} …"${w?' readonly':''}><button class="btn pri" data-rq="${w?'next':'check'}">${w?'Siguiente ▶':'✓'}</button></div>
 <div class="raccs">${['á','é','í','ó','ú','ñ'].map(a=>`<button class="hk" data-racc="${a}" tabindex="-1">${a}</button>`).join('')}</div>
 <div class="rfb" id="rfb" aria-live="polite">${w?`<span class="badc">✗ Era</span> <b class="rans">${esc(q.a[0])}</b> ${spk(q.a[0])}<br><small>${tEn('it will come back soon so you can fix it')} Volverá pronto para que lo corrijas. · Pulsa Enter ${tEn('press Enter')}</small>`:''}</div></div>`}
function rSettings(){const c=rcfg();const ck=(k,v,l,e)=>`<label class="rck"><input type="checkbox" data-rc="${k}" value="${v}"${c[k].includes(k=='pers'?+v:v)?' checked':''}><span>${l}${e?` ${tEn(e)}`:''}</span></label>`;
 return `<details class="rset" ${matchMedia('(min-width:900px)').matches?'open':''}><summary>⚙️ Ajustes ${tEn('settings')}</summary>
 <h5>Modo ${tEn('mode')}</h5><div class="rseg">${RMODES.map(([v,l])=>`<button class="${c.mode==v?'on':''}" data-rmode="${v}">${l}</button>`).join('')}</div>
 <h5>Tipo de verbo ${tEn('verb type')}</h5>${RTYPES.map(([v,l,e])=>ck('types',v,l,e)).join('')}
 <h5>Verbos ${tEn('which verbs')}</h5>${RSRC.map(([v,l,e])=>ck('src',v,l,e)).join('')}
 <h5>Tiempos ${tEn('tenses')} <button class="rall" data-rall="tenses">todos</button><button class="rall" data-rnone="tenses">solo presente</button></h5>${TENSES.map(([v,l])=>ck('tenses',v,TIC[v]+' '+l)).join('')}
 <h5>Personas ${tEn('persons')} <button class="rall" data-rall="pers">todas</button></h5>${RPERS.map((l,i)=>ck('pers',i,l)).join('')}
 <h5>Ayuda ${tEn('help')}</h5><label class="rck"><input type="checkbox" data-rflag="en"${c.en?' checked':''}><span>Ver el significado en inglés ${tEn('show English meaning')}</span></label>
 <label class="rck"><input type="checkbox" data-rflag="acc"${c.acc=='strict'?' checked':''}><span>Acentos estrictos ${tEn('a missing accent counts as wrong')}</span></label>
 <p class="sub">${rPool(c).length} verbos con estos ajustes ${tEn('verbs with these settings')}</p></details>`}
function rDraw(focus=true){const t=$('#rtopw'),cd=$('#rcardw');if(t)t.innerHTML=rTop();if(cd)cd.innerHTML=rCard();if(focus){const i=$('#rinp');if(i&&!i.readOnly)i.focus({preventScroll:true})}}
BL['v-rapid']={label:'Conjugación rápida',noUnit:1,render(){if(!RQ.q&&!RQ.end)rStart();
 return {t:'Conjugación rápida',en:'Rapid-fire verbs',icon:'⚡',noCheck:1,noBank:1,noNew:1,
 body:`<div class="rwrap"><div class="rmain"><div id="rtopw">${rTop()}</div><div id="rcardw">${rCard()}</div><p class="sub rhint">Escribe la forma y pulsa <b>Enter</b>. Puedes escribir el pronombre o no. ${tEn('Type the form and press Enter. Pronoun optional.')}</p></div><aside class="rside" id="rside">${rSettings()}</aside></div>`}}};
function rFloat(txt){const c=$('#rcard');if(!c)return;const f=document.createElement('span');f.className='rfloat';f.textContent=txt;c.appendChild(f);setTimeout(()=>f.remove(),900)}
function rCheck(){const q=RQ.q,i=$('#rinp');if(!q||RQ.end||RQ.state!='ask'||!i||!i.value.trim())return;const c=rcfg();
 if(c.mode!='free'&&!RQ.t0)RQ.t0=Date.now();
 let r=gxJudge(i.value,q.a);if(r=='tilde'&&c.acc=='flex')r='okt';RQ.tried++;const s=rstats();if(s.day!=today()){s.day=today();s.today=0}
 if(r=='ok'||r=='okt'){RQ.right++;RQ.streak++;s.total++;s.today++;if(RQ.streak>s.best)s.best=RQ.streak;rstatsSave(s);if(q.re)rMissDel(q);
  const card=$('#rcard');i.classList.add('ok');card.classList.add('pop');const mile=RMILES.includes(RQ.streak);
  rFloat(r=='okt'?'✓ ¡ojo con la tilde!':mile?`🔥 ${RQ.streak} seguidas!`:RQ.streak>=5?`+1 🔥${RQ.streak}`:'+1');
  addStars(mile?5:1);if(mile){confetti();say('¡'+['Genial','Increíble','Imparable','Fenomenal','Brutal'][RMILES.indexOf(RQ.streak)%5]+'!')}
  const fb=$('#rfb');if(fb)fb.innerHTML=r=='okt'?`<span class="tryc">👍 Casi perfecto:</span> <b>${esc(q.a[0])}</b>`:`<span class="okc">✅ ${esc(q.a[0])}</span>`;
  const st=$('#rstk');if(st){st.textContent=RQ.streak;st.classList.add('bump')}
  RQ.state='wait';setTimeout(()=>{RQ.state='ask';rNewQ();rDraw()},r=='okt'?1100:550)}
 else{RQ.streak=0;rstatsSave(s);RQ.state='wrong';RQ.retry.push({v:q.v,t:q.t,p:q.p,due:RQ.n+3+Math.floor(Math.random()*3)});rMissAdd(q);const ce=entry(q.v);if(ce)srsUpd(ce,false);rDraw(false);
  const card=$('#rcard');if(card)card.classList.add('shake');const nb=$('[data-rq="next"]');if(nb)nb.focus()}}
function rSetCfg(f){const c=rcfg();f(c);rcfgSave(c);const keep=RQ.right||RQ.tried;if(!keep||!RQ.q)rStart();else if(RQ.state=='ask'){RQ.n--;rNewQ()}const sd=$('#rside');if(sd){const open=sd.querySelector('details').open;sd.innerHTML=rSettings();sd.querySelector('details').open=open}rDraw(false)}
setInterval(()=>{const c=rcfg();if(c.mode=='free'||!RQ.t0||RQ.end||!$('#rcardw'))return;RQ.sec=(Date.now()-RQ.t0)/1000;const tl=Math.max(0,+c.mode-Math.floor(RQ.sec));const e=$('#rtime');if(e)e.textContent=fmtT(tl);
 if(tl<=0){RQ.end=true;RQ.sec=+c.mode;if(RQ.right>=10)confetti();rDraw(false)}},250);
document.addEventListener('keydown',e=>{if(e.key!='Enter')return;const i=e.target.closest&&e.target.closest('#rinp,[data-rq="next"]');if(!i)return;e.preventDefault();if(RQ.state=='wrong'){RQ.state='ask';rNewQ();rDraw()}else rCheck()});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.rc){const k=t.dataset.rc,v=k=='pers'?+t.value:t.value;rSetCfg(c=>{c[k]=t.checked?[...new Set([...c[k],v])]:c[k].filter(x=>x!==v)})}
 if(t.dataset.rflag=='en')rSetCfg(c=>c.en=t.checked);if(t.dataset.rflag=='acc')rSetCfg(c=>c.acc=t.checked?'strict':'flex')});
document.addEventListener('click',e=>{let t;
 if(t=e.target.closest('[data-rq]')){const a=t.dataset.rq;if(a=='check')rCheck();else if(a=='next'){RQ.state='ask';rNewQ();rDraw()}else if(a=='again'){rStart();rDraw()}return}
 if(t=e.target.closest('[data-racc]')){const i=$('#rinp');if(i&&!i.readOnly){const s=i.selectionStart??i.value.length;i.value=i.value.slice(0,s)+t.dataset.racc+i.value.slice(i.selectionEnd??s);i.focus();i.setSelectionRange(s+1,s+1)}return}
 if(t=e.target.closest('[data-rmode]')){rSetCfg(c=>c.mode=t.dataset.rmode);rStart();rDraw();return}
 if(t=e.target.closest('[data-rall]')){e.preventDefault();const k=t.dataset.rall;rSetCfg(c=>c[k]=k=='pers'?[0,1,2,3,4,5]:TENSES.map(x=>x[0]));return}
 if(t=e.target.closest('[data-rnone]')){e.preventDefault();rSetCfg(c=>c.tenses=['pres']);return}});
