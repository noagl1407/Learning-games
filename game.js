(function(){
var $=function(s){return document.querySelector(s)};
var app=$('#app'),modal=$('#modal');
var SPK='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
var today=function(){return new Date().toLocaleDateString('en-CA')};

/* ---------- speech ---------- */
var ctts=null,ss=window.speechSynthesis||null;
function bestEn(vs){var en=vs.filter(function(v){return/^en/i.test(v.lang||'')});if(!en.length)return null;function sc(v){var k=0;if(/en[-_]US/i.test(v.lang))k+=4;else if(/en[-_]GB/i.test(v.lang))k+=3;if(/google|natural|enhanced|premium|neural|samantha/i.test(v.name))k+=3;if(v.localService===false)k+=1;if(/compact|robot|novelty/i.test(v.name))k-=3;return k}return en.slice().sort(function(a,b){return sc(b)-sc(a)})[0]}
function voiceFor(lang){if(!ss)return null;var vs=ss.getVoices();if(lang==='en'){var pref=S&&S.voiceEn?vs.filter(function(v){return v.name===S.voiceEn})[0]:null;return pref||bestEn(vs)}return vs.filter(function(v){return(v.lang||'').toLowerCase().indexOf(lang==='en'?'en':'he')===0})[0]||(lang==='he'?vs.filter(function(v){return(v.lang||'').toLowerCase().indexOf('iw')===0})[0]:null)||null}
function canHear(lang){return!!ctts||(!!ss&&(ss.getVoices().length===0?lang==='en':!!voiceFor(lang)))}
function bspeak(text,lang,slow){if(!ss)return;try{ss.cancel();var u=new SpeechSynthesisUtterance(text);var v=voiceFor(lang);u.lang=v?v.lang:(lang==='en'?'en-US':'he-IL');if(v)u.voice=v;u.rate=slow?.55:(lang==='en'?.75:.95);ss.speak(u)}catch(e){}}
function speak(text,lang,slow){if(ctts){ctts.speak(text,{language:lang,rate:slow?.7:(lang==='en'?.85:1)}).catch(function(){bspeak(text,lang,slow)})}else bspeak(text,lang,slow)}
function hush(){try{if(ss)ss.cancel()}catch(e){}try{if(ctts)ctts.stop()}catch(e){}}
if(ss){try{ss.getVoices();ss.onvoiceschanged=function(){if(typeof view!=='undefined'&&view==='parent')parent()}}catch(e){}}

/* ---------- sounds ---------- */
var ac=null;
function notes(fs,type,gap,vol){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();var t0=ac.currentTime;fs.forEach(function(f,i){var o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;var s=t0+i*gap;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(vol||.18,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.28);o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+.32)})}catch(e){}}
var tone=function(ok){ok?notes([660,880,1320],'triangle',.09):notes([300,220],'sine',.12)};
var fanfare=function(){notes([523,659,784,1047,784,1047],'triangle',.12,.2)};
function confetti(){var b=$('#burst'),cs=['#ffc83d','#ff5d73','#2ec4a6','#fff','#7c5cff'],h='';for(var i=0;i<44;i++)h+='<i style="left:'+rnd(100)+'%;background:'+pick(cs)+';animation-delay:'+(Math.random()*.5)+'s"></i>';b.innerHTML=h;setTimeout(function(){b.innerHTML=''},2400)}

/* ---------- art ---------- */
var GN=[['בומבי','סופר כוכבים בלילה'],['פיצי','הכי קטנה בכפר'],['טוטו','אופה עוגות פטריות'],['ניני','מדברת עם ציפורים'],['רופי','אלוף בקפיצה לשלוליות'],['לולי','אוספת אבנים צבעוניות'],['דודו','ישנוני ותמיד מפהק'],['צ׳יקי','הכי מהירה בכפר'],['בובו','בונה גשרים מזרדים'],['מימי','מציירת על עלים'],['קוקו','שר בבוקר עם התרנגול'],['זיזי','יודעת את כל לוח הכפל'],['גוגי','מגדל גזרים ענקיים'],['שושי','רוקדת בגשם'],['פופו','מספר בדיחות'],['תותי','אוהבת תותים'],['צביקי','שומר על השער'],['נונו','קורא ספרים ליד האח'],['ליבי','מנגנת בחליל'],['רוני','מטפס על עצים'],['פלפל','חריף ומצחיק'],['קשתית','אוספת צבעים של קשת'],['שמשון','חזק כמו נמלה'],['גליה','מכירה כל צדף בים'],['פטריק','גר בפטרייה אדומה'],['מנטה','מכינה תה מעשבים'],['כוכבי','מסתכל בטלסקופ'],['אגוזי','שומר אגוזים לחורף'],['עננה','רוכבת על עננים בחלומות'],['גלגל','ממציא מכונות'],['דבשה','חברה של הדבורים'],['שלגי','אוהב חורף ושלג'],['פרפרית','רצה עם פרפרים'],['צלצל','מצלצל בפעמון בבוקר'],['תפוחית','אוהבת תפוחים אדומים'],['נמנמה','ישנה בערסל'],['קפיצון','קופץ על קפיצים'],['אורית','מדליקה פנסים בלילה'],['שירשור','כותב שירים'],['ענקי','הכי גבוה בכפר']];
var GG=[['מלך הגמדים','שומר על כל הכפר'],['מלכת הגמדים','יודעת את כל התשובות'],['זהבי','נוצץ כמו שמש'],['ניצוץ','מדליק את הכוכבים'],['ברק','הכי מהיר בעולם'],['יהלומה','אוספת יהלומים'],['פז','מוצא אוצרות'],['אוצרית','שומרת על תיבת האוצר'],['כתרון','חולם להיות מלך'],['שמשית','מביאה את הבוקר']];
var HATC=['#e63946','#1d6fe0','#2a9d4b','#ff8c1a','#8e44ad','#ff5d9e','#00a6a6','#ffbe0b','#3a86ff','#c0392b'],BODC=['#2a9d4b','#e63946','#1d6fe0','#8e44ad','#ff8c1a','#00a6a6','#ff5d9e','#3a86ff','#ffbe0b','#6a4c93'],SKIN=['#ffd7b5','#f1c27d','#e0a77a','#c68642'];
function gnomeSVG(i,gold){var h=gold?'#f5c518':HATC[i%10],b=gold?'#e0a800':BODC[(i*3+1)%10],s=SKIN[(i*7)%4],beard=i%2===0;
 return'<svg viewBox="0 0 100 120" class="gnome" aria-hidden="true"><ellipse cx="50" cy="114" rx="30" ry="5" fill="rgba(0,0,0,.15)"/><rect x="34" y="94" width="12" height="17" rx="5" fill="#5b3a1e"/><rect x="54" y="94" width="12" height="17" rx="5" fill="#5b3a1e"/><path d="M24 100 Q24 68 50 66 Q76 68 76 100 Z" fill="'+b+'"/><circle cx="50" cy="56" r="18" fill="'+s+'"/>'
 +(beard?'<path d="M32 58 Q34 92 50 96 Q66 92 68 58 Q60 68 50 68 Q40 68 32 58Z" fill="#fff"/>':'<path d="M33 50 q-7 20 1 36" stroke="#c0712b" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M67 50 q7 20 -1 36" stroke="#c0712b" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M44 66 q6 5 12 0" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>')
 +'<circle cx="43" cy="53" r="2.6" fill="#222"/><circle cx="57" cy="53" r="2.6" fill="#222"/><circle cx="50" cy="60" r="5.5" fill="#f08a8a"/><path d="M28 46 L50 4 Q58 0 61 8 L74 46 Z" fill="'+h+'"/><rect x="26" y="42" width="50" height="8" rx="4" fill="'+(gold?'#fff3a0':'#fff')+'"/>'
 +(gold?'<path d="M84 18 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#ffd60a"/><path d="M14 30 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffd60a"/>':'')+'</svg>'}
var HATS={party:['כובע מסיבה',30,'<path d="M22 15 L30 -8 L38 15Z" fill="#ff5d73"/><path d="M25 8 L35 8 M27 2 L33 2" stroke="#fff" stroke-width="2"/><circle cx="30" cy="-8" r="3.5" fill="#ffc83d"/>'],beanie:['כובע גרב',40,'<path d="M14 17 Q30 -8 46 17Z" fill="#2ec4a6"/><rect x="13" y="13" width="34" height="5" rx="2.5" fill="#1a9c84"/><circle cx="30" cy="-1" r="4.5" fill="#fff"/>'],bow:['פפיון',35,'<path d="M30 48 l-10 -5 v10z M30 48 l10 -5 v10z" fill="#e63946"/><circle cx="30" cy="48" r="2.5" fill="#b8162a"/>'],cap:['כובע מצחייה',45,'<path d="M15 16 Q30 -4 45 16Z" fill="#1d6fe0"/><path d="M40 15 h15 q2 0 0 3 h-15z" fill="#16509f"/>'],flower:['פרח בשיער',50,'<circle cx="42" cy="10" r="4" fill="#ff7eb6"/><circle cx="48" cy="13" r="4" fill="#ff7eb6"/><circle cx="45" cy="5" r="4" fill="#ff7eb6"/><circle cx="39" cy="5" r="4" fill="#ff7eb6"/><circle cx="44" cy="9" r="3" fill="#ffd60a"/>'],top:['מגבעת',60,'<rect x="20" y="-8" width="20" height="20" rx="2" fill="#222"/><rect x="13" y="10" width="34" height="5" rx="2.5" fill="#222"/><rect x="20" y="5" width="20" height="4" fill="#e63946"/>'],wizard:['כובע קוסם',90,'<path d="M14 17 L33 -14 L46 17Z" fill="#5b3cc4"/><path d="M28 2 l1.5 3 3 .5 -2.2 2 .6 3 -2.9-1.5 -2.9 1.5 .6-3 -2.2-2 3-.5z" fill="#ffd60a"/><circle cx="38" cy="10" r="1.8" fill="#ffd60a"/>'],crown:['כתר',150,'<path d="M17 16 L17 1 L24 9 L30 -3 L36 9 L43 1 L43 16Z" fill="#ffc83d" stroke="#c8901a" stroke-width="1.5"/><circle cx="30" cy="10" r="2.5" fill="#e63946"/>']};
var DECO={flowers:['ערוגת פרחים',30,'<path d="M15 58V40M30 58V34M45 58V42" stroke="#2a9d4b" stroke-width="3"/><circle cx="15" cy="38" r="7" fill="#ff5d9e"/><circle cx="30" cy="31" r="8" fill="#ffd60a"/><circle cx="45" cy="40" r="7" fill="#8e44ad"/>'],tree:['עץ תפוחים',40,'<rect x="26" y="36" width="8" height="22" fill="#8b5a2b"/><circle cx="30" cy="25" r="20" fill="#2a9d4b"/><circle cx="22" cy="24" r="3.5" fill="#e63946"/><circle cx="36" cy="17" r="3.5" fill="#e63946"/><circle cx="38" cy="31" r="3.5" fill="#e63946"/>'],lamp:['פנס רחוב',50,'<rect x="28" y="16" width="4" height="42" fill="#444"/><path d="M19 17h22l-5-11h-12z" fill="#444"/><circle cx="30" cy="14" r="5" fill="#ffd60a"/>'],pond:['בריכת ברווזים',70,'<ellipse cx="30" cy="48" rx="28" ry="10" fill="#3a86ff"/><circle cx="32" cy="42" r="6" fill="#ffd60a"/><circle cx="37" cy="37" r="4.5" fill="#ffd60a"/><path d="M41 37l5 1.5-5 1.5z" fill="#ff8c1a"/>'],fountain:['מזרקה',90,'<path d="M30 28 Q16 10 8 44 M30 28 Q44 10 52 44" stroke="#3a86ff" stroke-width="3" fill="none"/><ellipse cx="30" cy="52" rx="27" ry="7" fill="#9bb0c8"/><rect x="26" y="28" width="8" height="24" fill="#9bb0c8"/>'],bridge:['גשר',110,'<path d="M2 50 Q30 18 58 50" stroke="#8b5a2b" stroke-width="7" fill="none"/><path d="M10 44v12M20 36v18M30 33v20M40 36v18M50 44v12" stroke="#8b5a2b" stroke-width="3"/>'],rainbow:['קשת בענן',160,'<path d="M4 58 A26 26 0 0 1 56 58" stroke="#e63946" stroke-width="5" fill="none"/><path d="M9 58 A21 21 0 0 1 51 58" stroke="#ff8c1a" stroke-width="5" fill="none"/><path d="M14 58 A16 16 0 0 1 46 58" stroke="#ffd60a" stroke-width="5" fill="none"/><path d="M19 58 A11 11 0 0 1 41 58" stroke="#2a9d4b" stroke-width="5" fill="none"/><path d="M24 58 A6 6 0 0 1 36 58" stroke="#1d6fe0" stroke-width="5" fill="none"/>'],castle:['טירה',300,'<rect x="10" y="24" width="40" height="34" fill="#c9b8e8"/><rect x="5" y="14" width="13" height="44" fill="#b39ddb"/><rect x="42" y="14" width="13" height="44" fill="#b39ddb"/><path d="M5 14l6.5-11 6.5 11zM42 14l6.5-11 6.5 11z" fill="#e63946"/><path d="M25 58v-14a5 5 0 0 1 10 0v14z" fill="#5b3a1e"/>']};
var SLOT={party:'h',beanie:'h',cap:'h',top:'h',wizard:'h',crown:'h',flower:'f',bow:'n'};
function wearItem(k){S.wear=(S.wear||[]).filter(function(x){return SLOT[x]!==SLOT[k]});S.wear.push(k)}
function catInner(hat){var arr=Array.isArray(hat)?hat:(hat?[hat]:[]);arr=['h','f','n'].map(function(sl){return arr.filter(function(x){return SLOT[x]===sl})[0]}).filter(Boolean);return'<path d="M13 22 L17 5 L27 16 Z" fill="#ff9f43"/><path d="M47 22 L43 5 L33 16Z" fill="#ff9f43"/><path d="M16 18 L18 10 L23 16Z M44 18 L42 10 L37 16Z" fill="#ffc9a0"/><ellipse cx="30" cy="54" rx="14" ry="10" fill="#ff9f43"/><circle cx="30" cy="30" r="17" fill="#ff9f43"/><path d="M22 18 q8 -3 16 0" stroke="#e07b1f" stroke-width="2.5" fill="none"/><circle cx="24" cy="28" r="2.6" fill="#222"/><circle cx="36" cy="28" r="2.6" fill="#222"/><circle cx="25" cy="27" r=".9" fill="#fff"/><circle cx="37" cy="27" r=".9" fill="#fff"/><path d="M28 33 h4 l-2 2.2z" fill="#e85d75"/><path d="M27 37 q3 2 6 0" stroke="#7a4a1d" stroke-width="1.3" fill="none"/><path d="M12 32 h9 M12 36 h9 M39 32 h9 M39 36 h9" stroke="#7a4a1d" stroke-width="1"/>'+arr.map(function(k){return HATS[k]?HATS[k][2]:''}).join('')}
function catSVG(hat){return'<svg viewBox="0 -16 60 82" class="catpic" aria-hidden="true">'+catInner(hat)+'</svg>'}
function decoSVG(k){return'<svg viewBox="0 0 60 60" aria-hidden="true">'+DECO[k][2]+'</svg>'}
var COIN='<svg viewBox="0 0 20 20" class="coinic" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#ffc83d" stroke="#c8901a" stroke-width="2"/><path d="M10 5v10M7 7.5h5a2 2 0 0 1 0 4H8" stroke="#c8901a" stroke-width="1.6" fill="none"/></svg>';
var CHEST_C='<svg viewBox="0 0 120 100"><rect x="15" y="40" width="90" height="52" rx="6" fill="#a0522d"/><path d="M15 46 Q60 4 105 46Z" fill="#c26a35"/><rect x="15" y="44" width="90" height="8" fill="#ffc83d"/><rect x="52" y="44" width="16" height="22" rx="3" fill="#ffc83d"/><circle cx="60" cy="58" r="3" fill="#7a3d16"/></svg>';
var CHEST_O='<svg viewBox="0 0 120 100"><path d="M15 40 Q60 -6 105 40 L105 30 Q60 -16 15 30Z" fill="#c26a35"/><circle cx="45" cy="38" r="8" fill="#ffc83d"/><circle cx="62" cy="34" r="9" fill="#ffd60a"/><circle cx="78" cy="39" r="8" fill="#ffc83d"/><rect x="15" y="40" width="90" height="52" rx="6" fill="#a0522d"/><rect x="15" y="40" width="90" height="8" fill="#ffc83d"/></svg>';

/* ---------- registry ---------- */
var WORLDS={math:{name:'חשבון',glyph:'×÷'},en:{name:'English',glyph:'Aa'},he:{name:'עברית',glyph:'אב'}};
var GAMES={mult:{w:'math',n:'כפל',s:'מלוח הכפל עד כפל דו־ספרתי',gen:genMult},div:{w:'math',n:'חילוק',s:'חילוק, שארית ובעיות',gen:genDiv},laws:{w:'math',n:'חוקי החשבון',s:'חוק החילוף וחוק הקיבוץ',gen:genLaws},geo:{w:'math',n:'צלעות וצורות',s:'נגדיות, חופפות, היקף',gen:genGeo},
 letters:{w:'en',n:'Letters',s:'אותיות באנגלית',gen:genLetters,hear:1},words:{w:'en',n:'Words',s:'מילים ומשפטים ראשונים',gen:genWords,hear:1},
 read:{w:'he',n:'הבנת הנקרא',s:'סיפורים ושאלות',read:1},roots:{w:'he',n:'שורש',s:'שורשים ומשפחות מילים',gen:genRoots},parts:{w:'he',n:'חלקי דיבר',s:'פועל, שם תואר, זכר ונקבה',gen:genParts}};
var MAXL=10;

/* ---------- state ---------- */
var KEY='kidgames.v1';
function fresh(){return{name:'אלופה',points:0,coins:0,levels:{},hist:[],mission:{d:'',w:[],r:false,spun:false},days:[],u:0,gn:[],gg:[],hats:[],hat:'',deco:[],chest:'',gate:{},gp:{},crowns:{},seen:[],voiceEn:'',wear:[],daily:{d:'',cnt:{},worlds:[]},quest:{d:'',games:[],done:[],spun:false},cap:3}}
var S=fresh();
try{var raw=localStorage.getItem(KEY);if(raw){var old=JSON.parse(raw);S=Object.assign(fresh(),old);if(old.coins===undefined)S.coins=Math.floor((old.points||0)/10)+20;if(S.mission&&S.mission.spun===undefined)S.mission.spun=false;if(old.wear===undefined)S.wear=old.hat?[old.hat]:[]}}catch(e){}
var lvl=function(g){return S.levels[g]||1};
var TITLES=[[0,'מתחילה'],[200,'חוקרת'],[600,'אלופה'],[1200,'כוכבת'],[2500,'גאונית'],[5000,'אגדה'],[9000,'אגדת־על']];
function title(){return TITLES.filter(function(t){return S.points>=t[0]}).pop()[1]}
function mission(){if(S.mission.d!==today())S.mission={d:today(),w:[],r:false,spun:false};return S.mission}
function streak(){var set={};S.days.forEach(function(d){set[d]=1});var n=0,d=new Date();while(set[d.toLocaleDateString('en-CA')]){n++;d.setDate(d.getDate()-1)}return n}
var NB=[['math','שכונת החשבון'],['en','שכונת האנגלית'],['he','שכונת העברית']];
function gnWorld(i){return i<15?'math':i<27?'en':'he'}
function daily(){if(!S.daily||S.daily.d!==today())S.daily={d:today(),cnt:{},worlds:[]};return S.daily}
function roundsToday(g){return daily().cnt[g]||0}
function locked(g){return S.cap>0&&roundsToday(g)>=S.cap}
function quest(){if(!S.quest||S.quest.d!==today()){var games=Object.keys(WORLDS).map(function(w){var best=null,bs=-1;Object.keys(GAMES).filter(function(id){return GAMES[id].w===w}).forEach(function(id){var rs=S.hist.filter(function(r){return r.g===id}),last=rs.length?rs[rs.length-1].ts:0,days=last?Math.min(30,(Date.now()-last)/864e5):30,c=0,n=0;rs.slice(-10).forEach(function(r){c+=r.c;n+=r.n});var acc=n?c/n:.5,sc=days*2+(1-acc)*6+(MAXL-lvl(id))*.3+Math.random()*1.5;if(sc>bs){bs=sc;best=id}});return best});S.quest={d:today(),games:games,done:[],spun:false};try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}return S.quest}
function suggest(g){var Q=quest(),c=Q.games.filter(function(x){return x!==g&&Q.done.indexOf(x)<0&&!locked(x)});Object.keys(GAMES).forEach(function(x){if(x!==g&&c.indexOf(x)<0&&!locked(x)&&GAMES[x].w!==GAMES[g].w)c.push(x)});Object.keys(GAMES).forEach(function(x){if(x!==g&&c.indexOf(x)<0&&!locked(x))c.push(x)});return c.slice(0,3)}
function sugBtns(g){var Q=quest(),l=suggest(g);if(!l.length)return'<p class="note">כל המשחקים נחים היום. נתראה מחר!</p>';return'<div class="sugg">'+l.map(function(x){var q=Q.games.indexOf(x)>=0&&Q.done.indexOf(x)<0;return'<button class="sbtn2 '+GAMES[x].w+'" data-g="'+x+'">'+(q?'★ ':'')+esc(GAMES[x].n)+(q?' · משימה':'')+'</button>'}).join('')+'</div>'}
function sleepy(){return'<div class="zz">'+gnomeSVG(6)+'<span>Z z z</span></div>'}
function restModal(g){openModal(sleepy()+'<h2>'+esc(GAMES[g].n)+' נח עד מחר</h2><p class="prompt">כבר שיחקת בו '+roundsToday(g)+' פעמים היום. בואי נחפש גמדים במשחק אחר:</p>'+sugBtns(g)+'<button class="ghost" id="mclose" style="width:100%;margin-top:10px">חזרה</button>')}
function award(gold,world){var have=gold?S.gg:S.gn,list=(gold?GG:GN).map(function(x,i){return i}).filter(function(i){return have.indexOf(i)<0&&(gold||!world||gnWorld(i)===world)});if(!list.length)return null;var i=pick(list);have.push(i);return{i:i,gold:gold}}
var db=null,dbq=Promise.resolve(),sent={};
function save(){S.u=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}pushDb()}
function pushDb(){if(!db)return;var snap=JSON.parse(JSON.stringify(S));dbq=dbq.then(function(){return db.doc('progress/main').set({name:snap.name,points:snap.points,coins:snap.coins,levels:snap.levels,gn:snap.gn,gg:snap.gg,hats:snap.hats,wear:snap.wear,deco:snap.deco,gp:snap.gp,crowns:snap.crowns,gate:snap.gate,u:snap.u,days:snap.days.slice(-60)}).then(function(){return snap.hist.slice(-30).reduce(function(p,r){var id='r'+r.ts;if(sent[id])return p;return p.then(function(){return db.doc('rounds/'+id).set(r)}).then(function(){sent[id]=1})},Promise.resolve())})}).catch(function(){})}
if(window.claude&&window.claude.use){
 window.claude.use('tts').then(function(t){ctts=t||null}).catch(function(){});
 window.claude.use('db').then(function(d){if(!d)return;db=d;var to=new Promise(function(res){setTimeout(function(){res(null)},10000)});Promise.race([d.doc('progress/main').get(),to]).then(function(r){var data=r&&(typeof r.data==='function'?r.data():r);if(data&&data.u&&data.u>S.u){['name','points','coins','levels','gn','gg','hats','wear','deco','gp','crowns','gate'].forEach(function(k){if(data[k]!==undefined)S[k]=data[k]});try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(view==='home')home()}pushDb()}).catch(function(){})}).catch(function(){});
}

/* ---------- home ---------- */
var view='home',R=null,shopTab='hats';
function pathDots(id){var L=lvl(id),gp=S.gp[id]||0,h='';for(var i=1;i<=MAXL;i++){h+='<i class="'+(i<=L?'on':'')+'"></i>';if(i===5)h+='<b class="gt '+(gp>=5?'on':'')+'" title="שער"></b>';}h+='<b class="gt crown '+(S.crowns[id]?'on':'')+'" title="כתר"></b>';return h}
function home(){view='home';hush();var Q=quest(),st=streak();
 var wsec=Object.keys(WORLDS).map(function(w){var W=WORLDS[w];return'<section class="world '+w+'"><div class="whead"><div class="glyph" '+(w==='en'?'dir="ltr"':'')+'>'+W.glyph+'</div><h2>'+W.name+'</h2></div><div class="games">'+Object.keys(GAMES).filter(function(id){return GAMES[id].w===w}).map(function(id){var g=GAMES[id],gate=S.gate[id],lk=locked(id),Qx=quest(),qp=Qx.games.indexOf(id)>=0&&Qx.done.indexOf(id)<0;return'<button class="gbtn '+(lk?'resting':'')+'" data-g="'+id+'"><span class="gtop"><b '+(w==='en'?'dir="ltr"':'')+'>'+g.n+'</b>'+(lk?'<em class="restbadge">נח עד מחר</em>':gate?'<em class="gatebadge">אתגר השער!</em>':qp?'<em class="questbadge">★ משימה</em>':S.crowns[id]?'<em class="crownbadge">כתר</em>':'<em class="lv">שלב '+lvl(id)+'</em>')+'</span><span>'+g.s+'</span><span class="dots" aria-label="שלב '+lvl(id)+' מתוך 10">'+pathDots(id)+'</span></button>'}).join('')+'</div></section>'}).join('');
 var chestOn=S.chest!==today(),wheelOn=Q.done.length===3&&!Q.spun;
 app.innerHTML='<header class="top"><div><h1>שלום, '+esc(S.name)+'!</h1><p>דרגה: '+title()+(st>1?' · '+st+' ימים ברצף':'')+' · '+S.points+' נקודות</p></div><div class="coin">'+COIN+'<span>'+S.coins+'</span></div></header>'
 +'<nav class="hubs"><button class="hub vil" id="village">'+gnomeSVG(4)+'<b>כפר הגמדים</b><span>'+(S.gn.length+S.gg.length)+' מתוך 50</span></button><button class="hub shop" id="shop">'+catSVG(S.wear)+'<b>החנות</b><span>כובעים וקישוטים</span></button>'
 +(wheelOn?'<button class="hub spin glow" id="wheel"><svg viewBox="0 0 40 40">'+wheelMini()+'</svg><b>גלגל המזל</b><span>מחכה לך!</span></button>':'<button class="hub chest '+(chestOn?'glow':'')+'" id="chest" '+(chestOn?'':'disabled')+'>'+(chestOn?CHEST_C:CHEST_O)+'<b>תיבת אוצר</b><span>'+(chestOn?'פתחי אותי!':'חוזרת מחר')+'</span></button>')+'</nav>'
 +'<section class="card mission"><h2>'+(Q.done.length===3?'כל המשימות של היום הושלמו!':'המשימות של היום')+'</h2><p>'+(Q.done.length===3?(Q.spun?'קיבלת את כל הפרסים של היום. אפשר להמשיך לשחק במשחקים אחרים.':'סובבי את גלגל המזל וקבלי פרס!'):'כל משימה נותנת 15 מטבעות. שלוש משימות פותחות את גלגל המזל.')+'</p><div class="mrow">'+Q.games.map(function(id){var d=Q.done.indexOf(id)>=0;return'<button class="mstep '+GAMES[id].w+' '+(d?'done':'')+'" data-g="'+id+'" '+(d?'disabled':'')+'>'+(d?'✓ ':'★ ')+esc(GAMES[id].n)+'</button>'}).join('')+'</div></section>'
 +wsec+'<button class="parentbtn" id="pbtn"><span class="fill"></span><span style="position:relative">אזור הורים · לחיצה ארוכה</span></button>';
 window.scrollTo(0,0)}
function wheelMini(){var c=['#ff5d73','#ffc83d','#2ec4a6','#3a86ff','#8e44ad','#ff8c1a'],h='';for(var i=0;i<6;i++){var a0=(i*60-90)*Math.PI/180,a1=((i+1)*60-90)*Math.PI/180;h+='<path d="M20 20 L'+(20+18*Math.cos(a0))+' '+(20+18*Math.sin(a0))+' A18 18 0 0 1 '+(20+18*Math.cos(a1))+' '+(20+18*Math.sin(a1))+'Z" fill="'+c[i]+'"/>'}return h+'<circle cx="20" cy="20" r="4" fill="#fff"/>'}

/* ---------- play ---------- */
function startRound(g){if(locked(g)){restModal(g);return}var G=GAMES[g],L=lvl(g),gate=S.gate[g]||0,qs=[],hear=canHear('en');
 if(G.read){qs=readRound(gate?(gate===5?5:10):L,S.seen);qs.forEach(function(q){if(S.seen.indexOf(q.story)<0)S.seen.push(q.story)});S.seen=S.seen.slice(-12)}
 else{var seen={},tries=0,N=gate?10:8;while(qs.length<N&&tries<120){tries++;var lv=gate?1+rnd(gate):L;var q=G.gen(lv,hear);if(seen[q.tag]&&tries<100)continue;seen[q.tag]=1;qs.push(q)}}
 R={g:g,L:L,gate:gate,qs:qs,i:0,c:0,res:[],start:Date.now(),act:0,qt:0,streak:0,pts:0,miss:[]};
 var n=qs.length,need=Math.ceil(n*(gate?.8:.75));R.need=need;
 app.innerHTML='<div class="bar"><button class="back" id="back" aria-label="חזרה">→</button><h2>'+esc(G.n)+'</h2><span class="chip '+(gate?'gatechip':'')+'">'+(gate?'אתגר השער':'שלב '+L)+'</span><span class="chip">'+COIN+'<span id="cc">'+S.coins+'</span></span>'+mushSVG()+'</div>'
 +'<div class="pgrid"><div><div id="qa"></div><div id="fb"></div></div><div class="ladcol">'+ladderSVG(n)+'<div class="turbo" id="turbo">טורבו!</div></div></div>';
 showQ()}
function mushSVG(){return'<svg viewBox="0 0 40 40" class="mush" aria-label="גמד מתחבא"><g id="peek" style="transform:translateY(16px)"><path d="M14 24 L21 3 Q24 2 25 5 L28 24Z" fill="#e63946"/></g><path d="M3 24 Q20 2 37 24Z" fill="#ff5d73"/><circle cx="12" cy="17" r="2.5" fill="#fff"/><circle cx="22" cy="12" r="2.5" fill="#fff"/><circle cx="29" cy="19" r="2" fill="#fff"/><rect x="14" y="23" width="12" height="14" rx="4" fill="#fff3e0"/></svg>'}
var LAD={top:58,bot:300};
function ladderSVG(n){var step=(LAD.bot-LAD.top)/n,r='';for(var k=0;k<=n;k++){var y=LAD.bot-k*step;r+='<line x1="12" x2="52" y1="'+y+'" y2="'+y+'" stroke="#8b5a2b" stroke-width="5" stroke-linecap="round"/>'}
 return'<svg viewBox="0 -14 64 340" class="ladder" aria-hidden="true"><path d="M4 44 L32 14 L60 44Z" fill="#e63946"/><rect x="12" y="42" width="40" height="16" fill="#fff3c4"/><rect x="27" y="47" width="10" height="11" fill="#8b5a2b"/><path d="M32 -12 l3.5 7 7.5 1 -5.5 5 1.4 7.5 -6.9-3.6 -6.9 3.6 1.4-7.5 -5.5-5 7.5-1z" fill="#ffd60a" id="star"/><line x1="12" y1="'+LAD.top+'" x2="12" y2="'+(LAD.bot+18)+'" stroke="#a0522d" stroke-width="6" stroke-linecap="round"/><line x1="52" y1="'+LAD.top+'" x2="52" y2="'+(LAD.bot+18)+'" stroke="#a0522d" stroke-width="6" stroke-linecap="round"/>'+r
 +'<g id="catg" style="transform:translate(2px,'+(LAD.bot-58)+'px)"><g transform="scale(1)">'+catInner(S.wear)+'</g><path id="fire" d="M30 66 q-8 10 0 20 q8 -10 0 -20z" fill="#ff8c1a" style="opacity:0"/></g></svg>'}
function setCat(k){var n=R.qs.length,step=(LAD.bot-LAD.top)/n,y=LAD.bot-k*step-58;var g=$('#catg');if(g)g.style.transform='translate(2px,'+y+'px)';var p=$('#peek');if(p)p.style.transform='translateY('+(16-18*Math.min(1,R.c/R.need))+'px)';var on=R.streak>=3;var f=$('#fire');if(f)f.style.opacity=on?1:0;var tb=$('#turbo');if(tb)tb.classList.toggle('on',on)}
function sayBtn(text,lang,small){return'<button class="say '+(lang==='he'?'he':'')+' '+(small?'small':'')+'" data-say="'+esc(text)+'" data-lang="'+lang+'" aria-label="השמעה">'+SPK+'</button>'+(lang==='en'?'<button class="say slow '+(small?'small':'')+'" data-say="'+esc(text)+'" data-lang="en" data-slow="1" aria-label="השמעה לאט"><span>🐢</span></button>':'')}
function showQ(){view='play';var q=R.qs[R.i];R.qt=Date.now();
 $('#qa').innerHTML='<div class="q">'+'<p class="qn">שאלה '+(R.i+1)+' מתוך '+R.qs.length+'</p>'
 +(q.passage?'<div class="passage"><div class="ptitle">'+sayBtn(q.passage,'he',true)+'<b>'+esc(q.title)+'</b></div>'+esc(q.passage)+'</div>':'')
 +(q.visual||'')+(q.hexpr?'<div class="hexpr '+(q.small?'smallx':'')+'">'+esc(q.hexpr)+'</div>':'')+'<p class="prompt">'+esc(q.prompt)+'</p>'+(q.expr?'<div class="expr">'+esc(q.expr)+'</div>':'')
 +(q.say&&!q.passage?'<div style="margin:6px 0">'+sayBtn(q.say[0],q.say[1])+'</div>':'')+'</div>'
 +'<div class="opts '+(q.wide?'wide':'')+' '+(q.cls||'')+'">'+q.opts.map(function(o,i){return'<button class="opt" data-i="'+i+'">'+o.h+'</button>'}).join('')+'</div>';
 $('#fb').innerHTML='';setCat(R.c);
 if(q.i===undefined&&R.i>0){var top=$('#qa').getBoundingClientRect().top;if(top<0)window.scrollTo({top:window.scrollY+top-10,behavior:'smooth'})}
 if(q.auto&&q.say)setTimeout(function(){speak(q.say[0],q.say[1])},250)}
function answer(i){var q=R.qs[R.i],btns=[].slice.call(document.querySelectorAll('.opt'));if(!btns.length||btns[0].disabled)return;btns.forEach(function(b){b.disabled=true});
 R.act+=Math.min(90,(Date.now()-R.qt)/1000);var ok=q.opts[i].v===q.ans;R.res[R.i]=ok;
 var ci=-1;q.opts.forEach(function(x,k){if(x.v===q.ans)ci=k});btns[ci].classList.add('ok');
 if(ok){R.c++;R.streak++;var p=10+(R.streak>=3?5:0);R.pts+=p;tone(true);setCat(R.c);$('#fb').innerHTML='<div class="fb good">'+pick(['מעולה!','כל הכבוד!','נכון!','יופי!','אלופה!','החתול מטפס!'])+' +'+p+'</div>';setTimeout(next,1050)}
 else{R.streak=0;setCat(R.c);btns[i].classList.add('no');R.miss.push(q.tag);tone(false);$('#fb').innerHTML='<div class="fb"><p><b>כמעט!</b> '+esc(q.ex)+' '+(q.exH||'')+'</p><button class="next" id="next">הבא ←</button></div>';var f=$('#fb');if(f.scrollIntoView)f.scrollIntoView({behavior:'smooth',block:'nearest'})}}
function next(){R.i++;if(R.i<R.qs.length)showQ();else endRound()}
function endRound(){var D=daily(),wW=GAMES[R.g].w,roundNo=(D.cnt[R.g]||0)+1;D.cnt[R.g]=roundNo;if(D.worlds.indexOf(wW)<0)D.worlds.push(wW);var full=roundNo<=2,allW=D.worlds.length===3,rest=S.cap>0&&roundNo>=S.cap;var n=R.qs.length,acc=R.c/n,perfect=R.c===n,stars=acc>=.85?3:acc>=.6?2:1,L=R.L,g=R.g,nl=L,msgs=[],gnome=null,extra=0;
 if(R.gate){if(R.c>=R.need){S.gp[g]=Math.max(S.gp[g]||0,R.gate);delete S.gate[g];if(R.gate===5){nl=6;msgs.push('עברת את השער! נפתח שלב 6')}else{S.crowns[g]=true;msgs.push('קיבלת כתר במשחק הזה!')}extra+=60;gnome=award(false,wW)||award(true)}else msgs.push('כמעט! צריך '+R.need+' תשובות נכונות כדי לעבור את השער. נסי שוב.')}
 else{if(acc>=.85){if(L===5&&!((S.gp[g]||0)>=5)){S.gate[g]=5;msgs.push('נפתח אתגר השער! עברי אותו כדי להגיע לשלב 6')}else if(L===MAXL&&!S.crowns[g]){S.gate[g]=10;msgs.push('נפתח אתגר השער האחרון! עברי אותו וקבלי כתר')}else if(L<MAXL){nl=L+1;msgs.push('עלית לשלב '+nl+'!')}}else if(acc<=.4&&L>1){nl=L-1}
  if(full){if(perfect&&allW)gnome=award(true)||award(false,wW);else if(R.c>=R.need)gnome=award(false,wW)}}
 S.levels[g]=nl;var bonus=stars*5;S.points+=R.pts+bonus;var coins=R.c+stars*2+(perfect?5:0);if(!full)coins=Math.ceil(coins/2);coins+=extra;if(full&&!gnome&&R.c>=R.need&&!GN.some(function(x,i){return gnWorld(i)===wW&&S.gn.indexOf(i)<0})){coins+=20}
 var Q=quest(),qdone=false,mdone=false;if(Q.games.indexOf(g)>=0&&Q.done.indexOf(g)<0){Q.done.push(g);coins+=15;qdone=true;if(Q.done.length===3){S.points+=50;mdone=true}}S.coins+=coins;
 if(S.days.indexOf(today())<0)S.days.push(today());
 S.hist.push({ts:R.start,d:Math.round(R.act),g:g,l:L,gate:R.gate||0,c:R.c,n:n,nl:nl,w:wW,m:R.miss.slice(0,6),gn:gnome?(gnome.gold?'g':'')+gnome.i:''});if(S.hist.length>800)S.hist=S.hist.slice(-800);
 save();if(gnome||mdone||nl>L||R.gate)setTimeout(confetti,200);if(gnome)fanfare();view='end';hush();
 var gn=gnome?(gnome.gold?GG:GN)[gnome.i]:null;
 app.innerHTML='<div class="q end"><div class="stars">'+[1,2,3].map(function(i){return i<=stars?'★':'<span class="off">★</span>'}).join('')+'</div><h2>'+(perfect?'מושלם!':stars===3?'מדהים!':stars===2?'עבודה טובה!':'יופי שניסית!')+'</h2><p class="prompt">ענית נכון על '+R.c+' מתוך '+n+'</p>'
 +(gn?'<div class="reveal '+(gnome.gold?'gold':'')+'">'+gnomeSVG(gnome.i,gnome.gold)+'<div><b>'+(gnome.gold?'גמד זהב נדיר!':'מצאת גמד!')+'</b><p>'+esc(gn[0])+' · '+esc(gn[1])+'</p><p class="note">הוא עבר לגור בכפר הגמדים</p></div></div>':(!full?'<div class="hint">'+mushSVG()+'<p>בסבב השלישי באותו משחק הגמדים כבר ישנים. גמדים חדשים מחכים במשחקים אחרים!</p></div>':R.c>=R.need?'':'<div class="hint">'+mushSVG()+'<p>הגמד כמעט התגלה! צריך '+R.need+' תשובות נכונות כדי למצוא אותו.</p></div>'))
 +'<p class="earn">'+COIN+' +'+coins+' מטבעות · ★ +'+(R.pts+bonus)+' נקודות</p>'
 +msgs.map(function(x){return'<div class="lvlup">'+esc(x)+'</div>'}).join('')+(nl<L?'<p class="note">ננסה שוב שלב קצת יותר קל, ואז נעלה.</p>':'')
 +(qdone&&!mdone?'<div class="lvlup pink">משימה הושלמה! +15 מטבעות</div>':'')+(mdone?'<div class="lvlup pink">כל המשימות של היום הושלמו! מחכה לך סיבוב בגלגל המזל</div><button class="next" id="wheel" style="margin-top:10px">לגלגל המזל!</button>':'')
 +(rest?'<div class="restbox">'+sleepy()+'<div><b>כל הכבוד על ההתמדה ב'+esc(GAMES[g].n)+'!</b><p>הגמדים של המשחק הזה הלכו לישון עד מחר. בואי נחפש גמדים במשחק אחר:</p></div></div>'+sugBtns(g)+'<button class="ghost" id="home" style="width:100%;margin-top:10px">לתפריט</button></div>':'<div class="row2"><button class="next" data-g="'+g+'">עוד סבב</button><button class="ghost" id="home">לתפריט</button></div></div>');window.scrollTo(0,0)}

/* ---------- village & shop ---------- */
function village(){view='village';var own=S.gn.length+S.gg.length;
 app.innerHTML='<div class="bar"><button class="back" id="back" aria-label="חזרה">→</button><h2>כפר הגמדים</h2><span class="chip">'+own+' / 50</span></div>'
 +'<div class="scene">'+(S.deco.length?S.deco.map(function(k){return'<div class="deco">'+decoSVG(k)+'</div>'}).join(''):'<p>אפשר לקשט את הכפר בחנות</p>')+'</div>'
 +'<div class="card"><h3 class="sub">גמדי זהב · '+S.gg.length+' / 10</h3><p class="note">גמד זהב מתגלה בסבב בלי אף טעות, ביום שבו שיחקת בכל שלושת העולמות.</p><div class="vgrid">'+GG.map(function(x,i){var h=S.gg.indexOf(i)>=0;return'<button class="gcard gold '+(h?'':'sil')+'" '+(h?'data-gn="g'+i+'"':'disabled')+'>'+gnomeSVG(i,true)+'<span>'+(h?esc(x[0]):'?')+'</span></button>'}).join('')+'</div>'
 +NB.map(function(nb){var ids=GN.map(function(x,i){return i}).filter(function(i){return gnWorld(i)===nb[0]}),hv=ids.filter(function(i){return S.gn.indexOf(i)>=0}).length;return'<h3 class="sub">'+nb[1]+' · '+hv+' / '+ids.length+'</h3><div class="vgrid">'+ids.map(function(i){var h=S.gn.indexOf(i)>=0;return'<button class="gcard '+(h?'':'sil')+'" '+(h?'data-gn="'+i+'"':'disabled')+'>'+gnomeSVG(i)+'<span>'+(h?esc(GN[i][0]):'?')+'</span></button>'}).join('')+'</div>'}).join('')+'<p class="note">מוצאים גמד בסבב עם 6 תשובות נכונות או יותר, בשני הסבבים הראשונים של כל משחק ביום. בכל משחק מתגלים רק הגמדים של השכונה שלו.</p></div>';window.scrollTo(0,0)}
function shop(){view='shop';var items=shopTab==='hats'?HATS:DECO;
 app.innerHTML='<div class="bar"><button class="back" id="back" aria-label="חזרה">→</button><h2>החנות</h2><span class="chip">'+COIN+S.coins+'</span></div>'
 +(shopTab==='hats'?'<div class="mycat">'+catSVG(S.wear)+'<div><b>החתול שלך</b><p class="note">אפשר ללבוש כמה דברים יחד: כובע אחד, פרח ופפיון. כל מה שקנית נשאר שלך.</p></div></div>':'<div class="mycat"><div><b>הכפר שלך</b><p class="note">כל קישוט שקונים נשאר בכפר הגמדים ומצטרף לקודמים.</p></div></div>')+'<div class="tabs"><button class="tab '+(shopTab==='hats'?'on':'')+'" data-tab="hats">כובעים לחתול</button><button class="tab '+(shopTab==='deco'?'on':'')+'" data-tab="deco">קישוטים לכפר</button></div>'
 +'<div class="sgrid">'+Object.keys(items).map(function(k){var it=items[k],own=shopTab==='hats'?S.hats.indexOf(k)>=0:S.deco.indexOf(k)>=0,wear=(S.wear||[]).indexOf(k)>=0,btn;
  if(shopTab==='hats')btn=own?(wear?'<button class="sbtn on" data-unwear="'+k+'">לובש ✓ · להוריד</button>':'<button class="sbtn" data-wear="'+k+'">ללבוש</button>'):(S.coins>=it[1]?'<button class="sbtn buy" data-buy="'+k+'">'+COIN+it[1]+'</button>':'<button class="sbtn" disabled>חסרים '+(it[1]-S.coins)+'</button>');
  else btn=own?'<button class="sbtn on" disabled>בכפר ✓</button>':(S.coins>=it[1]?'<button class="sbtn buy" data-buy="'+k+'">'+COIN+it[1]+'</button>':'<button class="sbtn" disabled>חסרים '+(it[1]-S.coins)+'</button>');
  return'<div class="scard">'+(shopTab==='hats'?catSVG(k):decoSVG(k))+'<b>'+esc(it[0])+'</b>'+btn+'</div>'}).join('')+'</div>';}

/* ---------- modals ---------- */
function openModal(h){modal.innerHTML='<div class="mbox">'+h+'</div>';modal.hidden=false}
function closeModal(){modal.hidden=true;modal.innerHTML='';if(view==='home')home()}
function openChest(){if(S.chest===today())return;openModal('<h2>תיבת האוצר של היום</h2><button class="chestbtn" id="openchest">'+CHEST_C+'</button><p class="note">הקישי על התיבה</p>')}
function chestPrize(){S.chest=today();var g=Math.random()<.2?award(false):null,c=10+rnd(31);S.coins+=c;save();notes([784,988,1175],'triangle',.1);confetti();
 openModal('<h2>הפתעה!</h2><div class="chestbtn">'+CHEST_O+'</div><p class="big2">'+COIN+' +'+c+'</p>'+(g?'<div class="reveal">'+gnomeSVG(g.i)+'<div><b>וגם גמד!</b><p>'+esc(GN[g.i][0])+'</p></div></div>':'')+'<button class="next" id="mclose">יופי!</button>')}
var WHEEL=[['20','c',20],['גמד','g'],['40','c',40],['כובע','h'],['60','c',60],['100','c',100]],WW=[30,15,25,12,13,5],WC=['#ff5d73','#ffc83d','#2ec4a6','#3a86ff','#8e44ad','#ff8c1a'];
function openWheel(){var m=quest();if(m.done.length<3||m.spun)return;var h='';for(var i=0;i<6;i++){var a0=(i*60-90)*Math.PI/180,a1=((i+1)*60-90)*Math.PI/180,am=((i*60+30)-90)*Math.PI/180;h+='<path d="M100 100 L'+(100+95*Math.cos(a0))+' '+(100+95*Math.sin(a0))+' A95 95 0 0 1 '+(100+95*Math.cos(a1))+' '+(100+95*Math.sin(a1))+'Z" fill="'+WC[i]+'" stroke="#fff" stroke-width="3"/><text x="'+(100+62*Math.cos(am))+'" y="'+(100+62*Math.sin(am)+7)+'" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Rubik,sans-serif">'+WHEEL[i][0]+'</text>'}
 openModal('<h2>גלגל המזל</h2><svg viewBox="0 0 200 215" class="wheel"><g id="wg">'+h+'<circle cx="100" cy="100" r="16" fill="#fff"/></g><path d="M100 18 L90 0 L110 0Z" fill="#1d2340"/></svg><button class="next" id="spin">סובבי!</button>')}
function spin(){var m=quest();if(m.spun)return;m.spun=true;var r=Math.random()*100,i=0,acc=0;for(;i<6;i++){acc+=WW[i];if(r<acc)break}if(i>5)i=0;var deg=360*5+(360-(i*60+30));var b=$('#spin');if(b)b.style.visibility='hidden';
 var wg=$('#wg');if(wg)wg.style.transform='rotate('+deg+'deg)';
 var P=WHEEL[i],txt='';if(P[1]==='c'){S.coins+=P[2];txt=COIN+' +'+P[2]+' מטבעות!'}else if(P[1]==='g'){var g=award(false);if(g)txt='גמד חדש: '+esc(GN[g.i][0])+'!';else{S.coins+=50;txt=COIN+' +50 מטבעות!'}}else{var free=Object.keys(HATS).filter(function(k){return S.hats.indexOf(k)<0});if(free.length){var k=pick(free);S.hats.push(k);wearItem(k);txt='כובע חדש לחתול: '+HATS[k][0]+'!'}else{S.coins+=50;txt=COIN+' +50 מטבעות!'}}
 save();setTimeout(function(){fanfare();confetti();var mb=modal.querySelector('.mbox');if(mb)mb.insertAdjacentHTML('beforeend','<p class="big2">'+txt+'</p><button class="next" id="mclose">איזה כיף!</button>')},3700)}
function gnomeInfo(id){var gold=id[0]==='g',i=+id.replace('g',''),x=(gold?GG:GN)[i];openModal('<div class="reveal '+(gold?'gold':'')+'" style="justify-content:center">'+gnomeSVG(i,gold)+'</div><h2>'+esc(x[0])+'</h2><p class="prompt">'+esc(x[1])+'</p><button class="next" id="mclose">סגירה</button>')}

/* ---------- parent ---------- */
var fmtMin=function(s){return s<60?'פחות מדקה':Math.round(s/60)+' דק׳'};
var dLabel=function(ts){return new Date(ts).toLocaleDateString('he-IL',{weekday:'short',day:'numeric',month:'numeric'})};
function parentData(){var H=S.hist,days=[];for(var k=0;k<7;k++){var d=new Date();d.setDate(d.getDate()-k);var key=d.toLocaleDateString('en-CA');var rs=H.filter(function(r){return new Date(r.ts).toLocaleDateString('en-CA')===key});if(rs.length){var c=0,n=0,t=0,ws=[];rs.forEach(function(r){c+=r.c;n+=r.n;t+=r.d;var ww=GAMES[r.g]?GAMES[r.g].w:'';if(ww&&ws.indexOf(ww)<0)ws.push(ww)});days.push({ts:d.getTime(),t:t,r:rs.length,acc:Math.round(c*100/n),wn:ws.map(function(x){return WORLDS[x].name}).join(', ')})}}
 var games=Object.keys(GAMES).map(function(id){var all=H.filter(function(r){return r.g===id}),rs=all.slice(-10),c=0,n=0;rs.forEach(function(r){c+=r.c;n+=r.n});return{id:id,name:GAMES[id].n,l:lvl(id),r:all.length,acc:n?Math.round(c*100/n):null,crown:!!S.crowns[id],gate:S.gate[id]}});
 var cnt={};H.slice(-60).forEach(function(r){r.m.forEach(function(t){var k=(GAMES[r.g]?GAMES[r.g].n:r.g)+': '+t;cnt[k]=(cnt[k]||0)+1})});var weak=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]}).slice(0,8);return{days:days,games:games,weak:weak}}
function reportText(){var P=parentData(),L=['דוח למידה – '+S.name,'הופק: '+dLabel(Date.now()),'נקודות: '+S.points+' · דרגה: '+title()+' · מטבעות: '+S.coins,'גמדים: '+S.gn.length+'/40 · גמדי זהב: '+S.gg.length+'/10','','7 הימים האחרונים:'];
 if(!P.days.length)L.push('• עוד לא שיחקה השבוע');P.days.forEach(function(d){L.push('• '+dLabel(d.ts)+': '+fmtMin(d.t)+', '+d.r+' סבבים, '+d.acc+'% הצלחה ('+d.wn+')')});
 L.push('','שלבים והצלחה (10 סבבים אחרונים):');P.games.forEach(function(g){L.push('• '+g.name+': שלב '+g.l+'/10'+(g.crown?' + כתר':'')+(g.gate?' (ממתין לאתגר שער)':'')+(g.acc!==null?', '+g.acc+'% הצלחה':', עוד לא שיחקה'))});
 if(P.weak.length){L.push('','כדאי לחזק:');P.weak.forEach(function(w){L.push('• '+w)})}
 L.push('','סבבים אחרונים:');S.hist.slice(-10).reverse().forEach(function(r){L.push('• '+dLabel(r.ts)+' '+new Date(r.ts).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'})+' – '+(GAMES[r.g]?GAMES[r.g].n:r.g)+', '+(r.gate?'אתגר שער':'שלב '+r.l)+': '+r.c+'/'+r.n+' ('+fmtMin(r.d)+')')});return L.join('\n')}
function voicePicker(){if(!ss)return'<p class="note">בטלפון הזה אין קריין מובנה.</p>';var en=ss.getVoices().filter(function(v){return/^en/i.test(v.lang||'')});if(!en.length)return'<p class="note">לא נמצא קול באנגלית. אפשר להוריד קול בהגדרות הטלפון, תחת "המרת טקסט לדיבור".</p>';var cur=(voiceFor('en')||{}).name;return'<div class="vlist">'+en.map(function(v){return'<button class="vbtn '+(v.name===cur?'on':'')+'" data-voice="'+esc(v.name)+'"><span dir="ltr">'+esc(v.name)+'</span> <small dir="ltr">'+esc(v.lang)+'</small></button>'}).join('')+'</div><p class="note">לחיצה על קול בוחרת אותו ומשמיעה דוגמה. אם כל הקולות לא ברורים, אפשר להוריד קול איכותי יותר בהגדרות הטלפון, תחת "המרת טקסט לדיבור".</p>'}
function parent(){view='parent';hush();var P=parentData();
 app.innerHTML='<div class="bar"><button class="back" id="back" aria-label="חזרה">→</button><h2>אזור הורים</h2></div><div class="card parent"><h2>הדוח של '+esc(S.name)+'</h2><p class="note">'+(db?'הדוחות נשמרים גם אצל Claude, ואפשר לבקש ממנו סיכום בצ׳אט.':'הדוחות נשמרים במכשיר הזה. כדי לקבל אותם, העתיקי את הדוח ושלחי לעצמך או הדביקי בצ׳אט עם Claude.')+'</p>'
 +'<div class="prow"><button class="pbtn" id="copy">העתקת הדוח</button><span class="note" id="copied"></span></div>'
 +'<div class="stats"><div><b>'+S.points+'</b><span>נקודות</span></div><div><b>'+S.coins+'</b><span>מטבעות</span></div><div><b>'+(S.gn.length+S.gg.length)+'</b><span>גמדים</span></div><div><b>'+Object.keys(S.crowns).length+'</b><span>כתרים</span></div></div>'
 +'<h3>7 הימים האחרונים</h3>'+(P.days.length?'<table class="stack"><thead><tr><th>יום</th><th>זמן</th><th>סבבים</th><th>הצלחה</th><th>עולמות</th></tr></thead><tbody>'+P.days.map(function(d){return'<tr><td>'+dLabel(d.ts)+'</td><td class="n">'+fmtMin(d.t)+'</td><td class="n">'+d.r+'</td><td class="n">'+d.acc+'%</td><td>'+esc(d.wn)+'</td></tr>'}).join('')+'</tbody></table>':'<p class="note">עוד לא שיחקה השבוע.</p>')
 +'<h3>לפי משחק</h3><table class="stack"><thead><tr><th>משחק</th><th>שלב</th><th>סבבים</th><th>הצלחה</th></tr></thead><tbody>'+P.games.map(function(g){return'<tr><td>'+esc(g.name)+(g.crown?' (כתר)':'')+'</td><td class="n">'+g.l+'/10</td><td class="n">'+g.r+'</td><td class="n">'+(g.acc===null?'–':g.acc+'%')+'</td></tr>'}).join('')+'</tbody></table>'
 +'<h3>כדאי לחזק</h3>'+(P.weak.length?P.weak.map(function(w){return'<span class="tag">'+esc(w)+'</span>'}).join(''):'<p class="note">עוד אין מספיק נתונים.</p>')
 +'<h3>כמה סבבים ביום לכל משחק</h3><div class="prow">'+[2,3,4,0].map(function(v){return'<button class="pbtn '+(S.cap===v?'':'off')+'" data-cap="'+v+'">'+(v||'ללא הגבלה')+'</button>'}).join('')+'</div><p class="note">אחרי המספר הזה המשחק נח עד מחר. מהסבב השלישי באותו משחק אין גמדים, והמטבעות יורדים לחצי.</p>'+'<h3>הקול באנגלית</h3>'+voicePicker()+'<h3>הגדרות</h3><label class="note" for="nm">איך לקרוא לה במשחק</label><div class="prow"><input id="nm" value="'+esc(S.name)+'" maxlength="20"><button class="pbtn" id="savenm">שמירה</button></div>'
 +'<h3>התחלה מחדש</h3><div class="prow" id="rz"><button class="pbtn warn" id="reset">איפוס כל ההתקדמות</button></div></div>';window.scrollTo(0,0)}

/* ---------- events ---------- */
var holdT=null;
app.addEventListener('pointerdown',function(e){var b=e.target.closest('#pbtn');if(!b)return;b.classList.add('hold');holdT=setTimeout(function(){b.classList.remove('hold');parent()},1500)});
['pointerup','pointerleave','pointercancel'].forEach(function(ev){app.addEventListener(ev,function(){clearTimeout(holdT);var b=$('#pbtn');if(b)b.classList.remove('hold')})});
app.addEventListener('contextmenu',function(e){if(e.target.closest('#pbtn'))e.preventDefault()});
function onClick(e){var t=e.target,x;
 if((x=t.closest('[data-say]'))){speak(x.dataset.say,x.dataset.lang,!!x.dataset.slow);return}
 if((x=t.closest('[data-voice]'))){S.voiceEn=x.dataset.voice;save();speak('T, for tree. C, for cat. I see a dog.','en');parent();return}
 if((x=t.closest('[data-g]'))){closeModal();startRound(x.dataset.g);return}
 if((x=t.closest('.opt'))){answer(+x.dataset.i);return}
 if(t.closest('#next')){next();return}
 if(t.closest('#home')||t.closest('#back')){home();return}
 if(t.closest('#village')){village();return}
 if(t.closest('#shop')){shop();return}
 if(t.closest('#chest')){openChest();return}
 if(t.closest('#openchest')){chestPrize();return}
 if(t.closest('#wheel')){openWheel();return}
 if(t.closest('#spin')){spin();return}
 if(t.closest('#mclose')){closeModal();return}
 if((x=t.closest('[data-gn]'))){gnomeInfo(x.dataset.gn);return}
 if((x=t.closest('[data-tab]'))){shopTab=x.dataset.tab;shop();return}
 if((x=t.closest('[data-buy]'))){var k=x.dataset.buy,it=(shopTab==='hats'?HATS:DECO)[k];if(S.coins>=it[1]){S.coins-=it[1];if(shopTab==='hats'){S.hats.push(k);wearItem(k)}else S.deco.push(k);save();notes([880,1320],'triangle',.08);shop()}return}
 if((x=t.closest('[data-wear]'))){wearItem(x.dataset.wear);save();shop();return}
 if((x=t.closest('[data-unwear]'))){var uw=x.dataset.unwear;S.wear=(S.wear||[]).filter(function(z){return z!==uw});save();shop();return}
 if(t.closest('#copy')){var txt=reportText(),cp=$('#copied');try{navigator.clipboard.writeText(txt).then(function(){cp.textContent='הועתק! אפשר להדביק בוואטסאפ או בצ׳אט.'},function(){cp.textContent='לא הצלחתי להעתיק. אפשר לצלם את המסך.'})}catch(err){cp.textContent='לא הצלחתי להעתיק. אפשר לצלם את המסך.'}return}
 if((x=t.closest('[data-cap]'))){S.cap=+x.dataset.cap;save();parent();return}
 if(t.closest('#savenm')){var v=$('#nm').value.trim();if(v){S.name=v;save();$('#savenm').textContent='נשמר ✓'}return}
 if(t.closest('#reset')){$('#rz').innerHTML='<span>בטוחה? כל הנקודות, הגמדים והדוחות יימחקו.</span><button class="pbtn warn" id="reset2">כן, לאפס</button><button class="pbtn" id="back2">ביטול</button>';return}
 if(t.closest('#reset2')){var nm=S.name;S=fresh();S.name=nm;save();parent();return}
 if(t.closest('#back2')){parent();return}
 if(t===modal){closeModal();return}}
app.addEventListener('click',onClick);modal.addEventListener('click',onClick);
home();
window.__kg={quest:quest,daily:daily,S:function(){return S},startRound:startRound,answer:answer,endRound:endRound,village:village,shop:shop,parent:parent,openWheel:openWheel,spin:spin,openChest:openChest,chestPrize:chestPrize,R:function(){return R}};
})();
