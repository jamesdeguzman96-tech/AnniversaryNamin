let G=[],gfilter={fav:false},lbList=[],lbi=0,lbTimer=null;
const gsave=()=>{try{localStorage.setItem('jeG',JSON.stringify(G));return true}catch(e){toast('Browser storage is full. Delete photos or export a backup.');return false}};
function shrink(file,max=900){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.7))};im.src=r.result};r.readAsDataURL(file)})}
function renderGallery(){const q=$('#gsearch').value.toLowerCase(),cat=$('#gcat').value||'All';
const cats=['All',...new Set(G.map(g=>g.cat))];$('#gcat').innerHTML=cats.map(c=>`<option ${c===cat?'selected':''}>${esc(c)}</option>`).join('');
lbList=G.filter(g=>(!gfilter.fav||g.fav)&&(!q||g.cap.toLowerCase().includes(q))&&(cat==='All'||g.cat===cat));
$('#grid').innerHTML=lbList.map((g,i)=>`<div class="ph" data-i="${i}"><img src="${g.src}" alt="${esc(g.cap)}"><span>${g.fav?'❤ ':''}${esc(g.cap)}</span></div>`).join('')||'<p class="muted" style="grid-column:1/-1;text-align:center">No photos yet. Upload some to start your gallery.</p>';
$('#preview').innerHTML=G.slice(0,4).map(g=>`<div class="ph" data-go="gallery"><img src="${g.src}" alt=""></div>`).join('')||'<p class="muted">Add photos in Memories to see them here.</p>'}
function showLb(i){if(!lbList.length)return;lbi=(i+lbList.length)%lbList.length;const g=lbList[lbi];$('#lb').classList.remove('hide');$('#lbi').style.opacity=0;setTimeout(()=>{$('#lbi').src=g.src;$('#lbi').style.opacity=1},150);$('#lbc').textContent=g.cap+'  ('+(lbi+1)+'/'+lbList.length+')';$('#lbf').textContent=g.fav?'❤':'♡'}
function closeLb(){$('#lb').classList.add('hide');clearInterval(lbTimer);lbTimer=null;$('#gshow').textContent='Slideshow'}
function initGallery(){try{G=JSON.parse(localStorage.getItem('jeG')||'[]')}catch(e){G=[]}
$('#gsearch').oninput=renderGallery;$('#gcat').onchange=renderGallery;$('#gfav').onclick=()=>{gfilter.fav=!gfilter.fav;$('#gfav').textContent=gfilter.fav?'❤ Favorites':'♡ Favorites';renderGallery()};
$('#gfile').onchange=async e=>{const cat=prompt('Category for these photos (e.g. Dates, Trips):','Memories')||'Memories';for(const f of e.target.files){if(!f.type.startsWith('image/')){toast('Skipped '+f.name+': not an image');continue}try{G.unshift({id:Date.now()+Math.random(),src:await shrink(f),cap:f.name.replace(/\.[^.]+$/,''),cat:cat.trim()||'Memories',fav:false})}catch(x){toast('Could not read '+f.name)}}gsave();renderGallery();e.target.value=''};
$('#grid').onclick=e=>{const p=e.target.closest('.ph');if(p)showLb(+p.dataset.i)};
$('#lbx').onclick=closeLb;$('#lbp').onclick=()=>showLb(lbi-1);$('#lbn').onclick=()=>showLb(lbi+1);
$('#lbf').onclick=e=>{const g=lbList[lbi];g.fav=!g.fav;gsave();$('#lbf').textContent=g.fav?'❤':'♡';if(g.fav)popHeart(e.clientX,e.clientY);renderGallery()};
$('#gshow').onclick=()=>{if(!lbList.length)return toast('Upload photos first');showLb(0);$('#gshow').textContent='Stop slideshow';lbTimer=setInterval(()=>showLb(lbi+1),3500)};
addEventListener('keydown',e=>{if($('#lb').classList.contains('hide'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')showLb(lbi+1);if(e.key==='ArrowLeft')showLb(lbi-1)});
renderGallery()}
