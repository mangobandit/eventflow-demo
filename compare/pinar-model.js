// Pinar | local axes follow plot-plan.webp, true north approx. 9° left of +y.
// Positions and interiors are estimates. No undocumented rear garage or shower added.
function pinar(proposed=true,roof=true,long=true,finish='#c87b50',variant=false){
 const B=box,S=sphere,F=face,T=beam,O=roof===true,U=roof==='upper',tile=/^#[0-9a-f]{6}$/i.test(finish)?finish:'#c87b50';
 const lime='#fff7e6',stone='#decdb0',clay='#b96141',sand='#e9d8bd',oak='#b78655',wood='#825137',slate='#344646',sage='#7d906b',glass='#708f92',linen='#f8f2e7';
 const wallH=O?2.75:.86;
 const post=(x,y,h,r=.07,c=slate)=>B(x-r,y-r,0,r*2,r*2,h,c);
 const roofHip=(x,y,w,d,z,r)=>{
  const m=Math.min(w,d)*.44;
  const a=[x,y,z],b=[x+w,y,z],c=[x+w,y+d,z],e=[x,y+d,z];
  const l=[x+(w>=d?m:w/2),y+(w>=d?d/2:m),z+r],v=[x+w-(l[0]-x),y+d-(l[1]-y),z+r];
  B(x,y,z-.13,w,d,.13,wood);
  const corners=[a,b,c,e],peaks=w>=d?[l,v,v,l]:[l,l,v,v];
  for(let i=0;i<4;i++){
   let j=(i+1)%4,L=corners[i],R=corners[j],A=peaks[i],D=peaks[j];
   F(A===D?[L,R,A]:[L,R,D,A],tile);
   T(...L,...A,.065,'#dea47b');
   const n=Math.ceil(Math.hypot(L[0]-R[0],L[1]-R[1])/.27);
   for(let k=1;k<n;k++){
    const t=k/n,p=L.map((s,h)=>s+t*(R[h]-s)),q=A.map((s,h)=>s+t*(D[h]-s));
    T(...p,...q,.017,k%3?'#ae6848':'#dd9468');
   }
  }
  T(...l,...v,.075,'#e1ab83')
 };
 const chair=(x,y,z=.18,c=sage)=>{B(x-.215,y-.215,z,.43,.43,.43,c);B(x-.215,y-.225,z+.4,.43,.07,.39,c)};
 const dining=(x,y,z,n)=>{
  let w=n===8?3:1.55;
  B(x-w/2,y-.46,z+.68,w,.92,.09,oak);
  for(const s of [-1,1]){
   B(x+s*(w/2-.24)-.075,y-.32,z,.15,.64,.68,wood);
   for(let j=0;j<n/2;j++)chair(x-w/2+(j+.5)*w*2/n,y+s*.72,z,wood)
  }
  S(x,y,z+.86,.23,.21,.11,sage)
 };
 const bed=(x,y,z,w)=>{
  B(x,y,z,w,1.92,.34,oak);B(x,y,z+.34,w,1.92,.22,linen);
  B(x,y+.07,z+.56,w,1.27,.09,sage);B(x,y+1.92,z,w,.09,.92,wood);
  B(x+.09,y+1.49,z+.56,w-.18,.36,.13,lime)
 };
 function frame(x,y,z,w,d,h,open=[],material=lime){
  let a=0;
  for(let [b,c,t] of [...open,[w,w]]){
   if(b>a)B(x+a,y,z,b-a,d,h,material);
   if(t){
    if(t==='w')B(x+b,y,z,c-b,d,Math.min(.73,h),material);
    const start=t==='w'?.73:0;
    if(h>start)B(x+b,y+.025,z+start,c-b,d*.64,Math.min(2.16,h)-start,t==='d'?wood:glass);
    if(h>2.16)B(x+b,y,z+2.16,c-b,d,h-2.16,material);
    if(h>2)for(let k=b;k<=c+.01;k+=(c-b)/3)B(x+k-.025,y-.01,z+start,.05,.06,2.16-start,slate);
   }
   a=c
  }
 }
 function shell(x,y,w,d,h,windows,mat=lime){
  B(x,y,.04,w,d,.14,stone);frame(x,y,.18,w,.17,h,windows,mat);
  B(x,y+d-.17,.18,w,.17,h,mat);
  for(const a of [x,x+w-.17])B(a,y+.17,.18,.17,d-.34,h,mat);
 }
 function flat(x,y,w,d,h){
  B(x-.22,y-.42,h,w+.44,d+.64,.18,slate);
  B(x-.18,y-.4,h+.18,w+.36,d+.58,.11,sand);
  for(let j=0;j<6;j++)B(x+.09+j*.12,y-.08,.18,.06,.12,h-.18,oak)
 }
 // Site, covered gateway and orchard
 F([[0,0,0],[139,0,0],[139,33.3,0],[.9,34.8,0]],'#b2bd82');
 B(.65,16.3,.005,137.4,3.15,.045,'#d7c6a9');
 B(53.3,9.25,.006,7.85,7.05,.05,stone);
 B(0,0,0,139,.25,.68,stone);B(138.7,0,0,.3,33.3,.9,stone);
 for(let [x,y,a,b] of [[0,0,.42,16.15],[.52,19.65,.9,34.8],[.9,34.8,139,33.3]]){
  F([[x,y,0],[a,b,0],[a,b,.9],[x,y,.9]],stone);T(x,y,.9,a,b,.9,.13,lime)
 }
 for(const i of [16.1,19.7])post(.8,i,3.35,.26,lime);
 for(let j=0;j<16;j++)B(.66,16.35+j*.195,.08,.15,.16,2.27,wood);
 roofHip(0,15.55,1.7,4.7,3.36,.55);
 let seed=2170;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 function olive(x,y,r){
  T(x,y,0,x+.22,y,r*1.35,.14,wood);
  S(x-.28*r,y,1+r,r*.89,r*.92,r*.81,'#7c9059');
  S(x+.41*r,y-.25*r,1.13+r,r*.8,r*.8,r*.87,rand()>.5?'#5c793f':'#9ba578');
  S(x+.23*r,y+.37*r,1.35+r,r*.74,r*.82,r*.68,'#879762')
 }
 for(let x=5;x<136;x+=7)if(x<50||x>63)for(let y of [4.1,11.3])olive(x+rand()*1.5,y+rand(),1+rand()*1.22);
 for(let x=3;x<138;x+=3.8){
  if(x<51||x>63)S(x,15.45,.52,1.83,.77,.71,rand()>.4?'#5d733d':'#708548');
  S(x,1.05,.54,1.8,.72,.83,rand()>.55?'#657941':'#879453');
  if(x>39)S(x,33.84-x*.011,.72,2.07,.75,1.28,rand()>.55?'#6c8448':'#566e41')
 }
 for(let x of [40.7,59.7,87,102,123.5,136])olive(x,28,1.85);
 for(let x of [40.6,58.4,61,86,92,102.2,106,121.8,135])S(x,20.86,1.03,1.14,1.05,1.18,sage);
 // Existing multi-sport slab, retrofit and simulator room.
 const sports=proposed&&!variant;
 B(4.5,20,.02,34,14,.06,sports?stone:'#bd8063');
 const cx=sports?7:6.5,cy=sports?22:21,w=sports?20:30,d=sports?10:12;
 B(cx,cy,.08,w,d,.03,sports?'#357d85':'#8c9a83');
 for(let s of [0,d])B(cx,cy+s,.112,w,.065,.016,linen);
 for(let s of [0,w/2,w])B(cx+s,cy,.112,.065,d,.016,linen);
 if(sports){
  for(let s of [3,17])B(cx+s,cy,.115,.06,d,.015,linen);
  B(10,27,.115,14,.06,.015,linen);
  for(let x of [7,27]){
   for(let i=0;i<=5;i++)post(x,22+i*2,4.1,.051);
   for(let h of [1,2.95,4.1])B(x-.03,22,h,.06,10,.065,slate);
  }
  for(let y of [22,32]){
   for(let i=1;i<10;i++)if(i!==5||y===32)post(7+2*i,y,3.1,.045);
   B(7,y-.03,3.05,20,.065,.09,slate);
   for(let x of [7,23])B(x,y,3.98,4,.065,.065,slate);
  }
  for(let h=.16;h<1.07;h+=.12)B(17,22,h,.035,10,.032,slate);
  B(17,22,1.04,.055,10,.07,lime);
  B(28.8,25,.15,.68,4,.43,oak);B(29.4,25,.52,.11,4,.6,wood);
  for(const y of [22.4,31.6])S(29.1,y,.7,.62,.62,.75,sage);
  shell(31.4,23.4,5.6,7.2,O?3.5:.85,[[2.1,3.5,'d']],wood);
  if(O)flat(31.4,23.4,5.6,7.2,3.68);
  else{B(31.65,23.7,.18,5.1,6.6,.035,'#537753');B(31.75,29.9,.215,4.9,.1,2.95,linen);B(33.42,26.1,.22,1.56,1.35,.06,'#335939')}
 }else{
  for(const x of [6.5,36.5]){
   B(x-.04,26,.1,.09,2,2,slate);B(x-.04,26.05,.1,.11,1.9,1.89,linen)
  }
  T(21.5,27,.14,21.5,27,.15,1.7,'#c7c6a7')
 }
 // Garden studio and the two-bay store.
 if(proposed){
  const u=long?43.7:46.475,v=23.95,W=long?11.9:6.35;
  shell(u,v,W,6.35,wallH,long?[[.89,4.1,'g'],[5.85,7.1,'d'],[8.75,11.3,'g']]:[[.85,3.2,'g'],[3.5,4.55,'d'],[4.8,5.9,'g']]);
  for(let j=0;j<5;j++)B(u+(long?5.65:3.25),19.6+j*.87,.05,1.58,.68,.07,sand);
  if(O)flat(u,v,W,6.35,2.93);
  else{
   for(let [a,b] of [[.5,5.12],[2.5,5.12],[.5,2.1]]){
    B(u+a,v+b,.18,1.65,.78,.74,oak);B(u+a+.35,v+b+.5,.92,.91,.08,.59,slate);chair(u+a+.81,v+b-.4)
   }
   if(long){
    B(u+.17,v+3,.18,4.38,.13,.93,lime);
    for(let i of [0,1.2,3.6])B(u+4.55,v+i,.18,.12,i===3.6?2.6:i===0?.52:1.52,.98,lime);
    B(u+8,v+1.62,.18,.13,4.6,.98,lime);B(u+8,v,.18,.13,.63,.98,lime);
    B(u+6.21,v+4.35,.18,.12,1.86,.97,lime);
    B(u+7.26,v+1.9,.18,.73,2.37,.91,oak);
    S(u+7.17,v+5.68,.46,.27,.39,.2,lime);
    B(u+9.32,v+1.75,.18,1.15,2.85,.76,oak);
    for(let i=0;i<4;i++)for(let a of [8.9,10.9])chair(u+a,v+2.05+i*.72)
   }
  }
 }
 shell(54.1,1.65,6.5,7.7,wallH,[[2.7,3.8,'d']]);
 B(54.1,9.18,.18,6.5,.18,wallH,lime);
 for(let a of proposed?[54.65,57.88]:[56.65])B(a,9.35,.18,proposed?2.17:1.3,.06,O?2.3:.85,wood);
 if(O)roofHip(53.94,1.48,6.82,8.04,2.93,1.25);
 else if(proposed){
  B(57.28,1.82,.18,.14,7.36,1.03,lime);
  for(let a of [54.32,56.59,59.73])for(let i=0;i<4;i++)B(a,2.1+i*1.48,.18,.59,1.32,.93,oak);
  B(57.6,2,.18,1.92,.83,.94,wood)
 }
 // The pool size follows the visible water in the aerial photograph.
 B(63.3,23.1,.015,22,9.43,.075,stone);B(67.35,24.73,.09,15.5,5.66,.08,lime);
 B(67.66,25.06,.17,14.9,5,.02,'#5dacad');
 for(let i=0;i<3;i++)B(67.68+i*.31,25.1,.194,.31,1.95,.016,['#bbdfd3','#99cdc6','#7bc1bd'][i]);
 for(let i=0;i<8;i++)S(61.55,23.5+1.19*i,.76,.76,.81,.97,'#647840');
 for(let i=0;i<13;i++)S(63.4+i*1.82,22.26,.59,1.04,.62,.72,i%4===0?'#a56b62':'#6c8248');
 if(proposed)for(let y of [24,25.35,26.7]){B(64,y,.1,2.24,.79,.24,wood);B(64,y,.34,2.24,.79,.13,linen);B(64,y,.46,.6,.79,.2,sand)}
 // Main house. Ground projection and west porch occupy about 103 square metres.
 const x=111.7,y=19.5;
 B(x,y,.03,7.4,11,.16,'#e1c49f');B(x-3.8,y,.03,3.8,5.65,.16,stone);
 const H=roof?2.75:.84;
 frame(x,y,.19,7.4,.17,H,[[2.29,4.92,'w']]);
 B(x,y+10.82,.19,7.4,.18,H,lime);
 for(let [a,b,c] of [[0,0,1.73],[0,2.7,8.4],[0,8.4,2.55],[7.23,0,4.1],[7.23,5.12,5.8]])B(x+a,y+b,.19,.17,c,H,lime);
 if(roof){
  for(let i=0;i<3;i++)post(x-3.58,y+.21+i*2.6,2.9,.18,lime);
  post(x-.18,y+.19,2.9,.19,lime);
  B(x-3.7,y+.05,2.35,3.65,.24,.63,lime);
  B(x-3.7,y+.05,2.29,.24,5.55,.69,lime);
  for(let j=0;j<12;j++){
   let ang=j*Math.PI/12,t=(j+1)*Math.PI/12;
   T(x-1.91+1.53*Math.cos(ang),y+.14,1.32+Math.sin(ang)*1.13,x-1.91+1.53*Math.cos(t),y+.14,1.32+Math.sin(t)*1.13,.14,lime)
  }
  roofHip(x-3.98,y-.19,4.32,6,2.99,.86);
  roofHip(x-.1,y-.18,7.65,3.58,2.98,.83);
  B(x+7.18,y+1.4,0,.54,.67,5.1,clay);B(x+7.11,y+1.33,5.09,.68,.81,.19,stone);
  if(O)B(x-.04,y+1.75,.19,.17,.95,2.18,wood);
  for(let a of [0,7.21])B(x+a-.03,y+8.8,.99,.24,1.08,1.19,glass)
 }
 if(!roof){
  const Q=(a,b,w,d,h=.9,c=lime)=>B(x+a,y+b,.19,w,d,h,c);
  Q(0,7.37,3,.13);Q(4.29,7.38,3,.12);Q(3,8.2,.12,2.63);Q(4.25,8.2,.12,2.63);
  bed(x+.46,y+7.9,.19,1.47);bed(x+6,y+7.91,.19,1);
  Q(3.21,10.22,.92,.56,1,oak);Q(4.47,10.3,1.34,.44,.98,oak);
  Q(.17,3.29,.42,.13);Q(proposed?3.68:1.75,3.29,proposed?3.55:5.48,.13);
  Q(2.8,4.51,.12,2.86);Q(.22,3.5,.57,3.78,.9,oak);Q(.79,6.65,1.85,.63,.91,oak);
  B(x+.23,y+4.4,1.1,.5,.72,.05,glass);B(x+.22,y+5.73,1.1,.56,.63,.05,slate);
  Q(6.88,1,.35,1.47,1.2,clay);Q(4,.4,2.44,2.43,.04,stone);
  Q(4.08,2.25,2.31,.84,.47,sage);Q(4.08,2.93,2.31,.16,.85,sage);
  Q(4.2,2.34,2.06,.53,.52,linen);Q(4.83,1.35,.76,.58,.41,oak);
  dining(x+2.03,y+1.6,.19,4);
 }
 if(proposed){
  for(let k=0;k<7;k++){
   B(x+3.94,y+4.52+k*.28,.19,.97,.28,(k+1)*.175,oak);
   B(x+4.97,y+4.52+k*.28,.19,.97,.28,(15-k)*.175,wood)
  }
  B(x+3.94,y+6.48,.19,2,.95,1.4,oak)
 }else{
  post(x+4.91,y+5.95,2.97,.085);
  for(let j=0;j<16;j++)T(x+4.91,y+5.95,.28+.174*j,x+4.91+.91*Math.cos(.4*j),y+5.95+.91*Math.sin(.4*j),.28+.174*j,.13,oak)
 }
 if(roof){
  const y=22.8,Z=2.99,h=O?2.66:.83,Q=(a,b,w,d,v=h,c=lime)=>B(x+a,y+b,Z,w,d,v,c);
  for(let [a,b,w,d] of [[0,0,7.4,1.22],[0,1.22,3.94,2.91],[5.94,1.22,1.46,2.91],[0,4.13,7.4,3.57]])B(x+a,y+b,2.84,w,d,.15,'#e5c7a6');
  frame(x,y,Z,7.4,.17,h,[[1.58,2.29,'w'],[4.37,5.05,'w']]);
  Q(0,7.53,7.4,.17);Q(0,0,.17,7.53);Q(7.23,0,.17,7.53);
  if(O){roofHip(x-.21,y-.21,7.82,8.12,5.65,1.42);for(let b of [2.77,5.63])Q(-.04,b,.07,1.07,1.86,glass)}
  if(U){
   Q(2.77,1.04,.12,3.51);Q(2.77,5.44,.12,2.1);Q(.17,4.29,2.6,.12);Q(3.86,5.65,3.37,.11);
   Q(2.9,5.76,4.32,1.76,.04,'#accac0');Q(6.35,5.89,.77,1.55,.49,linen);
   Q(3.96,5,3.18,.58,.96,oak);Q(3.07,6.97,.8,.42,.78,lime);
   for(let a of [4.57,5.47])S(x+a,y+7,Z+.38,.22,.33,.2,linen);
   bed(x+.6,y+1.91,Z,1.48);Q(.3,.25,1.85,.5,1.05,wood);
   Q(1.63,5.46,.83,1.31,.41,oak);Q(1.7,5.53,.69,1.17,.47,linen);chair(x+.7,y+5,Z);
   for(let i=0;i<8;i++)for(let a of [1.64,2.41])Q(a,5.49+i*.17,.04,.05,.79,oak);
   Q(6.65,.35,.47,.8,.74,oak);chair(x+6.23,y+.61,Z)
  }
 }
 if(!roof){dining(x-1.88,y+2.13,.19,4)}
 // East pavilion, open-air charcoal station.
 B(127.2,25.9,.025,6.75,5.52,.14,stone);
 for(let a of [127.48,133.68])for(let b of [26.13,31.16])post(a,b,roof?2.9:.79,.18,lime);
 if(roof)roofHip(126.95,25.66,7.25,6,2.94,1.35);
 if(proposed){
  dining(130.55,28.47,.17,8);B(127.95,30.43,.17,4.94,.69,.97,oak);
  B(129,20.45,.04,3.5,2.56,.075,stone);post(130.75,21.6,.8,.09);
  S(130.75,21.6,.93,.49,.49,.38,slate);B(130.23,21.09,.93,1.04,1.02,.04,wood)
 }
}
