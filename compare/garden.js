function garden(proposed, poolY) {
  const edge=[[0,0,0],[36.72,0,0],[35.8,114.6,0],[-1.3,114.3,0]];
  face(edge,'#bbc28f');
  const pt=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const height=(p,z)=>[p[0],p[1],z];
  function wall(a,b,h){
    const l=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const inner=p=>[p[0]-.22*(b[1]-a[1])/l,p[1]+.22*(b[0]-a[0])/l,0];
    const c=inner(b),d=inner(a);
    face([a,b,height(b,h),height(a,h)],'#d6c6ab');
    face([c,d,height(d,h),height(c,h)],'#deceb4');
    face([a,b,c,d].map(p=>height(p,h)),'#fff2dc');
  }
  const right=pt(edge[2],edge[3],(35.8-17.35)/37.1);
  const left=pt(edge[2],edge[3],(35.8-12.25)/37.1);
  wall(edge[0],edge[1],.62);wall(edge[1],edge[2],.78);
  wall(edge[2],right,1.08);wall(left,edge[3],1.08);wall(edge[3],edge[0],.78);
  for(const [x,y] of [left,right])box(x-.22,y-.35,0,.44,.44,1.94,'#ece1cf');
  for(let i=0;i<6;i++)box(12.45,114.28,.08+.26*i,4.7,.1,.2,'#645340');
  // Deterministic silhouettes, so toggling the proposal preserves every existing tree.
  let seed=5477;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const wood='#795d45', needles=['#4a6446','#627a48','#788a4d','#546e48'];
  function pine(x,y,h,r){
    const tx=x+rand()-.5,ty=y+rand()-.5;
    beam(x,y,0,tx,ty,h*.73,.32,wood);
    sphere(tx,ty,h,r*.76,r*.79,r*.35,'#69814b');
    for(let i=0;i<5;i++){
      const a=i*1.257+tx,dx=Math.cos(a)*r*.58,dy=Math.sin(a)*r*.58;
      if(i%2===0)beam(tx,ty,h*.64,tx+dx,ty+dy,h-.7,.15,wood);
      sphere(tx+dx,ty+dy,h-.65+rand()*.65,r*.58,r*.55,r*(.27+rand()*.08),needles[(i+Math.floor(h))%4]);
    }
  }
  [[6.5,53,8.2,5],[14.5,51.2,8.9,5.1],[20.7,55.8,7.2,4.2],
   [9.6,59.7,10.6,6.1],[5,65,7,4.1],[15.4,65,9.3,4.9],[20.7,62.2,8.6,4.4]].forEach(p=>pine(...p));
  function olive(x,y,r,citrus=false){
    const z=1.05+r*.88;
    beam(x,y,0,x-.2,y+.08,z,.155,wood);
    sphere(x-.35*r,y,z,r*.84,r,r*.79,citrus?'#567449':'#83926a');
    sphere(x+.42*r,y+.27*r,z+.18,r*.8,r*.8,r*.75,citrus?'#698848':'#9ba87d');
    sphere(x+.22*r,y-.38*r,z+.2,r*.76,r*.78,r*.78,citrus?'#648043':'#8c9969');
  }
  for(const [x,y] of [[4,15],[3.3,24],[6.8,39],[32.6,19],[32.8,51],[32.1,69],[3,110]])
    olive(x,y,1.65+rand()*.7);
  for(const [x,y] of [[2.3,32],[2.5,35],[33.5,24],[34.6,32.8],[34.6,35.9],[9.8,112],[19.9,112],[22.7,112],[2,83],[2,86]]){
    const h=4.8+rand()*2.2;
    beam(x,y,0,x,y,1.7,.1,wood);
    sphere(x,y,.6+h/2,.67,.67,h/2,'#3f5b46');
  }
  for(let i=0;i<30;i++){
    const y=2+i*3.76;
    for(const x of [1.32-y*.011,35.47-y*.008]){
      const r=.54+rand()*.43;
      sphere(x,y,r*.54,r,r*1.5,r,i%3?'#8f9e6d':'#6f8759');
    }
  }
  if(!proposed)return;
  // A ribbon around the measured-plan Bézier centreline.
  function ribbon(points,w,z,col){
    const edges=points.map(([x,y],i)=>{
      const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
      const dx=b[0]-a[0],dy=b[1]-a[1],s=w/(2*Math.hypot(dx,dy));
      return [[x+s*dy,y-s*dx,z],[x-s*dy,y+s*dx,z]];
    });
    for(let i=1;i<edges.length;i++){
      const [a,b]=edges[i-1],[c,d]=edges[i];
      face([a,c,d,b],col);
    }
  }
  function curve(path,n,...controls){
    const p=[path[path.length-1],...controls];
    for(let i=1;i<=n;i++){
      let row=p;
      while(row.length>1)row=row.slice(1).map((b,j)=>pt(row[j],b,i/n));
      path.push(row[0]);
    }
  }
  const path=[[14.82,114.25]];
  curve(path,4,[13,108],[13,102]);path.push([13,83]);
  curve(path,4,[13,78],[16,76]);curve(path,5,[20,73],[24.7,71.8],[26.9,68]);
  curve(path,4,[30,64],[30,59]);path.push([30,42]);
  const gravel='#decaa6';
  ribbon(path,3.65,.042,gravel);
  box(3.8,103.2,0,8.2,5.7,.058,gravel);
  box(7.5,74.1,0,5.9,6.5,.058,gravel);
  box(27.9,37.5,0,5.9,9.4,.058,gravel);
  for(const [x,y] of [[6.5,103.4],[9.2,103.4],[30.85,37.8]])box(x,y,.059,.11,5.2,.015,'#fef5df');
  const walk=[[28.4,42.9]];
  curve(walk,6,[22.5,43.2],[21,39.4]);
  ribbon(walk,1.25,.075,'#ebe0c6');
  box(9.3,94.9,0,2.1,1.45,.058,'#ebe0c6');
  for(const x of [5,10.4,15.8,21.2,26.6,32])for(const y of [3.4,9.2])
    olive(x,y,1.55+rand()*.56,y<5);
  for(const y of [79,85.2,91.4,97.6,103.8])olive(17.6,y,1.35+rand()*.3);
  box(20,76,0,14,33,.03,'#a6b96f');
  for(let i=0;i<4;i++)box(23+2*i,92,.03,2,14,.018,i%2?'#8ba858':'#97ae60');
  const oval=(x,y,z,rx,ry,c)=>face(Array.from({length:18},(_,i)=>{
    const a=2*Math.PI*i/18;
    return [x+rx*Math.cos(a)-.45*Math.sin(a),y+ry*Math.sin(a),z];
  }),c);
  oval(27,85,.057,4.05,5.43,'#789b54');oval(27,85,.068,3.64,5.18,'#658c51');
  for(const y of [94,99,104])box(26.1,y-.52,.05,1.8,1.04,.02,'#486839');
  for(const [x,y] of [[27,89],[24.8,85.9],[29,83.8],[26.2,81.6]]){
    box(x-.04,y-.04,.07,.08,.08,1.69,'#fff9e6');
    face([[x,y,1.24],[x+.72,y+.14,1.57],[x,y,1.76]],'#c55239');
  }
}
