const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), reduce=matchMedia('(prefers-reduced-motion: reduce)');
const groups=[[64,41,57,46],[43,50,45,60],[51,54,55,56,40,44],[53,58,61,62,63,65]], labels={40:'Pocket-to-belt attachment',41:'Oval and rectangular profiles',43:'Pleated base and buckle details',44:'Waist and crossbody carry positions',45:'Volume expansion and zipper placement',46:'End panel folds',50:'Accordion gusset',51:'Shoulder strap routing',53:'Asymmetric pouch with a pivot joint',54:'Cord locks and loops',55:'Zipper between the shoulder cords',56:'Curved pull ring and cord guide',57:'Triangular cross-section',58:'Perspective study of the wedge-shaped body',60:'Front panel variations',61:'Angled zipper placement',62:'Tapered side profile',63:'Fold line and magnet placement',64:'Curved profile and interior view',65:'Final flap and bottom seam details'};
let group=0,idx=0,photos=false;
const shots=all('figure img');
shots.forEach((img,n)=>{
 const btn=document.createElement('button');
 btn.className='expandPhoto';btn.type='button';btn.setAttribute('aria-label','Enlarge image, '+img.alt);
 img.replaceWith(btn);btn.append(img);
 btn.onclick=()=>{photos=true;show(n);dialog.showModal()};
});const dialog=$('dialog');
function show(n){
 if(photos){
   idx=(n+shots.length)%shots.length;
   const img=shots[idx];
   $('#large').src=img.src;$('#large').alt=img.alt;
   $('#count').textContent=(idx+1)+' / '+shots.length+'   ·   '+img.closest('figure').querySelector('figcaption').innerText.trim().split(/\n/)[0];
   return
 }
 let a=groups[group];idx=(n+a.length)%a.length;const id=a[idx];$('#large').src='assets/IMG_26'+id+'.webp';$('#large').alt=labels[id];$('#count').textContent=(idx+1)+' / '+a.length+'   ·   '+labels[id]}
function filter(i){group=i;all('#filters button').forEach(b=>{const n=Number(b.dataset.group);b.classList.toggle('active',i===n);b.setAttribute('aria-pressed',i===n)});$('#grid').replaceChildren(...groups[i].map((id,n)=>{let b=document.createElement('button');b.innerHTML='<img loading="lazy" src="assets/IMG_26'+id+'.webp" alt="'+labels[id]+'">';b.onclick=()=>{photos=false;show(n);dialog.showModal()};return b}))}
all('#filters button').forEach((b,i)=>b.onclick=()=>filter(Number(b.dataset.group)));filter(3);$('#close').onclick=()=>dialog.close();$('#next').onclick=()=>show(idx+1);$('#prev').onclick=()=>show(idx-1);dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)};
