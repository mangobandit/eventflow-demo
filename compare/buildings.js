function buildings(proposed,roof,poolY,finish){
  const plaster='#fff9ea', stone='#ded0b7', wood='#986442', oak='#ce9c65', ink='#3c4846',
        glass='#739497', cloth='#faf3e6', sage='#839576', clay='#b86b48', tile=finish||clay;
  function tint(c,q){
    if(c.length===4)c='#'+c.slice(1).split('').map(a=>a+a).join('');
    return '#'+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(c.slice(i,i+2),16)*q)).toString(16).padStart(2,'0')).join('');
  }
  function hip(x,y,a,b,z,r,col){
    const d=(b-y)/2,m=y+d,L=x+d,R=a-d;
    box(x,y,z-.13,a-x,b-y,.13,tint(col,.72));
    const sw=[x,y,z], se=[a,y,z], ne=[a,b,z], nw=[x,b,z], l=[L,m,z+r], h=[R,m,z+r];
    face(R-L>.001?[sw,se,h,l]:[sw,se,l],col); face([se,ne,h],tint(col,.98));face(R-L>.001?[ne,nw,l,h]:[ne,nw,l],col);face([nw,sw,l],tint(col,.95));
    const seam=tint(col,1.14);
    for(const [u,v] of [[sw,l],[nw,l],[se,h],[ne,h],[l,h]])if(u[0]!==v[0]||u[1]!==v[1])beam(...u,...v,.084,seam);
    const groove=tint(col,.87),n=Math.ceil(d/.42);
    for(let i=1;i<n;i++){
      const t=i/n,s=d*t,k=z+r*t;
      beam(x+s,y+s,k,a-s,y+s,k,.018,groove);
      beam(x+s,b-s,k,a-s,b-s,k,.018,groove);
      beam(x+s,y+s,k,x+s,b-s,k,.018,groove);
      beam(a-s,y+s,k,a-s,b-s,k,.018,groove);
    }
    for(let i=x+.29;i<a;i+=.29){
      const f=Math.min(i-x,a-i,d);
      beam(i,y,z,i,y+f,z+r*f/d,.021,seam);beam(i,b,z,i,b-f,z+r*f/d,.021,seam);
    }
    for(let j=y+.29;j<b;j+=.29){
      const f=Math.min(j-y,b-j);
      beam(x,j,z,x+f,j,z+r*f/d,.021,seam);beam(a,j,z,a-f,j,z+r*f/d,.021,seam);
    }
  }
  // X and Y coordinates refer to the outside of the mapped outline, simplified at the corners.
  box(11.6,29.1,.015,15.65,9.9,.215,stone);
  box(11.73,29.23,.23,11.19,9.64,.025,'#e3c8a9');
  box(22.92,32.53,.23,4.2,6.34,.025,'#e3c8a9');
  const top=roof?3.14:1.15;
  function wall(v,p,lo,hi,open=[],w=.22){
    function run(i,j,z,k,c){
      if(j-i<=.001||Math.min(k,top)<=z)return;
      if(v)box(p-w/2,i,z,w,j-i,Math.min(k,top)-z,c);
      else box(i,p-w/2,z,j-i,w,Math.min(k,top)-z,c);
    }
    let prev=lo;
    for(const [i,j,kind] of open){
      run(prev,i,.23,top,plaster);
      run(i,j,2.54,top,plaster);
      if(kind!=='door'){
        const s=kind==='slide'?.26:1.01;
        run(i,j,.23,s,plaster);run(i,j,s,s+.055,stone);run(i,j,s+.055,2.5,glass);
        for(let l of [i,(i+j)/2-.025,j-.055])run(l,l+.055,s,2.54,ink);
        const q=p+(p<20||p===29.21||p===32.61?-1:1)*(w/2+.011);
        if(roof){
          for(let l of [i+.02,(i+j)/2,j-.02])v?beam(q,l,s,q,l,2.54,.034,ink):beam(l,q,s,l,q,2.54,.034,ink);
          for(let l of [s+.03,2.52])v?beam(q,i,l,q,j,l,.033,ink):beam(i,q,l,j,q,l,.033,ink);
        }
      }
      prev=j;
    }
    run(prev,hi,.23,top,plaster);
  }
  wall(false,29.21,11.6,23,[[12.85,14.4],[16.45,17.92],[19.85,21.88]]);
  wall(false,38.89,11.6,27.25,[[12.25,13.16],[15,17.3],[19.22,20.36,'slide'],[21.1,22.55],[23.74,25.9]]);
  wall(true,11.71,29.32,38.78,[[30.83,32.09],[36.53,37.34]]);
  wall(true,22.89,29.32,32.5,[[29.93,31.89,'slide']]);
  wall(false,32.61,22.78,27.25,[[23.39,25.54,'slide']]);
  wall(true,27.14,32.72,38.78,[[33.47,34.45],[37,38.12]]);
  for(let i of [23.19,25.05,27.01]){
    box(i-.18,29.16,.22,.36,.38,.35,stone);
    box(i-.122,29.23,.57,.244,.24,top-.57,plaster);
  }
  if(roof){
    box(22.87,29.19,2.81,4.38,.29,.34,plaster);
    box(26.9,29.25,2.81,.32,3.3,.34,plaster);
    hip(11.29,28.76,27.56,39.34,3.22,1.82,tile);
    box(25.71,35.22,3.27,.83,.65,1.45,plaster);
    box(25.62,35.13,4.72,1.01,.83,.13,tint(tile,.8));
    box(25.78,35.29,4.85,.69,.51,.21,ink);
    box(25.62,35.13,5.06,1.01,.83,.12,tile);
  } else {
    wall(false,33.3,11.82,18.75,[[14.28,15.22,'door'],[17.45,18.39,'door']],.13);
    wall(false,34.55,11.82,18.75,[[12.6,13.56,'door'],[17.36,18.3,'door']],.13);
    wall(true,15.58,29.32,33.24,[],.13);
    wall(true,13.95,34.61,38.78,[],.13);
    wall(true,18.75,29.32,38.78,[[33.23,34.62,'door']],.15);
    box(11.83,34.63,.26,2.05,4.14,.02,'#afc1bc');
    box(11.9,37.36,.28,1.94,1.36,.08,'#f3eee1');
    box(11.91,37.29,.28,1.16,.06,.86,'#91abaa');
    box(11.87,35,.28,.59,1.36,.67,oak);box(11.86,34.98,.95,.62,1.4,.06,cloth);
    sphere(12.16,35.69,1.02,.21,.33,.06,glass);
    sphere(13.45,36.57,.5,.3,.38,.22,plaster);
    function bed(x,y,color){
      box(x-.39,y-.37,.26,2.47,2.68,.036,'#cfb596');
      box(x,y,.30,1.69,2.06,.31,wood);box(x,y,.61,1.69,2.05,.21,cloth);
      box(x-.025,y-.025,.82,1.74,1.32,.08,color);
      box(x-.045,y+2.01,.31,1.78,.09,.75,oak);
      for(let dx of [.42,1.26])sphere(x+dx,y+1.71,.85,.39,.244,.106,plaster);
      for(let dx of [-.56,1.81]){
        box(x+dx,y+1.5,.265,.47,.47,.47,oak);sphere(x+dx+.234,y+1.74,.87,.146,.146,.15,cloth);
      }
    }
    bed(12.61,31.04,sage);bed(15.15,36.57,'#9b6951');
    box(14.24,34.66,.26,2.52,.62,.86,oak);
    box(16.02,30.22,.26,2.15,2.16,.035,'#c7ab8e');
    box(15.77,30.21,.29,.88,1.43,.34,oak);box(15.82,30.27,.63,.77,1.31,.1,cloth);
    for(let j=0;j<9;j++)box(16.58,30.24+.16*j,.63,.055,.045,.36,wood);
    box(16.58,30.21,.98,.055,1.43,.05,wood);
    sphere(17.91,30.37,.6,.48,.46,.35,sage);box(16.01,32.60,.26,1.2,.52,.71,oak);
    for(let x of [18.85]){
      box(x,29.38,.26,.66,3.32,.81,oak);box(x-.015,29.37,1.07,.69,3.34,.055,cloth);
    }
    box(18.91,30.1,1.13,.53,.74,.02,ink);
    box(19.51,29.38,.26,3.2,.53,.81,oak);box(19.51,29.36,1.07,3.2,.56,.055,cloth);
    box(20.33,29.41,1.13,.74,.43,.025,glass);
    box(20.33,30.84,.26,.87,1.73,.85,wood);box(20.30,30.81,1.11,.93,1.79,.055,oak);
    box(22.6,34.32,.26,3.57,3.48,.038,'#c89e79');
    box(22.65,34.59,.30,.92,3.07,.39,cloth);box(22.57,34.59,.69,.29,3.07,.4,'#e2d4bd');
    box(23.57,36.73,.30,1.36,.93,.39,cloth);
    box(23.56,37.4,.69,1.37,.26,.39,'#e2d4bd');
    box(24.11,35.05,.30,1.1,1.19,.33,wood);sphere(24.57,35.66,.7,.24,.2,.08,sage);
    box(26.41,34.85,.26,.59,1.9,.91,stone);box(26.38,35.23,.26,.04,1.18,.68,ink);
    box(20.31,35.45,.26,1.03,1.99,.75,wood);
    for(let i of [19.67,21.50])for(let j of [35.55,36.34])box(i,j,.26,.48,.56,.58,sage);
    for(let j of [34.83,37.58])box(20.59,j,.26,.48,.48,.58,sage);
  }
  box(23.31,31.45,.24,2.04,.71,.46,'#dfc6a5');
  box(23.31,31.98,.7,2.04,.18,.42,cloth);
  box(23.68,30.35,.24,1.22,.63,.45,wood);
  // Pool, independent of the two alternative placements.
  const y=poolY-1.6;
  box(14.22,y-.71,.012,12.69,4.62,.084,'#d8c8a9');
  box(14.94,y,.097,11.24,3.2,.017,'#45afae');
  box(14.95,y+.05,.115,.47,3.1,.008,'#92d8c7');
  box(15.42,y+.05,.115,.48,3.1,.008,'#6dc8bd');
  for(let i=0;i<42;i++){
    let x=16+(i*2.15)%9.45,v=y+.17+(i*.821)%2.84;
    beam(x,v,.12,x+.11+(i%6)*.052,v+.025,.12,.011,i%3?'#8cd3c6':'#bdebe1');
  }
  for(let dx of [14.68,26.18])box(dx,y-.26,.098,.26,3.72,.05,plaster);
  for(let dy of [y-.26,y+3.2])box(14.94,dy,.098,11.24,.26,.05,plaster);
  box(10,22,.02,3,3,2.43,plaster);
  box(13.01,22.63,.05,.04,1.02,2.09,'#546a60');
  box(10.73,21.96,1.1,1.11,.06,.9,glass);
  if(roof)hip(9.86,21.86,13.14,25.14,2.51,.59,tile);
  if(!proposed)return;
  box(14.22,y-3.54,.01,12.69,2.84,.086,'#d8c8a9');
  for(let i of [16.05,17.45,21.35,22.75]){
    box(i,y-3.19,.10,.79,2,.22,wood);box(i+.03,y-2.54,.32,.73,1.31,.12,cloth);
    face([[i,y-3.19,.91],[i+.79,y-3.19,.91],[i+.79,y-2.54,.44],[i,y-2.54,.44]],cloth);
    box(i+.06,y-1.64,.446,.66,.29,.025,sage);
  }
  box(27.37,26.65,.018,5.35,5.75,.15,stone);
  for(let x of [27.67,32.20])for(let k of [26.91,31.89])box(x,k,.16,.22,.22,2.84,wood);
  for(let x of [27.65,32.17])box(x,26.78,2.93,.27,5.46,.21,wood);
  if(roof)for(let i=0;i<16;i++)box(27.52,26.78+i*.35,3.14,5.05,.117,.15,oak);
  box(29.48,27.93,.87,1.11,3.12,.105,oak);
  for(let x of [29.59,30.3])for(let k of [28.13,30.69])box(x,k,.16,.15,.16,.71,wood);
  for(let k of [28.34,29.25,30.16])for(let x of [28.83,30.73]){
    box(x,k,.16,.51,.51,.45,wood);box(x,k,.61,.51,.51,.077,cloth);
    box(x+(x<30?0:.43),k,.65,.08,.51,.42,wood);
  }
  for(let k of [27.32,31.16]){
    box(29.78,k,.16,.51,.51,.45,wood);box(29.78,k,.61,.51,.51,.077,cloth);
    box(29.78,k+(k<29?0:.43),.65,.51,.08,.42,wood);
  }
  for(let k of [28.55,29.46,30.37])for(let x of [29.69,30.37])sphere(x,k,.99,.14,.14,.025,cloth);
  box(33.67,23.1,.015,1.64,1.8,.083,stone);
  for(let a=0;a<6.2;a+=2.0944)beam(34.5+.35*Math.cos(a),24+.35*Math.sin(a),.1,34.5,24,.98,.041,ink);
  sphere(34.5,24,1.02,.46,.46,.31,'#293331');box(34.34,23.95,1.34,.32,.1,.07,ink);
}
