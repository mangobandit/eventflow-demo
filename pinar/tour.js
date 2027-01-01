'use strict';
const by=id=>document.getElementById(id);
const query=sel=>Array.from(document.querySelectorAll(sel));
const category={
 rooms:['The house','Start with the fireplace and compare two kitchen openings. The floor shapes come from Catastro. The room layouts are design studies.'],
 garden:['Garden and workspaces','Compare keeping the existing court with adding padel and golf. The separate office, store, porch and pavilion serve different parts of the garden.'],
 plans:['Drawings and dimensions','Compare the proposed rooms with the layout inferred from the photos. Use + to zoom. The footprints come from Catastro. All room positions, openings and clearances need a measured survey.']
};
const gallery={
 rooms:[
 ['combined','Open kitchen and return stair','Option A connects the kitchen to the table. The latest plans move the stair further into the side room.'],
 ['stairdetail','Oak and plaster','Allow for the opening, both landings and the passage to the rear rooms.'],
 ['open','The spiral retained','An alternative if the structure limits a new stair.'],
 ['fireplace','Looking towards the fireplace','Leave a clear path between the table and the porch.'],
 ['dining','A serving ledge','Option B retains the arch and counters.'],
 ['kitchen','From the galley','The ledge opens the view towards the table.'],
 ['bedroom','Main bedroom','Keep the patterned floor and add warm timber.'],
 ['nursery','Nursery','Test the cot against the inside wall of the twin room, clear of the window.'],
 ['bath','Shower room','A compact vanity and soft green tile for the shower in photos 29 and 35. Its location is unconfirmed.'],
 ['landing','Upper landing','The louvred wardrobe stays beside the bathroom. The reading seat assumes the spiral stays.']
 ],
 garden:[
 ['aerial','Full proposal','The gate is on the left. The house and pavilion are at the far end.'],
 ['garden','The porch','Retain the tiled roof and arches.'],
 ['sports','The court and office','The room between padel and the office is the proposed golf simulator.'],
 ['courtside','From the bench','A seating strip sits beyond the end glass.'],
 ['golf','Indoor range','One full-swing bay with an overhead monitor.'],
 ['office','Garden office','Three desks, meeting space and a separate entrance.'],
 ['store','Two independent bays','One door for event stock and one for tools.'],
 ['workshop','Inside the store','Keep dust out of the dry storage bay.'],
 ['braai','Braai pavilion','Outdoor dining at the house end of the plot.'],
 ['retained','Keep the old court','A second option with the original sports footprint.']
 ],
 plans:[
 ['both-levels','Proposed layout · both floors','One stair beside the side entrance, with a passage to the bedrooms on both floors.'],
 ['as-seen','Likely layout today','Photo 36 suggests a wardrobe beside the bath door. The fifth bedroom and the shower in photos 29 and 35 are unplaced.'],
 ['downstairs','Downstairs · proposed','Kitchen, dining room, lounge, porch and rear rooms. Check the west projection and the garage bay separately.'],
 ['upstairs','Upstairs · proposed','One family bathroom at the end of the hall. The louvred wardrobe faces the landing. Check its doors against the proposed stair guard.'],
 ['plot-plan','Site overlay','The coloured blocks are proposals over a 2025 aerial photograph.'],
 ['court-plan','Sports layout','A conservative 34 × 14 m fit test inside the old court.'],
 ['floors','Cadastral outlines','About 103 m² downstairs and 57 m² upstairs, measured externally.'],
 ['kitchens','Kitchen options','A wide opening or a ledge beside the arch.'],
 ['stair-plan','A conventional stair','Two flights with a full landing, assuming a 2.8 m rise.'],
 ['office-plan','Garden office','A 75.6 m² external footprint.'],
 ['store-plan','Workshop and décor','Split the existing 50 m² outbuilding.']
 ]
};
const areas=[
 ['padel',14,30,'Padel court','sports','Keep the court near the gate. A 20 × 10 m playing area leaves a strip for seating and a separate golf room. The target for padel alone is €27,000.','Confirm the anchor points, drainage, wind loads and cable heights. Test evening glare from both ends.',[['Court view','garden/courtside'],['Layout','plans/court-plan'],['Padel costs','budget/padel/2']]],
 ['golf',25,27,'Golf simulator','golf','The 5.6 × 7.2 m building faces the drive. Inside, allow 5 × 6.6 m and a 3.3 m clear swing zone. The €59,000 target includes the fitted simulator.','Test a full driver swing and confirm room foundations, planning, ventilation and screen protection.',[['Sports layout','plans/court-plan'],['Golf costs','budget/golf/2']]],
 ['office',36.5,30,'Garden office','office','Set the 76 m² studio between the sports area and the pool. Two offices share an eight-seat meeting room, WC and kitchenette.','Confirm office use, gate clearance and crane access. The office sits outside the sports budget.',[['Office plan','plans/office-plan'],['Plot overlay','plans/plot-plan']]],
 ['pool',54,29,'Pool and lawn','plot-plan','Protect the lawn between the pool and porch. The size of the visible pool differs from the recorded sports footprint.','Verify the footprint, permissions, exclusive use, plant and leaks before allowing for repairs.',[['Site plan','plans/plot-plan'],['Viewing notes','visit']]],
 ['house',79.5,26,'The main house','combined','Test the kitchen opening and a return stair together. The stair takes the breakfast nook, leaving a separate route to the back rooms. The two mapped floors total about 160 m² gross, including the porch side.','Check beams, headroom and the floor opening. Confirm both floors with a dimensioned survey.',[['Both floors','plans/both-levels'],['Downstairs','plans/downstairs'],['Upstairs','plans/upstairs'],['Interiors','rooms'],['Walkthrough','walkthrough'],['Furniture','furniture']]],
 ['pavilion',91.5,27,'Braai pavilion','braai','Keep outdoor dining at the far end of the drive, near the kitchen and orchard. Position the charcoal braai in an open space away from combustible materials.','Check the authorised use and all clearances before cooking here.',[['Garden','garden'],['Porch','garden/garden'],['Shop the pavilion','furniture/braai']]],
 ['store',40,70,'Workshop and storage','store','Two doors onto the loading area keep event stock away from sawdust. The existing store offers about 25 m² gross for each use.','Confirm dry floor area, roof condition, opening widths and location of the column and floor hatch.',[['Store plan','plans/store-plan'],['Workshop','garden/workshop']]],
 ['orchard',69,72,'Orchard and access','aerial','Leave the fruit trees across the drive from the house. Keep the vehicle route clear for deliveries and move golf practice indoors.','Check irrigation, drainage and turning space for a delivery vehicle.',[['Site overlay','plans/plot-plan'],['Garden','garden']]]
];
const keep=['court',18,30,'Keep the court','retained','Retain the multi-sport area and plan the office independently. This defers both sports projects. The cost of repairing the existing surface is separate.','Check the existing fence, cracks and surface drainage even if the court stays.',[['View conversion','plot/padel'],['Sports costs','budget']]];
const cost={"padel":[["Court, turf, net and installation",18150,21780,26440],["Strip-out, patching and drainage",1000,1500,2500],["Survey, fees and municipal charges",1200,1700,2500],["Contingency",1650,2020,2560]],"golf":[["Insulated shell, delivery and erection",21500,26000,33000],["Power, cooling, lining and ventilation",7500,9000,12000],["Simulator equipment and fit-out",14000,15000,17000],["Design, fees and municipal charges",3000,4000,5000],["Contingency",4000,5000,7000]]};
const sources={"0":"https://atlaspadel.com/comprar-pista-de-padel/","1":"https://factoriadesuelos.es/pavimentos-deportivos-padel/","2":"https://www.euronix.es/padel/pistas/","3":"https://sede.agenciatributaria.gob.es/Sede/iva/calculo-iva-repercutido-clientes/tipos-impositivos-iva.html","4":"https://casetasdejardin24.es/producto/caseta-para-simulador-de-golf-5-27m2-70mm-6x4m/","5":"https://casetasdejardin24.es/producto/caseta-para-simulador-de-golf-5-totalmente-aislada-con-revestimiento-de-madera-termotratada-27-m2-6-x-4-5-m/","6":"https://tinysur.com/","7":"https://tinysur.com/tiny40/","8":"https://www.golfdesdecasa.com/producto/monitor-de-lanzamiento-golf-protee-vx/","9":"https://www.golfdesdecasa.com/producto/simulador-de-golf-pack-pantalla-y-alfombra/","10":"https://www.pccomponentes.com/proyector-benq-lh600st-fullhd-3000-lumenes-200-led-dlp-3d-educacion-corto-alcance","11":"https://www.pccomponentes.com/pc-gaming-neo-pc-intel-i5-14400f-rtx-5060-32gb-1tb-ssd","12":"https://gsprogolf.com/buy","13":"https://csc.protee-united.com/hc/en-us/articles/20287299380636-How-does-ceiling-height-affect-performance","14":"https://www.chiclana.es/fileadmin/user_upload/acuerdos/ORDENANZA_FISCAL_05_TASA_POR_LICENCIAS_URBANISTICAS_01.pdf","15":"https://www.chiclana.es/fileadmin/user_upload/acuerdos/ORDENANZA_FISCAL_24__REGULADORA_DEL_IMPUESTO_SOBRE_CONSTRUCCIONES_INSTALACIONES_Y_OBRAS.pdf","16":"https://www.sstdsports.com/es/blog/what-foundation-does-a-padel-court-need","17":"https://www.chiclana.es/fileadmin/user_upload/urbanismo/DECLARACION_RESPONSABLE_PARA_LA_EJECUCION_DE_OBRAS.pdf"};
const tasks=['Check the 4,480 m² advertised plot against the 4,719 m² cadastral area and the registered boundary.','Request the nota simple, plans and licences for every building, the pool and the court.','Confirm exclusive use and any easements or shared maintenance.','Identify the fifth bedroom, shower in photos 29 and 35, laundry and garage. Check clearance from the wardrobe doors to the new stair guard.','Ask an engineer about the kitchen wall, stair opening, headroom and upper landing.','Measure inside the court fence at three points and locate overhead cables.','Test the slab for anchors, room foundations, drainage and wind loads.','Ask Urbanismo to assess the office, golf room and padel conversion together.','Test the pool and check the water supply, wastewater, electrics and fibre.','Check wall staining, standing water near the gate and road closures during storms.'];
const money=v=>'€'+v.toLocaleString('en-GB');
const titles={both:'Padel and golf',padel:'Padel',golf:'Golf room and simulator'};
const viewer=by('viewer');
let active='',shown=[],selected=0,mode='aerial',slideList=[],slide=0,scale=1,timer,scope='both',level=2;
function setCurrent(node,yes){if(yes)node.setAttribute('aria-current','page');else node.removeAttribute('aria-current')}
function plotView(key){
 mode=key==='court'||location.hash.endsWith('/retained')?'retained':'aerial';
 shown=mode==='retained'?[keep,...areas.slice(2)]:areas;
 selected=Math.max(0,shown.findIndex(a=>a[0]===key));
 const item=shown[selected];
 const href=a=>'#plot/'+a[0]+(mode==='retained'&&a!==keep?'/retained':'');
 by('aerial').src=mode+'.webp';by('aerial').alt=mode==='aerial'?'Full plot with padel, golf, garden office and the house':'Full plot retaining the old court';
 query('#modes button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
 by('pins').replaceChildren();by('index').replaceChildren();
 shown.forEach((a,i)=>{
  const pin=document.createElement('a');pin.href=href(a);pin.textContent=i+1;pin.style.left=a[1]+'%';pin.style.top=a[2]+'%';pin.setAttribute('aria-label',a[3]);pin.title=a[3];setCurrent(pin,i===selected);
  by('pins').append(pin);
  const el=document.createElement('a');el.href=href(a);el.textContent=(i+1)+' · '+a[3];setCurrent(el,i===selected);by('index').append(el);
 });
 by('shot').src=item[4]+'.webp';by('shot').alt=item[3];by('area').textContent=item[3];by('desc').textContent=item[5];by('measure').textContent=item[6];by('overline').textContent='Space 0'+(selected+1)+' / 0'+shown.length;
 by('related').innerHTML=item[7].map(a=>'<a href="#'+a[1]+'">'+a[0]+' →</a>').join('');
}
function browse(cat){
 const [k,h,p]=[gallery[cat].length+' views',...category[cat]];
 by('kicker').textContent=k;by('heading').textContent=h;by('blurb').textContent=p;by('tiles').className=cat;
 by('planDownload').hidden=cat!=='plans';
 by('browseShop').hidden=cat==='plans';
 by('tiles').innerHTML=gallery[cat].map(([img,title,desc])=>'<a href="#'+cat+'/'+img+'" class="'+(['aerial','retained'].includes(img)?'widePhoto':img)+'"><img loading="lazy" src="'+img+'.webp" alt="'+title+'"><h3>'+title+'</h3><p>'+desc+'</p></a>').join('');
}
function zoom(step){
 scale=Math.min(5,Math.max(1,scale+step));
 const stage=by('stage'),image=by('large');
 if(!image.naturalWidth)return;
 const ratio=image.naturalWidth/image.naturalHeight;
 const width=Math.min(stage.clientWidth,stage.clientHeight*ratio)*scale;
 image.style.width=width+'px';image.style.height=(width/ratio)+'px';
 stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2;stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;
 by('minus').disabled=scale===1;by('plus').disabled=scale===5;
}
function draw(delta=0){
 slide=(slide+delta+slideList.length)%slideList.length;const img=slideList[slide];scale=1;
 by('large').onload=()=>zoom(0);by('large').src=img[0]+'.webp';by('large').alt=by('imageTitle').textContent=img[1];
 by('count').textContent=(slide+1)+' / '+slideList.length;
 if(by('large').complete)zoom(0);
 if(category[active])history.replaceState(null,'','#'+active+'/'+img[0]);
}
function openViewer(list,i){
 slideList=list;slide=i;if(!viewer.open)viewer.showModal();draw();
}
by('expand').onclick=()=>openViewer([gallery.garden[0],gallery.garden.at(-1),gallery.plans.find(item=>item[0]==='plot-plan')],mode==='aerial'?0:1);
by('focusImage').onclick=()=>openViewer(shown.map(a=>[a[4],a[3]]),selected);
by('close').onclick=()=>viewer.close();
viewer.addEventListener('close',()=>{if(category[active]&&location.hash.includes('/'))history.replaceState(null,'','#'+active)});
by('minus').onclick=()=>zoom(-1);by('plus').onclick=()=>zoom(1);by('back').onclick=()=>draw(-1);by('forward').onclick=()=>draw(1);
window.addEventListener('keydown',e=>{if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();draw(e.key==='ArrowLeft'?-1:1)}});
window.addEventListener('resize',()=>{if(viewer.open)zoom(0)});
by('pinsToggle').onclick=()=>{const show=by('pins').hidden;by('pins').hidden=!show;by('pinsToggle').setAttribute('aria-pressed',String(show));by('pinsToggle').textContent=show?'Hide pins':'Show pins'};
query('#modes button').forEach(b=>b.onclick=()=>location.hash=b.dataset.mode==='retained'?'plot/court':'plot/padel');
function move(n){location.hash='plot/'+shown[(selected+n+shown.length)%shown.length][0]+(mode==='retained'?'/retained':'')}
by('prev').onclick=()=>move(-1);by('next').onclick=()=>move(1);
function budget(key,k){
 scope=Object.hasOwn(titles,key)?key:'both';level=[1,2,3].includes(Number(k))?Number(k):2;
 const selected=scope==='both'?['padel','golf']:[scope];
 const total=(a,i)=>a.reduce((t,s)=>t+cost[s].reduce((n,r)=>n+r[i],0),0);
 by('scopeLabel').textContent=titles[scope]+' / '+['','Lower','Target','Higher'][level];
 by('sum').textContent=money(total(selected,level));by('range').textContent='Range '+money(total(selected,1))+' – '+money(total(selected,3));
 by('breakdown').innerHTML=selected.map(s=>'<h3>'+titles[s]+'<b>'+money(total([s],level))+'</b></h3>'+cost[s].map(r=>'<p><span>'+r[0]+'</span><b>'+money(r[level])+'</b></p>').join('')).join('');
 query('[data-scope]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scope===scope)));
 query('[data-case]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.case===level)));
}
query('#scope button,#scenario button').forEach(b=>b.onclick=()=>{history.replaceState(null,'','#budget/'+(b.dataset.scope||scope)+'/'+(b.dataset.case||level));budget(b.dataset.scope||scope,b.dataset.case||level)});
by('sources').innerHTML=['Atlas Pádel','Factoría de Suelos','Euronix','IVA','Basic cabin','Insulated cabin','Tiny Sur','Tiny 40','ProTee VX','Screen and mat','Projector','PC','GSPro','Sensor height','Licence fee','ICIO','Foundations','Planning form'].map((name,i)=>'<a target="_blank" rel="noopener noreferrer" href="'+sources[i]+'">'+name+' ↗</a>').join('');
async function copy(txt){try{await navigator.clipboard.writeText(txt);by('toast').textContent='Copied';clearTimeout(timer);timer=setTimeout(()=>by('toast').textContent='',1900)}catch{window.prompt('Copy this text',txt)}}
by('share').onclick=()=>copy(window.pinarRooms?.link()||location.href);by('es').onclick=()=>copy(by('spanish').textContent);
const key='pinar-111647756-visit-1';let saved=[];
try{const data=JSON.parse(localStorage.getItem(key));if(Array.isArray(data))saved=data}catch{}
const boxes=tasks.map((s,i)=>{const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.checked=saved.includes(i);label.append(input,s);by('tasks').append(label);return input});
function update(save){
 const checks=boxes.flatMap((b,i)=>b.checked?[i]:[]);
 by('progress').textContent=checks.length+' of '+tasks.length+' verified';document.querySelector('progress').value=checks.length;
 if(save)try{localStorage.setItem(key,JSON.stringify(checks))}catch{by('saveStatus').textContent='This browser cannot save your checks.'}
}
by('tasks').onchange=()=>update(true);update(false);
by('pending').onclick=()=>copy(tasks.filter((_,i)=>!boxes[i].checked).join('\n')||'All checks complete');
function route(){
 const [tab,item,k]=location.hash.slice(1).split('/');
 const name=['plot','rooms','garden','plans','budget','visit','walkthrough','furniture'].includes(tab)?tab:'plot',change=active!==name;
 active=name;
 if(viewer.open&&!(category[name]&&item))viewer.close();
 query('#tabs a').forEach(a=>setCurrent(a,a.hash==='#'+active));
 for(const id of ['plot','browse','budget','visit','walkthrough','furniture'])by(id).hidden=id!==(category[name]?'browse':name);
 if(window.pinarRooms)window.pinarRooms.route(name,item,k,change);
 if(name==='plot')plotView(item);
 if(name==='budget')budget(item,k);
 if(category[name]){
  if(change)browse(name);
  const i=gallery[name].findIndex(x=>x[0]===item);if(i>=0)openViewer(gallery[name],i);
 }
 if(change||name==='walkthrough'||name==='furniture')window.scrollTo(0,0);
 if(name==='budget'&&item)by('costBox').scrollIntoView?.({block:'center'});
}
window.addEventListener('hashchange',route);route();

