'use strict';
const $ = id => document.getElementById(id);
const areas = [
 ['house','The main house','Four bedrooms · One family bath',[55,40],[360,430],
  'Keep the twin arches, fireplace and all four bedrooms, with a nursery opposite the main bedroom. A low walnut unit, warm plaster and one bold canvas tie the lounge to the kitchen. The curved openings can stay while the finishes change.',
  [['living','Lounge'],['dining','Dining'],['kitchen','Kitchen'],['porch','Porch'],['suite','Main bedroom'],['nursery','Nursery'],['bath','Bathroom'],['house-move.svg','Floor plan'],['sofa','Blue hour'],['gallery','Entry'],['peninsula','From the kitchen'],['wardrobe','Dressing area'],['linen','Laundry'],['twinroom','Twin room'],['flex','First desks'],['lounge','Open lounge'],['oak','Olive kitchen']]],
 ['braai','The braai terrace','Charcoal · Table for eight',[35,55],[-106,520],
  'Reuse the existing outdoor kitchen for prep and drinks if the services check out. Set a freestanding adjustable charcoal braai out on open paving. Keep the table for eight under shade and leave a path clear to the pool.',
  [['terrace','Terrace'],['coals','Coal control'],['garden-pool','From the pool'],['terrace-v3.svg','Layout']]],
 ['pool','The pool garden','Existing pool · New terrace',[56,65],[-106,634],
  'Keep the pool where it is. Group the loungers along one side so the steps and the route from the house stay clear. Slip-resistant stone ties the pool surround to the dining terrace.',
  [['garden-pool','Poolside'],['terrace','Dining'],['terrace-v3.svg','Layout']]],
 ['lawn','The open lawn','Garden · Lane end',[46,78],[-106,750],
  'Leave the garden between the pool and the hedge open for the dog and long afternoons outside. Keep planting at the edges and separate the lawn from the entrance drive.',
  [['garden-pool','Across the pool'],['drive','Garden edge'],['proposed-v4.svg','Plot plan']]],
 ['office','The garden studio','Prefab · 8 × 5 m',[70,15],[360,155],
  'Three 160 × 80 cm desks face a solid wall, each with a 27-inch Apple Studio Display. A separate WC and kitchenette share a plumbing wall. There’s room for coffee at the window without pulling up a desk chair.',
  [['studio','Three desks'],['pavilion','Exterior'],['coffee','Kitchenette'],['wc','WC'],['studio-v2.svg','Floor plan'],['yard','Approach'],['flex','Temporary desks']]],
 ['future','Keep the garden open','Unbuilt · Later options',[36,14],[-106,136],
  'Use the rear store for tools and leave the grass beside the container free. The earlier garage depended on a wider rear boundary than we can verify. Test an actual vehicle turn here before considering a future garage.',
  [['yard','Spare ground'],['proposed-v4.svg','Garden plan']]],
 ['container','Cara’s décor store','20 ft · Dedicated storage',[53,15],[360,54],
  'The whole container is for event décor. Keep plinths and bulky crates on the deeper left racks, with vases and candles opposite. Both doors open onto the loading court, with a removable ramp for a trolley.',
  [['decor','Inside'],['yard','Loading doors'],['decor.svg','Shelf plan']]],
 ['loading','The loading court','Proposed · 12.5 × 6 m',[40,22],[-106,227],
  'Test a van on the left with both container doors open. Keep the centre for manoeuvring and the studio entrance beyond the vehicle area. Use a firm, smooth trolley strip across the gravel.',
  [['yard','Court'],['proposed-v4.svg','Access plan'],['decor','Trolley ramp']]],
 ['workshop','Matt’s workshop','Existing outbuilding · About 40 m²',[76,32],[360,321],
  'After a damp and electrical check, fit out the rear store as a workshop. Put daily tools above a 3.6 m bench, lock the rest in tall cabinets and roll the assembly island aside for bigger jobs. The window desk keeps electronics and the enclosed 3D printer away from the main bench.',
  [['tools','Tool wall'],['workroom','Outside'],['toolroom.svg','Floor plan'],['proposed-v4.svg','Garden path']]],
 ['orchard','Orchard & beds','Far garden · Beyond the studio',[46,5],[-106,39],
  'Keep the fruit trees together at the far end of the garden. Place the raised beds where the studio casts the least shade and leave a route for the wheelbarrow.',
  [['garden','Planting idea'],['proposed-v4.svg','Garden plan']]],
 ['gate','The side gate','Second access · Unpaved today',[18,39],[-106,335],
  'There is a gate here, but no driveway inside it today. The proposal adds a curved gravel approach for the tractor, a car or a delivery van. It could also serve as the everyday entrance, with a short walk from the court to the house.',
  [['gate','Gate view'],['proposed-v4.svg','New drive'],['unpaved-v4.svg','No drive'],['yard','Destination'],['existing-v4.svg','Today']]],
 ['entry','The main entrance','Lane side · Existing drive',[87,90],[360,813],
  'Keep the original entrance off the lane for the house. The existing driveway runs along the pool side. Sending work vehicles through the second gate would keep deliveries away from guests and the braai.',
  [['drive','Main drive'],['garden-pool','Pool side'],['gate','Second gate']]]
].map(([slug,title,tag,photo,plan,copy,views],i)=>({slug,title,tag,photo,plan,copy,views,number:String(i+1).padStart(2,'0')}));
const shortNames = ['Main house','Braai terrace','Pool garden','Open lawn','Garden studio','Open garden','Cara’s décor','Loading court','Matt’s workshop','Orchard & beds','Side gate','Main entrance'];
const checks = [
 'Mark the two arch widths, supporting points, windows and drains. Confirm the actual room sizes. Only consider a wider opening after structural and planning review.',
 'For the Carbone 2.0, keep at least 3 m from timber, foliage and other combustibles. Check local fire restrictions and avoid strong winds.',
 'Retain the pool WC and outdoor shower. Their exact positions still need recording, together with the existing drains and paving levels.',
 'Check the fences and make sure water drains away from the house.',
 'Confirm the prefab’s permitted use, access requirements, finished internal size, water supply and approved wastewater connection before ordering.',
 'Measure the garden taper and find the well, tank, pipework and tree roots. Keep enough room for manoeuvring and maintenance.',
 'Measure the biggest cases and the door opening. Allow for insulation, ventilation, humidity control and secure locks.',
 'Check the turning path of the actual tractor or van. Confirm delivery vehicle size, ground bearing capacity and crane position separately.',
 'Check the roof, damp, clear height, electrical supply and extraction. Keep the outlet away from the studio and house.',
 'Check the winter sun and the irrigation supply.',
 'Check road access, gate width, sight lines, the ditch crossing and drainage. A gate alone does not establish vehicle access rights.',
 'Check the lane boundary and keep a pedestrian route clear beside parked cars.'
];
const notes = {
 'living':'The paired openings stay. Keep the kitchen connected to the round table and the lounge without moving a wall.',
 'lounge':'An optional larger opening connects the lounge and dining area. Get a structural review and a price first. The contemporary finishes also work with the existing paired arches.',
 'kitchen':'Retain the sink by the window, the peninsula and the glazed door. Flat oak fronts, stone and a flush induction hob give the kitchen a new finish within its existing footprint.',
 'sofa':'Looking back from the dining end at dusk. Low lamps keep reflections off the screen, with a reading light by the sofa and the same large abstract above it.',
 'gallery':'A shallow floating drawer collects keys at the entrance. A tucked-away stool and a full-height clear route keep the hall usable on busy days.',
 'peninsula':'The view back to the dining table tests the sightline across the peninsula. Keep stools and chair backs away from the passage through the two arches.',
 'wardrobe':'Keep the wardrobe on the bedroom wall. Set a dressing niche into the joinery so a separate dressing room does not take a bedroom away.',
 'linen':'Leave the washer at its existing bathroom connection. Check the machine depth, hoses and service clearance before making the slatted oak doors.',
 'flex':'Two movable desks in the spare room cover the first weeks. Try the third position shown on the sketch. If the aisle is tight, put desk three in another room until the studio is ready.',
 'twinroom':'A continuous upholstered headboard and two independent beds leave room for visiting friends. Measure for bedside access and wardrobe doors before ordering.',
 'existing-v4.svg':'The lane leads to the house and pool. The second gate opens onto cultivated ground. The precise positions of the well, drainage, outdoor kitchen and pool facilities need a site visit.',

 'gate':'The second gate opens onto rough ground. Toggle the two aerial views to see what the proposed gravel drive would change.',
 'garden-pool':'The garden view shows the open grill area on the left, a shaded table on the right, and space in between to reach the pool.',
 'terrace':'The serving counter is for prep and drinks. Cook on the freestanding charcoal braai out on the open paving, away from the shade structure.',
 'yard':'The render shows matching finishes. Follow the site plan for placement, with the studio set a little farther back and a separate path to the workshop and house.',
 'decor':'A removable ramp bridges the raised threshold. Keep the centre aisle clear so a trolley can reach the back of the container.',
 'drive':'Keep a planted edge beside the house driveway and leave the middle of the lawn open.',
 'dining':'In this wider-opening option the round table keeps corners free. For the simpler version, use the same furniture under the existing twin arches.',
 'oak':'An induction hob sits on the back wall, with a sink under the side window and an oak peninsula for prep. Drawers on the dining side hold the plates used on the terrace.',
 'porch':'A sofa and woven shades turn the glazed porch into a second sitting room. Leave the door to the terrace free for carrying food outside.',
 'suite':'Warm timber, deep olive and linen carry the living room palette into the main bedroom. The plan keeps the shared bathroom close by.',
 'nursery':'Bedroom two, just across the hall from the main bedroom, becomes the nursery. The oak cot sits against the safari mural, with a rocking chair by the window and a changing chest beside the wardrobe.',
 'bath':'One family bathroom combines a walk-in shower, a wide vanity and concealed laundry. The green glazed tile repeats the kitchen finish.',
 'house-move.svg':'The nursery and main bedroom open off the far end of the hall. Bedroom four takes temporary desks. Compare all three versions under Plans. The assumed footprint includes the porch and needs measuring.',
 'coals':'The reference is the freestanding Boretti Carbone 2.0. Raise or lower the charcoal rack to change the distance to the food and use the vents to adjust the heat. The illustration shows the type of grill.',
 'terrace-v3.svg':'On a proposed 16 × 8 m terrace, leave a 1.25 m path from the porch towards the pool. The dashed outline allows 3 m from the grill to combustible materials. Keep that area open to the sky.',
 'pavilion':'Timber screens shade the garden glazing. A separate path connects the studio to the house so nobody needs to walk through the loading area on the way to a desk.',
 'coffee':'A 2.1 m kitchenette fits an undercounter fridge, a small sink and a coffee station. The sink sits next to the WC wall to keep the water and waste runs short.',
 'wc':'The private WC has its own handbasin and an opaque sliding door facing the work area. Specify an extractor to the outside and a high privacy window.',
 'studio-v2.svg':'Allow 7.6 × 4.6 m inside after lining, a 4.8 m desk run, a 1.2 m clear aisle and a 2.1 m square WC. Provide external sun control, cooling, wired data and power at each desk.',
 'workroom':'Keep the existing outbuilding close to the house. Wide side doors open towards the path, while a window lights the smaller bench for precision work.',
 'toolroom.svg':'An assumed 8 × 5 m shell fits a 2 × 1 m rolling bench with about 1.2 m clear on the tool side. A separate desk by the window keeps the electronics together. Vehicle work would need a later garage.',
 'decor.svg':'A standard 20 ft box is about 6.06 × 2.44 m outside. With 2.35 m internal width, 60 cm and 40 cm racks leave a 1.35 m trolley aisle before lining. Secure breakables and keep heavy pieces low.',
 'proposed-v4.svg':'Test a 15 × 3.5 m drive and a 12.5 × 6 m court on site. The staggered studio leaves its entrance clear of the trolley strip. A separate path connects it to the house. The drawing is a proposal. Verify the boundary and the position of all services.',
 'unpaved-v4.svg':'The side gate opens onto unpaved ground today. The proposed office, container and court stay in this comparison so you can see exactly what the driveway would add.'
};
const mobile = matchMedia('(max-width:760px)');
const mainViews = [['master','Proposed drive'],['open','No side drive'],['proposed-v4.svg','Proposed access plan'],['unpaved-v4.svg','Plan without new drive'],['existing-v4.svg','Today · Existing features only']];
const url = file => file==='house-move.svg' ? file+'?v=6' : file.includes('.') ? file : file+'.webp';
let today=false,current=0, slide=0, route=true, plan=false, pins=true, viewingMap=false, zoom=1, initial=true;
const viewer=$('viewer'),pan=$('pan'),large=$('large');
const collections={
 interiors:{
  heading:'Inside the house & studio',
  intro:'Explore the living spaces, nursery, bedrooms and studio. The last three views show an alternative to the original twin arches.',
  items:[
   ['living','Lounge with twin arches','house'],['kitchen','Oak & stone kitchen','house'],['peninsula','From the peninsula','house'],
   ['sofa','Lounge at blue hour','house'],['gallery','Entrance hall','house'],['porch','The glazed porch','house'],
   ['suite','Main bedroom','house'],['wardrobe','Dressing niche','house'],['twinroom','Twin guest room','house'],
   ['nursery','Nursery','house'],['bath','Family bathroom','house'],['linen','Bathroom laundry','house'],
   ['flex','Temporary desks','house'],['studio','Garden studio for three','office'],['coffee','The kitchenette','office'],
   ['wc','Studio WC','office'],['tools','Tool wall & rolling bench','workshop'],['decor','Inside the 20 ft container','container'],
   ['lounge','Wider opening · Lounge','house'],['dining','Wider opening · Dining','house'],['oak','Wider opening · Kitchen','house']
  ]
 },
 exteriors:{
  heading:'From the pool to the studio',
  intro:'The main drive stays beside the pool. A proposed second route would bring deliveries to the décor store. Use the site drawings to compare positions. The aerial renders simplify the plot shape and show the earlier straight row of buildings.',
  items:[
   ['garden-pool','The house from the pool','pool'],['terrace','Dinner for eight','braai'],['coals','Adjustable charcoal braai','braai'],
   ['pavilion','The garden studio','office'],['yard','Studio & loading court','loading'],['workroom','The converted outbuilding','workshop'],
   ['drive','The lane entrance','entry'],['gate','Side gate onto grass','gate'],['garden','Kitchen garden','orchard'],
   ['master','With the new drive','loading'],['open','Without the new drive','gate']
  ]
 },
 plans:{
  heading:'Plans & building works',
  intro:'The single-storey house has four bedrooms, one family bathroom and a separate poolside WC and shower. The photos give us a working layout. All dimensions remain estimates until a measured survey.',
  items:[
   ['existing-house.svg','01 · Existing house, inferred','house'],['house-move.svg','02 · Keep the arches','house'],['house-option.svg','03 · Optional wider opening','house'],['existing-v4.svg','The plot today','gate'],['proposed-v4.svg','New driveway option','loading'],
   ['studio-v2.svg','Three desks, WC & kitchenette','office'],['toolroom.svg','The tool workshop','workshop'],['decor.svg','Trolley aisle & shelving','container'],
   ['terrace-v3.svg','Charcoal & dining terrace','braai'],['unpaved-v4.svg','Work garden without drive','gate']
  ]
 }
};
const compareHints=['Look for the two arches, fireplace and kitchen peninsula.','Compare the covered prep area beside the porch.','Find the low pool wall, WC and shower.','Look at the planting between the lane and pool.','The garden studio is a proposal. Look for the planting behind the house.','Check the width of the far end of the plot.','The container would sit in the rear garden.','Check the rough ground behind the house.','Look for the white store beside the water tank.','Compare the fruit trees and cultivated ground.','Look for the ochre gate in the garden photos.','Follow the driveway along the pool side.'];
const wider=[1,15,16], retained=[0,2,10,8,9,3,4,11,5,13,6,12,14];
const sections=['budget','furniture'];const modes=['explore',...Object.keys(collections),'visit',...sections];
let mode='explore', galleryIndex=0;
function switchMode(next){
 mode=modes.includes(next)?next:'explore';
 for(const key of modes)onOff($('tab-'+key),mode===key);
 const show=mode!=='explore';
 $('tourLayout').hidden=show;$('gallery').hidden=!Object.hasOwn(collections,mode);$('build').hidden=mode!=='plans';$('visit').hidden=mode!=='visit';
 for(const s of sections)$(s).hidden=mode!==s;
 if(sections.includes(mode)){document.title=(mode==='budget'?'Renovation budget':'Furniture list')+' · Pago del Humo';return}
 if(mode==='visit'){document.title='Viewing checklist · Pago del Humo';return}
 if(!show){document.title=areas[current].title+' · Pago del Humo';return}
 const list=collections[mode];
 $('galleryTitle').textContent=list.heading;$('galleryIntro').textContent=list.intro;
 $('galleryCount').textContent=list.items.length+' '+(mode==='plans'?'drawings':'renders')+'  /  '+mode;
 document.title=list.heading+' · Pago del Humo';
 $('galleryGrid').replaceChildren(...list.items.map(([file,label,slug],index)=>{
   const card=document.createElement('article');
   const btn=document.createElement('button'),img=document.createElement('img'),title=document.createElement('span');
   const zone=areas.find(z=>z.slug===slug);
   if(['sofa','gallery','peninsula','wardrobe','linen','flex','twinroom','nursery'].includes(file)){
     const flag=document.createElement('span');flag.className='fresh';flag.textContent='New';btn.append(flag)
   }
   const more=document.createElement('a');
   const j=zone.views.findIndex(v=>v[0]===file);
   img.src=url(file);img.alt=label;img.loading=index<3?'eager':'lazy';img.decoding='async';
   title.textContent=label;btn.append(img,title);btn.setAttribute('aria-label','Enlarge '+label.toLowerCase());
   btn.onclick=()=>{galleryIndex=index;openViewer(false)};
   more.textContent=zone.number+'  /  '+shortNames[areas.indexOf(zone)]+'  ↗';
   more.href=(file==='house-option.svg'?'#house~2':'#'+slug)+(j>0?'~'+(j+1):'')+(file==='open'||file==='unpaved-v4.svg'?'~grass':file==='existing-v4.svg'?'~today':'');
   card.className=file.includes('.svg')?'drawing':(file==='master'||file==='open'?'tall':'');
   card.append(btn,more);return card;
 }));
 if(mode==='plans') $('houseGrid').replaceChildren(...Array.from($('galleryGrid').children).slice(0,3));
}
for(const key of modes){
 $('tab-'+key).onclick=()=>{if(mode===key)return;switchMode(key);saveView();window.scrollTo(0,0)};
}
const visibleViews = ()=>mode!=='explore'?collections[mode].items:viewingMap ? mainViews : areas[current].views;
function onOff(el,value){el.setAttribute('aria-pressed',String(value))}
function saveView(){
 const hash=mode!=='explore'?mode+(window.pagoLink?.(mode)||''):areas[current].slug+(slide?'~'+(slide+1):'')+(today?'~today':plan?'~plan':'')+(route||today?'':'~grass');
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
const mapIndex=()=>today?4:(plan?2:0)+(route?0:1);
function drawPlot(){
 const file=mainViews[mapIndex()][0];
 $('routes').hidden=today;$('todayInfo').hidden=!today;
 onOff($('existing'),today);
 $('map').src=url(file);
 $('canvas').classList.toggle('drawing',plan);
 onOff($('grass'),!route);onOff($('paved'),route);
 $('map').classList.toggle('diagram',plan);
 $('map').alt=plan?'Sketch of an elongated plot with the existing main entrance at the foot and side gate at left.':'Aerial concept of the garden and both gates, '+(route?'with a proposed drive to the studio and décor store.':'with grass inside the side gate.');
 onOff($('aerial'),!plan);onOff($('plan'),plan&&!today);onOff($('markers'),pins);
 $('pins').hidden=!pins;
 $('mapHint').textContent=today?'From photos and aerial · Boundaries unverified':plan?(route?'New side drive · Staggered studio and storage':'Work garden proposal · No side drive'):'Illustrative aerial · Site plan shows revised positions';
 areas.forEach((s,i)=>{
   const p=$('pins').children[i];p.hidden=today&&i>=4&&i<=7;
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
 const seq=zone.slug==='house'?[...retained,...wider,7]:null;
 $('counter').textContent=(seq?seq.indexOf(slide)+1:slide+1)+' / '+count;
 const primary=slide===0;
 if(current===0 && slide===7)$('photoButton').setAttribute('aria-label','Enlarge move-in floor plan');
 $('phase').hidden=current!==0;
 const enlarged=wider.includes(slide);
 onOff($('remodel'),enlarged);onOff($('layout'),slide===7);onOff($('retained'),!enlarged&&slide!==7);
 $('views').hidden=current===0&&slide===7;
 const nurseryView=file==='nursery', housePlan=file==='house-move.svg';
 $('whatToFind').textContent=nurseryView?'Compare the bedroom window and wardrobe with the listing photos.':housePlan?'Check the hall, bedroom doors and window positions.':compareHints[current];
 $('seeNursery').hidden=!housePlan;
 $('eyebrow').textContent=zone.number+'  /  '+(current===0?(enlarged?'Optional remodel':slide===7?'Move-in sketch':nurseryView?'Bedroom 2 · Nursery':'Four bedrooms · Retain both arches'):zone.tag);
 $('description').textContent=primary?zone.copy:notes[file]||zone.copy;
 $('checkText').textContent=nurseryView?'Measure the wall for the cot and the space beside the wardrobe for the changing chest. Check that the chair can rock freely and both doors open fully.':housePlan?'Confirm the room dimensions and door swings before ordering furniture. This sketch does not establish the advertised 136 m² of usable space.':checks[current];
 $('safety').hidden=zone.slug!=='braai';
 if(['proposed-v4.svg','unpaved-v4.svg','existing-v4.svg'].includes(file)){
   today=file==='existing-v4.svg';if(today)plan=true;
   route=file!=='unpaved-v4.svg';drawPlot();
 }
 [...$('views').children].forEach((el,i)=>{onOff(el,i===slide);
   el.hidden=current===0&&!(enlarged?wider:retained).includes(i);
   el.style.order=current===0?(enlarged?wider:retained).indexOf(i):i;
 });
 if(!initial)saveView();
}
function select(i,n=0,scroll=false){
 const zone=areas[i];current=i;
 if(today&&i>=4&&i<=7){today=false;plan=true;drawPlot()}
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
 if(Object.hasOwn(collections,parts[0])||parts[0]==='visit'||sections.includes(parts[0])){
  if(initial){drawPlot();select(0)}
  switchMode(parts[0]);if(!initial)window.scrollTo(0,0);return;
 }
 switchMode('explore');
 const idx=areas.findIndex(s=>s.slug===parts[0]);
 today=parts.includes('today');plan=today||parts.includes('plan');route=!parts.includes('grass');drawPlot();
 const n=Number(parts[1]);
 select(idx===-1?0:idx,(idx>=0 && Number.isInteger(n) && n>0 && n<=areas[idx].views.length) ? n-1:0);
 if(prevMode!=='explore')window.scrollTo(0,0);
 if(idx!==-1 && mobile.matches && !plan)requestAnimationFrame(()=>$('selected').scrollIntoView({behavior:'instant'}));
}
window.addEventListener('hashchange',restore);
restore();initial=false;
function setMap(n){
 today=n===4;plan=n>=2;route=n%2===0;
 const file=areas[current].views[slide][0];
 if(['proposed-v4.svg','unpaved-v4.svg','existing-v4.svg'].includes(file)){
   const i=areas[current].views.findIndex(v=>v[0]===mainViews[n][0]);
   changeSlide(i>=0?i:0);
 }
 drawPlot();saveView();
}
$('grass').onclick=()=>setMap(plan?3:1);
$('paved').onclick=()=>setMap(plan?2:0);
$('markers').onclick=()=>{pins=!pins;drawPlot()};
$('aerial').onclick=()=>setMap(route?0:1);
$('plan').onclick=()=>setMap(route?2:3);
$('existing').onclick=()=>setMap(4);
$('retained').onclick=()=>changeSlide(0);
$('remodel').onclick=()=>changeSlide(15);
$('layout').onclick=()=>changeSlide(7);
$('seeNursery').onclick=()=>changeSlide(5);
function moveSlide(step){
 if(current!==0){changeSlide(slide+step);return}
 const order=[...retained,...wider,7];
 changeSlide(order[(order.indexOf(slide)+step+order.length)%order.length])
}
$('backMap').onclick=()=>scrollToPart('plot');
$('prev').onclick=()=>moveSlide(-1);$('next').onclick=()=>moveSlide(1);
let timer;
const viewingGroups=[
 ['Handover & paperwork',[
 'Get a written vacant handover date and a fallback if either transaction slips.',
 'Have a lawyer compare the deed, current nota simple and cadastral plan with the buildings and boundaries. Check occupation and planning records, including any AFO.',
 'Confirm the full buyer fee with IVA, purchase costs and any parcel-specific charges or easements for the water and sewer project.']],
 ['Water, power & condition',[
 'Confirm a drinking water supply. Ask for the well papers, recent laboratory results, summer yield, storage and pump details.',
 'Locate the wastewater system. Check the last service, run taps and test hot water and both WCs. Confirm capacity for another WC.',
 'Check contracted power, electrical condition, cooling, heating and chimney with a technician. Verify fibre availability and test a video call.',
 'Have an independent surveyor check damp, roof, cracks, drainage, pool equipment and the condition of the rear store.']],
 ['Measure before ordering',[
 'Measure both kitchen arches, the window, peninsula and door swings. Check the nursery wall, window and wardrobe against the measured floor plan.',
 'Try a 2.8 m desk run in the largest spare room. Mark out chairs and check the door and wardrobe still open.',
 'Locate the pool wall, WC, shower and outdoor prep area. Verify an open-air grill position with the required clearance and local fire conditions.',
 'Check the clear side gate width, ditch, overhead lines, turning path, loading apron and crane reach with the haulier. The ground inside the gate is unpaved.',
 'Confirm permitted use, setbacks and utility routes for the 8 × 5 m studio, 20 ft container, workshop and drive before placing orders.']]
];
const boxes=[],storageKey='pago-visit-4';
let stored=[];
try{const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(saved))stored=saved}catch{}
function recount(store=false){
 const ids=boxes.flatMap((e,i)=>e.input.checked?[i]:[]);
 $('progress').value=ids.length;$('progress').max=boxes.length;
 $('progressText').textContent=ids.length+' of '+boxes.length+' checked';
 if(store){try{localStorage.setItem(storageKey,JSON.stringify(ids))}catch{$('storageHint').textContent='Your browser is blocking local storage. Copy outstanding items before closing this page.'}}
}
viewingGroups.forEach(([heading,items])=>{
 const section=document.createElement('section'),h=document.createElement('h4');h.textContent=heading;section.append(h);
 items.forEach(text=>{
  const label=document.createElement('label'),input=document.createElement('input'),span=document.createElement('span');
  input.type='checkbox';input.checked=stored.includes(boxes.length);input.onchange=()=>recount(true);
  span.textContent=text;label.append(input,span);section.append(label);boxes.push({input,text});
 });
 $('taskgroups').append(section);
});
recount();
async function copyText(value,confirmation){
 try{await navigator.clipboard.writeText(value);$('message').textContent=confirmation;
 clearTimeout(timer);timer=setTimeout(()=>$('message').textContent='',2500)}
 catch{window.prompt('Copy this text',value)}
}
$('copySpanish').onclick=()=>copyText($('agentRequest').textContent,'Spanish message copied');
$('copyPending').onclick=()=>copyText(boxes.filter(o=>!o.input.checked).map(o=>'• '+o.text).join('\n')||'All viewing items checked.','Outstanding items copied');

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
 const list=visibleViews(),i=mode!=='explore'?galleryIndex:viewingMap?mapIndex():slide;
 const [file,name]=list[i];
 $('viewTitle').textContent=mode!=='explore'?areas.find(a=>a.slug===list[i][2]).title:viewingMap?'Pago del Humo':areas[current].title;
 const counter=mode==='explore'&&!viewingMap?$('counter').textContent:(i+1)+' / '+list.length;
 $('caption').textContent=name+'  ·  '+counter;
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
 else if(viewingMap){setMap((mapIndex()+n+mainViews.length)%mainViews.length)}else{moveSlide(n)}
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
swipe(pan,step);swipe($('photoButton'),n=>moveSlide(n));
