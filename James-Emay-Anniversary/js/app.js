const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const DEF={title:'James ❤️ Emay',date:'2023-12-08',pass:'emay',adminPass:'admin',color:'#e8758f',
welcome:'Emay, every page here is a piece of us. I made it because you deserve a place that holds all of it. Happy anniversary, my love.',
timeline:[{d:'2023-12-08',t:'The day we got together',x:'Edit this entry in Admin → Timeline.',l:'',p:''}],
letters:[{id:1,t:'For you, Emay',c:'Sweet',x:'My dearest Emay,\n\nThis is a sample letter. Replace it in Admin → Letters with your own words.\n\nForever yours,\nJames',unlock:''},{id:2,t:'Open on our next anniversary',c:'Locked',x:'A letter that unlocks later. Set its unlock date in Admin.',unlock:'2030-01-01'}],
reasons:['Your laugh makes any day better.','You are kind even when no one is watching.','Home feels like wherever you are.'],
morning:['Good morning, beautiful. Today is lucky to have you.','Wake up slowly, love. I am thinking of you.'],
night:['Goodnight, Emay. Dream of us.','Rest well, my love. Tomorrow I choose you again.'],
compliments:['You are stunning inside and out.','You make hard things look easy.','Your smile is my favorite view.'],
quotes:['Love is not finding someone to live with, it is finding someone you cannot live without.','In all the world, there is no heart for me like yours.'],
questions:['What was your first impression of me?','Where should our next trip be?','What song reminds you of us?'],
secret:'You are the best thing that ever happened to me.',
surprises:{sad:'It is okay to feel sad. I am right here, even from far away.',miss:'I miss you too. Close your eyes: I am holding your hand.',alone:'You are never alone. You always have me.',hug:'Here is the biggest hug. Hold on as long as you like.',sleep:'Breathe in, breathe out. I love you. Sleep now.',doubt:'Read this again: I choose you, every single day.',smile:'Remember the silly things we laugh about? That is my favorite sound.'},
quiz:[{q:'What is my favorite color?',o:['Pink','Blue','Green'],a:0},{q:'Where was our first date?',o:['Cafe','Park','Cinema'],a:0}],
songs:[],anim:true};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('jeS')||'{}'))}catch(e){S={...DEF}}
const save=()=>{try{localStorage.setItem('jeS',JSON.stringify(S))}catch(e){toast('Storage is full. Export a backup and remove some photos.')}};
const pick=a=>a[Math.random()*a.length|0];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PAGES=[['home','Home'],['story','Story'],['gallery','Memories'],['letters','Letters'],['music','Music'],['love','Daily Love'],['surprises','Surprises'],['games','Games']];
function go(p){if(!$('#p-'+p))p='home';$$('.page').forEach(e=>e.classList.toggle('on',e.id==='p-'+p));$$('#menu a').forEach(a=>a.classList.toggle('on',a.dataset.go===p));$('#menu').classList.remove('open');scrollTo({top:0});history.replaceState(null,'','#'+p)}
function openModal(h){$('#mbody').innerHTML=h;$('#modal').classList.remove('hide')}
const closeModal=()=>$('#modal').classList.add('hide');
function applyTheme(){document.documentElement.style.setProperty('--c',S.color);document.title=S.title;$('#logo').textContent=S.title;$('#foot').textContent=S.title;$('#hdate').textContent='Together since '+new Date(S.date+'T00:00').toLocaleDateString(undefined,{dateStyle:'long'});$('#welcome').textContent=S.welcome;$('#hearts').style.display=S.anim?'':'none'}
function box(n,l){return `<div><b>${n}</b>${l}</div>`}
function tick(){const now=new Date(),st=new Date(S.date+'T00:00');let d=Math.max(0,now-st)/1000|0;
$('#since').innerHTML=box(d/86400|0,'days')+box(d%86400/3600|0,'hours')+box(d%3600/60|0,'minutes')+box(d%60,'seconds');
let nx=new Date(now.getFullYear(),st.getMonth(),st.getDate());const today=now.toDateString()===nx.toDateString();if(nx<now&&!today)nx.setFullYear(nx.getFullYear()+1);
if(today){$('#until').innerHTML='<p class="bigp">Happy Anniversary, my love ❤️</p>';if(!tick.done){tick.done=1;confetti(250)}return}
tick.done=0;let r=(nx-now)/1000|0;$('#until').innerHTML=box(r/86400|0,'days')+box(r%86400/3600|0,'hours')+box(r%3600/60|0,'minutes')+box(r%60,'seconds')}
function renderTimeline(){const t=[...S.timeline].sort((a,b)=>a.d.localeCompare(b.d));$('#timeline').innerHTML=t.length?t.map(e=>`<div class="glass tl"><small class="muted">${esc(e.d)}${e.l?' · '+esc(e.l):''}</small><h3>${esc(e.t)}</h3><p>${esc(e.x)}</p>${e.p?`<img src="${e.p}" alt="">`:''}</div>`).join(''):'<p class="muted" style="text-align:center">No entries yet. Add some in Admin.</p>'}
function renderLetters(){$('#lettergrid').innerHTML=S.letters.map(l=>{const lk=l.unlock&&new Date(l.unlock+'T00:00')>new Date();return `<div class="letterc" data-id="${l.id}"><div style="font-size:2rem">${lk?'🔒':'✉'}</div><h3>${esc(l.t)}</h3><small>${esc(l.c)}${lk?' · opens '+esc(l.unlock):''}</small></div>`}).join('')||'<p class="muted">No letters yet.</p>'}
function openLetter(id){const l=S.letters.find(x=>x.id==id);if(!l)return;if(l.unlock&&new Date(l.unlock+'T00:00')>new Date())return toast('Locked until '+l.unlock);openModal(`<h3>${esc(l.t)}</h3><div class="paper" id="lt"></div>`);typeWriter($('#lt'),l.x)}
function renderSurprises(){const n={sad:"you're sad",miss:'you miss me',alone:'you feel alone',hug:'you need a hug',sleep:"you can't sleep",doubt:'you doubt my love',smile:'you want to smile'};$('#sgrid').innerHTML=Object.keys(n).map(k=>`<button class="glass card btn ghost" data-s="${k}">Open when ${n[k]}</button>`).join('')}
function showSurprise(k){openModal('<div class="paper" id="st"></div>');typeWriter($('#st'),S.surprises[k]||'');confetti(40)}
function daily(){const d=new Date().getDate();$('#dq').textContent=S.quotes[d%S.quotes.length];$('#dm').textContent=S.morning[d%S.morning.length];$('#dn').textContent=S.night[d%S.night.length];$('#rquote').textContent='“'+pick(S.quotes)+'”'}
let rcount=+localStorage.getItem('jeR')||0;
function bindLove(){const set=(id,a)=>$(id).textContent=pick(a);$('#rc').textContent='('+rcount+' seen)';
$('#rb').onclick=()=>{set('#rr',S.reasons);rcount++;localStorage.setItem('jeR',rcount);$('#rc').textContent='('+rcount+' seen)';popHeart(innerWidth/2,innerHeight/2)};
$('#cb').onclick=()=>set('#cp',S.compliments);$('#qb').onclick=()=>set('#qq',S.questions);
$('#hug').onclick=()=>{$('#hk').textContent=pick(['*warm hug*','*tight squeeze*','*hug that lasts forever*']);confetti(30)};$('#kiss').onclick=()=>{$('#hk').textContent=pick(['*kiss on the forehead*','*sweet kiss*','*kiss on the cheek*']);popHeart(innerWidth/2,innerHeight/2)};
$('#hmb').onclick=()=>{let n=0;const el=$('#hm');clearInterval(el._i);el._i=setInterval(()=>{n+=Math.ceil((100-n)/6);el.textContent='I love you '+n+'% of the way to the moon and back';if(n>=100){clearInterval(el._i);el.textContent='More than all the stars. Infinity.';confetti(80)}},80)};
$('#smb').onclick=()=>typeWriter($('#sm'),S.secret);
$('#lcb').onclick=()=>{const a=$('#n1').value.trim(),b=$('#n2').value.trim();if(!a||!b)return toast('Enter both names');let h=0;for(const c of (a+b).toLowerCase())h=(h*31+c.charCodeAt(0))%41;const r=60+h,el=$('#lcr');let n=0;clearInterval(el._i);el._i=setInterval(()=>{el.textContent=(n+=3)+'%';if(n>=r){clearInterval(el._i);el.textContent=r+'% — a perfect match';confetti(60)}},30)}}
function startApp(){$('#gate').classList.add('hide');if($('#gskip').checked)localStorage.setItem('jeSkip','1');sessionStorage.setItem('jeIn','1');go(location.hash.slice(1)||'home');confetti(60);setTimeout(()=>toast(pick(S.compliments)),15000)}
addEventListener('load',()=>{
$('#menu').innerHTML=PAGES.map(p=>`<a data-go="${p[0]}">${p[1]}</a>`).join('');
applyTheme();if(localStorage.getItem('jeDark')==='1')document.documentElement.dataset.theme='dark';
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)go(g.dataset.go);const l=e.target.closest('.letterc');if(l)openLetter(l.dataset.id);const s=e.target.closest('[data-s]');if(s)showSurprise(s.dataset.s)});
$('#theme').onclick=()=>{const d=document.documentElement.dataset.theme==='dark';document.documentElement.dataset.theme=d?'':'dark';localStorage.setItem('jeDark',d?'0':'1')};
$('#burger').onclick=()=>$('#menu').classList.toggle('open');$('#mclose').onclick=closeModal;$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
$('#surprise').onclick=()=>showSurprise(pick(Object.keys(S.surprises)));$('#srand').onclick=$('#surprise').onclick;
addEventListener('scroll',()=>$('#top').classList.toggle('hide',scrollY<400));$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
$('#fmusic').onclick=()=>toggleMusic();
renderTimeline();renderLetters();renderSurprises();daily();bindLove();tick();setInterval(tick,1000);
if(sessionStorage.getItem('jeIn')||localStorage.getItem('jeSkip')){$('#loader').remove();$('#gate').classList.add('hide');go(location.hash.slice(1)||'home')}
else{setTimeout(()=>{$('#loader').style.opacity=0;setTimeout(()=>$('#loader').remove(),600);$('#gate').classList.remove('hide')},2000)}
$('#gbtn').onclick=()=>{if($('#gpass').value===S.pass){$('#gerr').textContent='';$$('.gatebox').forEach(e=>e.classList.add('hide'));$('#env').classList.remove('hide')}else $('#gerr').textContent='Not quite, try again.'};
$('#gpass').onkeydown=e=>{if(e.key==='Enter')$('#gbtn').click()};
$('#envelope').onclick=()=>$('#envelope').classList.add('open');$('#enter').onclick=e=>{e.stopPropagation();startApp()};
['initGallery','initMusic','initGames','initAdmin'].forEach(f=>{try{window[f]()}catch(e){console.warn(f,e)}})});
