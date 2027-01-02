/* Local metric coordinates from the Pago sketch. The lane is at the bottom,
   orchard at the top. Geographic orientation and limits are unverified. */
function pago(proposed,roof,long,finish,variant){
 const white='#fbf6e8',oak='#ca9560',teak='#875636',sea='#729899',wall='#fff9ea',putty='#dccbb4',slate='#344446',sage='#8a986e',tile=finish||'#b56c4c',cedar='#ac7247',blue='#429f9f';
 const B=box,S=sphere,L=beam,H=roof?3.14:1.04;
 function quad(ps,z,col){face(ps.map(([x,y])=>[x,y,z]),col)}
 function path(x,y,a,b,w,col,z=.045){let f=.5*w/Math.hypot(a-x,b-y),u=(b-y)*f,v=(x-a)*f;quad([[x+u,y+v],[a+u,b+v],[a-u,b-v],[x-u,y-v]],z,col)}
 function roofHip(x,y,w,d,h){
  const u=x-.21,v=y-.21,e=x+w+.21,n=y+d+.21,t=Math.min(w,d)/2+.21,k=h+t*.36;
  B(u,v,h-.12,e-u,n-v,.12,teak);
  let p=[[u,v,h],[e,v,h],[e,n,h],[u,n,h]],q=[[u+t,v+t,k],[e-t,v+t,k],[e-t,n-t,k],[u+t,n-t,k]];
  for(let i=0;i<4;i++){let j=(i+1)%4;
   if(Math.hypot(q[i][0]-q[j][0],q[i][1]-q[j][1])>.01)face([p[i],p[j],q[j],q[i]],tile);else face([p[i],p[j],q[i]],tile);
   L(...p[i],...q[i],.09,tile);
   let dx=p[j][0]-p[i][0],dy=p[j][1]-p[i][1],m=Math.hypot(dx,dy);
   for(let a=.28;a<m;a+=.29){
    let r=Math.min(a,m-a,t),a1=p[i][0]+a*dx/m,b1=p[i][1]+a*dy/m;
    L(a1,b1,h,a1-dy*r/m,b1+dx*r/m,h+.36*r,.025,tile);
   }
  }
  if(Math.abs(w-d)>.01)L(...q[0],...q[2],.085,tile)
 }
 // Boundary follows the tapered drawing, without inferring an exact cadastral area.
 quad([[.4,2.3],[26.9,1.1],[26.5,88.1],[6.5,88.7]],0,'#b4bd83');
 path(.4,.96,27,-.23,2.5,'#c7c1af',.012);path(-1,1,5.23,89,2.44,'#c7c1af',.011);
 function hedge(x,y,a,b,gate=false){
   let count=Math.ceil(Math.hypot(a-x,b-y)/1.82);
   for(let i=0;i<count;i++){
    let u=x+(a-x)*(i+.5)/count,v=y+(b-y)*(i+.5)/count;
    if(gate&&v>50.6&&v<54.5)continue;
    B(u-.39,v-1.01,.003,.78,2.02,.92,'#69764b');
    S(u,v,.94,.57,1.31,.41+(i%4)*.073,['#729056','#7d925e','#788559'][i%3]);
   }
 }
 hedge(.87,3.35,6.8,87.5,true);hedge(26.47,2.3,26.06,87);
 B(6.6,87.7,0,19.7,.55,1.28,'#778853'); B(.87,2.22,0,20.5,.57,1.02,'#6d814b');B(25.15,1.83,0,1.53,.61,1.12,'#708353');
 for(let i of [21.37,25.15])B(i-.17,1.43,.01,.34,.47,1.89,white);
 for(let i of [50.52,54.48])B(3.77,i-.15,.01,.47,.3,1.88,white);
 for(let i=0;i<20;i++){B(21.54+i*.172,1.56,0,.135,.11,1.59,teak);B(3.87,50.7+i*.184,0,.12,.143,1.58,teak)}
 function tree(x,y,r){
   L(x,y,0,x+.07,y,r*1.75,.102*r,teak);
   for(let i=0;i<4;i++){
    let a=i*1.57+y,b=x+Math.sin(a)*r*.44,c=y+Math.cos(a)*r*.44;
    L(x,y,.8*r,b,c,1.61*r,.068*r,teak);
    S(b,c,r*(1.71+i*.11),r*.76,r*.76,r*.82,['#788847','#829755','#798751','#96a363'][i]);
   }
 }
 for(const a of [[9.8,84.3,1.8],[15.7,83.6,1.5],[20.5,84.8,1.76],[8.5,57.6,1.2],[15.9,56.1,1.6],[6.3,45.5,2],[5.2,36.8,1.4],[6,19.2,1.67],[3.6,11,1.23],[8.9,9.8,1.7],[17.2,6.9,1.91],[5.4,5.3,1.44],[6,14.9,1.4]])tree(...a);
 path(23.3,1.12,23.1,44.5,3.85,'#dcd0b6');
 B(20.45,29.24,.006,2.4,4.27,.039,'#dccdb4');
 if(proposed){
   for(let i=0;i<3;i++){B(8+i*2.35,78,.02,1.52,3.07,.38,cedar); B(8.09+i*2.35,78.1,.4,1.34,2.87,.02,'#80513b');for(let j=0;j<4;j++) S(8.74+i*2.35,78.55+j*.62,.58,.54,.35,.3,sage)}
   B(6.8,62.4,.01,12.5,6,.05,'#e1d3b9');path(3.8,52.5,5,52.5,3.5,putty);
   for(let i=0;i<24;i++){
    function bend(j,r){let f=(j/24-1)*Math.PI/2;return [4.9+r*Math.cos(f),59.5+r*Math.sin(f)]}
    quad([bend(i,8.75),bend(i+1,8.75),bend(i+1,5.25),bend(i,5.25)],.047,putty)
   }
   path(11.9,59.5,11.9,62.42,3.5,putty);
   B(11.06,63.4,.061,2.72,5,.029,'#e9dfcf');
   for(let [x,y,a,b] of [[19,72.9,23.6,72.9],[23.6,72.9,23.6,49.5],[23.6,49.5,22.2,49.5],[23.6,53.8,9.1,53.8],[9.1,53.8,9.1,32.2],[9.1,32.2,14.5,32.2]])path(x,y,a,b,1,'#e4d8c0',.079);
 }
 function shell(x,y,w,d,clad=white){
  B(x,y,.025,w,d,.18,putty);
  B(x,y+d-.17,.205,w,.17,H-.205,clad);
  B(x,y,.205,.17,d-.17,H-.205,clad);B(x+w-.17,y,.205,.17,d-.17,H-.205,clad)
 }
 function wallX(x,y,w,c=wall){B(x,y,.21,w,.12,H-.21,c)}
 function wallY(x,y,d,c=wall){B(x,y,.21,.12,d,H-.21,c)}
 function pane(x,y,w,low=.84,d=.08){
  B(x,y,low,w,d,(roof?2.45:1.04)-low,sea);
  for(let u=0;u<=w+.01;u+=w/Math.ceil(w/1.12))B(x+u-.028,y-.025,low,.056,d+.05,(roof?2.48:1.07)-low,slate);
  B(x-.035,y-.05,low-.04,w+.07,d+.1,.054,putty)
 }
 function chair(x,y,z,c){B(x,y,z,.48,.48,.41,c);B(x,y+.4,z+.41,.48,.08,.42,c)}
 function desk(x,y,w=1.6){
  B(x,y,.21,w,.8,.71,oak);B(x+w*.5-.13,y+.45,.92,.26,.1,.24,slate);
  B(x+w*.5-.32,y+.46,1.08,.64,.055,.38,slate);B(x+w*.5-.29,y+.45,1.12,.58,.012,.31,sea);
  B(x+w*.5-.22,y+.14,.925,.44,.17,.02,white);chair(x+w*.5-.24,y-.65,.205,slate)
 }
 // Existing rear store. Its east door faces the garden access.
 shell(14.2,47.4,8,5);
 wallX(14.2,47.4,8);pane(15.1,47.34,2.05);
 if(roof){B(22.21,48.6,.21,.043,1.78,2.2,sage);roofHip(14.2,47.4,8,5,3.19)}
 else if(proposed){
  B(16.4,51.42,.21,3.6,.8,.88,oak);B(16.4,52.13,1.1,3.6,.09,.75,slate);
  for(let i of [14.45,20.1])B(i,51.49,.21,1.86,.72,1.53,sage);
  B(17.2,49.47,.21,2,1,.81,teak);B(17.17,49.44,1.02,2.06,1.06,.08,oak);
  B(14.7,47.61,.21,2.95,.72,.74,teak);B(15,47.67,.95,.5,.5,.6,slate);B(15.05,48.17,1,.4,.02,.44,sea)
 }
 if(proposed){
  const x=long?16.6:17.6,y=long?73.8:74.3,w=long?8:6,d=long?5:4,n=x+w-.18,m=y+d-.18;
  shell(x,y,w,d,cedar);pane(x+.12,y,w-.24,.255,.16);
  if(roof){
   B(x-.33,y-.7,3.09,w+.66,d+.94,.23,slate);
   for(let i=0;i<12;i++)B(x+i*w/12,y-.6,3.32,.055,d+.69,.03,'#57625f');
   for(let i of [x+.19,x+w-.27])B(i,y-.49,.04,.11,.11,3.08,teak)
  }else{
   const wc=long?2.1:1.61,span=long?1.6:1.23;
   for(let i=0;i<3;i++)desk(x+.29+i*(span+.05),m-.81,span);
   wallY(n-wc-.12,m-wc,wc);wallX(n-wc-.12,m-wc,wc-.81);
   S(n-.54,m-.54,.48,.28,.4,.23,white);B(n-wc+.1,m-.6,.21,.56,.52,.73,white);
   B(n-wc,m-wc-.62,.21,wc,.62,.87,oak);B(n-wc,m-wc-.62,1.08,wc,.62,.058,putty);
   B(n-.8,m-wc-.55,1.14,.66,.42,.02,sea);
   if(long){S(x+3.45,y+1.24,.96,.52,.52,.079,oak);L(x+3.45,y+1.24,.24,x+3.45,y+1.24,.95,.077,slate);chair(x+2.35,y+1,.21,sage);chair(x+4.07,y+1,.21,sage)}
  }
  B(x+.09,y-.95,.02,w-.18,.95,.14,teak);
  // Dedicated décor unit opens towards the loading court.
  const metal='#576a5e';
  B(11.2,68.4,.025,2.44,6.06,.19,metal);
  for(let i of [11.2,13.55])B(i,68.4,.215,.09,6.06,roof?2.4:.75,metal);
  B(11.2,74.37,.215,2.44,.09,roof?2.4:.75,metal);
  if(roof){B(11.2,68.4,2.55,2.44,6.06,.1,metal);for(let i=0;i<20;i++)B(11.2,68.46+i*.3,2.65,2.44,.056,.03,'#81917e')}
  else for(let j=0;j<6;j++)for(let i of [11.32,13.07])B(i,68.72+j*.92,.215,i<12?.65:.43,.84,.64+(j%3)*.17,j%2?oak:putty);
  for(let i of [11.2,13.57])B(i,67.18,.18,.07,1.22,roof?2.43:.71,metal)
 }
 // House matches house-move.svg at 100 drawing units per metre.
 shell(10.85,32.4,9.6,14.6);
 wallX(10.85,32.4,3.05);wallX(14.86,32.4,5.59);
 pane(11.13,32.29,2.52,.32);pane(16.52,32.29,2.57);
 for(let y of [33.3,36.56,40.86,44.55])for(let x of [10.77,20.45]){
  B(x,y,.91,.08,1.43,roof?1.52:.17,sea);B(x-.04,y-.04,.87,.16,1.51,.05,white);
  if(roof)B(x-.02,y+.68,.92,.13,.06,1.52,slate)
 }
 if(roof){
  pane(13,46.98,1.66);pane(17.2,46.98,1.66);
  roofHip(10.85,32.4,9.6,14.6,3.22);
  B(19.32,34.21,3.34,.68,.67,1.4,white);B(19.23,34.12,4.74,.86,.85,.14,tile)
 }else{
  wallX(11.02,43.56,3.55);wallX(15.47,43.56,.19);wallY(15.58,43.56,3.27);
  wallX(16.79,43.25,3.49);wallY(16.79,40.75,1.2);wallY(16.79,42.85,.5);
  wallX(15.6,40.75,4.67);wallX(11.02,40.28,3.36);wallX(11.02,36.94,3.36);
  for(let [y,d] of [[37,.29],[38.17,2.41],[41.49,2.1]])wallY(14.3,y,d);
  wallY(15.58,32.56,3.67);wallY(15.58,37.53,3.22);wallX(11.02,35.55,3.05);wallX(15.14,35.55,.44);
  wallX(15.66,37.86,.42);wallX(19.68,37.86,.6);
  if(!variant)wallX(17.73,37.86,.37,cedar);
  function bed(x,y,w,c){B(x,y,.22,w,1.98,.37,teak);B(x,y,.59,w,1.98,.21,white);B(x,y,.81,w,1.37,.064,c);S(x+w*.5,y+1.67,.87,w*.39,.2,.1,white)}
  bed(17,44.72,1.75,sage);B(19.58,43.58,.22,.59,2.96,1.15,oak);
  bed(11.41,41.4,.91,cedar);bed(12.88,41.4,.91,cedar);
  if(proposed){
   B(11.42,44.57,.21,.82,1.42,.49,oak);B(11.48,44.63,.7,.7,1.3,.09,white);
   for(let j=0;j<10;j++)B(12.18,44.61+j*.144,.78,.05,.05,.37,teak);
   B(12.18,44.59,1.13,.052,1.4,.06,teak);S(14.69,46.06,.54,.48,.44,.41,sage);
   B(13.45,44,.21,1.76,.49,.79,oak);
   desk(11.1,39.36,1.45);desk(12.63,39.36,1.45);
  }else {for(let x of [11.36,12.76,14.24])bed(x,44.73,.91,putty);bed(11.48,38.17,1.38,sage)}
  B(16.93,40.89,.216,3.3,2.32,.022,'#aec9c7');B(19.27,40.92,.24,.92,2.27,.1,white);B(19.26,41.86,.34,.05,1.3,.82,sea);
  B(17.28,42.62,.24,1.55,.54,.74,oak);S(18,42.87,.99,.42,.21,.08,white);S(18.64,41.38,.46,.32,.38,.27,white);
  for(let [x,y,w,d] of [[15.75,40.06,4.45,.63],[19.63,38.06,.6,2],[16.18,38.03,1.65,.71]]){
   B(x,y,.21,w,d,.83,sage);B(x,y,1.04,w,d,.075,putty)
  }
  B(16.41,40.13,1.12,.73,.47,.02,sea);B(18.75,40.13,1.12,.6,.47,.02,slate);
  B(17.32,36.11,.22,1.94,.83,.76,oak);for(let y of [35.52,37.05])for(let x of [17.6,18.48])chair(x,y,.21,teak);
  B(16.3,32.98,.21,3.21,2.43,.04,'#c0987a');B(16.25,33.08,.25,.83,2.31,.48,white);B(16.19,33.08,.73,.22,2.31,.37,putty);
  B(17.08,33.07,.25,1.23,.84,.48,white);S(18.3,34.56,.54,.71,.44,.24,teak);B(19.71,33.67,.22,.54,1.41,.84,putty);B(19.68,34,.22,.03,.77,.62,slate);
  B(11.5,33.42,.22,.9,1.8,.47,sage);S(13.31,34.15,.54,.48,.48,.2,oak);
 }
 // Terrace, ancillary prep area and swimming pool.
 B(5.5,24.4,.011,16,8,.084,proposed?'#e7d5b9':'#ceb397');
 B(18.3,26.4,.096,2.7,4.2,2.34,white);
 if(roof)roofHip(18.3,26.4,2.7,4.2,2.5);
 B(18.25,27,.1,.049,1.12,2.1,sage);B(18.38,25.72,.1,2.53,.61,.93,oak);B(18.34,25.7,1.03,2.59,.66,.07,white);
 B(8.8,13.3,.01,11.1,11.1,.09,putty);B(12.3,14.8,.1,5,7.8,.012,blue);
 for(let x of [12.1,17.3])B(x,14.6,.105,.2,8.2,.06,white);
 for(let y of [14.6,22.6])B(12.3,y,.104,5,.2,.06,white);
 for(let i=0;i<32;i++){let x=12.6+i*.71%4.03,y=15.04+i*1.1%7.21;L(x,y,.118,x+.39,y+.034,.118,.016,'#90d4c6')}
 for(let i=0;i<3;i++)S(12.31,21.27,.12+i*.018,1.28-.29*i,1.28-.29*i,.017,['#6ec0b6','#87ccc5','#a4ded2'][i]);
 if(proposed){
  for(let y of [15.65,17.04,18.71,20.1]){B(17.8,y,.1,1.86,.73,.29,oak);B(17.8,y,.39,1.86,.73,.12,white);B(19.24,y,.51,.36,.73,.16,sage)}
  for(let x of [13.44,17.59])for(let y of [25.68,30.36])B(x,y,.09,.19,.19,2.83,teak);
  for(let x of [13.44,17.59])B(x,25.59,2.88,.19,5.05,.17,teak);
  if(roof)for(let i=0;i<17;i++)B(13.29,25.52+.31*i,3.01,4.61,.14,.17,oak);
  B(15,26.73,.1,1.15,2.9,.76,oak);for(let i=0;i<3;i++)for(let x of [14.29,16.33])chair(x,26.98+i*.89,.1,sage);
  for(let y of [26.11,29.83])chair(15.34,y,.1,sage);
  B(8.83,28.065,.16,1.14,.67,.91,slate);for(let i=0;i<11;i++)B(8.89+i*.101,28.095,1.071,.041,.6,.04,'#909695');
  B(8.83,28.685,1.07,1.14,.05,.47,slate);
 }
}
