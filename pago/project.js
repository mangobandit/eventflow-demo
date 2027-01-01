(()=>{
'use strict';
const by=id=>document.getElementById(id);
const {rows,phases}=window.pagoCosts;
const eur=(n,f=false)=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',minimumFractionDigits:f?2:0,maximumFractionDigits:f?2:0}).format(n);
const money=n=>eur(n,true);
const round=n=>Math.round((n+1e-8)*100)/100;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=k=>{try{return JSON.parse(localStorage.getItem('pago-v6-'+k))}catch{return null}};
const storeLocal=(k,v)=>{try{localStorage.setItem('pago-v6-'+k,JSON.stringify(v))}catch{}};
const base=phases.filter(p=>p.default).map(p=>p.id);
const bundles={base,move:base.concat(['desks','storage','drive','refresh','outdoor']),all:phases.map(p=>p.id)};
const rowMap=new Map(rows.map(r=>[r.id,r]));
const groupName=new Map(phases.map(p=>[p.id,p.name]));
const order=['low','mid','high'];
const valid=(v,max=10000000)=>typeof v==='number'&&isFinite(v)&&v>=0&&v<=max;
const units=(r,diy)=>diy&&r.diy?r.diy:order.map(k=>r[k]);
const fresh=()=>({ids:base,diy:false,res:15,q:{},b:{}});
function tidy(state){
 const s=fresh();
 if(!state||!Array.isArray(state.ids))return s;
 s.ids=phases.filter(p=>state.ids.includes(p.id)).map(p=>p.id);
 s.diy=state.diy===true;
 if(valid(state.res,100))s.res=state.res;
 for(const r of rows)for(const k of ['q','b'])if(valid(state[k]?.[r.id],k==='q'?100000:1e7))s[k][r.id]=round(state[k][r.id]);
 return s;
}
let state=tidy(read('estimate'));
const qty=r=>state.q[r.id]??r.qty;
const amounts=r=>units(r,state.diy).map(v=>round(state.b[r.id]??(qty(r)*v)));
const total=rs=>rs.reduce((s,r)=>amounts(r).map((v,i)=>round(v+s[i])),[0,0,0]);
const selected=()=>rows.filter(r=>state.ids.includes(r.phase));
const groupRows=p=>rows.filter(r=>r.phase===p);
const plus=v=>round(v+round(v*state.res/100));
const packState=()=>[state.ids.map(k=>phases.findIndex(p=>p.id===k).toString(36)).join(''),+state.diy,state.res,...['q','b'].map(k=>Object.entries(state[k]).map(([id,v])=>Number(id.slice(1)).toString(36)+'_'+v).join('-'))].join('!');
function unpack(s){
 let [mask,diy,res,q,b]=s.split('!');
 if(!/^[a-f0-9]*$/.test(mask)||!['0','1'].includes(diy)||!valid(Number(res),100)||q===undefined||b===undefined)return null;
 const a={ids:Array.from(mask).map(c=>phases[parseInt(c,36)]?.id),diy:diy==='1',res:+res,q:{},b:{}};
 for(const [k,str] of [['q',q],['b',b]])for(const rec of str.split('-')){
  const [id,v]=rec.split('_');if(v!==undefined)a[k]['P'+String(parseInt(id,36)).padStart(3,'0')]=+v;
 }
 return tidy(a);
}
const groups=['House & furnishings','Optional alterations','Access, storage & garden','Separate studio'];
by('phaseList').innerHTML=phases.map((p,i)=>([0,3,8,15].includes(i)?'<h4>'+groups[[0,3,8,15].indexOf(i)]+'</h4>':'')+'<label class="phaseRow"><input type="checkbox" value="'+p.id+'"><span>'+esc(p.name)+'</span><b id="ph-'+p.id+'"></b></label>').join('');
const plain=(label,v)=>'<div class="sumRow"><span>'+label+'</span><b>'+money(v)+'</b></div>';
function display(){
 by('ownWork').checked=state.diy;
 by('reserve').value=state.res;
 let all=selected(),own=total(all.filter(r=>r.phase!=='studio')),office=total(all.filter(r=>r.phase==='studio'));
 const combined=own.map((n,i)=>round(plus(n)+plus(office[i])));
 const hasStudio=state.ids.includes('studio');
 by('summary').innerHTML='<div class="caps">Selected total · incl. reserve</div><h3>'+eur(combined[1])+'</h3><div class="range">'+eur(combined[0])+' – '+eur(combined[2])+' estimated range</div>'+
 plain('Home &amp; grounds',own[1])+plain('Reserve · '+state.res+'%',plus(own[1])-own[1])+plain('Home incl. reserve',plus(own[1]))+
 (hasStudio?plain('Studio',office[1])+plain('Studio reserve',plus(office[1])-office[1])+plain('Studio incl. reserve',plus(office[1])):'')+
 '<div class="sumRow combined"><span>Combined</span><b>'+money(combined[1])+'</b></div>';
 by('diyExplain').textContent='DIY rates cover cabinet removal and fitting, paint, doors, wardrobe finishes and the nursery mural. Specialist connections stay in the trade budget. The figures below exclude the reserve.';
 for(const i of by('phaseList').querySelectorAll('input')){
  i.checked=state.ids.includes(i.value);by('ph-'+i.value).textContent=money(total(groupRows(i.value))[1]);
 }
 for(const i of by('packages').children)i.setAttribute('aria-pressed',String(bundles[i.dataset.pkg].length===state.ids.length&&state.ids.every(k=>bundles[i.dataset.pkg].includes(k))));
}
function link(r){
 const href=esc(r.url);
 return href?'<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+esc(new URL(r.url).hostname.replace(/^www\./,''))+' ↗</a>':'Estimate only';
}
function detail(r){
 const a=amounts(r),rate=units(r,state.diy),quote=state.b[r.id],title=esc(r.item);
 return '<article class="costLine" data-id="'+r.id+'"><div class="costText"><h5>'+title+'</h5><p>'+esc(r.notes)+'</p><p class="small">'+r.id+' · '+esc(r.group)+' · '+link(r)+'</p></div>'+
 '<div class="costNumbers"><div><label>Qty · '+esc(r.unit)+'<input type="number" step=".01" min="0" max="100000" data-kind="q" value="'+qty(r)+'" aria-label="Quantity for '+title+'"></label><label>Gross line quote €<input type="number" step=".01" min="0" max="10000000" data-kind="b" value="'+(quote??'')+'" placeholder="Auto" aria-label="Gross quote for '+title+'"></label></div>'+
 '<p class="unitRate">'+money(rate[1])+' / '+esc(r.unit)+(state.diy&&r.diy?' · DIY':'')+'</p>'+
 '<b class="linePrice">'+money(a[1])+'</b><p class="lineRange">'+(quote!=null?'Quote overrides rate':a[0]===a[2]?'Retail reference':money(a[0])+' to '+money(a[2]))+'</p></div></article>';
}
function detailGroups(a){
 const categories=[...new Set(a.map(r=>r.group))];
 if(categories.length<2)return a.map(detail).join('');
 const blocks=categories.map(g=>a.filter(r=>r.group===g));
 const index='<div class="costIndex">'+blocks.map(b=>'<button data-jump="'+b[0].id+'">'+esc(b[0].group)+'<b>'+money(total(b)[1])+'</b></button>').join('')+'</div>';
 return index+blocks.map(b=>'<div class="costHeading" id="jump-'+b[0].id+'"><h4>'+esc(b[0].group)+'</h4><button type="button" class="backIndex">Back to groups ↑</button></div>'+b.map(detail).join('')).join('');
}
by('breakdown').onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.jump)by('jump-'+b.dataset.jump).scrollIntoView();
 if(b.classList.contains('backIndex'))b.closest('details').scrollIntoView();
};
function breakdown(){
 const box=by('breakdown'),open=Array.from(box.querySelectorAll('details[open]')).map(v=>v.dataset.ph);
 box.innerHTML=phases.filter(p=>state.ids.includes(p.id)).map(p=>{
   const a=groupRows(p.id);
   return '<details data-ph="'+p.id+'" '+(open.includes(p.id)?'open':'')+'><summary><span>'+esc(p.name)+' · '+a.length+'</span><b>'+money(total(a)[1])+'</b></summary>'+detailGroups(a)+'</details>';
 }).join('')||'<p>Choose at least one group to see its cost lines.</p>';
}
const homeURL=hash=>location.href.split('#')[0]+'#'+hash;
function paint(save=true){
 display();breakdown();
 if(save){storeLocal('estimate',state);if(location.hash.startsWith('#budget~'))history.replaceState(null,'','#budget')}
}
by('packages').onclick=e=>{if(e.target.dataset.pkg){state.ids=bundles[e.target.dataset.pkg].slice();paint()}};
by('phaseList').onchange=()=>{state.ids=Array.from(by('phaseList').querySelectorAll('input:checked')).map(i=>i.value);paint()};
by('ownWork').onchange=e=>{state.diy=e.target.checked;paint()};
by('reserve').onchange=e=>{const n=e.target.valueAsNumber;if(valid(n,100))state.res=round(n);paint()};
by('breakdown').onchange=e=>{
 const el=e.target,k=el.dataset.kind,line=el.closest('[data-id]');if(!line||!k)return;
 const r=rowMap.get(line.dataset.id);
 if(!el.value)delete state[k][r.id];
 else if(valid(el.valueAsNumber,k==='q'?100000:1e7))state[k][r.id]=round(el.valueAsNumber);
 const parent=line.closest('details'),content=document.createElement('template');content.innerHTML=detail(r);
 const updated=content.content.firstElementChild;
 for(const sel of ['.linePrice','.lineRange'])line.querySelector(sel).textContent=updated.querySelector(sel).textContent;
 el.value=updated.querySelector('[data-kind="'+k+'"]').value;
 const subgroup=groupRows(r.phase).filter(v=>v.group===r.group);
 const sub=parent.querySelector('[data-jump="'+subgroup[0].id+'"] b');if(sub)sub.textContent=money(total(subgroup)[1]);
 parent.querySelector('summary b').textContent=money(total(groupRows(r.phase))[1]);display();
 storeLocal('estimate',state);if(location.hash.startsWith('#budget~'))history.replaceState(null,'','#budget');
};
by('resetCosts').onclick=()=>{if(confirm('Reset all quantities, quotes and project selections on this browser?')){state=fresh();paint()}};
by('review').onclick=()=>{const d=by('breakdown').querySelector('details');if(d)d.open=true;by('lines').scrollIntoView()};
by('shareEstimate').onclick=()=>copyText(homeURL('budget~'+packState()),'Estimate link copied with edits');
by('csvCosts').onclick=()=>{
 const a=[['ID','Project','Group','Item','Qty','Unit','Mid EUR / unit','Quoted total EUR','Low EUR','Mid EUR','High EUR','Notes','Source']];
 for(const r of selected())a.push([r.id,groupName.get(r.phase),r.group,r.item,qty(r),r.unit,units(r,state.diy)[1],state.b[r.id]??'',...amounts(r),r.notes,r.url]);
 let sums=[0,0,0];
 for(const [lbl,rs] of [['Home and grounds',selected().filter(r=>r.phase!=='studio')],['Separate studio',selected().filter(r=>r.phase==='studio')]]){
  const n=total(rs),t=n.map(plus);
  sums=sums.map((v,i)=>round(v+t[i]));
  a.push(['',lbl,'','Subtotal','','','','',...n],['',lbl,'','Reserve '+state.res+'%','','','','',...t.map((v,i)=>round(v-n[i]))],['',lbl,'','Including reserve','','','','',...t]);
 }
 a.push(['','Combined','','Including reserve','','','','',...sums]);
 const csv=a.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n');
 const el=document.createElement('a');el.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));el.download='Pago-selection.csv';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000);
};
// The shortlist is independent of budget selections.
const pics=rows.filter(r=>r.photo);
const images={'Entry':'gallery','Living':'living','Dining':'dining','Kitchen':'kitchen','Porch':'porch','Main bedroom':'suite','Twin room':'twinroom','Nursery':'nursery','Bedroom 4':'flex','Terrace':'terrace','Pool':'garden-pool','Temporary desks':'flex'};
const notes={'Entry':'The console is white with black brackets. Check the recess before drilling.','Living':'Start with the tapioca chenille sofa, walnut coffee table and a terracotta rug. Measure the delivery route through both arches.','Dining':'The render shows the wider opening. Try the round table closed at 115 cm in the existing layout.','Kitchen':'These are loose furnishings. Cabinetry, quartz, tiling and appliances sit in the house budget.','Porch':'Keep the modular acacia seating. The rattan pieces, jute and indoor lights need dry conditions. Choose outdoor-rated alternatives if the front arches stay open.','Main bedroom':'A 160 × 200 cm mattress with a beige upholstered frame. Check the sill height before placing the headboard.','Twin room':'Two individual pine beds with 90 × 200 cm mattresses and two separate headboard panels.','Nursery':'The rear left room takes a beech cot, changing chest and rocker. The wall mural is in the finishes budget.','Bedroom 4':'The render shows the first weeks. Fit the BRIMNES daybed once the desks move to the studio.','Terrace':'Two acacia tables together measure 280 × 75 cm. Place four chairs on each long side.','Pool':'Keep the route to the steps, outdoor shower and WC clear.','Temporary desks':'Use existing screens and chairs. The first two tops need a clear run of 2.8 m. Try the third position before buying.'};
const roomNames=Object.keys(images);
const shopTotal=rs=>round(rs.reduce((a,r)=>a+round(r.qty*r.mid),0));
let room='',savedOnly=false,picks=new Set((read('picks')||[]).filter(k=>pics.some(r=>r.id===k)));
by('roomButtons').innerHTML=['',...roomNames].map(v=>'<button data-room="'+v+'">'+(v||'All rooms')+'</button>').join('');
function count(){
 by('likes').textContent='♥ Saved · '+picks.size;
 by('likes').setAttribute('aria-pressed',String(savedOnly));
}
function shop(){
 count();for(const el of by('roomButtons').children)el.setAttribute('aria-pressed',String(room===el.dataset.room));
 const term=by('findShop').value.toLowerCase().trim(),rs=pics.filter(r=>(!room||room===r.room)&&(!savedOnly||picks.has(r.id))&&[r.item,r.notes,r.url,r.room].join(' ').toLowerCase().includes(term));
 by('shopNotes').innerHTML='<b>'+rs.length+' lines · '+money(shopTotal(rs))+'</b><span>Catalogue quantities · before delivery &amp; reserve</span>';
 by('goods').innerHTML=roomNames.map(name=>{
  const arr=rs.filter(r=>r.room===name);if(!arr.length)return '';
  return '<section class="shopRoom"><div class="roomTop"><img src="'+images[name]+'.webp" alt="Design render for '+name+'" loading="lazy"><div><div class="caps">'+arr.length+' lines &nbsp; / &nbsp; '+money(shopTotal(arr))+'</div><h3>'+name+'</h3><p>'+notes[name]+'</p></div></div><div class="productGrid">'+arr.map(r=>{
   const item=esc(r.item),url=esc(r.url);
   return '<article><a class="shopImg" href="'+url+'" target="_blank" rel="noopener noreferrer"><img src="'+r.photo+'" alt="'+item+'" loading="lazy"></a><button type="button" class="heart" data-heart="'+r.id+'" aria-label="Save '+item+'" aria-pressed="'+picks.has(r.id)+'">♥</button><div class="productCopy"><span>'+esc(new URL(r.url).hostname.replace(/^www\./,''))+'</span><h4>'+item+'</h4><p>'+esc(r.notes)+'</p><div class="shopPrice"><small>'+r.qty+' × '+money(r.mid)+'</small><b>'+money(round(r.qty*r.mid))+'</b></div><a href="'+url+'" target="_blank" rel="noopener noreferrer">View at shop ↗</a></div></article>';
  }).join('')+'</div></section>';
 }).join('')||'<p class="empty">No products in this view. Try all rooms, clear your search or tap a heart to save a piece.</p>';
}
by('likes').onclick=()=>{savedOnly=!savedOnly;room='';by('findShop').value='';shop()};
by('roomButtons').onclick=e=>{if(e.target.hasAttribute('data-room')){room=e.target.dataset.room;by('findShop').value='';savedOnly=false;shop()}};
by('findShop').oninput=shop;
by('goods').onclick=e=>{
 const el=e.target.closest('button[data-heart]');if(!el)return;
 const id=el.dataset.heart;
 if(picks.has(id))picks.delete(id);else picks.add(id);
 storeLocal('picks',[...picks]);el.setAttribute('aria-pressed',String(picks.has(id)));count();
 if(savedOnly)shop();
 if(location.hash.startsWith('#furniture~'))history.replaceState(null,'','#furniture');
};
const shareList=()=>Array.from(picks).map(v=>v.slice(1)).join('-');
by('sharePicks').onclick=()=>picks.size?copyText(homeURL('furniture~'+shareList()),'Shortlist link copied'):copyText(homeURL('furniture'),'Full catalogue link copied');
function loadView(){
 const [tab,value]=location.hash.slice(1).split('~');
 if(tab==='budget'&&value){const x=unpack(value);if(x){state=x;paint(false)}}
 if(tab==='furniture'&&value&&/^\d{3}(-\d{3})*$/.test(value)){
  picks=new Set(value.split('-').map(x=>'P'+x).filter(id=>rowMap.get(id)?.photo));
  savedOnly=true;room='';by('findShop').value='';shop();
 }
}
window.addEventListener('hashchange',loadView);
paint(false);shop();loadView();
})();
