'use strict';
const get=id=>document.getElementById(id);
const homes=[
 {id:'pago',name:'Pago',full:'Pago del Humo',price:290000,plot:'2,400',bed:4,link:'/pago/studio/',detail:'/pago/',ad:'https://www.idealista.com/inmueble/111321265/',images:['living','kitchen','terrace','nursery','studio','tools','suite','master']},
 {id:'pinar',name:'Pinar',full:'Pinar de los Franceses',price:350000,plot:'4,480',bed:5,link:'/pinar/studio/',detail:'/pinar/',ad:'https://www.idealista.com/inmueble/111647756/',images:['fireplace','kitchen','braai','nursery','office','workshop','bedroom','aerial']},
 {id:'campano',name:'Campano',full:'Las Lagunas · Campano',price:350000,plot:'4,472',bed:4,link:'/campano/',detail:'/campano/#renders',ad:'https://www.idealista.com/inmueble/113026013/',images:['lounge','kitchen','pergola','nursery','arrivalcourt','bench','bedroom','aerial']}
];
const views=['Living rooms','Kitchens','Outdoor dining','Nurseries','Offices','Workshops','Bedrooms','Aerials','3D plots','Floor plans'];
const money=v=>'€'+v.toLocaleString('en-GB');
const params=new URLSearchParams(location.search);
let scene=Number(params.get('scene'));if(!Number.isInteger(scene)||!views[scene])scene=0;
function element(parent,type,cls='',label=''){let el=document.createElement(type);if(cls)el.className=cls;if(label)el.textContent=label;parent.append(el);return el}
function anchor(parent,path,cls,label){const a=element(parent,'a',cls,label);a.href=path;return a}
function show(index,manual=false){
 scene=index;
 Array.from(get('switch').children).forEach((el,k)=>el.setAttribute('aria-pressed',String(k===scene)));
 get('cards').replaceChildren();
 for(const h of homes){
  const card=element(get('cards'),'article','card');
  let model=h.link+['','?view=2&mode=plan','?view=6','?view=2&mode=plan','?view=3','?view=5','?view=2&mode=plan','?view=1','?view=1','?view=2&mode=plan'][scene];
  if(scene<8){
   let visual=element(card,'button','visual'),img=element(visual,'img');
   img.alt=h.full+' · '+views[scene]+' concept';img.src='/'+h.id+'/'+h.images[scene]+(h.id==='campano'?'.jpg':'.webp');
   visual.setAttribute('aria-label','Enlarge '+img.alt);visual.onclick=()=>{get('photo').src=img.src;get('photo').alt=img.alt;get('imageTitle').textContent=img.alt;get('light').showModal()};
  }else{
   let a=anchor(card,model,'visual',''),f=element(a,'iframe');f.tabIndex=-1;f.title=h.name+' '+views[scene];f.src=model+'&compact=1';element(a,'span','','Open model')
  }
  const title=element(card,'div','homeName');element(title,'h3','',h.name);element(title,'span','price',money(h.price));
  element(card,'div','facts',h.bed+' bedrooms  ·  '+h.plot+' m² plot');
  const links=element(card,'div','actions');anchor(links,model,'primary','3D model');anchor(links,h.detail,'',h.id==='campano'?'Renders':'Full tour');
 }
 get('compareNote').textContent=scene===9?'Ground-floor concepts at the same scale. Open a model and choose Measure for distances. Pinar also has an upper floor.':scene===8?'All three plots use the same scale and viewing angle. Orientations are aligned for comparison. Open any model to turn it, remove the roof and test options.':scene===7?'Illustrative aerials at different scales. Enlarge each view to see the full plot.':'Design concepts · Select a picture to enlarge it. Prices and room counts are from the adverts.';
 if(manual)history.replaceState(null,'',location.pathname+(scene?'?scene='+scene:'')+location.hash)
}
views.forEach((v,i)=>{const b=element(get('switch'),'button','',v);b.onclick=()=>show(i,true)});
show(scene);
get('close').onclick=()=>get('light').close();
get('done').onclick=()=>get('manual').close();
function row(id,entries,head=false){
 const r=element(get(id),'div','row'+(head?' heading':''));r.setAttribute('role','row');
 entries.forEach((cell,j)=>{let [val,sub,path]=Array.isArray(cell)?cell:[cell],item=element(r,'div');item.setAttribute('role',head?'columnheader':!j?'rowheader':'cell');
 if(path)anchor(item,path,'',val);else item.textContent=val;
 if(sub)element(item,'small','',sub);
 });
}
for(const t of ['sheet','budgetTable']){
 get(t).setAttribute('role','table');get(t).setAttribute('aria-label',t==='sheet'?'Property details':'Guide budgets');
 row(t,['',...homes.map(h=>h.name)],true)
}
const facts=[
 ['Asking price',...homes.map(h=>[money(h.price),'Listing',h.ad])],
 ['Advertised plot','2,400 m²','4,480 m²','4,472 m²'],
 ['Recorded plot','Boundary to confirm',['4,719 m²','239 m² more than advertised'],['4,229 m²','Likely parcel, 243 m² less than advertised']],
 ['Advertised built area',['175 m²','136 m² usable'],['246 m²','About 160 m² across the two mapped house floors'],['140 m²','130 m² usable']],
 ['Bedrooms and baths',['4 beds · 1 bath','Extra WC and shower by pool'],['5 beds · 3 baths','Confirm bedroom five and shower location'],['4 beds · 2 baths','Check the actual layout against the concept']],
 ['Garden office',['40 m²','Three desks, WC and kitchenette'],['75.6 m²','Three desks and meeting room'],['75.6 m²','Three desks and meeting room']],
 ['Tools and décor','About 40 m² workshop plus 20 ft container','Split the 50 m² store into two bays','24 m² workshop plus 20 ft container'],
 ['Outdoor focus','Pool, shaded dining and open lawn','Pool, court and optional indoor golf','Pines, pool and a putting green'],
 ['First viewing check','Side gate, water and drainage','Stairs and exclusive use of pool and court','Locate the house and pool against the map'],
 ['Open the plans',['Site and house','','/pago/#plans'],['Both levels','','/pinar/#plans/both-levels'],['Site model','','/campano/?view=1&mode=plan']]
];facts.forEach(r=>row('sheet',r));
[
 ['Furnished home',['€60,192','€44,937–€83,792'],['€85,272','€59,687–€123,951'],['Unpriced','Interior work outside the study']],
 ['Asking + furnished home',['€350,192','Before buying costs'],['€435,272','Before buying costs'],['Pending','Needs a house estimate']],
 ['Office, separately',['€68,481','40 m² target'],['€83,664','76 m² target'],['€50,000–€75,000','76 m² allowance']],
 ['Outdoor options',['Choose projects','Paving, access and storage','/pago/#budget'],['€86,000','Padel and simulator only','/pinar/#budget'],['€39,100–€65,550','Garden, drive, terrace and golf']],
 ['Your own figures',...homes.map(h=>['Worksheet','This device',h.link+'#cost'])]
].forEach(r=>row('budgetTable',r));
const savedKey='mc-three-home-scores-v1';
let saved={matt:[0,0,0],cara:[0,0,0],who:''},who='',received={},shared=false;
const valid=(v)=>Array.isArray(v)&&v.length===3&&v.every(n=>Number.isInteger(n)&&n>=0&&n<=5);
try{const local=JSON.parse(localStorage.getItem(savedKey)||'{}');if(valid(local.matt)&&valid(local.cara))saved=local}catch{}
let hash=new URLSearchParams(location.hash.slice(1));const person=['matt','cara'];
who=person.includes(saved.who)?saved.who:'';
if(person.includes(hash.get('by'))&&/^[0-5]{6}$/.test(hash.get('scores')||'')){
 shared=true;const raw=hash.get('scores').split('').map(Number);received={matt:raw.slice(0,3),cara:raw.slice(3)};
 who=hash.get('by')==='matt'?'cara':'matt';
 if(!saved[who].some(Boolean))saved[who]=received[who].slice();
 get('feedback').textContent='Shared scores loaded. Your previous ratings on this device take priority.';
}
const name=s=>s==='matt'?'Matt':'Cara';
function store(){try{saved.who=who;localStorage.setItem(savedKey,JSON.stringify(saved))}catch{get('feedback').textContent='Storage unavailable. Copy your scores before leaving.'}}
function scoresFor(p){return shared&&p!==who?received[p]:saved[p]}
function scoreUI(){
 person.forEach(p=>get(p).setAttribute('aria-pressed',String(p===who)));
 get('rating').replaceChildren();
 homes.forEach((h,i)=>{
  let card=element(get('rating'),'div');element(card,'h3','',h.name);let choices=element(card,'div','numbers');
  for(let n=1;n<=5;n++){
   let b=element(choices,'button','',String(n));b.disabled=!who;
   b.setAttribute('aria-label',h.name+' '+n+' out of 5');b.setAttribute('aria-pressed',String(!!who&&saved[who][i]===n));
   b.onclick=()=>{saved[who][i]=saved[who][i]===n?0:n;store();scoreUI();get('rating').children[i].querySelectorAll('button')[n-1].focus({preventScroll:true})};
  }
  element(card,'div','voted',person.map(p=>name(p)+' '+(scoresFor(p)[i]?scoresFor(p)[i]+'/5':'—')).join('   ·   '))
 });
 if(!shared)get('feedback').textContent=who?'Scoring as '+name(who):'Choose Matt or Cara to start.';
}
person.forEach(p=>get(p).onclick=()=>{who=p;store();scoreUI();get('feedback').textContent='Scoring as '+name(who)+(shared?' · Other scores from the link':'')});
scoreUI();
function url(){return location.origin+location.pathname+(scene?'?scene='+scene:'')}
let hideToast;
async function copy(s){
 try{await navigator.clipboard.writeText(s);clearTimeout(hideToast);get('toast').textContent='Link copied';get('toast').hidden=false;hideToast=setTimeout(()=>get('toast').hidden=true,2400)}
 catch{get('linkValue').value=s;get('manual').showModal();get('linkValue').select()}
}
get('shareScores').onclick=()=>{if(!who||!saved[who].some(Boolean)){get('feedback').textContent='Select your name and score at least one home.';return}
 copy(url()+'#by='+who+'&scores='+person.flatMap(p=>scoresFor(p)).join(''))};
get('copy').onclick=()=>copy(url());
if(shared)get('votes').scrollIntoView({behavior:'instant'});
