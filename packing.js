(()=>{
const root=45*Math.tan(33.02*Math.PI/180),slope=Math.tan(Math.PI/12);
const depthAt=x=>Math.min(45*x/root,45-(x-root)*35/(220-root));
const bottom=x=>126.7-slope*x;
const topAt=(x,z)=>Math.max(0,x-168)+z/3;
function capacity(m){
 let total=0;
 for(let i=0;i<2200;i++){
  const x=(i+.5)/10,d=depthAt(x);
  // Height is linear through the thickness, so evaluate at its midpoint.
  total+=.1*Math.max(0,d-2*m)*Math.max(0,bottom(x)-topAt(x,d/2)-2*m);
 }
 return total/1e6
}
// x, y, z are measured from the wide end, the top and the back panel.
const phone=['Phone',12,8,2,148,72,11,'#abc6ef','#153f85'];
const lip=['Mini lipstick',83,18,14,14,55,14,'#e9a3a2','#8e3237'];
const sun=['Sunscreen packet',101,16,14,45,60,4,'#ffd58a','#83490e'];
const kits=[
 [phone,['AirPods Pro 2 charging case',25,17,13.25,45.2,60.6,21.7,'#a2d6cc','#156253'],lip,sun],
 [phone,['Foundation compact',27,18,14,50,50,14,'#d6b6a2','#663f26'],lip,sun],
 [phone,['Hand sanitizer spray',23,16,14,85,55,10,'#a2d6cc','#156253'],['Pack of gum',28,74,14,62,23,16,'#c5b9e9','#564384'],['Short charging cable',112,15,14,23,57,7,'#c2c9d4','#404e63']]
];
const desc=['The phone sits horizontally against the back panel. The earbud case occupies the deepest part of the bag, with the lipstick and sunscreen packet beside it.','The compact sits in front of the phone. The lipstick and sunscreen packet fit side by side where the bag starts to taper.','A flat bottle of hand sanitizer sits in front of the phone. The gum fits along the lower edge, with the charging cable toward the narrow end.'];
const front='M0 0H168L220 52V67.75L0 126.7Z';
const top='M0 45L'+root+' 0L220 35V45Z';
const label=(x,y,i,ink)=>'<circle cx="'+x+'" cy="'+y+'" r="5.5" fill="'+ink+'"/><text x="'+x+'" y="'+(y+2.1)+'" fill="white" font-size="6.6" font-weight="700" text-anchor="middle">'+(i+1)+'</text>';
function outline(path){return '<path fill="white" stroke="#6d747d" stroke-width=".65" d="'+path+'"/>'}
const tabs=all('#kits button');
function draw(n){
 tabs.forEach((b,i)=>{b.classList.toggle('active',i===n);b.setAttribute('aria-pressed',i===n)});
 let f=outline(front),t=outline(top),list='';
 kits[n].forEach(([name,x,y,z,w,h,d,c,ink],i)=>{

  const rect=(u,v,width,height,r)=>'<rect x="'+u+'" y="'+v+'" width="'+width+'" height="'+height+'" rx="'+r+'" stroke-width=".65" fill="'+c+'" stroke="'+ink+'"/>';
  f+=rect(x,y,w,h,[8,n===0?10:4,2,1][i]);
  if(i===0)f+='<rect x="15" y="34" width="2" height="19" rx="1" fill="'+ink+'"/>';
  if(n===0&&i===1)f+='<path d="M56 17V77.6" fill="none" stroke="'+ink+'" stroke-width=".5"/>';
  if(i===2&&n!==2)f+='<path d="M83 51h14" stroke="'+ink+'" stroke-width=".6"/>';
  if(n===1&&i===1)f+='<circle cx="52" cy="43" r="21" fill="none" stroke="'+ink+'" stroke-width=".6"/>';
  f+=label(i?x+w/2:153,i?y+h/2:44,i,ink);
  t+=rect(x,45-z-d,w,d,1.25);
  list+='<li><span style="--ink:'+ink+'">'+(i+1)+'</span><b>'+name+'</b><small>'+[w,h,d].sort((a,b)=>b-a).join(' × ')+'</small></li>';
 });
 $('#facePack').innerHTML=f;
 $('#depthPack').innerHTML=t;
 $('#tip').textContent=desc[n];
 $('#itemlist').innerHTML=list;
 $('#kitTitle').textContent=tabs[n].textContent;

}
$('#liters').textContent=capacity(2).toFixed(2);
tabs.forEach((b,i)=>b.onclick=()=>draw(i));draw(0);
})();
