import {lessons,cats,DOMAINS,PLAN,RESOURCES,QUESTIONS,REALMS,TOTAL_STAGES} from './data.js';
import {initializeCloud,queueCloudSave,getSyncStatus,cloudSignIn,cloudSignOut,configured} from './firebase-sync.js';
const $=s=>document.querySelector(s),content=$('#content');
const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
const byDomain=Object.fromEntries(DOMAINS.map(d=>[d.id,d]));
const LKEY='satmastery-academy-v4-guest';
const defaults={schema:4,daily:15,recall:{},satDue:{},updatedAt:0,profile:{name:'Scholar',grade:'11',target:1200,bluebook:null},xp:0,streak:0,lastStudyDay:'',studyDays:[],stats:{},history:[],missed:[],bookmarks:[],readLessons:[],weeks:[],collegeChecks:[],dailyCompleted:'',dailyCounts:{},game:{cleared:{},gems:0,points:0,totalStars:0,bestCombo:0},settings:{explanation:'simple',sounds:false},session:null};
function clone(x){return JSON.parse(JSON.stringify(x));}
function normalize(x){let s={...clone(defaults),...(x&&typeof x==='object'?x:{})};s.profile={...defaults.profile,...s.profile};s.game={...clone(defaults.game),...s.game};s.settings={...defaults.settings,...s.settings};for(let d of DOMAINS)if(!s.stats[d.id])s.stats[d.id]={seen:0,correct:0};return s;}
let state=normalize();
let authReady=false, authBusy=false, authUnavailable=false, accountLoaded=false;
const unlocked=()=>authReady&&accountLoaded&&!!getSyncStatus().uid;
let ui={cat:0,showInsights:false,page:'home',domain:'all',difficulty:'all',count:15,topic:'info',realm:1,level:'all',subject:'all',calc:'',authError:'',search:'',examConfirm:false};
let toastTimer=null,cloudLast='';
function today(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function dateBefore(day){const [y,m,d]=day.split('-').map(Number);const x=new Date(y,m-1,d);x.setDate(x.getDate()-1);return [x.getFullYear(),String(x.getMonth()+1).padStart(2,'0'),String(x.getDate()).padStart(2,'0')].join('-');}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function num(n){return Number(n||0).toLocaleString('en-US');}
function pct(n,d){return d?Math.round(100*n/d):0;}
function clip(n,min,max){return Math.max(min,Math.min(max,n));}
function qs(s){return encodeURIComponent(String(s||''));}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2900);}
function save(){
 if(!unlocked())return;
 state.updatedAt=Date.now();
 queueCloudSave(state);
 updateTop();
}
function mergeRemote(remote,switched=false){
 if(switched){ui.card=null;ui.reply=null;ui.queue=[];ui.calc='';ui.authError='';ui.revealAll=false;closeCalc();if(ui.page!=='settings')ui.page='home'}
 authReady=true; accountLoaded=!!getSyncStatus().uid&&!getSyncStatus().syncStatus.startsWith('Connecting');
 if(remote===null){remote={};ui.page='home';authUnavailable=false;}
 state=normalize(remote);
 if(!switched&&ui.page==='session'&&!ongoing())ui.page=state.lastResult?'result':'home';
 render();
}

function updateTop(){const e=$('#topXP'),f=$('#topStreak');if(e)e.textContent=`✦ ${num(state.xp)} XP`;if(f)f.textContent=`🔥 ${num(state.streak)} DAY STREAK`;const a=$('.avatar'),signed=!!getSyncStatus().uid;if(a){a.textContent=(state.profile.name||'S').charAt(0).toUpperCase();a.classList.toggle('hidden',!signed);}$('#guestActions')?.classList.toggle('hidden',signed);$('#accountLabel')?.classList.toggle('hidden',!signed);}
function label(name,description='',extra=''){return `<div class="page-head"><div><div class="eyebrow">${extra||'SAT MASTERY / STUDENT PORTAL'}</div><h1>${name}</h1>${description?`<p>${description}</p>`:''}</div></div>`;}
const panel=(body,cls='')=>`<section class="panel ${cls}">${body}</section>`;
const btn=(text,action,cls='')=>`<button class="btn ${cls}" data-action="${action}">${text}</button>`;
function stats(domain){return state.stats[domain]||{seen:0,correct:0};}
function accuracy(domain){const s=stats(domain);return pct(s.correct,s.seen);}
function mastery(domain){const s=stats(domain);return clip(Math.round(Math.min(1,s.seen/15)*accuracy(domain)),0,100);}
function totalStats(){return Object.values(state.stats).reduce((a,b)=>({seen:a.seen+b.seen,correct:a.correct+b.correct}),{seen:0,correct:0});}
function totalStages(){return Object.keys(state.game.cleared||{}).length;}
function streakBump(){const d=today();if(state.lastStudyDay===d)return;if(state.lastStudyDay===dateBefore(d))state.streak++;else state.streak=1;state.lastStudyDay=d;state.studyDays=[...new Set([...state.studyDays,d])].slice(-180);}
function seed(text){let v=2166136261;for(const c of text)v=Math.imul(v^c.charCodeAt(0),16777619);return v>>>0;}
function rng(s){return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function shuffled(arr,seedVal){const a=arr.slice(),r=seedVal===undefined?Math.random:rng(seedVal);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function pick(count,filter=()=>true,exclude=[],preferred='all',seedVal){let candidates=QUESTIONS.filter(q=>filter(q)&&!exclude.includes(q.id));if(preferred!=='all'){
 const matched=candidates.filter(q=>q.diff===preferred),others=candidates.filter(q=>q.diff!==preferred);
 candidates=[...shuffled(matched,seedVal),...shuffled(others,seedVal===undefined?undefined:seedVal+11)];
 }else candidates=shuffled(candidates,seedVal);
 return candidates.slice(0,count).map(q=>q.id);
}
function navigate(page){closeCalc();ui.page=page;$('#moreOverlay').classList.add('hidden');render();window.scrollTo({top:0,behavior:'instant'});}
function renderGate(){
 const gate=$('#authGate'),app=$('#app'),open=unlocked();
 app.classList.toggle('hidden',!open);app.inert=!open;gate.classList.toggle('hidden',open);
 if(open)return true;
 const create=ui.authMode==='create', waiting=!authReady||!!getSyncStatus().uid;
 gate.innerHTML=`<div class="panel auth-card"><div class="brand-mark">S<span>✦</span></div><div class="eyebrow">SAT MASTERY ACADEMY · V5</div><h1>Learn. Play. Level up.</h1><p>Sign in or create an account to unlock your academy and save your progress.</p>${authUnavailable?'<p role="alert">Account service unavailable. Refresh to try again.</p>':waiting?'<p role="status">Checking your account…</p>':`<form id="gateForm"><div class="field"><label for="authEmail">Email</label><input id="authEmail" type="email" autocomplete="username" required></div><div class="field"><label for="authPass">Password</label><input id="authPass" type="password" autocomplete="${create?'new-password':'current-password'}" minlength="6" required></div><button class="btn primary wide" type="submit" ${authBusy?'disabled':''}>${authBusy?'Please wait…':create?'Create account':'Sign in'}</button><button type="button" class="btn ghost wide" id="gateToggle" ${authBusy?'disabled':''}>${create?'Already have an account? Sign in':'New student? Create account'}</button></form>`}${ui.authError?`<p role="alert" class="error-text">${esc(ui.authError)}</p>`:''}${getSyncStatus().uid?'<button class="btn ghost wide" id="gateSignOut">Sign out</button>':''}<small>Independent SAT practice · Not affiliated with College Board</small></div>`;
 return false;
}
function render(){
 if(!renderGate())return;
 if(getSyncStatus().uid&&getSyncStatus().syncStatus.startsWith('Connecting')){content.innerHTML='<div class="panel brief">Loading your account…</div>';updateTop();return}
 
 const pages={world:worldPage,read:readPage,recall:recallPage,home:homePage,practice:practicePage,library:libraryPage,game:gamePage,exam:examPage,progress:progressPage,college:collegePage,settings:settingsPage,session:sessionPage,result:resultPage};
 try{content.innerHTML=(pages[ui.page]||homePage)();}catch(e){console.error(e);content.innerHTML=`<div class="panel panel-inner"><h2>Something went wrong</h2><p>${esc(e.message)}</p>${btn('Return home','home','primary')}</div>`;}
 document.querySelectorAll('[data-page]').forEach(b=>{b.classList.toggle('current',b.dataset.page===ui.page);b.classList.toggle('active',b.dataset.page===ui.page);});
 const crumb=$('#breadcrumb');if(crumb)crumb.innerHTML=`SAT MASTERY <span>/</span> ${esc({world:'WORLD EXPLORER',read:'WORLD BRIEF',recall:'REWIND',home:'HOME',practice:'PRACTICE LAB',library:'STUDY LIBRARY',game:'CAMPAIGN MAP',exam:'MOCK SAT',progress:'PROGRESS',college:'COLLEGE READY',settings:'ACCOUNT',session:'FOCUSED SESSION',result:'RESULTS'}[ui.page]||'HOME')}`;
 updateTop();
}
function progressBar(value){return `<div class="progress-bg"><div class="progress-fill" style="width:${clip(value,0,100)}%"></div></div>`;}
function headerSmall(title,action='',text='View all →'){return `<div class="panel-title"><h3>${title}</h3>${action?`<button class="btn tiny ghost" data-action="${action}">${text}</button>`:''}</div>`;}
function ongoing(){return state.session&&state.session.status==='active';}
const days=()=>Date.parse(today()+'T00:00:00Z')/86400000;
const eventIds=[29,6,7,28], eventDates=['December 2026','January 17, 2026','August 12, 2026','2024 resolution · 2027 observance'];
const weekly=()=>eventIds[((Math.floor((days()-20815)/7)%4)+4)%4];
const historic=()=>[4,14,10,11,9,24,5,16,6,7,29][days()%11];
const famous=()=>[10,11,23,4][days()%4];
function source(l){return '<a target="_blank" rel="noopener noreferrer" href="'+l.url+'">'+esc(l.source)+' ↗</a>'+(l.i===4?' · <a target="_blank" rel="noopener" href="https://www.archives.gov/milestone-documents/13th-amendment">Amendment XIII ↗</a>':l.i===14?' · <a target="_blank" rel="noopener" href="https://www.archives.gov/founding-docs/amendments-11-27">Amendment XXVII ↗</a>':'')}
const topicBtn=(i,txt,action='read',cls='ghost tiny')=>`<button class="btn ${cls}" data-action="${action}" data-i="${i}">${txt}</button>`;
function countSelect(){return `<select class="number" aria-label="Daily question count" id="dailyCount">${[5,10,15,20,25,40].map(n=>`<option ${n===state.daily?'selected':''} value="${n}">${n} Q</option>`).join('')}</select>`}
function learned(i){return state.recall[i]?.stage||0}
function due(){return lessons.filter(l=>state.recall[l.i]?.due<=days()).sort((a,b)=>state.recall[a.i].due-state.recall[b.i].due)}
function worldScore(list=lessons){return pct(list.reduce((n,l)=>n+Math.min(2,learned(l.i)),0),list.length*2)}
function metrics(){
 let t=totalStats(),v=Math.round(DOMAINS.reduce((n,d)=>n+mastery(d.id),0)/8);
 return `<div class="meters">${[['SAT mastery',v,t.seen?t.correct+' / '+t.seen+' first try':'8 skill domains'],['World mastery',worldScore(),lessons.filter(l=>learned(l.i)>=2).length+' / '+lessons.length+' retained']].map(([name,n,note],i)=>`<button data-action="progress" class="meter panel"><div class="dial" style="--pc:${n}%;--ink:${i?'#46e2bf':'#a9a1ff'}"><b>${n}%</b></div><div><strong>${name}</strong><small>${note}</small></div></button>`).join('')}</div>`;
}
function homePage(){
 const e=lessons[weekly()],f=lessons[famous()],h=lessons[historic()],done=state.dailyCompleted===today(),t=totalStats();
 return `<div class="welcome"><div><div class="eyebrow">${new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</div><h1>Welcome, ${esc(state.profile.name)}</h1></div>${btn('Target · '+Number(state.profile.target),'settings','ghost tiny')}</div>
 ${!getSyncStatus().uid&&configured?`<div class="guest-reminder"><span>Create a free account to save progress to your account. Guest work stays in this browser.</span>${btn('Create account','open-create','primary tiny')}</div>`:''}
  ${ongoing()?`<div class="carry">In progress · ${esc(state.session.title)} ${btn('Resume →','resume','primary tiny')}</div>`:''}
 <section class="atlas"><div class="eyebrow">${done?'✓ DAILY SET COMPLETE':'LEARNING MODE'} &nbsp; / &nbsp; ${state.daily} QUESTIONS</div>
 <h2>Your <em>Daily ${state.daily}</em></h2><p>Reading, writing and math through real events, people and ideas.</p>
 <div class="line">${btn(done?'Practice again →':'Start learning →','start-daily','primary')}${countSelect()}</div></section>
 ${metrics()}
 <div class="paths">${[['world','◎','World Explorer','14 subjects'],['practice','✎','Practice Lab','Choose a skill'],['exam','◷','Mock SAT','Timed exam'],['game','⚑','Campaign',totalStages()+' / 205 stages']].map(([a,ic,title,n])=>`<button class="panel path" data-action="${a}"><span>${ic}</span><div><strong>${title}</strong><small>${n}</small></div></button>`).join('')}</div>
 <div class="todaygrid"><article class="panel brief"><div class="eyebrow">World event of the week</div><h2>${e.title}</h2><small>${eventDates[eventIds.indexOf(e.i)]} · ${source(e)}</small><p>${e.text}</p><div class="line">${topicBtn(e.i,'Explore story →','read','violet tiny')}${btn('All briefings','events','ghost tiny')}</div></article>
 <div class="panel brief">${headerSmall('Daily discoveries','world','Explore →')}
 ${[[h.i,'History of the day',h.title,'read'],[f.i,'Figure spotlight',({4:'Abraham Lincoln',10:'Katherine Johnson',11:'Wangari Maathai',23:'John Rawls'})[f.i],'read'],[0,'Knowledge rewind',due().length+' due for review','rewind'],[0,'Real-world challenge','Try five applied questions','challenge']].map(([i,k,a,b])=>`<button data-i="${i}" data-action="${b}" class="story"><div><small>${k}</small><strong>${a}</strong></div>↗</button>`).join('')}</div></div>
 <div class="line links">${btn('Vocabulary vault','words','ghost tiny')}${btn('Source explorer','sources','ghost tiny')}${btn('12-week plan','college','ghost tiny')}${btn('Study library','library','ghost tiny')}</div>`;
}
function worldPage(){
 const tab=ui.tab||'topics',list=lessons.filter(l=>l.cat===ui.cat);
 return `${label('World Explorer','Choose a subject to practice SAT skills or check what you remember.')}
 <div class="tabs">${[['topics','Subjects'],['events','Events'],['rewind','Rewind · '+due().length],['words','Vocabulary'],['sources','Sources']].map(([v,k])=>btn(k,v,tab===v?'primary tiny':'ghost tiny')).join('')}</div>
 ${tab==='topics'?`<div class="catgrid">${cats.map((x,i)=>topicBtn(i,x,'category',(ui.cat===i?'violet':'ghost')+' tiny')).join('')}</div>
 <div class="carry"><strong>${cats[ui.cat]}</strong>${topicBtn(ui.cat,'Practice 5 →','explore','primary tiny')}</div>
 <div class="cards">${list.map(l=>story(l)).join('')}</div>${btn('Real-world challenge · 5 mixed questions','challenge','ghost wide mt')}`:
 tab==='events'?`<p class="note">December 2026 edition · Four sourced stories rotate weekly. This is a curated archive. Dates refer to the event or source.</p><div class="cards">${eventIds.map((i,j)=>story(lessons[i],eventDates[j])).join('')}</div>`:
 tab==='words'?`<div class="carry">Vocabulary vault · ${lessons.length} terms ${btn('Quiz me','vquiz','primary tiny')}</div>${lessons.map(l=>`<details class="panel word"><summary>${l.term} <small> · ${cats[l.cat]}</small></summary><p>${l.def}</p><p>${l.text}</p>${topicBtn(l.i,'Open lesson')} ${source(l)}</details>`).join('')}`:
 tab==='sources'?sourcePage():rewindPage()}`;
}
function story(l,tag=cats[l.cat]){return `<article class="panel brief"><div class="eyebrow">${esc(tag)}</div><h2>${esc(l.title)}</h2><p>${esc(l.text)}</p><div class="line">${topicBtn(l.i,'Learn more','read','primary tiny')}${topicBtn(l.i,'SAT practice','story-practice')}${source(l)}</div></article>`}
function readPage(){const l=lessons[ui.lesson];return `<div class="line mb">${btn('← Explorer','world','ghost tiny')}${btn('Source explorer','sources','ghost tiny')}</div><article class="panel brief lesson"><div class="eyebrow">${cats[l.cat]} · ${source(l)}</div><h1>${l.title}</h1><p>${l.text}</p><div class="callout"><strong>Why it matters</strong><p>${l.insight}</p></div><p><b>${l.term}</b> — ${l.def}.</p><div class="line">${topicBtn(l.i,'Try SAT questions →','story-practice','primary')}${topicBtn(l.i,'Check my recall','check')}${topicBtn(l.i,'Save for rewind','remember')}</div></article>`;}
function sourcePage(){
 let l=lessons[ui.lesson??weekly()];
 return `<article class="panel brief"><div class="eyebrow">Source explorer</div><h2>What does the record prove?</h2><p>Open ${source(l)}. Identify the author, the date and the evidence for this claim.</p><p>${l.text}</p><div class="callout">What would require a second source? Try to verify a consequence with data from an independent observer.</div><h3>Classify the statement</h3>
 ${[['The UN agreement entered into force on January 17, 2026.','Checkable fact','The UN records the date.'],['This was the finest treaty ever written.','Opinion','“Finest” expresses a value judgment.'],['The treaty will restore every damaged ecosystem.','Prediction','A future outcome needs later evidence.']].map(([q,a,b],i)=>`<div class="probe"><p>${q}</p>${['Checkable fact','Opinion','Prediction'].map(x=>`<button class="btn tiny ghost" data-probe="${x===a?'Yes. ':'Try the distinction again. '} ${a}. ${b}">${x}</button>`).join(' ')}<p role="status"></p></div>`).join('')}${source(lessons[6])}</article><div class="cards mt">${lessons.map(x=>`<div class="panel word">${x.title} · ${source(x)}</div>`).join('')}</div>`;
}
function schedule(i){state.recall[i]??={stage:0,due:days(),last:-1};}
function rewindPage(){
 const d=due(),seen=lessons.filter(l=>state.recall[l.i]).sort((a,b)=>state.recall[a.i].due-state.recall[b.i].due);
 return `<article class="panel brief"><h2>Knowledge rewind</h2><p>Answer from memory. A correct check earns half credit. Recall it on another scheduled day to earn full credit. Reviews return after 1, 3, 7, 14 and then 30 days. A miss restarts that topic tomorrow.</p><div class="line">${d.length?btn('Review '+d.length+' due','run-due','primary'):btn('Discover a topic','topics','primary')}${btn('Vocabulary quiz','vquiz','ghost')}</div></article><div class="cards mt">${seen.map(l=>`<div class="panel word"><b>${l.title}</b><p>${Math.min(learned(l.i)*50,100)}% · ${state.recall[l.i].due<=days()?'Due now':'Next '+new Date(state.recall[l.i].due*86400000).toISOString().slice(0,10)}</p>${topicBtn(l.i,'Review','check')}</div>`).join('')}</div>`;
}
function launchRecall(list,words=false){ui.queue=list;ui.words=words;ui.hits=0;ui.size=list.length;recallNext()}
function recallNext(){
 ui.reply=null;
 if(!ui.queue.length){ui.card=null;navigate('recall');return}
 const l=lessons[ui.queue.shift()],a=learned(l.i);
 let [prompt,...choices]=l.check;
 if(ui.words||a%2===1){
 const others=shuffled(lessons.filter(b=>b.i!==l.i)).slice(0,3);
 prompt='Which term fits this meaning?\n'+l.def;
 choices=[l.term,...others.map(x=>x.term)];
 }
 ui.card={l,prompt,answer:choices[0],choices:shuffled(choices)};navigate('recall');
}
function reply(n){
 if(!ui.card||ui.reply)return;
 let {l,choices,answer}=ui.card,ok=choices[n]===answer;if(ok)ui.hits++;
 let msg='Vocabulary practice · no mastery change.';
 if(!ui.words){
 schedule(l.i);const a=state.recall[l.i];
 if(a.due<=days()&&a.last!==days()){
 a.stage=ok?a.stage+1:0;a.last=days();let wait=[1,1,3,7,14,30][Math.min(5,a.stage)];a.due=days()+wait;
 msg='Next review in '+wait+' day'+(wait>1?'s':'')+'.';streakBump();save();
 }else msg='Extra practice. Your scheduled review stays the same.';
 }
 ui.reply={ok,msg};render()
}
function recallPage(){const c=ui.card,r=ui.reply;if(!c)return `<section class="panel brief"><h2>${ui.hits} of ${ui.size} correct</h2>${btn('Back to rewind','rewind','primary')}</section>`;
 return `<section class="panel brief lesson"><div class="eyebrow">${ui.words?'Vocabulary vault':'Knowledge rewind'} · ${ui.size-ui.queue.length}/${ui.size}</div><h2>${c.prompt}</h2><div class="q-options">${c.choices.map((x,i)=>`<button class="choice ${r&&x===c.answer?'right':''}" data-action="rec-answer" data-i="${i}" ${r?'disabled':''}>${x}</button>`).join('')}</div>${r?`<div class="callout mt"><b>${r.ok?'Correct':'Review this'} · ${c.answer}</b><p>${c.l.text}</p><p>${c.l.term} — ${c.l.def}.</p>${source(c.l)} · ${r.msg}</div>${btn(ui.queue.length?'Next →':'Finish','rec-next','primary mt')}`:''}</section>`}
function worldProgress(){return `${metrics()}<details class="panel brief mb" open><summary>World mastery by subject</summary><p class="note">Each lesson has two milestones. Recall the idea, then identify the term on a later review. The percentages describe this collection only.</p><div class="cards">${cats.map((c,i)=>{let n=worldScore(lessons.filter(l=>l.cat===i));return `<button class="story" data-action="category" data-i="${i}"><span>${c}</span><b>${n}% →</b></button>`}).join('')}</div>${btn('Knowledge rewind','rewind','primary tiny mt')}</details>`}
function worldNote(q){let l=lessons[q.i];return `<div class="worldnote"><small>${cats[l.cat]} · ${source(l)}</small><strong>${l.title}</strong><p>${esc(l.insight)}</p><details><summary>${l.term} · meaning & context</summary><p>${l.def}.</p><p>${l.text}</p></details></div>`}

















function practicePage(){const dOpts=[['all','All domains'],['rw','Reading & Writing'],['math','Math'],...DOMAINS.map(d=>[d.id,d.title])];return `${label('Learning mode','Choose your subject, difficulty, and question count.')}
 <div class="split"><section class="panel panel-inner">${headerSmall('Build your practice session')}
 <div class="form-row"><div class="field"><label for="domainSelect">Subject / domain</label><select id="domainSelect">${dOpts.map(([v,t])=>`<option value="${v}" ${ui.domain===v?'selected':''}>${esc(t)}</option>`).join('')}</select></div><div class="field"><label for="diffSelect">Difficulty</label><select id="diffSelect">${[['all','Mixed levels'],['easy','Foundation'],['medium','Developing'],['hard','Challenge']].map(([v,t])=>`<option value="${v}" ${ui.difficulty===v?'selected':''}>${t}</option>`).join('')}</select></div><div class="field"><label for="countSelect">Questions</label><select id="countSelect">${[5,10,15,20,25,40,50].map(i=>`<option value="${i}" ${ui.count===i?'selected':''}>${i} questions</option>`).join('')}</select></div></div>
<p class="note">Choose a level to filter the bank. If fewer questions match, you’ll get every available match. Your first answer counts. Try again with a hint after a miss.</p>
 <div class="mt">${btn('Start focused practice →','start-practice','primary wide')}</div>${ongoing()?`<div class="mt">${btn('Resume previous session','resume','ghost wide')}</div>`:''}</section>
<section class="panel panel-inner"><div class="eyebrow">Daily challenge</div><h2>Daily ${state.daily}</h2><p class="note">Mixed subjects with scheduled review. Change the size here or on Home.</p><div class="line">${countSelect()}${btn('Begin →','start-daily','primary')}</div><div class="line mt">${btn('Missed · '+state.missed.length,'start-missed','ghost tiny')}${btn('Saved · '+state.bookmarks.length,'start-bookmarks','ghost tiny')}</div></section>
 </div><div class="panel panel-inner mt">${headerSmall('Target a skill directly','library')}<div class="subject-chips">${DOMAINS.map(d=>`<button class="chip" data-action="focus-topic" data-id="${d.id}">${d.icon} ${d.title}</button>`).join('')}</div></div>`;}
function libraryPage(){const d=byDomain[ui.topic]||DOMAINS[0],st=stats(d.id),read=state.readLessons.includes(d.id);return `${label('Study library','Eight official SAT content domains, explained step by step.')}
 <div class="mastery-grid mb">${DOMAINS.map(c=>`<button class="mastery-card" data-action="select-topic" data-id="${c.id}" style="text-align:left;${ui.topic===c.id?'border-color:#8091ef;box-shadow:inset 0 2px #8394f5;':''}"><span class="ico">${c.icon}</span><h3>${c.title}</h3><p>${c.short}</p>${progressBar(mastery(c.id))}<div class="row"><span>${stats(c.id).seen} attempts</span><span>${mastery(c.id)}%</span></div></button>`).join('')}</div>
 <section class="panel library-detail"><div class="space-between"><div><div class="eyebrow">${esc(d.subject)} · ${esc(d.skills.length)} SKILLS</div><h2 style="margin:6px 0">${d.icon} ${esc(d.title)}</h2><p class="note" style="margin:0">${esc(d.intro)}</p></div><span class="tag ${read?'mint':''}">${read?'✓ Lesson reviewed':'Lesson available'}</span></div>
 <div class="grid columns-2 mt"><div><h3>Mastery method</h3><ol class="library-steps">${d.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><div class="callout"><strong>Worked example</strong><p>${esc(d.example)}</p></div></div><div><h3>Skills you will learn</h3><div class="mini-list">${d.skills.map(s=>`<button class="task" data-action="skill-practice" data-id="${d.id}" data-skill="${esc(s)}" style="cursor:pointer;color:white;text-align:left"><div><strong class="task-title">${esc(s)}</strong><div class="task-sub">Practice this skill →</div></div><span>↗</span></button>`).join('')}</div></div></div>
 <div class="form-row mt">${btn(read?'Lesson marked as reviewed ✓':'Mark lesson reviewed +15 XP','complete-lesson',read?'ghost':'primary')}${btn('Practice this domain','practice-topic','violet')}${btn('Open Khan Academy ↗','open-khan','ghost')}</div>
 <p class="note">These are concise concept lessons. Continue with guided examples, practice questions, and official Khan Academy instruction for deeper teaching.</p></section>`;}
function gamePage(){const realm=REALMS[ui.realm-1],completed=totalStages(),cleared=state.game.cleared||{};
 const stages=Array.from({length:5},(_,j)=>{const n=(ui.realm-1)*5+j+1;const best=cleared[n],unlocked=n===1||Boolean(cleared[n-1]);return `<button class="stage ${!unlocked?'locked':''} ${best?'done':''} ${j===4?'boss':''}" data-action="enter-stage" data-stage="${n}" ${!unlocked?'disabled':''}><span class="stage-icon">${!unlocked?'🔒':best?'🏆':j===4?'👑':'⚔️'}</span><strong>${j===4?'BOSS':'STAGE'} ${n}</strong><span class="stage-stars">${best?'★'.repeat(best.stars)+'☆'.repeat(3-best.stars):'☆☆☆'}</span><small>${best?'CLEARED':unlocked?'READY':'LOCKED'}</small></button>`}).join('');
 return `${label('Campaign mode','Game progress is separate from your real study mastery and SAT practice scores.')}
 <div class="grid columns-3 mb">${[['⚔','STAGES CLEARED',`${completed}/${TOTAL_STAGES}`],['💎','CRYSTALS',num(state.game.gems)],['🏅','TOTAL GAME STARS',num(state.game.totalStars)]].map(x=>panel(`<div class="stat"><div class="stat-label">${x[0]} ${x[1]}</div><div class="stat-val">${x[2]}</div></div>`)).join('')}</div>
 <div class="realm-summary"><div><div class="eyebrow">WORLD MAP · TERRITORY ${ui.realm}/41</div><h2>${esc(realm.title)}</h2><p>Featured skill: ${esc(byDomain[realm.domain].title)} · 4 battles + 1 boss</p></div><div style="font-size:45px">${byDomain[realm.domain].icon}</div></div>
 <div class="campaign-controls">${btn('← Previous territory','prev-realm','ghost tiny')}<div class="field" style="flex:0 1 220px"><select id="realmSelect" aria-label="Choose territory">${REALMS.map(r=>`<option value="${r.id}" ${r.id===ui.realm?'selected':''}>${r.id}. ${esc(r.title)}</option>`).join('')}</select></div>${btn('Next territory →','next-realm','ghost tiny')}${btn('Go to unlocked stage','current-realm','primary tiny')}</div>
 <div class="realm-grid">${stages}</div>
 ${panel(`<div class="panel-inner mt">${headerSmall('How the campaign works')}<div class="grid columns-3"><div><strong>⚡ Combo chain</strong><p class="note">Correct answers build game score multipliers.</p></div><div><strong>💖 Three hearts</strong><p class="note">Wrong answers cost hearts; shield protects one.</p></div><div><strong>👑 Boss encounters</strong><p class="note">Each territory’s fifth stage is a longer challenge.</p></div><div><strong>💎 Earn crystals</strong><p class="note">Clear stages and collect game rewards.</p></div><div><strong>🎯 Power-ups</strong><p class="note">Use a 50/50, hint or shield once per stage.</p></div><div><strong>🌟 Three-star mastery</strong><p class="note">Replay stages to improve your best result.</p></div></div><div class="callout mt"><strong>Study progress is protected.</strong> Campaign gems, stars, score, and combos do not inflate study XP, academic accuracy, or SAT readiness metrics.</div></div>`)}
 </div>`;}
function examPage(){return `${label('Mock SAT','A 98-question adaptive-style practice simulation. Not an official Bluebook test.')}
 ${panel(`<div class="panel-inner"><div class="space-between"><div><div class="eyebrow">EXAM SIMULATION</div><h2 style="margin:6px 0">Practice test blueprint</h2><p class="note">Two Reading & Writing modules and two Math modules (including typed Math responses), with a 10-minute break.</p></div><span class="tag gold">Approx. 2 hr 14 min + break</span></div>
 <div class="grid columns-4 mt">${[['R&W · M1','27 Q','32 min'],['R&W · M2','27 Q','32 min'],['MATH · M1','22 Q','35 min'],['MATH · M2','22 Q','35 min']].map(([a,b,c])=>`<div class="mastery-card"><div class="eyebrow">${a}</div><h3>${b}</h3><p>${c}</p></div>`).join('')}</div>
 <div class="callout mt"><strong>Important:</strong> The official digital SAT uses proprietary adaptive question selection and scoring. This academy adjusts its second-module difficulty for practice, but only College Board’s Bluebook provides an authentic official practice score. This site reports raw practice accuracy, not a valid 400–1600 estimate.</div>
 <div class="form-row mt">${btn(ongoing()&&state.session.type==='exam'?'Resume your exam':'Begin full mock exam','start-exam','primary')}${btn('Open official Bluebook ↗','open-bluebook','ghost')}</div></div>`)}
 <div class="grid columns-2 mt">${panel(`<div class="panel-inner"><h3>Exam rules</h3><div class="mini-list">${['Work one timed module at a time.','Questions can be flagged and revisited within their module.','No hints or explanations until the end.','The calculator is available for Math.','The second module adjusts based on first-module accuracy.'].map(s=>`<div class="task">✓ ${s}</div>`).join('')}</div></div>`)}${panel(`<div class="panel-inner"><h3>Ready for official practice?</h3><p class="note">Bluebook includes College Board’s scoring, tools, and the official adaptive experience. Schedule a full Bluebook practice exam at least every 2–3 weeks.</p>${btn('Take official practice test','open-bluebook','violet wide')}</div>`)}</div>`;}
function progressPage(){const t=totalStats();return `${label('Progress & analytics','Track real accuracy, lessons reviewed, recent scores, and trouble spots.')}${worldProgress()}
 <div class="stats-row">${[['PRACTICE ANSWERS',num(t.seen),'Recorded answers'],['FIRST-TRY ACCURACY',`${pct(t.correct,t.seen)}%`,'Based on first attempts'],['STUDY XP',num(state.xp),'Separate from game rewards'],['LESSONS REVIEWED',`${state.readLessons.length}/8`,'Completed library lessons']].map(x=>panel(`<div class="stat"><div class="stat-label">${x[0]}</div><div class="stat-val">${x[1]}</div><div class="stat-foot">${x[2]}</div></div>`)).join('')}</div>
 <div class="split">${panel(`<div class="panel-inner">${headerSmall('Domain proficiency')}<p class="note">Mastery combines experience (up to 15 questions) and accuracy. The percentage is an in-app progress indicator, not an SAT score.</p>${DOMAINS.map(d=>`<div class="chart-row"><span>${d.icon} ${d.title}</span>${progressBar(mastery(d.id))}<strong>${mastery(d.id)}%</strong></div>`).join('')}</div>`)}
 ${panel(`<div class="panel-inner">${headerSmall('Recent completed sessions')}<div class="mini-list">${state.history.length?state.history.slice(-10).reverse().map(h=>`<div class="history-item"><div><strong>${esc(h.title||h.type)}</strong><div class="text-muted tiny-text">${esc(h.date)} · ${esc(h.type)}</div></div><span class="tag ${h.correct/h.total>=.75?'mint':'gold'}">${h.correct}/${h.total}</span></div>`).join(''):`<div class="empty">Complete a practice session to start your history.</div>`}</div></div>`)}
 </div><div class="grid columns-2 mt">${panel(`<div class="panel-inner">${headerSmall('Mistake vault')}<p class="note">${state.missed.length} recent question IDs saved for targeted repetition.</p>${btn(`Practice missed questions (${state.missed.length})`,'start-missed','primary wide')}</div>`)}${panel(`<div class="panel-inner">${headerSmall('Saved questions')}<p class="note">${state.bookmarks.length} questions bookmarked for review.</p>${btn(`Practice saved questions (${state.bookmarks.length})`,'start-bookmarks','ghost wide')}</div>`)}</div>`;}
const checklistItems=['Check each target college’s testing policy','Take a full official Bluebook practice test','Choose the next SAT test date and registration deadline','Ask school about fee waivers or SAT School Day','Register and confirm testing arrangements','Verify device requirements and install Bluebook','Request approved accommodations if needed','Prepare acceptable ID, ticket, charger, pencils and snack','Review college-specific score ranges and deadlines'];
function collegePage(){return `${label('College readiness','Your 12-week roadmap, SAT logistics, and official preparation links.')}
 <div class="split"><section class="panel panel-inner">${headerSmall(`12-week study roadmap · ${state.weeks.length}/12 completed`)}${progressBar(state.weeks.length/12*100)}<div class="week-grid mt">${PLAN.map(([title,desc],i)=>`<div class="week ${state.weeks.includes(i+1)?'done':''}"><div class="eyebrow">WEEK ${i+1}</div><h4>${esc(title)}</h4><p>${esc(desc)}</p><button class="btn tiny ${state.weeks.includes(i+1)?'ghost':'primary'}" data-action="toggle-week" data-week="${i+1}">${state.weeks.includes(i+1)?'✓ Completed':'Mark complete'}</button></div>`).join('')}</div></section>
 <div class="grid">${panel(`<div class="panel-inner">${headerSmall('SAT test day checklist')}<div class="checklist">${checklistItems.map((x,i)=>`<div class="check-item"><input type="checkbox" id="check${i}" data-check="${i}" ${state.collegeChecks.includes(i)?'checked':''}/><label for="check${i}">${esc(x)}</label></div>`).join('')}</div></div>`)}
 ${panel(`<div class="panel-inner">${headerSmall('Official resources')} ${RESOURCES.map(r=>`<a class="resource-link" href="${r.url}" target="_blank" rel="noopener noreferrer"><div><strong>${esc(r.name)}</strong><small>${esc(r.desc)}</small></div><span aria-hidden="true">↗</span></a>`).join('')}<p class="note">Dates, deadlines, fees, and testing policies change. Always verify current details on the official sites.</p></div>`)}
 </div></div>`;}
function settingsPage(){let cs=getSyncStatus();return `${label('Account & settings','Personal goals, explanations, backups, and account sync.')}
 <div class="split"><div class="grid">
 ${panel(`<div class="panel-inner">${headerSmall('Student profile')}<div class="form-row"><div class="field"><label for="profileName">Display name</label><input id="profileName" maxlength="36" value="${esc(state.profile.name)}"/></div><div class="field"><label for="profileGrade">Grade</label><select id="profileGrade"><option value="11" ${state.profile.grade==='11'?'selected':''}>Junior · 11</option><option value="12" ${state.profile.grade==='12'?'selected':''}>Senior · 12</option><option value="other" ${state.profile.grade==='other'?'selected':''}>Other</option></select></div></div><div class="form-row mt"><div class="field"><label for="profileTarget">Target score (400–1600)</label><input id="profileTarget" type="number" min="400" max="1600" step="10" value="${state.profile.target}"/></div><div class="field"><label for="profileBluebook">Latest official Bluebook practice score (optional)</label><input id="profileBluebook" type="number" min="400" max="1600" step="10" placeholder="Not entered" value="${state.profile.bluebook??''}"/></div></div><div class="mt">${btn('Save student profile','save-profile','primary')}</div></div>`)}
 ${panel(`<div class="panel-inner">${headerSmall('Study preferences')}<div class="field"><label for="explainSelect">Default explanations</label><select id="explainSelect"><option value="simple" ${state.settings.explanation==='simple'?'selected':''}>Simple language</option><option value="advanced" ${state.settings.explanation==='advanced'?'selected':''}>Advanced / detailed</option></select></div><div class="mt">${btn('Save preferences','save-preferences','ghost')}</div><p class="note">Changing explanations never changes the correct answers or your progress.</p></div>`)}
 </div><div class="grid">
 ${panel(`<div class="panel-inner" id="accountPanel">${headerSmall(cs.user?'Your account':ui.authMode==='create'?'Create account':'Sign in')}<span id="syncState" class="tag ${cs.user?'mint':'gold'}">${esc(cs.syncStatus)}</span><p class="note">${configured?'Your account is required to study. Wait for Synced before switching devices. Sign out on shared devices.':'The website currently saves progress only on this browser. Set up the included Firebase configuration for phone/computer sync.'}</p>${configured?`<div class="form-row"><div class="field"><label for="authEmail">Email</label><input id="authEmail" type="email" autocomplete="username" placeholder="student@email.com"/></div><div class="field"><label for="authPass">Password</label><input id="authPass" type="password" autocomplete="current-password" minlength="6" placeholder="At least 6 characters"/></div></div><div class="form-row mt">${cs.user?btn('Sign out','cloud-signout','ghost'):btn('Sign in','cloud-signin',ui.authMode==='create'?'ghost':'primary')}${cs.user?'':btn('Create account','cloud-create',ui.authMode==='create'?'primary':'ghost')}</div>`:`<div class="callout">Open <strong>START-HERE.txt</strong> included in your GitHub ZIP to turn on email accounts, private per-student data, and syncing.</div>`}${ui.authError?`<p class="error-text tiny-text">${esc(ui.authError)}</p>`:''}</div>`)}
 ${panel(`<div class="panel-inner">${headerSmall('Manage your progress')}<p class="note">Export a JSON backup before resetting data. Import a backup only into your own account.</p><div class="form-row">${btn('Export progress','export-data','ghost')}${btn('Import progress','import-data','ghost')}${btn('Reset progress','reset-data','ghost')}</div><input type="file" id="importFile" accept="application/json,.json" style="display:none"/><div class="soft-divider"></div><p class="note">This is independent educational software. It has no access to College Board results or accounts.</p></div>`)}
 </div></div>`;}
function currentQuestion(){return byId.get(state.session?.ids?.[state.session.idx]);}
function qOptions(q,s,exam=false){const done=!exam&&s.revealed;return `<div class="q-options">${q.options.map((opt,i)=>{
 let type='';if(exam&&s.answers[q.id]===i)type='selected';
 if(!exam){if(done)type=i===q.answer?'right':(i===s.selected||s.failed.includes(i))?'wrong':'';else if(s.failed.includes(i))type='wrong';}
 let isDisabled=!exam&&(done||s.failed.includes(i)||s.fiftyDisabled?.includes(i));
 return `<button class="choice ${type}" data-choice="${i}" ${isDisabled?'disabled':''}><span class="letter">${'ABCD'[i]}</span><span>${esc(opt)}</span>${done&&i===q.answer?'<span style="margin-left:auto;color:#77f5c9">✓</span>':''}</button>`;
 }).join('')}</div>`;}
function questionCard(q,s,exam=false){if(!q)return `<div class="panel panel-inner"><p>No question found.</p>${btn('Return home','home','primary')}</div>`;
 const d=byDomain[q.d],spr=exam&&s.sprIds?.includes(q.id);return `<div class="q-card panel"><div class="q-top"><span class="tag">${exam?d.subject:cats[lessons[q.i].cat]}</span><span class="tag ${exam?'':q.diff==='hard'?'gold':q.diff==='easy'?'mint':''}">${exam?"MOCK":q.diff.toUpperCase()}</span></div>${!exam?`<div class="skillname">${esc(q.skill)} · ${esc(d.title)}</div>`:""}${!q.real&&!['info','expression','craft'].includes(q.d)&&!exam&&s.type!=='game'&&!s.revealed?`<div class="factline">${esc(lessons[q.i].text.split(/(?<=\.) /)[0])}</div>`:''}<div class="q-text">${esc(q.stem)}</div>${spr?`<div class="spr-box"><label for="sprAnswer"><strong>Student-produced response</strong> · Enter a number, decimal, or fraction.</label><input id="sprAnswer" inputmode="decimal" autocomplete="off" placeholder="Type your answer here" value="${esc(s.answers[q.id]??'')}"/><p class="note">No answer choices are provided for this question, as on the real Math SAT.</p></div>`:qOptions(q,s,exam)}${(!exam&&s.tries===1&&!s.revealed)?`<div class="answer-note error"><strong>Not quite — one more try.</strong><p>${esc(q.hint)}</p></div>`:''}
 ${!exam&&s.revealed?`<div class="answer-note ${s.correctNow?'':'error'}"><h4>${s.correctNow?'✓ '+(s.firstCorrect?'Correct — nice work!':'Correct on your second try!'):'Answer: '+ 'ABCD'[q.answer]+'. '+esc(q.options[q.answer])}</h4>${s.correctNow?`<b>${'ABCD'[q.answer]}. ${esc(q.options[q.answer])}</b>`:''}<p>${esc(state.settings.explanation==='simple'?q.simple:q.explain)}</p><div class="mt"><div class="explanation-mode"><button data-action="explain-simple" class="${state.settings.explanation==='simple'?'on':''}">Simple explanation</button><button data-action="explain-advanced" class="${state.settings.explanation==='advanced'?'on':''}">Detailed explanation</button></div></div></div>${worldNote(q)}`:''}
 <div class="q-actionbar"><div class="q-details"><button class="btn tiny ghost" data-action="bookmark">${state.bookmarks.includes(q.id)?'★ Saved':'☆ Save'}</button>${!exam&&!s.revealed&&!s.tries?`<button class="btn tiny ghost" data-action="hint">${s.hintOpen?'Hide hint':'💡 Hint'}</button>`:''}${d.subject==='Math'?`<button class="btn tiny ghost" data-action="calc-open">▦ Calculator</button>`:''}</div>${!exam&&s.revealed?btn(s.idx===s.ids.length-1?'Finish session →':'Next question →','next-question','primary'):''}</div>
 ${!exam&&!s.revealed&&s.hintOpen&&!s.tries?`<div class="callout mt"><strong>Hint</strong> ${esc(q.hint)}</div>`:''}${!exam&&!s.revealed&&s.type!=='game'?`<details class="pre"><summary>Background & vocabulary</summary><p>${lessons[q.i].term} — ${lessons[q.i].def}.</p><p>${lessons[q.i].text}</p></details>`:''}</div>`;
}
function sessionPage(){const s=state.session;if(!s){ui.page='home';return homePage();}if(s.status==='done'){ui.page='result';return resultPage();}if(s.type==='exam')return examSessionPage();let q=currentQuestion(),g=s.type==='game',count=s.ids.length;const first=`${s.idx+1} / ${count}`;
 return `<div class="sessionline"><strong>${g?'Stage '+s.stage:esc(s.title)} · ${first}</strong><span>${g?'♥ '+s.hearts+' · '+s.gamePoints+' pts':'✦ '+state.xp+' XP'}</span>${btn('Save & exit','leave-session','ghost tiny')}</div>${progressBar(pct(s.idx+Number(s.revealed),count))}

 <div class="q-layout learning">${questionCard(q,s)}<aside class="panel q-sidebar ${g?"powers":""}">${!g?`<div class="eyebrow">Study tip</div><p>Try the question first. Use the background panel if the context is new. Review facts later in Knowledge Rewind.</p>`:""}<h3>${g?'Power-up inventory':'Learning tools'}</h3><div class="q-tools">${g?`${btn('💡 Hint','hint','ghost tiny')}${btn('✂ 50/50','power-fifty','ghost tiny')}${btn('🛡 Shield','power-shield','ghost tiny')}`:`${btn('💡 Hint','hint','ghost tiny')}${btn('☆ Bookmark','bookmark','ghost tiny')}${btn('▦ Calculator','calc-open','ghost tiny')}`}</div>${g?`<p class="note">Power-ups are single-use for each stage. The shield blocks one lost heart.</p>`:`<p class="note">Study to improve accuracy. Missed questions automatically enter your review vault.</p>`}<div class="soft-divider"></div><div class="space-between"><span class="micro-label">Progress</span><span class="tag mint">${s.idx+1} of ${count}</span></div><div class="question-count">${s.ids.map((_,i)=>`<span class="q-dot ${i<s.idx?'done':i===s.idx?'active':''}"></span>`).join('')}</div>${btn('Leave & save session','leave-session','ghost wide tiny')}</aside></div>`;
}
function examModuleInfo(n){return [{subject:'Reading & Writing',title:'Reading & Writing · Module 1',time:32*60,section:'rw'},{subject:'Reading & Writing',title:'Reading & Writing · Module 2',time:32*60,section:'rw'},{subject:'Math',title:'Math · Module 1',time:35*60,section:'math'},{subject:'Math',title:'Math · Module 2',time:35*60,section:'math'}][n]}
function isExamAnswered(id,s){return s.sprIds?.includes(id)?String(s.answers[id]??'').trim()!=='' : Number.isInteger(s.answers[id]);}
function isExamCorrect(id,s){const q=byId.get(id);if(!q)return false;if(s.sprIds?.includes(id)){const raw=String(s.answers[id]??'').trim();if(!raw)return false;let v;if(/^[-+]?\d+(?:\.\d+)?\s*\/\s*[-+]?\d+(?:\.\d+)?$/.test(raw)){const [a,b]=raw.split('/').map(Number);v=a/b;}else v=Number(raw);const right=Number(q.options[q.answer]);return Number.isFinite(v)&&Number.isFinite(right)&&Math.abs(v-right)<0.00001;}return s.answers[id]===q.answer;}
function timerString(ms){let secs=Math.max(0,Math.ceil(ms/1000));return `${String(Math.floor(secs/60)).padStart(2,'0')}:${String(secs%60).padStart(2,'0')}`;}
function examSessionPage(){const s=state.session;if(s.breaking){return `${label('Scheduled break','Between Reading & Writing and Math')}<div class="panel result-hero"><div class="result-emoji">☕</div><h2>Take a breather.</h2><p>You have up to 10 minutes between sections. Your Math module begins when you continue.</p><div class="exam-timer" id="liveTimer">${timerString(s.breakUntil-Date.now())}</div><div class="mt">${btn('Continue to Math →','skip-break','primary')}</div></div>`;}
 const info=examModuleInfo(s.module),q=currentQuestion(),rem=s.deadline-Date.now();let answered=s.ids.filter(id=>isExamAnswered(id,s)).length;
 return `${label(info.title,'Timed SAT-style simulation · Answers and explanations appear only after the full test.')}
 <div class="exam-banner"><div class="exam-status"><div><div class="eyebrow">MODULE ${s.module+1} OF 4</div><strong>${info.title}</strong><div class="note">${answered}/${s.ids.length} answered · ${s.flags.length} flagged</div></div><div><span class="note">TIME REMAINING</span><div id="liveTimer" class="exam-timer ${rem<60000?'urgent':''}">${timerString(rem)}</div></div></div>${progressBar(pct(answered,s.ids.length))}</div>
 <div class="q-layout"><div>${questionCard(q,s,true)}<div class="form-row mt">${btn('← Previous','exam-prev','ghost')}${btn('⚑ '+(s.flags.includes(q.id)?'Unflag':'Flag for review'),'exam-flag','ghost')}${btn(s.idx===s.ids.length-1?'Finish this module →':'Next →','exam-next','primary')}</div></div>
 <aside class="panel q-sidebar"><h3>Question navigator</h3><div class="exam-grid">${s.ids.map((id,i)=>`<button class="exam-jump ${isExamAnswered(id,s)?'done':''} ${s.flags.includes(id)?'marked':''} ${i===s.idx?'active':''}" data-jump="${i}">${i+1}</button>`).join('')}</div><p class="note">You can review answers and flags until the module ends.</p>${info.section==='math'?`${btn('▦ Calculator','calc-open','ghost wide tiny')}<details class="mt note"><summary>Math reference formulas</summary><p>A = πr² · C = 2πr · a² + b² = c² · A△ = ½bh · V cylinder = πr²h · V rectangular prism = lwh · sin θ = opposite / hypotenuse</p></details>`:''}<div class="mt">${btn('Save & leave exam','leave-session','ghost wide tiny')}</div></aside></div>`;}
function resultPage(){const r=state.lastResult;if(!r)return `${label('Results')}<p>No recent session results.</p>`;const good=r.accuracy>=80,passed=r.type!=='game'||r.won;
 const awards=r.type==='game'?`<div class="tag gold">${r.won?`+${r.crystals} crystals · ${'★'.repeat(r.stars)}${'☆'.repeat(3-r.stars)}`:'No stage unlock this time'}</div>`:`<div class="tag mint">First-try accuracy · ${r.correct}/${r.total}</div>`;
 const summary=r.type==='exam'?'Practice modules complete. Use official Bluebook for a College Board score.':r.type==='game'?(r.won?'Territory stage cleared. Your stars and crystals were added to Game Mode.':'Your stage is ready for another attempt.'):'Every mistake is an opportunity to build a stronger skill.';
 const review=(r.results||[]).filter(x=>r.type==='exam'||!x.correct).sort((a,b)=>Number(a.correct)-Number(b.correct)),show=ui.revealAll?review:review.slice(0,12);
 return `${label(r.type==='game'?'Campaign results':r.type==='exam'?'Mock exam results':'Practice results',esc(r.title))}
 <section class="panel result-hero"><div class="result-emoji">${r.type==='game'?(r.won?'🏆':'💪'):good?'🌟':'📈'}</div><div class="eyebrow">SESSION COMPLETE</div><h2>${r.type==='game'?(r.won?'Territory conquered!':'Keep battling!'):good?'Excellent focus!':'Progress unlocked!'}</h2><p>${summary}</p>${awards}
 <div class="results-stats mt">${[['CORRECT',`${r.correct}/${r.total}`],['ACCURACY',`${r.accuracy}%`],['SUBJECT',r.type==='game'?'Game score':r.type==='exam'?'98 questions':'Study XP']].map(x=>`<div class="panel stat"><div class="stat-label">${x[0]}</div><div class="stat-val">${x[1]}</div></div>`).join('')}</div>
 <div class="form-row mt" style="justify-content:center">${btn('Back to dashboard','home','primary')}${r.type==='game'?btn('Next campaign stage →','game-next-stage','gold'):btn('Start another practice','practice','ghost')}${btn('View progress','progress','ghost')}</div></section>
 ${panel(`<div class="panel-inner mt">${btn("Knowledge rewind · "+due().length,"rewind","ghost tiny")}${headerSmall(`Answer review · ${review.length} questions`)}${review.length?show.map((x,i)=>{const q=byId.get(x.qid);if(!q)return '';return `<div class="review-row"><strong>${i+1}. ${x.correct?'✓':'×'} ${esc(q.stem)}</strong><p><span class="result-choices">Correct: ${esc(q.options[q.answer])}</span></p><p>${esc(state.settings.explanation==='simple'?q.simple:q.explain)}</p>${worldNote(q)}</div>`;}).join(''):'<div class="empty">No incorrect answers. Great work!</div>'}${!ui.revealAll&&review.length>12?`<div class="mt">${btn(`Show all ${review.length} answers`,'show-all-review','ghost')}</div>`:''}</div>`)}
 </div>`;}
function recordPractice(q,correct,secondTry=false){schedule(q.i);let rev=state.satDue[q.skill]||{n:0};rev.n=correct?Math.min(4,rev.n+1):0;rev.day=days()+[1,2,4,8,16][rev.n];rev.id=q.id;state.satDue[q.skill]=rev;const s=stats(q.d);s.seen++;if(correct)s.correct++;
 if(!correct){state.missed=[q.id,...state.missed.filter(id=>id!==q.id)].slice(0,350);}else state.missed=state.missed.filter(id=>id!==q.id);
 state.xp+=correct?10:secondTry?3:1;streakBump();}
function resetPerQuestion(s){s.selected=null;s.revealed=false;s.hintOpen=false;s.failed=[];s.tries=0;s.firstCorrect=false;s.correctNow=false;s.powerFifty=false;s.fiftyDisabled=[];}
function beginSession(type,ids,extra={}){if(!ids.length){toast('No questions available for that selection.');return;}
 if(ongoing()&&!window.confirm('Replace the unfinished session with a new one? Your completed answers will remain in your progress.'))return;
 closeCalc();state.session={type,ids,idx:0,status:'active',results:[],startedAt:Date.now(),selected:null,revealed:false,tries:0,failed:[],hintOpen:false,...extra};save();ui.page='session';render();window.scrollTo(0,0);}
function mix(count,filter,sv,exclude=[],pref='all',lead=false){
 let found=shuffled(QUESTIONS.filter(q=>filter(q)&&!exclude.includes(q.id)),sv);
 const selected=[],keys=new Set(),topics=new Set(),used=new Set();
 const domain=q=>byDomain[q.d].subject==='Math'?'m':'r';
 const kind=q=>domain(q)==='r'?q.skill+(q.skill==='Boundaries'||q.skill==='Form, Structure, and Sense'?q.i%4:''):q.skill+q.stem.split(' ').slice(0,2).join(' ');
 if(pref!=='all')found.sort((a,b)=>Number(b.diff===pref)-Number(a.diff===pref));
 function addOne(q){if(!q||selected.length>=count)return;selected.push(q.id);keys.add(kind(q));topics.add(q.i);used.add(q.id)}
 if(lead){addOne(found.find(q=>q.real));addOne(found.find(q=>!q.real&&q.d==='info'&&!topics.has(q.i)));addOne(found.find(q=>!used.has(q.id)&&domain(q)==='m'))}
 for(let pass=0;pass<3;pass++)for(const q of found){
 if(selected.length>=count)return selected;
 if(!used.has(q.id)&&(pass>0||!topics.has(q.i))&&(pass>1||!keys.has(kind(q))))addOne(q)}
 return selected
}
function beginPractice(){
 let filter=q=>(ui.difficulty==='all'||q.diff===ui.difficulty)&&(ui.domain==='all'||(ui.domain==='rw'?byDomain[q.d].subject==='Reading & Writing':ui.domain==='math'?byDomain[q.d].subject==='Math':q.d===ui.domain));
 beginSession('practice',mix(Number(ui.count),filter,undefined,[],'all',ui.domain==='all'),{title:'Learning mode'});
}
function beginDaily(){
 const day=today(),n=state.daily,key=seed(day);
 let ids=[],pool=shuffled(QUESTIONS,key);
 for(let math of [false,true]){
 const match=q=>(byDomain[q.d].subject==='Math')===math;
 const size=math?Math.floor(n/2):Math.ceil(n/2),set=[];
 for(const [skill,v] of Object.entries(state.satDue).filter(([_,v])=>v.day<=days()).sort((a,b)=>a[1].day-b[1].day)){
 const q=pool.find(q=>match(q)&&q.skill===skill&&q.id!==v.id&&q.i!==byId.get(v.id)?.i);
 if(q&&set.length<Math.ceil(size/4))set.push(q.id);
 }
 const real=pool.find(q=>match(q)&&q.real&&!set.includes(q.id));if(real)set.push(real.id);
 ids.push(...set,...mix(size-set.length,match,key+Number(math),set));
 }
 let order=shuffled(ids,key+13);let lead=order.findIndex(id=>byId.get(id).real);if(lead>0)order.unshift(order.splice(lead,1)[0]);beginSession('daily',order,{title:'Daily '+n,day});
}



function beginTopic(domain,skill=''){const ids=mix(15,q=>q.d===domain&&(!skill||q.skill===skill));beginSession('practice',ids,{title:skill||byDomain[domain].title});}
function beginReview(kind){const set=kind==='missed'?state.missed:state.bookmarks;if(!set.length){toast('No questions in this collection yet.');return;}beginSession('practice',shuffled(set.filter(id=>byId.has(id))).slice(0,25),{title:kind==='missed'?'Mistake vault review':'Bookmarked review'});}
function beginGame(stage){const locked=stage>1&&!state.game.cleared[stage-1];if(locked){toast('Clear the previous stage to unlock this one.');return;}
 const realm=REALMS[Math.floor((stage-1)/5)],boss=stage%5===0,c= boss?8:6;
 let ids=mix(c,q=>q.d===realm.domain);
 beginSession('game',ids,{stage,title:realm.title,hearts:3,combo:0,bestCombo:0,gamePoints:0,shield:false,usedFifty:false,usedHint:false,usedShield:false,boss});}
function firstModuleIds(module,already=[]){const math=module>=2,subjects=math?['algebra','advanced','data','geometry']:['info','craft','expression','grammar'];const quotas=math?[8,8,3,3]:[7,7,6,7];const pref=module%2===1?state.session?.difficultyShift||'medium':'all';let chosen=[];
 subjects.forEach((d,i)=>{chosen.push(...mix(quotas[i],q=>q.d===d,undefined,[...already,...chosen],pref));});
 const target=math?22:27;if(chosen.length<target)chosen.push(...pick(target-chosen.length,q=>math?byDomain[q.d].subject==='Math':byDomain[q.d].subject==='Reading & Writing',[...already,...chosen],pref));
 return shuffled(chosen);
}
function beginExam(){if(ongoing()&&state.session.type==='exam'){ui.page='session';render();return;}
 if(ongoing()&&!window.confirm('Start a new exam and replace your unfinished session?'))return;
 closeCalc();state.session={type:'exam',title:'SAT-style mock exam',status:'active',module:0,modules:[],ids:[],idx:0,answers:{},flags:[],breaking:false,difficultyShift:'medium',startedAt:Date.now(),sprIds:[]};
 loadExamModule(0);save();ui.page='session';render();}
function loadExamModule(module){const s=state.session;const used=s.modules.flatMap(x=>x.ids);const ids=firstModuleIds(module,used);s.module=module;s.ids=ids;s.idx=0;s.flags=[];s.deadline=Date.now()+examModuleInfo(module).time*1000;if(module>=2){const eligible=shuffled(ids.filter(id=>Number.isFinite(Number(byId.get(id).options[byId.get(id).answer]))));s.sprIds.push(...eligible.slice(0,6));}s.modules.push({number:module,ids,accuracy:null});}
function answerChoice(i){const s=state.session;if(!s||s.status!=='active'||s.breaking)return;const q=currentQuestion();if(!q||i<0||i>3)return;
 if(s.type==='exam'){s.answers[q.id]=i;save();render();return;}
 if(s.revealed||s.failed.includes(i)||s.fiftyDisabled?.includes(i))return;
 if(s.type==='game'){
  const right=i===q.answer;s.revealed=true;s.selected=i;s.correctNow=right;s.firstCorrect=right;s.results.push({qid:q.id,correct:right,chosen:i});
  if(right){s.combo++;s.bestCombo=Math.max(s.combo,s.bestCombo);const earned=100*(1+Math.min(4,Math.floor(s.combo/2)));s.gamePoints+=earned;}else{if(!s.shield)s.hearts=Math.max(0,s.hearts-1);else s.shield=false;s.combo=0;}
  save();render();return;
 }
 if(i!==q.answer&&s.tries===0){s.tries=1;s.failed.push(i);s.selected=null;s.hintOpen=true;save();render();return;}
 const right=i===q.answer,first=s.tries===0&&right;
 s.selected=i;s.revealed=true;s.correctNow=right;s.firstCorrect=first;
 s.results.push({qid:q.id,correct:first,chosen:i});recordPractice(q,first,s.tries>0&&right);save();render();
}
function nextQuestion(){const s=state.session;if(!s||s.status!=='active')return;if(s.type==='exam')return;
 if(!s.revealed){toast('Answer the question first.');return;}
 if(s.type==='game'&&s.hearts<=0){finishQuiz();return;}
 if(s.idx>=s.ids.length-1){finishQuiz();return;}
 s.idx++;resetPerQuestion(s);save();render();window.scrollTo(0,0);
}
function finishQuiz(){const s=state.session;if(!s||s.status!=='active')return;const correct=s.results.filter(x=>x.correct).length,total=s.ids.length;
 let result={type:s.type,title:s.title||'Practice',date:today(),correct,total,accuracy:pct(correct,total),results:s.results.slice(),at:Date.now()};
 if(s.type==='game'){
  const passed=s.hearts>0&&s.results.length>=total&&pct(correct,total)>=(s.boss?70:50),stars=passed?(correct===total?3:result.accuracy>=80?2:1):0,crystals=passed?(s.boss?60:25)*stars:0;
  result={...result,won:passed,stars,crystals,gamePoints:s.gamePoints,stage:s.stage};
  if(passed){let last=state.game.cleared[s.stage];if(!last||stars>last.stars)state.game.totalStars+=stars-(last?.stars||0);
   state.game.cleared[s.stage]={stars:Math.max(stars,last?.stars||0)};state.game.gems+=crystals;}
  state.game.points+=s.gamePoints;state.game.bestCombo=Math.max(state.game.bestCombo,s.bestCombo);
 }else{
  state.history.push({type:s.type,title:result.title,date:today(),correct,total});state.history=state.history.slice(-120);
  if(s.type==='daily')state.dailyCompleted=today();
 }
 s.status='done';state.lastResult=result;ui.page='result';ui.revealAll=false;save();render();window.scrollTo(0,0);
}
function finishExamModule(){const s=state.session;if(!s||s.type!=='exam'||s.breaking||s.status!=='active')return;
 const m=s.modules.find(x=>x.number===s.module);m.accuracy=pct(m.ids.filter(id=>isExamCorrect(id,s)).length,m.ids.length);
 if(s.module===0){s.difficultyShift=m.accuracy>=65?'hard':'easy';loadExamModule(1);}
 else if(s.module===1){s.breaking=true;s.breakUntil=Date.now()+10*60*1000;}
 else if(s.module===2){s.difficultyShift=m.accuracy>=65?'hard':'easy';loadExamModule(3);}
 else {finishExam();return;}
 save();render();window.scrollTo(0,0);
}
function continueBreak(){const s=state.session;if(!s||!s.breaking)return;s.breaking=false;s.difficultyShift='medium';loadExamModule(2);save();render();}
function finishExam(){const s=state.session;if(!s||s.type!=='exam')return;
 let results=s.modules.flatMap(m=>m.ids.map(id=>({qid:id,correct:isExamCorrect(id,s),chosen:s.answers[id]??null}))),correct=results.filter(x=>x.correct).length;
 for(const x of results)recordPractice(byId.get(x.qid),x.correct);
 let r={type:'exam',title:'Full 98-question SAT-style mock',date:today(),correct,total:results.length,accuracy:pct(correct,results.length),results,at:Date.now(),moduleResults:s.modules.map(m=>({module:m.number+1,accuracy:m.accuracy}))};
 state.lastResult=r;state.history.push({type:'exam',title:r.title,date:r.date,correct:r.correct,total:r.total});state.history=state.history.slice(-120);s.status='done';ui.page='result';ui.revealAll=false;save();render();window.scrollTo(0,0);
}
function checkTimer(){if(!unlocked())return;const s=state.session;if(ui.page!=='session'||!s||s.type!=='exam'||s.status!=='active')return;
 const timer=$('#liveTimer');if(!timer)return;
 if(s.breaking){timer.textContent=timerString(s.breakUntil-Date.now());if(Date.now()>=s.breakUntil)continueBreak();}
 else {timer.textContent=timerString(s.deadline-Date.now());timer.classList.toggle('urgent',s.deadline-Date.now()<60000);if(Date.now()>=s.deadline)finishExamModule();}
}
function powerUp(which){const s=state.session,q=currentQuestion();if(!s||s.type!=='game'||s.revealed)return;
 if(which==='fifty'){if(s.usedFifty){toast('50/50 already used this stage.');return;}const wrong=[0,1,2,3].filter(i=>i!==q.answer);s.fiftyDisabled=shuffled(wrong).slice(0,2);s.usedFifty=true;}
 if(which==='shield'){if(s.usedShield){toast('Shield already used.');return;}s.shield=true;s.usedShield=true;toast('Shield active. It will absorb one wrong answer.');}
 if(which==='hint'){if(s.usedHint){toast('Hint already used.');return;}s.hintOpen=true;s.usedHint=true;}
 save();render();
}
// A deliberately small safe calculator grammar (no eval / Function).
function calculatorEval(src){const s=src.replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-');if(!/^[0-9.()+\-*/\s]*$/.test(s))throw Error('Invalid entry');let i=0;
 function ws(){while(s[i]===' ')i++}function primary(){ws();if(s[i]==='('){i++;let x=expr();ws();if(s[i++]!==')')throw Error('Missing )');return x;}let a=i;while(/[0-9.]/.test(s[i]||'')&&i<s.length)i++;if(a===i)throw Error('Expected number');let x=Number(s.slice(a,i));if(!Number.isFinite(x))throw Error('Invalid number');return x;}
 function unary(){ws();if(s[i]==='-'){i++;return -unary()}if(s[i]==='+'){i++;return unary()}return primary()}
 function term(){let x=unary();while(true){ws();if(s[i]==='*'){i++;x*=unary()}else if(s[i]==='/'){i++;x/=unary()}else break;}return x}
 function expr(){let x=term();while(true){ws();if(s[i]==='+'){i++;x+=term()}else if(s[i]==='-'){i++;x-=term()}else break;}return x}
 let v=expr();ws();if(i!==s.length||!Number.isFinite(v))throw Error('Invalid calculation');return Math.round(v*1e8)/1e8;
}
function calcUI(){const disp=$('#calcDisplay'),res=$('#calcResult');disp.value=ui.calc||'0';try{res.textContent=ui.calc?String(calculatorEval(ui.calc)):'Ready';}catch{res.textContent='Enter a full calculation';}}
function calcKey(key){if(key==='C')ui.calc='';else if(key==='⌫')ui.calc=ui.calc.slice(0,-1);else if(key==='='){try{ui.calc=String(calculatorEval(ui.calc));}catch{toast('Check the expression.');}}else if(key==='±'){ui.calc=ui.calc.startsWith('-')?ui.calc.slice(1):'-'+ui.calc;}else if(ui.calc.length<64)ui.calc+=key;calcUI();}
function openCalc(){const el=$('#calculator');el.classList.remove('hidden');const buttons=['C','(',')','⌫','7','8','9','÷','4','5','6','×','1','2','3','−','±','0','.','+','=',''];$('#calcKeys').innerHTML=buttons.filter(Boolean).map(k=>`<button data-calc="${k}" class="${['÷','×','−','+','⌫','C'].includes(k)?'operator':k==='='?'equal':''}">${k}</button>`).join('');calcUI();}
function closeCalc(){$('#calculator').classList.add('hidden');}
function handleAction(action,el){if(!unlocked())return;let s=state.session;
 const i=Number(el?.dataset.i);
 switch(action){
 case 'world':case 'topics':case 'events':case 'words':case 'sources':case 'rewind':ui.tab=action==='world'?'topics':action;navigate('world');break;
 case 'category':ui.cat=i;ui.tab='topics';navigate('world');break;
 case 'read':ui.lesson=i;ui.cat=lessons[i].cat;schedule(i);save();navigate('read');break;
 case 'remember':schedule(i);save();toast('Saved in Knowledge rewind.');break;
 case 'run-due':launchRecall(due().map(x=>x.i));break;
 case 'check':launchRecall([i]);break;
 case 'vquiz':launchRecall(shuffled(lessons).slice(0,5).map(x=>x.i),true);break;
 case 'rec-answer':reply(i);break;
 case 'rec-next':recallNext();break;
 case 'explore':beginSession('practice',mix(5,q=>lessons[q.i].cat===i,undefined,[],'all',true),{title:cats[i]});break;
 case 'story-practice':beginSession('practice',mix(3,q=>q.i===i,undefined,[],'all',true),{title:lessons[i].title});break;
 case 'challenge':beginSession('practice',pick(5,q=>q.real),{title:'Real-world challenge'});break;
 case 'open-signin':case 'open-create':ui.authMode=action==='open-create'?'create':'signin';ui.authError='';navigate('settings');$('#accountPanel')?.scrollIntoView({block:'start'});$('#authEmail')?.focus({preventScroll:true});break;
 case 'home':case 'practice':case 'library':case 'game':case 'exam':case 'progress':case 'college':case 'settings':navigate(action);break;
 case 'toggle-insights':ui.showInsights=!ui.showInsights;render();break;
 case 'start-daily':beginDaily();break;
 case 'start-practice':beginPractice();break;
 case 'start-exam':beginExam();break;
 case 'resume':if(ongoing())navigate('session');else toast('No unfinished session is available.');break;
 case 'leave-session':navigate(s?.type==='game'?'game':s?.type==='exam'?'exam':'practice');break;
 case 'next-question':nextQuestion();break;
 case 'hint':if(s?.type==='game')powerUp('hint');else if(s&&!s.revealed){s.hintOpen=!s.hintOpen;save();render();}break;
 case 'power-fifty':powerUp('fifty');break;
 case 'power-shield':powerUp('shield');break;
 case 'bookmark':{const q=currentQuestion();if(!q)return;state.bookmarks=state.bookmarks.includes(q.id)?state.bookmarks.filter(i=>i!==q.id):[q.id,...state.bookmarks];save();render();toast(state.bookmarks.includes(q.id)?'Question saved.':'Bookmark removed.');break;}
 case 'focus-topic':ui.topic=el.dataset.id;navigate('library');break;
 case 'select-topic':ui.topic=el.dataset.id;render();break;
 case 'skill-practice':beginTopic(el.dataset.id,el.dataset.skill);break;
 case 'practice-topic':beginTopic(ui.topic);break;
 case 'complete-lesson':if(!state.readLessons.includes(ui.topic)){state.readLessons.push(ui.topic);state.xp+=15;streakBump();save();toast('Lesson reviewed · +15 XP');}render();break;
 case 'start-missed':beginReview('missed');break;
 case 'start-bookmarks':beginReview('bookmarks');break;
 case 'explain-simple':state.settings.explanation='simple';save();render();break;
 case 'explain-advanced':state.settings.explanation='advanced';save();render();break;
 case 'open-khan':window.open('https://www.khanacademy.org/test-prep/digital-sat','_blank','noopener');break;
 case 'open-bluebook':window.open('https://satsuite.collegeboard.org/practice/practice-tests/bluebook','_blank','noopener');break;
 case 'prev-realm':ui.realm=clip(ui.realm-1,1,41);render();break;
 case 'next-realm':ui.realm=clip(ui.realm+1,1,41);render();break;
 case 'current-realm':{const next=Array.from({length:TOTAL_STAGES},(_,i)=>i+1).find(i=>!state.game.cleared[i])||205;ui.realm=Math.floor((next-1)/5)+1;render();break;}
 case 'enter-stage':beginGame(Number(el.dataset.stage));break;
 case 'game-next-stage':{if(!state.lastResult||state.lastResult.type!=='game')return;const stage=state.lastResult.won?Math.min(205,state.lastResult.stage+1):state.lastResult.stage;ui.realm=Math.floor((stage-1)/5)+1;beginGame(stage);break;}
 case 'exam-prev':if(s?.type==='exam'){s.idx=Math.max(0,s.idx-1);save();render();}break;
 case 'exam-next':if(s?.type==='exam'){if(s.idx===s.ids.length-1){if(window.confirm('Finish this module? Once submitted, you cannot return to its questions.'))finishExamModule();}else{s.idx++;save();render();}window.scrollTo(0,0);}break;
 case 'exam-flag':if(s?.type==='exam'){const id=s.ids[s.idx];s.flags=s.flags.includes(id)?s.flags.filter(i=>i!==id):[...s.flags,id];save();render();}break;
 case 'skip-break':continueBreak();break;
 case 'show-all-review':ui.revealAll=true;render();break;
 case 'toggle-week':{let w=Number(el.dataset.week);state.weeks=state.weeks.includes(w)?state.weeks.filter(i=>i!==w):[...state.weeks,w];if(state.weeks.includes(w)){state.xp+=25;streakBump();toast(`Week ${w} complete · +25 XP`);}save();render();break;}
 case 'save-profile':{const name=$('#profileName').value.trim()||'Scholar';const grade=$('#profileGrade').value,tar=Number($('#profileTarget').value),blue=$('#profileBluebook').value.trim();if(!Number.isInteger(tar)||tar<400||tar>1600||tar%10!==0){toast('Choose a valid SAT target from 400 to 1600 in steps of 10.');return;}if(blue&&(Number(blue)<400||Number(blue)>1600||Number(blue)%10!==0)){toast('Bluebook scores must be between 400 and 1600.');return;}state.profile={name,grade,target:tar,bluebook:blue?Number(blue):null};save();render();toast('Student profile saved.');break;}
 case 'save-preferences':state.settings.explanation=$('#explainSelect').value;save();render();toast('Preferences saved.');break;
 case 'export-data':{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`SAT-Mastery-Progress-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('Backup downloaded.');break;}
 case 'import-data':$('#importFile')?.click();break;
 case 'reset-data':if(window.confirm('Reset ALL local progress, campaign rewards, study XP, and results? If signed in, the reset may also sync to your account. Export a backup first.')){state=normalize();state.session=null;save();navigate('home');toast('Local progress reset.');}break;
 case 'cloud-signin':case 'cloud-create':{const email=$('#authEmail')?.value?.trim(),pass=$('#authPass')?.value;if(!email||!pass){ui.authError='Enter an email address and password.';render();return;}ui.authError='';cloudSignIn(email,pass,action==='cloud-create').then(()=>{ui.authError='';render();toast('Checking account…');}).catch(e=>{ui.authError=e.message;render();});break;}
 case 'cloud-signout':cloudSignOut().then(()=>{render();toast('Signed out of cloud sync.');}).catch(e=>toast(e.message));break;
 case 'calc-open':openCalc();break;
 case 'calc-close':closeCalc();break;
 case 'mobile-more':$('#moreOverlay').classList.remove('hidden');break;
 case 'close-more':$('#moreOverlay').classList.add('hidden');break;
 default:console.warn('Unknown action',action);
 }
}
document.addEventListener('submit',async e=>{if(e.target.id!=='gateForm')return;e.preventDefault();if(authBusy||authUnavailable||!authReady||getSyncStatus().uid)return;const email=$('#authEmail').value.trim(),pass=$('#authPass').value;authBusy=true;ui.authError='';render();try{await cloudSignIn(email,pass,ui.authMode==='create');}catch(err){ui.authError=err.message;}finally{authBusy=false;render();}});
document.addEventListener('click',(e)=>{
 if(!unlocked()){if(e.target.closest('#gateToggle')&&!authBusy){ui.authMode=ui.authMode==='create'?'signin':'create';ui.authError='';render();}else if(e.target.closest('#gateSignOut'))cloudSignOut().catch(err=>{ui.authError=err.message;render();});return;}

 const test=e.target.closest('[data-probe]');if(test){test.parentElement.lastElementChild.textContent=test.dataset.probe;return;}
 const c=e.target.closest('[data-calc]');if(c){calcKey(c.dataset.calc);return;}
 const ch=e.target.closest('[data-choice]');if(ch){answerChoice(Number(ch.dataset.choice));return;}
 const jump=e.target.closest('[data-jump]');if(jump&&state.session?.type==='exam'){state.session.idx=clip(Number(jump.dataset.jump),0,state.session.ids.length-1);save();render();return;}
 const pg=e.target.closest('[data-page]');if(pg){navigate(pg.dataset.page);return;}
 const action=e.target.closest('[data-action]');if(action)handleAction(action.dataset.action,action);
});
document.addEventListener('input',(e)=>{if(!unlocked())return;const t=e.target;if(t.id==='sprAnswer'&&state.session?.type==='exam'){state.session.answers[state.session.ids[state.session.idx]]=t.value.trim();save();}});
document.addEventListener('change',async(e)=>{if(!unlocked())return;
 const t=e.target;
 if(t.id==='dailyCount'){state.daily=+t.value;save();render();return}
 if(t.id==='domainSelect')ui.domain=t.value;
 if(t.id==='diffSelect')ui.difficulty=t.value;
 if(t.id==='countSelect')ui.count=Number(t.value);
 if(t.id==='realmSelect'){ui.realm=Number(t.value);render();}
 if(t.dataset.check!==undefined){const i=Number(t.dataset.check);state.collegeChecks=t.checked?[...new Set([...state.collegeChecks,i])]:state.collegeChecks.filter(x=>x!==i);save();}
 if(t.id==='importFile'&&t.files?.[0]){
  try{const uid=getSyncStatus().uid;let txt=await t.files[0].text(),raw=JSON.parse(txt);if(!unlocked()||getSyncStatus().uid!==uid)return;if(raw.schema!==4||!raw.stats||!raw.profile)throw Error('This backup is not compatible with SAT Mastery V4.');if(!window.confirm('Replace current progress with the imported file?'))return;if(!raw.recall||!raw.satDue||!Array.isArray(raw.history)||!Array.isArray(raw.missed)||!Array.isArray(raw.bookmarks)||raw.session?.ids?.some(id=>!byId.has(id)))throw Error('Invalid V4 data.');state=normalize(raw);save();navigate('home');toast('Progress restored from backup.');}catch(ex){toast('Import failed: '+ex.message);}
 }
});
// Secure default: the app is fully usable offline after its local assets are loaded.
render();
initializeCloud(mergeRemote,(status)=>{cloudLast=status.syncStatus;updateTop();if($('#syncState'))$('#syncState').textContent=status.syncStatus;if(!status.uid||status.syncStatus.startsWith('Connecting')){accountLoaded=false;render();}if(status.syncStatus.startsWith('Error')){if(!unlocked()){authUnavailable=true;ui.authError=status.syncStatus;render();}else toast(status.syncStatus);}}).then(ok=>{if(!ok){authUnavailable=true;authReady=true;render();}}).catch(e=>{authUnavailable=true;authReady=true;ui.authError=e.message;render();});
setInterval(checkTimer,400);
// expose a tiny read-only diagnostic for deployment checks without exposing passwords or state.
window.SAT_MASTERY_DIAGNOSTICS=Object.freeze({questions:QUESTIONS.length,domains:DOMAINS.length,territories:REALMS.length,stages:TOTAL_STAGES,version:'5.1'});