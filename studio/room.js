(()=>{
const q=s=>document.querySelector(s),root=document.documentElement,oni=root.dataset.studio==='oni';
const labels={
ko:'돌려보기|좌우로 밀어 돌려보세요|확대|처음으로|닫기|3D를 표시할 수 없어요',
en:'Explore|Drag to rotate|Zoom|Reset|Close|3D unavailable',
ja:'回して見る|左右にドラッグ|拡大|リセット|閉じる|3Dを表示できません',
'zh-hans':'旋转查看|左右拖动旋转|缩放|重置|关闭|无法显示3D',
'zh-hant':'旋轉查看|左右拖曳旋轉|縮放|重設|關閉|無法顯示3D',
es:'Explorar|Arrastra para girar|Zoom|Restablecer|Cerrar|3D no disponible',
'pt-br':'Explorar|Arraste para girar|Zoom|Redefinir|Fechar|3D indisponível',
vi:'Xem|Kéo để xoay|Thu phóng|Đặt lại|Đóng|Không thể hiển thị 3D',
id:'Lihat|Geser untuk memutar|Zoom|Atur ulang|Tutup|3D tidak tersedia',
th:'ดูโมเดล|ลากเพื่อหมุน|ซูม|รีเซ็ต|ปิด|ไม่สามารถแสดงภาพ 3 มิติ',
ru:'Обзор|Потяните для поворота|Масштаб|Сброс|Закрыть|3D недоступно'};
const l=root.lang.toLowerCase(),[go,hint,zoom,reset,close,err]=(labels[l]||labels.en).split('|');
const bat=q('.spin-open');if(!bat)return;
const names=bat.dataset.names.split('|'),d=document.createElement('dialog');d.id='figure';d.setAttribute('aria-label','360°');
const imageNames={ko:'원본 보기',en:'Original',ja:'元の絵','zh-hans':'原图','zh-hant':'原圖',es:'Original','pt-br':'Original',vi:'Ảnh gốc',id:'Asli',th:'ภาพต้นฉบับ',ru:'Оригинал'};
const artLabel=imageNames[l]||imageNames.en;
d.innerHTML='<div class="dbar"><div></div><button id="exitD">×</button></div><div class="showroom"><div id="turntable" tabindex="0"></div><img id="portraitD" hidden alt=""></div><p aria-live="polite"></p><div class="dial"><input id="rotateD" type="range" min="0" max="360" value="0"><output>0°</output></div><div class="dbar"><button id="sourceD"></button><button id="zoomD"></button><button id="resetD"></button></div>';
document.body.append(d);
const btn=q('#exitD'),msg=q('#figure p'),pad=q('#turntable'),art=q('#portraitD'),mode=q('#sourceD'),dial=q('#rotateD');
btn.ariaLabel=close;btn.onclick=()=>d.close();
pad.ariaLabel=dial.ariaLabel=hint;
q('#zoomD').textContent=zoom;q('#resetD').textContent=reset;
function toggle(photo){
 art.hidden=!photo;d.classList.toggle('original-art',photo);
 mode.textContent=photo?'360°':artLabel;msg.textContent=photo?'':hint;
 pad.tabIndex=photo?-1:0;
}
mode.onclick=()=>toggle(art.hidden);
let ticket=0;
async function show(i){
 const id=++ticket;toggle(false);d.dataset.wait='yes';msg.textContent='…';mode.disabled=true;
 d.querySelectorAll('[data-doll]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.doll===i));
 const im=new Image();im.src='/studio/art'+i+'.webp';
 try{
 await im.decode();if(id!==ticket||!d.open)return;
 art.src=im.src;art.alt=names[i];
 const [m,r]=await Promise.all([import('/studio/edition.js'),fetch('/studio/shade'+i+'.bin')]);
 if(!r.ok)throw Error();const a=new Uint8Array(await r.arrayBuffer());let b='';for(let j=0;j<a.length;j+=8192)b+=String.fromCharCode(...a.subarray(j,j+8192));
 if(id!==ticket||!d.open)return;m.mount(i,btoa(b),im);msg.textContent=hint;mode.disabled=false;
 }catch(e){if(id===ticket){toggle(true);msg.textContent=err;console.error(e)}}
 finally{if(id===ticket)delete d.dataset.wait}
}
names.forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.dataset.doll=i;b.onclick=()=>show(i);q('#figure .dbar div').append(b)});
bat.textContent='360° '+go;bat.onclick=()=>{d.showModal();show(+bat.dataset.index)};
d.onclick=e=>{if(e.target===d)d.close()};
})();
