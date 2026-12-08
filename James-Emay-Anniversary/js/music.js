const au=new Audio();let ti=+localStorage.getItem('jeTrack')||0,shuf=false,rep=false;
function plist(){$('#plist').innerHTML=S.songs.length?S.songs.map((s,i)=>`<div data-i="${i}" class="${i===ti?'on':''}">${esc(s.t)} · ${esc(s.a)}</div>`).join(''):'<p class="muted small">No songs yet. Put MP3 files in assets/music/ and add them in Admin → Music.</p>'}
function load(i,p){if(!S.songs.length)return toast('No songs added yet');ti=(i+S.songs.length)%S.songs.length;const s=S.songs[ti];au.src=s.src;localStorage.setItem('jeTrack',ti);$('#stitle').textContent=s.t;$('#sart').textContent=s.a;plist();if(p)au.play().catch(()=>toast('Could not play '+s.src+'. Check the file name.'))}
function toggleMusic(){if(!S.songs.length)return toast('Add songs in Admin → Music');if(!au.src)load(ti,true);else au.paused?au.play().catch(()=>toast('Playback blocked')):au.pause()}
function initMusic(){au.volume=+$('#vol').value;
au.onplay=()=>{$('#play').textContent='⏸';$('#fmusic').classList.add('on')};au.onpause=()=>{$('#play').textContent='▶';$('#fmusic').classList.remove('on')};
au.ontimeupdate=()=>{if(au.duration)$('#prog').value=au.currentTime/au.duration*100};
au.onended=()=>rep?(au.currentTime=0,au.play()):load(shuf?Math.random()*S.songs.length|0:ti+1,true);
au.onerror=()=>{if(au.getAttribute('src'))toast('Song file not found in assets/music/')};
$('#play').onclick=toggleMusic;$('#next').onclick=()=>load(shuf?Math.random()*S.songs.length|0:ti+1,true);$('#prev').onclick=()=>load(ti-1,true);
$('#shuf').onclick=()=>{shuf=!shuf;$('#shuf').classList.toggle('on',shuf)};$('#rep').onclick=()=>{rep=!rep;$('#rep').classList.toggle('on',rep)};
$('#vol').oninput=e=>au.volume=+e.target.value;$('#prog').oninput=e=>{if(au.duration)au.currentTime=e.target.value/100*au.duration};
$('#plist').onclick=e=>{const d=e.target.closest('[data-i]');if(d)load(+d.dataset.i,true)};
if(S.songs.length){ti=ti%S.songs.length;$('#stitle').textContent=S.songs[ti].t;$('#sart').textContent=S.songs[ti].a}plist()}
