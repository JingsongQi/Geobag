// Orthographic software rasterizer for the bundled, unindexed GLB. No GPU or network libraries required.
(async function(){
const canvas=$('canvas'),ctx=canvas.getContext('2d',{alpha:true}),hint=$('#hint'),lift=$('#lift');
let parts=[],col=0,pointer=null,anim=0,view=[.47,.24,0,0],target=view.slice(),frame=0;
const paint=[['f4f3f0','dddedb','bac3cc','a3a19a','212227','f0efed','777979','edece8','f4f3f0','d1d1d2','e0dfdd','f6f5f2'],['353639','47484b','c8d0d8','a5a6a6','151517','353639','171719','5a5b5e','404041','919197','434448','414144'],['264a9c','3358a9','c5cad8','6980a8','202126','264a9c','192550','4d69b3','3454ad','92949a','3655a2','3859aa']].map(a=>a.map(s=>s.match(/../g).map(x=>parseInt(x,16))));
try{
const res=await fetch('assets/Geobag.glb');if(!res.ok)throw Error();
const buf=await res.arrayBuffer(),len=new DataView(buf).getUint32(12,true),doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,len)));
function get(i){let b=doc.bufferViews[doc.accessors[i].bufferView];return new Float32Array(buf,28+len+b.byteOffset,b.byteLength/4)}
parts=doc.meshes.map(m=>{let a=m.primitives[0].attributes,p=get(a.POSITION);return {p,n:get(a.NORMAL),verts:new Float32Array(p.length*2)}})
}catch(e){canvas.style.background='url(assets/view8.webp) center / contain no-repeat';hint.textContent='The 3D model is unavailable. A static rendering is shown instead.';all('.controls,.colors,.reset').forEach(b=>b.hidden=true);return}
let w,h,pixels,depth;
function render(){
 const [yaw,pitch,open,zoom]=view;
 const ratio=Math.min(devicePixelRatio||1,1.8,1750/canvas.clientWidth),W=Math.round(canvas.clientWidth*ratio),H=Math.round(canvas.clientHeight*ratio);
 if(W!==w||H!==h){w=canvas.width=W;h=canvas.height=H;pixels=ctx.createImageData(w,h);depth=new Float32Array(w*h)}
 let dst=pixels.data;dst.fill(0);depth.fill(-1000);
 let t=-2.47*open,cc=Math.cos(t),ss=Math.sin(t),sy=Math.sin(yaw),cy=Math.cos(yaw),sx=Math.sin(pitch),cx=Math.cos(pitch);
 let scale=Math.min(w/330,h/236)*(1+.09*zoom);
 let ax=.710,ay=-.693,az=-.124;
 for(let k=0;k<parts.length;k++){
 // Omit the coiled shoulder cord in the rear study to expose the document pocket.
 if(k===12&&cy<-.74)continue;
 const {p,n,verts:v}=parts[k],base=paint[col][k===12?3:k]||(k===13?[45,82,123]:[224,229,234]),cap=k>=8&&k<=10,metal=k===2||k===9;
 for(let i=0;i<p.length;i+=3){
 for(let s=0;s<2;s++){
 let x=s?n[i]:p[i]*1000,y=s?n[i+1]:p[i+1]*1000,z=s?n[i+2]:p[i+2]*1000;
 if(cap&&open){
 if(!s){x-=58.5;y-=61.15;z+=1.19}
 let a=(ax*x+ay*y+az*z)*(1-cc),X=x*cc+(ay*z-az*y)*ss+ax*a,Y=y*cc+(az*x-ax*z)*ss+ay*a,Z=z*cc+(ax*y-ay*x)*ss+az*a;
 x=X+(s?0:58.5);y=Y+(s?0:61.15);z=Z-(s?0:1.19)}
 if(!s){
  const rear=Math.max(0,-cy)**3;
  if(k===13||k===14)y+=39*rear;
  x-=5+5*zoom;y-=10*zoom+18*rear
 }
 let A=x*cy+z*sy,B=z*cy-x*sy,C=y*cx-B*sx,D=y*sx+B*cx,j=i*2+3*s;
 v[j]=s?A:w*.5+A*scale;v[j+1]=s?C:h*.53-C*scale;v[j+2]=D
 }}
 for(let i=0;i<v.length;i+=18){
 let x=v[i],y=v[i+1],u=v[i+6]-x,b=v[i+7]-y,c=v[i+12]-x,d=v[i+13]-y,det=u*d-c*b;
 if(Math.abs(det)<.00001)continue;
 let minx=Math.max(0,Math.ceil(x+Math.min(0,u,c))),maxx=Math.min(w-1,Math.floor(x+Math.max(0,u,c))),miny=Math.max(0,Math.ceil(y+Math.min(0,b,d))),maxy=Math.min(h-1,Math.floor(y+Math.max(0,b,d)));
 let nt=v[i+5]+v[i+11]+v[i+17]<0?-1:1;
 for(let py=miny;py<=maxy;py++){
 let a=((minx-x)*d-c*(py-y))/det, f=(u*(py-y)-(minx-x)*b)/det;
 for(let px=minx;px<=maxx;px++,a+=d/det,f-=b/det){
 let g=1-a-f;if(a<-.0001||f<-.0001||g<-.0001)continue;
 let l=py*w+px,z=v[i+2]*g+v[i+8]*a+v[i+14]*f;
 if(z<depth[l])continue;depth[l]=z;
 let nx=nt*(v[i+3]*g+v[i+9]*a+v[i+15]*f),ny=nt*(v[i+4]*g+v[i+10]*a+v[i+16]*f),nz=nt*(v[i+5]*g+v[i+11]*a+v[i+17]*f);
 let light=.72+.29*(nx*.33+ny*.72+nz*.62)+.075*(1-py/h)+.024*px/w;
 let gloss=Math.max(0,nx*.22+ny*.38+nz*.89),grain=(((px*3571+py*7727+px*py*31)&255)/255-.5);
 let glow=(metal?60:14)*gloss**12+(metal?24:7)*(1-nz)**3+grain*(metal?12:6);
 if(metal)glow+=20*Math.cos((px/w+py/h*.3)*12);
 let p4=l*4;dst[p4]=base[0]*light+glow;dst[p4+1]=base[1]*light+glow;dst[p4+2]=base[2]*light+glow;dst[p4+3]=255;
 }}}
 }
 ctx.putImageData(pixels,0,0)
}
function queue(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;render()})}
function set(v){cancelAnimationFrame(anim);target=v;const start=performance.now(),old=view.slice();let dist=v[0]-old[0];old[0]+=Math.round(dist/(Math.PI*2))*Math.PI*2;
hint.textContent=v[2]?'Pull the tab to the left along the seam to open the bag.':v[0]===Math.PI?'Rear pocket · Passport partially withdrawn':'Drag to rotate';
lift.textContent=v[2]?'Close flap':'Lift flap';lift.setAttribute('aria-pressed',!!v[2]);
function tick(now){let t=reduce.matches?1:Math.min(1,Math.max(0,(now-start)/720)),k=t*t*(3-2*t);view=v.map((a,i)=>old[i]+(a-old[i])*k);render();if(t<1)anim=requestAnimationFrame(tick)}anim=requestAnimationFrame(tick)}
lift.onclick=()=>set(target[2]?[.47,.24,0,0]:[.09,.85,1,1]);
$('#reset').onclick=()=>set([.47,.24,0,0]);$('#front').onclick=()=>set([0,0,0,0]);$('#topview').onclick=()=>set([0,Math.PI/2,0,0]);$('#back').onclick=()=>set([Math.PI,.02,0,0]);
all('.colors button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===0);b.onclick=()=>{col=i;all('.colors button').forEach((e,j)=>{e.classList.toggle('active',j===i);e.setAttribute('aria-pressed',j===i)});$('#colorName').textContent=b.title;queue()}});
function rotate(dx,dy){cancelAnimationFrame(anim);hint.textContent='Drag to rotate';view=[view[0]+dx,Math.max(-1.57,Math.min(1.57,view[1]+dy)),target[2],target[3]];queue()}
canvas.onpointerdown=e=>{pointer=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(!pointer)return;rotate((e.clientX-pointer[0])*.013,(e.clientY-pointer[1])*.012);pointer=[e.clientX,e.clientY]};
canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=()=>pointer=null;
canvas.onkeydown=e=>{let a={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,-.16],ArrowDown:[0,.16]}[e.key];if(a){e.preventDefault();rotate(...a)}};
new ResizeObserver(queue).observe(canvas);render()
})();
