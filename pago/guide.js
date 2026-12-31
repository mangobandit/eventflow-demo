'use strict';
const $ = id => document.getElementById(id);
const areas = [
  ['house','The main house','Four bedrooms',[55,40],[360,430],
   'Keep all four bedrooms and bring the kitchen, dining table and lounge closer together. The porch stays as a shady second sitting room. The floor plan tests a small en suite. Verify the walls and drains first.',
   [['living','Living room'],['kitchen','Kitchen'],['porch','Porch'],['suite','Bedroom'],['bath','Bathroom'],['house-plan.png','Floor plan']]],
  ['braai','Braai terrace','Table for eight',[60,53],[-106,520],
   'Put the charcoal braai and prep counter at the edge of the courtyard. Pull a canvas shade over the long table, leaving an open path from the porch to the pool. Check fire restrictions and flue clearances before installation.',
   [['court','Courtyard'],['braai','Braai'],['court-plan.png','Terrace plan']]],
  ['pool','Pool & sundeck','Existing pool',[56,65],[-106,634],
   'Keep the curved pool entry and wrap the paving around to a bench in the shade. Put the sunbeds along the wall so the route to the outdoor dining table stays clear. Check the existing WC and shower positions on site.',
   [['pool','Poolside'],['lawn','From the lawn'],['court-plan.png','Pool plan']]],
  ['lawn','The open lawn','Garden side',[31,60],[-106,750],
   'Leave the front garden open for the dog, long lunches and a clear view back towards the house. Keep the vehicle route on the far edge and use the olive trees for shade.',
   [['lawn','From the lawn'],['pool','Pool edge']]],
  ['office','Garden office','Prefab  ·  6 × 4 m',[71,14],[360,155],
   'A hedge separates this timber prefab from Cara’s container. Park on the shared gravel court and walk the last few metres to the office. Three 160 × 80 cm desks fit along one wall, with room for a Studio Display at each seat.',
   [['prefab','Garden view'],['office','Three desks'],['office-plan.svg','Floor plan']]],
  ['workshop','Matt’s workshop','Two bays  ·  8 × 7 m',[36,14],[-106,136],
   'Give the 4×4 and the Seven separate doors onto the gravel court. A continuous rear bench keeps tools within reach of both bays. Check actual vehicle lengths, door heights and working clearances before fixing the footprint.',
   [['garage','Inside'],['arrival','Loading court'],['workshop-plan.svg','Floor plan']]],
  ['container','Cara’s storage','20 ft  ·  6.06 × 2.44 m',[53,14],[360,54],
   'Set the container beside the workshop with both doors facing the loading court. Keep frequently used décor by the doors, deeper shelving on one side and a clear trolley route. Specify ventilation and moisture control for fabrics.',
   [['store','Inside'],['arrival','Loading side'],['workshop-plan.svg','Floor plan']]],
  ['loading','Loading court','Proposed  ·  12.5 × 6 m',[40,22],[-106,227],
   'Add a shared loading area in front of the workshop and the container. A new drive from the side gate could bring the tractor or a van here without passing the pool. Check the turning circle, ground conditions and crane reach before ordering.',
   [['arrival','Loading court'],['workshop-plan.svg','Doors & access'],['site-tractor.svg','Access plan']]],
  ['store','Rear store','About 40 m²',[76,32],[360,321],
   'Moving the office into its own prefab keeps the existing outbuilding available for bulky décor, bikes and seasonal items. The new container beside the workshop would handle frequent collections, keeping traffic away from the pool.',
   [['outbuilding','Rear building'],['garden','Garden approach']]],
  ['orchard','Orchard & beds','Behind the house',[47,5],[-106,39],
   'Keep the fruit trees together behind the house, with raised beds on the far boundary. Leave space for a wheelbarrow and a short path back to the kitchen. Confirm the sunniest spot before moving any beds.',
   [['garden','Kitchen garden'],['outbuilding','Beside the store']]],
  ['gate','The side gate','Second access  ·  Unpaved today',[18,39],[-106,335],
   'The side gate currently opens onto unpaved ground. A new gravel drive could take the tractor, cars and deliveries to the shared court. If this becomes the main entrance, park here and walk to the house. Keep the original drive for guests.',
   [['gate','Gate view'],['site-tractor.svg','New drive'],['site.svg','No drive'],['arrival','Destination']]],
  ['entry','The main entrance','Lane side  ·  Existing drive',[87,90],[360,813],
   'Keep the original entrance off the lane for the house. Its paved drive reaches the courtyard beside the pool. Using the second gate for deliveries would avoid running workshop traffic past the braai and the sunbeds.',
   [['drive','Main drive'],['lawn','Garden side'],['gate','Second gate']]]
].map(([slug,title,tag,photo,plan,copy,views],i)=>({slug,title,tag,photo,plan,copy,views,number:String(i+1).padStart(2,'0')}));
const shortNames = ['Main house','Braai terrace','Pool & deck','Lawn','Garden office','Workshop','Cara’s storage','Loading court','Rear store','Orchard & beds','Side gate','Main entrance'];
const notes = {
 'office-plan.svg':'The plan assumes 5.70 × 3.70 m inside after lining and insulation. Ask the supplier to confirm the clear dimensions, entrance swing and 4.8 m desk run, plus external shading, cooling, power and wired data.',
 'office':'Three 27-inch Studio Displays sit on a 4.8 m worktop facing a solid wall. Adjustable exterior slats and blinds help control reflections from the glazing behind the chairs.',
 'house-plan.png':'A possible arrangement on an assumed 9.6 × 14.6 m grid. Retain four bedrooms, test an en suite beside the existing bathroom and connect the kitchen to the dining room. All openings and room sizes need measuring.',
 'court-plan.png':'A 2.8 × 1 m table seats eight under retractable shade. Leave a clear route between the porch and pool. The poolside facilities and pathway are shown in assumed positions.',
 'workshop-plan.svg':'Test two bays within an 8 × 7 m workshop. The sketch leaves a 2 m gap to the 20 ft container, with all doors opening towards the shared court. Confirm door swings, bench depth and access with the actual vehicles.',
 'site.svg':'The side gate opens onto grass today. The proposed buildings and loading court stay visible for comparison. The existing main drive remains the paved approach to the house.',
 'site-tractor.svg':'The dashed line tests a new 15 m gravel drive, 3.5 m wide, up to the shared court. Both the route and the 27 × 89 m plot outline are assumptions. Check the gate opening, ditch crossing, drainage, buried services and turning space on site.'
};
const mobile = matchMedia('(max-width:760px)');
const mainViews = [['aerial.webp?v=2','Proposed drive'],['grass','No side drive'],['site-tractor.svg','Proposed access plan'],['site.svg','Plan without new drive']];
const url = file => file.includes('.') ? file : file+'.webp';
let current=10, slide=0, route=true, plan=false, pins=true, viewingMap=false, zoom=1, initial=true;
const viewer=$('viewer'),pan=$('pan'),large=$('large');
const visibleViews = ()=>viewingMap ? mainViews : areas[current].views;
function onOff(el,value){el.setAttribute('aria-pressed',String(value))}
function saveView(){
 const hash=areas[current].slug+(slide?'~'+(slide+1):'')+(plan?'~plan':'')+(route?'':'~grass');
 try{history.replaceState(null,'','#'+hash)}catch{}
}
function scrollToPart(id){
 $(id).scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
areas.forEach((s,i)=>{
 const pin=document.createElement('button'),link=document.createElement('button');
 pin.className='marker';
 pin.setAttribute('aria-label',s.number+' · '+s.title);
 pin.dataset.name=shortNames[i];
 const num=document.createElement('span');
 num.textContent=s.number;pin.append(num);num.className='num';
 link.append(num.cloneNode(true),shortNames[i]);
 pin.onclick=link.onclick=()=>select(i,0,true);
 $('pins').append(pin);
 $('index').append(link);
});
function drawPlot(){
 const file=mainViews[(plan?2:0)+(route?0:1)][0];
 $('map').src=url(file);
 $('canvas').classList.toggle('drawing',plan);
 onOff($('grass'),!route);onOff($('paved'),route);
 $('map').classList.toggle('diagram',plan);
 $('map').alt=plan?'Sketch of an elongated plot with the existing main entrance at the foot and side gate at left.':'Aerial concept of the garden and both gates, '+(route?'with a proposed drive to the workshop.':'with grass inside the side gate.');
 onOff($('aerial'),!plan);onOff($('plan'),plan);onOff($('markers'),pins);
 $('pins').hidden=!pins;
 $('mapHint').textContent=plan?(route?'Dashed line = proposed drive · Approximate layout':'Side gate opens onto grass · Approximate layout'):(pins?'Tap a number to explore · 2,400 m² concept':'Concept render · Plot shape and positions assumed');
 areas.forEach((s,i)=>{
   const p=$('pins').children[i];
   p.style.left=(plan?(s.plan[0]+175)/620*100:s.photo[0])+'%';
   p.style.top=(plan?(s.plan[1]+20)/930*100:s.photo[1])+'%';
 });
}
function changeSlide(n){
 const zone=areas[current], count=zone.views.length;
 slide=(n+count)%count;
 const [file,name]=zone.views[slide];
 $('photo').alt=zone.title+' · '+name;
 $('photo').src=url(file);
 $('photoButton').classList.toggle('plan',file.includes('.'));
 $('photoButton').setAttribute('aria-label','Enlarge '+name.toLowerCase());
 $('counter').textContent=(slide+1)+' / '+count;
 $('description').textContent=notes[file]||zone.copy;
 if(current===10 && file.includes('.svg')){route=file==='site-tractor.svg';drawPlot()}
 [...$('views').children].forEach((el,i)=>onOff(el,i===slide));
 if(!initial)saveView();
}
function select(i,n=0,scroll=false){
 const zone=areas[i];current=i;
 $('title').textContent=zone.title;
 $('eyebrow').textContent=zone.number+'  /  '+zone.tag;
 document.title=zone.title+' · Pago del Humo';
 areas.forEach((s,k)=>{
   onOff($('index').children[k],k===i);
   onOff($('pins').children[k],k===i);
 });
 $('views').replaceChildren(...zone.views.map((v,k)=>{
   const b=document.createElement('button');b.textContent=v[1];b.onclick=()=>changeSlide(k);return b;
 }));
 changeSlide(n);
 if(scroll && (mobile.matches || $('selected').getBoundingClientRect().top<0))scrollToPart('selected');
}
function restore(){
 const parts=location.hash.slice(1).split('~');
 const idx=areas.findIndex(s=>s.slug===parts[0]);
 plan=parts.includes('plan');route=!parts.includes('grass');drawPlot();
 const n=Number(parts[1]);
 select(idx===-1?10:idx,(idx>=0 && Number.isInteger(n) && n>0 && n<=areas[idx].views.length) ? n-1:0);
 if(idx!==-1 && mobile.matches && !plan)requestAnimationFrame(()=>$('selected').scrollIntoView({behavior:'instant'}));
}
window.addEventListener('hashchange',restore);
restore();initial=false;
function setRoute(next){
 route=next;drawPlot();
 if(current===10 && (slide===1||slide===2))changeSlide(route?1:2);
 saveView();
}
$('grass').onclick=()=>setRoute(false);
$('paved').onclick=()=>setRoute(true);
$('markers').onclick=()=>{pins=!pins;drawPlot()};
$('aerial').onclick=()=>{plan=false;drawPlot();saveView()};
$('plan').onclick=()=>{plan=true;drawPlot();saveView()};
$('backMap').onclick=()=>scrollToPart('plot');
$('prev').onclick=()=>changeSlide(slide-1);$('next').onclick=()=>changeSlide(slide+1);
let timer;
$('share').onclick=async()=>{
 saveView();
 try{
   await navigator.clipboard.writeText(location.href);
   $('message').textContent='Link copied to this view';
   clearTimeout(timer);timer=setTimeout(()=>$('message').textContent='',2400);
 }catch{window.prompt('Copy the link to this view',location.href)}
};
function fit(value=1){
 const w=pan.clientWidth,h=pan.clientHeight;
 const cx=(pan.scrollLeft+w/2)/pan.scrollWidth,cy=(pan.scrollTop+h/2)/pan.scrollHeight;
 zoom=Math.max(1,Math.min(4,value));$('minus').disabled=zoom<=1;$('plus').disabled=zoom>=4;
 pan.classList.toggle('zoomed',zoom>1);
 if(!large.naturalWidth)return;
 const scale=Math.min(w/large.naturalWidth,h/large.naturalHeight)*zoom;
 large.style.width=Math.floor(large.naturalWidth*scale)+'px';
 large.style.height=Math.floor(large.naturalHeight*scale)+'px';
 pan.scrollLeft=pan.scrollWidth*cx-w/2;pan.scrollTop=pan.scrollHeight*cy-h/2;
}
function showLarge(){
 const list=visibleViews(),i=viewingMap?((plan?2:0)+(route?0:1)):slide;
 const [file,name]=list[i];
 $('viewTitle').textContent=viewingMap?'Pago del Humo':areas[current].title;
 $('caption').textContent=name+'  ·  '+(i+1)+' / '+list.length;
 large.alt=$('viewTitle').textContent+' · '+name;
 large.onload=()=>fit(1);
 large.src=url(file);
 if(large.complete)fit(1);
}
function openViewer(map){
 viewingMap=map;viewer.showModal();showLarge();
}
function step(n){
 if(viewingMap){const idx=((plan?2:0)+(route?0:1)+n+4)%4;plan=idx>=2;setRoute(idx%2===0)}else{changeSlide(slide+n)}
 showLarge();
}
$('photoButton').onclick=()=>openViewer(false);
$('mapFull').onclick=()=>openViewer(true);
$('exit').onclick=()=>viewer.close();
$('plus').onclick=()=>fit(zoom*1.6);$('minus').onclick=()=>fit(zoom/1.6);
$('prevLarge').onclick=()=>step(-1);$('nextLarge').onclick=()=>step(1);
large.ondblclick=()=>fit(zoom===1?2:1);
window.addEventListener('resize',()=>{if(viewer.open)fit(zoom)});
viewer.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight')step(1);
 if(e.key==='ArrowLeft')step(-1);
 if(e.key==='+'||e.key==='=')fit(zoom*1.6);
 if(e.key==='-')fit(zoom/1.6);
});
let drag;
pan.onpointerdown=e=>{
 if(zoom===1 || e.pointerType!=='mouse')return;
 drag=[e.clientX,e.clientY,pan.scrollLeft,pan.scrollTop];pan.setPointerCapture(e.pointerId);
};
pan.onpointermove=e=>{if(drag){pan.scrollLeft=drag[2]+drag[0]-e.clientX;pan.scrollTop=drag[3]+drag[1]-e.clientY}};
pan.onpointerup=pan.onpointercancel=()=>{drag=undefined};
function swipe(el,move){
 let start;
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{
   if(!start||e.touches.length||(viewer.open&&zoom>1))return;
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
   if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5)move(dx>0?-1:1);
   start=null;
 },{passive:true});
}
swipe(pan,step);swipe($('photoButton'),n=>changeSlide(slide+n));
