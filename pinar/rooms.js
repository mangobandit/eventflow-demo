(()=>{
'use strict';
const $=id=>document.getElementById(id);
const products=window.pinarProducts;
const cash=cents=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR'}).format(cents/100);
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const total=rows=>cash(rows.reduce((n,r)=>n+r.p*r.q,0));
const shots=[
 [0,'garden','From the garden','porch','Shop the porch'],
 [5.5,'porch','Arched porch','porch','Shop the porch'],
 [10.5,'living','Living room','living','Shop the living room'],
 [17,'dining','Dining table','dining','Shop the dining room'],
 [22,'kitchen','Open kitchen','dining','Shop the dining room'],
 [31.25,'passage','Rear passage',null,'See the downstairs plan','#plans/downstairs'],
 [33.75,'double','Guest double','double','Shop the guest double'],
 [36.5,'single','Guest single','single','Shop the guest single'],
 [39.25,'stair','Oak staircase',null,'See the stair plan','#plans/stair-plan'],
 [51.25,'landing','Upper landing','landing','Shop the landing'],
 [55.75,'main','Main bedroom','main','Shop the bedroom'],
 [60.75,'nursery','Nursery','nursery','Shop the nursery'],
 [65.25,'bathroom','Family bathroom',null,'See the upstairs plan','#plans/upstairs'],
 [70.5,'fireplace','Back by the fire','living','Shop the living room']
];
const space=[
 ['living','Living','Living room','fireplace','A low cream sofa, a worn terracotta pattern and an olive swivel around the hearth. The film replaces the spiral visible in this earlier render.',[79,80,81,82,85,84,92,90,86]],
 ['dining','Dining','Dining room','shop/dining','The walnut pedestal leaves space for woven chairs. Check the porch route with four chairs pulled out and the cabinet doors open.',[94,95,96,97]],
 ['main','Main bedroom','Main bedroom','bedroom','Dark timber and a scalloped velvet headboard with washed linen. The two bedside tables and headboard need 240 cm before any gaps.',[112,114,117,127,176,115,119,128]],
 ['nursery','Nursery','Nursery','nursery','Natural beech, soft green and clay. The cot bundle includes its oval mattress and fitted sheet. Allow room for the rocker to move.',[155,158,156,163,159,157]],
 ['double','Guest double','Guest double','shop/double','Fold grey-green cotton over a neutral duvet. Check the 197 cm bed frame and wardrobe doors in the room before ordering.',[129,173,141,132,131,133,130]],
 ['single','Guest single','Guest single','shop/single','A rust throw, a padded headboard and a brass reading light keep the smaller guest room warm. Measure the bed against the door swing.',[142,174,154,146,144,145,143]],
 ['landing','Landing','Landing','shop/landing','Keep the fitted wardrobe. Only add the desk, chair and shelves if the stair and bedroom routes stay clear.',[166,167,168,169,170]],
 ['porch','Porch','Arched porch','shop/porch','A compact outdoor sofa and an armchair under the arches. Keep a direct path to the dining room. These pieces sit in the optional garden budget.',[101,102,103,106]],
 ['braai','Braai','Braai pavilion','braai','A long acacia table, six cushioned seats and a pair of wicker pendants. The braai itself is priced separately in the garden works.',[107,108,109,110]]
];
const rooms=space.map(([id,key,title,image,note,order])=>({id,key,title,image:image+'.webp',note,order}));
const byItem=new Map(products.map(r=>[r.i,r]));
const roomFor=r=>rooms.find(a=>a.key===r.r);
const player=$('filmPlayer'), list=$('shotList'),modal=$('detailBox');
let chapter=-1,view='living',shared=[],section='',requested='',pendingSeek=null;
function time(t){t=Math.floor(t);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
list.innerHTML=shots.map(([t,key,title],i)=>'<button data-idx="'+i+'"><span>'+time(t)+'</span>'+title+'</button>').join('');
function showChapter(i){
 if(chapter===i)return;
 chapter=i;
 const s=shots[i];
 [...list.children].forEach((el,j)=>{if(j===i)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current')});
 $('nowRoom').textContent=s[2];$('nowJump').href=s[5]||'#furniture/'+s[3];$('nowJump').textContent=s[4]+' →';
}
function syncChapter(){
 if(pendingSeek!==null)return;
 let i=0;
 while(i+1<shots.length&&player.currentTime>=shots[i+1][0])i++;
 showChapter(i);
}
function seek(i,start){
 const secs=shots[i][0]+(i ? .06 : 0);
 showChapter(i);
 if(player.readyState>=1){pendingSeek=null;player.currentTime=secs}
 else {pendingSeek=secs;if(player.networkState!==2)player.load()}
 if(start)player.play().catch(()=>{});
}
player.addEventListener('loadedmetadata',()=>{if(pendingSeek!==null){player.currentTime=pendingSeek;pendingSeek=null}});
player.addEventListener('timeupdate',syncChapter);player.addEventListener('seeked',syncChapter);
list.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 const i=+el.dataset.idx;
 requested=shots[i][1];history.replaceState(null,'','#walkthrough/'+requested);seek(i,true);
 if(window.innerWidth<=820)$('walkthrough').scrollIntoView({block:'start'});
});
showChapter(0);
const storageKey='pinar-111647756-picks-v1';
const clean=arr=>Array.isArray(arr)?Array.from(new Set(arr.filter(v=>Number.isInteger(v)&&byItem.has(v)))):[];
let favourites=new Set();
try{favourites=new Set(clean(JSON.parse(localStorage.getItem(storageKey))))}catch{$('memoryAlert').hidden=false}
function save(){try{localStorage.setItem(storageKey,JSON.stringify([...favourites]))}catch{$('memoryAlert').hidden=false}}
function snapshot(){
 if(!favourites.size)return location.href;
 return location.href.split('#')[0]+'#furniture/picks/'+[...favourites].map(n=>n.toString(36)).join('.');
}
function readPicks(k){
 return clean(String(k||'').slice(0,480).split('.').filter(s=>/^[0-9a-z]{2}$/.test(s)).map(s=>parseInt(s,36)));
}
function mark(){
 $('savedLink').textContent=(favourites.size?'♥':'♡')+' Favourites ('+favourites.size+')';
 $('sendPicks').hidden=!favourites.size;
 for(const btn of document.querySelectorAll('button[data-fav]')){
  const row=byItem.get(+btn.dataset.fav),yes=favourites.has(row.i);
  const title=yes?'Remove from favourites':'Save to favourites';
  btn.setAttribute('aria-pressed',String(yes));btn.setAttribute('aria-label',title+' · '+row.s);
  btn.title=title;btn.textContent=(yes?'♥':'♡')+(btn.classList.contains('largeHeart')?(yes?' Saved':' Save'):'');
 }
}
function heart(r,large=false){return '<button class="heart'+(large?' largeHeart':'')+'" data-fav="'+r.i+'"></button>'}
function buy(r,large=false){return '<a class="shopBuy" href="'+esc(r.u)+'" target="_blank" rel="noopener noreferrer" aria-label="Buy '+esc(r.s)+' at '+esc(r.v)+' in a new tab">'+(large?'Buy at '+esc(r.v):'Shop')+' ↗︎</a>'}
const photo=r=>'<img alt="'+esc(r.n)+'" src="shop/'+r.a+'.webp" loading="lazy" decoding="async">';
function card(r,withRoom){
 return '<article class="piece"><div class="pieceImage"><button data-open="'+r.i+'" aria-label="See details for '+esc(r.n)+'">'+photo(r)+'</button>'+heart(r)+'</div><div class="pieceInfo"><small>'+esc(r.v)+(withRoom?' · '+esc(roomFor(r).title):'')+'</small><button class="pieceTitle" data-open="'+r.i+'">'+esc(r.s)+'</button><div class="piecePrice"><span>'+cash(r.p*r.q)+(r.q>1?'<em>'+r.q+' × '+cash(r.p)+'</em>':'')+'</span>'+buy(r)+'</div></div></article>';
}
function productDetail(id){
 const r=byItem.get(id);if(!r)return;
 const room=roomFor(r);
 $('detailBody').innerHTML='<div class="largeProduct">'+photo(r)+'</div><div class="detailCopy"><small>'+esc(room.title)+' &nbsp; / &nbsp; '+esc(r.v)+'</small><h2 id="productTitle">'+esc(r.n)+'</h2><strong>'+cash(r.q*r.p)+'</strong><p>'+(r.q===1?'1 item':r.q+' × '+cash(r.p))+' in the budget</p><p>'+esc(r.d)+'</p><div>'+buy(r,true)+heart(r,true)+'</div><span>Product photo by '+esc(r.c||r.v)+' · Check current price and stock.</span></div>';
 mark();modal.showModal();$('detailBody').scrollTop=0;
}
$('detailClose').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
function handle(e){
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.dataset.open){productDetail(+btn.dataset.open);return}
 if(btn.dataset.fav){
  const n=+btn.dataset.fav;
  if(favourites.has(n))favourites.delete(n);else favourites.add(n);
  save();
  if(view==='saved')paint(view);else mark();
 }
}
$('shopItems').addEventListener('click',handle);
$('detailBody').addEventListener('click',handle);
$('sendPicks').onclick=()=>copy(snapshot());
$('roomList').onchange=e=>location.hash='furniture/'+e.target.value;
window.addEventListener('storage',e=>{
 if(e.key!==storageKey)return;
 try{favourites=new Set(clean(JSON.parse(e.newValue)));if(view==='saved')paint(view);else mark()}catch{}
});
function paint(key){
 const room=rooms.find(r=>r.id===key);
 view=room?room.id:key;
 const isShared=key==='picks',isSaved=key==='saved',all=key==='all';
 const newRows=room?products.filter(r=>r.r===room.key):all?products:(isShared?shared:[...favourites]).map(n=>byItem.get(n));
 const rank=r=>room.order.includes(r.i)?room.order.indexOf(r.i):r.i+100;
 if(room)newRows.sort((a,b)=>rank(a)-rank(b));
 const options=[...rooms.map(r=>[r.id,r.title]),['all','All items'],['saved','Favourites']];
 if(isShared)options.push(['picks','Shared picks']);
 $('roomList').innerHTML=options.map(([id,t])=>'<option value="'+id+'">'+t+'</option>').join('');
 $('roomList').value=view;
 $('roomLinks').innerHTML=options.filter(a=>a[0]!=='saved'&&a[0]!=='picks').map(([id,t])=>'<a href="#furniture/'+id+'"'+(id===view?' aria-current="page"':'')+'>'+t+'</a>').join('');
 const index=rooms.indexOf(room);
 let content='',nxt='';
 if(room){
  const extra=index>=7, jump=room.id==='braai'?['#garden/braai','See the pavilion']:['#walkthrough/'+room.id,'Watch in the film'];
  content='<div class="roomBanner"><img src="'+room.image+'" alt="Design concept for the '+room.title.toLowerCase()+'"><div><small>'+(extra?'Optional garden':'Indoor furnishings')+' &nbsp; / &nbsp; '+total(newRows)+'</small><h3>'+room.title+'</h3><p>'+room.note+'</p><a href="'+jump[0]+'">'+jump[1]+' →</a></div></div>';
  const following=rooms[(index+1)%rooms.length],previous=rooms[(index+rooms.length-1)%rooms.length];
  nxt='<a href="#furniture/'+previous.id+'">← '+previous.title+'</a><a href="#furniture/'+following.id+'">'+following.title+' →</a>';
 }else{
  const header=all?'All nine spaces':isShared?'Shared picks':'Your favourites';
  let note=all?'€9,459.91 indoors plus €1,674.69 for the porch and braai.':isShared?'These are the selections in the link. Tap a heart to keep a piece in your own favourites.':'Favourites stay in this browser. Copy the link to share your current selection.';
  if(!newRows.length)note=isShared?'This link has no recognised pieces. Open a room to start your own list.':'Tap a heart beside any product to save it here.';
  content='<div class="favBanner"><h3>'+header+'</h3><p>'+note+'</p><a href="#furniture/living">Browse rooms →</a></div>';
 }
 $('shopHero').innerHTML=content;
 $('shopSummary').textContent=newRows.length+(newRows.length===1?' item':' items')+' · '+total(newRows);
 $('shopItems').innerHTML=newRows.map(r=>card(r,!room)).join('');
 $('nextRoom').innerHTML=nxt;mark();
}
// Play from a room link on a user gesture. Direct links cue the room without autoplay.
$('shopHero').addEventListener('click',e=>{
 const anchor=e.target.closest('a');
 if(!anchor||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!anchor.hash.startsWith('#walkthrough/'))return;
 const i=shots.findIndex(s=>anchor.hash==='#walkthrough/'+s[1]);
 if(i>=0){requested=shots[i][1];seek(i,true)}
});
window.pinarRooms={
 route(name,item,k,change){
  section=name;
  if(modal.open)modal.close();
  if(name!=='walkthrough'){player.pause();requested=''}
  if(name==='walkthrough'){
   const i=shots.findIndex(s=>s[1]===item);
   if(i>=0&&requested!==item){seek(i,false);requested=item}
   else if(!item&&!change){seek(0,false);requested=''}
   // A visit from the furniture page can resume where the film was paused.
  }
  if(name==='furniture'){
   const valid=rooms.some(r=>r.id===item)||['all','saved','picks'].includes(item);
   shared=item==='picks'?readPicks(k):[];paint(valid?item:'living');
  }
 },
 link(){if(section==='walkthrough'&&chapter>=0&&player.currentTime>0)return location.href.split('#')[0]+'#walkthrough/'+shots[chapter][1];if(section==='furniture'&&view==='saved'&&favourites.size)return snapshot();return location.href}
};
})();
