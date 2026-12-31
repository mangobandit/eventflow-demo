'use strict';
const $ = id => document.getElementById(id);
const areas = [
 ['house','The main house','Four bedrooms · One family bath',[55,40],[360,430],
  'The round table sits between the lounge and kitchen. A broad arch keeps everyone in sight while the glazed porch gives guests a quieter place to sit. Keep all four bedrooms and use the garden studio for work.',
  [['lounge','Lounge'],['dining','Dining'],['oak','Kitchen'],['porch','Porch'],['suite','Main bedroom'],['guest','Guest room'],['bath','Bathroom'],['house-v2.svg','Floor plan']]],
 ['braai','The braai terrace','Charcoal · Table for eight',[35,55],[-106,520],
  'An adjustable charcoal braai stands on open stone paving. The timber pergola shades dinner for eight. A separate serving counter holds the sink and drinks fridge, leaving a clear path between the porch and pool.',
  [['terrace','Terrace'],['coals','Coal control'],['garden-pool','From the pool'],['terrace-v3.svg','Layout']]],
 ['pool','The pool garden','Existing pool · New terrace',[56,65],[-106,634],
  'Keep the pool where it is. Group the loungers along one side so the steps and the route from the house stay clear. Slip-resistant stone ties the pool surround to the dining terrace.',
  [['garden-pool','Poolside'],['terrace','Dining'],['terrace-v3.svg','Layout']]],
 ['lawn','The open lawn','Garden · Lane end',[46,78],[-106,750],
  'Leave the garden between the pool and the hedge open for the dog and long afternoons outside. Keep planting at the edges and separate the lawn from the entrance drive.',
  [['garden-pool','Across the pool'],['drive','Garden edge'],['drive-plan.svg','Plot plan']]],
 ['office','The garden studio','Prefab · 8 × 5 m',[70,15],[360,155],
  'Three 160 × 80 cm desks face a solid wall, each with a 27-inch Apple Studio Display. A separate WC and kitchenette share a plumbing wall. There’s room for coffee at the window without pulling up a desk chair.',
  [['studio','Three desks'],['pavilion','Exterior'],['coffee','Kitchenette'],['wc','WC'],['studio-v2.svg','Floor plan'],['yard','Approach']]],
 ['future','Room for a garage','Later phase · Grass for now',[36,14],[-106,136],
  'Keep the grass to the left of the décor store clear. An 8 × 7 m garage could be tested here later, facing the loading court. The workshop already has its own home, so no new garage is needed for the tools.',
  [['yard','Spare ground'],['drive-plan.svg','Dashed outline']]],
 ['container','Cara’s décor store','20 ft · Dedicated storage',[53,15],[360,54],
  'The whole container is for event décor. Keep plinths and bulky crates on the deeper left racks, with vases and candles opposite. Both doors open onto the loading court, with a removable ramp for a trolley.',
  [['decor','Inside'],['yard','Loading doors'],['decor.svg','Shelf plan']]],
 ['loading','The loading court','Proposed · 12.5 × 6 m',[40,22],[-106,227],
  'A van can pull up on the left while the container doors open on the right. Keep the centre for manoeuvring and the studio entrance beyond the vehicle area. Use a firm, smooth trolley strip across the gravel.',
  [['yard','Court'],['drive-plan.svg','Access plan'],['decor','Trolley ramp']]],
 ['workshop','Matt’s workshop','Existing outbuilding · About 40 m²',[76,32],[360,321],
  'The rear store becomes a dedicated workshop. Put daily tools above a 3.6 m bench, lock the rest in tall cabinets and roll the assembly island aside for bigger jobs. The window desk keeps electronics and the enclosed 3D printer away from the main bench.',
  [['tools','Tool wall'],['workroom','Outside'],['toolroom.svg','Floor plan'],['drive-plan.svg','Garden path']]],
 ['orchard','Orchard & beds','Far garden · Beyond the studio',[46,5],[-106,39],
  'Keep the fruit trees together at the far end of the garden. Place the raised beds where the studio casts the least shade and leave a route for the wheelbarrow.',
  [['garden','Planting idea'],['drive-plan.svg','Garden plan']]],
 ['gate','The side gate','Second access · Unpaved today',[18,39],[-106,335],
  'There is a gate here, but no driveway inside it today. The proposal adds a curved gravel approach for the tractor, a car or a delivery van. It could also serve as the everyday entrance, with a short walk from the court to the house.',
  [['gate','Gate view'],['drive-plan.svg','New drive'],['no-drive.svg','No drive'],['yard','Destination']]],
 ['entry','The main entrance','Lane side · Existing drive',[87,90],[360,813],
  'Keep the original entrance off the lane for the house. The existing driveway runs along the pool side. Sending work vehicles through the second gate would keep deliveries away from guests and the braai.',
  [['drive','Main drive'],['garden-pool','Pool side'],['gate','Second gate']]]
].map(([slug,title,tag,photo,plan,copy,views],i)=>({slug,title,tag,photo,plan,copy,views,number:String(i+1).padStart(2,'0')}));
const shortNames = ['Main house','Braai terrace','Pool garden','Open lawn','Garden studio','Future garage','Cara’s décor','Loading court','Matt’s workshop','Orchard & beds','Side gate','Main entrance'];
const checks = [
 'Measure the existing walls, window positions and drains before widening the kitchen opening. Have the arch checked structurally.',
 'For the Carbone 2.0, keep at least 3 m from timber, foliage and other combustibles. Check local fire restrictions and avoid strong winds.',
 'Retain the pool WC and outdoor shower. Their exact positions still need recording, together with the existing drains and paving levels.',
 'Check the fences and make sure water drains away from the house.',
 'Confirm the prefab’s permitted use, access requirements, finished internal size, water supply and approved wastewater connection before ordering.',
 'Keep this footprint free of buried services until turning space, setbacks and permission have been checked.',
 'Measure the biggest cases and the door opening. Allow for insulation, ventilation, humidity control and secure locks.',
 'Check the turning path of the actual tractor or van. Confirm delivery vehicle size, ground bearing capacity and crane position separately.',
 'Check the roof, damp, clear height, electrical supply and extraction. Keep the outlet away from the studio and house.',
 'Check the winter sun and the irrigation supply.',
 'Check road access, gate width, sight lines, the ditch crossing and drainage. A gate alone does not establish vehicle access rights.',
 'Check the lane boundary and keep a pedestrian route clear beside parked cars.'
];
const notes = {
 'gate':'The second gate opens onto rough ground. Toggle the two aerial views to see what the proposed gravel drive would change.',
 'garden-pool':'The garden view shows the open grill area on the left, a shaded table on the right, and space in between to reach the pool.',
 'terrace':'The serving counter is for prep and drinks. Cook on the freestanding charcoal braai out on the open paving, away from the shade structure.',
 'yard':'The loading area ends at the green container. A separate path passes the timber studio and leads back to the workshop and house.',
 'decor':'A removable ramp bridges the raised threshold. Keep the centre aisle clear so a trolley can reach the back of the container.',
 'drive':'Keep a planted edge beside the house driveway and leave the middle of the lawn open.',
 'dining':'A round table keeps the corners of the room free. The wide arch frames the green tile and timber cabinetry from the sofa.',
 'oak':'An induction hob sits on the back wall, with a sink under the side window and an oak peninsula for prep. Drawers on the dining side hold the plates used on the terrace.',
 'porch':'A sofa and woven shades turn the glazed porch into a second sitting room. Leave the door to the terrace free for carrying food outside.',
 'suite':'Warm timber, deep olive and linen carry the living room palette into the main bedroom. The plan keeps the shared bathroom close by.',
 'guest':'The smaller rooms stay flexible. A compact bed, full-height storage and a reading light keep the floor clear.',
 'bath':'One family bathroom combines a walk-in shower, a wide vanity and concealed laundry. The green glazed tile repeats the kitchen finish.',
 'house-v2.svg':'An assumed 9.6 × 14.6 m footprint tests four bedrooms, a family bathroom with laundry, and a connected kitchen, dining space and lounge. The rear door leads towards the workshop.',
 'coals':'The reference is the freestanding Boretti Carbone 2.0. Raise or lower the charcoal rack to change the distance to the food and use the vents to adjust the heat. The illustration shows the type of grill.',
 'terrace-v3.svg':'On a proposed 16 × 8 m terrace, leave a 1.25 m path from the porch towards the pool. The dashed outline allows 3 m from the grill to combustible materials. Keep that area open to the sky.',
 'pavilion':'Timber screens shade the garden glazing. A separate path connects the studio to the house so nobody needs to walk through the loading area on the way to a desk.',
 'coffee':'A 2.1 m kitchenette fits an undercounter fridge, a small sink and a coffee station. The sink sits next to the WC wall to keep the water and waste runs short.',
 'wc':'The private WC has its own handbasin and an opaque sliding door facing the work area. Specify an extractor to the outside and a high privacy window.',
 'studio-v2.svg':'Allow 7.6 × 4.6 m inside after lining, a 4.8 m desk run, a 1.2 m clear aisle and a 2.1 m square WC. Provide external sun control, cooling, wired data and power at each desk.',
 'workroom':'Keep the existing outbuilding close to the house. Wide side doors open towards the path, while a window lights the smaller bench for precision work.',
 'toolroom.svg':'An assumed 8 × 5 m shell fits a 2 × 1 m rolling bench with about 1.2 m clear on the tool side. A separate desk by the window keeps the electronics together. Vehicle work would need a later garage.',
 'decor.svg':'A standard 20 ft box is about 6.06 × 2.44 m outside. With 2.35 m internal width, 60 cm and 40 cm racks leave a 1.35 m trolley aisle before lining. Secure breakables and keep heavy pieces low.',
 'drive-plan.svg':'The dashed route tests a 15 × 3.5 m gravel drive from the side gate to the court. The existing lane entrance stays in use for the house. The dashed rectangle beside the store is grass reserved for later.',
 'no-drive.svg':'The side gate opens onto unpaved ground today. The proposed office, container and court stay in this comparison so you can see exactly what the driveway would add.'
};
const mobile = matchMedia('(max-width:760px)');
const mainViews = [['master','Proposed drive'],['open','No side drive'],['drive-plan.svg','Proposed access plan'],['no-drive.svg','Plan without new drive']];
const url = file => file.includes('.') ? file : file+'.webp';
let current=4, slide=0, route=true, plan=false, pins=true, viewingMap=false, zoom=1, initial=true;
const viewer=$('viewer'),pan=$('pan'),large=$('large');
const collections={
 interiors:{
  heading:'Inside the house & studio',
  intro:'Oak and olive tile carry through from the main kitchen to the studio. The workshop and décor store each get a room of their own.',
  items:[
   ['lounge','Lounge to kitchen','house'],['dining','The dining arch','house'],['oak','Oak & olive kitchen','house'],
   ['porch','The glazed porch','house'],['suite','Main bedroom','house'],['guest','Guest room','house'],
   ['bath','Family bathroom','house'],['studio','Three workstations','office'],['coffee','The kitchenette','office'],
   ['wc','Studio WC','office'],['tools','Tool wall & rolling bench','workshop'],['decor','Inside the 20 ft container','container']
  ]
 },
 exteriors:{
  heading:'From the pool to the studio',
  intro:'Guests arrive by the pool. A second route brings deliveries straight to the décor store, leaving the terrace for long lunches.',
  items:[
   ['garden-pool','The house from the pool','pool'],['terrace','Dinner for eight','braai'],['coals','Adjustable charcoal braai','braai'],
   ['pavilion','The garden studio','office'],['yard','Studio & loading court','loading'],['workroom','The converted outbuilding','workshop'],
   ['drive','The lane entrance','entry'],['gate','Side gate onto grass','gate'],['garden','Kitchen garden','orchard'],
   ['master','With the new drive','loading'],['open','Without the new drive','gate']
  ]
 },
 plans:{
  heading:'Plans & clearances',
  intro:'Open a drawing and zoom in to check the layout. All dimensions are provisional. The site sketches isolate the effect of adding a second driveway.',
  items:[
   ['studio-v2.svg','Three desks, WC & kitchenette','office'],['toolroom.svg','The tool workshop','workshop'],['decor.svg','Trolley aisle & shelving','container'],
   ['terrace-v3.svg','Charcoal & dining terrace','braai'],['house-v2.svg','Four-bedroom house','house'],
   ['drive-plan.svg','With the new drive','loading'],['no-drive.svg','Without the new drive','gate']
  ]
 }
};
let mode='explore', galleryIndex=0;
function switchMode(next){
 mode=Object.hasOwn(collections,next)?next:'explore';
 for(const key of ['explore',...Object.keys(collections)])onOff($('tab-'+key),mode===key);
 const show=mode!=='explore';
 $('tourLayout').hidden=show;$('gallery').hidden=!show;
 if(!show){document.title=areas[current].title+' · Pago del Humo';return}
 const list=collections[mode];
 $('galleryTitle').textContent=list.heading;$('galleryIntro').textContent=list.intro;
 $('galleryCount').textContent=list.items.length+' '+(mode==='plans'?'drawings':'renders')+'  /  '+mode;
 document.title=list.heading+' · Pago del Humo';
 $('galleryGrid').replaceChildren(...list.items.map(([file,label,slug],index)=>{
   const card=document.createElement('article');
   const btn=document.createElement('button'),img=document.createElement('img'),title=document.createElement('span');
   const zone=areas.find(z=>z.slug===slug);
   const more=document.createElement('a');
   const j=zone.views.findIndex(v=>v[0]===file);
   img.src=url(file);img.alt=label;img.loading=index<3?'eager':'lazy';img.decoding='async';
   title.textContent=label;btn.append(img,title);btn.setAttribute('aria-label','Enlarge '+label.toLowerCase());
   btn.onclick=()=>{galleryIndex=index;openViewer(false)};
   more.textContent=zone.number+'  /  '+shortNames[areas.indexOf(zone)]+'  ↗';
   more.href='#'+slug+(j>0?'~'+(j+1):'')+(file==='open'||file==='no-drive.svg'?'~grass':'');
   card.className=file.includes('.svg')?'drawing':(file==='master'||file==='open'?'tall':'');
   card.append(btn,more);return card;
 }));
}
for(const key of ['explore',...Object.keys(collections)]){
 $('tab-'+key).onclick=()=>{if(mode===key)return;switchMode(key);saveView();window.scrollTo(0,0)};
}
const visibleViews = ()=>mode!=='explore'?collections[mode].items:viewingMap ? mainViews : areas[current].views;
function onOff(el,value){el.setAttribute('aria-pressed',String(value))}
function saveView(){
 const hash=mode!=='explore'?mode:areas[current].slug+(slide?'~'+(slide+1):'')+(plan?'~plan':'')+(route?'':'~grass');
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
 $('map').alt=plan?'Sketch of an elongated plot with the existing main entrance at the foot and side gate at left.':'Aerial concept of the garden and both gates, '+(route?'with a proposed drive to the studio and décor store.':'with grass inside the side gate.');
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
 const primary=slide===0;
 $('description').textContent=primary?zone.copy:notes[file]||zone.copy;
 $('checkText').textContent=checks[current];
 $('safety').hidden=zone.slug!=='braai';
 if(current===10 && file.includes('.svg')){route=file==='drive-plan.svg';drawPlot()}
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
 if(viewer.open)viewer.close();
 if(parts[0]==='store')parts[0]='workshop';
 const prevMode=mode;
 if(Object.hasOwn(collections,parts[0])){
  if(initial){drawPlot();select(4)}
  switchMode(parts[0]);if(!initial)window.scrollTo(0,0);return;
 }
 switchMode('explore');
 const idx=areas.findIndex(s=>s.slug===parts[0]);
 plan=parts.includes('plan');route=!parts.includes('grass');drawPlot();
 const n=Number(parts[1]);
 select(idx===-1?4:idx,(idx>=0 && Number.isInteger(n) && n>0 && n<=areas[idx].views.length) ? n-1:0);
 if(prevMode!=='explore')window.scrollTo(0,0);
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
 const list=visibleViews(),i=mode!=='explore'?galleryIndex:viewingMap?((plan?2:0)+(route?0:1)):slide;
 const [file,name]=list[i];
 $('viewTitle').textContent=mode!=='explore'?areas.find(a=>a.slug===list[i][2]).title:viewingMap?'Pago del Humo':areas[current].title;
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
 if(mode!=='explore'){const total=collections[mode].items.length;galleryIndex=(galleryIndex+n+total)%total}
 else if(viewingMap){const idx=((plan?2:0)+(route?0:1)+n+4)%4;plan=idx>=2;setRoute(idx%2===0)}else{changeSlide(slide+n)}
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
