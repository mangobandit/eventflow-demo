/* Metric orthographic model viewer. No network access or GPU dependency.
   x east, y north, z up. Geometry functions accept #rrggbb. */
'use strict';
const mesh3D = [];
function unit(v){let l=Math.hypot(...v)||1;return v.map(q=>q/l)}
function cross([x,y,z],[a,b,c]){return [y*c-z*b,z*a-x*c,x*b-y*a]}
function sub(a,b){return a.map((q,i)=>q-b[i])}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function face(p,color) {
 const n=unit(cross(sub(p[1],p[0]),sub(p[2],p[0]))),t=parseInt(color.slice(1),16);
 for(let i=1;i<p.length-1;i++)mesh3D.push({p:[p[0],p[i],p[i+1]],n,t});
}
function box(x,y,z,w,d,h,c){
 const a=[[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],b=a.map(p=>[p[0],p[1],z+h]);
 face(b,c); for(let i=0;i<4;i++){let j=(i+1)%4;face([a[i],a[j],b[j],b[i]],c)}
 face(a.reverse(),c)
}
function sphere(x,y,z,rx,ry,rz,c){
 let a;const count=9;
 for(let j=0;j<=5;j++){
  const phi=(j/5-.5)*Math.PI;
  const b=Array.from({length:count},(_,i)=>{let t=(i+j*.38)*Math.PI*2/count;return [x+rx*Math.cos(phi)*Math.cos(t),y+ry*Math.cos(phi)*Math.sin(t),z+rz*Math.sin(phi)]});
  if(a)for(let i=0;i<count;i++){let k=(i+1)%count;if(j!==1)face([a[i],a[k],b[i]],c);if(j!==5)face([b[i],a[k],b[k]],c)}
  a=b;
 }
}
function beam(x,y,z,X,Y,Z,r,c){
 let dir=unit([X-x,Y-y,Z-z]),u=unit(cross(dir,Math.abs(dir[2])<.9?[0,0,1]:[0,1,0])),v=cross(dir,u);
 let ring=(p)=>Array.from({length:6},(_,i)=>p.map((q,j)=>q+r*(Math.cos(i*Math.PI/3)*u[j]+Math.sin(i*Math.PI/3)*v[j])));
 let a=ring([x,y,z]),b=ring([X,Y,Z]);
 for(let i=0;i<6;i++)face([a[i],a[(i+1)%6],b[(i+1)%6],b[i]],c);
 face(b,c);face(a.reverse(),c)
}
function basis(az,el){
 const a=Math.sin(az),b=Math.cos(az),s=Math.sin(el),c=Math.cos(el);
 return [[b,a,0],[a*s,-b*s,-c],[a*c,-b*c,s]]
}
function drawTri(v,zbuf,ids,idx,w,h){
 let [x,y,z]=v[0],u=v[1][0]-x,b=v[1][1]-y,d=v[2][0]-x,e=v[2][1]-y,l=v[1][2]-z,m=v[2][2]-z,D=u*e-d*b;
 if(Math.abs(D)<.001)return;
 let x0=Math.max(0,Math.ceil(Math.min(x,x+u,x+d))),x1=Math.min(w-1,Math.floor(Math.max(x,x+u,x+d))),
     y0=Math.max(0,Math.ceil(Math.min(y,y+b,y+e))),y1=Math.min(h-1,Math.floor(Math.max(y,y+b,y+e)));
 if(x1<x0||y1<y0)return;
 let ax=e/D,ay=-d/D,bx=-b/D,by=u/D;
 for(let j=y0;j<=y1;j++){
  let a=ax*(x0-x)+ay*(j-y),q=bx*(x0-x)+by*(j-y);
  for(let i=x0,k=w*j+x0;i<=x1;i++,k++,a+=ax,q+=bx){
   if(a<-.00001||q<-.00001||a+q>1.00001)continue;
   let t=z+a*l+q*m;
   if(t>=zbuf[k]){zbuf[k]=t;if(ids)ids[k]=idx}
  }
 }
}
function modelViewer(canvas,build,change=()=>{}){
 let ctx=canvas.getContext('2d'),cam={x:0,y:0,z:0,az:.6,el:.72,scale:12},light=basis(-.7,.8),pending=0,settle,shadow,sc,cen,rendering=false;
 const N=1536,shade=new Float32Array(N*N);
 function project(p,axes,offset,s,w,h){const r=sub(p,offset);return [dot(r,axes[0])*s+w/2,dot(r,axes[1])*s+h/2,dot(r,axes[2])]}
 function world(p){return project(p,basis(cam.az,cam.el),[cam.x,cam.y,cam.z],cam.scale,canvas.clientWidth,canvas.clientHeight)}
 function shadows(){
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  for(let f of mesh3D)for(let p of f.p)for(let j=0;j<3;j++){min[j]=Math.min(p[j],min[j]);max[j]=Math.max(p[j],max[j])}
  cen=min.map((x,j)=>(x+max[j])/2);sc=(N-8)/Math.max(.5,Math.hypot(...sub(max,min))); shade.fill(-Infinity);
  for(let f of mesh3D){
   let a=dot(f.n,light[2]);
   f.bright=.77+.13*f.n[2]+.16*Math.max(0,a);
   f.bias=.015+Math.min(1.6,1.66/Math.max(.018,Math.abs(a))/sc);
   drawTri(f.p.map(p=>project(p,light,cen,sc,N,N)),shade,null,0,N,N)
  }
  shadow=true
 }
 function raster(fast){
  if(!canvas.clientWidth||!canvas.clientHeight)return;
  if(!shadow)shadows();
  let W=canvas.clientWidth,H=canvas.clientHeight,ratio=Math.min(fast?.84:Math.max(1.45,devicePixelRatio||1),Math.sqrt((fast?330000:2300000)/(W*H))),
  w=Math.max(1,Math.round(W*ratio)),h=Math.max(1,Math.round(H*ratio)),axes=basis(cam.az,cam.el),offset=[cam.x,cam.y,cam.z],s=cam.scale*ratio;
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  let img=ctx.createImageData(w,h),out=img.data,zbuf=new Float32Array(w*h),ids=new Int32Array(w*h);zbuf.fill(-Infinity);
  for(let k=0;k<mesh3D.length;k++){
   let f=mesh3D[k];drawTri(f.p.map(p=>project(p,axes,offset,s,w,h)),zbuf,ids,k,w,h)
  }
  const M=light.map(a=>[dot(a,axes[0])/s,dot(a,axes[1])/s,dot(a,axes[2]),dot(a,sub(offset,cen))]);
  const [A,B,C]=M;
  for(let y=0,k=0;y<h;y++){
   let v=y-h/2,aa=A[3]+A[1]*v,bb=B[3]+B[1]*v,cc=C[3]+C[1]*v;
   for(let x=0;x<w;x++,k++){
    let z=zbuf[k];if(z===-Infinity)continue;
    let u=x-w/2,f=mesh3D[ids[k]],i=Math.round((aa+A[0]*u+A[2]*z)*sc+N/2),j=Math.round((bb+B[0]*u+B[2]*z)*sc+N/2),dz=cc+C[0]*u+C[2]*z+f.bias,q=i+j*N;
    let sh=(shade[q]>dz)*2+(shade[q+1]>dz)+(shade[q-1]>dz)+(shade[q+N]>dz)+(shade[q-N]>dz);
    let g=f.bright+(((x*13+y*23+x*y*77)%41)-20)*.00072;
    let k4=k*4;
    out[k4]=(f.t>>16)*g*(1-.043*sh);out[k4+1]=(f.t>>8&255)*g*(1-.037*sh);out[k4+2]=(f.t&255)*g*(1-.022*sh);out[k4+3]=255;
   }
  }
  ctx.putImageData(img,0,0);change(cam,world);
 }
 function draw(quick=false){if(pending)cancelAnimationFrame(pending);clearTimeout(settle);pending=requestAnimationFrame(()=>{pending=0;raster(quick)});if(quick)settle=setTimeout(()=>draw(),135)}
 function rebuild(){mesh3D.length=0;build();shadow=false;draw()}
 function sun(az,el){light=basis(az,el);shadow=false;draw()}
 function camera(next){Object.assign(cam,next);draw()}
 function zoom(f){cam.scale=Math.max(1.3,Math.min(250,cam.scale*f));draw(true)}
 const ptr=new Map();
 function distance(){let [a,b]=ptr.values();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY})};
 canvas.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p)return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y,old=distance();p.x=e.clientX;p.y=e.clientY;
  if(ptr.size>1&&old>0)zoom(distance()/old);
  else if(e.shiftKey||e.buttons===2||cam.pan){
   let dxm=dx/cam.scale,dym=dy/cam.scale/Math.sin(cam.el);
   cam.x-=Math.cos(cam.az)*dxm+Math.sin(cam.az)*dym;cam.y-=Math.sin(cam.az)*dxm-Math.cos(cam.az)*dym;
  }else{cam.az-=dx*.008;cam.el=Math.min(Math.PI/2,Math.max(.13,cam.el+dy*.006))}
  draw(true)
 };
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>ptr.delete(e.pointerId);
 canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0011))};
 canvas.onkeydown=e=>{if(e.key==='+'||e.key==='=')zoom(1.2);else if(e.key==='-')zoom(1/1.2);else if(e.key.startsWith('Arrow')){cam.az+=e.key==='ArrowRight'?.14:e.key==='ArrowLeft'?-.14:0;cam.el=Math.min(Math.PI/2,Math.max(.13,cam.el+(e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0)));draw()}else return;e.preventDefault()};
 rebuild();return {cam,world,draw,rebuild,camera,zoom,sun}
}
