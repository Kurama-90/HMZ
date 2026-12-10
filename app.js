let poems=[],cur=-1,fs=28;
const $=id=>document.getElementById(id);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const first=b=>(String(b).split('\n').find(l=>l.trim())||'').trim();
function reveal(t){$('verse').innerHTML=t.split(' ').map((w,i)=>`<span style="animation-delay:${.6+i*.35}s">${esc(w)}</span>`).join(' ')}
function render(){
  $('poem-count').textContent=poems.length+' قصيدة';
  $('poem-list').innerHTML=poems.length?poems.map((p,i)=>`<button class="row" data-i="${i}"><h3>${esc(p.title)}</h3><span class="d">${esc(p.date)}</span><p>${esc(first(p.body))}</p></button>`).join(''):'<p class="empty">لا توجد قصائد منشورة بعد.</p>';
}
function open(i){
  if(i<0||i>=poems.length)return;cur=i;const p=poems[i];
  $('r-title').textContent=p.title;$('r-date').textContent=p.date||'';$('r-text').textContent=p.body;
  $('r-text').style.setProperty('--fs',fs+'px');
  $('reader').classList.add('open');$('reader').scrollTop=0;document.body.style.overflow='hidden';
  history.replaceState(null,'','#'+encodeURIComponent(p.id));
  $('prev').style.visibility=i>0?'visible':'hidden';$('next').style.visibility=i<poems.length-1?'visible':'hidden';
}
function close(){$('reader').classList.remove('open');document.body.style.overflow='';history.replaceState(null,'','#poems')}
async function init(){
  $('year').textContent=new Date().getFullYear();
  reveal('حين تضيق اللغة، تبدأ القصيدة.');
  try{
    const r=await fetch('poems.json?'+Date.now());if(!r.ok)throw 0;
    poems=(await r.json()).reverse();render();
    const id=decodeURIComponent(location.hash.slice(1));const k=poems.findIndex(p=>p.id===id);if(k>-1)open(k);
  }catch(e){$('poem-list').innerHTML='<p class="empty">تعذّر تحميل القصائد. تحقق من ملف poems.json.</p>'}
}
$('poem-list').addEventListener('click',e=>{const b=e.target.closest('.row');if(b)open(+b.dataset.i)});
$('close').onclick=close;
$('next').onclick=()=>open(cur+1);$('prev').onclick=()=>open(cur-1);
$('plus').onclick=()=>{fs=Math.min(48,fs+3);$('r-text').style.setProperty('--fs',fs+'px')};
$('minus').onclick=()=>{fs=Math.max(20,fs-3);$('r-text').style.setProperty('--fs',fs+'px')};
$('copy').onclick=async()=>{const p=poems[cur];try{await navigator.clipboard.writeText(p.title+'\n\n'+p.body+'\n\n— حمزة لڨنب');$('copy').textContent='تم النسخ ✓';setTimeout(()=>$('copy').textContent='نسخ',1500)}catch(e){}};
document.addEventListener('keydown',e=>{if(!$('reader').classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')open(cur+1);if(e.key==='ArrowRight')open(cur-1)});
init();

(function(){
  const box=$('stars');if(!box)return;
  for(let i=0;i<90;i++){const s=document.createElement('i');s.className='star';const z=Math.random()*2+1;
    s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;width:${z}px;height:${z}px;--d:${2+Math.random()*4}s;--l:${-Math.random()*5}s`;box.appendChild(s)}
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  setInterval(()=>{const s=document.createElement('i');s.className='shoot';s.style.left=(40+Math.random()*55)+'%';s.style.top=(Math.random()*40)+'%';box.appendChild(s);setTimeout(()=>s.remove(),1500)},5000);
})();
