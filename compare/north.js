function north(proposed,roof,long){
 const oak='#ae8158',steel='#3f504e',cream='#fff5df',glass='#709592';
 box(3.9,73.8,.01,3.68,6.45,.15,'#baa189');
 function windowWall(x,y,w,d,h,c){box(x,y,.16,w,d,h,c)}
 for (let [x,y,w,d] of [[3.9,73.8,3.68,.17],[3.9,73.8,.17,6.45],[3.9,80.08,3.68,.17],[7.41,73.8,.17,2.1],[7.41,76.94,.17,3.29]])windowWall(x,y,w,d,roof?2.54:1,cream);
 if(roof){windowWall(7.44,75.9,.12,1.04,2.5,oak);box(3.7,73.61,2.69,4.07,6.82,.22,'#bb7c55')}
 else{box(4.1,79.18,.16,3.23,.8,.86,oak);box(4.1,74,.16,.68,4.9,.85,steel)}
 box(7.35,110,.01,2,2.1,2.18,cream);if(roof)box(7.21,109.9,2.19,2.26,2.3,.17,oak);
 if(!proposed)return;
 box(4,82,.04,2.44,6.06,2.59,steel);
 for(let i=0;i<24;i++)box(3.98,82.04+i*.25,.07,2.51,.055,2.58,'#526662');
 for(let i=0;i<30;i++)box(6.6,82.03+i*.2,.04,.11,.105,2.71,oak);
 let y=long?90:93.65, len=101.9-y, high=roof?2.85:.87;
 box(3,y,.02,6.35,len,.2,'#d7c0a2');box(9.35,y,.02,1.15,len,.135,'#ccaa82');
 box(3,y,.22,.15,len,high,cream);box(3,101.75,.22,6.35,.15,high,cream);box(3,y,.22,6.35,.15,high,cream);
 for(let j=0;j<Math.ceil(len/.21);j++)box(2.94,y+.21*j,.22,.09,.13,high,oak);
 for(let j=0;j<30;j++)box(3+.21*j,y-.05,.22,.115,.08,high,oak);
 for(let j=0;j<9;j++){
  if(j===3)continue;
  box(9.18,y+j*len/9,.22,.13,len/9,high,glass);
  box(9.1,y+j*len/9,.22,.32,.073,high,steel);
 }
 if(roof){
  box(2.81,y-.18,3.07,7.36,len+.36,.24,steel);
  for(let i=0;i<9;i++)box(3.1+i*.78,y-.12,3.31,.04,len+.24,.033,'#566866')
 }else{
  let desks=[[3.54,99.32],[3.54,97.33],[6.68,99.42]];
  for(let [a,b] of desks){
   box(a,b,.22,1.75,.81,.76,oak);box(a+.5,b+.55,.99,.74,.075,.49,steel);box(a+.58,b-.69,.22,.62,.62,.52,steel)
  }
  if(long){
   box(3.14,94.25,.23,4.96,.14,1.02,cream);box(5.83,90.13,.23,.14,3,1.02,cream);
   box(6.67,91.47,.24,1.98,.93,.74,oak);for(let i=0;i<2;i++)for(let j of [90.79,92.61])box(6.99+i*.9,j,.24,.52,.52,.51,steel);
   box(3.24,90.26,.24,1.9,.58,.9,'#b3b19c');
  }
  box(3.2,long?95:94,.23,2.42,.65,.92,cream)
 }
}
