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
d.innerHTML='<div class="dbar"><div></div><button id="exitD">×</button></div><div id="turntable" tabindex="0"></div><p aria-live="polite"></p><input id="rotateD" type="range" min="0" max="360" value="0"><div class="dbar"><button id="zoomD"></button><button id="resetD"></button></div>';
document.body.append(d);
const btn=q('#exitD'),msg=q('#figure p');btn.ariaLabel=close;btn.onclick=()=>d.close();
q('#turntable').ariaLabel=q('#rotateD').ariaLabel=hint;
q('#zoomD').textContent=zoom;q('#resetD').textContent=reset;
let ticket=0;
async function show(i){
 const id=++ticket;msg.textContent='…';d.querySelectorAll('[data-doll]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.doll===i));
 try{
 const [m,r]=await Promise.all([import('/studio/model.js'),fetch('/studio/'+i+'.bin')]);
 if(!r.ok)throw Error();const a=new Uint8Array(await r.arrayBuffer());let b='';for(let j=0;j<a.length;j+=8192)b+=String.fromCharCode(...a.subarray(j,j+8192));
 if(id!==ticket||!d.open)return;m.mount(i,btoa(b));msg.textContent=hint;
 }catch(e){msg.textContent=err;console.error(e)}
}
names.forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.dataset.doll=i;b.onclick=()=>show(i);q('#figure .dbar div').append(b)});
bat.textContent='360° '+go;bat.onclick=()=>{d.showModal();show(+bat.dataset.index)};
d.onclick=e=>{if(e.target===d)d.close()};
})();
