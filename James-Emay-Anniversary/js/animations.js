function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2800)}
function floatHeart(){const h=document.createElement('span');h.className='fh';h.textContent=['❤','♡','✦'][Math.random()*3|0];h.style.left=Math.random()*100+'%';h.style.fontSize=10+Math.random()*22+'px';h.style.animationDuration=7+Math.random()*7+'s';document.getElementById('hearts').appendChild(h);setTimeout(()=>h.remove(),14500)}
setInterval(floatHeart,900);
let parts=[];const cv=document.getElementById('fx'),cx=cv.getContext('2d');
function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();addEventListener('resize',rs);
function confetti(n=140){const cols=['#e8758f','#f7c5cf','#c98f7a','#fff','#ffd9a8'];for(let i=0;i<n;i++)parts.push({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*16,vy:Math.random()*-14-2,c:cols[i%5],s:4+Math.random()*6,l:100+Math.random()*60})}
function sparkle(x,y){for(let i=0;i<4;i++)parts.push({x,y,vx:(Math.random()-.5)*3,vy:(Math.random()-.5)*3-1,c:'#e8758f',s:3,l:25,g:.02})}
(function loop(){cx.clearRect(0,0,cv.width,cv.height);parts=parts.filter(p=>p.l-->0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g||.35;cx.fillStyle=p.c;cx.globalAlpha=Math.min(1,p.l/30);cx.fillRect(p.x,p.y,p.s,p.s)});cx.globalAlpha=1;requestAnimationFrame(loop)})();
if(matchMedia('(pointer:fine)').matches)addEventListener('mousemove',e=>{if(Math.random()<.3)sparkle(e.clientX,e.clientY)});
function typeWriter(el,txt,sp=28){el.textContent='';let i=0;clearInterval(el._i);el._i=setInterval(()=>{el.textContent+=txt[i++]||'';if(i>=txt.length)clearInterval(el._i)},sp)}
function popHeart(x,y){const h=document.createElement('div');h.textContent='❤';h.style.cssText=`position:fixed;left:${x}px;top:${y}px;color:#e8758f;font-size:2rem;z-index:99;transition:1s;pointer-events:none`;document.body.appendChild(h);requestAnimationFrame(()=>{h.style.transform='translateY(-90px) scale(1.8)';h.style.opacity=0});setTimeout(()=>h.remove(),1000)}
