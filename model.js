(()=>{"use strict";
const models=new Map();
const pi=Math.PI,hex=c=>{let n=parseInt(c.replace("#",""),16);return [(n>>16)&255,(n>>8)&255,n&255]};
const mul=(a,k)=>a.map(x=>x*k),sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0),norm=a=>mul(a,1/(Math.hypot(...a)||1)),rotZ=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a),p[2]];
function mesh(name,mood){
 let key=name+":"+mood;if(models.has(key))return models.get(key);
 const a=window.LONE_DATA.cast[name],faces=[];
 function tri(v,c){let n=norm(cross(sub(v[1],v[0]),sub(v[2],v[0])));faces.push({v,n,c:hex(c)})}
 function ell(x,y,z,rx,ry,rz,c,angle=0,nu=16,nv=10,lo=0,hi=pi){
  nu=Math.max(8,Math.round(nu*.78));nv=Math.max(5,Math.round(nv*.8));let pts=[];for(let j=0;j<=nv;j++){let t=lo+(hi-lo)*j/nv;for(let i=0;i<=nu;i++){let u=i*2*pi/nu,p=rotZ([rx*Math.sin(t)*Math.cos(u),ry*Math.cos(t),rz*Math.sin(t)*Math.sin(u)],angle);pts.push([x+p[0],y+p[1],z+p[2]])}}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){let k=j*(nu+1)+i,v=[pts[k],pts[k+nu+1],pts[k+nu+2],pts[k+1]];tri([v[0],v[2],v[1]],c);tri([v[0],v[3],v[2]],c)}
 }
 function box(x,y,z,w,h,d,c){let v=[];for(let a of [-1,1])for(let b of [-1,1])for(let f of [-1,1])v.push([x+a*w/2,y+b*h/2,z+f*d/2]);for(let q of [[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]]){tri([v[q[0]],v[q[1]],v[q[2]]],c);tri([v[q[0]],v[q[2]],v[q[3]]],c)}}
 let long=["Mio","Sae","Yuna"].includes(name);
 // Hair, torso, neck, face and accessories are separate volumetric meshes.
 if(long){ell(-.79,1.23,-.25,.41,1.28,.51,a.hair,-.12,12,10);ell(.79,1.23,-.25,.41,1.28,.51,a.hair,.12,12,10)}
 ell(0,2.14,-.18,1.04,1.19,.82,a.hair,0,20,13);
 ell(0,.11,0,1.32,.82,.54,a.cloth,0,20,10);ell(-.92,.29,.02,.5,.66,.49,a.cloth,-.27,14,9);ell(.92,.29,.02,.5,.66,.49,a.cloth,.27,14,9);
 ell(0,.90,.02,.31,.43,.31,a.skin,0,14,8);ell(0,2.04,.11,.90,1.01,.79,a.skin,0,24,16);
 ell(-.88,2.02,.13,.13,.24,.14,a.skin,0,12,8);ell(.88,2.02,.13,.13,.24,.14,a.skin,0,12,8);
 // Upper hair cap follows the head volume, with asymmetric individual bangs.
 ell(0,2.15,.09,.96,1.02,.83,a.hair,0,24,10,0,1.28);
 const bangs=[[-.68,2.57,.56,.21,.66,.25,-.26],[-.40,2.69,.67,.23,.65,.24,-.24],[-.08,2.77,.72,.24,.58,.24,-.25],[.23,2.76,.7,.22,.55,.23,-.18],[.51,2.65,.65,.23,.62,.23,.28],[.72,2.49,.55,.18,.57,.21,.26]];
 bangs.forEach((v,i)=>ell(...v.slice(0,6),a.hair,v[6],12,8));
 ell(-.83,1.81,.29,.18,.70,.25,a.hair,-.16,12,8);ell(.83,1.81,.29,.18,.70,.25,a.hair,.16,12,8);
 let uneasy=mood==="uneasy",relieved=mood==="relieved";
 for(let side of [-1,1]){
  let x=side*.36,y=2.03,z=.83;
  ell(x,y,z,.236,.277,.065,"#4b2c43",side*.04,16,10);
  ell(x,y-.016,z+.042,.208,.234,.041,"#f2d0d5",side*.04,16,10);
  ell(x,y-.02,z+.077,.134,.20,.031,"#855069",0,16,10);
  ell(x,y+.006,z+.103,.082,.13,.025,"#342436",0,14,8);
  ell(x-.045,y+.078,z+.123,.043,.054,.014,"#fff4e5",0,10,6);
  ell(x+.045,y-.10,z+.112,.023,.031,.009,"#e4a9bc",0,10,6);
  ell(x,y+.31,z-.018,.17,.037,.027,"#57374b",side*(uneasy?.18:.04),12,7);
  ell(x+side*.28,y-.33,.706,.115,.045,.015,"#c98b9a",0,12,6);
 }
 ell(0,1.79,.875,.071,.11,.13,a.skin,0,12,8);
 ell(0,1.48,.805,relieved?.143:.10,relieved?.055:.035,.022,"#8d526a",0,14,7);
 // Collars and chest bow, separate pieces at different depth.
 ell(-.35,.66,.46,.40,.10,.09,"#d0a2ae",-.42,12,7);ell(.35,.66,.46,.40,.10,.09,"#d0a2ae",.42,12,7);
 ell(-.18,.38,.56,.23,.14,.09,"#9a5c77",-.37,12,7);ell(.18,.38,.56,.23,.14,.09,"#9a5c77",.37,12,7);ell(0,.38,.64,.085,.085,.064,"#c18a9e",0,12,7);
 if(name==="Mio"){ell(.76,2.88,.56,.18,.18,.18,"#af5978",0,14,10);ell(.94,2.75,.47,.16,.16,.16,"#98566e",0,14,10)}
 if(name==="Ren"){box(0,.06,.61,.72,.46,.17,"#352a3a");ell(0,.06,.76,.22,.22,.14,"#7b637e",0,18,10);ell(0,.06,.84,.14,.14,.08,"#352e43",0,18,10)}
 if(name==="Sae"){for(let s of [-1,1]){ell(s*.96,2.01,.20,.16,.29,.22,"#4f3b55",0,14,9);ell(s*1.04,2.01,.22,.12,.24,.18,"#a77f9f",0,12,8)}for(let i=0;i<16;i++){let t=pi*i/15;ell(Math.cos(t)*.99,2.08+Math.sin(t)*1.04,-.04,.09,.09,.12,"#a88da9",0,8,5)}}
 if(name==="Yuna"){for(let i=0;i<5;i++){let t=i*pi*2/5;ell(.73+Math.cos(t)*.13,2.69+Math.sin(t)*.13,.74,.10,.07,.05,"#e6b2bf",t,10,6)}ell(.73,2.69,.79,.065,.065,.03,"#bd788c",0,10,6)}
 if(name==="Iori"){ell(0,.81,.15,.59,.20,.40,"#745262",0,18,9);ell(.18,.36,.55,.15,.49,.09,"#866170",.12,12,8);for(let i=0;i<4;i++)ell(.18,.06+i*.19,.61,.16,.04,.035,"#bd929c",.12,10,5)}
 models.set(key,faces);return faces
}
function draw(ctx,name,mood,t,motion){
 const yaw=motion?Math.sin(t/2300)*.105:0,cy=Math.cos(yaw),sy=Math.sin(yaw),pitch=.035,cp=Math.cos(pitch),sp=Math.sin(pitch);const bob=motion?Math.sin(t/1800)*.014:0;
 const camera=p=>{let x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,y=p[1]+bob;return [x,y*cp-z*sp,y*sp+z*cp]};
 const light=norm([-.45,.7,1]),polys=[];
 for(let f of mesh(name,mood)){let v=f.v.map(camera),n=norm(cross(sub(v[1],v[0]),sub(v[2],v[0])));if(n[2]<-.03)continue;let zz=(v[0][2]+v[1][2]+v[2][2])/3;let pr=v.map(([x,y,z])=>{let s=132*5/(5-z);return [240+x*s,497-y*s]});let d=.55+.45*Math.max(0,dot(n,light)),rim=Math.max(0,n[0])*.10;let c=f.c.map((q,i)=>Math.min(255,Math.round(q*d+[37,18,29][i]*rim)));polys.push({pr,zz,c:"rgb("+c.join(",")+")"})}
 polys.sort((a,b)=>a.zz-b.zz);for(let {pr,c} of polys){ctx.beginPath();ctx.moveTo(...pr[0]);ctx.lineTo(...pr[1]);ctx.lineTo(...pr[2]);ctx.closePath();ctx.fillStyle=c;ctx.strokeStyle=c;ctx.lineWidth=.35;ctx.fill();ctx.stroke()}
}
window.LONE_MODEL={draw,mesh};})();