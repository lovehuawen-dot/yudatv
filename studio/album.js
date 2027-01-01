(()=>{
const one=(s,el=document)=>el.querySelector(s),all=(s,el=document)=>[...el.querySelectorAll(s)],lang=document.documentElement.lang.toLowerCase();
const labels={ko:'영상 검색|이전|다음|닫기|그림 크게 보기',en:'Search videos|Previous|Next|Close|Enlarge image',ja:'動画を検索|前へ|次へ|閉じる|絵を拡大','zh-hans':'搜索视频|上一张|下一张|关闭|查看大图','zh-hant':'搜尋影片|上一張|下一張|關閉|查看大圖',es:'Buscar vídeos|Anterior|Siguiente|Cerrar|Ampliar imagen','pt-br':'Buscar vídeos|Anterior|Próximo|Fechar|Ampliar imagem',vi:'Tìm video|Trước|Tiếp theo|Đóng|Phóng to ảnh',id:'Cari video|Sebelumnya|Berikutnya|Tutup|Perbesar gambar',th:'ค้นหาวิดีโอ|ก่อนหน้า|ถัดไป|ปิด|ขยายภาพ',ru:'Поиск видео|Назад|Далее|Закрыть|Увеличить изображение'};
const [find,prev,next,close,zoom]=(labels[lang]||labels.en).split('|');
const placeholder='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const dialog=document.createElement('dialog');dialog.id='artLight';dialog.ariaLabel=zoom;
dialog.innerHTML='<img alt="'+zoom+'" src="'+placeholder+'"><button class="closeArt">×</button><footer><button>‹</button><output aria-live="polite"></output><button>›</button></footer>';
document.body.append(dialog);
const [x,left,right]=all('button',dialog),lightImg=one('img',dialog);x.ariaLabel=close;left.ariaLabel=prev;right.ariaLabel=next;
let current=[],at=0,drag;
function show(list,n){
 current=list;at=(n+list.length)%list.length;const a=list[at],im=lightImg;im.src=a.src;im.alt=a.alt;
 one('output',dialog).textContent=(at+1)+' / '+list.length+'　'+a.alt;
 if(!dialog.open)dialog.showModal()
}
dialog.addEventListener('close',()=>{lightImg.src=placeholder;lightImg.alt=zoom;one('output',dialog).textContent=''});
x.onclick=()=>dialog.close();left.onclick=()=>show(current,at-1);right.onclick=()=>show(current,at+1);
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')left.click();if(e.key==='ArrowRight')right.click()};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const swipe=(el,fn)=>{el.addEventListener('touchstart',e=>drag=e.touches.length===1?e.touches[0]:null,{passive:true});el.addEventListener('touchend',e=>{if(!drag)return;const t=e.changedTouches[0],dx=t.clientX-drag.clientX;if(Math.abs(dx)>Math.max(46,Math.abs(t.clientY-drag.clientY)*1.3))fn(dx<0?1:-1);drag=null},{passive:true})};
swipe(one('img',dialog),k=>show(current,at+k));
const sheet=one('.sheet'),tabs=all('.bookTabs button');
if(sheet){
 const img=one('img',sheet),items=tabs.map(b=>({src:one('img',b).src,alt:b.textContent.trim()}));items[0].alt=img.alt;
 let selected=0;
 const pick=n=>{selected=(n+items.length)%items.length;img.src=items[selected].src;img.alt=items[selected].alt;tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));sheet.ariaLabel=zoom+' '+img.alt};
 tabs.forEach((b,i)=>b.onclick=()=>pick(i));pick(0);sheet.onclick=()=>show(items,selected);swipe(sheet,k=>pick(selected+k))
}
const eps=all('#epTrack .ep img');
eps.forEach((img,i)=>{const li=img.parentElement;li.tabIndex=0;li.setAttribute('role','button');li.ariaLabel=img.alt+' 크게 보기';li.onclick=()=>show(eps,i);li.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();li.click()}}});
const pick=one('.langPick');if(pick)pick.onchange=()=>location.assign(pick.value);
const list=one('#grid')||one('html[data-view=videos] main article')||one('#cast-languages ~ .all')||one('html[data-view=home] main>section');
if(list&&list.children.length>10){
 const input=document.createElement('input'),row=document.createElement('div'),out=document.createElement('output');
 row.className='findArt';input.type='search';input.placeholder=list.matches('.all')?'캐릭터 이름 검색':list.matches('section')?one('#cast').textContent+'…':find;input.ariaLabel=input.placeholder;
 row.append(input,out);list.before(row);const cards=[...list.children];
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
 function filter(){let count=0;const term=norm(input.value);for(let a of cards){let hit=norm(a.textContent).includes(term);a.classList.toggle('noMatch',!hit);if(hit&&!a.hidden)count++}out.textContent=count+' / '+cards.length}
 input.oninput=filter;all('.filters button').forEach(b=>b.addEventListener('click',()=>queueMicrotask(filter)));filter()
}
})();

document.querySelectorAll('details.locales').forEach(box=>{
 const narrow=matchMedia('(max-width:1000px)');
 const adapt=()=>{box.open=!narrow.matches};
 adapt();narrow.addEventListener('change',adapt);
});
