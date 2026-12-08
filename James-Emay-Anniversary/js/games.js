let qi=0,qs=0,cs=0,ct=null;
function renderQuiz(){const Q=S.quiz,el=$('#quiz');if(!Q.length){el.textContent='Add questions in Admin.';return}
if(qi>=Q.length){el.innerHTML=`<p class="bigp">${qs}/${Q.length}</p><p>${qs===Q.length?'Perfect! You know me by heart.':qs>=Q.length/2?'Pretty great, my love!':'We need more date nights!'}</p><button class="btn" id="qr">Play again</button>`;if(qs===Q.length)confetti(100);$('#qr').onclick=()=>{qi=qs=0;renderQuiz()};return}
const q=Q[qi];el.innerHTML=`<p>${qi+1}/${Q.length}: <b>${esc(q.q)}</b></p>`+q.o.map((o,i)=>`<button class="btn ghost opt" data-o="${i}">${esc(o)}</button>`).join('');
$$('#quiz .opt').forEach(b=>b.onclick=()=>{const ok=+b.dataset.o===q.a;if(ok)qs++;toast(ok?'Correct!':'Not this time');qi++;renderQuiz()})}
function catchGame(){if(ct)return;cs=0;let t=20;$('#cscore').textContent=0;$('#ctime').textContent=t;const ar=$('#arena');ar.innerHTML='';
ct=setInterval(()=>{t-=.5;$('#ctime').textContent=Math.ceil(t);const f=document.createElement('span');f.className='fall';f.textContent='❤';f.style.left=Math.random()*(ar.clientWidth-30)+'px';f.style.animationDuration=1.8+Math.random()*1.5+'s';f.onclick=e=>{cs++;$('#cscore').textContent=cs;popHeart(e.clientX,e.clientY);f.remove()};ar.appendChild(f);setTimeout(()=>f.remove(),3500);
if(t<=0){clearInterval(ct);ct=null;toast('You caught '+cs+' hearts!');if(cs>=10)confetti(80)}},500)}
function newScratch(){const c=$('#scratch'),x=c.getContext('2d');$('#sctext').textContent=pick([...S.reasons,S.secret]);x.globalCompositeOperation='source-over';const g=x.createLinearGradient(0,0,280,120);g.addColorStop(0,'#e8b4be');g.addColorStop(1,'#c98f7a');x.fillStyle=g;x.fillRect(0,0,280,120);x.fillStyle='#fff';x.font='16px Georgia';x.fillText('Scratch here',90,65);x.globalCompositeOperation='destination-out';
let d=false;const sc=e=>{if(!d)return;const r=c.getBoundingClientRect(),p=e.touches?e.touches[0]:e;x.beginPath();x.arc(p.clientX-r.left,p.clientY-r.top,16,0,7);x.fill();e.preventDefault()};
c.onmousedown=c.ontouchstart=e=>{d=true;sc(e)};c.onmousemove=c.ontouchmove=sc;c.ontouchend=()=>d=false;addEventListener('mouseup',()=>d=false)}
function initGames(){renderQuiz();$('#cstart').onclick=catchGame;$('#scnew').onclick=newScratch;newScratch()}
