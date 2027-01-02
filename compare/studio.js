'use strict';
const by=id=>document.getElementById(id),canvas=document.querySelector('canvas'),deg=Math.PI/180;

const home=document.body.dataset.home, info=config[home], places=info.places, params=new URLSearchParams(location.search);
const embedded=window.self!==window.top&&params.get('compact')==='1';
if(embedded)document.documentElement.classList.add('embedded');
const shots=info.gallery||info.shots.map(([key,title,description])=>({photo:'/'+home+'/'+key+(key.includes('.')?'':'.webp'),title,description}));
let upper=false,ready=false;
let place=0,proposed=true,roof=true,plan=false,doc=false,long=true,season=1,tile=0,shot=0,tab='model';
const materials=['#ba704c','#c9a981','#545859'];
function state(id,i){[...by(id).children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))}
function group(id,fn){[...by(id).children].forEach((b,i)=>b.onclick=()=>fn(i))}
function geom(){
 if(home==='pago')return pago(proposed,roof,long,materials[tile],proposed&&doc);
 if(home==='pinar')return pinar(proposed,upper?'upper':roof,long,materials[tile],doc);
 let y=doc?24.7:17.7;garden(proposed,y);buildings(proposed,roof,y,materials[tile]);north(proposed,roof,long)}
let measuring=false,points=[];
const viewer=modelViewer(canvas,geom,(cam,world)=>{
 let angle=Math.atan2(Math.sin(cam.az+info.north*deg),Math.cos(cam.az+info.north*deg)*Math.sin(cam.el))/deg;by('north').style.transform='rotate('+angle+'deg)';
 let m=[.2,.5,1,2,5,10,20,50].filter(s=>cam.scale*s<Math.min(110,canvas.clientWidth*.19)).pop()||.2;
 by('scale').textContent=m+' m';by('scale').style.width=m*cam.scale+'px';
 if(plan&&cam.el<1.57){if(measuring)measure(false);plan=false;syncLinks();state('mode',1);by('measure').hidden=true}if(measuring)drawLine()
});
function measure(enable){
 measuring=enable;points=[];by('measure').setAttribute('aria-pressed',String(enable));by('measure').textContent=enable?'Done':'Measure';
 canvas.style.pointerEvents=enable?'none':'';by('ruled').style.cursor=enable?'crosshair':'';
 by('ruled').toggleAttribute('hidden',!enable);by('tip').hidden=false;by('tip').textContent=enable?'Select a starting point':'Drag to rotate · Pinch or scroll to zoom';
 if(enable){viewer.cam.pan=false;by('pan').setAttribute('aria-pressed','false');drawLine()}
}
function drawLine(){
 let pts=points.map(p=>viewer.world(p));
 for(let k=0;k<2;k++){
  let pt=pts[k],circle=by('p'+(k+1));circle.style.display=pt?'':'none';
  if(pt){circle.setAttribute('cx',pt[0]);circle.setAttribute('cy',pt[1])}
  for(let id of ['cord','wire']){let line=by(id);line.style.display=pts.length===2?'':'none';if(pt){line.setAttribute('x'+(k+1),pt[0]);line.setAttribute('y'+(k+1),pt[1])}}
 }
}
by('measure').onclick=()=>measure(!measuring);
by('ruled').onpointerdown=e=>{
 const c=viewer.cam,r=canvas.getBoundingClientRect(),dx=(e.clientX-r.left-r.width/2)/c.scale,dy=(e.clientY-r.top-r.height/2)/c.scale;
 if(points.length===2)points=[];
 points.push([c.x+dx*Math.cos(c.az)+dy*Math.sin(c.az),c.y+dx*Math.sin(c.az)-dy*Math.cos(c.az),0]);
 by('tip').textContent=points.length===2?'≈ '+Math.hypot(...sub(...points)).toFixed(1)+' m · Model only':'Select the end point';drawLine()
};
function reset(){
 if(measuring)measure(false);
 by('tip').textContent='Drag to rotate · Pinch or scroll to zoom';
 let [,,x,y,z,az,el,w,h]=places[place],W=canvas.clientWidth,H=canvas.clientHeight;
 let vert=W/H<1.12;

 if(place===1){
  const [ww,dd]=info.size;
  if(plan){az=0;el=90}
  else if(home==='pinar'){az=vert?-78:-14;el=vert?48:38}
  else {az=vert?5:74;el=vert?52:39}
  const a=az*deg;w=Math.abs(ww*Math.cos(a))+Math.abs(dd*Math.sin(a))+3;
  h=(Math.abs(dd*Math.cos(a))+Math.abs(ww*Math.sin(a)))*Math.sin(el*deg)+6;
 }else if(plan){
  az=0;el=90;[w,h]=info.plan[place];if(home==='campano'&&place===3){x=6.7;y=96}
 }else if(place===4&&W/H>1.3&&home==='campano'){az=110;w=43;h=24}
 if(upper){x=115.4;y=26.65;z=3.8;w=plan?12:16;h=plan?11:14}
 if(embedded&&place===1&&!plan){az=home==='pinar'?-10:80;el=42;w=151;h=44}
 if(embedded&&place===2&&plan){w=22;h=16.5}
 viewer.camera({x,y,z,az:az*deg,el:el*deg,scale:Math.min(W*.97/w,H*(plan?.78:.86)/h),pan:false});
 by('pan').setAttribute('aria-pressed','false');canvas.style.cursor='grab'
}
function syncLinks(){
 if(embedded)return;
 const q=new URLSearchParams();
 if(place)q.set('view',place);
 if(plan||!roof)q.set('mode',plan?'plan':'cut');
 const suffix=(q.size?'?'+q:'')+(tab==='model'?'':'#'+tab);
 if(ready)history.replaceState(null,'',location.pathname+suffix);
 for(let a of document.querySelectorAll('.guidebar a')){
   if(['/pago/studio/','/pinar/studio/','/campano/'].includes(a.pathname))a.href=a.pathname+suffix;
 }
}
function update(){
 syncLinks();
 if(measuring)measure(false);by('measure').hidden=!plan;
 state('views',place);state('design',+proposed);state('pool',+doc);state('size',+long);state('materials',tile);state('mode',plan?2:roof?0:1);
 by('label').textContent=places[place][0];

 by('desc').textContent=proposed?places[place][9]:info.existing[place];
 by('evidence').hidden=home==='campano'?![0,1,2,6].includes(place):!proposed||!(home==='pinar'?[1,4]:[0,1,2]).includes(place);
 by('office').hidden=!proposed||![1,3,5].includes(place);
 if(home==='campano')by('gap').textContent='~'+(doc?'2.8':'9.8')+' m gap';
 if(home==='pinar'){
  by('level').hidden=roof||place!==2;
  state('levels',+upper);
 }
 by('area').textContent=info.office[+long];
 by('foot').textContent=info.office[2+(+long)];
 by('roofcolor').hidden=!roof||![0,1,2,6].includes(place);
 by('flag').textContent=upper?'Upper floor · concept':plan?'Concept plan':!roof&&[0,1,2,3,5,6].includes(place)?'Illustrative cutaway':!proposed?'Existing · approximate':'';
 viewer.rebuild()
}
function go(i){if(i!==2)upper=false;document.querySelector('aside').scrollTop=0;place=i;update();reset();let b=by('views').children[i];if(b)by('views').scrollLeft=b.offsetLeft-by('views').offsetLeft-16}
function sun(){
 let t=+by('time').value,d=[23.44,0,-23.44][season]*deg,p=36.4*deg,h=(t-12)*15*deg;
 let E=-Math.cos(d)*Math.sin(h),N=Math.cos(p)*Math.sin(d)-Math.sin(p)*Math.cos(d)*Math.cos(h),Z=Math.sin(p)*Math.sin(d)+Math.cos(p)*Math.cos(d)*Math.cos(h);
 viewer.sun(Math.atan2(E,-N)-info.north*deg,Math.asin(Z));
 by('hour').textContent=String(Math.floor(t)).padStart(2,'0')+':'+String((t%1)*60).padStart(2,'0')+' solar';state('season',season)
}
function thumb(parent,photo,title,action){
 const b=document.createElement('button'),img=new Image();if(parent==='photobar')img.loading='lazy';img.src=photo;img.alt='';b.append(img,document.createTextNode(title));b.onclick=action;by(parent).append(b)
}
if(!embedded)places.forEach(([name,i],k)=>thumb('views',shots[i].photo,name,()=>go(k)));
group('mode',i=>{plan=i===2;roof=i===0;if(roof)upper=false;update();reset()});
if(home==='pinar')group('levels',i=>{upper=!!i;update();reset()});
group('pool',i=>{doc=!!i;if(home==='pago'){roof=false;plan=true;go(2)}else update()});group('size',i=>{long=!!i;update()});
group('design',i=>{proposed=!!i;update()});group('materials',i=>{tile=i;update()});
group('season',i=>{season=i;sun()});by('time').oninput=sun;
by('reset').onclick=reset;by('minus').onclick=()=>viewer.zoom(.8);by('plus').onclick=()=>viewer.zoom(1.25);
by('pan').onclick=()=>{if(measuring)measure(false);viewer.cam.pan=!viewer.cam.pan;by('pan').setAttribute('aria-pressed',String(viewer.cam.pan));by('tip').hidden=false;canvas.style.cursor=viewer.cam.pan?'move':'grab';by('tip').textContent=viewer.cam.pan?'Drag to move the model':'Drag to rotate · Pinch or scroll to zoom'};
canvas.addEventListener('pointerdown',()=>by('tip').hidden=true);
let lastSize='';new ResizeObserver(()=>{let sz=canvas.clientWidth+'x'+canvas.clientHeight;if(tab==='model'&&canvas.clientWidth&&sz!==lastSize){lastSize=sz;reset()}}).observe(canvas);
function gallery(i,before=false){
 let sh=shots[i];shot=i;before=!!(before&&sh.before);state('photobar',i);by('photo').src=before?sh.before:sh.photo;by('photo').alt=sh.title;by('name').textContent=sh.title;by('comp').hidden=!sh.before;state('comp',before?0:1);
 by('source').textContent=before?'LISTING PHOTO '+sh.idx+' / THINKSPAIN':'CONCEPT RENDER · FIXED VIEW';by('caption').textContent=sh.description;
}
if(!embedded)shots.forEach((s,i)=>thumb('photobar',s.photo,info.thumbs?info.thumbs[i]:s.title,()=>gallery(i)));
group('comp',i=>gallery(shot,i===0));
let costs={};try{costs=JSON.parse(localStorage.getItem('mc-studio-'+home+'-v1')||'{}')||{}}catch{}
function money(){
 let groups=[['Home & garden',['House alterations','Pool and paving','Pergola and dining','Driveway and parking','Workshop fit-out',home==='pago'?'Loading court and planting':home==='pinar'?'Court and landscaping':'Golf and planting','Fees and contingency']],['Company',['Studio · '+(info.office[+long]),'Décor container','Delivery and services']]];
 const fmt=n=>n.toLocaleString('en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:2});by('money').replaceChildren();
 function totals(){
  let each=groups.map(([group,items])=>items.reduce((sum,key)=>sum+(+costs[key]||0),0)),keys=groups.flatMap(g=>g[1]),missing=keys.filter(k=>costs[k]==null||costs[k]==='').length;
  by('summary').replaceChildren(...['Home '+fmt(each[0]),'Company '+fmt(each[1]),'Entered '+fmt(each[0]+each[1]),missing+' unpriced'].map(s=>{let b=document.createElement('span');b.textContent=s;return b}))
 }
 for(let [group,items] of groups){
  let h=document.createElement('h2');h.textContent=group;by('money').append(h);
  for(let key of items){let lab=document.createElement('label'),input=document.createElement('input');input.type='number';input.inputMode='decimal';input.min='0';input.step='.01';input.placeholder='Unpriced';input.value=costs[key]??'';
   input.oninput=()=>{if(input.valueAsNumber<0)input.value='';costs[key]=input.value;totals();try{localStorage.setItem('mc-studio-'+home+'-v1',JSON.stringify(costs))}catch{by('saveNote').textContent='Storage is unavailable. Entries are temporary.'}};
   lab.append(document.createTextNode(key+' (€)'),input);by('money').append(lab)}
 }totals()
}
function show(next){
 tab=next;syncLinks();document.querySelectorAll('nav button').forEach(b=>{let on=b.dataset.tab===tab;by(b.dataset.tab).hidden=!on;b.setAttribute('aria-pressed',String(on))});
 if(tab==='renders'){gallery(places[place][1]);let b=by('photobar').children[shot];by('photobar').scrollLeft=b.offsetLeft-16}
 if(tab==='model')viewer.draw();if(tab==='cost')money();window.scrollTo(0,0)
}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>show(b.dataset.tab));document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>{show('model');proposed=true;roof=true;plan=false;go(+b.dataset.goto)});
const initPlace=Number(params.get('view'));
if(params.get('mode')==='plan'){roof=false;plan=true}else if(params.get('mode')==='cut'){roof=false}
go(Number.isInteger(initPlace)&&initPlace>=0&&initPlace<places.length?initPlace:0);sun();
if(!embedded&&['cost','brief','renders'].includes(location.hash.slice(1)))show(location.hash.slice(1));
ready=true;syncLinks();
