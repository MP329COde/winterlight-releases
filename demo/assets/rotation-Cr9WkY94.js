import{M as ce,f as Ps,E as Js,g as Qt,F as Po,h as j,D as zt,R as kt,P as za,i as Xt,j as Uo,k as vt,l as Wt,m as $e,n as ot,V as H,o as ur,q as hr,u as ni,w as li,x as et,y as ae,z as Ge,A as Lo,U as bt,N as go,G as dr,H as fr,I as As,J as pr,W as Et,L as Vt,K as Rt,O as ci,Q as it,T as Zt,X as Ls,Y as ui,Z as mr,_ as hi,$ as di,a0 as Tt,a1 as Gt,a2 as $s,a3 as vr,a4 as ve,a5 as ao,a6 as Kt,a7 as so,a8 as Ot,a9 as ft,aa as ho,ab as gr,ac as Eo,ad as jt,ae as fi,af as xr,ag as pi,ah as ia,ai as mi,aj as ra,ak as wr,al as br,am as La,an as yr,ao as Ao,ap as Mt,aq as Ro,ar as Do,as as St,at as Ds,au as vi,av as Ea,aw as Ra,ax as gi,ay as Co,az as Mr,aA as ts,aB as Sr,aC as xi,aD as mo,aE as Is,aF as Tr,aG as Cr,aH as Oa,aI as ea,a as ko,aJ as us,aK as Hs,aL as na,aM as Pr,aN as Ar,aO as ks,aP as Qo,aQ as Dr,aR as kr,aS as zr,aT as Lr,aU as Er,aV as Bt,aW as Rr,aX as wi,aY as Or,aZ as Fr,a_ as Ur,a$ as bi,b0 as yi,b1 as Nr,b2 as Br,b3 as Mi,b4 as Ir,b5 as la,b6 as Si,b7 as Ut,b8 as Hr,b9 as Gr,ba as hs,bb as ds,bc as Fa,bd as Ua,be as Wr,bf as Vr,bg as jr,bh as Ti,bi as Ci,bj as Xr,bk as qr,bl as Yr,bm as Kr,bn as Zr,bo as Pi,bp as Ai,bq as Di,br as ki,bs as Qr,bt as Na,bu as zi,bv as _r,bw as Jr,bx as $r,by as en,bz as Li,bA as tn,bB as on,bC as Ei,bD as sn,d as ca,S as ta,bE as an,C as rn,bF as nn,bG as oa,bH as Ri,bI as ln,bJ as cn,bK as un,bL as Gs,bM as hn,bN as dn,bO as fn,bP as pn,bQ as mn,bR as Ws,bS as vn,bT as Ba,bU as gn,bV as xn,bW as wn,bX as bn,bY as yn,bZ as Ia,b_ as Mn,b$ as Sn,c0 as Tn,c1 as Cn}from"./scene-overlay-rqDdjt-H.js";const Oi=[120,60,30,20,15],Ha=s=>Oi.find(e=>e<s-.5),Pn=(s,e)=>[...Oi].reverse().find(o=>o>s+.5&&o<=e);function An(s,e,o,t){const a=e<o*.75?(s.slowSamples||0)+1:0,i=e>=o*.95?(s.fastSamples||0)+1:0,r={...s,slowSamples:a,fastSamples:i},n=s.fps!==void 0&&t.fps!==void 0;return a>=2?(r.slowSamples=0,s.scale>.35?r.scale=Math.max(.35,Math.round((s.scale-.1)*100)/100):t.snow&&s.particles>0?r.particles=Math.max(0,s.particles-40):n&&Ha(s.fps)&&(r.fps=Math.max(15,Ha(s.fps)))):i>=6&&(r.fastSamples=0,n&&s.fps<t.fps&&s.scale>=t.scale-.15?r.fps=Pn(s.fps,t.fps)??t.fps:t.snow&&s.particles<t.particles?r.particles=Math.min(t.particles,s.particles+20):s.scale<t.scale&&(r.scale=Math.min(t.scale,Math.round((s.scale+.05)*100)/100))),r}const Dn=1e3/60,fs=64;function Ga(s,e){return Math.max(1,Math.round(1e3/Math.max(1,s)/e))}const kn=[24,30,48,50,60,72,75,90,100,120,144,165,180,240,360];function zn(s){const e=1e3/s,o=kn.reduce((t,a)=>Math.abs(a-e)<Math.abs(t-e)?a:t);return Math.abs(o-e)/o<.05?1e3/o:s}class Ln{constructor(){this.deltas=new Float64Array(fs),this.sorted=new Float64Array(fs),this.count=0,this.estimate=Dn,this.reset()}reset(){this.previous=0,this.presented=0,this.grid=0}get vsync(){return this.estimate}measure(e){if(this.deltas[this.count++%fs]=e,this.count<8||this.count%16!==8)return;const o=Math.min(this.count,fs);this.sorted.set(this.deltas.subarray(0,o));const t=this.sorted.subarray(0,o).sort();let a=0;for(let i=o>>2;i<o-(o>>2);i++)a+=t[i];this.estimate=zn(a/(o-2*(o>>2)))}targetFps(e){return 1e3/(Ga(e,this.vsync)*this.vsync)}frame(e,o){if(this.previous){const n=e-this.previous;n>2&&n<60&&this.measure(n)}this.previous=e;const t=this.vsync,a=Ga(o,t);if(!this.presented)return this.grid=this.presented=e,a*t/1e3;const i=this.grid+Math.round((e-this.grid)/t)*t;this.grid=i+(e-i)*.05;const r=Math.round((this.grid-this.presented)/t);return r<a?0:(this.presented=this.grid,Math.min(r*t,100)/1e3)}}class En{constructor({budget:e=4,now:o=()=>performance.now(),onError:t=()=>{}}={}){this.budget=e,this.now=o,this.onError=t,this.tasks=[]}get size(){return this.tasks.length}push(e){this.tasks.push(e)}clear(){this.tasks.length=0}run(){const e=this.now();for(;this.tasks.length;){const o=this.tasks.shift();try{o()}catch(t){this.onError(t)}if(this.now()-e>=this.budget)break}return this.tasks.length}}function Rn(s){return new En(s)}const Vs=new WeakMap;function On(s){if(!Vs.has(s)){const e=s.pbr("masonry");s.quality!=="low"&&Object.assign(e,ur(hr.stone)),Vs.set(s,e)}return Vs.get(s)}const _o=[["granite",8549994,.86],["brick",10053971,.92],["limestone",14009508,.64],["carved",12828595,.64],["oak",16049356,.62],["iron",13223612,.36],["walnut",14263944,.38],["marble",14472903,.32],["chalet",8221027,.92],["georgian",15855334,.4],["stove",2763306,.55],["bakeoven",10115646,.9],["concrete",7236455,.7]],Fn=_o.map(([s])=>s);function Un(s,e){const o=new ce,t=new ce({...e.pbr("plaster",{},[5,4]),roughness:1});t.normalScale?.set(2.4,2.4);const a=[];function i(R,te,fe,Me,he){const ge=new j(R,o);ge.name="hearth-facing",ge.position.set(te,fe,Me),ge.castShadow=ge.receiveShadow=!0,s.add(ge),R.computeBoundingBox();const ne=R.boundingBox.getSize(new H),N=R.attributes.normal,F=new Float32Array(N.count*2),Ae=new Uint8Array(N.count);for(let se=0;se<N.count;se++){const oe=Math.abs(N.getX(se)),pe=Math.abs(N.getY(se)),Ee=Math.abs(N.getZ(se)),[Ie,tt]=R.userData.planar?[ne.x,ne.y]:oe>=pe&&oe>=Ee?[ne.z,ne.y]:pe>=Ee?[ne.x,ne.z]:[ne.x,ne.y];F[se*2]=Ie,F[se*2+1]=tt,Ae[se]=!R.userData.planar&&pe>oe&&pe>Ee?1:0}return a.push({uv:R.attributes.uv,local:R.attributes.uv.array.slice(),extents:F,flat:Ae,region:he}),ge}const r=(R,te,fe,Me,he,ge,ne)=>i(new kt(R,te,fe,3,Math.min(.025,te/5)),Me,he,ge,ne),n=[2,2,60,252],l=[67,3,186,186],c=[67,195,186,58],u=[];for(const R of[-1.515,1.515])u.push(r(.93,3.4,1.15,R,1.7,-3.1,n));const d=r(2.1,1,1.15,0,2.9,-3.1,l),f=new Ps;f.moveTo(-1.05,0),f.quadraticCurveTo(0,.8,1.05,0),f.lineTo(1.05,1.2),f.lineTo(-1.05,1.2),f.closePath();const h=new Js(f,{depth:1.15,bevelEnabled:!1,curveSegments:22}),p=h.attributes.uv,g=h.attributes.position,m=h.attributes.normal;for(let R=0;R<p.count;R++)p.setXY(R,(g.getX(R)+1.05)/2.1,Math.abs(m.getZ(R))<.5?g.getZ(R)/1.2:g.getY(R)/1.2);h.userData.planar=!0;const C=i(h,0,2.2,-3.675,l);{const Me=[],he=[],ge=[],ne=[];for(let Ae=0;Ae<=4;Ae++){const se=1.15*Ae/4-.002,oe=Ae/4;for(let pe=0;pe<=24;pe++){const Ee=pe/24,Ie=2.1,tt=1.6*(1-2*Ee),je=Math.hypot(Ie,tt);Me.push(-1.05+2.1*Ee+tt/je*.004,1.6*Ee*(1-Ee)-Ie/je*.004,se),he.push(tt/je,-Ie/je,0),ge.push(.05,.045,.04,Math.min(1,1.2-.32*oe*oe))}}for(let Ae=0;Ae<4;Ae++)for(let se=0;se<24;se++){const oe=Ae*25+se,pe=oe+24+1;ne.push(oe,pe,oe+1,oe+1,pe,pe+1)}const N=new Qt;N.setAttribute("position",new Po(Me,3)),N.setAttribute("normal",new Po(he,3)),N.setAttribute("color",new Po(ge,4)),N.setIndex(ne);const F=new j(N,new ce({vertexColors:!0,transparent:!0,roughness:1,side:zt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));F.name="hearth-arch-soot",F.receiveShadow=!0,F.castShadow=!1,C.add(F)}u.push(r(4.4,.3,.68,0,3.55,-2.52,c));const b=[];for(const R of[-1.515,1.515])b.push(r(1.02,.13,1.22,R,.2,-3.1,c)),b.push(r(1.02,.12,1.22,R,2.33,-3.1,c));const M=r(4.16,.09,.78,0,3.37,-2.61,c),y={chalet:"chalet",georgian:"georgian",stove:"stove",bakeoven:"bakeoven",concrete:"concrete"},A={chalet:[],georgian:[],stove:[],bakeoven:[],concrete:[]},D=new ce({...e.pbr("planks",{tone:[.46,.3,.18],planks:3,seed:9},[1.5,1]),roughness:.85});D.normalScale?.set(1.4,1.4);const O=new j(new kt(2.7,.46,1.32,2,.07),D);O.position.set(0,2.78,-3.1),O.name="hearth-beam",O.castShadow=O.receiveShadow=!0,s.add(O),A.chalet.push(O),A.georgian.push(r(2.9,.22,1.3,0,3.12,-3.1,c),r(3.04,.1,1.36,0,3.27,-3.12,c),r(2.6,.08,1.28,0,2.97,-3.08,c));const U=(R,te,fe,Me)=>{const he=new Ps;he.moveTo(-R/2,0),he.lineTo(R/2,0),he.lineTo(R/2,te),he.lineTo(-R/2,te),he.closePath(),he.holes.push(fe);const ge=new Js(he,{depth:.7,bevelEnabled:!1,curveSegments:24}),ne=ge.attributes.uv,N=ge.attributes.position,F=ge.attributes.normal;for(let se=0;se<ne.count;se++){const oe=N.getX(se),pe=N.getY(se),Ee=N.getZ(se);Math.abs(F.getZ(se))>.5?ne.setXY(se,(oe+R/2)/R,pe/te):Math.abs(F.getX(se))>.5?ne.setXY(se,Ee/.7,pe/te):ne.setXY(se,(oe+R/2)/R,Ee/.7)}const Ae=i(ge,0,0,-3.22,c);return Ae.name=`hearth-${Me}`,A[Me].push(Ae),Ae},X=new za;X.moveTo(-1,.12),X.lineTo(1,.12),X.lineTo(1,.9),X.absellipse(0,.9,1,.6,0,Math.PI,!1),X.lineTo(-1,.12),U(4.4,3.4,X,"bakeoven");const W=new za;W.moveTo(-1.7,.12),W.lineTo(1.7,.12),W.lineTo(1.7,1.35),W.lineTo(-1.7,1.35),W.lineTo(-1.7,.12),U(4.6,3.4,W,"concrete");const ee=new Uint8Array(512*4);for(let R=0;R<16;R++)for(let te=0;te<32;te++){const fe=(te+.5)/32*2-1,Me=(R+.5)/16,he=(R*32+te)*4;ee.set([10,8,7,Math.round(255*Math.exp(-2*fe*fe)*Math.pow(1-Me,1.5)*.9)],he)}const Y=new Xt(ee,32,16,Uo);Y.needsUpdate=!0;const re=new j(new vt(3.6,.9),new Wt({map:Y,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));re.position.set(0,1.8,-2.5),re.name="hearth-concrete-soot",s.add(re),A.concrete.push(re);const Te=new ce({color:1973790,roughness:.5,metalness:.35}),K=(R,te,fe,Me)=>{const he=new j(R,Te);return he.name="stove-part",he.position.set(te,fe,Me),he.castShadow=he.receiveShadow=!0,s.add(he),A.stove.push(he),he};K(new kt(1.6,.4,.9,2,.05),0,1.95,-3),K(new kt(1.6,.35,.9,2,.05),0,.425,-3),K(new kt(.2,1.15,.9,2,.04),-.7,1.175,-3),K(new kt(.2,1.15,.9,2,.04),.7,1.175,-3);for(const[R,te]of[[-.7,-2.7],[.7,-2.7],[-.7,-3.3],[.7,-3.3]])K(new $e(.05,.05,.25,8),R,.2,te);K(new $e(.1,.1,3.25,12),0,3.775,-3),K(new $e(.14,.14,.12,12),0,2.21,-3);const ie=new j(new kt(3,.3,.45,2,.03),D);ie.name="stove-mantel",ie.position.set(0,3.55,-3.4),ie.castShadow=ie.receiveShadow=!0,s.add(ie),A.stove.push(ie);for(const R of[-1.2,1.2])K(new kt(.1,.3,.35,1,.02),R,3.25,-3.3);K(new ot(2.6,2.7,.04),0,1.5,-3.5);const We=new $e(1.48,2.06,3.7,4,12);We.rotateY(Math.PI/4);const ke=new j(We,t);ke.scale.z=.33,ke.position.set(0,5.55,-3.44),ke.name="hearth-hood",ke.castShadow=ke.receiveShadow=!0,s.add(ke);const ze=new Map;let Ve;const Le=R=>{const te=_o.findIndex(([Me])=>Me===R),fe=["oak","walnut"].includes(R);return ze.has(R)||ze.set(R,R==="granite"?On(e):e.pbr(["georgian","concrete"].includes(R)?"plaster":fe?"panel":"stone",R==="oak"?{seed:te+70,tone:[.74,.56,.36]}:R==="walnut"?{seed:te+70,stile:.17,rail:.17,tone:[.46,.3,.19]}:te===1||R==="bakeoven"?{cells:4,rows:14,bond:!0,seed:te+70}:{cells:te===0?3:2,rows:te===0?5:3,seed:te+70})),ze.get(R)},Ue=R=>{if(R===Ve||R==="none")return;const te=_o.findIndex(([N])=>N===R),[,fe,Me]=_o[te],he=["oak","walnut"].includes(R),ge=Le(R);o.map=ge.map,o.normalMap=ge.normalMap,o.roughnessMap=ge.roughnessMap,ge.onBeforeCompile?(o.onBeforeCompile=ge.onBeforeCompile,o.customProgramCacheKey=ge.customProgramCacheKey):(delete o.onBeforeCompile,delete o.customProgramCacheKey),o.color.setHex(R==="granite"?10920605:fe),ge.color&&o.color.multiply(ge.color),o.metalness=R==="iron"?.75:0,o.normalScale.setScalar(R==="granite"?.85:te<2?.6:R==="oak"?.7:R==="walnut"?.75:.22),o.needsUpdate=!0;for(const{uv:N,local:F,extents:Ae,flat:se}of a){for(let oe=0;oe<N.count;oe++)if(he){const pe=Ae[oe*2],Ee=Ae[oe*2+1],Ie=pe>Ee,tt=Math.max(pe,Ee),je=Math.min(pe,Ee),Xe=Ie?F[oe*2+1]:F[oe*2],rt=Ie?F[oe*2]:F[oe*2+1];se[oe]||je<.4?N.setXY(oe,.012+Xe*Math.min(.1,je*.3),rt*tt):N.setXY(oe,Xe,rt*Math.max(1,Math.round(tt/(R==="oak"?1.15:.6))))}else N.setXY(oe,F[oe*2]*Ae[oe*2]/.9,F[oe*2+1]*Ae[oe*2+1]/.9);N.needsUpdate=!0}const ne=y[R]??"classic";ke.visible=te<2&&ne!=="stove",u.forEach((N,F)=>{N.visible=F===2||!["stove","bakeoven","concrete"].includes(ne)});for(const N of s.children)N.name.startsWith("firebox-")&&(N.visible=ne!=="stove"&&!(N.name.startsWith("firebox-side")&&["bakeoven","concrete"].includes(ne)));C.visible=["granite","brick","limestone","iron","walnut"].includes(R),d.visible=!C.visible&&!["chalet","stove","bakeoven","concrete"].includes(ne),M.visible=te>=2&&!["stove","bakeoven","concrete"].includes(ne),t.color.setHex(fe),o.roughness=Me,b.forEach(N=>{N.visible=te>=2&&!["stove","bakeoven","concrete"].includes(ne)});for(const[N,F]of Object.entries(A))F.forEach(Ae=>{Ae.visible=N===ne});Ve=R};return Ue.prepare=R=>{_o.some(([te])=>te===R)&&Le(R)},Ue}function Fi(s,e){return .1*Math.sin(s*.35)*Math.cos(e*.25)}function Nn(s,e,o=[]){let t=Fi(s,e)+.05;for(const a of o){const i=s-a.x,r=e-a.z;if(a.type==="roof"){const u=Math.cos(a.rotation||0),d=Math.sin(a.rotation||0),f=i*u-r*d,h=i*d+r*u;Math.abs(f)<=a.halfWidth&&Math.abs(h)<=a.halfDepth&&(t=Math.max(t,a.y+a.eaves+a.rise*(1-Math.abs(f)/a.halfWidth)));continue}const n=i*i+r*r,l=a.maxRadius??(a.profile?Math.max(...a.profile)*a.height:1.05*a.scale);if(n>l*l)continue;const c=Math.sqrt(n);if(a.profile){const u=c/a.height,d=a.profile.length-1;for(let f=d;f>=0;f--){const h=a.profile[f];if(h<u)continue;const p=f===d?0:(h-u)/(h-a.profile[f+1]);t=Math.max(t,a.y+a.height*(f+p)/d);break}continue}for(let u=0;u<4;u++){const d=(1.05-u*.17)*a.scale,f=(1.05+u*.61)*a.scale;c<=d&&(t=Math.max(t,f+.675*a.scale-1.35*a.scale*c/d)),c<=d*.55&&(t=Math.max(t,f+.675*a.scale-.47*a.scale*c/(d*.55)))}}return t}const Bn=20;function ua(s){return s==="forest"||s==="night"?{minX:-8,maxX:8,minZ:-17,maxZ:6,top:7.4,bottom:-.25}:s==="cabin"?{minX:-7,maxX:7,minZ:-12.5,maxZ:-4.5,top:6.2,bottom:.1}:{minX:-12,maxX:-1.5,minZ:-12,maxZ:-4.4,top:7,bottom:-.4}}function In(s=!0,e=Math.random(),o=Math.random()){const t=s?1:.62;return e<.78?t*(.008+o**1.5*.013):e<.96?t*(.021+o*.017):t*(.038+o**1.4*.032)}function Hn(s,e=new Float32Array,o=new Float32Array,t="fireplace",a=new Float32Array,i=new Float32Array){const r=new Float32Array(s*3),n=new Float32Array(s),l=new Float32Array(s),c=new Float32Array(s),u=Math.min(s,o.length);r.set(e.subarray(0,u*3)),n.set(o.subarray(0,u)),l.set(a.subarray(0,u)),c.set(i.subarray(0,u));const d=ua(t),f=t==="forest"||t==="night"||t==="cabin";for(let h=u;h<s;h++)r[h*3]=d.minX+Math.random()*(d.maxX-d.minX),r[h*3+1]=d.bottom+Math.random()*(d.top-d.bottom),r[h*3+2]=d.maxZ-Math.random()**1.7*(d.maxZ-d.minZ);for(let h=0;h<s;h++)if(h>=a.length&&(l[h]=In(f)),h>=i.length&&(c[h]=Math.random()*Math.PI*2),h>=u){const p=Math.min(1,l[h]/(f?.05:.035));n[h]=.14+Math.random()*(.34-.14*p)+.1*p}return{positions:r,speeds:n,sizes:l,phases:c}}const Gn=160;function Wn(s,e=[],o=Gn){const t=ua(s),a=s==="forest"||s==="night",i=new Float32Array(o*o),r=e.map(c=>c.type==="roof"?Math.hypot(c.halfWidth,c.halfDepth):c.maxRadius??(c.profile?Math.max(...c.profile)*c.height:1.05*c.scale)),n=Math.max(1e-6,t.maxZ-t.minZ);for(let c=0;c<o;c++){const u=t.minZ+(c+.5)/o*n,d=e.filter((f,h)=>Math.abs(f.z-u)<=r[h]);for(let f=0;f<o;f++){const h=t.minX+(f+.5)/o*(t.maxX-t.minX);i[c*o+f]=a||d.length?Math.max(t.bottom,Nn(h,u,d)):t.bottom}}return{data:i,size:o,domain:t,floorAt:(c,u)=>{const d=Math.min(o-1,Math.max(0,Math.floor((c-t.minX)/(t.maxX-t.minX)*o))),f=Math.min(o-1,Math.max(0,Math.floor((u-t.minZ)/n*o)));return i[f*o+d]}}}function Vn(s,e=[]){let o=2166136261;const t=a=>{o=Math.imul(o^Math.round((a??0)*1e3),16777619)>>>0};for(const a of e)t(a.x),t(a.z),t(a.y),t(a.height??a.scale),t(a.eaves),t(a.rotation),t(a.halfWidth),t(a.halfDepth),t(a.rise);return`${s}:${e.length}:${o}`}const jn=`
  attribute float flakeSize;
  attribute float phase;
  attribute float speed;
  uniform float viewportHeight;
  uniform float sizeScale;
  uniform int flakeStyle;
  uniform float swayScale; // amplitude des oscillations latérales (1 = inchangé)
  uniform float fall;
  uniform float drift;
  uniform float time;
  uniform float fallRate;
  uniform float driftRate;
  uniform float shutter;
  uniform float focusDistance;
  uniform float aperture;
  uniform float pixelRatio;
  uniform vec4 domain;   // minX, largeur, minZ, profondeur
  uniform vec2 heights;  // haut, bas du volume de chute
  uniform sampler2D field;
  uniform float useField;
  uniform float fieldRise; // relèvement (m) du sol enneigé, même loi que le shader du sol (snow-ground.js)
  uniform vec3 snowLight;
  varying vec3 vLight;
  varying float vAlpha;
  varying float vBlur;
  varying vec2 vDir;
  varying float vLength;
  varying float vRadius;
  varying float vSize;
  varying float vSeed;
  varying float vDepth;

  // Même loi que snowSway() (snow.js) : balancement propre à chaque flocon, hélice, rafales.
  // Lumières de la scène (material.lights) : un flocon est éclairé là où il se trouve.
  #if NUM_DIR_LIGHTS > 0
    struct DirectionalLight { vec3 direction; vec3 color; };
    uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
  #endif
  #if NUM_POINT_LIGHTS > 0
    struct PointLight { vec3 position; vec3 color; float distance; float decay; };
    uniform PointLight pointLights[NUM_POINT_LIGHTS];
  #endif
  // Diffusion par un flocon (rapportée à une diffusion isotrope) : la glace diffuse surtout vers
  // l'avant. Large lobe de Henyey-Greenstein (g = 0,55) mêlé à une part isotrope, plus un halo
  // étroit (g = 0,92) : face à la lune ou à une lampe, les flocons s'allument ; dos à elles, ils restent ternes.
  float hg(float g, float c) { return (1.0 - g * g) / pow(max(1.0 + g * g - 2.0 * g * c, 1e-4), 1.5); }
  float scatterPhase(float c) { return .7 + .3 * hg(.55, c) + .004 * hg(.92, c); }

  vec2 sway(float t, float p) {
    float amplitude = .55 + .9 * fract(p * 3.17);
    float spin = 2.6 + 1.6 * sin(p * 4.3);
    float gust = pow(.5 + .5 * sin(t * .19 + .3 * sin(p)), 4.0);
    return swayScale * vec2(
      amplitude * (.06 * sin(t * .8 + p) + .025 * sin(t * 1.93 + p * 2.7)) + .012 * sin(t * spin + p * 5.1) + .22 * gust,
      amplitude * .045 * sin(t * .57 + p * 1.9) + .012 * cos(t * spin + p * 5.1) + .05 * gust);
  }
  // Vitesse latérale (dérivée centrée) : sert à la traînée de l'obturateur.
  vec2 swayRate(float t, float p) {
    return (sway(t + .02, p) - sway(t - .02, p)) * 25.0;
  }
  vec2 toScreen(vec3 p) {
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    // Largeur déduite de la projection (aspect = P[1][1] / P[0][0]) : seule la hauteur est fournie.
    vec2 size = vec2(viewportHeight * projectionMatrix[1][1] / projectionMatrix[0][0], viewportHeight);
    return clip.xy / max(clip.w, 1e-4) * .5 * size;
  }

  void main() {
    float height = heights.x - heights.y;
    vec2 s = sway(time, phase);
    float y = heights.x - mod(heights.x - position.y + fall * speed, height);
    float x = domain.x + mod(position.x - domain.x + drift + s.x, max(domain.y, 1e-4));
    float z = position.z + s.y;
    vec3 p = vec3(x, y, z);
    float floorY = heights.y;
    if (useField > .5) floorY = texture2D(field, vec2((x - domain.x) / domain.y, (z - domain.z) / max(domain.w, 1e-4))).r + fieldRise;

    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    float depth = max(.05, -viewPosition.z);
    vDepth = depth;

    // Éclairage par flocon, évalué une fois par sommet : lumière d'ambiance de la scène (snowLight)
    // modulée par la diffusion vers l'avant de la lumière principale, plus les sources ponctuelles
    // proches (feu, lampes, lanternes) avec leur atténuation réelle.
    vec3 viewDir = normalize(viewPosition.xyz);
    float phaseSum = 0.0, phaseWeight = 0.0;
    #if NUM_DIR_LIGHTS > 0
      for (int i = 0; i < NUM_DIR_LIGHTS; i++) {
        float w = dot(directionalLights[i].color, vec3(.2126, .7152, .0722));
        phaseSum += w * scatterPhase(dot(viewDir, directionalLights[i].direction));
        phaseWeight += w;
      }
    #endif
    vec3 light = snowLight * (phaseWeight > 0.0 ? phaseSum / phaseWeight : 1.0);
    #if NUM_POINT_LIGHTS > 0
      vec3 warm = vec3(0.0);
      for (int i = 0; i < NUM_POINT_LIGHTS; i++) {
        vec3 toLight = pointLights[i].position - viewPosition.xyz;
        float dist = max(length(toLight), .05);
        float attenuation = 1.0 / max(pow(dist, pointLights[i].decay), .01);
        if (pointLights[i].distance > 0.0) {
          float k = clamp(1.0 - pow(dist / pointLights[i].distance, 4.0), 0.0, 1.0);
          attenuation *= k * k;
        }
        warm += pointLights[i].color * attenuation * scatterPhase(dot(viewDir, toLight / dist));
      }
      // Albédo ≈ 0,9, réflexion diffuse (ρ/π), la diffusion propre au flocon s'y ajoute au fragment.
      light += min(warm * .16, vec3(3.0));
    #endif
    vLight = light;
    vSeed = fract(phase * 7.31);

    // Diamètre net en pixels, puis cercle de confusion de l'objectif.
    // Projection exacte : pixels par mètre à cette profondeur = P[1][1]·H/2 / profondeur.
    float sharp = flakeSize * sizeScale * projectionMatrix[1][1] * viewportHeight * .5 / depth;
    // Un cristal reste petit (plaquette de 2 à 4 mm) : les réglages qui grossissent le modèle donnent
    // plus d'éclat, pas de grandes étoiles.
    if (flakeStyle == 2) sharp *= .5;
    float coc = aperture * abs(1.0 / depth - 1.0 / focusDistance) * viewportHeight;
    // Plafonné : un disque de flou plus grand coûterait beaucoup de remplissage pour un flocon à peine visible.
    coc = min(coc, 18.0 * pixelRatio);
    float diameter = sharp + coc;
    vBlur = coc / max(diameter, 1e-3);

    // Traînée pendant l'ouverture de l'obturateur (vitesse instantanée du flocon).
    vec2 rate = swayRate(time, phase);
    vec3 velocity = vec3(driftRate + rate.x, -fallRate * speed, rate.y);
    vec2 delta = toScreen(p) - toScreen(p - velocity * shutter);
    float streak = min(length(delta), 40.0 * pixelRatio);
    vDir = streak > 1e-3 ? vec2(delta.x, -delta.y) / streak : vec2(0.0, 1.0);

    // Jamais moins de 1,6 px : en dessous, la lumière est étalée sur 1,6 px et atténuée.
    float minimum = 1.6;
    float energy = diameter < minimum ? (diameter / minimum) * (diameter / minimum) : 1.0;
    diameter = max(diameter, minimum);
    vRadius = diameter * .5;
    vLength = streak;
    vSize = diameter + streak + 2.0;
    gl_PointSize = vSize;

    // Lumière conservée : flou et traînée étalent la même énergie sur une plus grande surface.
    float spread = (sharp * sharp) / max(diameter * diameter, 1e-3) * diameter / (diameter + streak);
    vAlpha = energy * clamp(mix(1.0, spread, .85), .05, 1.0);
    vAlpha *= smoothstep(.25, .9, depth) * (1.0 - smoothstep(16.0, 40.0, depth));
    // Au loin, un flocon n'est plus qu'un grain ténu, pas une étoile : la lumière d'un sous-pixel
    // se perd aussi dans la diffusion de l'air chargé de neige.
    vAlpha *= mix(1.0, .75, smoothstep(6.0, 22.0, depth));
    vAlpha *= smoothstep(heights.x, heights.x - .35, y);
    vAlpha *= step(floorY, y);
  }
`,Xn=`
  uniform int flakeStyle;
  uniform vec3 snowLight;
  uniform vec3 snowTint; // teinte multiplicative des flocons (blanc = inchangé)
  uniform vec3 fogColor;
  uniform float fogDensity;
  uniform float time;
  varying vec3 vLight;
  varying float vAlpha;
  varying float vBlur;
  varying vec2 vDir;
  varying float vLength;
  varying float vRadius;
  varying float vSize;
  varying float vSeed;
  varying float vDepth;
  void main() {
    if (vAlpha < .002) discard;
    // Coordonnées en pixels autour du centre du sprite.
    vec2 q = (gl_PointCoord - .5) * vSize;
    float along = clamp(dot(q, vDir), -.5 * vLength, .5 * vLength);
    vec2 local = q - along * vDir;
    float radius = vRadius;
    float focus = 1.0 - smoothstep(.15, .6, vBlur);
    // Silhouette d'agrégat irrégulière ou cristal, seulement pour un flocon net et assez gros.
    float detail = focus * smoothstep(3.0, 9.0, radius * 2.0) * (1.0 - smoothstep(2.0, 8.0, vLength));
    // Le flocon tournoie en tombant : rotation lente propre à chacun, et léger aplatissement
    // quand il se présente de biais (plaquette vue par la tranche).
    float spin = time * (vSeed - .5) * 2.4 + vSeed * 40.0;
    float cs = cos(spin), sn = sin(spin);
    vec2 turned = mat2(cs, sn, -sn, cs) * local;
    turned.y /= mix(1.0, .62 + .38 * abs(cos(time * (.9 + vSeed) + vSeed * 17.0)), detail);
    float d = length(turned);
    float angle = atan(turned.y, turned.x);
    if (flakeStyle == 0) {
      // Agrégat : contour presque rond, finement irrégulier. Des lobes à 3 ou 5 harmoniques
      // marqués dessinaient des trèfles et des cœurs.
      radius *= 1.0 + detail * (.07 * sin(5.0 * angle + vSeed * 40.0) + .05 * sin(7.0 * angle + vSeed * 17.0)
        + .03 * sin(11.0 * angle + vSeed * 29.0));
    } else if (flakeStyle == 2) {
      // Plaquette : contour à peine hexagonal, plus petit que l'enveloppe des branches.
      radius *= 1.0 - detail * (.3 - .05 * cos(6.0 * angle));
    }
    float r = d / max(radius, 1e-3);
    // Bord anticrénelé : au moins un pixel, plus doux si l'image est floue.
    // Un flocon est un agrégat translucide : même net, son bord se fond sur près de la moitié du rayon.
    float soft = max(1.0, radius * mix(.5, .95, vBlur));
    float coverage = 1.0 - smoothstep(radius - soft, radius + .5, d);
    // Agrégat net : un amas de cristaux, pas un disque plein. Densité inégale (grumeaux) et
    // cœur plus dense que la frange, que la lumière traverse.
    float clumps = .5 + .5 * sin(angle * 3.0 + vSeed * 23.0 + r * 5.0) * sin(angle * 2.0 - vSeed * 11.0 + r * 7.0);
    coverage *= mix(1.0, (.55 + .45 * clumps) * (1.0 - .35 * smoothstep(.2, 1.0, r)), detail);
    // Poudreuse : cœur plus dense, halo diffus.
    if (flakeStyle == 1) coverage *= 1.0 - .55 * smoothstep(0.0, radius, d);
    if (flakeStyle == 2) {
      // Six branches d'un demi-pixel, translucides : on les devine sur un cristal proche et net,
      // elles disparaissent dès qu'il est flou ou lointain. Distance au plus proche des trois axes.
      float axis = d * abs(sin(3.0 * angle));
      float arm = (1.0 - smoothstep(.25, .9, axis)) * (1.0 - smoothstep(vRadius * .8, vRadius, d));
      coverage = max(coverage, .28 * detail * arm);
    }
    // Défocalisation : tache douce et translucide, à peine plus claire sur son pourtour (comme
    // l'aberration sphérique d'un objectif), et nuancée à l'intérieur — jamais un disque plat.
    float bokeh = smoothstep(.25, .8, vBlur);
    float rim = smoothstep(.5, .92, r) * (1.0 - smoothstep(.92, 1.1, r));
    float mottle = .9 + .1 * sin(q.x * .35 + vSeed * 31.0) * sin(q.y * .29 - vSeed * 19.0);
    coverage *= mix(1.0, (.62 + .3 * rim) * mottle, bokeh);
    float alpha = coverage * vAlpha;
    if (alpha < .003) discard;
    // Un flocon renvoie et diffuse vers l'avant presque toute la lumière reçue (albédo ≈ 0,9) ;
    // vLight porte déjà la diffusion directionnelle et les sources proches.
    float scatter = 1.5 + .5 * vSeed;
    // Cristal : bref éclat spéculaire (≈ 1/20 du temps, quelques images) quand une facette s'aligne
    // sur la lumière. Au loin, simple point qui scintille ; de près, l'éclat reste concentré au cœur.
    float glint = 0.0;
    if (flakeStyle == 2) {
      float facet = pow(max(0.0, sin(time * (1.7 + 1.9 * vSeed) + vSeed * 60.0)), 48.0);
      glint = facet * 3.2 * mix(1.0, 1.0 - smoothstep(0.0, radius * .6, d), detail);
      scatter *= .85;
    }
    // La glace et l'air piégé diffusent un peu plus le bleu : un flocon n'est jamais blanc pur.
    vec3 albedo = snowTint * vec3(.93, .96, 1.0);
    float transmission = exp(-fogDensity * fogDensity * vDepth * vDepth);
    vec3 color = mix(fogColor, vLight * albedo * (scatter + glint), transmission);
    gl_FragColor = vec4(color, alpha * .82 * transmission);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function qn(){const s=new Xt(new Float32Array([0]),1,1,ni,li);return s.needsUpdate=!0,new et({lights:!0,uniforms:{...bt.clone(fr.lights),viewportHeight:{value:1},pixelRatio:{value:1},sizeScale:{value:1},swayScale:{value:1},flakeStyle:{value:0},snowTint:{value:new ae(1,1,1)},fall:{value:0},drift:{value:0},time:{value:0},fallRate:{value:1},driftRate:{value:0},shutter:{value:1/60},focusDistance:{value:8},aperture:{value:.03},domain:{value:new Lo(0,1,0,1)},heights:{value:new Ge(1,0)},field:{value:s},useField:{value:0},fieldRise:{value:0},snowLight:{value:new ae(.55,.65,.8)},fogColor:{value:new ae},fogDensity:{value:0}},vertexShader:jn,fragmentShader:Xn,transparent:!0,depthWrite:!1})}function Yn({data:s,size:e}){const o=new Xt(s,e,e,ni,li);return o.minFilter=o.magFilter=go,o.wrapS=o.wrapT=dr,o.needsUpdate=!0,o}const Kn=`
  float emberHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  vec3 emberHash3(vec3 p) { return vec3(emberHash(p), emberHash(p + 17.3), emberHash(p + 41.9)); }
  float emberNoise(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(emberHash(i), emberHash(i + vec3(1,0,0)), f.x), mix(emberHash(i + vec3(0,1,0)), emberHash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(emberHash(i + vec3(0,0,1)), emberHash(i + vec3(1,0,1)), f.x), mix(emberHash(i + vec3(0,1,1)), emberHash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  // Voronoï 3D en une passe (3×3×3) : x = F2 − F1 (≈ 2 × distance au bord), y = id de cellule,
  // z = id de la fissure (paire des deux cellules les plus proches).
  vec3 emberCells(vec3 p) {
    vec3 n = floor(p), f = fract(p);
    float d1 = 8.0, d2 = 8.0, id1 = 0.0, id2 = 0.0;
    for (int k = -1; k <= 1; k++) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec3 c = n + vec3(i, j, k), r = vec3(i, j, k) + emberHash3(c) - f;
      float d = dot(r, r), id = emberHash(c + 7.7);
      if (d < d1) { d2 = d1; id2 = id1; d1 = d; id1 = id; }
      else if (d < d2) { d2 = d; id2 = id; }
    }
    return vec3(sqrt(d2) - sqrt(d1), id1, fract((id1 + id2) * 7.31 + id1 * id2 * 3.7));
  }
`;function js(s,{scale:e=9,crackWidth:o=.5,gain:t=1,heatAttribute:a=!1,ash:i=!1}={}){const r={emberTime:{value:0},emberScale:{value:e},emberCrack:{value:o},emberGain:{value:t},emberCenter:{value:[0,0,0]},emberHalf:{value:[1,1,1]}};s.userData.ember=r;const n=s.onBeforeRender;s.onBeforeRender=function(u,d,f,h,p,g){if(n?.call(this,u,d,f,h,p,g),p.userData.emberBox)return;let m=null;if(p.isInstancedMesh?(p.computeBoundingBox(),m=p.boundingBox):(h.boundingBox??h.computeBoundingBox(),m=h.boundingBox),!m)return;const C=r.emberCenter.value,b=r.emberHalf.value;C[0]=(m.min.x+m.max.x)/2,C[1]=(m.min.y+m.max.y)/2,C[2]=(m.min.z+m.max.z)/2,b[0]=(m.max.x-m.min.x)/2,b[1]=(m.max.y-m.min.y)/2,b[2]=(m.max.z-m.min.z)/2,p.userData.emberBox=!0};const l=Object.hasOwn(s,"onBeforeCompile")?s.onBeforeCompile:null,c=Object.hasOwn(s,"customProgramCacheKey")?s.customProgramCacheKey.call(s):"";return s.onBeforeCompile=(u,d)=>{l?.call(s,u,d),Object.assign(u.uniforms,r),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vEmberPosition;
        varying vec3 vEmberPlace;
        varying float vEmberUp;
        varying float vEmberHeat;
        ${a?"attribute float emberHeat;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        // Motif attaché au morceau (repère local), position dans le foyer (repère de l'objet).
        vEmberPosition = transformed;
        vEmberPlace = transformed;
        vec4 emberNormal = vec4(objectNormal, 0.0);
        #ifdef USE_INSTANCING
          vEmberPlace = (instanceMatrix * vec4(transformed, 1.0)).xyz;
          emberNormal = instanceMatrix * emberNormal;
        #endif
        vEmberUp = normalize((modelMatrix * emberNormal).xyz).y;
        vEmberHeat = ${a?"emberHeat":"1.0"};`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vEmberPosition;
        varying vec3 vEmberPlace;
        varying float vEmberUp;
        varying float vEmberHeat;
        uniform float emberTime, emberScale, emberCrack, emberGain;
        uniform vec3 emberCenter, emberHalf;
        ${Kn}
        float emberHeatLevel;`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec3 p = vEmberPosition;
          // Centralité dans le foyer : 1 au cœur, 0 au bord (axes plats ignorés).
          float big = max(emberHalf.x, max(emberHalf.y, emberHalf.z));
          vec3 axes = step(big * .25, emberHalf);
          vec3 q = (vEmberPlace - emberCenter) / max(emberHalf, vec3(1e-4)) * axes;
          float center = 1.0 - smoothstep(.15, 1.0, length(q));
          vec3 cells = emberCells(p * emberScale * ${i?"2.5":".6"} + (vec3(emberNoise(p * emberScale), emberNoise(p * emberScale + 9.1), emberNoise(p * emberScale + 23.4)) - .5) * .7);
          float edge = cells.x * .5;
          float open = .35 + 1.0 * emberNoise(p * emberScale * 1.7 + 3.0);
          float crack = 1.0 - smoothstep(.0, emberCrack * .12 * open, edge);
          float core = 1.0 - smoothstep(.0, emberCrack * .04 * open, edge);
          // Intensité propre à chaque fissure ; certaines sont refermées.
          float lit = smoothstep(.15, .5, cells.z) * smoothstep(.2, .45, emberNoise(p * emberScale * .8 + 21.0));
          // Respiration lente : vague advectée + déphasage par cellule.
          float wave = emberNoise(vEmberPlace * 4.0 + vec3(emberTime * .08, -emberTime * .05, emberTime * .1));
          float breath = .55 + .45 * sin(emberTime * (.3 + .35 * cells.y) + cells.y * 6.2831853);
          float pulse = mix(wave, breath, .4);
          float up = vEmberUp;
          float heat;
          ${i?`
          // Charbon (couleur d'instance sombre) ou morceau de cendre éteint (gris).
          float lum = 0.0;
          #ifdef USE_COLOR
            lum = vColor.g;
          #endif
          float ashy = smoothstep(.06, .14, lum);
          // Dessous des morceaux et faces latérales tournées vers les interstices : plus chauds.
          // Bas des morceaux (près de la sole) : hauteur relative dans le lit de braises.
          float low = 1.0 - smoothstep(-.6, .5, (vEmberPlace.y - emberCenter.y) / max(emberHalf.y, 1e-3));
          float under = max(smoothstep(.45, -.5, up), low * smoothstep(.6, .0, up) * .8);
          // Cendre poudreuse sur le dessus, par plaques.
          float dust = smoothstep(.4, .9, up) * smoothstep(.5, .78, emberNoise(p * emberScale * 3.0 + 5.0)) * (1.0 - crack * .8);
          dust = max(dust, ashy);
          // Albédo : charbon noir mat légèrement bleuté (compense l'orange du feu), cendre gris clair.
          vec3 coal = vec3(.0065, .0068, .0075) * (.75 + .5 * cells.y);
          vec3 ashColor = vec3(.045, .047, .052) * (.85 + .3 * emberNoise(p * emberScale * 6.0));
          diffuseColor.rgb = mix(coal, ashColor, dust) * (1.0 - .7 * crack * (1.0 - dust));
          float base = (1.0 - .9 * ashy) * vEmberHeat * (.03 + .97 * under) * (.2 + .8 * center);
          heat = ((crack * .85 + core * .7) * lit * (.55 + .8 * pulse) + under * under * (.35 + .65 * center) * pulse) * base * (1.0 - .85 * dust);
          `:`
          // Lit de cendres vu dans les interstices : plaques incandescentes au centre, fissures autour.
          float hotPatch = smoothstep(.35, .75, emberNoise(p * emberScale * .25 + vec3(0.0, emberTime * .03, 0.0)));
          diffuseColor.rgb *= 1.0 - .6 * crack;
          heat = ((crack * .7 + core * .6) * lit * (.5 + .8 * pulse) + (hotPatch * .7 + .2) * pulse)
            * vEmberHeat * (.08 + .92 * center * center);
          `}
          emberHeatLevel = clamp(heat, 0.0, 1.1);
        }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        {
          // Occlusion du lit de braises : la flamme toute proche inonderait les morceaux (chute en
          // 1/d²) et les blanchirait ; l'éclairement reçu est comprimé, l'albédo garde le contraste
          // charbon / cendre.
          vec3 irradiance = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(1e-4));
          float e = dot(irradiance, vec3(.2126, .7152, .0722));
          reflectedLight.directDiffuse *= 1.0 / (1.0 + e);
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          float heat = emberHeatLevel;
          // Rampe du corps noir : rouge sombre (≈ 900 K) → orange (≈ 1 200 K) → jaune (≈ 1 400 K).
          vec3 color = mix(vec3(.3, .018, .002), vec3(1.0, .26, .03), smoothstep(.05, .55, heat));
          color = mix(color, vec3(1.0, .52, .12), smoothstep(.65, 1.1, heat));
          float level = max(max(emissive.r, emissive.g), emissive.b) * emberGain;
          totalEmissiveRadiance = color * level * (.5 * heat + 1.4 * heat * heat);
        }`)},s.customProgramCacheKey=()=>`${c}|ember-glow2:${a?1:0}${i?1:0}`,s.needsUpdate=!0,s}function Wa(s,e){const o=s?.userData.ember;o&&(o.emberTime.value=e%3600)}const Zn=`
  varying vec2 uv0;
  void main() {
    uv0 = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Qn=`
  varying vec2 uv0;
  uniform sampler2D previous;
  uniform vec2 texel;
  uniform float dt;
  uniform float time;
  uniform float seed;
  uniform float strength;
  uniform float wind;

  float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
  }
  void main() {
    // Source de chaleur sur toute la longueur des bûches (et non un foyer ponctuel au centre).
    float across = abs(uv0.x-.5);
    float sourceShape = (1.0 - smoothstep(.28, .44, across)) * exp(-uv0.y*22.0);
    if (seed > .5) {
      float initialHeat = (1.0 - smoothstep(.26 + .08*uv0.y, .44 + .08*uv0.y, across)) * exp(-uv0.y*3.0);
      gl_FragColor = vec4(.5,.53,initialHeat*.8,initialHeat*.08);
      return;
    }
    vec4 initial = texture2D(previous, uv0);
    vec2 velocity = (initial.rg-.5)*2.0;
    vec2 origin = clamp(uv0-velocity*dt*.28,texel*.5,vec2(1.0)-texel*.5);
    vec4 field = texture2D(previous,origin);
    velocity = (field.rg-.5)*2.0;
    float heat = field.b * exp(-dt*1.1);
    float soot = field.a * exp(-dt*.55);
    float turbulence = noise(uv0*7.0+vec2(time*.23,-time*.38))-.5;
    velocity.x += (turbulence*.7 + wind*.3)*dt;
    velocity.y += (heat*.8-.08)*dt;
    velocity *= exp(-dt*1.35);
    float source = sourceShape * (.8+.4*noise(vec2(uv0.x*13.0,time*1.2))) * strength;
    heat = clamp(heat + source*dt*3.5, 0.0, 1.0);
    soot = clamp(soot + heat*dt*.13, 0.0, 1.0);
    gl_FragColor = vec4(clamp(velocity*.5+.5,0.0,1.0),heat,soot);
  }
`,_n={low:48,medium:96,high:160};class Jn{constructor(e,o){this.renderer=e,this.scene=new As,this.camera=new pr,this.material=new et({uniforms:{previous:{value:null},texel:{value:new Ge},dt:{value:0},time:{value:0},seed:{value:1},strength:{value:1},wind:{value:0}},vertexShader:Zn,fragmentShader:Qn,depthTest:!1,depthWrite:!1}),this.quad=new j(new vt(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.targets=[];try{this.setQuality(o)}catch(t){throw this.dispose(),t}}setQuality(e){const o=_n[e];if(this.targets[0]?.width===o)return;this.material.uniforms.previous.value=null,this.targets.forEach(i=>i.dispose());const t=this.renderer.extensions,a=!!this.renderer.capabilities?.isWebGL2&&!!(t?.has("EXT_color_buffer_float")||t?.has("EXT_color_buffer_half_float"));this.bytesPerChannel=a?2:1,this.targets=[0,1].map(()=>new Et(o,o,{type:a?Rt:ci,depthBuffer:!1,stencilBuffer:!1,minFilter:Vt,magFilter:Vt})),this.index=0,this.material.uniforms.texel.value.set(1/o,1/o),this.material.uniforms.seed.value=1,this.draw(this.targets[this.index]),this.material.uniforms.seed.value=0}draw(e){const o=this.renderer.getRenderTarget();try{this.renderer.setRenderTarget(e),this.renderer.render(this.scene,this.camera)}finally{this.renderer.setRenderTarget(o)}}step(e,o,t,a=0,i=!0,r=!1){const n=i?r?.03333333333333333:.016666666666666666:Math.min(Math.max(e,1e-4),.1);this.pending=i?Math.min((this.pending??n)+Math.max(0,e),n*(r?2:4)):n;const l=this.material.uniforms;for(l.strength.value=t,l.wind.value=a,l.dt.value=n;this.pending>=n-1e-6;)this.pending-=n,l.previous.value=this.texture,l.time.value=o-this.pending,this.index=1-this.index,this.draw(this.targets[this.index])}get texture(){return this.targets[this.index].texture}dispose(){this.targets.forEach(e=>e.dispose()),this.quad.geometry.dispose(),this.material.dispose()}}const $n=`
  attribute float heat;
  attribute vec3 velocity;
  uniform float viewportHeight;
  uniform float exposure;
  varying float vHeat;
  varying vec2 vDir;
  varying float vLength;
  varying float vRadius;
  varying float vSize;
  varying float vEnergy;
  vec2 toScreen(vec3 p) {
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    vec2 size = vec2(viewportHeight * projectionMatrix[1][1] / projectionMatrix[0][0], viewportHeight);
    return clip.xy / max(clip.w, 1e-4) * .5 * size;
  }
  void main() {
    vHeat = heat;
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    float depth = max(.1, -viewPosition.z);
    // Une étincelle mesure environ 4 mm ; jamais moins de 1,6 px, l'énergie est conservée.
    float diameter = .004 * projectionMatrix[1][1] * viewportHeight * .5 / depth;
    vEnergy = diameter < 1.6 ? diameter / 1.6 : 1.0;
    diameter = max(diameter, 1.6);
    vec2 delta = toScreen(position) - toScreen(position - velocity * exposure);
    float streak = min(length(delta), 60.0);
    vDir = streak > 1e-3 ? vec2(delta.x, -delta.y) / streak : vec2(0.0, 1.0);
    vLength = streak;
    vRadius = diameter * .5;
    vSize = diameter + streak + 2.0;
    gl_PointSize = heat > 0.0 ? vSize : 0.0;
  }
`,el=`
  varying float vHeat;
  varying vec2 vDir;
  varying float vLength;
  varying float vRadius;
  varying float vSize;
  varying float vEnergy;
  void main() {
    if (vHeat <= 0.0) discard;
    vec2 q = (gl_PointCoord - .5) * vSize;
    // La traînée s'amincit vers l'arrière : la position la plus récente est la plus chaude.
    float along = clamp(dot(q, vDir), -.5 * vLength, .5 * vLength);
    float tail = vLength > 0.0 ? (along / vLength + .5) : 1.0;
    float d = length(q - along * vDir);
    float radius = vRadius * mix(.55, 1.0, tail);
    float coverage = 1.0 - smoothstep(radius - 1.0, radius + .5, d);
    if (coverage <= .002) discard;
    // Refroidissement du corps noir : jaune-blanc → orange → rouge sombre.
    vec3 hot = vec3(1.0, .78, .42), warm = vec3(1.0, .38, .07), cold = vec3(.55, .06, .01);
    vec3 color = vHeat > .5 ? mix(warm, hot, vHeat * 2.0 - 1.0) : mix(cold, warm, vHeat * 2.0);
    float energy = vEnergy * (vRadius * 2.0) / (vRadius * 2.0 + vLength * .6);
    gl_FragColor = vec4(color * (1.5 + 7.0 * vHeat * vHeat), coverage * energy * mix(.35, 1.0, tail) * min(1.0, vHeat * 3.0));
  }
`,tl={low:10,medium:28,high:56};class ol{constructor(e){this.quality=e,this.capacity=tl[e],this.positions=new Float32Array(this.capacity*3),this.heat=new Float32Array(this.capacity),this.life=new Float32Array(this.capacity),this.maxLife=new Float32Array(this.capacity),this.velocity=new Float32Array(this.capacity*3),this.seeds=new Float32Array(this.capacity).map(()=>Math.random()*100),this.time=0,this.spawnDebt=0,this.geometry=new Qt,this.geometry.setAttribute("position",new it(this.positions,3)),this.geometry.setAttribute("heat",new it(this.heat,1)),this.geometry.setAttribute("velocity",new it(this.velocity,3)),this.material=new et({uniforms:{viewportHeight:{value:1080},exposure:{value:1/40}},vertexShader:$n,fragmentShader:el,transparent:!0,depthWrite:!1,blending:Zt}),this.points=new Ls(this.geometry,this.material),this.points.name="fire-sparks",this.points.frustumCulled=!1,this.points.onBeforeRender=o=>{this.material.uniforms.viewportHeight.value=o.getDrawingBufferSize(this.size??=new Ge).y}}spawn(){const e=this.life.findIndex(o=>o<=0);e!==-1&&(this.positions[e*3]=(Math.random()-.5)*.9,this.positions[e*3+1]=.5+Math.random()*.15,this.positions[e*3+2]=-2.85+(Math.random()-.5)*.24,this.velocity[e*3]=(Math.random()-.5)*.35,this.velocity[e*3+1]=.6+Math.random()*.9,this.velocity[e*3+2]=(Math.random()-.5)*.15,this.life[e]=this.maxLife[e]=.9+Math.random()*1.4)}update(e,o,t){if(this.time+=e,o>0)for(this.spawnDebt+=e*o*(4+10*Math.max(0,Math.sin(this.time*1.3)*Math.sin(this.time*.71))**4);this.spawnDebt>=1;)this.spawn(),this.spawnDebt-=1;const a=Math.exp(-e*1.1);for(let i=0;i<this.capacity;i++){if(this.life[i]<=0){this.heat[i]=0;continue}this.life[i]=Math.max(0,this.life[i]-e);const r=this.seeds[i],n=this.time,l=this.life[i]/this.maxLife[i];this.velocity[i*3]=this.velocity[i*3]*a+(Math.sin(n*3.1+r)*.9+Math.sin(n*7.3+r*1.7)*.4+t*.6)*e,this.velocity[i*3+1]=this.velocity[i*3+1]*a+(.35*l-.05)*e,this.velocity[i*3+2]=this.velocity[i*3+2]*a+Math.sin(n*2.3+r*2.1)*.5*e,this.positions[i*3]+=this.velocity[i*3]*e,this.positions[i*3+1]+=this.velocity[i*3+1]*e,this.positions[i*3+2]+=this.velocity[i*3+2]*e,this.heat[i]=l**1.4}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.heat.needsUpdate=!0,this.geometry.attributes.velocity.needsUpdate=!0}dispose(){this.points.removeFromParent(),this.geometry.dispose(),this.material.dispose()}}const Xs=[256,256];function Jo(s,e,o,t,a){return(Tt(s+37,e+11,Xs,t,a)+Tt(e+5,o+71,Xs,t,a+3)+Tt(o+19,s+43,Xs,t,a+7))/3}const Va=[[.82,.35,.45,.78],[-.6,.25,.75,.8],[.1,.9,-.4,.62],[-.45,.3,-.85,.84],[.7,-.1,-.7,.86]].map(([s,e,o,t])=>({normal:new H(s,e,o).normalize(),d:t}));function sl(s){if(s===21)return Va;const e=new hi().setFromEuler(new di(Math.sin(s)*.5,s*2.4,Math.cos(s*1.7)*.4));return Va.map(({normal:o,d:t},a)=>({normal:o.clone().applyQuaternion(e),d:t-.1+.14*Math.abs(Math.sin(s*3.1+a))}))}function ja({detail:s=14,seed:e=21}={}){const o=sl(e);let t=new ui(1,s);t.deleteAttribute("normal"),t.deleteAttribute("uv"),t=mr(t);const a=t.attributes.position,i=new H,r=new H;for(let l=0;l<a.count;l++){r.fromBufferAttribute(a,l).normalize();const c=Jo(r.x*1.4,r.y*1.4,r.z*1.4,3,e)-.5,u=Jo(r.x*3.2,r.y*3.2,r.z*3.2,2,e+17)-.5,d=Jo(r.x*7,r.y*7,r.z*7,2,e+30)-.5,f=Math.pow(1-Math.min(1,Math.abs(Jo(r.x*2.6,r.y*2.6,r.z*2.6,2,e+50)-.5)*9),3);i.copy(r).multiplyScalar(1+c*.55+u*.12+d*.07-f*.035);for(const{normal:h,d:p}of o){const g=i.dot(h)-p;g>0&&i.addScaledVector(h,-g*.95*(1-Math.exp(-g*14)))}i.y*=.8,i.y<-.28&&(i.y=-.28+(i.y+.28)*.25),a.setXYZ(l,i.x,i.y,i.z)}const n=new Float32Array(a.count*2);for(let l=0;l<a.count;l++)n[l*2]=a.getX(l)*.9+a.getZ(l)*.55,n[l*2+1]=a.getY(l)*1.1+a.getZ(l)*.35;return t.setAttribute("uv",new it(n,2)),t.computeVertexNormals(),t}function al(s){const e=s.index.array,o=Array.from({length:s.attributes.position.count},()=>new Set);for(let t=0;t<e.length;t+=3){const[a,i,r]=[e[t],e[t+1],e[t+2]];o[a].add(i).add(r),o[i].add(a).add(r),o[r].add(a).add(i)}return o.map(t=>[...t])}function il(s,{thickness:e=.2}={}){const o=s.clone(),t=o.attributes.position,a=o.attributes.normal,i=new Float32Array(t.count),r=new H,n=new H;let l=-1/0;for(let h=0;h<t.count;h++)l=Math.max(l,t.getY(h));const c=.1+(l-.1)*.42,u=.1+(l-.1)*.7;for(let h=0;h<t.count;h++){r.fromBufferAttribute(t,h),n.fromBufferAttribute(a,h);const p=Jo(r.x*2.2,r.y*2.2,r.z*2.2,2,61)-.5,g=Gt.smoothstep(n.y+p*.35,.6,.92)*Gt.smoothstep(r.y+p*.1,c,u);if(i[h]=g,g>0)r.addScaledVector(n,.012).y+=e*g*(1+p*.5);else{const m=Gt.smoothstep(n.x*.6+p,-.25,.25),C=(1-Gt.smoothstep(r.y,.03,.15))*(1-Math.abs(n.y))*(.35+.65*m);if(C>.02){const b=Math.max(0,.16-r.y)*.26*C;r.x+=n.x*b+n.x*.015,r.z+=n.z*b+n.z*.015}else r.multiplyScalar(.9)}t.setXYZ(h,r.x,r.y,r.z)}const d=al(o),f=new Float32Array(t.array.length);for(let h=0;h<4;h++){f.set(t.array);for(let p=0;p<t.count;p++){if(i[p]<.2)continue;let g=0,m=0,C=0;for(const y of d[p])g+=t.getX(y),m+=t.getY(y),C+=t.getZ(y);const b=d[p].length,M=.6*i[p];f[p*3]+=(g/b-t.getX(p))*M,f[p*3+1]+=(m/b-t.getY(p))*M,f[p*3+2]+=(C/b-t.getZ(p))*M}t.array.set(f)}return t.needsUpdate=!0,o.computeVertexNormals(),o}const sa=[[-1.6,-4.5,.45],[2.2,-7.5,.35],[-3.8,-10,.7],[4.6,-3.2,.3],[.8,-12,.55],[-6.5,-6,.6],[6.5,-12.5,.8],[-1,-15,.5],[3.3,-1.5,.22]],Ts=sa.length*3,Xa=[[-3.2,-7],[3.6,-9.5],[.2,-13.5]],uo=s=>{const e=Math.sin(s*12.9898+78.233)*43758.5453;return e-Math.floor(e)};function rl({density:s=1,layout:e="auto"}={}){const o=Math.max(0,Math.min(Ts,Math.round(sa.length*s))),t=sa.slice(0,o);for(let a=t.length;a<o;a++)t.push([(uo(a)*2-1)*8,-2-uo(a+40)*14,.2+uo(a+80)*.45]);return e==="clustered"?t.map(([a,i,r],n)=>{const[l,c]=Xa[n%Xa.length];return[l+(a-l)*.3+(uo(n+120)-.5)*1.2,c+(i-c)*.3+(uo(n+160)-.5)*1.2,r]}):e==="scattered"?t.map(([a,i,r],n)=>[Math.max(-11,Math.min(11,a*1.7+(uo(n+200)-.5)*3)),Math.max(-19,Math.min(-1.2,-1.2+(i+1.2)*1.25+(uo(n+240)-.5)*2)),r]):t}const nl=`
  uniform float sgTracks;
  uniform vec4 sgTrail;   // xy : départ de la piste fraîche (sous la caméra), zw : arrivée (porte)
  uniform vec4 sgOldTrail;
  uniform float snowThickness; // épaisseur relative (1 = manteau de référence, voir snow-accumulation.js)
  float sgHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float sgNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
    return mix(mix(sgHash(i), sgHash(i + vec2(1, 0)), u.x), mix(sgHash(i + vec2(0, 1)), sgHash(i + vec2(1, 1)), u.x), u.y);
  }
  // Ellipse « signée » approchée (mètres) : < 0 à l'intérieur.
  float sgEllipse(vec2 q, vec2 r) { return (length(q / r) - 1.) * min(r.x, r.y); }
  // Tracé d'une piste : abscisse selon la profondeur, droite entre départ et arrivée plus une
  // flânerie nulle aux deux bouts. t : avancement (0 départ, 1 arrivée).
  float sgPathX(vec4 ends, float z, float wander, float seed, out float t) {
    t = clamp((ends.y - z) / (ends.y - ends.w), 0., 1.);
    float bend = sin(t * 3.14159);
    return mix(ends.x, ends.z, t) + wander * bend * (sin(z * .23 + seed) * .7 + sin(z * .61 + seed * 2.3) * .3);
  }
  // Empreinte de botte en repère local (x latéral, y vers la pointe) : semelle et talon.
  float sgBoot(vec2 q) {
    float sole = sgEllipse(q - vec2(0., .035), vec2(.058, .11));
    float heel = sgEllipse(q - vec2(0., -.098), vec2(.047, .052));
    return min(sole, heel);
  }
  // Une piste de pas : x = creux (0..1), y = bourrelet (0..1), z = profondeur relative.
  // fill0 : comblement de base (0 fraîche, 1 effacée) ; blur : flou d'anticrénelage (m).
  vec3 sgWalk(vec2 p, vec4 ends, float wander, float seed, float fill0, float stride, float blur) {
    float span = ends.y - ends.w;
    if (p.y > ends.y + .3 || p.y < ends.w - .3) return vec3(0.);
    float t;
    float x = sgPathX(ends, p.y, wander, seed, t);
    float lat = p.x - x;
    if (abs(lat) > .45 + blur) return vec3(0.);
    float u = (ends.y - p.y) / stride, k = floor(u);
    vec3 acc = vec3(0.);
    for (int j = 0; j < 2; j++) {
      float kk = k + float(j);
      float h1 = sgHash(vec2(kk, seed)), h2 = sgHash(vec2(kk + 17.3, seed * 1.7));
      float z = ends.y - (kk + (h1 - .5) * .08) * stride;
      float tz;
      float cx = sgPathX(ends, z, wander, seed, tz);
      float cx2 = sgPathX(ends, z - .1, wander, seed, tz);
      vec2 fwd = normalize(vec2(cx2 - cx, -.1));
      vec2 side = vec2(-fwd.y, fwd.x);           // à droite du marcheur
      float s = mod(kk, 2.) < 1. ? -1. : 1.;      // gauche, droite, gauche…
      vec2 c = vec2(cx, z) + side * s * (.1 + (h2 - .5) * .03);
      // Pointe légèrement ouverte vers l'extérieur.
      float a = s * (.1 + (h2 - .5) * .08);
      vec2 f2 = fwd * cos(a) + side * sin(a), s2 = vec2(-f2.y, f2.x);
      vec2 d = p - c, q = vec2(dot(d, s2), dot(d, f2));
      if (abs(q.y) > .25 || abs(q.x) > .16) continue;
      // Comblement : âge le long de la piste, congères qui en effacent par plaques, bout final.
      float fill = clamp(fill0 + (sgNoise(c * .7 + seed) - .45) * .55 + (h1 - .5) * .1, 0., .96);
      fill = max(fill, smoothstep(.2, .3, kk * stride - span * 1.04));
      float soft = .006 + fill * .03 + blur;      // la neige fraîche arrondit les arêtes
      float sd = sgBoot(q * (1. + fill * .12));
      float cav = 1. - smoothstep(-soft, soft, sd);
      // Fond : pointe enfoncée par la poussée, crampons visibles de près.
      float floorShape = .8 + .3 * smoothstep(-.1, .12, q.y) - .08 * step(.5, fract(q.y * 22.)) * step(blur, .01);
      float rim = exp(-pow((sd - .016 - soft * .5) / (.012 + soft), 2.)) * (.5 + .5 * smoothstep(-.05, .14, q.y));
      float live = 1. - fill;
      acc = max(acc, vec3(cav * live, rim * live, cav * floorShape * live));
    }
    // Au loin, les empreintes plus petites que le pixel deviennent une bande moyenne.
    float far = smoothstep(.015, .06, blur);
    float band = exp(-lat * lat / .05) * .85 * (1. - fill0);
    acc = mix(acc, vec3(band, 0., band), far);
    return acc;
  }
  // Traces animales : x = creux, z = profondeur.
  float sgPaw(vec2 d, vec2 r, float blur) { return 1. - smoothstep(-.004 - blur, .004 + blur, sgEllipse(d, r)); }
  vec3 sgFox(vec2 p, float blur) {
    // Renard : un seul fil d'empreintes en ligne droite (pose de la patte arrière dans l'avant).
    vec2 a = vec2(-4.8, 2.4), b = vec2(5.2, -12.5);
    vec2 ab = b - a, dir = normalize(ab);
    float len = length(ab), along = dot(p - a, dir), lat = dot(p - a, vec2(-dir.y, dir.x));
    if (abs(lat) > .12 + blur || along < -.1 || along > len) return vec3(0.);
    float stride = .32, k = floor(along / stride);
    float cav = 0.;
    for (int j = 0; j < 2; j++) {
      float kk = k + float(j), h = sgHash(vec2(kk, 41.));
      vec2 c = vec2((kk + (h - .5) * .15) * stride, (mod(kk, 2.) - .5) * .025);
      vec2 d = vec2(along, lat) - c;
      cav = max(cav, sgPaw(d.yx, vec2(.032, .04), blur));
    }
    float far = smoothstep(.04, .12, blur);
    cav = mix(cav * .8, exp(-lat * lat / .004) * .18, far);
    return vec3(cav, 0., cav * .6);
  }
  vec3 sgHare(vec2 p, float blur) {
    // Lièvre : groupes de quatre en Y (antérieures l'une derrière l'autre, postérieures
    // longues côte à côte devant), un groupe tous les 1,4 m.
    vec2 a = vec2(4.6, 3.), b = vec2(1.2, -10.5);
    vec2 ab = b - a, dir = normalize(ab), sd = vec2(-dir.y, dir.x);
    float len = length(ab);
    vec2 r = p - a;
    float along = dot(r, dir), lat = dot(r, sd);
    // Trajectoire un peu sinueuse.
    lat -= sin(along * .45) * .5;
    if (abs(lat) > .22 + blur || along < -.4 || along > len) return vec3(0.);
    float stride = 1.4, k = floor(along / stride + .5);
    float h = sgHash(vec2(k, 23.));
    vec2 g = vec2(along - (k + (h - .5) * .2) * stride, lat);
    float cav = 0.;
    cav = max(cav, sgPaw(vec2(g.y + .015, g.x + .2), vec2(.022, .03), blur));
    cav = max(cav, sgPaw(vec2(g.y - .01, g.x + .08), vec2(.022, .03), blur));
    cav = max(cav, sgPaw(vec2(g.y - .065, g.x - .14), vec2(.03, .075), blur));
    cav = max(cav, sgPaw(vec2(g.y + .065, g.x - .14), vec2(.03, .075), blur));
    float far = smoothstep(.04, .12, blur);
    cav = mix(cav * .8, exp(-lat * lat / .01) * .1, far);
    return vec3(cav, 0., cav * .7);
  }
  vec3 sgMarks(vec2 p, float blur) {
    if (sgTracks <= 0.) return vec3(0.);
    vec3 m = sgWalk(p, sgTrail, .75, 3.1, .05, .36, blur);
    vec3 old = sgWalk(p, sgOldTrail, .9, 8.4, .5, .38, blur * 1.5 + .012);
    m = max(m, old * vec3(1., .6, 1.));
    m = max(m, sgFox(p, blur));
    m = max(m, sgHare(p, blur));
    return m;
  }
  // Hauteur du micro-relief (mètres) ; detail : 0 au loin, 1 de près.
  float sgHeight(vec2 p, float detail, float blur, out vec3 marks) {
    vec2 wind = vec2(.86, .51);
    float along = dot(p, wind), across = dot(p, vec2(-wind.y, wind.x));
    float warp = sgNoise(p * .35) * 2.4 + sgNoise(p * 1.3) * .5;
    // Rides : crêtes asymétriques (pente douce au vent, abrupte sous le vent), amplitude irrégulière.
    float phase = fract(along * 1.3 + warp + across * .05 + sgNoise(p * 2.7) * .35);
    float ridge = smoothstep(0., .7, phase) * (1. - smoothstep(.7, 1., phase));
    // Plaques de rides discontinues : le vent ne sculpte pas toute la clairière.
    float strength = smoothstep(.45, .85, sgNoise(p * .3 + 4.)) * (.5 + .5 * sgNoise(p * 1.1 + 2.));
    float h = ridge * strength * .02;
    h += (sgNoise(p * .55 + 9.) - .5) * .09 * (1. + (snowThickness - 1.) * .8); // congères douces, plus grosses à mesure que la neige s'accumule
    h += (sgNoise(p * 9.0) - .5) * .006 * detail;           // grain de la croûte
    marks = sgMarks(p, blur);
    h += -marks.z * .055 + marks.y * .012;                  // creux, bourrelet
    return h;
  }
`,ll={from:[.55,7.5],to:[-1.8,-24.5]},cl={from:[3.4,7.5],to:[-1.1,-24.2]},ul=new H(.45,0,3.3);function hl(s,{tracks:e=!1,trail:o=ll,oldTrail:t=cl,followCabin:a="life-distant-cabin"}={}){const i={value:e?1:0},r={value:new Lo(...o.from,...o.to)},n={value:new Lo(...t.from,...t.to)};s.userData.snowSurface={tracks:i,trail:r,oldTrail:n};const l=Object.hasOwn(s,"onBeforeCompile")?s.onBeforeCompile:null,c=Object.hasOwn(s,"customProgramCacheKey")?s.customProgramCacheKey.call(s):"";if(e&&a){const u=Object.hasOwn(s,"onBeforeRender")?s.onBeforeRender:null,d=new H,f=[t.to[0]-o.to[0],t.to[1]-o.to[1]];let h=null,p=0;s.onBeforeRender=function(g,m,...C){u?.call(this,g,m,...C),!h?.parent&&p--<=0&&(h=m.getObjectByName(a)??null,p=120),h?.parent&&(d.copy(ul),h.localToWorld(d),r.value.z=d.x,r.value.w=d.z,n.value.z=d.x+f[0],n.value.w=d.z+f[1])}}return s.onBeforeCompile=(u,d)=>{l?.call(s,u,d),Object.assign(u.uniforms,{sgTracks:i,sgTrail:r,sgOldTrail:n,...$s,...vr,snowThickness:$s.snowThickness}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float snowThickness;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          vec3 sgN = normalize(mat3(modelMatrix) * objectNormal);
          transformed += objectNormal * (snowThickness - 1.) * .4 * smoothstep(.55, .9, sgN.y);
        }`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
${nl}`).replace("#include <emissivemap_fragment>",`{
        vec2 sgP = vWorldPos.xz;
        // Taille du pixel au sol : le relief plus fin que l'écran s'éteint au lieu de crénelé.
        float sgPix = length(fwidth(sgP));
        float sgDetail = 1. - smoothstep(.015, .06, sgPix);
        float sgRelief = 1. - smoothstep(.06, .35, sgPix);
        float sgUp = smoothstep(.55, .9, normalize(vWorldNormal).y);
        float sgBlur = sgPix * .5;
        float e = .015;
        vec3 mk, mk1, mk2;
        float h0 = sgHeight(sgP, sgDetail, sgBlur, mk);
        float hx = sgHeight(sgP + vec2(e, 0.), sgDetail, sgBlur, mk1);
        float hz = sgHeight(sgP + vec2(0., e), sgDetail, sgBlur, mk2);
        vec2 grad = vec2(hx - h0, hz - h0) / e * sgRelief * sgUp;
        normal = normalize(normal - (viewMatrix * vec4(grad.x, 0., grad.y, 0.)).xyz);
        // Croûte (sommets des rides, plaques au vent) un peu plus lisse et claire ;
        // creux et empreintes bleutés : la lumière y diffuse dans la neige avant de ressortir,
        // et le fond des empreintes, peu ouvert au ciel, est occulté. Le bourrelet de neige
        // repoussée, tassée et lisse, renvoie un peu plus de lumière.
        float crust = smoothstep(.45, .75, sgNoise(sgP * .23 + 2.)) * sgUp;
        float hollow = clamp(-h0 * 9., 0., 1.) * sgUp;
        float sgCav = mk.x * sgUp, sgDeep = mk.z * sgUp;
        diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .89, 1.04), hollow * .5);
        diffuseColor.rgb *= mix(vec3(1.), vec3(.6, .74, .97), clamp(sgCav * .45 + sgDeep * .4, 0., 1.));
        diffuseColor.rgb *= 1. + mk.y * .1 * sgUp;
        // Couche plus couvrante : plus blanche et plus lumineuse à mesure que la neige s'accumule ;
        // neutre à l'épaisseur de référence (1), plus terne au début.
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .97, 1.), clamp(snowThickness - 1., 0., 1.) * .55 * sgUp);
        diffuseColor.rgb *= 1. + (snowThickness - 1.) * .05 * sgUp;
        // Sol à faible couverture : neige fine et grise (sommets nus gris-bleu), blanc plein à 1.
        diffuseColor.rgb *= mix(vec3(1.), vec3(.84, .86, .9), (1. - snowCoverage) * sgUp);
        diffuseColor.rgb *= 1. + (crust - .5) * .07 + (sgNoise(sgP * 2.1) - .5) * .05 * sgDetail;
        roughnessFactor = clamp(roughnessFactor - crust * .18 + sgCav * .08 - mk.y * .1, .3, 1.);
      }
      #include <emissivemap_fragment>`)},s.customProgramCacheKey=()=>`${c}|snow-surface`,s}const dl=`
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,fl=`
  varying vec2 vUv;
  varying vec3 vWorld;
  uniform vec3 mistColor, moonDirection;
  uniform float time, amount;
  float mHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float mNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
    return mix(mix(mHash(i), mHash(i + vec2(1, 0)), u.x), mix(mHash(i + vec2(0, 1)), mHash(i + vec2(1, 1)), u.x), u.y);
  }
  void main() {
    vec2 p = vec2(vUv.x * 14. + time * .012, vUv.y * 2.2);
    float wisps = .55 * mNoise(p) + .3 * mNoise(p * 2.3 + 7.1 - time * .008) + .15 * mNoise(p * 5.1);
    float height = (1. - smoothstep(.05, .75, vUv.y)) * smoothstep(0., .06, vUv.y);
    float sides = smoothstep(0., .12, vUv.x) * (1. - smoothstep(.88, 1., vUv.x));
    float a = height * sides * mix(.55, 1.15, wisps) * amount;
    vec3 view = normalize(vWorld - cameraPosition);
    float glow = pow(max(0., dot(view, moonDirection)), 6.);
    vec3 color = mistColor * (1.18 + .9 * glow);
    gl_FragColor = vec4(color, clamp(a, 0., .75));
    #include <colorspace_fragment>
  }
`;function pl({fog:s,time:e,moonDirection:o,width:t=150,height:a=16,z:i=-41}){const r={mistColor:{value:s.color},time:e,amount:{value:.65},moonDirection:{value:o.clone().normalize()}},n=new et({uniforms:r,vertexShader:dl,fragmentShader:fl,transparent:!0,depthWrite:!1,fog:!1}),l=new j(new vt(t,a),n);l.name="valley-mist",l.position.set(0,a/2-1.2,i),l.userData.noAO=!0;const c={base:.65};return l.onBeforeRender=(u,d)=>{r.amount.value=d.fog?.density?c.base*Math.min(2,d.fog.density/.025):0},{mist:l,material:n,strength:c}}const qs=new Map;function ml(s=128){if(qs.has(s))return qs.get(s);const e=new Uint8Array(s*s*4),o=(a,i)=>{const r=Math.sin(a*127.1+i*311.7)*43758.5453;return r-Math.floor(r)};for(let a=0;a<s;a++)for(let i=0;i<s;i++){const r=o(Math.floor(i/2),Math.floor((a+i*.3)/9)),n=o(i*3.1,a*2.7),l=Math.round((.78+.22*r-.1*n)*255),c=(a*s+i)*4;e[c]=e[c+1]=e[c+2]=l,e[c+3]=255}const t=new Xt(e,s,s,Uo);return t.wrapS=t.wrapT=Eo,t.colorSpace=jt,t.needsUpdate=!0,qs.set(s,t),t}function xo(s,e,o=null,t=1){const a=s.attributes.position,i=new Float32Array(a.count*3),r=new ae,n=new ae(e);for(let l=0;l<a.count;l++){const c=a.getX(l),u=a.getY(l),d=a.getZ(l),f=Math.sin((c+t)*91.7+u*53.1+d*17.3)*.5+.5;r.copy(n).multiplyScalar(.9+.18*f);const h=o?.(c,u,d);h&&r.lerp(new ae(h[0]),h[1]),i.set([r.r,r.g,r.b],l*3)}return s.setAttribute("color",new it(i,3)),s}function yt(s=16777215,{roughness:e=.92,repeat:o=[3,3]}={}){const t=ml().clone();return t.needsUpdate=!0,t.repeat.set(...o),new ft({color:s,map:t,vertexColors:!0,roughness:e,sheen:.35,sheenRoughness:.7,sheenColor:16777215})}function Oo(s){return new ce({color:s,roughness:.7,vertexColors:!1})}function Je(s,e,o,t,a,i=[28,18]){const r=new Ot(1,i[0],i[1]).scale(s,e,o).translate(...t),n=new j(r,a);return n.castShadow=n.receiveShadow=!0,n}function fo(s,e,o,t,a,i=10){const r=new H().subVectors(e,s),n=r.length(),l=new $e(t,o,n,i,1,!1),c=new j(l,a);return c.position.copy(s).addScaledVector(r,.5),c.quaternion.setFromUnitVectors(new H(0,1,0),r.normalize()),c.castShadow=c.receiveShadow=!0,c}function Ui(s){return s.geometry.attributes.color||xo(s.geometry,16777215,null,1),s}const mt=(...s)=>Ui(Je(...s)),Ni=(...s)=>Ui(fo(...s));function os(s){s.updateMatrixWorld(!0);const e=new gr;return s.traverse(o=>{o.isMesh&&o.name!=="pet-shadow"&&e.expandByObject(o)}),s.position.y-=e.min.y,s.updateMatrixWorld(!0),s}function ha(s,e,o,t=.5){const a=ho(e,o,{kind:"round",opacity:t});a.position.y=.002,a.name="pet-shadow",s.add(a)}function vl(){const s=new ve;s.name="pet-dog";const e=yt(12618320,{repeat:[4,4]}),o=yt(16644332),t=yt(3876630,{repeat:[3,3]}),a=Oo(1314832),i=new ce({color:656900,roughness:.3}),r=mt(.3,.1,.13,[.04,.12,0],e,[40,24]);r.geometry=xo(r.geometry,12618320,(f,h)=>h>.165&&f>-.14&&f<.28?[7031339,.85]:null,2),s.add(r),s.add(mt(.07,.09,.1,[-.12,.1,0],o,[24,16])),s.add(mt(.12,.11,.1,[.19,.11,.05],yt(13933148,{repeat:[4,4]}))),s.add(mt(.05,.024,.036,[.22,.02,.12],o));const n=new Kt([[.3,.06,.12],[.36,.035,.16],[.25,.028,.19],[.08,.03,.18],[-.1,.04,.15]].map(f=>new H(...f))),l=new so(n,30,.04,10,!1);xo(l,12618320,(f,h,p)=>f<-.02?[15852486,1]:null,8);const c=new j(l,e);c.castShadow=!0,s.add(c);const u=new ve;u.position.set(-.26,.14,0),u.rotation.z=.18,s.add(u),u.add(mt(.085,.08,.08,[0,0,0],e)),u.add(mt(.13,.042,.048,[-.11,-.035,0],o)),u.add(mt(.024,.021,.028,[-.245,-.03,0],a)),u.add(mt(.012,.012,.012,[-.05,.03,.06],i),mt(.012,.012,.012,[-.05,.03,-.06],i));const d=[];for(const f of[1,-1]){const h=mt(.03,.075,.024,[.01,-.07,f*.08],t,[18,14]);h.rotation.x=f*.22,u.add(h),d.push(h)}for(const[f,h]of[[.075,e],[-.06,t]])s.add(Ni(new H(-.14,.1,f),new H(-.3,.022,f),.034,.026,h)),s.add(mt(.042,.02,.036,[-.32,.02,f],o));return ha(s,1,.42,.5),os(s),{group:s,update(f){const h=Math.sin(f*2*Math.PI/3.2);r.scale.y=1+.025*(h*.5+.5),u.position.y=.14+.002*h;const p=f/17%1,g=p<.03?Math.sin(p/.03*Math.PI)*.2:0;d[0].rotation.x=.22+g}}}function gl(){const s=new ve;s.name="pet-rabbit";const e=yt(10915706,{repeat:[3,3]}),o=yt(14866116),t=Oo(14258828),a=yt(4865331),i=Je(.1,.14,.11,[0,.13,0],e);i.geometry=xo(i.geometry,10915706,(l,c)=>c<.06&&l<.02?[14866116,.6]:null,3),s.add(i),s.add(Je(.07,.09,.075,[-.03,.1,0],o));for(const l of[.065,-.065])s.add(Je(.07,.055,.05,[.02,.045,l],e)),s.add(Je(.065,.02,.03,[-.05,.018,l],e));for(const l of[.035,-.035])s.add(fo(new H(-.07,.085,l),new H(-.09,.01,l),.014,.011,e));const r=new ve;r.position.set(-.03,.26,0),s.add(r),r.add(Je(.07,.065,.065,[0,0,0],e)),r.add(Je(.035,.03,.03,[-.058,-.025,0],o));const n=Je(.011,.009,.011,[-.07,-.01,0],t);r.add(n);for(const l of[.035,-.035])r.add(Je(.009,.009,.009,[-.04,.015,l],a));for(const l of[1,-1]){const c=new ve;c.position.set(0,.05,l*.03),r.add(c);const u=Je(.022,.09,.012,[0,.09,0],e),d=Je(.0095,.075,.006,[-.002,.09,0],t);c.add(u,d),c.rotation.z=-.08*l,l>0?c.rotation.x=.1:c.rotation.x=-.1}return s.add(Je(.04,.04,.04,[.11,.05,0],yt(16052714))),s.scale.setScalar(1.5),ha(s,.3,.22,.45),os(s),{group:s,update(l){const c=Math.sin(l*2*Math.PI/3);i.scale.y=1+.018*(c*.5+.5);const u=Math.sin(l*2*Math.PI*3.5)*Math.sin(l*.9)>.2?1:0;n.scale.setScalar(1+.12*u),r.rotation.y=.03*Math.sin(l*.27)}}}function xl(){const s=new ve;s.name="pet-owl";const e=yt(9071942,{repeat:[3,3]}),o=yt(14207142),t=Oo(4866098),a=new ce({color:15769632,emissive:4202496,roughness:.3}),i=new ce({color:789e3,roughness:.5}),r=xo(new Ot(1,28,18).scale(.085,.11,.08).translate(0,.12,0),7033912,(c,u)=>u<.05?[14207142,.6]:null,4);s.add(new j(r,e));for(const c of[1,-1])s.add(Je(.03,.08,.02,[.005,.12,c*.075],e));const n=new ve;n.position.set(0,.25,0),s.add(n),n.add(Je(.085,.075,.08,[0,0,0],e)),n.add(Je(.066,.068,.02,[-.052,0,0],o));for(const c of[1,-1]){n.add(Je(.027,.027,.014,[-.083,.015,c*.032],a)),n.add(Je(.012,.012,.01,[-.093,.015,c*.032],i));const u=new j(new ao(.018,.05,8).translate(0,.025,0),e);u.position.set(0,.07,c*.04),u.rotation.z=c*.15,u.castShadow=!0,n.add(u)}const l=new j(new ao(.012,.026,8).rotateZ(Math.PI/2).translate(-.092,-.012,0),t);n.add(l);for(const c of[.03,-.03])s.add(Je(.02,.022,.02,[0,.02,c],e)),s.add(Je(.018,.008,.012,[-.012,.006,c],t));return s.add(fo(new H(0,.05,0),new H(.04,-.02,0),.03,.028,e)),s.scale.setScalar(1.6),os(s),{group:s,update(c){const u=Math.sin(c*2*Math.PI/26);n.rotation.y=.7*Math.sign(u)*Math.pow(Math.abs(u),.7),n.rotation.z=.03*Math.sin(c*.4)}}}function wl(){const s=new ve;s.name="pet-robin";const e=yt(9206350,{repeat:[2,2]}),o=yt(16734738,{repeat:[2,2]}),t=yt(15326404),a=Oo(5917248),i=Oo(3024418),r=new ce({color:328451,roughness:.3}),n=mt(.046,.042,.04,[.014,.05,0],e);s.add(n),s.add(mt(.042,.04,.04,[-.036,.034,0],o)),s.add(mt(.026,.022,.024,[.02,.032,0],t));const l=new ve;l.position.set(-.042,.1,0),s.add(l),l.add(mt(.03,.03,.029,[0,0,0],e)),l.add(mt(.017,.016,.018,[-.012,-.016,0],o)),l.add(mt(.007,.007,.006,[-.02,.008,.016],r),mt(.007,.007,.006,[-.02,.008,-.016],r)),l.add(new j(new ao(.0065,.022,6).rotateZ(Math.PI/2).translate(-.04,-.004,0),i));for(const u of[.011,-.011])s.add(Ni(new H(.005,.03,u),new H(.005,0,u),.004,.0035,a,6));const c=mt(.022,.006,.016,[.08,.07,0],e);return c.rotation.z=.5,s.add(c),s.scale.setScalar(4.6),os(s),{group:s,update(u){const d=Math.sin(u*2*Math.PI/2.6);n.scale.y=1+.04*(d*.5+.5);const f=u/11%1;l.rotation.z=f<.04?.25*Math.sin(f/.04*Math.PI):0}}}function bl(){const s=new ve;s.name="pet-fox";const e=yt(12869674,{repeat:[4,4]}),o=yt(15920095),t=yt(1906452),a=Oo(854537),i=new ce({color:854278,roughness:.25}),r=Je(.2,.085,.09,[0,.24,0],e,[36,22]);r.geometry=xo(r.geometry,12869674,(f,h,p)=>h<.17&&f<-.02&&Math.abs(p)<.06?[15920095,.8]:h<.12?[1906452,.6]:null,6),s.add(r),s.add(Je(.075,.07,.07,[-.13,.19,0],o));for(const f of[.055,-.055])s.add(fo(new H(-.13,.19,f),new H(-.15,.02,f),.024,.014,e)),s.add(fo(new H(-.15,.07,f),new H(-.15,0,f),.016,.012,t)),s.add(fo(new H(.13,.19,f),new H(.14,.03,f),.03,.016,e)),s.add(fo(new H(.14,.07,f),new H(.14,0,f),.02,.014,t));const n=new ve;n.position.set(-.22,.33,0),n.rotation.z=.3,s.add(n),n.add(Je(.075,.06,.06,[0,0,0],e)),n.add(Je(.07,.03,.035,[-.09,-.025,0],o)),n.add(Je(.035,.025,.028,[-.085,-.005,0],e)),n.add(Je(.012,.011,.011,[-.128,-.01,0],a));for(const f of[1,-1])n.add(Je(.012,.01,.01,[-.05,.025,f*.035],i));const l=[];for(const f of[1,-1]){const h=new j(new ao(.038,.085,10,1).translate(0,.042,0),e);h.position.set(.03,.05,f*.04),h.rotation.z=-.1,h.rotation.x=f*.12,h.castShadow=!0;const p=new j(new ao(.02,.05,8,1).translate(0,.027,0),t);p.position.set(.03,.048,f*.04),p.rotation.copy(h.rotation),n.add(p),n.add(h),l.push(h)}const c=new Kt([[.18,.27,0],[.3,.25,.02],[.42,.2,.03],[.52,.14,.02]].map(f=>new H(...f))),u=new so(c,24,.062,12,!1);xo(u,12869674,(f,h,p)=>f>.44?[15920095,1]:null,7);const d=new j(u,e);return d.castShadow=!0,s.add(d),ha(s,.6,.24,.4),os(s),{group:s,update(f){const h=Math.sin(f*2*Math.PI/3.4);r.scale.y=1+.018*(h*.5+.5),n.rotation.y=.04*Math.sin(f*.31),d.rotation.y=.06*Math.sin(f*.8);const p=f/19%1;l[0].rotation.z=-.1+(p<.03?.2*Math.sin(p/.03*Math.PI):0)}}}const yl=`
  varying vec2 uv0;
  varying vec3 vWorld;
  void main() {
    uv0 = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Ml=`
  varying vec2 uv0;
  varying vec3 vWorld;
  uniform float time;
  uniform float intensity;
  uniform int style;
  // Modèle d'aurore : vitesse d'ondulation, teintes du bas (primary) et du haut (secondary).
  uniform float auroraSpeed;
  uniform vec3 primary, secondary;
  #define T (time * auroraSpeed)
  float hash(float n) { return fract(sin(n) * 43758.5453); }
  float noise(float x) { float i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f); return mix(hash(i), hash(i+1.0), f); }
  // Ligne de base d'un voile et sa pente : plis lents, plus petites ondulations qui se propagent.
  float fold(float x, float seed) {
    return .06*sin(x*2.1 + seed + T*.05) + .065*sin(x*5.3 - seed*1.7 - T*.09) + .035*sin(x*9.7 + seed*3.1 + T*.17)
      + .04*(noise(x*4.0 + seed*7.0 + T*.04) - .5);
  }
  // Un voile : retourne (luminance, hauteur relative au-dessus du bord).
  vec2 curtain(vec2 uv, float seed, float level, float reach) {
    float x = uv.x * 3.0;
    float base = level + fold(x, seed);
    float slope = (fold(x + .01, seed) - fold(x - .01, seed)) / .02;
    float y = uv.y - base;
    // Bord inférieur net, maximum juste au-dessus, décroissance vers le haut plus ou moins longue.
    float edge = smoothstep(-.006, .012, y);
    float height = y / reach;
    float body = edge * (exp(-max(height, 0.0) * 2.2) * .8 + .2 * exp(-max(height, 0.0) * .6)) * (1.0 - smoothstep(.75, 1.4, height));
    // Sous le bord : la lumière du voile, diffusée par l'air et la brume, fond progressivement vers
    // le bas (pas d'aplat sombre à bord net sous l'aurore).
    body += (1.0 - edge) * (.34 * exp(max(y, -1.0) * 6.0) + .14 * exp(max(y, -1.0) * 1.8));
    // Liseré lumineux : c'est le bord inférieur de l'aurore qui est net, et il brille.
    body += edge * .55 * exp(-max(height, 0.0) * 22.0);
    // Pli vu par la tranche : la lumière traverse plus de voile.
    float folds = 1.0 + 1.6 * smoothstep(.15, 1.2, abs(slope));
    // Rayons fins verticaux qui glissent le long du voile.
    float drift = T * (.25 + .1 * seed);
    float rays = .35 + .65 * noise(uv.x*230.0 + seed*40.0 + drift*8.0) * (.5 + .5*noise(uv.x*61.0 - drift*3.0 + seed*9.0));
    rays = mix(rays, 1.0, .25 * smoothstep(0.0, .1, -y + .1));
    rays = mix(1.0, rays, edge);
    // Chaque voile n'occupe qu'une partie du ciel : il naît, s'étire et s'efface le long de l'horizon.
    float presence = smoothstep(.28, .62, noise(x * .9 + seed * 5.3 + T * .015));
    return vec2(body * folds * rays * presence, max(height, 0.0));
  }
  void main() {
    vec2 uv = uv0;
    if (style == 2) uv = vec2(uv.x*1.4, uv.y + .06*sin(uv.x*27.0+T*.09));
    vec2 a1 = curtain(uv, 0.0, .45, .34), a2 = curtain(uv, 2.7, .56, .24), a3 = curtain(uv, 5.1, .38, .18);
    float a = a1.x + .65*a2.x + .4*a3.x;
    float h = (a1.x*a1.y + .65*a2.x*a2.y + .4*a3.x*a3.y) / max(a, 1e-4);
    if (style == 1) {
      float arc = uv.y - .5 + .9*(uv.x-.5)*(uv.x-.5) - .014*sin(T*.12);
      float above = max(arc, 0.0);
      float lit = smoothstep(-.008, .01, arc);
      a = (lit * exp(-above*9.0) * (.6 + .4*noise(uv.x*180.0 + T*.6)) + (1.0 - lit) * (.3 * exp(max(arc, -1.0) * 6.0) + .12 * exp(max(arc, -1.0) * 1.8))) * .9;
      h = above * 4.0;
    }
    // Pulsation lente, décalée le long du voile.
    a *= .72 + .28 * sin(T*.31 + uv.x*4.0) * sin(T*.17 + 1.3);
    float fade = smoothstep(0.0, .15, uv0.x) * (1.0 - smoothstep(.85, 1.0, uv0.x)) * (1.0 - smoothstep(.8, 1.0, uv0.y)) * smoothstep(0.0, .2, uv0.y);
    // Extinction par la brume vers l'horizon (hauteur angulaire vue depuis la caméra).
    float elevation = normalize(vWorld - cameraPosition).y;
    // Près de l'horizon, le voile s'éteint mais sa lumière diffuse subsiste en lueur douce.
    float clear = smoothstep(.0, .16, elevation);
    a = mix(min(a, .25) * .5, a, clear);
    vec3 green = vec3(.1, 1.0, .42);
    vec3 red = vec3(.7, .08, .42);
    vec3 color = mix(green * primary, red * secondary, smoothstep(.25, 1.0, h));
    // Liseré rose-magenta sous le bord inférieur des voiles les plus actifs.
    color += vec3(.5, .05, .3) * primary * exp(-h * 40.0) * .25;
    if (style == 2) color = mix(vec3(.69,.12,.48) * primary, vec3(.22,.15,.65) * secondary, clamp(h, 0.0, 1.0));
    gl_FragColor = vec4(color * a * fade * .4 * intensity, 1.0);
  }
`,Sl=`
  attribute float phase;
  attribute float magnitude;
  attribute vec3 tint;
  varying float brightness;
  varying vec3 vTint;
  varying float vSize;
  uniform float time;
  void main() {
    vec3 dir = normalize(position);
    float low = 1.0 - smoothstep(.05, .6, dir.y);
    float scint = .06 + .4 * low;
    float flicker = sin(time*(2.3 + fract(phase)*4.0) + phase) * .6 + sin(time*(5.1 + fract(phase*3.7)*3.0) + phase*2.0) * .4;
    brightness = magnitude * (1.0 + scint * flicker) * (1.0 - .6 * low);
    vTint = tint;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
    vSize = 2.0 + magnitude * 2.6;
    gl_PointSize = vSize;
  }
`,Tl=`
  varying float brightness;
  varying vec3 vTint;
  varying float vSize;
  void main() {
    vec2 q = (gl_PointCoord - .5) * vSize;
    float r2 = dot(q, q);
    // Cœur ponctuel (étalé sur ~1 px) et halo de diffusion très faible pour les plus brillantes.
    float core = exp(-r2 * 1.1);
    float halo = exp(-r2 * .18) * .06 * smoothstep(.8, 1.6, brightness);
    float light = brightness * (core + halo);
    gl_FragColor = vec4(vTint * light * 2.2, 1.0);
  }
`;function Ht(s,e){const o=Math.max(0,-e-18)*.06,t=(Tt(s*.18+50,-e*.18+50,[100,100],4,3)-.5)*.25,a=Math.min(1,Math.abs(e)*.1),i=Math.max(0,Tt(s*.08+31,-e*.11+7,[80,80],3,17)-.38)*1.6,r=Cl(Math.abs(s),2.5,13)*.55;return Fi(s,e)+t*a+(i+r)*a+o*Tt(s*.05+10,-e*.05+10,[40,40],3,9)*6}function Cl(s,e,o){const t=Math.min(1,Math.max(0,(s-e)/(o-e)));return t*t*(3-2*t)}function Pl(s,e,o){let t=0;for(const a of o){const i=s-a.x,r=e-a.z,n=.85*a.scale;if(Math.abs(i)>n||Math.abs(r)>n)continue;const l=1-Math.min(1,Math.hypot(i,r)/n);t=Math.max(t,.07*a.scale*l*l*(3-2*l))}return t}function qa(s,{lift:e=.6,from:o=1,to:t=15}={}){const a=s.onBeforeCompile,i=s.customProgramCacheKey;return s.onBeforeCompile=(r,n)=>{a.call(s,r,n),r.fragmentShader=r.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
        #ifdef FOG_EXP2
          float fogFactor = 1.0 - exp(- fogDensity * fogDensity * vFogDepth * vFogDepth);
        #else
          float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
        #endif
        float hazeLift = smoothstep(${o.toFixed(2)}, ${t.toFixed(2)}, vWorldPos.y);
        fogFactor *= mix(1.0, ${e.toFixed(3)}, hazeLift);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * mix(1.25, 1.0, hazeLift), fogFactor);
      #endif`)},s.customProgramCacheKey=()=>`${i.call(s)}|aerial${e}`,s}function Al(s,e,o,t){const a=new Float32Array(s.count);for(let i=0;i<t;i++){for(let r=0;r<o;r++)for(let n=0;n<e;n++){let l=0,c=0;for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){const f=r+u,h=n+d;if(f<0||f>=o||h<0||h>=e)continue;const p=u||d?1:4;l+=s.getY(f*e+h)*p,c+=p}a[r*e+n]=l/c}for(let r=0;r<s.count;r++)s.setY(r,a[r])}}function aa(s,e,o,t,a=1,i=1){const r=Math.min(.85,.5*a),n=g=>1+g+g*g+g**3+g**4,l=n(.5)/n(r),c=Math.round(220*i),u=Math.round(90*i),d=new vt(s,e,c,u);d.rotateX(-Math.PI/2);const f=d.attributes.position,h=f.clone(),p=f.clone();for(let g=0;g<f.count;g++){const m=f.getX(g),C=f.getZ(g),b=m/s+.5,M=C/e+.5;let y=0,A=1,D=1,O=1;for(let Y=0;Y<5;Y++){const re=1-Math.abs(Tt(b*4*D+t,M*2*D+t,[400,400],2,t+Y)*2-1),Te=re*re*O;O=Math.min(1,Te*2),y+=Te*A,A*=r,D*=2.1}y*=l;const U=Math.sin(Math.PI*Math.min(1,Math.max(0,M)))*(1-Math.pow(Math.abs(b-.5)*2,4));f.setY(g,Math.max(0,y*o*U-1));const X=.68+.23*Math.cos(b*14+t)+.09*Math.sin(b*29+M*3);h.setY(g,(.16*y+X)*o*U*1.25);const W=Tt(b*8+t,M*5,[20,20],3,t),ee=Math.max(0,1-2.6*Math.abs(Math.sin(b*19+M*2+t+W*2)));p.setY(g,(.69*y+ee*(.55+.28*y))*o*U)}for(const g of[f,h,p])Al(g,c+1,u+1,2);return d.computeVertexNormals(),d.morphAttributes.position=[h,p],d.morphAttributes.normal=[h,p].map(g=>{const m=new Qt;return m.setIndex(d.index),m.setAttribute("position",g),m.computeVertexNormals(),m.attributes.normal}),d}function Bi(s,{night:e=!1,textures:o,quality:t="medium",seed:a=0,hiddenBase:i=[]}={}){const r=new fi(xr.night.fog,.025);s.fog=r;const n=new pi(9414856,1712688,.35);n.name="ambient-light",s.add(n);const l=new ia(12111344,1.6);l.name="moonlight",l.position.set(-7,12,4),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.camera.left=-16,l.shadow.camera.right=16,l.shadow.camera.top=16,l.shadow.camera.bottom=-16,l.shadow.camera.far=40,l.shadow.bias=-4e-4,l.shadow.normalBias=.03,l.shadow.radius=3,s.add(l);const c=mi(s,o.moon());c.material.uniforms.moonDirection.value.set(-.32,.3,-1).normalize();const u=o.pbr("snow",{},[30,30]),d=w=>hl(Ao(new ce({...u,color:14674162,roughness:.9,normalScale:new Ge(1.2,1.2)}),{glints:1.5,glintScale:34}),{tracks:w}),f=d(!0),h=d(!1),p=[];for(let w=0;w<64;w++){const G=(w%2?1:-1)*((e?5:2.8)+w%8*.82+.55*Math.sin(w*3.1+a)),Z=(e?-6:-2.5)-Math.floor(w/16)*4.5-w%5*.9,de=.65+Math.abs(Math.sin(w*2.17+a*.4))*.8;p.push({x:G,z:Z,y:Ht(G,Z)-.05-.3*de,scale:de,rotation:w*.7+a,seed:w+1+a*97})}const g=[];for(let w=0;w<180;w++){const k=Math.floor(w/45),G=-38+w%45*1.75+Math.sin(w*7.1+a)*.8,Z=-22-k*4.5-Math.abs(Math.sin(w*3.3))*3;if(Math.abs(G)<3&&k===0&&e)continue;const de=1.1+Math.abs(Math.sin(w*1.9))*.9;if(t==="low"&&w%2)continue;const J=t==="low"?de*1.14:de;g.push({x:G,z:Z,y:Ht(G,Z)-.1-.3*J,scale:J,rotation:w,seed:100+w})}const m=t==="low"?120:180,C=new vt(90,90,m,m),b=C.attributes.position,M=5,y=new Map,A=(w,k)=>w*1e3+k;for(const w of[...p,...g]){const k=A(Math.floor(w.x/M),Math.floor(w.z/M));y.has(k)||y.set(k,[]),y.get(k).push(w)}const D=[],O=new Float32Array(b.count*3);for(let w=0;w<b.count;w++){const k=b.getX(w),G=-b.getY(w),Z=Math.floor(k/M),de=Math.floor(G/M);D.length=0;for(let Ke=-1;Ke<=1;Ke++)for(let gt=-1;gt<=1;gt++){const Ct=y.get(A(Z+Ke,de+gt));Ct&&D.push(...Ct)}const J=Pl(k,G,D);b.setZ(w,Ht(k,G)-J);let ue=0;for(const Ke of D){const gt=k-Ke.x,Ct=G-Ke.z,Jt=2.2*Ke.scale;Math.abs(gt)>Jt||Math.abs(Ct)>Jt||(ue+=Math.exp(-(gt*gt+Ct*Ct)/(Jt*Jt*.35)))}const De=Math.min(1,ue*.45)*.28+Math.min(1,J*6)*.08;O[w*3]=1-De*1.15,O[w*3+1]=1-De*.95,O[w*3+2]=1-De*.6}C.setAttribute("color",new it(O,3)),C.computeVertexNormals(),f.vertexColors=!0,qa(f,{lift:.7,from:2,to:9});const U=new j(C,f);U.name="snow-ground",U.rotation.x=-Math.PI/2,U.receiveShadow=!0;const X=ra({textures:o,hidden:wr(i),stands:[{trees:p,quality:t,foreground:!0,lite:t==="low"},{trees:g,quality:t==="high"?"medium":"low",lite:t==="low"}]});s.add(...X.meshes,U);const W=c.material.uniforms.time,ee=br(W,{quality:t}),Y=e?-4.6:-3.2,re=-27;ee.position.set(Y,Ht(Y,re)-.05,re),ee.rotation.y=.38,ee.scale.setScalar(.85),La(s,{minX:Y-2.8,maxX:Y+2.8,minZ:re-2.6,maxZ:re+2.6});for(let w=-13;w>re;w-=1.5){const k=Y*(8-w)/(8-re),G=.9+(w- -13)/(re- -13)*.9;La(s,{minX:k-G,maxX:k+G,minZ:w-.9,maxZ:w+.9})}s.add(ee);const Te=p.filter(w=>w.z<-5&&w.z>-15).sort((w,k)=>Math.abs(w.x)-Math.abs(k.x)).slice(0,5).map((w,k)=>{const G=w.scale*3.6,Z=w.x-Math.sign(w.x)*G*.16,de=w.z+G*.08;return{x:Z,y:w.y+G*(.42+.1*(k%3)),z:de,period:[14,19,23,29,17][k],groundY:Ht(Z,de)}}),K=yr(W,Te);s.add(K);const ie=o.pbr("stone",{tone:[.36,.35,.34],cells:3,seed:13},[1,1]),We=Ao(new ce({...ie,roughness:.95}),{snowCover:.3}),ze=[21,5,38].map(w=>ja({detail:t==="low"?8:14,seed:w}));function Ve(w,k){const G=il(w,{thickness:k}),Z=G.attributes.uv;for(let de=0;de<Z.count;de++)Z.setXY(de,Z.getX(de)*.006,Z.getY(de)*.006);return G}const Le=new ve,Ue=new ve;Le.name="rocks",Ue.name="rocks-snow";const R=ze.map(w=>new Mt(w,We,Ts)),te=ze.map(w=>new Mt(Ve(w,.2),h,Ts));Le.add(...R),Ue.add(...te);const fe=ja({detail:t==="low"?4:7,seed:63}),Me=new Mt(fe,We,16),he=new Ro,ge=new Mt(Ve(fe,.26),h,16);for(let w=0;w<Me.count;w++){const k=J=>{const ue=Math.sin((w+1)*12.9898+J*78.233)*43758.5453;return ue-Math.floor(ue)},G=(k(1)*2-1)*10,Z=-1.5-k(2)*17,de=.2+k(3)*.17;he.position.set(G,Ht(G,Z)-de*.3,Z),he.rotation.set((k(4)-.5)*.6,k(5)*6.3,(k(6)-.5)*.6),he.scale.set(de*(1+k(7)*.5),de*(.7+k(8)*.4),de),he.updateMatrix(),Me.setMatrixAt(w,he.matrix),ge.setMatrixAt(w,he.matrix),Me.setColorAt(w,new ae().setScalar(.8+k(9)*.35))}Me.castShadow=Me.receiveShadow=!0,Me.computeBoundingSphere(),ge.castShadow=ge.receiveShadow=!0,ge.computeBoundingSphere(),Le.add(Me),Ue.add(ge);for(const w of R)for(let k=0;k<Ts;k++)w.setColorAt(k,new ae(1,1,1));const ne=new ae,N=new Ro;function F(w,[k,G,Z],de,J){Z*=J;const ue=Ht(k,G);N.position.set(k,ue-Z*.1,G),N.rotation.set(.07*Math.sin(w*2.3),w*1.3,.06*Math.cos(w*1.7)),N.scale.set(Z*(1.15+.25*Math.sin(w*3.1)),Z*(.9+.2*Math.cos(w*2.2)),Z*(1+.2*Math.sin(w*1.4))),N.updateMatrix(),(de==="slate"||de==="moraine")&&(N.matrix.decompose(N.position,N.quaternion,N.scale),de==="slate"?(N.scale.multiply(new H(1.7,.6,.92)),N.rotation.z=.08*Math.sin(w+1),N.position.y=ue+N.scale.y*.17):(N.scale.multiply(new H(.84,1.3,1.14)),N.rotation.y+=w*.45),N.updateMatrix());const De=w%R.length,Ke=Math.floor(w/R.length);R[De].setMatrixAt(Ke,N.matrix),te[De].setMatrixAt(Ke,N.matrix);const gt=.82+.3*(.5+.5*Math.sin(w*5.3+1.1));ne.setRGB(gt*(1+.05*Math.sin(w*2.9)),gt,gt*(1-.05*Math.sin(w*2.9))),R[De].setColorAt(Ke,ne)}function Ae(w,{density:k,scale:G,layout:Z}){const de=rl({density:k,layout:Z});de.forEach((J,ue)=>F(ue,J,w,G)),R.forEach((J,ue)=>{const De=te[ue];J.count=De.count=Math.max(0,Math.ceil((de.length-ue)/R.length)),J.instanceMatrix.needsUpdate=De.instanceMatrix.needsUpdate=!0,J.instanceColor&&(J.instanceColor.needsUpdate=!0),J.computeBoundingSphere(),De.computeBoundingSphere()})}Ae("granite",{density:1,scale:1,layout:"auto"});for(const w of[...R,...te])w.castShadow=w.receiveShadow=!0;s.add(Le,Ue);const se={layout:"granite|1|1|auto",look:"granite|#ffffff|1",cap:1},oe=We.userData.enhanced.snowCover;function pe(w,k){const G=w!=="none";if(Le.visible=G,Ue.visible=G&&k.snowCover>0,!G)return;const Z=`${w}|${k.density}|${k.scale}|${k.layout}`;se.layout!==Z&&(Ae(w,k),se.layout=Z);const de=`${w}|${k.tint}|${k.snowCover}`;se.look!==de&&(We.color.setHex({granite:16777215,slate:10135475,moraine:13615010}[w]).multiply(new ae(k.tint)),We.roughness=w==="moraine"?.69:.95,oe.value=.18*k.snowCover,se.look=de),k.snowCover>0&&se.cap!==k.snowCover&&(te.forEach((J,ue)=>{const De=J.geometry;J.geometry=Ve(ze[ue],.2*k.snowCover),De.dispose(),J.computeBoundingSphere()}),se.cap=k.snowCover)}const Ee=320,Ie=new Float32Array(Ee*3),tt=new Float32Array(Ee),je=new Float32Array(Ee),Xe=new Float32Array(Ee*3);let rt=917;const st=()=>((rt=rt*16807%2147483647)-1)/2147483646,me=new ae;for(let w=0;w<Ee;w++){const k=st()*Math.PI*2,G=Math.asin(.03+st()*.97);Ie[w*3]=Math.cos(k)*Math.cos(G)*60,Ie[w*3+1]=Math.sin(G)*60,Ie[w*3+2]=Math.sin(k)*Math.cos(G)*60,tt[w]=st()*100,je[w]=.12+Math.pow(st(),7)*2.2;const Z=st();me.setRGB(...Z<.2?[.72,.82,1]:Z<.75?[.95,.95,1]:Z<.92?[1,.9,.74]:[1,.76,.55]),Xe.set([me.r,me.g,me.b],w*3)}const at=new Qt;at.setAttribute("position",new it(Ie,3)),at.setAttribute("phase",new it(tt,1)),at.setAttribute("magnitude",new it(je,1)),at.setAttribute("tint",new it(Xe,3));const E=new et({uniforms:{time:{value:0}},vertexShader:Sl,fragmentShader:Tl,transparent:!0,depthWrite:!1,blending:Zt,fog:!1}),S=new Ls(at,E);S.frustumCulled=!1,S.renderOrder=-9,S.name="stars",s.add(S);const P=new et({uniforms:{time:{value:0},intensity:{value:1},style:{value:0},auroraSpeed:{value:1},primary:{value:new ae(1,1,1)},secondary:{value:new ae(1,1,1)}},vertexShader:yl,fragmentShader:Ml,transparent:!1,depthWrite:!1,side:zt,blending:Zt,fog:!1}),x=new j(new vt(110,30,1,1),P);x.position.set(4,16,-55),x.rotation.x=.25,x.renderOrder=-8,x.userData.noAO=!0,x.name="aurora",s.add(x);const L=pl({fog:r,time:P.uniforms.time,moonDirection:c.material.uniforms.moonDirection.value});s.add(L.mist);let B=null;if(!e){const w=qa(Ao(new ce({...o.pbr("stone",{tone:[.2,.21,.24],cells:10,seed:51},[18,6]),roughness:.95}),{snowCover:1,snowColor:13819114,glints:0}),{lift:.62,from:3,to:16});B=new j(aa(210,40,17,7,1.1,t==="low"?.55:1),w),B.name="far-range",B.position.set(0,-1,-84),s.add(B)}const q={y:x.position.y,z:x.position.z,half:15};let xe=null;function qe(w){const k=Do(w);pe(k.rockModel,St(k,"rockModel"));const G=St(k,"auroraModel");x.scale.y=G.height,x.position.y=q.y+q.half*(G.height-1)*Math.cos(x.rotation.x),x.position.z=q.z-q.half*(G.height-1)*Math.sin(x.rotation.x),P.uniforms.auroraSpeed.value=G.speed,P.uniforms.primary.value.set(G.primary),P.uniforms.secondary.value.set(G.secondary),P.uniforms.style.value={curtains:0,arc:1,ribbons:2}[k.auroraModel];const Z=c.setMood(k.skyMood,k.moonLight);c.material.uniforms.starsOn.value=k.stars?{night:1,blueHour:.08,dusk:0}[k.skyMood]:0,r.color.setHex(Z.fog),P.uniforms.intensity.value=({night:.55,blueHour:.08,dusk:.015}[k.skyMood]??.55)*G.intensity,S.visible=k.stars&&k.skyMood==="night",l.color.setHex(Z.moonLight),l.intensity=1.6*k.moonLight*(k.skyMood==="night"?1:.8),n.intensity=.12+.3*Z.ambient,Ds.glintDirection.value.copy(l.position).normalize(),Ds.glintStrength.value=k.moonLight,k.wildlife&&!xe&&(xe=bl(),xe.group.position.set(-1.2,Ht(-1.2,-1.6),-1.6),xe.group.rotation.y=.9,s.add(xe.group),vi(s,xe.group,()=>{xe.group.visible&&xe.update(c.material.uniforms.time.value)})),xe&&(xe.group.visible=k.wildlife)}return{moonlight:l,aurora:x,auroraMaterial:P,stars:S,starMaterial:E,fog:r,sky:c,applySettings:qe,valleyMist:L,snowObstacles:X.snowObstacles,animateTrees:X.animateTrees,setTreesVisible(w){X.setTreesVisible(w),K.material.visible=w},hut:ee,dispose:X.dispose}}const Dl=`
  varying vec2 uv0;
  void main() {
    uv0 = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,kl=`
  varying vec2 uv0;
  uniform float time;
  uniform vec3 moonUv;
  uniform vec3 litColor, shadeColor;
  uniform int cloudStyle;
  // Modèle de nuages : couverture (décale le seuil de densité), opacité et vitesse de dérive.
  uniform float coverage, cloudOpacity, cloudSpeed;
  #define T (time * cloudSpeed)
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
  }
  float fbm(vec2 p) { float s = 0.0, a = .5; for (int i = 0; i < 6; i++) { s += a*noise(p); p = p*2.03 + vec2(1.7, 9.2); a *= .5; } return s; }
  float density(vec2 uv) {
    vec2 p = uv * vec2(7.0, 2.6) + vec2(T*.010, 0.0);
    if (cloudStyle == 1) p = vec2(p.x*.62 + p.y*.9, p.y*3.4);
    if (cloudStyle == 2) p = vec2(p.x*1.55, p.y*1.4 + .25*sin(p.x*3.0));
    vec2 warp = vec2(fbm(p + T*.004), fbm(p + 5.2));
    float shift = (coverage - 1.0) * .2;
    float d = smoothstep(.42 - shift, .78 - shift, fbm(p + warp*.9));
    return cloudStyle == 1 ? .57*d : d;
  }
  void main() {
    float fade = smoothstep(0., .25, uv0.y) * (1.-smoothstep(.7, 1., uv0.y)) *
      smoothstep(0., .12, uv0.x) * (1.-smoothstep(.88, 1., uv0.x));
    float d = density(uv0);
    // Ombrage approximatif : échantillon décalé vers la lune.
    vec2 toMoon = normalize(moonUv.xy - uv0) * .025;
    float occlusion = density(uv0 + toMoon);
    float lit = clamp(1.0 - occlusion*.85, 0.0, 1.0);
    float silver = exp(-length((uv0 - moonUv.xy) * vec2(2.5, 1.2)) * 3.5) * (1.0 - d) * 2.5;
    vec3 color = mix(shadeColor, litColor, lit) + litColor * silver * d;
    gl_FragColor = vec4(color, min(1.0, d * fade * .65 * cloudOpacity));
  }
`;function zl(s,e={}){const o=Bi(s,{...e,night:!0}),{textures:t}=e,a=t.pbr("stone",{tone:[.24,.25,.28],cells:10,seed:51},[18,6]),i=Ao(new ce({...a,roughness:.95,normalScale:new Ge(1.5,1.5)}),{snowCover:1,snowColor:12109530,glints:0}),r={snowFloor:{value:-1e4},snowBoost:{value:0}},n=i.onBeforeCompile,l=i.customProgramCacheKey;i.onBeforeCompile=(A,D)=>{n.call(i,A,D),Object.assign(A.uniforms,r),A.fragmentShader=A.fragmentShader.replace("uniform float snowCover,",`uniform float snowFloor, snowBoost;
        uniform float snowCover,`).replace("return snowCover * smoothstep(.3, .72, normalize(vWorldNormal).y + n);","return snowCover * smoothstep(.3 - snowBoost, .72 - snowBoost, normalize(vWorldNormal).y + n) * smoothstep(snowFloor - 1.5, snowFloor + 1.5, vWorldPos.y);").replace("#include <fog_fragment>",`#ifdef USE_FOG
          #ifdef FOG_EXP2
            float fogFactor = 1.0 - exp(- fogDensity * fogDensity * vFogDepth * vFogDepth);
          #else
            float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
          #endif
          float hazeLift = smoothstep(1.0, 15.0, vWorldPos.y);
          fogFactor *= mix(1.0, .68, hazeLift);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * mix(1.25, 1.0, hazeLift), fogFactor);
        #endif`)},i.customProgramCacheKey=()=>`${l.call(i)}|snowline`;const c=i.userData.enhanced.snowColor.value.clone(),u=new ve;u.name="mountain-ranges";const d=e.quality==="low"?.55:1,f=[[0,-62,150,34,15,3],[-20,-48,90,22,9,11],[28,-50,80,20,8,19]];f.forEach(([A,D,O,U,X,W])=>{const ee=new j(aa(O,U,X,W,1,d),i);ee.position.set(A,-.3,D),ee.receiveShadow=!0,ee.name=`mountain-range-${u.children.length+1}`,u.add(ee)}),s.add(u);const h=new et({uniforms:{time:{value:0},moonUv:{value:new H(.3,.6,0)},cloudStyle:{value:0},coverage:{value:1},cloudOpacity:{value:1},cloudSpeed:{value:1},litColor:{value:new ae(.34,.4,.52)},shadeColor:{value:new ae(.035,.045,.07)}},vertexShader:Dl,fragmentShader:kl,transparent:!0,depthWrite:!1,side:zt,fog:!1}),p=new j(new vt(130,34),h);p.position.set(0,22,-58),p.rotation.x=.3,p.renderOrder=-7,p.userData.noAO=!0,p.name="clouds",s.add(p);const g=o.applySettings,m=p.position.y,C=new ae;let b=1,M="#ffffff|1";function y(A){for(const O of u.children)O.scale.y=A.height;A.roughness!==b&&(u.children.forEach((O,U)=>{const[,,X,W,ee,Y]=f[U],re=O.geometry;O.geometry=aa(X,W,ee,Y,A.roughness,d),re.dispose()}),b=A.roughness);const D=`${A.tint}|${A.snowLine}`;if(D!==M){const O=new ae(A.tint);i.color.copy(O),i.userData.enhanced.snowColor.value.copy(c).multiply(O),r.snowFloor.value=A.snowLine>1?(A.snowLine-1)*10:-1e4,r.snowBoost.value=A.snowLine<1?(1-A.snowLine)*.5:0,M=D}}return{...o,clouds:p,cloudMaterial:h,ranges:u,applySettings(A){const D=Do(A);g(D);const O=St(D,"cloudModel");h.uniforms.coverage.value=O.coverage,h.uniforms.cloudOpacity.value=O.opacity,h.uniforms.cloudSpeed.value=O.speed,p.position.y=m+(O.altitude-1)*16,C.set(O.tint),y(St(D,"ridgeModel")),h.uniforms.cloudStyle.value={bank:0,cirrus:1,billows:2}[D.cloudModel],u.visible=D.ridgeModel!=="none";for(const W of u.children)W.morphTargetInfluences[0]=+(D.ridgeModel==="foothills"),W.morphTargetInfluences[1]=+(D.ridgeModel==="needles");const U=D.skyMood,X=U==="dusk"?[.9,.5,.35]:U==="blueHour"?[.45,.52,.7]:[.3,.36,.48];h.uniforms.litColor.value.setRGB(...X).multiplyScalar(.6+.4*D.moonLight).multiply(C),h.uniforms.shadeColor.value.setRGB(...U==="night"?[.03,.04,.065]:[.12,.12,.18]).multiply(C)}}}const Ll=`
  varying vec3 localPosition;
  void main() {
    localPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,El=`
  varying vec3 localPosition;
  uniform float time;
  uniform vec3 localCamera;
  uniform int steps;
  uniform float smokeEnabled;
  uniform float strength;
  uniform float wind;
  uniform sampler2D fluid;
  uniform float brightness;
  uniform float temperature;
  uniform vec3 flameShape; // hauteur, largeur et rapidité des langues de feu
  uniform float flameSpread; // étalement de la flambée le long des bûches (1 = inchangé)
  uniform vec3 flameTint;    // teinte multiplicative des flammes (blanc = inchangé)
  uniform float flameIntensity; // éclat des flammes (1 = inchangé)
  // Précalcul : durée de la boucle (s). Au-delà de 0, tout ce qui dépend du temps devient périodique
  // de cette durée : la dernière image de la boucle enchaîne exactement sur la première.
  uniform float loopPeriod;

  // Hachage sans sinus (stable en précision float, pas de motifs ni de bandes).
  float hash(vec3 p) {
    p = fract(p * .1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1., 0., 0.)), f.x), mix(hash(i + vec3(0., 1., 0.)), hash(i + vec3(1., 1., 0.)), f.x), f.y),
      mix(mix(hash(i + vec3(0., 0., 1.)), hash(i + vec3(1., 0., 1.)), f.x), mix(hash(i + vec3(0., 1., 1.)), hash(i + vec3(1., 1., 1.)), f.x), f.y), f.z);
  }
  // Turbulence fractale : octaves tournées pour éviter l'alignement sur la grille.
  float fbm(vec3 p, int octaves) {
    float value = 0.0, amplitude = .5;
    for (int i = 0; i < 4; i++) {
      if (i >= octaves) break;
      value += amplitude * noise(p);
      p = mat3(.8, .6, 0., -.6, .8, 0., 0., 0., 1.) * p * 2.03 + vec3(1.7, 9.2, 3.1);
      amplitude *= .5;
    }
    return value;
  }
  // Rayonnement du corps noir (loi de Planck sur trois bandes), en radiance linéaire.
  vec3 blackbody(float kelvin) {
    vec3 spectrum = exp(-vec3(23587.0, 26160.0, 31278.0) / kelvin) / pow(vec3(.61, .55, .46), vec3(5.0));
    return spectrum / max(spectrum.r, 1e-9);
  }
  // Bruit de gradient entrelacé : décale le départ de chaque rayon (supprime les bandes de pas).
  float interleaved(vec2 pixel) { return fract(52.9829189 * fract(dot(pixel, vec2(.06711056, .00583715)))); }

  // Vacillement global (même formule que fireFlicker côté JavaScript, qui module la lumière portée) :
  // somme de sinusoïdes de fréquences incommensurables, rapide et irrégulière, centrée sur 0.
  float flickerAt(float t) {
    return .34 * sin(t * 6.1) + .24 * sin(t * 9.7 + 1.3) + .18 * sin(t * 15.3 + 4.1) + .24 * sin(t * 2.3 + .7);
  }
  float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  // Bruit 1D lisse (vie de chaque langue).
  float noise1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash1(i), hash1(i + 1.0), f); }
  // Versions périodiques (période entière de cellules) pour la boucle précalculée.
  float noise1p(float x, float period) {
    float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(hash1(mod(i, period)), hash1(mod(i + 1.0, period)), f);
  }
  float noiseYp(vec3 p, float period) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    float y0 = mod(i.y, period), y1 = mod(i.y + 1.0, period);
    return mix(
      mix(mix(hash(vec3(i.x, y0, i.z)), hash(vec3(i.x + 1., y0, i.z)), f.x), mix(hash(vec3(i.x, y1, i.z)), hash(vec3(i.x + 1., y1, i.z)), f.x), f.y),
      mix(mix(hash(vec3(i.x, y0, i.z + 1.)), hash(vec3(i.x + 1., y0, i.z + 1.)), f.x), mix(hash(vec3(i.x, y1, i.z + 1.)), hash(vec3(i.x + 1., y1, i.z + 1.)), f.x), f.y), f.z);
  }
  // Vitesse ramenée à un nombre entier de périodes sur la boucle (inchangée hors précalcul).
  float loopRate(float rate, float period) { return period > 0.0 ? max(1.0, floor(rate * period + .5)) / period : rate; }
  // Vacillement périodique : mêmes sinusoïdes, fréquences calées sur la boucle.
  float flickerLoop(float t, float period) {
    if (period <= 0.0) return flickerAt(t);
    float k = 6.28318530718 / period;
    return .34 * sin(floor(6.1 / k + .5) * k * t) + .24 * sin(floor(9.7 / k + .5) * k * t + 1.3)
      + .18 * sin(floor(15.3 / k + .5) * k * t + 4.1) + .24 * sin(floor(2.3 / k + .5) * k * t + .7);
  }

  void main() {
    vec3 direction = normalize(localPosition - localCamera);
    vec3 inv = 1.0 / direction;
    vec3 a = (-0.5 - localCamera) * inv, b = (0.5 - localCamera) * inv;
    vec3 nearSide = min(a, b), farSide = max(a, b);
    float enter = max(max(nearSide.x, nearSide.y), nearSide.z);
    float exit = min(min(farSide.x, farSide.y), farSide.z);
    float start = max(0.0, enter);
    if (exit <= start) discard;
    float stepSize = (exit - start) / float(steps);
    start += stepSize * (interleaved(gl_FragCoord.xy + fract(time * 7.0) * 113.0) - .5);
    int octaves = steps >= 30 ? 3 : steps <= 8 ? 1 : 2;
    float t = time * flameShape.z;
    bool looping = loopPeriod > 0.0;
    float tp = loopPeriod * flameShape.z; // période de la boucle, en unités de t
    float flick = flickerLoop(time, loopPeriod);
    // Montée turbulente en boucle : deux couches décalées d'une demi-période se relaient, chacune
    // repart à zéro quand son poids est nul (technique des « flow maps ») ; la somme des poids vaut 1.
    float phaseA = looping ? fract(t / tp) : 0.0, phaseB = fract(phaseA + .5);
    float weightA = looping ? 1.0 - abs(2.0 * phaseA - 1.0) : 1.0;
    // Langues de feu : N cellules le long des bûches, chacune avec sa hauteur, sa vie et sa profondeur.
    const float N = 7.0;
    float span = min(.41 * flameSpread, .46);
    float cellW = 2.0 * span / N;
    vec3 color = vec3(0.0);
    float transmittance = 1.0;
    for (int i = 0; i < 48; i++) {
      if (i >= steps) break;
      vec3 p = localCamera + direction * (start + (float(i) + 0.5) * stepSize);
      float height = (p.y + .5) / flameShape.x;
      if (height < 0.0 || height > 1.3) continue;
      bool smoky = smokeEnabled > .5 && height > .45;
      float halfDepth = (.2 - .08 * min(height, 1.0)) * flameShape.y;
      if (abs(p.z) > halfDepth + .08 + (smoky ? .22 : 0.0) || abs(p.x) > .49) continue;
      vec4 field = texture2D(fluid, vec2(clamp(p.x + .5, 0.0, 1.0), clamp(height, 0.0, 1.0)));
      // La simulation 2D ne se répète pas : en boucle, valeurs moyennes (sinon saut au raccord).
      if (looping) field = vec4(0.0, 0.0, .5, .3);
      // Turbulence montante : motifs advectés vers le haut, plus vite en haut (flottabilité).
      vec3 flow = vec3(p.x * 4.5, height * 2.6 - t * (1.9 + height * 1.4), p.z * 4.0);
      float turbulence;
      vec2 bend;
      if (looping) {
        vec3 flowA = vec3(p.x * 4.5, height * 2.6 - phaseA * tp * (1.9 + height * 1.4), p.z * 4.0);
        vec3 flowB = vec3(p.x * 4.5, height * 2.6 - phaseB * tp * (1.9 + height * 1.4), p.z * 4.0) + vec3(17.3, 5.1, 9.7);
        turbulence = mix(fbm(flowB, octaves), fbm(flowA, octaves), weightA);
        // Contraste rétabli : le mélange de deux bruits indépendants est plus plat que chacun d'eux.
        turbulence = .5 + (turbulence - .5) / sqrt(weightA * weightA + (1.0 - weightA) * (1.0 - weightA));
        bend = mix(vec2(noise(flowB * .8 + vec3(4.1, 0.0, 0.0)), noise(flowB * .8 + vec3(0.0, 0.0, 7.3))),
                   vec2(noise(flowA * .8 + vec3(4.1, 0.0, 0.0)), noise(flowA * .8 + vec3(0.0, 0.0, 7.3))), weightA);
        bend = (bend - .5) * height * .3;
      } else {
        turbulence = fbm(flow, octaves);
        bend = (vec2(noise(flow * .8 + vec3(4.1, 0.0, 0.0)), noise(flow * .8 + vec3(0.0, 0.0, 7.3))) - .5) * height * .3;
      }
      bend.x -= wind * height * height * .22;
      vec3 q = p + vec3(bend.x, 0.0, bend.y) + (vec3(turbulence) - .5) * vec3(.09, 0.0, .05) * height;
      float edges = 1.0 - smoothstep(span - .02, span + .07, abs(q.x));
      // Les trois langues voisines du point ; on garde la plus dense.
      float cell = floor((q.x + span) / cellW);
      float body = 0.0, rel = 2.0, core = 0.0, frag = 0.0;
      for (int k = -1; k <= 1; k++) {
        float id = clamp(cell + float(k), 0.0, N - 1.0);
        float h0 = hash1(id + 3.7), h1 = hash1(id * 1.93 + 11.1), h2 = hash1(id * 2.71 + 5.3);
        float side = ((id + .5) / N) * 2.0 - 1.0;
        // Vie de la langue : grandit, s'effondre, repart ; centre plus haut que les extrémités.
        float life;
        if (looping) {
          float r1 = loopRate(.9 + .9 * h1, tp), r2 = loopRate(2.6 + 1.5 * h2, tp);
          life = noise1p(t * r1 + floor(h0 * 37.0), r1 * tp) * .7 + noise1p(t * r2 + floor(h1 * 19.0), r2 * tp) * .3;
        } else life = noise1(t * (.9 + .9 * h1) + h0 * 37.0) * .7 + noise1(t * (2.6 + 1.5 * h2) + h1 * 19.0) * .3;
        float tipK = (.42 + .78 * life) * (1.0 - .4 * side * side) * (.86 + .2 * flick) * (.72 + .28 * strength)
          * (.85 + .3 * field.b) * (.75 + .5 * h2);
        float relK = height / max(tipK, .05);
        // Balancement : la langue ondule en montant, chacune à sa phase.
        float swayRate = loopRate(2.2, tp);
        float sway = ((looping ? noise1p(height * 2.8 - t * swayRate + floor(h1 * 23.0), swayRate * tp) : noise1(height * 2.8 - t * 2.2 + h1 * 23.0)) - .5) * .16 * height;
        float xk = -span + (id + .5) * cellW + (h0 - .5) * .5 * cellW + sway;
        float zk = (h1 - .5) * halfDepth * .9;
        // Profil en goutte : large à la base (les langues voisines s'y soudent), effilé vers la pointe.
        float w = cellW * (1.0 + .55 * h2) * pow(max(1.0 - relK, 0.0), .6) * (.75 + .25 * smoothstep(.0, .2, relK));
        vec2 dxz = vec2((q.x - xk) / max(w, 1e-3), (q.z - zk) / max(halfDepth * (.75 - .3 * min(relK, 1.0)), 1e-3));
        float d = length(dxz) + (turbulence - .5) * .55;
        float dens = smoothstep(1.0, .45, d) * step(relK, 1.0);
        if (dens > body) { body = dens; rel = relK; core = 1.0 - clamp(d, 0.0, 1.0); }
        // Lambeaux : volutes détachées au-dessus de la pointe, emportées vers le haut, qui s'éteignent.
        float above = smoothstep(.85, 1.05, relK) * (1.0 - smoothstep(1.15, 1.7, relK));
        float blobRate = loopRate(5.5, tp);
        float blob = looping ? noiseYp(vec3(q.x * 11.0 + h0 * 9.0, height * 6.0 - t * blobRate, q.z * 5.0), blobRate * tp)
                             : noise(vec3(q.x * 11.0 + h0 * 9.0, height * 6.0 - t * 5.5, q.z * 5.0));
        frag = max(frag, above * smoothstep(.62, .8, blob) * smoothstep(2.2, 1.0, abs(q.x - xk) / cellW));
      }
      // Nappe basse continue le long des bûches (les langues en naissent, pas d'un plan net).
      float sheet = (1.0 - smoothstep(.05, .2 + .06 * turbulence, height)) * (1.0 - smoothstep(halfDepth * .5, halfDepth, abs(q.z)));
      body = max(body, sheet * .9);
      if (sheet * .9 >= body) { rel = min(rel, height / .25); core = max(core, .6); }
      float walls = (1.0 - smoothstep(.4, .49, abs(p.x))) * (1.0 - smoothstep(halfDepth + .03, halfDepth + .08, abs(p.z)));
      body *= edges * walls * smoothstep(.0, .04, height);
      frag *= edges * walls;
      float density = strength * (body + frag * .35);
      // Température : base et cœur jaune-blanc, corps jaune-orange, pointes et lambeaux rouge sombre.
      float heat = clamp((1.0 - smoothstep(.1, 1.02, rel)) * (.45 + .55 * core) + .15 * (turbulence - .5), 0.0, 1.0);
      heat = mix(heat, .12, frag / max(body + frag, 1e-3));
      float kelvin = 850.0 + 1900.0 * heat + 220.0 * temperature;
      vec3 flame = blackbody(kelvin) * brightness * flameIntensity * (.05 + 1.0 * heat * heat * heat);
      flame = max(mix(vec3(dot(flame, vec3(.2126, .7152, .0722))), flame, 1.35), 0.0) * flameTint;
      // Base bleutée de la combustion (radicaux CH) juste au-dessus des bûches.
      float blue = body * (1.0 - smoothstep(.02, .09, height)) * smoothstep(.0, .02, height);
      // Les parties froides (pointes, lambeaux) s'éteignent vite : rouge sombre ténu, jamais un voile.
      vec3 emission = flame * density * (.5 + 14.0 * heat) * smoothstep(.0, .3, heat + .05) + vec3(.12, .22, .9) * blue * brightness * .8;
      // Fumée sombre et ténue au-dessus des pointes, déchirée par la turbulence.
      float smoke = smokeEnabled * smoothstep(.7, 1.1, rel) * (1.0 - smoothstep(1.0, 1.3, height)) * edges *
        (1.0 - smoothstep(halfDepth, halfDepth + .2, abs(q.z))) * smoothstep(.45, .85, turbulence) * (.6 + field.a * 1.4);
      // Flamme : émission additive (bords doux, sans voile) ; seule la fumée (et un peu la flamme) absorbe.
      color += transmittance * emission * stepSize;
      transmittance *= exp(-(smoke * 2.2 + density * .4) * stepSize);
      if (transmittance < .02) break;
    }
    float alpha = 1.0 - transmittance;
    if (alpha < .002 && max(max(color.r, color.g), color.b) < .002) discard;
    // Alpha prémultiplié : la flamme s'ajoute, la fumée assombrit ce qui est derrière.
    gl_FragColor = vec4(color, alpha);
  }
`;function Rl(){return new et({uniforms:{time:{value:0},localCamera:{value:new H},steps:{value:24},smokeEnabled:{value:1},strength:{value:1},wind:{value:0},fluid:{value:null},brightness:{value:2.3},temperature:{value:0},flameShape:{value:new H(1,1,1)},flameSpread:{value:1},flameTint:{value:new ae(1,1,1)},flameIntensity:{value:1},loopPeriod:{value:0}},vertexShader:Ll,fragmentShader:El,transparent:!0,depthWrite:!1,fog:!1,blending:gi,blendSrc:Ra,blendDst:Ea,blendSrcAlpha:Ra,blendDstAlpha:Ea})}function Ol(s,e=0){if(e>0){const o=2*Math.PI/e,t=a=>Math.max(1,Math.round(a/o))*o;return .34*Math.sin(t(6.1)*s)+.24*Math.sin(t(9.7)*s+1.3)+.18*Math.sin(t(15.3)*s+4.1)+.24*Math.sin(t(2.3)*s+.7)}return .34*Math.sin(s*6.1)+.24*Math.sin(s*9.7+1.3)+.18*Math.sin(s*15.3+4.1)+.24*Math.sin(s*2.3+.7)}function Fl(s,e,o){const t=.15-s*.023,a=1+.07*Math.sin(e*7+o)+.035*Math.sin(e*13-s*6+o);return t*a}const Ya={wood:[.5,.34,.2],birch:[.93,.9,.84],split:[.92,.74,.48],driftwood:[.62,.6,.56]};function Ka(s,e,o="wood"){const t=new $e(.13,.17,1.7,24,16),a=t.attributes.position,i=t.attributes.normal,r=new Float32Array(a.count*3),n=new Float32Array(a.count),l=new ae;for(let c=0;c<a.count;c++){const u=a.getX(c),d=a.getY(c),f=a.getZ(c),h=Math.atan2(u,f),p=Math.hypot(u,f),g=Math.abs(i.getY(c))>.5;if(p>0){const b=Fl(d,h,s);a.setXYZ(c,u/p*b,d,f/p*b)}const m=Math.max(0,1-Math.abs(d)/.85),C=.5+.5*Math.sin(h*11+d*9+s)*Math.sin(d*17+s);if(g){const b=p/.16,M=.5+.5*Math.sin(b*38+s),y=e?Math.min(1,Math.max(0,(b-.7)/.3)):0;l.setRGB(...Ya[o]??Ya.wood).multiplyScalar(.72+.2*M-.25*Math.max(0,.25-b)*4),l.lerp(new ae(.05,.035,.03),y*.9),n[c]=e?y*.35:0}else if(o==="birch"){const b=Math.sin(h*31+d*47+s)*Math.sin(d*19-h*7)>.8?1:0;l.setRGB(.92,.9,.85).multiplyScalar(.82+C*.22),l.lerp(new ae(.05,.04,.035),b*.85),l.lerp(new ae(.12,.085,.06),e?m*.3:0);const M=Math.max(0,-u/(p||1)),y=Math.max(0,-f/(p||1));n[c]=e?Math.min(1,(.2+.5*M+.3*y)*m):0}else if(e){const b=Math.max(0,u/(p||1)),M=Math.max(0,-u/(p||1)),y=Math.max(0,-f/(p||1)),A=Math.min(1,.55+.45*m);l.setRGB(...o==="driftwood"?[.4,.38,.35]:[.12,.085,.06]).lerp(new ae(.022,.018,.016),A),l.lerp(new ae(.16,.155,.15),b*m*.25*C),n[c]=Math.min(1,(.25+.75*Math.pow(m,.7))*(.35+.45*M+.35*y)*(.85+.15*Math.sin(d*2.3+s*3.1)))}else l.setRGB(.42,.3,.2).multiplyScalar(.75+C*.3),n[c]=0;r[c*3]=l.r,r[c*3+1]=l.g,r[c*3+2]=l.b}return t.setAttribute("color",new it(r,3)),t.setAttribute("emberHeat",new it(n,1)),t.computeVertexNormals(),t}const Ul=`
  varying vec3 vCharPosition;
  varying vec3 vCharNormal;
  varying float vCharHeat;
  uniform float emberTime, emberGain;
  float charHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec2 charHash2(vec2 p) { return vec2(charHash(p), charHash(p + 19.19)); }
  float charNoise(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    vec2 o = i.xy + i.z * vec2(37.0, 17.0);
    float a = mix(mix(charHash(o), charHash(o + vec2(1, 0)), f.x), mix(charHash(o + vec2(0, 1)), charHash(o + vec2(1, 1)), f.x), f.y);
    o += vec2(37.0, 17.0);
    float b = mix(mix(charHash(o), charHash(o + vec2(1, 0)), f.x), mix(charHash(o + vec2(0, 1)), charHash(o + vec2(1, 1)), f.x), f.y);
    return mix(a, b, f.z);
  }
  // Voronoï périodique en x (période en cellules) : distance au bord de cellule (2 passes, 3×3)
  // identifiant de cellule et identifiant de la fissure la plus proche (paire de cellules).
  vec2 charCells(vec2 p, float period, out float id, out float crackId) {
    vec2 n = floor(p), f = fract(p), mg = vec2(0), mr = vec2(0);
    float md = 8.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(i, j), c = n + g; c.x = mod(c.x, period);
      vec2 r = g + charHash2(c) - f;
      float d = dot(r, r);
      if (d < md) { md = d; mr = r; mg = g; }
    }
    vec2 cell = n + mg; cell.x = mod(cell.x, period);
    id = charHash(cell + 71.3);
    float edge = 8.0;
    crackId = 0.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 g = mg + vec2(i, j), c = n + g; c.x = mod(c.x, period);
      vec2 r = g + charHash2(c) - f;
      if (dot(mr - r, mr - r) > .0001) {
        float e = dot(.5 * (mr + r), normalize(r - mr));
        if (e < edge) { edge = e; crackId = charHash(cell + c + 5.7); }
      }
    }
    return vec2(edge, sqrt(md));
  }
  // Renvoie x = lueur (0–1), y = fissure (0–1, pour assombrir l'albédo), z = arête de cendre.
  vec3 charSurface() {
    vec3 p = vCharPosition, n = normalize(vCharNormal);
    bool cap = abs(n.y) > .6;
    // Coordonnées déroulées : (tour de bûche en cellules, longueur) ; plan xz sur les extrémités.
    float around = atan(p.x, p.z) / 6.2831853;
    vec3 w = vec3(charNoise(p * 9.0), charNoise(p * 9.0 + 31.7), charNoise(p * 23.0 + 7.3)) - .5;
    // Écailles un peu allongées dans le sens du fil (axe y), certaines nettement plus (gauchissement
    // plus fort en y qu'en x).
    vec2 big = cap ? p.xz * 15.0 : vec2(around * 14.0, p.y * 10.0);
    big += w.xy * vec2(.8, 1.5) + w.z * .3;
    float id, crackId;
    vec2 coarse = charCells(big, cap ? 1e4 : 14.0, id, crackId);
    float fineId, fineCrack;
    vec2 small = (cap ? p.xz * 38.0 : vec2(around * 36.0, p.y * 30.0)) + w.yx * .8;
    vec2 fine = charCells(small, cap ? 1e4 : 36.0, fineId, fineCrack);
    // Largeur de fissure variable le long du réseau (fentes qui s'ouvrent et se referment).
    float open = .35 + 1.0 * charNoise(p * 14.0 + 3.0);
    float deep = 1.0 - smoothstep(.0, .085 * open, coarse.x);
    // Cœur de la fente, plus chaud (jaune) que ses lèvres.
    float core = 1.0 - smoothstep(.0, .03 * open, coarse.x);
    // Intensité propre à chaque fissure (paire d'écailles) et fentes refermées, sombres sans lueur ;
    // sur le dessus, presque toutes sont éteintes.
    float topSide = smoothstep(-.1, .6, n.x);
    float lit = smoothstep(.18, .45, charNoise(p * 7.0 + 21.0)) * mix(.25, 1.0, crackId * crackId)
      * mix(1.0, smoothstep(.82, .97, crackId), topSide);
    float thin = (1.0 - smoothstep(.0, .035, fine.x)) * smoothstep(.3, .7, charNoise(p * 11.0 + 9.0));
    float crack = max(deep, thin * .35);
    // Bords des écailles chauffés par la fissure voisine (halo qui décroît dans le bloc).
    float rim = exp(-coarse.x * 10.0) * .3 * lit;
    // Orientation : dessous (x local < 0) et arrière (z local < 0) tournés vers les flammes.
    float facing = clamp(.25 + .55 * max(0.0, -n.x) + .45 * max(0.0, -n.z) - .35 * max(0.0, n.x), 0.0, 1.0);
    float mask = vCharHeat * facing * (cap ? .5 : 1.0);
    // Respiration lente : vague de chaleur advectée + déphasage propre à chaque écaille.
    float wave = charNoise(p * 2.2 + vec3(emberTime * .07, -emberTime * .11, emberTime * .05));
    float breath = .55 + .45 * sin(emberTime * (.35 + .4 * id) + id * 6.2831853);
    float pulse = mix(wave, breath, .35);
    // Quelques écailles du dessous rougeoient tout entières, faiblement.
    float block = step(.72, id) * .18 * smoothstep(.4, .8, mask);
    float glow = ((deep * .75 + core * .7) * lit * (.55 + .75 * pulse) + thin * .15 * pulse + rim * pulse + block * pulse) * mask;
    // Cendre : arêtes des écailles (juste à côté de la fissure) sur les faces froides, et voile
    // irrégulier sur le dessus.
    float lip = smoothstep(.03, .06, coarse.x) * (1.0 - smoothstep(.07, .13, coarse.x));
    float cool = 1.0 - smoothstep(.08, .35, mask);
    float top = smoothstep(.1, .7, n.x);
    float ash = clamp(lip * top * cool * smoothstep(.55, .85, charNoise(p * 6.0 + 5.0)) * .6
      + top * cool * .3 * smoothstep(.6, .85, charNoise(p * 4.0 + 1.3)) * (1.0 - crack), 0.0, 1.0);
    return vec3(clamp(glow, 0.0, 1.2), max(deep, thin * .25), ash);
  }
`;function Nl(s,e=.4){const o={emberTime:{value:0},emberGain:{value:e}};s.userData.ember=o,s.onBeforeCompile=t=>{Object.assign(t.uniforms,o),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute float emberHeat;
        varying vec3 vCharPosition;
        varying vec3 vCharNormal;
        varying float vCharHeat;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vCharPosition = transformed;
        vCharNormal = objectNormal;
        vCharHeat = emberHeat;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        ${Ul}
        vec3 charState;`).replace("#include <color_fragment>",`#include <color_fragment>
        charState = charSurface();
        // Fond des fissures plus noir (profondeur), cendre gris clair sur les arêtes.
        diffuseColor.rgb *= 1.0 - .75 * charState.y;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.22, .215, .21), charState.z * .7);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          float heat = charState.x;
          // Rampe du corps noir : rouge sombre (≈ 900 K) → orange (≈ 1 200 K) → jaune (≈ 1 400 K).
          vec3 color = mix(vec3(.3, .018, .002), vec3(1.0, .28, .03), smoothstep(.05, .55, heat));
          color = mix(color, vec3(1.0, .58, .16), smoothstep(.6, 1.1, heat));
          float level = max(max(emissive.r, emissive.g), emissive.b) * emberGain;
          totalEmissiveRadiance = color * level * (.6 * heat + 1.6 * heat * heat);
        }`)},s.customProgramCacheKey=()=>"charred-embers",s.needsUpdate=!0}function Za(s,{count:e=3,burning:o=!0,name:t="log"}={}){const a=new ve,i=s?s.pbr("bark",{tone:[.5,.5,.5],seed:61},[1,2]):{},r=o?new Co({map:i.map??null,normalMap:i.normalMap??null,vertexColors:!0,color:10132122}):new ce({...i,vertexColors:!0,roughness:1});o&&(r.emissive.setHex(16734736),r.emissiveIntensity=0,Nl(r));let n="wood";const l=M=>{const y=new ve;y.name=`${t}-${M+1}`;const A=new j(Ka(M*1.7,o,n),r);A.castShadow=!0,A.receiveShadow=!0,o&&(A.onBeforeRender=f),y.add(A),y.rotation.z=Math.PI/2+(M-1)*.13,y.position.set((M-1)*.17,.42+M*.12,-2.2+M*.13),a.add(y)};for(let M=0;M<e;M++)l(M);let c=1,u=NaN,d=0;function f(){r.emissiveIntensity!==u&&(d=r.emissiveIntensity),u=r.emissiveIntensity=d*c}const h=r.color.clone(),p=new ae;let g,m;function C(M,y){if(M===e)return{x:(y-1)*.17,row:y,z:-2.2+y*.13,tilt:(y-1)*.13};const A=Math.min(4,Math.ceil((Math.sqrt(8*M+1)-1)/2)),D=W=>Math.max(Math.min(2,A),A-W);let O=0,U=y;for(;U>=D(O);)U-=D(O),O++;const X=Math.min(D(O),M-(y-U));return{x:((U*7+O*3)%5-2)*.05,row:O,z:-2.2+(U-(X-1)/2)*.27,tilt:(y*5%3-1)*.13}}function b(M,y={}){const A=Math.max(1,Math.round(y.count||e)),D=y.length??1,O=y.thickness??1;c=y.embers??1;const U=[M,A,D,O,y.barkTint??"#ffffff"].join("|");if(m===U)return;const X=M==="yulelog",W=X?1:A;for(;a.children.length<W;)l(a.children.length);r.color.copy(h).multiply(p.set(y.barkTint??"#ffffff")),a.visible=M!=="none";const ee=M==="kindling",Y=["birch","split","driftwood"].includes(M)?M:"wood";Y!==n&&(n=Y,a.children.forEach((Te,K)=>{const ie=Te.children[0];ie.geometry.dispose(),ie.geometry=Ka(K*1.7,o,Y)}));const re=X?1.9:1;a.children.forEach((Te,K)=>{if(Te.visible=K<W,K>=W)return;const{x:ie,row:We,z:ke,tilt:ze}=X?{x:0,row:0,z:-2.2,tilt:0}:C(A,K);Te.rotation.set(0,M==="crossed"?K%2?-.52:.52:0,Math.PI/2+ze*(M==="driftwood"?1.6:1)),Te.scale.set(O*re,D*(X?.8:1),O*re*(M==="split"?.82:1)),ee&&Te.scale.multiply(new H(.5,.75,.48));const[Ve,Le,Ue]=ee?[.34,.075,.075]:[.42,.12,.15];Te.position.set(ie,Ve-Ue*(1-O*re)+We*Le*(A===e?1:2)*O,ke)}),g=M,m=U}return{root:a,glow:o?r:null,setModel:b,get model(){return g}}}const oo=.34;let Ko=null;function Bl(){if(Ko||typeof document>"u")return Ko;const s=256,e=document.createElement("canvas");e.width=e.height=s;const o=e.getContext("2d"),t=s/2;let a=7;const i=()=>(a=a*16807%2147483647)/2147483647;o.fillStyle="#3a2716",o.fillRect(0,0,s,s);const r=o.createRadialGradient(t*1.04,t*.97,0,t,t,t*.94);r.addColorStop(0,"#8a6440"),r.addColorStop(.75,"#b48a5e"),r.addColorStop(.93,"#c9a77c"),r.addColorStop(1,"#4a321e"),o.fillStyle=r,o.beginPath(),o.arc(t,t,t*.94,0,Math.PI*2),o.fill();for(let n=3;n<t*.9;n+=2+i()*4){o.strokeStyle=`rgba(60,36,18,${.18+i()*.25})`,o.lineWidth=.6+i()*1.2,o.beginPath();for(let l=0;l<=64;l++){const c=l/64*Math.PI*2,u=n*(1+.04*Math.sin(c*3+n*.1)),d=t*1.04-n*.04+Math.cos(c)*u,f=t*.97+n*.03+Math.sin(c)*u;l?o.lineTo(d,f):o.moveTo(d,f)}o.stroke()}o.strokeStyle="rgba(25,14,6,.75)";for(let n=0;n<4;n++){const l=i()*Math.PI*2,c=t*(.1+i()*.3);o.lineWidth=1+i()*1.5,o.beginPath(),o.moveTo(t+Math.cos(l)*c,t+Math.sin(l)*c),o.lineTo(t+Math.cos(l+.05)*t*.92,t+Math.sin(l+.05)*t*.92),o.stroke()}return Ko=new na(e),Ko.colorSpace=jt,Ko}function Il(s){const e=Object.hasOwn(s,"onBeforeCompile")?s.onBeforeCompile:null,o=Object.hasOwn(s,"customProgramCacheKey")?s.customProgramCacheKey.call(s):"";s.onBeforeCompile=(t,a)=>{t.vertexShader=t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
      #ifdef USE_INSTANCING
      {
        float wlLen = length(instanceMatrix[0].xyz);
        vec2 wlOff = fract(sin(vec2(dot(instanceMatrix[3].xyz, vec3(12.9898, 78.233, 37.719)),
          dot(instanceMatrix[3].xyz, vec3(39.346, 11.135, 83.155)))) * 43758.5453);
        #ifdef USE_MAP
          vMapUv = vec2(vMapUv.x * wlLen, vMapUv.y) + wlOff;
        #endif
        #ifdef USE_NORMALMAP
          vNormalMapUv = vec2(vNormalMapUv.x * wlLen, vNormalMapUv.y) + wlOff;
        #endif
        #ifdef USE_ROUGHNESSMAP
          vRoughnessMapUv = vec2(vRoughnessMapUv.x * wlLen, vRoughnessMapUv.y) + wlOff;
        #endif
      }
      #endif`),e?.call(s,t,a)},s.customProgramCacheKey=()=>`${o}|wl-log-uv`}let Zo=null;function Qa(){if(Zo||typeof document>"u")return Zo;const s=1024,e=768,o=document.createElement("canvas");o.width=s,o.height=e;const t=o.getContext("2d");t.fillStyle="rgba(255,255,255,.07)",t.fillRect(0,0,s,e);let a=5;const i=()=>(a=a*16807%2147483647)/2147483647,r=1-.654,n=[];for(let l=0;l<3;l++)for(const[c,u]of[[0,r],[r,1]])n.push([l/3*s,(l+1)/3*s,c*e,u*e]);for(const[l,c,u,d]of n){const f=t.createLinearGradient(0,d,0,d-(d-u)*.35);f.addColorStop(0,"rgba(220,230,245,.14)"),f.addColorStop(1,"rgba(220,230,245,0)"),t.fillStyle=f,t.fillRect(l,u,c-l,d-u);for(const[h,p]of[[l,1],[c,-1]]){const g=(d-u)*(.16+i()*.1),m=t.createRadialGradient(h,d,0,h,d,g);m.addColorStop(0,"rgba(245,250,255,.5)"),m.addColorStop(.6,"rgba(240,247,255,.16)"),m.addColorStop(1,"rgba(240,247,255,0)"),t.fillStyle=m,t.fillRect(h-g,d-g,g*2,g),t.lineCap="round";for(let C=0;C<140;C++){const b=-i()*Math.PI/2,M=g*(.2+i()*.8),y=h,A=d,D=y+p*Math.cos(b)*M,O=A+Math.sin(b)*M;t.strokeStyle=`rgba(250,252,255,${.08+i()*.2})`,t.lineWidth=.5+i(),t.beginPath(),t.moveTo(y+p*i()*4,A),t.lineTo(D,O);for(let U=0;U<3;U++){const X=i(),W=y+(D-y)*X,ee=A+(O-A)*X,Y=b+(i()-.5)*1.4,re=M*.25*i();t.moveTo(W,ee),t.lineTo(W+p*Math.cos(Y)*re,ee+Math.sin(Y)*re)}t.stroke()}}}return Zo=new na(o),Zo.colorSpace=jt,Zo}function Hl(s){s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      {
        // Givre : teinte propre, neutre et froide, à peine lumineuse ; il ne prend ni la lumière
        // chaude de la pièce ni le reflet spéculaire (sinon taches orangées et halo du bloom).
        float wlFrost = saturate((diffuseColor.a - .07) / .45);
        outgoingLight = mix(outgoingLight, vec3(.035, .042, .055), wlFrost);
        float wlF = pow(1. - saturate(abs(dot(normalize(normal), normalize(vViewPosition)))), 4.);
        diffuseColor.a = saturate(diffuseColor.a + wlF * .2 * (1. - wlFrost) + .02);
      }
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"wl-night-glass"}function Gl(s){const e=Object.hasOwn(s,"onBeforeCompile")?s.onBeforeCompile:null,o=Object.hasOwn(s,"customProgramCacheKey")?s.customProgramCacheKey.call(s):"";s.onBeforeCompile=(t,a)=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wlFloorPos;`).replace("#include <project_vertex>",`#include <project_vertex>
        wlFloorPos = (modelMatrix * vec4(transformed, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 wlFloorPos;
        float wlFHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float wlFNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
          return mix(mix(wlFHash(i), wlFHash(i + vec2(1, 0)), f.x), mix(wlFHash(i + vec2(0, 1)), wlFHash(i + vec2(1, 1)), f.x), f.y); }
        float wlWear() {
          vec2 p = wlFloorPos.xz;
          // Passage : bande sinueuse de l'avant de la pièce vers le foyer, et aire devant le canapé.
          float path = exp(-pow((p.x - .4 - .5 * sin(p.y * .5)) / 1.1, 2.)) * smoothstep(-2.2, .5, p.y);
          float sofa = exp(-pow(length((p - vec2(-3.1, 2.)) / vec2(1.4, .9)), 2.));
          float hearth = exp(-pow(length((p - vec2(0., -1.3)) / vec2(1.8, .6)), 2.));
          return saturate(max(max(path * .85, sofa), hearth * .8)) * (.6 + .4 * wlFNoise(p * 3.));
        }`).replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
        {
          float row = floor(vMapUv.y * 8.), tile = floor(vMapUv.x * 2. + wlFHash(vec2(row, 3.)));
          float h = wlFHash(vec2(row, tile)), g = wlFHash(vec2(tile * 1.7, row + 9.));
          diffuseColor.rgb *= mix(vec3(.78, .8, .86), vec3(1.2, 1.08, .94), h) * (.9 + .2 * g);
          float wear = wlWear();
          vec3 worn = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.3, .55, .15))), .35) * 1.25;
          diffuseColor.rgb = mix(diffuseColor.rgb, worn, wear * .55);
        }
        #endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = saturate(mix(roughnessFactor * .82, 1., wlWear() * .6));`),e?.call(s,t,a)},s.customProgramCacheKey=()=>`${o}|wl-cabin-floor`,s.needsUpdate=!0}function Wl(s=.7,e=1.05){const o=new vt(s,e,28,42),t=o.attributes.position,a=.42,i=.06;for(let r=0;r<t.count;r++){const n=t.getX(r),l=e/2-t.getY(r)-.1;let c,u;if(l<a)c=0,u=l;else if(l<a+i*Math.PI/2){const h=(l-a)/i;c=-i*(1-Math.cos(h)),u=a+i*Math.sin(h)}else c=-i-(l-a-i*Math.PI/2),u=a+i+.02*(l-a);const d=Math.max(0,-c)/.5,f=.022*Math.sin(n*26+1.3)*d+.012*Math.sin(n*47)*d+.004*Math.sin(n*15+l*9);c+=.004*Math.sin(n*11+l*7)*(1-d),t.setXYZ(r,n*(1+.12*d),c,u+f)}return o.computeVertexNormals(),o}function Vl(s,{floor:e,textures:o,quality:t="medium",reflections:a=null}){const i=o.pbr("planks",{tone:[.55,.36,.21],planks:1,seed:12},[.45,1]),r=new ce({...i,roughness:.8,vertexColors:!0});Il(r);const n=new $e(.5,.5,1,28,1);n.rotateZ(Math.PI/2);{const T=n.attributes.uv,I=n.attributes.normal,V=[];for(let le=0;le<T.count;le++){T.setXY(le,T.getY(le),T.getX(le));const be=Math.abs(I.getY(le)),He=Math.abs(I.getX(le))>.5?1:.42+.58*(1-Math.pow(be,3));V.push(He,He*.97,He*.94)}n.setAttribute("color",new Po(V,3))}const l=[],c=(T,I,V,le,be=!1)=>l.push({x0:T,x1:I,y:V,z:le,alongZ:be});let u=0;for(let T=oo/2;T<7;T+=oo*.92,u++){const I=T>1.65&&T<5.7,V=u%2?.18:0;I?(c(-7.6-V,-6.95,T,-4),c(-1.4,1.4,T,-4),c(6.95,7.6+V,T,-4)):c(-7.7-V,7.7+V,T,-4),c(-4.3-(.18-V),8.2,T,-7.5,!0),c(-4.3-(.18-V),8.2,T,7.5,!0)}const d=new ce({map:Bl(),color:11569762,roughness:.9}),f=new Mt(n,[r,d,d],l.length),h=new Ro,p=T=>{const I=Math.sin(T*127.1+311.7)*43758.5453;return I-Math.floor(I)},g=new ae;l.forEach(({x0:T,x1:I,y:V,z:le,alongZ:be},we)=>{const He=I-T,Re=(T+I)/2,Ze=1+.06*Math.sin(we*12.9)+.04*(p(we+3)-.5);be?(h.position.set(le,V,Re),h.rotation.set(0,Math.PI/2,0)):(h.position.set(Re,V,le),h.rotation.set(0,0,0)),h.scale.set(He,oo*Ze,oo*Ze),h.updateMatrix(),f.setMatrixAt(we,h.matrix);const nt=.7+.5*p(we+7),lt=p(we+11)*.3;g.setRGB(nt*(1-lt*.2),nt*(1-lt*.05),nt*(1+lt*.25)),f.setColorAt(we,g)});const m=o.pbr("plaster",{tone:[.66,.61,.53]},[6,.2]),C=new ce({...m,roughness:.95}),b=new ot(1,1,1),M=l.filter(({y:T})=>T+oo*.92<7),y=new Mt(b,C,M.length);M.forEach(({x0:T,x1:I,y:V,z:le,alongZ:be},we)=>{const He=I-T-.02,Re=(T+I)/2,Ze=V+oo*.46;be?(h.position.set(le,Ze,Re),h.rotation.set(0,Math.PI/2,0)):(h.position.set(Re,Ze,le),h.rotation.set(0,0,0)),h.scale.set(He,oo*.42,oo*.68),h.updateMatrix(),y.setMatrixAt(we,h.matrix)}),y.receiveShadow=!0,f.add(y),f.castShadow=f.receiveShadow=!0,f.name="log-walls",y.name="log-chinking",s.add(f);const A=o.pbr("planks",{tone:[.42,.28,.17],planks:8,seed:14},[15.4/2.4,12.4/1.6]),D=new j(new vt(15.4,12.4),new ce({...A,roughness:.9,side:zt}));D.rotation.x=Math.PI/2,D.position.set(0,7,2),D.name="ceiling",s.add(D);const O=new ce({...o.pbr("planks",{tone:[.3,.19,.11],planks:1,seed:15},[1,4]),roughness:.8}),U=[];for(let T=-6;T<=6;T+=3){const I=new j(new ot(.26,.32,12),O);I.position.set(T,6.8,2),I.castShadow=!0,I.name=`ceiling-beam-${U.length+1}`,s.add(I),U.push(I)}const X=new ce({...o.pbr("planks",{tone:[.34,.21,.12],planks:1,seed:16}),roughness:.62}),W=new ft({color:16777215,map:Qa(),roughness:.03,transparent:!0,opacity:Qa()?1:.1,envMapIntensity:1.2,depthWrite:!1,specularIntensity:1});Hl(W);const ee=[];let Y="left",re=0;const Te=(T,I,V,le,be,we,He=.018)=>{const Re=new j(new kt(T,I,V,2,Math.min(He,T/2.2,I/2.2,V/2.2)),X);return Re.position.set(le,be,we),Re.castShadow=!0,Re.receiveShadow=!0,s.add(Re),Re.name=`window-${Y}-bar-${++re}`,ee.push(Re),Re};for(const T of[-4.175,4.175]){Y=T<0?"left":"right",re=0,Te(5.55,.14,.22,T,1.68,-3.9),Te(5.55,.14,.22,T,5.66,-3.9),Te(.14,4.05,.22,T-5.55/2,3.675,-3.9),Te(.14,4.05,.22,T+5.55/2,3.675,-3.9),Te(5.55+.36,.1,.05,T,5.66+.12,-3.78,.012);for(const He of[-1,1])Te(.1,4.05+.3,.05,T+He*(5.55/2+.13),3.675,-3.78,.012);for(const He of[-1/6,1/6])Te(.08,4.05,.1,T+He*5.55,3.675,-3.94,.012),Te(.045,4.05,.06,T+He*5.55,3.675,-3.87,.01);Te(5.55,.08,.1,T,4.3,-3.94,.012),Te(5.55,.045,.06,T,4.3,-3.87,.01),Te(5.55+.3,.07,.4,T,1.62,-3.75,.01);const be=new j(new vt(5.55,4.05),W);be.position.set(T,3.675,-3.95),be.userData.noAO=!0,be.renderOrder=2,be.name=`window-${Y}-glass`,s.add(be),ee.push(be),a?.addPane(be,5.55,4.05);const we=Mr(5.55-.1,.2,.2,T);we.position.set(T,1.69,-4.14),s.add(we),ee.push(we)}const K=4.6,ie=new ts(16761484,K,16,2);ie.castShadow=!0,ie.shadow.mapSize.set(512,512),ie.shadow.bias=-.003,ie.shadow.radius=5;const We=new j(new $e(.008,.008,1,6),new ce({color:1118481}));We.name="pendant-cord",ie.name="pendant-light",We.position.set(-1,0,1);const ke=new Wt({color:new ae(1,.75,.45).multiplyScalar(12)}),ze=new j(new Ot(.08,16,12),ke);ze.userData.noAO=!0;const Ve=new j(new Ot(.32,32,16,0,Math.PI*2,0,Math.PI*.55),new ft({color:16115404,roughness:.45,transparent:!0,opacity:.62,side:zt,emissive:16756848,emissiveIntensity:.8,clearcoat:1,clearcoatRoughness:.08}));Ve.userData.noAO=!0;const Le=new Sr(16756066,0,14,.72,.55,2),Ue=new ve;Ue.name="pendant-lamp",s.add(Ue),Ue.add(We);const R=4.45,te=6.95,fe=new ve;fe.position.set(-1,R,1),fe.name="pendant-fixture",Ue.add(fe);const Me=(T,I)=>{T.position.set(0,I,0),fe.add(T)};ze.name="pendant-bulb",Ve.name="pendant-shade",Le.name="pendant-downlight",Me(ie,-.25),Me(ze,-.15),Me(Ve,-.2),Me(Le,-.12),Me(Le.target,-5);const he={frosted:{color:16761484,point:1,spot:0,softness:5,bulb:1},lantern:{color:16766632,point:1.15,spot:0,softness:1.5,bulb:1.4},brass:{color:16755036,point:.35,spot:2.6,softness:3,bulb:.8},none:{color:16761484,point:0,spot:0,softness:5,bulb:1}},ge=new ce({color:11371080,roughness:.34,metalness:.78}),ne=new j(new ao(.43,.44,48,1,!0),ge);ge.side=zt,ne.name="pendant-bell",Me(ne,-.02);const N=new ve;N.name="pendant-cage",Me(N,-.15);const F=new ot(.02,.54,.02);for(const T of[-.18,.18])for(const I of[-.18,.18]){const V=new j(F,ge);V.position.set(T,0,I),N.add(V)}const Ae=new ot(.4,.035,.4);for(const T of[-.28,.28]){const I=new j(Ae,ge);I.position.y=T,N.add(I)}const se=new ft({...o.pbr("fabric",{tone:[.54,.24,.15],seed:52},[3,3]),roughness:.95,sheen:.85,sheenRoughness:.6,sheenColor:11038810}),oe=new ft({...o.pbr("fabric",{plaid:!0,seed:54},[1.4,1.4]),roughness:.95,sheen:.7,sheenRoughness:.6,sheenColor:10121312,side:zt}),pe=new ve;pe.position.set(-4,0,.9),pe.rotation.y=.25;const Ee=(T,I)=>{const V=T.attributes.position;T.computeBoundingBox();const{min:le,max:be}=T.boundingBox;for(let we=0;we<V.count;we++){const He=(V.getX(we)-le.x)/(be.x-le.x)*2-1,Re=(V.getZ(we)-le.z)/(be.z-le.z)*2-1,Ze=(V.getY(we)-le.y)/(be.y-le.y)*2-1,nt=(1-He*He)*(1-Math.min(1,Re*Re))*Math.max(0,Ze);V.setY(we,V.getY(we)+nt*I)}return T.computeVertexNormals(),T},Ie=(T,I,V,le,be,we,{material:He=se,rx:Re=0,puff:Ze=0,radius:nt=.08}={})=>{const lt=new kt(T,I,V,4,Math.min(nt,I/2.2,T/2.2));Ze&&Ee(lt,Ze);const dt=new j(lt,He);return dt.position.set(le,be,we),dt.rotation.x=Re,dt.castShadow=!0,dt.receiveShadow=!0,pe.add(dt),dt},tt=new ft({color:3806992,roughness:.9,sheen:.6,sheenColor:9067080}),je=new $e(.009,.009,1,8,1).rotateZ(Math.PI/2),Xe=(T,I,V,le)=>{for(const be of[-1,1]){const we=new j(je,tt);we.scale.x=I-.1,we.position.set(0,be*(V/2-.012),le/2-.012),T.add(we)}};Ie(2.1,.26,.95,0,.24,0,{radius:.05}),Ie(2.1,.62,.24,-0,.66,-.43,{radius:.07});for(const T of[-1,1]){Ie(.24,.46,.95,T*.99,.53,0,{radius:.1});const I=new j(new xi(.13,.72,6,16),se);I.rotation.x=Math.PI/2,I.position.set(T*1,.78,.02),I.castShadow=I.receiveShadow=!0,pe.add(I)}for(const T of[-.44,.44]){const I=Ie(.86,.17,.8,T,.45,.07,{puff:.06,radius:.07}),V=Ie(.84,.48,.18,T,.78,-.25,{rx:-.18,puff:.05,radius:.08});Xe(I,.86,.17,.8),Xe(V,.84,.48,.18)}const rt=Ie(.42,.4,.13,-.62,.73,-.07,{material:oe,rx:-.35,puff:.04,radius:.06});rt.rotation.y=.3;const st=new j(Wl(),oe);st.position.set(.45,.6,.02),st.rotation.y=-.12,st.castShadow=st.receiveShadow=!0,pe.add(st);const me=O.clone(),at=new mo([[0,0],[.03,0],[.04,.07],[.045,.1],[0,.1]].map(([T,I])=>new Ge(T,I)),12),E=new ve;E.name="seating",pe.name="sofa",E.add(pe);const S=new ve,P=new ve;S.name="armchair",P.name="bench",E.add(S,P),s.add(E);const x=new ft({...o.pbr("fabric",{seed:53}),color:4351067,roughness:.84,sheen:1,sheenColor:10727843});for(const T of[-.95,.95])for(const I of[-.38,.38]){const V=new j(at,me);V.position.set(T,0,I),V.castShadow=!0,pe.add(V)}for(const T of[S,P]){T.position.set(-4,.02,.9),T.rotation.y=.3;const I=T===S,V=I?1:2,le=(be,we,He,Re,Ze,nt,lt)=>{const dt=new j(new kt(be,we,He,2,Math.min(.07,we/3)),lt);return dt.position.set(Re,Ze,nt),dt.castShadow=dt.receiveShadow=!0,T.add(dt),dt};for(const be of[-1,1])for(const we of[-1,1])le(.09,.43,.09,be*V*.42,.215,we*.29,me);if(le(V,I?.24:.13,.78,0,.49,0,I?x:me),le(V,I?.79:.24,.13,0,.89,-.34,I?x:me).rotation.x=-.09,I)for(const be of[-.49,.49])le(.14,.28,.7,be,.69,0,x);else for(const be of[-.82,.82])le(.07,.53,.07,be,.69,-.38,me)}const L={sofa:{span:1.7,y:.73,z:-.07},armchair:{span:.66,y:.8,z:-.17},bench:{span:1.5,y:.74,z:-.2}},B={},q=(T,I)=>{const V=`${T.name}:${I}`;if(B[V])return B[V];const{span:le,y:be,z:we}=L[T.name],He=Math.min(1,le/I/.46),Re=new ve;Re.name="cushions";for(let Ze=0;Ze<I;Ze++){const nt=new j(rt.geometry,Ze%2?T===S?se:x:oe);nt.position.set(((Ze+.5)/I-.5)*le,be-(1-He)*.2,we),nt.rotation.set(-.35,Math.sin(Ze*2.3+I)*.25,Math.sin(Ze*4.1)*.08),nt.scale.setScalar(He),nt.castShadow=nt.receiveShadow=!0,Re.add(nt)}return T.add(Re),B[V]=Re};e?.material?.isMeshStandardMaterial&&(Gl(e.material),e.material.color.multiplyScalar(1.18));const xe=new ts(16752742,0,18,1);xe.name="cabin-bounce",xe.castShadow=!1,xe.position.set(-.8,.55,.6),s.add(xe);for(const T of[-1,1]){const I=ho(7,.6,{kind:"edge",opacity:.5});I.rotation.set(Math.PI/2,0,-T*Math.PI/2,"ZYX"),I.position.set(T*(7.33-.3),3.5,-3.8),s.add(I)}const qe=(T,I,V,le)=>{const be=ho(T,.6,{kind:"edge",opacity:.55});be.position.set(I,.004,V),be.rotation.y=le,s.add(be)};qe(15,0,-3.83+.3,0);for(const T of[-1,1])qe(12,T*(7.33-.3),2,-T*Math.PI/2);pe.add(ho(2.3,1.05,{opacity:.8})),S.add(ho(1.05,.85,{opacity:.75})),P.add(ho(2.05,.8,{opacity:.65})),Is(se,[7,7],{strength:.22,relief:.5}),Is(oe,[14,14],{strength:.2,relief:.45}),Is(x,[26,26],{strength:.14,relief:.3});const w=Tr(o,4.4,3);w.rotation.y=.08,w.position.set(-.6,.012,1.2),w.receiveShadow=!0,s.add(w);const k=mi(s,o.moon(),{radius:60});k.material.uniforms.moonDirection.value.set(-.3,.25,-1).normalize();const G=new ia(12111344,1.2);G.name="outdoor-moonlight",G.target.position.set(0,0,-12);const Z=k.material.uniforms.moonDirection.value.clone().setY(.75).normalize();G.position.copy(G.target.position).addScaledVector(Z,30),G.castShadow=!0,G.shadow.mapSize.set(1024,1024),Object.assign(G.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:65}),G.shadow.bias=-3e-4,G.shadow.normalBias=.025,s.add(G,G.target);const de=Ao(new ce({...o.pbr("snow",{},[10,10]),color:14674162,roughness:.9}),{glints:1}),J=new vt(70,40,120,60),ue=J.attributes.position;for(let T=0;T<ue.count;T++){const I=ue.getX(T),V=ue.getY(T),le=Math.max(0,V-2);ue.setZ(T,(Tt(I*.08+7,V*.08+7,[60,60],4,5)-.4)*.25*Math.min(1,le)+Math.pow(le/20,2)*4*Tt(I*.04,V*.04,[30,30],3,6))}J.computeVertexNormals();const De=new j(J,de);De.rotation.x=-Math.PI/2,De.position.set(0,-.05,-24),De.receiveShadow=!0,De.name="outdoor-ground",s.add(De);const Ke=(T,I)=>{const V=-(I+24),le=Math.max(0,V-2);return-.05+(Tt(T*.08+7,V*.08+7,[60,60],4,5)-.4)*.25*Math.min(1,le)+Math.pow(le/20,2)*4*Tt(T*.04,V*.04,[30,30],3,6)},gt=[];for(let T=0;T<112;T++){const I=-16+T*37%97/97*32,V=-7.5-T*13%61/61*22;gt.push({x:I,z:V,y:Ke(I,V)-.1,scale:.8+T%5*.15+Math.max(0,-V-15)*.03,rotation:T*.7,seed:200+T})}const Ct=ra({textures:o,stands:[{trees:gt,quality:t,foreground:!0}],throughWindow:!0});s.add(...Ct.meshes),s.fog=new fi(1055270,.018);const Jt=Cr(s,{x:0,width:80,color:Oa(1055270),layers:[{z:-11,y:-.4,height:3,opacity:.22},{z:-17,y:-.3,height:5,opacity:.3},{z:-24,y:0,height:8,opacity:.4},{z:-33,y:.6,height:12,opacity:.5}]});return{interiorLight:ie,sky:k,outside:G,architecture:{logs:f,ceiling:D,beams:U,glazing:ee},seats:E,setTreesVisible:Ct.setTreesVisible,applySettings(T){ea(w,ko("rugModel",T.rugModel)),w.setParams(St(T,"rugModel"));const I=ko("seatModel",T.seatModel),V=St(T,"seatModel");ea(E,I);for(const lt of[pe,S,P])lt.scale.setScalar(V.scale);us(se,V.fabricTint),us(x,V.fabricTint),us(oe,V.fabricTint),us(me,V.woodTint);const le=V.cushions>0&&I!=="none"?q(E.getObjectByName(I),V.cushions):null;for(const lt of Object.values(B))lt.visible=lt===le;rt.visible=!le;const be=ko("lampModel",T.lampModel),we=St(T,"lampModel");Ue.visible=be!=="none"&&T.lamps!==!1,Ve.visible=be==="frosted",N.visible=be==="lantern",ne.visible=be==="brass";const He=(te-R)*we.drop;We.scale.y=He,We.position.y=te-He/2,fe.position.y=te-He,fe.scale.setScalar(we.scale);const Re=he[be]??he.frosted;ie.color.copy(Hs(new ae(Re.color),we.lightColor)),Le.color.copy(ie.color),ie.shadow.radius=Re.softness,Ve.material.emissive.copy(Hs(new ae(16756848),we.lightColor));const Ze=k.setMood(T.skyMood,T.moonLight);k.material.uniforms.starsOn.value=T.stars?{night:1,blueHour:.08,dusk:0}[T.skyMood]:0,s.fog.color.setHex(Ze.fog),Jt.setColor(Oa(Ze.fog)),G.color.setHex(Ze.moonLight),G.intensity=1.2*T.moonLight;const nt=Ue.visible?K*T.cabinLight*we.intensity:0;ie.intensity=nt*Re.point,xe.intensity=.9+.35*nt,xe.color.copy(ie.color).lerp(new ae(16751184),.5),Le.intensity=nt*Re.spot,ke.color.copy(Hs(new ae(1,.75,.45),we.lightColor)).multiplyScalar(12*Re.bulb*Math.max(.02,T.cabinLight*we.intensity)),Ve.material.emissiveIntensity=.8*T.cabinLight*we.intensity,Ds.glintDirection.value.set(-.3,.5,-1).normalize(),Ds.glintStrength.value=T.moonLight},dispose:Ct.dispose}}const ss={body:0,head:1,ear:2,tail:3};function as(s,e,o=null){const t=s.attributes.position.count;return s.setAttribute("catPart",new it(new Float32Array(t).fill(e),1)),s.setAttribute("catSpine",new it(o??new Float32Array(t),1)),s}function jl(){const s=new Ot(1,40,24),e=s.attributes.position,o=new Float32Array(e.count),t=.2,a=.12,i=.125,r=.17,n=(c,u,d)=>Math.exp(-Math.pow((c-u)/d,2));for(let c=0;c<e.count;c++){const u=e.getX(c),d=e.getY(c),f=e.getZ(c),h=1+.1*u+.13*n(u,.55,.3)+.1*n(u,-.45,.28),p=1+.1*n(u,.55,.3)+.08*n(u,-.45,.28);let g=d*a*p,m=f*i*h;g=Math.max(g,-a*.62)+a*.62;const C=u*t/r,b=r+m;e.setXYZ(c,Math.sin(C)*b,g,r-Math.cos(C)*b),o[c]=u}const l=s.index.array;for(let c=0;c<l.length;c+=3){const u=l[c+1];l[c+1]=l[c+2],l[c+2]=u}return s.computeVertexNormals(),as(s,ss.body,o)}function Xl(){const s=[[.25,.06,.07],[.28,.05,-.05],[.2,.04,-.15],[.02,.035,-.19],[-.14,.034,-.17],[-.25,.032,-.1],[-.31,.03,-.03]].map(c=>new H(...c)),e=new Kt(s),o=48,t=10,a=new so(e,o,.034,t,!1),i=a.attributes.position,r=new H,n=new H;for(let c=0;c<=o;c++){const u=c/o,d=1-.62*u*u;e.getPointAt(u,r);for(let f=0;f<=t;f++){const h=c*(t+1)+f;n.fromBufferAttribute(i,h).sub(r).multiplyScalar(d),n.y*=.85,i.setXYZ(h,r.x+n.x,Math.max(0,r.y+n.y),r.z+n.z)}}a.computeVertexNormals();const l=new Float32Array(i.count);for(let c=0;c<i.count;c++)l[c]=1+Math.floor(c/(t+1))/o;return as(a,ss.tail,l)}function ql(){const s=new Ot(.076,32,20);s.scale(1.02,.9,1.14);const e=s.attributes.position;for(let o=0;o<e.count;o++){const t=e.getX(o),a=e.getY(o);t<-.02&&e.setX(o,t*(1+.3*Math.max(0,.4-a/.07)))}return s.computeVertexNormals(),as(s,ss.head)}function _a(s){const e=new ao(.04,.066,12,3);return e.scale(1,1,.42),e.rotateZ(.2),e.rotateX(s*.42),e.translate(-.004,.07,s*.05),as(e,ss.ear)}function Yl(s){const e=new ao(.024,.042,12,2);return e.scale(1,1,.3),e.rotateZ(.2),e.rotateX(s*.42),e.translate(-.004,.067,s*.058),e}function Kl(s,{scale:e=1,shells:o=9}={}){const t=new ve;t.name="sleeping-cat";const a=Math.max(1,o),i=.011,r=b=>{const M=new ft({color:11036730,roughness:.9,sheen:.6,sheenRoughness:.6,sheenColor:8018496});return M.onBeforeCompile=y=>{y.uniforms.catTime=s,y.uniforms.catShell={value:b},y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
        uniform float catTime, catShell;
        attribute float catPart, catSpine;
        varying float vCatPart, vCatSpine;
        varying vec3 vCatLocal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vCatPart = catPart; vCatSpine = catSpine; vCatLocal = position;
        // Poils plus longs sur le dos, ras sur le museau et les oreilles, couchés vers l'arrière.
        float furLength = ${i} * (catPart > 1.5 && catPart < 2.5 ? .25 : catPart > .5 && catPart < 1.5 ? .55 : 1.) * catShell;
        transformed += normal * furLength + vec3(.25, -.35, 0.) * furLength * catShell;
        {
          // Respiration : inspiration un peu plus courte que l'expiration, pause en fin de souffle.
          float ph = fract(catTime / 3.5);
          float breath = smoothstep(0., .38, ph) * (1. - smoothstep(.42, .95, ph));
          if (catPart < .5) {
            float flank = smoothstep(-.9, .1, catSpine) * (1. - smoothstep(.6, 1., catSpine)) * smoothstep(.01, .08, position.y);
            transformed += normal * breath * .0065 * flank;
          } else if (catPart < 2.5) {
            transformed.y += breath * .0025;
            if (catPart > 1.5) {
              // Frémissement d'oreille, rare et bref.
              float tw = fract(catTime / 13.7);
              float flick = sin(tw * 6.2832 * 40.) * (1. - smoothstep(0., .02, tw));
              transformed.z += flick * .012 * smoothstep(.045, .085, position.y);
            }
          } else {
            // Le bout de la queue ondule à peine.
            float tip = smoothstep(1.6, 2., catSpine);
            transformed.x += tip * .006 * sin(catTime * .9);
          }
        }`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
        uniform float catShell;
        varying float vCatPart, vCatSpine;
        varying vec3 vCatLocal;
        float catHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float catNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
          return mix(mix(catHash(i), catHash(i + vec2(1, 0)), f.x), mix(catHash(i + vec2(0, 1)), catHash(i + vec2(1, 1)), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          // Tigré : bandes sombres en travers de l'échine, irrégulières ; dessous et poitrail crème.
          float along = vCatPart < .5 ? vCatSpine * 9. : vCatPart > 2.5 ? vCatSpine * 14. : vCatLocal.x * 40.;
          float n = catNoise(vCatLocal.xz * 38.) * .9 + catNoise(vCatLocal.xy * 90.) * .3;
          float stripe = smoothstep(.62, .8, sin(along * 3.1416 + n * 2.2) * .5 + .5);
          float top = smoothstep(.03, .09, vCatLocal.y + (vCatPart > .5 ? .05 : 0.));
          vec3 fur = diffuseColor.rgb * (.85 + .3 * catNoise(vCatLocal.xz * 160.));
          fur = mix(fur, fur * vec3(.6, .48, .4), stripe * top * (vCatPart > 1.5 && vCatPart < 2.5 ? 0. : 1.));
          float belly = (1. - top) * (vCatPart < .5 ? 1. : 0.) + (vCatPart > .5 && vCatPart < 1.5 ? smoothstep(-.02, -.06, vCatLocal.x) * smoothstep(.0, -.03, vCatLocal.y) : 0.);
          fur = mix(fur, vec3(.78, .66, .52), belly * .6);
          
          // Mèches : chaque cellule fine porte un poil plus ou moins long ; les coques hautes ne gardent
          // que les plus longs (pointes claires, base plus sombre : occlusion dans l'épaisseur).
          if (catShell > 0.) {
            vec2 cell = vCatLocal.xz * 620. + vCatLocal.y * 310.;
            float strand = catHash(floor(cell)) * .75 + catNoise(vCatLocal.xz * 70.) * .25;
            if (strand < catShell * .95) discard;
          }
          fur *= .62 + .38 * catShell + .1 * smoothstep(.7, 1., catShell);
          diffuseColor.rgb = fur;
        }`)},M.customProgramCacheKey=()=>"wl-sleeping-cat",M},n=r(0),l=Array.from({length:a},(b,M)=>r((M+1)/a)),c=(b,M)=>{const y=new j(b,n);return y.castShadow=y.receiveShadow=!0,M.add(y),l.forEach((A,D)=>{const O=new j(b,A);O.receiveShadow=!0,O.renderOrder=D+1,y.add(O)}),y},u=(b,M=0,y=0,A=0)=>{const D=c(b,t);return D.position.set(M,y,A),D};u(jl()),u(Xl());const d=new ve;d.position.set(-.2,.095,.08),d.rotation.set(.1,-.6,-.08),t.add(d);for(const b of[ql(),_a(1),_a(-1)])c(b,d);const f=new ce({color:15312032,roughness:.75});for(const b of[1,-1])d.add(new j(Yl(b),f));const h=new j(new Ot(.011,12,8).scale(.7,.8,1.1),f);h.position.set(-.091,-.006,0),d.add(h);const p=new ce({color:2758674,roughness:.6}),g=(b,M)=>.0775*Math.sqrt(Math.max(0,1-Math.pow(b/.0684,2)-Math.pow(M/.0866,2)));for(const b of[1,-1]){const M=b*.036,y=[];for(let D=-1;D<=1.001;D+=.25){const O=M+b*.013*D,U=.019+.005*D*D;y.push(new H(-g(U,O)-.002,U,O))}const A=new j(new so(new Kt(y),12,.0032,6,!1),p);d.add(A)}const m=as(new Ot(.028,12,8).scale(1.6,.7,1),ss.head);for(const b of[.035,.085])u(m,-.2,.016,b);const C=ho(.62,.5,{kind:"round",opacity:.55});return C.position.set(0,.003,-.02),t.add(C),t.scale.setScalar(e),t}const Zl=`
  uniform float time;
  varying vec3 vPos;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vPos = position;
    vec3 origin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    float phase = origin.x * 37.0 + origin.z * 11.0;
    float y = clamp(position.y / .11, 0.0, 1.0);
    vec3 p = position;
    // Ondulation : la pointe danse, la base reste accrochée à la mèche.
    p.x += y * y * .006 * (sin(time * 11.0 + phase) + .6 * sin(time * 23.0 + phase * 1.7));
    p.z += y * y * .004 * sin(time * 9.0 + phase * 2.3);
    vec4 world = modelMatrix * vec4(p, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Ql=`
  varying vec3 vPos;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float y = clamp(vPos.y / .11, 0.0, 1.0);
    float facing = abs(dot(normalize(vNormal), normalize(vView)));
    // Enveloppe lumineuse, plus vive sur le pourtour (on la traverse sur une plus grande épaisseur).
    vec3 envelope = vec3(1.0, .74, .36) * 7.0;
    vec3 c = envelope * (.75 + .35 * (1.0 - facing));
    // Cœur sombre au-dessus de la mèche.
    float core = smoothstep(.55, .95, facing) * (1.0 - smoothstep(.12, .45, y)) * smoothstep(.0, .06, y);
    c = mix(c, vec3(.55, .28, .14) * 1.6, core * .8);
    // Base bleue, pointe orange qui s'éteint.
    c = mix(c, vec3(.25, .4, 1.0) * 1.4, (1.0 - smoothstep(.02, .16, y)) * (.4 + .6 * (1.0 - facing)));
    c = mix(c, vec3(1.0, .42, .1) * 4.0, smoothstep(.6, 1.0, y));
    // Bords doux : la silhouette se fond dans l'air, la pointe se dissout.
    float soft = smoothstep(.0, .45, facing) * (1.0 - smoothstep(.82, 1.0, y));
    gl_FragColor = vec4(c * soft, 1.0);
  }
`;function _l(){const s=[];for(let e=0;e<=16;e++){const o=e/16;s.push(new Ge(Math.sin(Math.PI*Math.pow(o,.62))*.02*(1-o*.5),o*.11))}return new mo(s,20)}function Jl(s,e,o=!1){const a=[],i=[[0,0],[.0624,0],[.063,.004],[.0612,s*.5],[.06,s-.012],[.059399999999999994,s-.004],[.0573,s],[.054,s-.004],[.0468,s-.016],[.03,s-.022],[.012,s-.024],[0,s-.023]];for(const[m,C]of i)a.push(new Ge(m,C));const r=new mo(a,40);{const m=r.attributes.position;for(let C=0;C<m.count;C++){const b=m.getY(C);if(b<s-.03)continue;const M=Math.atan2(m.getZ(C),m.getX(C)),y=Math.hypot(m.getX(C),m.getZ(C))>.06*.85?1:.35;m.setY(C,b+y*(.007*Math.sin(M+e)+.004*Math.sin(M*3+e)+.0025*Math.sin(M*7+e*2.3)))}}const n=[r.toNonIndexed()];let l=e*9301+49297;const c=()=>(l=(l*9301+49297)%233280)/233280,u=3+Math.floor(c()*3),d=u+(o?5:0);for(let m=0;m<d;m++){const C=m<u?Math.min(.14,s*.45):Math.min(.3,s*.8),b=.025+c()*C,M=.006+c()*.005,y=new xi(M,b,4,8);y.scale(.6,1,1);const A=c()*Math.PI*2;y.rotateY(-A),y.translate(Math.cos(A)*(.06*1.01),s-b/2-.004,Math.sin(A)*(.06*1.01)),n.push(y.toNonIndexed())}for(const m of n)m.deleteAttribute("uv"),m.setAttribute("uv",new it(new Float32Array(m.attributes.position.count*2),2));const f=la(n),h=f.attributes.position,p=new Float32Array(h.count),g=new Float32Array(h.count);for(let m=0;m<h.count;m++)p[m]=Math.exp(-Math.max(0,s-h.getY(m))/.045),g[m]=Math.min(1,Math.max(0,h.getY(m)/s));return f.setAttribute("waxGlow",new it(p,1)),f.setAttribute("waxHeight",new it(g,1)),f.translate(0,-s/2,0),f.computeVertexNormals(),f}function $l(){const s=new ft({color:14075560,roughness:.55,sheen:.6,sheenColor:16769724,sheenRoughness:.5}),e={value:1};return s.userData.waxGlow=e,s.onBeforeCompile=o=>{o.uniforms.waxGlowLevel=e,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float waxGlow;
attribute float waxHeight;
varying float vWaxGlow;
varying float vWaxHeight;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWaxGlow = waxGlow;
vWaxHeight = waxHeight;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float waxGlowLevel;
varying float vWaxGlow;
varying float vWaxHeight;`).replace("#include <color_fragment>",`#include <color_fragment>
        // Pied plus sombre et plus terne (cire plus épaisse, moins éclairée).
        diffuseColor.rgb *= mix(.5, 1.0, smoothstep(.0, .8, vWaxHeight));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          float rim = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
          float sss = vWaxGlow * (.55 + .9 * rim);
          // Rampe de diffusion : jaune-orangé sous la flamme, rouge-orangé plus bas dans la cire.
          vec3 scatter = mix(vec3(.85, .32, .08), vec3(1.0, .62, .3), vWaxGlow);
          totalEmissiveRadiance += scatter * sss * waxGlowLevel * 2.2;
        }`)},s.customProgramCacheKey=()=>"wl-wax-sss",s}function zo(s,e,o){const t=new Float32Array(e*e);let a=o;for(let i=0;i<t.length;i++)t[i]=(a=a*16807%2147483647)/2147483647;return(i,r)=>{const n=i/s*e,l=r/s*e,c=Math.floor(n),u=Math.floor(l),d=n-c,f=l-u,h=d*d*(3-2*d),p=f*f*(3-2*f),g=(m,C)=>t[(C%e+e)%e*e+(m%e+e)%e];return g(c,u)*(1-h)*(1-p)+g(c+1,u)*h*(1-p)+g(c,u+1)*(1-h)*p+g(c+1,u+1)*h*p}}function Ii(s,e,o,t=!0){const a=new Uint8Array(s*e*4);for(let r=0;r<e;r++)for(let n=0;n<s;n++)a.set(o(n,r),(r*s+n)*4);const i=new Xt(a,s,e,Uo);return t&&(i.colorSpace=jt),i.wrapS=i.wrapT=Eo,i.magFilter=Vt,i.minFilter=yi,i.generateMipmaps=!0,i.needsUpdate=!0,i}function ec(){const e=zo(128,6,7),o=zo(128,23,11),t=zo(128,64,13);return Ii(128,128,(a,i)=>{const r=Math.min(1,Math.max(0,(e(a,i)*.65+o(a,i)*.35-.58)/.14)),n=.85+.3*t(a,i),l=[28,27,27].map(u=>u*n),c=[92+30*o(a,i),46+12*t(a,i),26];return[...l.map((u,d)=>u+(c[d]-u)*r*.75),255]})}function tc(){const o=zo(128,9,17),t=zo(128,31,19),a=zo(128,90,23);return Ii(128,48,(i,r)=>{const n=r/48,l=Math.min(1,Math.min(i,127-i)/(128*.12)),c=Math.max(0,o(i,r*2.6)*.6+t(i,r*2.6)*.4-.62+.55*n*n)*1.8,u=Math.min(1,c*l)*(.55+.45*a(i,r*2.6)),d=180+50*a(i,r*2.6);return[d,d*.98,d*.95,Math.round(255*Math.min(.85,u))]})}function Ja(){const e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let a=0;a<64;a++){const i=Math.min(1,Math.hypot(a+.5-32,t+.5-32)/32),r=(.9*Math.exp(-i*i*30)+.3*Math.exp(-i*i*6))*(1-i*i),n=(t*64+a)*4;e[n]=255,e[n+1]=180+40*Math.exp(-i*i*20),e[n+2]=110+50*Math.exp(-i*i*30),e[n+3]=Math.round(255*Math.min(1,r))}const o=new Xt(e,64,64,Uo);return o.colorSpace=jt,o.magFilter=Vt,o.minFilter=yi,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Ye(s,e,o,t,a,i,{cast:r=!0,receive:n=!0}={}){const l=new j(e,o);return l.position.set(t,a,i),l.castShadow=r,l.receiveShadow=n,s.add(l),l}function $a(s,e,o,t=1,a=[1,1,1]){const i=new ot(s,e,o,...a),r=i.attributes.uv,n=i.attributes.normal;for(let l=0;l<r.count;l++){const c=Math.abs(n.getX(l)),u=Math.abs(n.getY(l)),d=c>.5?o:s,f=u>.5?o:e;r.setXY(l,r.getX(l)*d/t,r.getY(l)*f/t)}return i}const oc=`
  varying vec3 vRoomPos;
  uniform vec3 roomFirePos;
  uniform float roomFire;
  uniform vec4 roomBox; // demi-largeur, z du mur du fond, hauteur, profondeur
  uniform float roomPlanks; // 1 : parquet d'origine à rangs de lames ; 0 : autre sol choisi
  float roomHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float roomNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
    return mix(mix(roomHash(i), roomHash(i + vec2(1, 0)), u.x), mix(roomHash(i + vec2(0, 1)), roomHash(i + vec2(1, 1)), u.x), u.y);
  }
`;function ei(s,e,{plaster:o=!1,planks:t=!1}={}){const a=Object.hasOwn(s,"onBeforeCompile")?s.onBeforeCompile:null,i=Object.hasOwn(s,"customProgramCacheKey")?s.customProgramCacheKey.call(s):"";s.onBeforeCompile=(r,n)=>{a?.call(s,r,n),Object.assign(r.uniforms,e),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRoomPos;`).replace("#include <project_vertex>",`#include <project_vertex>
        vRoomPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${oc}`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          vec3 p = vRoomPos;
          ${o?`
          // Enduit : marbrure large et douce, voile plus fin.
          vec2 q = vec2(p.x + p.z, p.y);
          float m = .6 * roomNoise(q * .45) + .4 * roomNoise(q * 1.7 + 11.0);
          diffuseColor.rgb *= .9 + .2 * m;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.03, 1.0, .95), roomNoise(q * .2 + 3.0));`:""}
          ${t?`
          // Rang de lames (8 par tuile de texture) : teinte et valeur propres.
          #ifdef USE_MAP
            float row = floor(vMapUv.y * 8.0), tileX = floor(vMapUv.x);
            float h = roomHash(vec2(row + 17.0 * floor(vMapUv.y), tileX * 3.1));
            float g = roomHash(vec2(row * 1.7, tileX + 5.0));
            diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(.8, .8, .84), vec3(1.16, 1.07, .96), h) * (.92 + .16 * g), roomPlanks);
          #endif`:""}
          // Occlusion des angles et jonctions.
          float occ = mix(.55, 1.0, smoothstep(.0, .9, p.y));
          occ *= mix(.6, 1.0, smoothstep(.0, 1.4, roomBox.z - p.y));
          occ *= mix(.5, 1.0, smoothstep(.0, 1.8, roomBox.x - abs(p.x)));
          occ *= mix(.55, 1.0, smoothstep(.0, 1.6, p.z - roomBox.y));
          ${t?"occ = mix(1.0, occ, .6);":""}
          diffuseColor.rgb *= occ;
        }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        {
          // Lumière du feu renvoyée par la pièce : décroît avec la distance au foyer.
          vec3 d = vRoomPos - roomFirePos;
          float fall = 1.0 / (1.0 + dot(d, d) * .45);
          // Seule la pièce devant l'ouverture reçoit ce rebond : derrière les jambages, rien.
          fall *= smoothstep(-.15, .7, d.z);
          reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.0, .5, .2) * roomFire * fall;
        }`)},s.customProgramCacheKey=()=>`${i}|room:${o?1:0}${t?1:0}`,s.needsUpdate=!0}function sc(s,e,{width:o,depth:t,wallZ:a,window:i},r,n){const l={roomFirePos:{value:new H},roomFire:{value:0},roomBox:{value:new Lo(o/2,a,7,t)},roomPlanks:{value:1}};e.setSurfaces.onChange=m=>{l.roomPlanks.value=m==="classic"?1:0};const c=()=>{r.getWorldPosition(l.roomFirePos.value),l.roomFire.value=n.visible&&r.visible?r.intensity*.012:0};ei(e.plaster,l,{plaster:!0});const u=e.floor.material;ei(u,l,{planks:!0}),u.roughness=.46,u.normalScale.setScalar(.35),Object.assign(e.surfaces.floor.base,{roughness:u.roughness,normalScale:u.normalScale.clone()}),e.floor.onBeforeRender=c;let d=null,f=null;s.traverse(m=>{const C=m.geometry?.parameters;!m.isMesh||m.geometry.type!=="BoxGeometry"||(Math.abs(C.width-o)<.001&&Math.abs(C.height-.16)<.001&&(m.visible=!1),i&&Math.abs(C.width-(i.w+.35))<.001&&Math.abs(C.height-.06)<.001&&(d=m,f=m.material))});const h=new ce({color:12432290,roughness:.5}),p=(m,C,b,M,y,A,D=0)=>{const O=new j(C,b);return O.name=m,O.position.set(M,y,A),O.rotation.y=D,O.castShadow=O.receiveShadow=!0,s.add(O),O},g=(m,C,b,M,y)=>{p(`skirting-${m}`,new ot(C,.2,.028),h,b,.1,M,y),p(`skirting-${m}-moulding`,new $e(.016,.016,C,8),h,b,.2,M,y).rotation.set(0,y,Math.PI/2,"YXZ")};g("back",o,0,a+.064,0);for(const m of[-1,1])g(m<0?"left":"right",t,m*(o/2-.014),a+t/2,m*Math.PI/2);if(i&&f){const{x:m,y:C,w:b,h:M}=i,y=m-b/2,A=m+b/2,D=C-M/2,O=C+M/2,U=.13,X=.032,W=a+X/2;p("window-casing-left",new ot(U,M+U,X),f,y-U/2,C+U/2,W),p("window-casing-right",new ot(U,M+U,X),f,A+U/2,C+U/2,W),p("window-casing-top",new ot(b+U*2,U,X),f,m,O+U/2,W),p("window-casing-cap",new ot(b+U*2+.08,.045,X+.03),f,m,O+U+.022,W+.015),d&&(d.geometry.dispose(),d.geometry=new ot(b+U*2+.12,.045,.52),d.position.set(m,D-.0225,a+.1)),p("window-apron",new ot(b+U*2,.12,X),f,m,D-.045-.06,W)}}const ac=new ae(16757611),ic=new ae(12375295);function rc(s,e){const o=e.roomLight??1,t=e.roomLightTint??0,a=t>=0?ac:ic,i=Math.abs(t)*.6;for(const r of s)r.color.copy(r.base).lerp(a,i),r.light?r.light.intensity=r.intensity*o:r.color.multiplyScalar(o)}function nc(s,e,o){const t=new ve;t.name="wall-sconce",t.position.set(s,e,o);const a=new ce({color:11044170,metalness:.85,roughness:.35});Ye(t,new $e(.06,.06,.02,24).rotateZ(Math.PI/2),a,.01,-.12,0),Ye(t,new $e(.012,.012,.2,8).rotateZ(Math.PI/2),a,.1,-.1,0);const i=Ye(t,new $e(.09,.14,.2,32,1,!0),new ce({color:15391938,emissive:16754778,emissiveIntensity:2.2,roughness:.95,side:zt}),.2,0,0,{cast:!1});i.userData.noAO=!0,i.name="sconce-shade";const r=64,n=new Uint8Array(r*r*4);for(let u=0;u<r;u++)for(let d=0;d<r;d++){const f=(d+.5)/r*2-1,h=(u+.5)/r*2-1,p=Math.exp(-(f*f)/(.12+.3*Math.abs(h)))*Math.exp(-h*h*2.2),g=Math.round(255*Math.min(1,p));n.set([g,g,g,255],(u*r+d)*4)}const l=new Xt(n,r,r);l.needsUpdate=!0,l.magFilter=l.minFilter=Vt;const c=new j(new vt(1.6,2.4),new Wt({color:new ae(1,.62,.32).multiplyScalar(.22),alphaMap:l,transparent:!0,depthWrite:!1,blending:Zt}));return c.rotation.y=Math.PI/2,c.position.set(.006,0,0),c.userData.noAO=!0,c.name="sconce-glow",t.add(c),t}function lc(s){const e=s.getHours()+s.getMinutes()/60;return e>=6&&e<24?1-.75*(e-6)/18:.25}function cc(s,{textures:e,cabin:o=!1,settings:t,quality:a="medium"}){const i=new ve;s.add(i),s.background=new ae(461068);const r=new pi(11057360,2758672,.12);r.name="ambient-light",s.add(r);const n=new ia(10335452,.55);n.name="moonlight",n.position.set(-6,8,-9),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.left=-9,n.shadow.camera.right=9,n.shadow.camera.top=9,n.shadow.camera.bottom=-9,n.shadow.bias=-5e-4,n.shadow.normalBias=.03,s.add(n);const l={value:0},c=Pr(s,o?{box:{min:[-7.5,0,-4.1],max:[7.5,7,9]},probe:[0,1.8,2.5],enabled:a!=="low",closure:[{size:[15,7],position:[0,3.5,9],rotation:[0,Math.PI,0],color:8016438},{lamp:[-7,3.2,8.8]},{lamp:[7,3.2,8.8]}]}:{box:{min:[-9,0,-4.4],max:[9,7,12]},probe:[0,1.8,3],enabled:a!=="low",closure:[{size:[18,7],position:[0,3.5,12],rotation:[0,Math.PI,0],color:10128248},{size:[18,16],position:[0,7,4],rotation:[Math.PI/2,0,0],color:10128248}]});let u,d=null;const f={width:18,depth:16,wallZ:-4,window:{x:-4.6,y:3.4,w:2.3,h:2.6}};if(o){const v=e.pbr("planks",{tone:[.4,.26,.15],planks:8,seed:3},[6.25,7.5]);u=Ye(i,new vt(15,12),new ce({...v,roughness:.82}),0,0,2,{cast:!1}),u.rotation.x=-Math.PI/2,u.name="floor"}else d=Ar(i,e,{...f,quality:a,lifeTime:l,reflections:c}),u=d.floor;const h=new ve;h.name="hearth",i.add(h);const p=Un(h,e),g=e.quality==="low"?512:1024,m=e.pbr("firebrick",{size:g}),C=new Co({map:m.map,normalMap:m.normalMap,vertexColors:!0});C.normalScale.set(1.2,1.2);const b=(v,z,$,Q,_,Oe,Se,Qe)=>{const ct=$a(z,$,Q,1.84,Qe),Pe=ct.attributes.position,_e=new Float32Array(Pe.count*3);for(let ye=0;ye<Pe.count;ye++){const Ne=Pe.getX(ye)+_,ht=Pe.getY(ye)+Oe,wt=Pe.getZ(ye)+Se,pt=Math.min(1,Math.max(0,(ht-.25)/2.2)),Dt=.45+.5*pt,eo=Math.exp(-(Ne*Ne)/(2*Dt*Dt)),to=Math.min(1,Math.max(0,(wt+3.5)/1)),cs=.08*Math.sin(Ne*7.3+ht*3.1)*Math.sin(ht*5.7-Ne*2.3),qo=Math.min(1,Math.max(0,.32+.55*pt+.45*eo*(.3+pt)-.3*to+cs)),Yt=.2*Math.pow(1-qo,1.8)+.018;_e[ye*3]=Yt,_e[ye*3+1]=Yt*.93,_e[ye*3+2]=Yt*.88}ct.setAttribute("color",new it(_e,3));const At=Ye(h,ct,C,_,Oe,Se);return At.name=v,At},M=e.pbr("stone",{tone:[.17,.17,.18],cells:2,seed:23}),y=new ce({...M,roughness:.55,metalness:.05});b("firebox-back",2.1,2.15,.1,0,1.075,-3.55,[28,29,1]);for(const v of[-1,1])b(`firebox-throat-cheek-${v<0?"left":"right"}`,.3,.55,.1,v*.9,2.425,-3.55,[4,8,1]);const A=Ye(h,new ot(1.5,.55,.16),new Wt({color:197122}),0,2.425,-3.62);A.name="firebox-throat",A.castShadow=A.receiveShadow=!1,A.userData.noAO=!0,b("firebox-side-left",.08,2.7,1,-1.02,1.35,-3.1,[1,36,14]),b("firebox-side-right",.08,2.7,1,1.02,1.35,-3.1,[1,36,14]),Ye(h,$a(4.3,.14,1.6,1.2),y,0,.07,-2.55).name="hearth-slab";const D=new ce({map:ec(),color:16777215,metalness:.55,roughness:.72});for(const[v,z]of[-.55,.55].entries())Ye(h,new ot(.05,.05,.7),D,z,.3,-2.65).name=`andiron-${v+1}`,Ye(h,new $e(.025,.025,.3,8),D,z,.3,-2.32).name=`andiron-post-${v+1}`;let O=0;for(const[v,z]of[-.46,.46].entries()){Ye(h,new ot(.035,.03,.74),D,z,.19,-2.7).name=`grate-rail-${v+1}`;for(const $ of[-2.38,-3.02])Ye(h,new ot(.03,.06,.03),D,z,.16,$).name=`grate-foot-${++O}`}const U=new $e(.011,.011,.98,8).rotateZ(Math.PI/2);for(let v=0;v<6;v++)Ye(h,U,D,0,.2,-2.4-v*.12).name=`grate-bar-${v+1}`;Ye(h,U,D,0,.28,-2.36).name="grate-front-bar";const X=e.pbr("stone",{tone:[1,.55,.25],cells:12,seed:33}),W=js(new Co({color:16777215,normalMap:X.normalMap,emissive:16730634,emissiveIntensity:.75}),{scale:15,crackWidth:.7,gain:.9,ash:!0}),ee=new ui(.06,1);{const v=ee.attributes.position,z=new H;for(let $=0;$<v.count;$++){z.fromBufferAttribute(v,$);const Q=.78+.3*(.5+.5*Math.sin(z.x*71+z.y*37)*Math.sin(z.z*53-z.x*29));z.multiplyScalar(Q),z.y*=.62,v.setXYZ($,z.x,z.y,z.z)}ee.computeVertexNormals()}const Y=120,re=(()=>{let v=7;return()=>(v=v*16807%2147483647)/2147483647})(),Te=new Mt(ee,W,Y);Te.name="ember-bed";const K=new Ro,ie=new ae;for(let v=0;v<Y;v++){const z=v*2.4,$=Math.sqrt(v/Y)*.6,Q=$/.6;K.position.set(Math.cos(z)*$*1.2,.15+re()*.05-Q*.02,-2.75+Math.sin(z)*$*.45),K.rotation.set(re()*3,re()*3,re()*3),K.scale.setScalar(.55+re()*.9),K.updateMatrix(),Te.setMatrixAt(v,K.matrix);const _=re()<.08+.3*Q*Q;ie.setRGB(..._?[.16,.155,.15]:[.03,.026,.024]).multiplyScalar(.85+re()*.3),Te.setColorAt(v,ie)}h.add(Te);const We=js(new Co({color:3814964,emissive:16730634,emissiveIntensity:.75}),{scale:34,crackWidth:.22,gain:.18}),ke=new j(new ks(1,40),We);ke.name="ash-bed",ke.rotation.x=-Math.PI/2,ke.scale.set(.78,.34,1),ke.position.set(0,.145,-2.75),ke.receiveShadow=!0,ke.userData.noAO=!0,We.userData.ember.emberTime=W.userData.ember.emberTime,ke.onBeforeRender=()=>{We.emissiveIntensity=W.emissiveIntensity},h.add(ke);const ze=new j(new vt(2.1,.8),new Co({color:9078144,map:tc(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));ze.rotation.x=-Math.PI/2,ze.position.set(0,.1405,-2.12),ze.receiveShadow=!0,ze.name="ash-dust",h.add(ze);const Ve=js(new Co({color:16777215,normalMap:X.normalMap,emissive:16730634,emissiveIntensity:.75}),{scale:15,crackWidth:.7,gain:.7,ash:!0}),Le=new Mt(ee,Ve,9);Le.name="stray-embers";{let v=91;const z=()=>(v=v*16807%2147483647)/2147483647,$=new ae;for(let Q=0;Q<Le.count;Q++)K.position.set((z()-.5)*1.3,.148,-2.42+z()*z()*.45),K.rotation.set(z()*.6,z()*6.28,z()*.6),K.scale.setScalar(.25+z()*.3),K.updateMatrix(),Le.setMatrixAt(Q,K.matrix),$.setRGB(...z()<.35?[.16,.155,.15]:[.03,.026,.024]),Le.setColorAt(Q,$);K.scale.setScalar(1)}Le.castShadow=Le.receiveShadow=!0,Ve.userData.ember.emberTime=W.userData.ember.emberTime,Le.onBeforeRender=()=>{Ve.emissiveIntensity=W.emissiveIntensity*.9},h.add(Le);const Ue=Za(e,{name:"log"});Ue.root.name="burning-logs",Ue.root.position.set(0,-.08,-.55),h.add(Ue.root);const R=Rl(),te=new j(new ot(1,1,1),R);te.scale.set(1.45,1.8,.7),te.position.set(0,1.25,-2.85),te.userData.noAO=!0,te.name="fire",h.add(te);const fe=new ts(16742954,15,12,2);fe.name="fire-light",fe.position.set(0,1.45,-2.56),fe.castShadow=!0,fe.shadow.mapSize.set(1024,1024),fe.shadow.bias=-6e-4,fe.shadow.normalBias=.03,fe.shadow.radius=3,fe.shadow.camera.near=.2,h.add(fe);const Me={written:NaN,base:0},he=fe.position.clone(),ge=s.onBeforeRender;s.onBeforeRender=(...v)=>{if(ge?.apply(s,v),!h.parent)return;l.value=R.uniforms.time.value,c.update(v[0]);const z=Ol(R.uniforms.time.value,R.uniforms.loopPeriod.value);fe.intensity!==Me.written&&(Me.base=fe.intensity),Me.written=fe.intensity=Me.base*(1+.16*z),fe.position.set(he.x+.008*z,he.y+.006*z,he.z)},d&&sc(i,d,f,fe,h);const ne=d?nc(-18/2,3.15,1.5):null;ne&&i.add(ne);const N=[r,n].map(v=>({light:v,intensity:v.intensity,color:v.color,base:v.color.clone()}));if(ne)for(const[v,z]of[["sconce-glow","color"],["sconce-shade","emissive"]]){const $=ne.getObjectByName(v).material;N.push({light:null,color:$[z],base:$[z].clone()})}const F=new ce({...e.pbr("wicker",{},[7,2]),roughness:.88}),Ae=new ce({...e.pbr("planks",{tone:[.5,.32,.18],planks:1}),roughness:.86}),se=new ve;se.name="log-basket",se.position.set(-2.6,0,-2.2),i.add(se);const oe=Ye(se,new $e(.42,.36,.45,40,1,!0),F,0,.225,0);oe.name="wicker",F.side=zt,Ye(oe,new ks(.36,40).rotateX(-Math.PI/2),F,0,-.215,0),Ye(oe,new Qo(.42,.022,8,56).rotateX(Math.PI/2),F,0,.225,0),Ye(oe,new Qo(.36,.016,6,48).rotateX(Math.PI/2),F,0,-.215,0);for(const v of[-1,1])Ye(oe,new Qo(.085,.016,8,20,Math.PI),F,v*.43,.19,0).rotation.set(0,Math.PI/2,v*-.25);const pe=new ve,Ee=new ve;pe.name="iron",Ee.name="crate",se.add(pe,Ee);const Ie=new Qo(.42,.024,10,48,Math.PI),tt=new ot(.94,.09,.04);for(const v of[-.24,.24]){const z=Ye(pe,Ie,D,0,.45,v);z.rotation.z=Math.PI;for(const $ of[.05,.19,.33])Ye(Ee,tt,Ae,0,$,v)}for(const v of[-.44,.44])Ye(pe,new ot(.045,.045,.58),D,v,.45,0),Ye(Ee,new ot(.05,.4,.52),Ae,v,.2,0);const je=Za(e,{count:5,burning:!1,name:"spare-log"});je.root.name="spare-logs",je.root.scale.setScalar(.34),je.root.children.forEach(v=>{v.position.z+=2.2,v.position.y-=.42}),je.root.position.set(-2.6,.3,-2.2),je.root.rotation.y=.55,i.add(je.root);const Xe=new ve;Xe.name="candles";const rt=new j(new $e(.42,.44,.02,40),new ce({color:12293719,metalness:.78,roughness:.32}));rt.position.set(0,3.716,-2.5),rt.receiveShadow=!0,rt.visible=!1,Xe.add(rt);const st=$l(),me=new ce({color:788743,roughness:.9}),at=new et({vertexShader:Zl,fragmentShader:Ql,fog:!1,uniforms:{time:R.uniforms.time},transparent:!0,depthWrite:!1,blending:Zt}),E=_l(),S=new Dr({map:Ja(),color:16777215,blending:Zt,depthWrite:!1,transparent:!0,fog:!1}),P=new Kt([new H(0,-.012,0),new H(0,.004,0),new H(.003,.016,0),new H(.008,.024,0)]),x=new so(P,8,.0028,6,!1),L=new Ot(.0034,8,6),B=new Wt({color:new ae(1.6,.35,.08)}),q=[],xe=[],qe=[],w=new ce({color:12293719,roughness:.32,metalness:.78}),k=new ft({color:14326361,transparent:!0,opacity:.48,roughness:.13,side:zt,depthWrite:!1}),G=new $e(.052,.09,.08,24),Z=new $e(.13,.14,.012,32),de=new $e(.1,.1,.5,24,1,!0),J=new $e(.11,.11,.5,8,1,!0),ue=new kr(J,1),De=new zr({color:14267754}),Ke=new ve;for(const v of[-1,1]){const z=new j(new so(new Kt([new H(0,.02,0),new H(v*.065,.12,0),new H(v*.13,.2,0)]),16,.009,8,!1),w);z.castShadow=!0,Ke.add(z)}Ke.visible=!1;const gt=new mo([[0,0],[.085,0],[.088,.008],[.07,.02],[.04,.032],[.024,.05],[.02,.08],[.032,.1],[.022,.12],[.016,.15],[.018,.18],[.03,.19],[.046,.198],[.044,.208],[.026,.212],[.024,.22],[0,.22]].map(([v,z])=>new Ge(v,z)),32),Ct=new $e(.11,.085,.19,32,1,!0),Jt=st.color.clone();let T=1;const I=[[-1.55,.34],[-1.3,.46],[-1.06,.26],[1.4,.38]];let V=!1,le=0;function be(v){if(V)return[[-.13,.26],[0,.3],[.13,.26]];if(le){const Q=le;return Array.from({length:Q},(_,Oe)=>[(Oe-(Q-1)/2)*.2,.3])}if(!v||v===I.length)return I;const z=Math.ceil(v*.6),$=[];for(let Q=0;Q<v;Q++){const _=Q<z,Oe=_?Q:Q-z,Se=_?z:v-z,Qe=_?-1.55+Oe*Math.min(.25,1/Math.max(1,Se-1)):1.4-(Se-1)*.125+Oe*.25;$.push([Qe,.26+.2*((Q*7+3)%5)/4])}return $}function we(v,z,$,Q){for(const{candle:_,body:Oe}of qe)Xe.remove(_),Oe.geometry.dispose();qe.length=q.length=xe.length=0;for(const _ of Xe.children.filter(Oe=>Oe.isLight))Xe.remove(_),_.dispose();be(v).forEach(([_,Oe],Se)=>{const Qe=(Oe-.26)/.2,ct=Gt.lerp(.26*z,.46*$,Qe),Pe=new ve;Pe.name=`candle-${Se+1}`;const _e=new j(Jl(ct,Se*3+1,Q),st);_e.position.y=ct/2,_e.castShadow=!0,_e.receiveShadow=!0,Pe.add(_e);const At=new j(x,me);At.position.y=ct-.02,Pe.add(At);const ye=new j(L,B);ye.position.set(.008,.024,0),ye.userData.noAO=!0,At.add(ye);const Ne=new ve;Ne.position.y=ct-.002;const ht=new j(E,at);ht.userData.noAO=!0;const wt=new Nr(S);wt.scale.setScalar(.24),wt.position.y=.045,wt.userData.noAO=!0,ht.add(wt),Ne.add(ht),Pe.add(Ne),q.push(ht),Pe.position.set(_,3.7,-2.5),Xe.add(Pe);const pt=new ts(16753226,.18,1.8,2);pt.name=`candle-light-${Se+1}`,pt.position.set(_,3.7+ct+.16,-2.48);let Dt=NaN,eo=pt.intensity;ht.onBeforeRender=()=>{pt.intensity!==Dt&&(eo=pt.intensity),Dt=pt.intensity=eo*T},pt.visible=!V||Se===1,V&&Se===1&&Pe.add(Ke),xe.push(pt),Xe.add(pt);const to=Ye(Pe,G,w,0,.04,0),cs=Ye(Pe,Ct,k,0,.095,0),qo=Ye(Pe,gt,w,0,0,0);qo.castShadow=!0;const Yt=Ye(Pe,Z,w,0,.006,0),ut=Ye(Pe,de,k,0,.25,0),xt=new Br(ue,De);xt.position.set(0,.25,0),Pe.add(xt),Yt.visible=ut.visible=xt.visible=!1,qe.push({candle:Pe,body:_e,thread:At,flame:Ne,foot:to,cup:cs,stick:qo,tray:Yt,glass:ut,cage:xt,light:pt,height:ct})})}let He={sy:1,radius:1,lift:0,hpHeight:1},Re=1;function Ze(){const{sy:v,radius:z,lift:$,hpHeight:Q}=He;for(const{body:_,thread:Oe,flame:Se,light:Qe,height:ct}of qe){const Pe=ct*v*Re;_.scale.set(z,v*Re,z),_.position.y=Pe/2+$;const _e=$+Pe;Oe.position.y=_e-.02,Se.position.y=_e-.002,Qe.position.y=3.7+(_e+.16)/Q}}we(0,1,1,!1);let nt="0|1|1|false";h.add(Xe);const lt=new ve;lt.name="garland";let dt;function fa(v){const Q=Gt.clamp(.16*v,.06,.3),_=.35,Oe=[-2.12,-.71,.71,2.12],Se=[new H(-2.25,3.69-_,-2.16),new H(-2.24,3.69-_*.45,-2.13)];return Oe.forEach((Qe,ct)=>{ct>0&&Se.push(new H((Qe+Oe[ct-1])/2,3.69-Q,-2.11+.04)),Se.push(new H(Qe,3.69,-2.11))}),Se.push(new H(2.24,3.69-_*.45,-2.13),new H(2.25,3.69-_,-2.16)),new Kt(Se,!1,"centripetal")}dt=fa(1);const Yi=Lr(e,"fir"),pa=900,Ki=26,ma=Math.ceil(pa*2.5),Bo=200,Ft=new Mt(Er(!0),Yi.needles,ma),io=new H,Io=new H,wo=new H,is=new Bt,rs=new H,ns=new H,ls=new H,Lt=new H,Zi=new H,va=new ae,ga=new ae;Ft.castShadow=!1,lt.add(Ft);const Qi=new mo([[0,-.034],[.006,-.032],[.012,-.025],[.015,-.015],[.014,-.004],[.009,.002],[.007,.004],[0,.004]].map(([v,z])=>new Ge(v,z)),12),xa=new $e(.0075,.0085,.016,10);xa.translate(0,.011,0);const wa=new Wt({color:16777215}),Pt=new Mt(Qi,wa,Bo),ba=new ce({color:1582618,roughness:.5,metalness:.1}),ro=new Mt(xa,ba,Bo);Pt.userData.noAO=!0,lt.add(Pt,ro);const $t=new Mt(new Ot(.0075,10,8),new ft({color:10230300,clearcoat:.9,clearcoatRoughness:.2,roughness:.35}),90);$t.castShadow=!0;const _i=(()=>{const v=[];for(let Q=0;Q<=18;Q++){const _=Q/18,Oe=Q%2?.78:1;v.push(new Ge(Math.sin(Math.PI*Math.pow(_,.8))*.026*(1-.35*_)*Oe+.002,_*.085-.0425))}const z=new mo(v,12),$=z.attributes.position;for(let Q=0;Q<$.count;Q++){const _=Math.atan2($.getZ(Q),$.getX(Q)),Oe=$.getY(Q),Se=1+.14*Math.max(0,Math.sin(_*6+Oe*140));$.setX(Q,$.getX(Q)*Se),$.setZ(Q,$.getZ(Q)*Se)}return z.computeVertexNormals(),z})(),qt=new Mt(_i,new ce({color:5913378,roughness:.85}),14);qt.castShadow=!0;const It=new Ls(new Qt,new Rr({map:Ja(),size:.32,sizeAttenuation:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Zt,fog:!1}));It.userData.noAO=!0,It.geometry.setAttribute("position",new it(new Float32Array(Bo*3),3)),It.geometry.setAttribute("color",new it(new Float32Array(Bo*3),3));const Ho=new j(new Qt,ba);function ya(v,z,$,Q){dt=fa($),ga.set(Q);const _=Math.min(ma,Math.max(1,Math.round(pa*v)));let Oe=11;const Se=()=>(Oe=Oe*16807%2147483647)/2147483647;for(let ye=0;ye<_;ye++){const Ne=Math.min(1,(ye+Se())/_);dt.getPointAt(Ne,Lt),dt.getTangentAt(Ne,rs),ls.set(0,1,0),Io.crossVectors(rs,ls).normalize(),ls.crossVectors(Io,rs).normalize();const ht=Math.PI*.5+Se()*Math.PI;ns.copy(ls).multiplyScalar(Math.sin(ht)).addScaledVector(Io,-Math.cos(ht));const wt=Gt.clamp((3.69-Lt.y)/Gt.clamp(.16*$,.06,.3),0,1),pt=(.02+Se()*Se()*.12)*(.45+.55*wt);Lt.addScaledVector(ns,pt),io.copy(ns).multiplyScalar(.75).addScaledVector(rs,(Se()<.5?1:-1)*(.45+Se()*.35)).add(wo.set(Se()-.5,Se()-.5,Se()-.5).multiplyScalar(.35)).normalize(),io.z<0&&(io.z*=-.3,io.normalize()),wo.copy(ns).cross(io).normalize(),wo.lengthSq()<.01&&wo.set(0,0,1),Io.crossVectors(io,wo).normalize();const Dt=(.15+Se()*.15)*(.75+.3*wt);is.makeBasis(Io,io,wo).scale(Zi.set(Dt*.75,Dt,1)).setPosition(Lt),Ft.setMatrixAt(ye,is),va.setRGB(.78+Se()*.3,.85+Se()*.25,.75+Se()*.25).multiply(ga),Ft.setColorAt(ye,va)}Ft.count=_,Ft.instanceMatrix.needsUpdate=!0,Ft.instanceColor.needsUpdate=!0,Ft.computeBoundingSphere();const Qe=Math.min(Bo,Math.round(z)||Ki);for(let ye=0;ye<Qe;ye++){const Ne=(ye+.5)/Qe;K.position.copy(dt.getPointAt(Ne)),K.position.z+=.09,K.position.y-=.045,K.rotation.set(.35+Math.sin(ye*1.7)*.25,0,Math.sin(ye*2.3)*.35),K.scale.setScalar(1),K.updateMatrix(),Pt.setMatrixAt(ye,K.matrix),ro.setMatrixAt(ye,K.matrix)}Pt.count=ro.count=Qe;{const ye=It.geometry.attributes.position;for(let Ne=0;Ne<Qe;Ne++)Pt.getMatrixAt(Ne,is),Lt.set(0,-.018,0).applyMatrix4(is),ye.setXYZ(Ne,Lt.x,Lt.y,Lt.z+.03);ye.needsUpdate=!0,It.geometry.setDrawRange(0,Qe),It.geometry.computeBoundingSphere()}Pt.instanceMatrix.needsUpdate=ro.instanceMatrix.needsUpdate=!0,Pt.computeBoundingSphere(),ro.computeBoundingSphere();let ct=29;const Pe=()=>(ct=ct*16807%2147483647)/2147483647,_e=new H;for(let ye=0;ye<18;ye++){dt.getPointAt(Math.min(1,(ye*.618034+.1)%1*.92+.04+(Pe()-.5)*.02),_e),_e.z+=.1+Pe()*.04,_e.y+=(Pe()-.3)*.06;for(let Ne=0;Ne<5;Ne++){const ht=Ne*1.26+ye,wt=Ne?.013:0;K.position.set(_e.x+wt*Math.cos(ht),_e.y+wt*Math.sin(ht),_e.z+(Ne?0:.004)),K.rotation.set(0,0,0),K.scale.setScalar(.85+Pe()*.3),K.updateMatrix(),$t.setMatrixAt(ye*5+Ne,K.matrix)}}$t.instanceMatrix.needsUpdate=!0,$t.computeBoundingSphere();for(let ye=0;ye<qt.count;ye++)dt.getPointAt(Math.min(1,(ye+.5+(Pe()-.5)*.5)/qt.count),Lt),K.position.set(Lt.x,Lt.y-.03,Lt.z+.1+Pe()*.03),K.rotation.set(Math.PI*(.75+Pe()*.3),Pe()*6.28,(Pe()-.5)*.8),K.scale.setScalar(1.15+Pe()*.45),K.updateMatrix(),qt.setMatrixAt(ye,K.matrix);K.scale.setScalar(1),qt.instanceMatrix.needsUpdate=!0,qt.computeBoundingSphere();const At=[];for(let ye=0;ye<=Qe*2;ye++){const Ne=ye/(Qe*2),ht=dt.getPointAt(Ne);ht.z+=.085,ht.y-=.03+.012*Math.abs(Math.sin(Ne*Qe*Math.PI)),At.push(ht)}Ho.geometry.dispose(),Ho.geometry=new so(new Kt(At),Math.max(160,Qe*6),.0035,5,!1)}ya(1,0,1,"#ffffff");let Ma="1|0|1|#ffffff";Ft.name="garland-sprigs",Pt.name="garland-bulbs",ro.name="garland-sockets",$t.name="garland-berries",Ho.name="garland-wire",qt.name="garland-pinecones",It.name="garland-halos",lt.add($t,Ho,qt,It),h.add(lt);const Sa=It.geometry.attributes.color,Go=wi({textures:e,quality:Or(t,a),height:3.1,bulbs:120,modelName:t.treeModel,palette:t.ornamentPalette,lightColor:t.lightColor});Go.root.position.set(3.6,.02,-2.2),i.add(Go.root);const Wo=Fr(e,[[2.4,-1.4,.55,.42,.55,.3,0],[4.4,-1.1,.42,.32,.42,-.4,2],[3.3,-.9,.32,.24,.32,.8,1]]);Wo.name="gifts",i.add(Wo);const Ji=o?Vl(s,{floor:u,textures:e,quality:a,reflections:c}):null,no=Kl(l,{scale:1.15,shells:{low:3,medium:6,high:9}[a]??9});no.position.set(-.62,.14,-2.02),no.rotation.y=-.25;const bo=Ur(l);bo.position.set(1.62,.14,-1.98),bo.rotation.y=2.4,h.add(no,bo);const $i={dog:vl,rabbit:gl,owl:xl,robin:wl},yo=new Map,Ta=v=>{if(!yo.has(v)){const z=$i[v]();i.add(z.group),yo.set(v,z)}return yo.get(v)},er={dog:[-.95,0,-.95,.5],rabbit:[.35,0,-.7,-.9]},tr=-4.9,or=2.1,Ca=-3.9;vi(s,i,()=>{for(const v of yo.values())v.group.visible&&v.update(l.value)});const Vo=(v,z)=>({...Ir(z),...St(v,z)}),Pa=h.children.filter(v=>v.name==="hearth-facing"),jo=Pa[0].material,Aa=h.children.find(v=>v.isMesh&&v.material!==jo&&v.geometry.type==="CylinderGeometry"&&v.geometry.parameters.radialSegments===4),Rs=Pa.find(v=>Math.abs(v.position.y-3.55)<.001),sr=Rs.position.y,Mo={color:new ae,hood:new ae,roughness:1},Os=new ae,Fs=new ae,ar=C.color.clone(),ir=y.color.clone(),rr=(()=>{const $=new Uint8Array(8192);for(let Oe=0;Oe<32;Oe++)for(let Se=0;Se<64;Se++){const Qe=(Se+.5)/64*2-1,ct=(Oe+.5)/32,Pe=.55+.35*ct,_e=Math.exp(-(Qe*Qe)/(2*Pe*Pe*.35))*Math.pow(1-ct,1.6);$[(Oe*64+Se)*4+3]=Math.round(255*Math.min(1,_e*.85*(.85+.15*Math.sin(Se*1.3+Oe*.7))))}const Q=new Xt($,64,32,Uo);Q.magFilter=Vt,Q.needsUpdate=!0;const _=new j(new vt(2.4,1),new Wt({color:328450,map:Q,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return _.position.set(0,2.38+.5,-2.522),_.userData.noAO=!0,_.name="soot-smudge",h.add(_),_})(),So={factor:1,written:NaN,base:0};Te.onBeforeRender=()=>{W.emissiveIntensity!==So.written&&(So.base=W.emissiveIntensity),So.written=W.emissiveIntensity=So.base*So.factor};const Us=D.clone();pe.traverse(v=>{v.isMesh&&(v.material=Us)});const nr=[[F,F.color.clone()],[Ae,Ae.color.clone()],[Us,Us.color.clone()]];let Ns,Bs,Da;const Xo=new ae,ka=new ae;return{hearth:h,fire:te,fireMaterial:R,fireLight:fe,burningLogs:Ue,emberMaterial:W,moon:n,hemisphere:r,tree:Go,gifts:Wo,cabin:Ji,view:d?.view,reflections:c,cat:no,cocoa:bo,prepareHearth:p.prepare,roomDetails:{planks:u,candles:Xe,candleFlames:q,candleLights:xe,garland:lt,garlandMaterial:wa,garlandBulbs:Pt,setCandleBurn(v){const z=Gt.clamp(v,.25,1);z!==Re&&(Re=z,Ze())}},applyDecor(v){o||rc(N,v),ne&&(ne.visible=v.lamps!==!1);const z=Vo(v,"hearthModel"),$=Vo(v,"candleModel"),Q=Vo(v,"garlandModel"),_=Vo(v,"basketModel"),Oe=Vo(v,"logModel");h.visible=v.hearthModel!=="none",p(v.hearthModel),v.hearthModel!=="none"&&Ns!==v.hearthModel&&(Mo.color.copy(jo.color),Mo.hood.copy(Aa.material.color),Mo.roughness=jo.roughness,Ns=v.hearthModel,Bs=null);const Se=[Ns,z.width,z.height,z.depth,z.stoneTint,z.roughness,z.mantelThickness,z.soot].join("|");if(Se!==Bs){h.scale.set(z.width,z.height,z.depth),h.position.z=-3.675*(1-z.depth),Os.set(z.stoneTint),jo.color.copy(Mo.color).multiply(Os),Aa.material.color.copy(Mo.hood).multiply(Os),jo.roughness=Math.min(1,Mo.roughness*z.roughness),Rs.scale.y=z.mantelThickness,Rs.position.y=sr+.15*(z.mantelThickness-1);const ut=.3*(z.mantelThickness-1);Xe.position.y=lt.position.y=ut,C.color.copy(ar).multiplyScalar(z.soot?.45:1),y.color.copy(ir).multiplyScalar(z.soot?.7:1),rr.material.opacity=z.soot?1:.8,Bs=Se}Ue.setModel(v.logModel,Oe),So.factor=Oe.embers;const Qe=[v.basketModel,_.scale,_.fill,_.tint,_.side,z.width].join("|");if(Qe!==Da){ea(se,v.basketModel),je.root.visible=v.basketModel!=="none";const ut=_.side==="right"?-1:1,xt=-(2.6+1.98*(z.width-1))*ut;se.position.x=xt,se.scale.setScalar(_.scale);const To=_.side==="right"&&v.basketModel!=="none"?Math.max(0,xt+.61*_.scale+.05-2.04):0;Go.root.position.x=3.6+To,Wo.position.x=To,je.root.position.set(xt,.3*_.scale,-2.2),je.root.scale.setScalar(.34*_.scale);const Yo=Math.min(je.root.children.length,Math.round(3*_.fill));je.root.children.forEach((lo,co)=>{lo.visible=co<Yo}),Fs.set(_.tint);for(const[lo,co]of nr)lo.color.copy(co).multiply(Fs);Da=Qe}Wo.setModel(v.giftModel,St(v,"giftModel")),d?.setSurfaces({floor:ko("floorModel",v.floorModel),wall:ko("wallModel",v.wallModel),floorParams:St(v,"floorModel"),wallParams:St(v,"wallModel")}),d?.setBaseboard(ko("baseboardModel",v.baseboardModel),St(v,"baseboardModel"));const ct=(v.baseboardModel??"simple")==="simple";i.traverse(ut=>{ut.name?.startsWith("skirting-")&&(ut.visible=ct)}),Xe.visible=v.candles,V=v.candleModel==="threearm",le=v.candleModel==="warmers"?Math.min(5,Math.max(3,Math.round($.count)||3)):0;const Pe=[$.count,$.heightMin,$.heightMax,$.drips,V,le].join("|");Pe!==nt&&(we(V?3:$.count,$.heightMin,$.heightMax,$.drips),nt=Pe),st.color.copy(Jt).multiply(Fs.set($.waxColor)),T=$.flameIntensity;const _e=[1/z.width,1/z.height,1/z.depth];no.scale.set(1.15/z.width,1.15/z.height,1.15/z.depth),bo.scale.set(..._e),no.position.y=bo.position.y=.14;const At=v.pet??"cat";no.visible=At==="cat";for(const ut of["dog","rabbit"]){if(At!==ut&&!yo.has(ut))continue;const xt=Ta(ut),[To,Yo,lo,co]=er[ut];xt.group.visible=At===ut,xt.group.position.set(To,Yo,lo),xt.group.rotation.y=co}const ye=d?v.windowBird??"none":"none";for(const ut of["owl","robin"]){if(ye!==ut&&!yo.has(ut))continue;const xt=Ta(ut);xt.group.visible=ye===ut,xt.group.position.set(tr,or,ut==="robin"?Ca+.12:Ca),xt.group.rotation.y=.3}const Ne=v.candleModel==="tapers",ht=v.candleModel==="votives",wt=v.candleModel==="candlesticks",pt=v.candleModel==="cierges",Dt=v.candleModel==="warmers",eo=v.candleModel==="lantern",to=v.candleModel==="threearm";He={sy:Ne?1.45:ht?.32:wt?1.1:pt?2.6:Dt?.8:eo?.9:1,radius:Ne||wt||to?.5:pt?1.6:Dt?.95:eo?.8:1,lift:Ne?.06:wt||to?.215:Dt?.02:0,hpHeight:z.height},rt.visible=Dt,Ke.visible=to;for(const[ut,{candle:xt,foot:To,cup:Yo,stick:lo,flame:co,glass:lr,cage:cr}]of qe.entries())xt.scale.set(..._e),To.visible=Ne,Yo.visible=ht,lo.visible=wt||to&&ut===1,lr.visible=cr.visible=eo,co.scale.setScalar(Math.sqrt(Math.max(0,$.flameIntensity)));Ze();const Yt=[Q.density,Q.bulbCount,Q.sag,Q.foliageTint].join("|");Yt!==Ma&&(ya(Q.density,Q.bulbCount,Q.sag,Q.foliageTint),Ma=Yt),ka.set(Q.bulbColor),lt.visible=v.garlandModel!=="none",Pt.visible=v.lights,Ft.visible=v.garlandModel!=="wire",$t.visible=Ft.visible,$t.count=v.garlandModel==="berries"?90:40,qt.visible=v.garlandModel==="fir",It.visible=v.lights&&v.garlandModel!=="none",Ho.visible=ro.visible=v.garlandModel!=="none"},animateDecorations(v,z,$){if(Go.animate(v,z,$),!h.visible||!lt.visible||!Pt.visible)return;const Q=bi(t.lightColor,t.lightCustomColors);for(let _=0;_<Pt.count;_++){const Oe=Mi(v,z,_);Xo.setHex(Q[_%Q.length]).multiply(ka).multiplyScalar(2.5*Oe*$),Pt.setColorAt(_,Xo),Sa.setXYZ(_,Xo.r,Xo.g,Xo.b)}Pt.instanceColor.needsUpdate=!0,Sa.needsUpdate=!0},set settings(v){t=v},dispose(){d?.view?.dispose(),c.dispose()}}}const vo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class _t{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const uc=new Si(-1,1,1,-1,0,1);class hc extends Qt{constructor(){super(),this.setAttribute("position",new Po([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Po([0,2,0,0,2,0],2))}}const dc=new hc;class No{constructor(e){this._mesh=new j(dc,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uc)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Hi extends _t{constructor(e,o="tDiffuse"){super(),this.textureID=o,this.uniforms=null,this.material=null,e instanceof et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bt.clone(e.uniforms),this.material=new et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new No(this.material)}render(e,o,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ti extends _t{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,t){const a=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),i.buffers.stencil.setClear(n),i.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(a.EQUAL,1,4294967295),i.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.buffers.stencil.setLocked(!0)}}class fc extends _t{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class pc{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){const t=e.getSize(new Ge);this._width=t.width,this._height=t.height,o=new Et(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rt}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hi(vo),this.copyPass.material.blending=Ut,this.clock=new Hr}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const o=this.renderer.getRenderTarget();let t=!1;for(let a=0,i=this.passes.length;a<i;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),r.needsSwap){if(t){const n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}ti!==void 0&&(r instanceof ti?t=!0:r instanceof fc&&(t=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){const o=this.renderer.getSize(new Ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;const t=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(t,a),this.renderTarget2.setSize(t,a);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(t,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class mc extends _t{constructor(e,o,t=null,a=null,i=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=t,this.clearColor=a,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ae}render(e,o,t){const a=e.autoClear;e.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}}const vc={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ae(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fo extends _t{constructor(e,o=1,t,a){super(),this.strength=o,this.radius=t,this.threshold=a,this.resolution=e!==void 0?new Ge(e.x,e.y):new Ge(256,256),this.clearColor=new ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Et(i,r,{type:Rt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Et(i,r,{type:Rt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Et(i,r,{type:Rt});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),i=Math.round(i/2),r=Math.round(r/2)}const n=vc;this.highPassUniforms=bt.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new et({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ge(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bt.clone(vo.uniforms),this.blendMaterial=new et({uniforms:this.copyUniforms,vertexShader:vo.vertexShader,fragmentShader:vo.fragmentShader,blending:Zt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ae,this._oldClearAlpha=1,this._basic=new Wt,this._fsQuad=new No(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,o){let t=Math.round(e/2),a=Math.round(o/2);this.renderTargetBright.setSize(t,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(t,a),this.renderTargetsVertical[i].setSize(t,a),this.separableBlurMaterials[i].uniforms.invSize.value=new Ge(1/t,1/a),t=Math.round(t/2),a=Math.round(a/2)}render(e,o,t,a,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=t.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=t.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=Fo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Fo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const o=[];for(let t=0;t<e;t++)o.push(.39894*Math.exp(-.5*t*t/(e*e))/e);return new et({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ge(.5,.5)},direction:{value:new Ge(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Fo.BlurDirectionX=new Ge(1,0);Fo.BlurDirectionY=new Ge(0,1);const ps={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ge},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Bt},cameraProjectionMatrixInverse:{value:new Bt},cameraWorldMatrix:{value:new Bt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new H(-1,-1,-1)},sceneBoxMax:{value:new H(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ms={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ys={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function gc(s=5){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),o=xc(e),t=o.length,a=new Uint8Array(t*4);for(let r=0;r<t;++r){const n=o[r],l=2*Math.PI*n/t,c=new H(Math.cos(l),Math.sin(l),0).normalize();a[r*4]=(c.x*.5+.5)*255,a[r*4+1]=(c.y*.5+.5)*255,a[r*4+2]=127,a[r*4+3]=255}const i=new Xt(a,e,e);return i.wrapS=Eo,i.wrapT=Eo,i.needsUpdate=!0,i}function xc(s){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),o=e*e,t=Array(o).fill(0);let a=Math.floor(e/2),i=e-1;for(let r=1;r<=o;){if(a===-1&&i===e?(i=e-2,a=0):(i===e&&(i=0),a<0&&(a=e-1)),t[a*e+i]!==0){i-=2,a++;continue}else t[a*e+i]=r++;i++,a--}return t}const vs={defines:{SAMPLES:16,SAMPLE_VECTORS:Gi(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ge},cameraProjectionMatrixInverse:{value:new Bt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Gi(s,e,o){const t=wc(s,e,o);let a="vec3[SAMPLES](";for(let i=0;i<s;i++){const r=t[i];a+=`vec3(${r.x}, ${r.y}, ${r.z})${i<s-1?",":")"}`}return a}function wc(s,e,o){const t=[];for(let a=0;a<s;a++){const i=2*Math.PI*e*a/s,r=Math.pow(a/(s-1),o);t.push(new H(Math.cos(i),Math.sin(i),r))}return t}class bc{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let o=0;o<256;o++)this.p[o]=Math.floor(e.random()*256);this.perm=[];for(let o=0;o<512;o++)this.perm[o]=this.p[o&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,o){let t,a,i;const r=.5*(Math.sqrt(3)-1),n=(e+o)*r,l=Math.floor(e+n),c=Math.floor(o+n),u=(3-Math.sqrt(3))/6,d=(l+c)*u,f=l-d,h=c-d,p=e-f,g=o-h;let m,C;p>g?(m=1,C=0):(m=0,C=1);const b=p-m+u,M=g-C+u,y=p-1+2*u,A=g-1+2*u,D=l&255,O=c&255,U=this.perm[D+this.perm[O]]%12,X=this.perm[D+m+this.perm[O+C]]%12,W=this.perm[D+1+this.perm[O+1]]%12;let ee=.5-p*p-g*g;ee<0?t=0:(ee*=ee,t=ee*ee*this._dot(this.grad3[U],p,g));let Y=.5-b*b-M*M;Y<0?a=0:(Y*=Y,a=Y*Y*this._dot(this.grad3[X],b,M));let re=.5-y*y-A*A;return re<0?i=0:(re*=re,i=re*re*this._dot(this.grad3[W],y,A)),70*(t+a+i)}noise3d(e,o,t){let a,i,r,n;const c=(e+o+t)*.3333333333333333,u=Math.floor(e+c),d=Math.floor(o+c),f=Math.floor(t+c),h=1/6,p=(u+d+f)*h,g=u-p,m=d-p,C=f-p,b=e-g,M=o-m,y=t-C;let A,D,O,U,X,W;b>=M?M>=y?(A=1,D=0,O=0,U=1,X=1,W=0):b>=y?(A=1,D=0,O=0,U=1,X=0,W=1):(A=0,D=0,O=1,U=1,X=0,W=1):M<y?(A=0,D=0,O=1,U=0,X=1,W=1):b<y?(A=0,D=1,O=0,U=0,X=1,W=1):(A=0,D=1,O=0,U=1,X=1,W=0);const ee=b-A+h,Y=M-D+h,re=y-O+h,Te=b-U+2*h,K=M-X+2*h,ie=y-W+2*h,We=b-1+3*h,ke=M-1+3*h,ze=y-1+3*h,Ve=u&255,Le=d&255,Ue=f&255,R=this.perm[Ve+this.perm[Le+this.perm[Ue]]]%12,te=this.perm[Ve+A+this.perm[Le+D+this.perm[Ue+O]]]%12,fe=this.perm[Ve+U+this.perm[Le+X+this.perm[Ue+W]]]%12,Me=this.perm[Ve+1+this.perm[Le+1+this.perm[Ue+1]]]%12;let he=.6-b*b-M*M-y*y;he<0?a=0:(he*=he,a=he*he*this._dot3(this.grad3[R],b,M,y));let ge=.6-ee*ee-Y*Y-re*re;ge<0?i=0:(ge*=ge,i=ge*ge*this._dot3(this.grad3[te],ee,Y,re));let ne=.6-Te*Te-K*K-ie*ie;ne<0?r=0:(ne*=ne,r=ne*ne*this._dot3(this.grad3[fe],Te,K,ie));let N=.6-We*We-ke*ke-ze*ze;return N<0?n=0:(N*=N,n=N*N*this._dot3(this.grad3[Me],We,ke,ze)),32*(a+i+r+n)}noise4d(e,o,t,a){const i=this.grad4,r=this.simplex,n=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let u,d,f,h,p;const g=(e+o+t+a)*l,m=Math.floor(e+g),C=Math.floor(o+g),b=Math.floor(t+g),M=Math.floor(a+g),y=(m+C+b+M)*c,A=m-y,D=C-y,O=b-y,U=M-y,X=e-A,W=o-D,ee=t-O,Y=a-U,re=X>W?32:0,Te=X>ee?16:0,K=W>ee?8:0,ie=X>Y?4:0,We=W>Y?2:0,ke=ee>Y?1:0,ze=re+Te+K+ie+We+ke,Ve=r[ze][0]>=3?1:0,Le=r[ze][1]>=3?1:0,Ue=r[ze][2]>=3?1:0,R=r[ze][3]>=3?1:0,te=r[ze][0]>=2?1:0,fe=r[ze][1]>=2?1:0,Me=r[ze][2]>=2?1:0,he=r[ze][3]>=2?1:0,ge=r[ze][0]>=1?1:0,ne=r[ze][1]>=1?1:0,N=r[ze][2]>=1?1:0,F=r[ze][3]>=1?1:0,Ae=X-Ve+c,se=W-Le+c,oe=ee-Ue+c,pe=Y-R+c,Ee=X-te+2*c,Ie=W-fe+2*c,tt=ee-Me+2*c,je=Y-he+2*c,Xe=X-ge+3*c,rt=W-ne+3*c,st=ee-N+3*c,me=Y-F+3*c,at=X-1+4*c,E=W-1+4*c,S=ee-1+4*c,P=Y-1+4*c,x=m&255,L=C&255,B=b&255,q=M&255,xe=n[x+n[L+n[B+n[q]]]]%32,qe=n[x+Ve+n[L+Le+n[B+Ue+n[q+R]]]]%32,w=n[x+te+n[L+fe+n[B+Me+n[q+he]]]]%32,k=n[x+ge+n[L+ne+n[B+N+n[q+F]]]]%32,G=n[x+1+n[L+1+n[B+1+n[q+1]]]]%32;let Z=.6-X*X-W*W-ee*ee-Y*Y;Z<0?u=0:(Z*=Z,u=Z*Z*this._dot4(i[xe],X,W,ee,Y));let de=.6-Ae*Ae-se*se-oe*oe-pe*pe;de<0?d=0:(de*=de,d=de*de*this._dot4(i[qe],Ae,se,oe,pe));let J=.6-Ee*Ee-Ie*Ie-tt*tt-je*je;J<0?f=0:(J*=J,f=J*J*this._dot4(i[w],Ee,Ie,tt,je));let ue=.6-Xe*Xe-rt*rt-st*st-me*me;ue<0?h=0:(ue*=ue,h=ue*ue*this._dot4(i[k],Xe,rt,st,me));let De=.6-at*at-E*E-S*S-P*P;return De<0?p=0:(De*=De,p=De*De*this._dot4(i[G],at,E,S,P)),27*(u+d+f+h+p)}_dot(e,o,t){return e[0]*o+e[1]*t}_dot3(e,o,t,a){return e[0]*o+e[1]*t+e[2]*a}_dot4(e,o,t,a,i){return e[0]*o+e[1]*t+e[2]*a+e[3]*i}}class Nt extends _t{constructor(e,o,t=512,a=512,i,r,n){super(),this.width=t,this.height=a,this.clear=!0,this.camera=o,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=gc(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Et(this.width,this.height,{type:Rt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new et({defines:Object.assign({},ps.defines),uniforms:bt.clone(ps.uniforms),vertexShader:ps.vertexShader,fragmentShader:ps.fragmentShader,blending:Ut,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Gr,this.normalMaterial.blending=Ut,this.pdMaterial=new et({defines:Object.assign({},vs.defines),uniforms:bt.clone(vs.uniforms),vertexShader:vs.vertexShader,fragmentShader:vs.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new et({defines:Object.assign({},ms.defines),uniforms:bt.clone(ms.uniforms),vertexShader:ms.vertexShader,fragmentShader:ms.fragmentShader,blending:Ut}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new et({uniforms:bt.clone(vo.uniforms),vertexShader:vo.vertexShader,fragmentShader:vo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ua,blendDst:ds,blendEquation:hs,blendSrcAlpha:Fa,blendDstAlpha:ds,blendEquationAlpha:hs}),this.blendMaterial=new et({uniforms:bt.clone(Ys.uniforms),vertexShader:Ys.vertexShader,fragmentShader:Ys.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:gi,blendSrc:Ua,blendDst:ds,blendEquation:hs,blendSrcAlpha:Fa,blendDstAlpha:ds,blendEquationAlpha:hs}),this._fsQuad=new No(null),this._originalClearColor=new ae,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),n!==void 0&&this.updatePdMaterial(n)}setSize(e,o){this.width=e,this.height=o,this.gtaoRenderTarget.setSize(e,o),this.normalRenderTarget.setSize(e,o),this.pdRenderTarget.setSize(e,o),this.gtaoMaterial.uniforms.resolution.value.set(e,o),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,o),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,o){e!==void 0?(this.depthTexture=e,this.normalTexture=o,this._renderGBuffer=!1):(this.depthTexture=new Wr,this.depthTexture.format=Vr,this.depthTexture.type=jr,this.normalRenderTarget=new Et(this.width,this.height,{minFilter:go,magFilter:go,type:Rt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const t=this.normalTexture?1:0,a=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=t,this.gtaoMaterial.defines.DEPTH_SWIZZLING=a,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=t,this.pdMaterial.defines.DEPTH_SWIZZLING=a,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let o=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,o=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,o=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,o=!0),o&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Gi(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,o,t){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Nt.OUTPUT.Off:break;case Nt.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=Ut,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case Nt.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ut,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case Nt.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ut,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case Nt.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:o);break;case Nt.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ut,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case Nt.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=Ut,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:o),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:o);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,o,t,a,i){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,a!=null&&(e.setClearColor(a),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=o,this._fsQuad.render(e),e.autoClear=n,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,o,t,a,i){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,a=o.clearColor||a,i=o.clearAlpha||i,a!=null&&(e.setClearColor(a),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=o,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=n,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){const e=this.scene,o=this._visibilityCache;e.traverse(function(t){(t.isPoints||t.isLine||t.isLine2)&&t.visible&&(t.visible=!1,o.push(t))})}_restoreVisibility(){const e=this._visibilityCache;for(let o=0;o<e.length;o++)e[o].visible=!0;e.length=0}_generateNoise(e=64){const o=new bc,t=e*e*4,a=new Uint8Array(t);for(let r=0;r<e;r++)for(let n=0;n<e;n++){const l=r,c=n;a[(r*e+n)*4]=(o.noise(l,c)*.5+.5)*255,a[(r*e+n)*4+1]=(o.noise(l+e,c)*.5+.5)*255,a[(r*e+n)*4+2]=(o.noise(l,c+e)*.5+.5)*255,a[(r*e+n)*4+3]=(o.noise(l+e,c+e)*.5+.5)*255}const i=new Xt(a,e,e,Uo,ci);return i.wrapS=Eo,i.wrapT=Eo,i.needsUpdate=!0,i}}Nt.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const gs={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class yc extends _t{constructor(e,o,t){super(),this.scene=e,this.camera=o;const a=t.focus!==void 0?t.focus:1,i=t.aperture!==void 0?t.aperture:.025,r=t.maxblur!==void 0?t.maxblur:1;this._renderTargetDepth=new Et(1,1,{minFilter:go,magFilter:go,type:Rt}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Ti,this._materialDepth.depthPacking=Ci,this._materialDepth.blending=Ut;const n=bt.clone(gs.uniforms);n.tDepth.value=this._renderTargetDepth.texture,n.focus.value=a,n.aspect.value=o.aspect,n.aperture.value=i,n.maxblur.value=r,n.nearClip.value=o.near,n.farClip.value=o.far,this.materialBokeh=new et({defines:Object.assign({},gs.defines),uniforms:n,vertexShader:gs.vertexShader,fragmentShader:gs.fragmentShader}),this.uniforms=n,this._fsQuad=new No(this.materialBokeh),this._oldClearColor=new ae}render(e,o,t){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);const a=e.getClearAlpha(),i=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=t.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(a),e.autoClear=i}setSize(e,o){this.materialBokeh.uniforms.aspect.value=e/o,this._renderTargetDepth.setSize(e,o)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}}const xs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Mc extends _t{constructor(){super(),this.uniforms=bt.clone(xs.uniforms),this.material=new Xr({name:xs.name,uniforms:this.uniforms,vertexShader:xs.vertexShader,fragmentShader:xs.fragmentShader}),this._fsQuad=new No(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qr.getTransfer(this._outputColorSpace)===Yr&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Kr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ai?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Di?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ki?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Sc={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ge(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};class Tc extends Hi{constructor(){super(Sc)}setSize(e,o){this.material.uniforms.resolution.value.set(1/e,1/o)}}const ws={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Ge(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},bs={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Ge(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Ks={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Ge(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};class Cc extends _t{constructor(){super(),this._edgesRT=new Et(1,1,{depthBuffer:!1,type:Rt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Et(1,1,{depthBuffer:!1,type:Rt}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,o=new Image;o.src=this._getAreaTexture(),o.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Na,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=o,this._areaTexture.minFilter=Vt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const t=new Image;t.src=this._getSearchTexture(),t.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Na,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=t,this._searchTexture.magFilter=go,this._searchTexture.minFilter=go,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=bt.clone(ws.uniforms),this._materialEdges=new et({defines:Object.assign({},ws.defines),uniforms:this._uniformsEdges,vertexShader:ws.vertexShader,fragmentShader:ws.fragmentShader}),this._uniformsWeights=bt.clone(bs.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new et({defines:Object.assign({},bs.defines),uniforms:this._uniformsWeights,vertexShader:bs.vertexShader,fragmentShader:bs.fragmentShader}),this._uniformsBlend=bt.clone(Ks.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new et({uniforms:this._uniformsBlend,vertexShader:Ks.vertexShader,fragmentShader:Ks.fragmentShader}),this._fsQuad=new No(null)}render(e,o,t){this._uniformsEdges.tDiffuse.value=t.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=t.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,o){this._edgesRT.setSize(e,o),this._weightsRT.setSize(e,o),this._materialEdges.uniforms.resolution.value.set(1/e,1/o),this._materialWeights.uniforms.resolution.value.set(1/e,1/o),this._materialBlend.uniforms.resolution.value.set(1/e,1/o)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const Pc={agx:Di,aces:Ai,neutral:ki,filmic:Pi},oi={uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1},time:{value:0},resolution:{value:new Ge(1,1)},saturation:{value:1},contrast:{value:1},temperature:{value:0},vignette:{value:.25},grain:{value:.08},aberration:{value:0}},fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float time, saturation, contrast, temperature, vignette, grain, aberration;
    uniform vec2 resolution;
    #include <tonemapping_pars_fragment>
    #include <colorspace_pars_fragment>
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    // Couleur affichable d'un texel HDR : mêmes définitions que l'OutputShader de three.
    vec3 display(vec2 uv) {
      vec4 color = texture2D(tDiffuse, uv);
      #if defined( LINEAR_TONE_MAPPING )
        color.rgb = LinearToneMapping(color.rgb);
      #elif defined( REINHARD_TONE_MAPPING )
        color.rgb = ReinhardToneMapping(color.rgb);
      #elif defined( CINEON_TONE_MAPPING )
        color.rgb = CineonToneMapping(color.rgb);
      #elif defined( ACES_FILMIC_TONE_MAPPING )
        color.rgb = ACESFilmicToneMapping(color.rgb);
      #elif defined( AGX_TONE_MAPPING )
        color.rgb = AgXToneMapping(color.rgb);
      #elif defined( NEUTRAL_TONE_MAPPING )
        color.rgb = NeutralToneMapping(color.rgb);
      #elif defined( CUSTOM_TONE_MAPPING )
        color.rgb = CustomToneMapping(color.rgb);
      #endif
      #ifdef SRGB_TRANSFER
        color = sRGBTransferOETF(color);
      #endif
      return color.rgb;
    }
    void main() {
      vec2 centered = vUv - .5;
      float radius = dot(centered, centered);
      vec3 color = display(vUv);
      // Aberration : chaque canal est lu, mappé et encodé à sa propre position, comme avant la fusion.
      if (aberration > 0.0) {
        vec2 shift = centered * radius * aberration * .035;
        color.r = display(vUv - shift).r;
        color.b = display(vUv + shift).b;
      }
      color *= vec3(1.0 + temperature * .12, 1.0 + temperature * .015, 1.0 - temperature * .14);
      float luma = dot(color, vec3(.2126, .7152, .0722));
      color = mix(vec3(luma), color, saturation);
      color = (color - .5) * contrast + .5;
      float aspect = resolution.x / max(resolution.y, 1.0);
      float v = 1.0 - smoothstep(.2, .95, length(centered * vec2(aspect, 1.0) * .82));
      color *= mix(1.0, v, vignette);
      float n = hash(vUv * resolution + fract(time * 23.7) * 91.0) - .5;
      color += n * grain * .09 * (1.0 - luma * .6);
      // Tramage triangulaire de ±1 niveau sur 8 bits : supprime les bandes des dégradés
      // (ciel, halo du feu, vignettage) même sans grain.
      vec2 pixel = gl_FragCoord.xy + fract(time * 7.13) * 57.0;
      color += (hash(pixel) + hash(pixel + 17.31) - 1.0) / 255.0;
      gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
    }`};class Ac extends Mc{constructor(){super(),Object.assign(this.uniforms,bt.clone(oi.uniforms)),this.material.fragmentShader=oi.fragmentShader,this.material.name="GradedOutputShader"}}const Dc=()=>{},Wi=new ae;function Vi(s,e){s.traverseVisible(o=>{o.isReflector&&(e.push([o,o.onBeforeRender]),o.onBeforeRender=Dc)})}function ji(s){for(const[e,o]of s)e.onBeforeRender=o}function kc(s,e){return e||s.isPoints||s.isLine||s.isLine2||s.isSprite||!!s.userData.noAO}function zc(s,e){const o=new Set,t=new Set,a=new Set,i=[],r=[],n=(d,f)=>{for(const h of d)h.visible&&(f&&a.has(h)?(r.push([h,h.colorWrite,h.depthWrite]),h.colorWrite=!1,h.depthWrite=!1):(h.visible=!1,i.push(h)))},l=()=>{for(const d of i)d.visible=!0;for(const[d,f,h]of r)d.colorWrite=f,d.depthWrite=h;i.length=0,r.length=0},c=d=>{o.clear(),t.clear(),a.clear();const f=(h,p)=>{if(!h.visible)return;const g=kc(h,p),m=h.material;if(m)for(const C of Array.isArray(m)?m:[m])C&&(g||C.transparent?(o.add(C),h.castShadow&&a.add(C)):t.add(C));for(const C of h.children)f(C,g)};f(d,!1);for(const h of o)t.delete(h)},u=s.render;s.render=function(d,...f){c(this.scene);const h=d.shadowMap;try{n(o,h.enabled&&(h.autoUpdate||h.needsUpdate)),u.call(this,d,...f)}finally{l()}},e.renderDeferred=function(d,f){if(!o.size)return;const h=d.shadowMap,p=h.autoUpdate,g=h.needsUpdate,m=this.scene.background;try{n(t,!1),h.autoUpdate=!1,h.needsUpdate=!1,this.scene.background=null,this.scene.overrideMaterial=null,d.autoClear=!1,d.setRenderTarget(f),d.render(this.scene,this.camera)}finally{l(),this.scene.background=m,h.autoUpdate=p,h.needsUpdate=g}}}function Lc(s){s._overrideVisibility=function(){const a=this._visibilityCache;this.scene.traverse(i=>{if(!i.visible)return;const r=i.material,n=Array.isArray(r)?r:r?[r]:[];(i.isPoints||i.isLine||i.isLine2||i.isSprite||i.userData.noAO||n.some(l=>l.transparent||l.alphaTest>0))&&(i.visible=!1,a.push(i))})};const e=s.setSize;s.setSize=function(a,i){e.call(this,Math.max(1,Math.round(a/2)),Math.max(1,Math.round(i/2)))},s.output=Nt.OUTPUT.Off,s.needsSwap=!1;const o=s.render;s.render=function(a,i,r,...n){const l=this.scene.overrideMaterial,c=a.getClearColor(Wi),u=a.getClearAlpha(),d=a.autoClear,f=a.getRenderTarget(),h=[];try{Vi(this.scene,h),o.call(this,a,i,r,...n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(a,this.blendMaterial,this.renderToScreen?null:r),this.renderDeferred?.(a,this.renderToScreen?null:r)}finally{ji(h),this._restoreVisibility(),this.scene.overrideMaterial=l,a.setClearColor(c,u),a.autoClear=d,a.setRenderTarget(f)}};const t=s.dispose;s.dispose=function(){t.call(this),this.gtaoMaterial.dispose(),this.blendMaterial.dispose()}}class Ec extends yc{constructor(e,o,t){super(e,o,t),this.depthMaterials=new Map}clearDepthMaterials(){for(const e of this.depthMaterials.values())e.dispose();this.depthMaterials.clear()}depthMaterial(e,o){let t=this.depthMaterials.get(e);t||(t=new Ti({depthPacking:Ci,blending:Ut}),this.depthMaterials.set(e,t)),o.add(e);let a=!1;for(const r of["map","alphaMap","side","alphaHash","displacementMap","displacementScale","displacementBias","clippingPlanes","clipIntersection","clipShadows","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","depthTest"])t[r]!==e[r]&&(a=!0),t[r]=e[r];const i=e.alphaTest/Math.max(e.opacity,Number.EPSILON);return t.alphaTest!==i&&(a=!0),t.alphaTest=i,t.visible=e.visible&&e.opacity>0&&e.depthWrite&&(!e.transparent||e.alphaTest>0)&&!(e.transmission>0),a&&(t.needsUpdate=!0),t}render(e,o,t){const a=this.scene,i=a.overrideMaterial,r=a.background,n=e.getClearColor(Wi),l=e.getClearAlpha(),c=e.autoClear,u=e.getRenderTarget(),d=[],f=[],h=new Set;try{Vi(a,f),a.overrideMaterial=null,a.background=null,a.traverseVisible(p=>{if(!(!p.material&&!p.userData.noAO)){if(d.push([p,p.material,p.visible]),!p.isMesh||p.userData.noAO){p.visible=!1;return}p.material=Array.isArray(p.material)?p.material.map(g=>this.depthMaterial(g,h)):this.depthMaterial(p.material,h)}}),e.autoClear=!1,e.setClearColor(16777215,1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(a,this.camera)}finally{ji(f);for(const[p,g,m]of d)g!==void 0&&(p.material=g),p.visible=m;a.overrideMaterial=i,a.background=r,e.setClearColor(n,l),e.autoClear=c,e.setRenderTarget(u);for(const[p,g]of this.depthMaterials)h.has(p)||(g.dispose(),this.depthMaterials.delete(p))}this.uniforms.tColor.value=t.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far;try{e.autoClear=!1,e.setRenderTarget(this.renderToScreen?null:o),this.renderToScreen||e.clear(),this._fsQuad.render(e)}finally{e.setClearColor(n,l),e.autoClear=c,e.setRenderTarget(u)}}dispose(){this.clearDepthMaterials(),super.dispose()}}class Rc{constructor(e){this.renderer=e,this.structure="",this.width=1,this.height=1,this.pixelRatio=1,this.focus=10}structureKey(e){return[e.bloom,e.ao,e.dof,e.antialias].join("|")}build(e,o,t){this.disposePasses();const a=t.antialias==="msaa"&&this.renderer.capabilities.isWebGL2?4:0,i=new Et(Math.max(1,Math.floor(this.width*this.pixelRatio)),Math.max(1,Math.floor(this.height*this.pixelRatio)),{type:Rt,samples:a});this.composer=new pc(this.renderer,i),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height),this.renderPass=new mc(e,o),this.composer.addPass(this.renderPass),t.ao&&(this.ao=new Nt(e,o,this.width,this.height),Lc(this.ao),zc(this.renderPass,this.ao),this.ao.updateGtaoMaterial({radius:.45,distanceExponent:1.5,thickness:1.2,scale:1,samples:12}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:12}),this.composer.addPass(this.ao)),t.dof&&(this.bokeh=new Ec(e,o,{focus:this.focus,aperture:.002,maxblur:.008}),this.composer.addPass(this.bokeh)),t.bloom&&(this.bloom=new Fo(new Ge(this.width,this.height),t.bloomStrength,.35,.95),this.composer.addPass(this.bloom)),this.grading=new Ac,this.composer.addPass(this.grading),t.antialias==="fxaa"?this.composer.addPass(new Tc):t.antialias==="smaa"&&this.composer.addPass(new Cc),this.setSize(this.width,this.height,this.pixelRatio),this.structure=this.structureKey(t),this.scene=e}apply(e,o,t){!this.composer||this.structure!==this.structureKey(t)?this.build(e,o,t):this.scene!==e&&this.setScene(e,o),this.renderer.toneMapping=Pc[t.toneMapping],this.renderer.toneMappingExposure=t.exposure,this.bloom&&(this.bloom.strength=t.bloomStrength),this.bokeh&&(this.bokeh.uniforms.aperture.value=4e-4+t.dofAperture*.004);const a=this.grading.uniforms;a.saturation.value=t.saturation,a.contrast.value=t.contrast,a.temperature.value=t.colorTemperature,a.vignette.value=t.vignette,a.grain.value=t.grain,a.aberration.value=t.chromaticAberration}setScene(e,o){this.scene=e,this.renderPass.scene=e,this.renderPass.camera=o,this.ao&&(this.ao.scene=e,this.ao.camera=o),this.bokeh&&(this.bokeh.clearDepthMaterials(),this.bokeh.scene=e,this.bokeh.camera=o)}setFocus(e){this.focus=e,this.bokeh&&(this.bokeh.uniforms.focus.value=e)}setSize(e,o,t){if(this.width=e,this.height=o,this.pixelRatio=t,!this.composer)return;const a=Math.max(1,Math.floor(e*t)),i=Math.max(1,Math.floor(o*t));this.composer.setPixelRatio(1),this.composer.setSize(a,i),this.grading.uniforms.resolution.value.set(a,i)}render(e){this.grading.uniforms.time.value=e,this.composer.render()}get passCount(){return this.composer?this.composer.passes.length:0}disposePasses(){this.composer&&(this.composer.passes.forEach(e=>e.dispose?.()),this.composer.dispose(),this.composer=null,this.ao=null,this.bloom=null,this.bokeh=null,this.grading=null,this.renderPass=null)}dispose(){this.disposePasses()}}class Es extends j{constructor(e,o={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new zi;const t=this,a=o.color!==void 0?new ae(o.color):new ae(8355711),i=o.textureWidth||512,r=o.textureHeight||512,n=o.clipBias||0,l=o.shader||Es.ReflectorShader,c=o.multisample!==void 0?o.multisample:4,u=new _r,d=new H,f=new H,h=new H,p=new Bt,g=new H(0,0,-1),m=new Lo,C=new H,b=new H,M=new Lo,y=new Bt,A=this.camera,D=new Et(i,r,{samples:c,type:Rt}),O=new et({name:l.name!==void 0?l.name:"unspecified",uniforms:bt.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});O.uniforms.tDiffuse.value=D.texture,O.uniforms.color.value=a,O.uniforms.textureMatrix.value=y,this.material=O,this.onBeforeRender=function(U,X,W){if(f.setFromMatrixPosition(t.matrixWorld),h.setFromMatrixPosition(W.matrixWorld),p.extractRotation(t.matrixWorld),d.set(0,0,1),d.applyMatrix4(p),C.subVectors(f,h),C.dot(d)>0===!0&&this.forceUpdate===!1)return;C.reflect(d).negate(),C.add(f),p.extractRotation(W.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(h),b.subVectors(f,g),b.reflect(d).negate(),b.add(f),A.position.copy(C),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(d),A.lookAt(b),A.far=W.far,A.updateMatrixWorld(),A.projectionMatrix.copy(W.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(A.projectionMatrix),y.multiply(A.matrixWorldInverse),y.multiply(t.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(A.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const Y=A.projectionMatrix;M.x=(Math.sign(m.x)+Y.elements[8])/Y.elements[0],M.y=(Math.sign(m.y)+Y.elements[9])/Y.elements[5],M.z=-1,M.w=(1+Y.elements[10])/Y.elements[14],m.multiplyScalar(2/m.dot(M)),Y.elements[2]=m.x,Y.elements[6]=m.y,Y.elements[10]=m.z+1-n,Y.elements[14]=m.w,t.visible=!1;const re=U.getRenderTarget(),Te=U.xr.enabled,K=U.shadowMap.autoUpdate;U.xr.enabled=!1,U.shadowMap.autoUpdate=!1,U.setRenderTarget(D),U.state.buffers.depth.setMask(!0),U.autoClear===!1&&U.clear(),U.render(X,A),U.xr.enabled=Te,U.shadowMap.autoUpdate=K,U.setRenderTarget(re);const ie=W.viewport;ie!==void 0&&U.state.viewport(ie),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return D},this.dispose=function(){D.dispose(),t.material.dispose()}}}Es.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Oc=[{name:"Refuge dans la forêt",scene:"forest",kind:"refuge",mood:"blueHour",camera:[8,3.5,9,0,2,-9]},{name:"Balcon au crépuscule",scene:"night",kind:"balcony",mood:"blueHour",camera:[5,2.8,7,0,2,-8]},{name:"Jardin d’hiver vitré",scene:"cabin",kind:"glasshouse",mood:"blueHour",camera:[7,3,8,0,2,-2]},{name:"Grand salon alpin",scene:"cabin",kind:"lounge",mood:"blueHour",camera:[6,3.2,8,0,2,-2]},{name:"Chalet illuminé",scene:"night",kind:"chalet",mood:"blueHour",camera:[7,3.2,10,0,2,-8]},{name:"Sentier des lanternes",scene:"forest",kind:"trail",mood:"blueHour",camera:[0,2.2,7,0,2.8,-12]},{name:"Village de Noël",scene:"night",kind:"village",mood:"night",camera:[0,2.3,8,0,3,-15]},{name:"Salon au coin du feu",scene:"cabin",kind:"fireside",mood:"night",camera:[5,2.8,8,0,1.8,-2]},{name:"Terrasse panoramique",scene:"night",kind:"terrace",mood:"blueHour",camera:[5,2.7,6,0,2.5,-12]},{name:"Refuge au bord du lac",scene:"night",kind:"lake",mood:"dusk",camera:[5,3.4,11,0,1.9,-14]},{name:"Table de fête",scene:"cabin",kind:"dining",mood:"night",camera:[5.5,3.2,8,0,1.8,-.8]},{name:"Chambre sous les combles",scene:"cabin",kind:"bedroom",hearth:!1,mood:"blueHour",camera:[5,2.8,8,0,1.8,-1]},{name:"Salon face aux sapins",scene:"cabin",kind:"panorama",mood:"blueHour",camera:[6,2.8,8,0,1.9,-2]},{name:"Balcon des sommets",scene:"night",kind:"alpine",mood:"blueHour",camera:[5,2.7,6,0,3,-15]},{name:"Porche des guirlandes",scene:"forest",kind:"porch",mood:"night",camera:[4,2.4,6,0,2,-10]},{name:"Chalet sous les étoiles",scene:"night",kind:"starlit",mood:"night",camera:[8,3.6,11,0,2,-9]}];function Cs(s){return s.scene==="photo"?Oc[s.photoIndex]:null}function si(s){return Cs(s)?.scene??Jr(s.scene)}function Fc(s,{minX:e,maxX:o,minZ:t,maxZ:a}){s.traverse(i=>{if(!i.isInstancedMesh||!i.name.startsWith("conifer:"))return;const r=i.instanceMatrix.array;let n=!1;for(let l=0;l<i.count;l++){const c=l*16,u=r[c+12],d=r[c+14],f=Math.min(1.5,Math.abs(r[c+5])*.12);u>e-f&&u<o+f&&d>t-f&&d<a+f&&r[c+13]>-500&&(r[c+13]-=1e3,n=!0)}n&&(i.instanceMatrix.needsUpdate=!0)})}function Uc(s,e,o){const t=(C,b)=>{const M=-(b+24),y=Math.max(0,M-2);return-.05+(Tt(C*.08+7,M*.08+7,[60,60],4,5)-.4)*.25*Math.min(1,y)+Math.pow(y/20,2)*4*Tt(C*.04,M*.04,[30,30],3,6)},a=(C,b,M)=>{const y=Math.min(1,Math.max(0,(M-C)/(b-C)));return y*y*(3-2*y)},i=(C,b)=>t(C,b)-.03+a(-3,1,b)*a(8.5,13,Math.abs(C))*((Tt(C*.09+3,b*.09+3,[40,40],3,2)-.35)*.7+Math.pow(Math.max(0,Math.abs(C)-12)/25,2)*2.5),c=new vt(140,74,140,74),u=c.attributes.position;for(let C=0;C<u.count;C++)u.setZ(C,i(u.getX(C),-44+74/2-u.getY(C)));c.computeVertexNormals();const d=new j(c,Ao(new ce({...e.pbr("snow",{},[20,10]),color:14674162,roughness:.9}),{glints:1}));d.rotation.x=-Math.PI/2,d.position.set(0,0,-44+74/2),d.receiveShadow=!0,d.name="glasshouse-side-ground",d.raycast=()=>{},s.add(d);let f=4242;const h=()=>(f=f*16807%2147483647)/2147483647,p=[],g=(C,b,M,y,A)=>{for(let D=0;D<C;D++){const O=b+h()*(M-b),U=y+h()*(A-y);p.push({x:O,z:U,y:i(O,U)-.1,scale:.75+h()*.7+Math.max(0,Math.abs(O)-15)*.02,rotation:h()*6.3,seed:900+p.length})}};g(34,-36,-10,-7,24),g(26,10,36,-7,24),g(24,-42,-17,-32,-7),g(14,17,42,-32,-7);const m=ra({textures:e,stands:[{trees:p,quality:o,foreground:!0}],throughWindow:!0});return m.meshes.forEach(C=>{C.raycast=()=>{}}),s.add(...m.meshes),{setTreesVisible:m.setTreesVisible,dispose(){m.dispose(),c.dispose(),d.material.dispose()}}}function Nc(s,e,o,{quality:t="medium",fireplace:a}={}){const i=new ve;i.name=`reference:${o.kind}`,s.add(i);const r=new ce({...e.pbr("planks",{tone:[.46,.3,.17],planks:5,seed:64},[3,2]),roughness:.78}),n=new ce({...e.pbr("bark",{seed:65}),color:5325619,roughness:.89}),l=new ce({...e.pbr("snow",{},[5,4]),roughness:.86}),c=new ce({color:11045460,roughness:.3,metalness:.85}),u=new ce({color:2435626,roughness:.4,metalness:.8}),d=new ft({...e.pbr("fabric",{seed:67},[3,3]),color:14800836,roughness:.9,sheen:1,sheenColor:15260876,sheenRoughness:.8}),f=new ft({...e.pbr("fabric",{plaid:!0,seed:68},[1,1.2]),roughness:.93,sheen:.8}),h=new ft({color:13229024,roughness:.045,metalness:.05,transparent:!0,opacity:.14,depthWrite:!1,clearcoat:1,envMapIntensity:1.1,side:zt}),p=new ft({color:15655628,roughness:.32,clearcoat:1,clearcoatRoughness:.06}),g=new ft({color:8075818,roughness:.45,clearcoat:.8,clearcoatRoughness:.12}),m=new ft({color:2758155,roughness:.08,clearcoat:1,clearcoatRoughness:.02}),C=new ft({color:15919058,roughness:.5,sheen:.5,sheenColor:16770754,emissive:16751168,emissiveIntensity:.35}),b=new ce({...e.pbr("planks",{tone:[.36,.22,.12],planks:1,seed:66},[1,2]),roughness:.62}),M=new ce({color:1911326,roughness:.55,metalness:.2}),y=new Wt({color:new ae(1,.59,.23).multiplyScalar(3.5)}),A=Array.from({length:5},()=>new Wt),D=new ce({color:5190688,roughness:.55,emissive:16756055,emissiveIntensity:.7}),O=$r(),U=[],X=[],W=[],ee={value:0},Y=s.getObjectByName?.("life-distant-cabin");Y&&o.kind!=="trail"&&(Y.visible=!1);const re=[],Te=[];let K=!0,ie,We=null;const ke=(E,S=32)=>new mo(E.map(([P,x])=>new Ge(P,x)),S),ze=ke([[0,0],[.058,0],[.064,.006],[.068,.03],[.07,.118],[.067,.124],[.062,.12],[.06,.03],[.056,.014],[0,.014]],40),Ve=new Qo(.032,.008,10,24,Math.PI*1.25);Ve.rotateZ(-Math.PI*.62);const Le=new ks(.061,32);Le.rotateX(-Math.PI/2);const Ue=ke([[0,0],[.17,0],[.19,.008],[.24,.02],[.255,.026],[.25,.03],[.22,.024],[.18,.012],[0,.012]],48),R=ke([[0,0],[.055,0],[.058,.004],[.012,.018],[.009,.11],[.03,.13],[.07,.17],[.082,.24],[.08,.245],[.077,.24],[.066,.172],[.026,.136],[0,.132]],32),te=ke([[0,0],[.036,0],[.036,.17],[.033,.178],[.024,.172],[.003,.175],[0,.175]],20),fe=ke([[0,0],[.012,.012],[.016,.03],[.012,.05],[.005,.068],[0,.078]],12),Me=ke([[0,0],[.028,0],[.03,.02],[.024,.2],[.03,.4],[.034,.48],[.032,.5],[0,.5]],12),he=ke([[0,0],[.045,0],[.05,.03],[.04,.25],[.052,.5],[.058,.62],[.055,.68],[0,.68]],14),ge=ke([[0,0],[.035,0],[.045,.08],[.05,.12],[0,.12]],12),ne=new kt(.46,.42,.14,4,.06);{const E=ne.attributes.position;for(let S=0;S<E.count;S++){const P=E.getX(S)/.23,x=E.getY(S)/.21,L=Math.max(0,1-P*P)*Math.max(0,1-x*x);E.setZ(S,E.getZ(S)*(.55+L*1.1))}ne.computeVertexNormals()}const N=(E,S,P,x,L,B)=>{const q=new j(S,P);return q.position.set(x,L,B),q.castShadow=P!==h&&P!==y&&P!==O,q.receiveShadow=!0,E.add(q),q},F=(E,S,P,x,L,B,q,xe=r,qe=!1)=>{const w=qe?new kt(S,P,x,5,Math.min(.09,P/3)):new ot(S,P,x);if(qe&&(xe===d||xe===f)){const k=w.attributes.position;for(let G=0;G<k.count;G++){if(k.getY(G)<0)continue;const Z=k.getX(G)/S,de=k.getZ(G)/x,J=Math.cos(Z*Math.PI)*Math.cos(de*Math.PI);k.setY(G,k.getY(G)+J*Math.min(.07,P*.18)+.008*Math.sin(Z*27+de*18)*J)}w.computeVertexNormals()}return N(E,w,xe,L,B,q)},Ae={},se=(E,S)=>(E.name=`${S}-${Ae[S]=(Ae[S]??0)+1}`,E);function oe(E,S,P,x=32){const L=se(new ve,"string-lights");E.add(L),U.push(L);const B=[];for(let q=0;q<=x;q++){const xe=q/x,qe=new H().lerpVectors(new H(...S),new H(...P),xe);qe.y-=Math.sin(xe*Math.PI)*.35,B.push(qe),re.push({parent:L,position:qe,color:q%A.length,seed:q})}N(L,new so(new Kt(B),x*2,.006,4),u,0,0,0)}function pe(E,S,P,x){const L=se(new ve,"lantern");E.add(L),L.position.set(S,P,x),U.push(L),F(L,.26,.045,.26,0,.05,0,u),F(L,.29,.045,.29,0,.43,0,u);for(const xe of[-.11,.11])for(const qe of[-.11,.11])F(L,.015,.36,.015,xe,.24,qe,u);F(L,.21,.33,.21,0,.24,0,h),N(L,te,C,0,.06,0);const B=N(L,fe,y,0,.245,0);B.castShadow=!1,B.userData.noAO=!0;const q=new ts(16758120,1.2,3,2);q.position.set(0,.3,0),L.add(q)}function Ee(E,S,P,x=.1){for(let L=-S/2;L<=S/2;L+=.5)F(E,.055,1.08,.055,L,x+.54,P);for(const L of[.25,1.08])F(E,S,.09,.12,0,x+L,P);F(E,S,.045,.15,0,x+1.15,P,l,!0),oe(E,[-S/2,x+1,P+.07],[S/2,x+1,P+.07],40)}function Ie(E,S,P,x=0){const L=se(new ve,"chair");L.position.set(S,0,P),L.rotation.y=x,E.add(L);for(const q of[-.29,.29])for(const xe of[-.26,.26])N(L,Me,b,q,0,xe).rotation.set(xe*.12,0,-q*.12);F(L,.66,.07,.62,0,.5,0,r,!0),F(L,.68,.11,.66,0,.59,.01,d,!0);const B=new ve;B.position.set(0,.55,-.29),B.rotation.x=-.1,L.add(B);for(const q of[-.29,.29])F(B,.055,.62,.055,q,.31,0,r,!0);F(B,.64,.1,.05,0,.58,0,r,!0);for(const q of[-.15,0,.15])F(B,.04,.42,.025,q,.3,0,r,!0);return L}function tt(E,S,P,x=2.2,L=1.2,B=.75){const q=se(new ve,"table");q.position.set(S,0,P),E.add(q),F(q,x,.07,L,0,B-.035,0,r,!0),F(q,x-.3,.1,L-.3,0,B-.12,0,r);for(const xe of[-1,1])for(const qe of[-1,1]){const w=N(q,he,b,xe*(x/2-.17),0,qe*(L/2-.17));w.scale.y=(B-.07)/.68}return q}let je=0;function Xe(E,S,P,x){const L=je++%2?g:p;N(E,ze,L,S,P,x),N(E,Ve,L,S+.078,P+.065,x).scale.set(1,1.15,1),N(E,Le,m,S,P+.1,x).castShadow=!1;const q=tn(ee,{opacity:o.scene==="cabin"?.08:.12});q.position.set(S,P+.11,x),E.add(q)}function rt(E,S,P,x=4.4){const L=wi({textures:e,quality:t,modelName:"etages-emeraude",height:x,bulbs:100});L.root.position.set(S,Ht(S,P),P),E.add(L.root),X.push(L),Te.push({x:S,z:P,y:L.root.position.y,height:x,profile:Li.find(B=>B.id==="etages-emeraude").profile})}function st(E,S,P=5,x=4,L=0){const B=new ve;B.name="chalet-building",B.position.set(E,Ht(E,S),S),i.add(B);const q=2.9+L*.13;W.push({type:"roof",x:E,z:S,y:B.position.y,eaves:q+.1,rise:P/2*Math.tan(.58),halfWidth:P/2+.45,halfDepth:x/2+.55}),F(B,P,.32,x,0,.16,0,n);for(let J=.44;J<q;J+=.22){for(const ue of[-1,1]){const De=N(B,new $e(.12,.13,x+.22,12),n,ue*P/2,J,0);De.rotation.x=Math.PI/2}F(B,P,.22,.2,0,J,-x/2);for(const ue of[-1,1])F(B,P*.23,.22,.2,ue*P*.385,J,x/2)}F(B,P*.52,q-.3,.12,0,(q+.3)/2,x/2-.18,r);const xe=[],qe=new ce({color:1846586,roughness:.08,metalness:0,transparent:!0,opacity:.45,depthWrite:!1}),w=(J,ue,De,Ke,gt,Ct)=>xe.push(new ot(J,ue,De).translate(Ke,gt,Ct));for(const J of[-1,1]){const ue=J*P*.29,De=x/2+.07;F(B,.85,.95,.035,ue,1.65,x/2+.025,D),F(B,.85,.95,.02,ue,1.65,x/2+.085,qe),F(B,.85,.95,.02,ue,1.65,x/2+.1,O).renderOrder=2;for(const Ke of[-.45,.45])w(.05,1.05,.08,ue+Ke,1.65,De);for(const Ke of[-.5,.5])w(.95,.05,.08,ue,1.65+Ke,De);w(.03,.95,.04,ue,1.65,x/2+.1),w(.85,.03,.04,ue,1.65,x/2+.1),w(1.1,.05,.15,ue,1.1,x/2+.075);for(const Ke of[-.62,.62])w(.26,1.12,.035,ue+Ke,1.65,x/2+.06);F(B,1,.05,.12,ue,1.15,x/2+.08,l,!0)}N(B,la(xe),r,0,0,0),[16777215,15920356,15129803,16052198,14273976].forEach((J,ue)=>{const De=r.clone();De.color.setHex(J),F(B,.166,2.1,.18,-.332+ue*.166,1.3,x/2+.04,De)});for(const J of[-1,1])F(B,.08,2.2,.16,J*.455,1.35,x/2+.08,r);F(B,1,.1,.16,0,2.4,x/2+.08,r),F(B,.92,.05,.22,0,.355,x/2+.13,r),N(B,new Ot(.035,10,8),c,.3,1.3,x/2+.15),F(B,.035,.2,.02,.3,1.3,x/2+.13,c);const k=.58,G=(P/2+.42)/Math.cos(k);for(const J of[-1,1]){const ue=F(B,G,.15,x+1,J*(P/4+.16),q+.7,0,r);ue.rotation.z=-J*k;const De=F(B,G+.05,.13,x+1.06,J*(P/4+.16),q+.84,0,l,!0);De.rotation.z=-J*k}const Z=new Ps;Z.moveTo(-P/2,0),Z.lineTo(P/2,0),Z.lineTo(0,P/2*Math.tan(k)),Z.closePath();for(const J of[-1,1])N(B,new Js(Z,{depth:.14,bevelEnabled:!1}),r,0,q,J*x/2);F(B,.54,1.8,.6,-P*.28,q+1.1,-.5,n),F(B,.67,.12,.75,-P*.28,q+2.03,-.5,l,!0);const de=en(ee,{scale:.8+L*.05});return de.position.set(-P*.28,q+2.12,-.5),B.add(de),F(B,P+.8,.2,1.4,0,.23,x/2+.6),F(B,1.4,.15,.65,0,.12,x/2+1.45,l,!0),oe(B,[-P/2,q,x/2+.18],[P/2,q,x/2+.18]),pe(B,.7,.4,x/2+.6),B}const me=o.kind;if(["refuge","chalet","starlit","lake"].includes(me)&&(st(me==="lake"?1:0,me==="lake"?-18:-10,me==="refuge"?4:6,4.6),me!=="refuge"&&me!=="lake"&&rt(i,4.7,-7,4.2),Ee(i,7,me==="lake"?-14:-5)),me==="village"){for(let E=0;E<8;E++){const S=E%2?1:-1,P=st(S*(7.6+E*.18),-7-Math.floor(E/2)*8,5.8,5.2,E%3);P.rotation.y=-S*.18}rt(i,0,-16,6),oe(i,[-8,6,-8],[8,6,-8],48),oe(i,[-8,6,-22],[8,6,-22],48)}if(me==="trail"){for(let E=0;E<8;E++){const S=(E%2?1:-1)*(3+.3*Math.sin(E)),P=-3-E*2.2;F(i,.1,2.5,.1,S,1.25,P,n),pe(i,S,2,P)}oe(i,[-3,3.4,-7],[3,3.4,-7])}if(["balcony","terrace","alpine","porch"].includes(me)){Fc(s,{minX:-6.6,maxX:6.6,minZ:-5,maxZ:7}),F(i,12,.23,10,0,.12,1),Ee(i,12,-3.8,.25);for(const S of[-5.5,5.5])F(i,.24,5.3,.24,S,2.85,-3.4);for(const S of[-1,1]){const P=F(i,6.4,.2,11,S*3,5.6,1);P.rotation.z=-S*.28}W.push({type:"roof",x:0,z:1,y:0,eaves:4.8,rise:1.7,halfWidth:6.3,halfDepth:5.5});const E=tt(i,-.4,-.4,1.8,1.1);if(Ie(i,-2,.3,-.35),Ie(i,1.8,.1,.45),Xe(E,-.45,.82,0),Xe(E,.4,.82,.15),pe(E,0,.82,-.25),st(me==="alpine"?-7:5,-20,5.2,4.4),(me==="terrace"||me==="balcony")&&rt(i,-4,-2,3.5),me==="porch"&&oe(i,[-5,4.6,-4],[5,4.6,-4],48),me==="alpine"){for(let S=0;S<4;S++)st(-11+S*7,-30-S%2*6,3.8+S*.3,3.2);pe(i,-5,.3,1)}if(me==="terrace"){const S=tt(i,2.8,-1.4,1.2,1.2,.85);Ie(i,4.2,-1,Math.PI/2),Xe(S,.2,.92,.1)}me==="balcony"&&(Ee(i,4,3.7,.25),oe(i,[-5.5,4.8,-3.4],[-5.5,4.8,4],28))}let at;if(me==="lake"){const E=s.children.find(x=>x.name==="snow-ground");if(E){const x=E.geometry.attributes.position;for(let L=0;L<x.count;L++){const B=Math.hypot(x.getX(L)/8.5,(-x.getY(L)+5)/10.2);B<1.05&&x.setZ(L,Math.min(x.getZ(L),-.12+Math.max(0,B-.9)*3))}x.needsUpdate=!0,E.geometry.computeVertexNormals()}at=new Es(new ks(8.5,96),{color:10796490,textureWidth:t==="high"?768:384,textureHeight:t==="high"?768:384,clipBias:.003}),at.name="reflecting-lake";const S=at.onBeforeRender,P=new ae;at.onBeforeRender=(x,L,B,...q)=>{const xe=L.background;P.copy(L.fog?.color??new ae(3817292)).multiplyScalar(1.6),L.background=P;try{S.call(at,x,L,B,...q)}finally{L.background=xe}},at.rotation.x=-Math.PI/2,at.position.set(0,.22,-5),at.scale.y=1.2,i.add(at);for(let x=0;x<22;x++){const L=x/22*Math.PI*2;N(i,new Ot(1,16,8),l,Math.cos(L)*8.1,.23,-5+Math.sin(L)*9.7).scale.set(.6+x%3*.3,.08,.8)}}if(a){const E=tt(i,-.3,.6,2.1,1.1,.65);if(Xe(E,-.6,.72,.1),Xe(E,.6,.72,-.1),pe(E,0,.72,0),a.cocoa&&(a.cocoa.visible=me==="dining"||me==="bedroom"),me==="dining"){E.visible=!1;const S=tt(i,0,.6,2,4.1,.9);F(S,.56,.014,4.16,0,.973,0,f);for(let P=0;P<6;P++){const x=P%2?1:-1,L=-1.35+Math.floor(P/2)*1.25;Ie(i,x*1.45,L+.6,x*Math.PI/2),N(S,Ue,p,x*.63,.98,L),N(S,Ue,p,x*.63,.995,L).scale.setScalar(.76),N(S,R,h,x*.55,.98,L-.36).castShadow=!1;for(const B of[-.3,.3])F(S,.018,.014,.27,x*.63+B,1,L,c)}for(const P of[-1,0,1])pe(S,0,.98,P)}if(me==="bedroom"){E.visible=!1,F(i,2.5,.4,3.4,-.3,.28,.2,r,!0),F(i,2.45,.38,3.3,-.3,.65,.2,d,!0),F(i,2.5,.09,2.2,-.3,.89,.7,f,!0),F(i,2.55,1.1,.18,-.3,1.04,-1.5,r,!0);for(const S of[-.9,.35]){const P=F(i,1.04,.25,.65,S,.98,-.95,d,!0);P.rotation.x=-.16}tt(i,-2.3,-1,.7,.65,.65),pe(i,-2.3,.73,-1);for(const S of[-1,1]){const P=F(i,8.4,.15,12,S*3.7,5.5,1);P.rotation.z=-S*.55,oe(i,[S*7,3.6,-3.6],[0,7.4,-3.6],50)}}if(me==="lounge"||me==="panorama"||me==="glasshouse"){ie=new ve,ie.name="daybed",i.add(ie),ie.position.set(-3.2,0,1.8),ie.rotation.y=.3;for(const S of[-1.4,1.4])for(const P of[-.45,.45])N(ie,ge,b,S,0,P);F(ie,3.1,.3,1.1,0,.27,0,d,!0),F(ie,3.1,.62,.24,0,.74,-.46,d,!0);for(const S of[-1.43,1.43])F(ie,.26,.62,1.16,S,.5,0,d,!0);for(const S of[-.87,0,.87])F(ie,.86,.2,.9,S,.52,.06,d,!0);for(const S of[-.87,0,.87]){const P=F(ie,.84,.5,.2,S,.86,-.27,d,!0);P.rotation.x=-.2}for(const[S,P]of[[-1.05,.25],[1.02,-.3]])N(ie,ne,f,S,.78,-.08).rotation.set(-.35,P,0);F(ie,.8,.05,1.2,-.6,.64,.08,f,!0).rotation.z=-.05}if(me==="glasshouse"){const S=new ve;S.name="glasshouse-frame",i.add(S);for(const x of[-7.5,-3.75,0,3.75,7.5])F(S,.08,6.7,.08,x,3.35,-3.75,u);for(const x of[1.5,4.1,6.7])F(S,15,.08,.08,0,x,-3.75,u);for(const x of[-7.5,7.5]){for(const L of[0,3.9,7.75])F(S,.08,6.7,.08,x,3.35,L,u);for(const L of[1.5,4.1,6.7])F(S,.08,.08,11.5,x,L,2,u)}const P=new ft({color:0,roughness:.04,metalness:0,transparent:!0,opacity:.06,depthWrite:!1,envMapIntensity:.6,side:zt});F(S,15,6.5,.025,0,3.35,-3.8,P).castShadow=!1,F(S,15,.025,12,0,6.7,1.8,P).castShadow=!1;for(const x of[-7.5,7.5])F(S,.025,6.5,12,x,3.35,1.8,P).castShadow=!1;if(a.reflections)for(const[x,L,B,q]of[[0,-3.786,0,15],[-7.486,1.8,Math.PI/2,12],[7.486,1.8,-Math.PI/2,12]]){const xe=new ve;xe.position.set(x,3.35,L),xe.rotation.y=B,S.add(xe),a.reflections.addPane(xe,q,6.5,0)}oe(S,[-7.3,6.3,-3.5],[7.3,6.3,-3.5],64),We=Uc(i,e,t)}}if(re.length){const E=ke([[0,-.034],[.006,-.032],[.012,-.025],[.015,-.015],[.014,-.004],[.009,.002],[.007,.004],[0,.004]],10),S=new $e(.0075,.0085,.016,8);S.translate(0,.011,0),i.updateMatrixWorld(!0);const P=i.matrixWorld.clone().invert(),x=new ve;x.name="string-light-bulbs",i.add(x),U.push(x);const L=new Bt,B=new hi,q=new di,xe=new H(1,1,1),qe=re.map(({parent:k,position:G,seed:Z})=>(q.set(Math.sin(Z*1.7)*.3,0,Math.sin(Z*2.3)*.3),L.compose(G,B.setFromEuler(q),xe),new Bt().multiplyMatrices(P,k.matrixWorld).multiply(L)));A.forEach((k,G)=>{const Z=qe.filter((J,ue)=>re[ue].color===G),de=new Mt(E,k,Z.length);Z.forEach((J,ue)=>de.setMatrixAt(ue,J)),de.userData.noAO=!0,x.add(de)});const w=new Mt(S,M,qe.length);qe.forEach((k,G)=>w.setMatrixAt(G,k)),x.add(w)}return{root:i,get snowObstacles(){return K?[...W,...Te]:W},get branchMatrixBytes(){return X.reduce((E,S)=>E+S.branchMatrixBytes,0)},apply(E){K=E.landscapeTrees,We?.setTreesVisible(E.landscapeTrees),U.forEach(P=>{P.visible=E.lights}),X.forEach(P=>{P.root.visible=E.landscapeTrees,P.apply({...E,treeModel:"etages-emeraude"}),P.root.visible=E.landscapeTrees});const S=Do(E);if(a?.cabin){a.hearth.visible=o.hearth!==!1&&S.hearthModel!=="none";const{architecture:P,seats:x}=a.cabin;P.logs.visible=me!=="glasshouse",P.ceiling.visible=!["glasshouse","bedroom"].includes(me),P.beams.forEach(L=>{L.visible=me!=="glasshouse"}),P.glazing.forEach(L=>{L.visible=me!=="glasshouse"}),x.visible=!["bedroom","dining"].includes(me)&&(!ie||S.seatModel!=="sofa"),me==="bedroom"&&(a.hemisphere.intensity=.22,a.cabin.interiorLight.intensity=S.lampModel==="none"?0:18*E.cabinLight)}ie&&(ie.visible=S.seatModel==="sofa")},animate(E,S){ee.value=E,X.forEach((x,L)=>{x.animate(E,S.lightAnimation,1);const B=S.treeMotion?S.wind:0;x.root.rotation.z=.006*B*Math.sin(E*.7+L*1.9),x.root.rotation.x=.004*B*Math.sin(E*.9+L)});const P=bi(S.lightColor,S.lightCustomColors);A.forEach((x,L)=>{x.color.setHex(P[L%P.length]).multiplyScalar(2.5*Mi(E,S.lightAnimation,L))})},dispose(){at?.getRenderTarget().dispose(),We?.dispose()}}}const Bc=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Ic=`
  uniform sampler2D map;
  uniform vec2 cover;
  uniform float grain, time;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    gl_FragColor = texture2D(map, (vUv - .5) * cover + .5);
    #include <colorspace_fragment>
    float luma = dot(gl_FragColor.rgb, vec3(.2126, .7152, .0722));
    float n = hash(gl_FragCoord.xy + fract(time * 23.7) * 91.0) - .5;
    gl_FragColor.rgb = clamp(gl_FragColor.rgb + n * grain * .09 * (1.0 - luma * .6), 0.0, 1.0);
  }
`,ys=typeof HTMLVideoElement<"u"&&"requestVideoFrameCallback"in HTMLVideoElement.prototype;function Zs(s,e,o=["error"],t=3e4){return new Promise((a,i)=>{const r=(c,u)=>{clearTimeout(l),[...e,...o].forEach(d=>s.removeEventListener(d,n[d])),c(u)},n={};e.forEach(c=>{n[c]=()=>r(a)}),o.forEach(c=>{n[c]=()=>r(i,s.error||new Error("Lecture de la boucle impossible."))}),Object.entries(n).forEach(([c,u])=>s.addEventListener(c,u));const l=setTimeout(()=>r(i,new Error("Chargement de la boucle trop long.")),t)})}class Hc{constructor(e,{onFrame:o=()=>{},onProgress:t=()=>{}}={}){this.manifest=e.manifest,this.source=e.source,this.onFrame=o,this.onProgress=t,this.sourceUrl=e.video,this.presented=[!1,!1],this.playing=!1,this.disposed=!1,this.videos=[this.createVideo(null),this.createVideo(null)],this.textures=this.videos.map(a=>{const i=new on(a);return i.colorSpace=jt,i.minFilter=Vt,i.magFilter=Vt,i.generateMipmaps=!1,i}),this.active=0,this.posterTexture=null,this.posterUrl=e.poster,this.material=new et({uniforms:{map:{value:this.textures[0]},cover:{value:new Ge(1,1)},grain:{value:Number(this.manifest.settings?.grain)||0},time:{value:0}},vertexShader:Bc,fragmentShader:Ic,depthTest:!1,depthWrite:!1}),this.mesh=new j(new vt(2,2),this.material),this.mesh.frustumCulled=!1,this.scene=new As,this.scene.add(this.mesh),this.camera=new Si(-1,1,1,-1,0,1),this.lastFrameDuration=1/this.manifest.fps,this.swapping=!1,this.loops=0,this.restarts=0,ys?this.videos.forEach((a,i)=>this.watch(a,i)):this.videos[0].loop=!0,this.videos.forEach((a,i)=>a.addEventListener("ended",()=>{this.disposed||i!==this.active||!this.playing||this.swapping||this.restart(a)}))}restart(e){this.restarts++,e.currentTime=0,e.play().catch(()=>{})}resync(){this.resyncs=(this.resyncs||0)+1,this.swapping=!1,clearTimeout(this.swapTimer);const e=this.videos[1-this.active];e.pause(),e.currentTime=0;const o=this.videos[this.active];o.currentTime=0,this.playing&&o.play().catch(()=>{})}async useBlob(){if(this.blobUrl||this.disposed)return;const e=this.videos[0],o=e.currentSrc||e.src,t=await(await fetch(o,{cache:"no-cache"})).blob();if(!this.disposed){this.blobUrl=URL.createObjectURL(new Blob([t],{type:"video/mp4"})),this.swapping=!1,clearTimeout(this.swapTimer);for(const a of this.videos)a.pause(),a.src=this.blobUrl,a.load();await Promise.all(this.videos.map(a=>Zs(a,["loadeddata"]).catch(()=>{}))),this.playing&&!this.disposed&&this.videos[this.active].play().catch(()=>{})}}createVideo(e){const o=document.createElement("video");return o.crossOrigin="anonymous",o.muted=!0,o.defaultMuted=!0,o.playsInline=!0,o.setAttribute("playsinline",""),o.preload="auto",o.disablePictureInPicture=!0,e&&(o.src=e),o}watch(e,o){const t=(a,i)=>{if(this.disposed)return;if(e.requestVideoFrameCallback(t),this.presented[o]=!0,o!==this.active){this.swapping&&!e.paused&&this.completeSwap(o);return}this.onFrame();const n=(Number.isFinite(e.duration)?e.duration:this.manifest.duration)-i.mediaTime;!this.swapping&&n<=this.lastFrameDuration*4&&this.beginSwap(Math.max(0,n-this.lastFrameDuration))};e.requestVideoFrameCallback(t)}beginSwap(e){const o=this.videos[this.active],t=this.videos[1-this.active];t.readyState<2||(this.swapping=!0,clearTimeout(this.swapTimer),this.swapTimer=setTimeout(()=>{this.disposed||!this.swapping||!this.playing||t.play().catch(()=>{this.swapping=!1,o.ended&&this.playing&&this.restart(o)})},e*1e3))}completeSwap(e){const o=this.videos[this.active];this.active=e,this.loops++,this.swapping=!1,this.material.uniforms.map.value=this.textures[e],this.onFrame(),o.pause(),o.currentTime=0}async loadIntoMemory(){const e=await fetch(this.sourceUrl,{cache:"force-cache"});if(!e.ok)throw new Error(`Boucle introuvable (${e.status}).`);const o=Number(e.headers.get("content-length"))||this.manifest.bytes||0,t=[];let a=0;if(e.body?.getReader){const i=e.body.getReader();for(;;){const{done:r,value:n}=await i.read();if(r)break;if(this.disposed){i.cancel().catch(()=>{});return}t.push(n),a+=n.length,this.onProgress(o?Math.min(.95,a/o):0,a,o)}}else t.push(new Uint8Array(await e.arrayBuffer()));this.disposed||(this.blobUrl=URL.createObjectURL(new Blob(t,{type:"video/mp4"})),this.onProgress(.97,a,o))}async ready(){const e=this.posterUrl?new Ei().loadAsync(this.posterUrl).then(t=>(t.colorSpace=jt,t.minFilter=Vt,t.generateMipmaps=!1,this.disposed?(t.dispose(),!1):(this.posterTexture=t,this.onFrame(),!0))).catch(()=>!1):Promise.resolve(!1);try{await this.loadIntoMemory()}catch{this.blobUrl=null}if(this.disposed)return this;const o=this.blobUrl||this.sourceUrl;for(const t of this.videos)t.src=o,t.load();return await Zs(this.videos[0],["canplaythrough","loadeddata"]),await this.firstFrame(this.videos[0],0),await e,this.onProgress(1),this.onFrame(),this.relayReady=Zs(this.videos[1],["loadeddata"]).catch(()=>{}),this}async firstFrame(e,o){ys&&await new Promise(t=>{let a=!1;const i=()=>{if(!a){a=!0,clearTimeout(r),e.pause();try{e.currentTime=0}catch{}t()}},r=setTimeout(i,4e3);e.requestVideoFrameCallback(()=>{this.presented[o]=!0,i()}),e.play().catch(i)})}get time(){return this.videos[this.active].currentTime}play(){this.playing=!0,this.videos[this.active].play().catch(()=>{}),ys||this.startFallbackLoop()}pause(){this.playing=!1,this.videos.forEach(e=>e.pause()),this.swapping=!1,clearTimeout(this.swapTimer),cancelAnimationFrame(this.fallbackFrame)}startFallbackLoop(){cancelAnimationFrame(this.fallbackFrame);const e=()=>{!this.playing||this.disposed||(this.onFrame(),this.fallbackFrame=requestAnimationFrame(e))};this.fallbackFrame=requestAnimationFrame(e)}render(e,o,t){const r=this.videos[this.active].readyState>=3&&(this.presented[this.active]||!ys)||!this.posterTexture?this.textures[this.active]:this.posterTexture;this.material.uniforms.map.value=r,this.material.uniforms.time.value=performance.now()/1e3;const n=this.manifest.width/this.manifest.height,l=o/t;this.material.uniforms.cover.value.set(Math.min(1,l/n),Math.min(1,n/l));const c=e.getRenderTarget();e.setRenderTarget(null),e.render(this.scene,this.camera),e.setRenderTarget(c)}dispose(){this.disposed=!0,this.pause();for(const e of this.videos)e.removeAttribute("src"),e.load();this.blobUrl&&URL.revokeObjectURL(this.blobUrl),this.textures.forEach(e=>e.dispose()),this.posterTexture?.dispose(),this.material.dispose(),this.mesh.geometry.dispose()}}const da="winterlight.photo.v1",Gc=24,Wc=["classic","kraft","white","red","slate"];function Vc(s){return typeof s!="string"?[]:s.replace(/[\u0000-\u001f\u007f<>]/g,"").split(",").map(e=>e.trim().slice(0,Gc)).filter(Boolean).slice(0,8)}const ai={classic:{paper:["#f6ecd8","#e8d9bb"],ink:"#2b140a",border:"rgba(150,30,22,.8)",eyelet:"#c9b48c"},kraft:{paper:["#c9a06a","#b78c55"],ink:"#24140a",border:"rgba(60,34,14,.75)",eyelet:"#e3cfa6"},white:{paper:["#ffffff","#efefef"],ink:"#14202a",border:"rgba(20,32,42,.7)",eyelet:"#b9bec4"},red:{paper:["#b3261e","#8f1b15"],ink:"#fff6e5",border:"rgba(255,246,229,.85)",eyelet:"#f0d9a6"},slate:{paper:["#2c3a3f","#1f2b2f"],ink:"#fff3d6",border:"rgba(232,184,109,.85)",eyelet:"#e8b86d"}};function jc(s=globalThis.localStorage){try{const e=s?.getItem(da);return typeof e=="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(e)?e:null}catch{return null}}async function ku(s,e=globalThis.localStorage){if(!s||!/^image\//.test(s.type))throw new Error("Choisissez une image (JPEG, PNG ou WebP).");if(s.size>40*1048576)throw new Error("Image trop lourde (40 Mo au plus).");let o;try{o=await createImageBitmap(s)}catch{throw new Error("Cette image ne peut pas être lue. Essayez une autre photo (JPEG, PNG ou WebP).")}const t=Math.min(1,1280/Math.max(o.width,o.height)),a=document.createElement("canvas");a.width=Math.round(o.width*t),a.height=Math.round(o.height*t),a.getContext("2d").drawImage(o,0,0,a.width,a.height),o.close?.();const i=a.toDataURL("image/jpeg",.88);return e.setItem(da,i),Date.now().toString(36)}function zu(s=globalThis.localStorage){try{s.removeItem(da)}catch{}}function Xc(s,e="classic"){const o=ai[e]??ai.classic,t=document.createElement("canvas");t.width=512,t.height=300;const a=t.getContext("2d"),i=a.createLinearGradient(0,0,512,300);i.addColorStop(0,o.paper[0]),i.addColorStop(1,o.paper[1]),a.fillStyle=i,a.fillRect(0,0,512,300);for(let c=0;c<1800;c++)a.fillStyle=`rgba(${Math.random()>.5?"120,96,60":"255,250,240"},${.04+Math.random()*.05})`,a.fillRect(Math.random()*512,Math.random()*300,1+Math.random()*2,1);a.strokeStyle=o.border,a.lineWidth=7,a.strokeRect(22,22,468,256),a.fillStyle=o.ink,a.textAlign="center",a.textBaseline="middle";let r=200;const n=c=>`italic 700 ${c}px "Cormorant Garamond", "Snell Roundhand", "Segoe Script", Georgia, serif`;for(a.font=n(r);a.measureText(s).width>400&&r>36;)r-=6,a.font=n(r);a.strokeStyle=o.ink,a.lineWidth=Math.max(3,r/22),a.lineJoin="round",a.strokeText(s,280,158),a.fillText(s,280,158),a.fillStyle=o.eyelet,a.beginPath(),a.arc(62,150,18,0,Math.PI*2),a.fill(),a.fillStyle="#3a2c20",a.beginPath(),a.arc(62,150,9,0,Math.PI*2),a.fill();const l=new na(t);return l.colorSpace=jt,l.anisotropy=8,l}function qc(){const s=new ve;s.name="gift-tag";const e=new Ps,o=.11,t=.064,a=.016;e.moveTo(-o/2+a,-t/2),e.lineTo(o/2,-t/2),e.lineTo(o/2,t/2),e.lineTo(-o/2+a,t/2),e.lineTo(-o/2,t/2-a),e.lineTo(-o/2,-t/2+a),e.closePath();const i=new sn(e),r=i.attributes.uv,n=i.attributes.position;for(let d=0;d<r.count;d++)r.setXY(d,n.getX(d)/o+.5,n.getY(d)/t+.5);const l=new ce({roughness:.86,side:zt,emissive:16777215,emissiveIntensity:.6}),c=new j(i,l);c.castShadow=!0,c.receiveShadow=!0,s.add(c);const u=new j(new $e(.0012,.0012,.07,5),new ce({color:13218956,roughness:.9}));return u.position.set(-o/2+.012,.035,-.002),u.rotation.z=-.5,s.add(u),{group:s,material:l}}function Yc(){const s=new ve;s.name="photo-frame";const e=.62,o=.47,t=.035,a=new ce({color:3876118,roughness:.55,metalness:.05});for(const[l,c,u,d]of[[e,t,0,o/2-t/2],[e,t,0,-o/2+t/2],[t,o,-e/2+t/2,0],[t,o,e/2-t/2,0]]){const f=new j(new ot(l,c,.018),a);f.position.set(u,d,0),f.castShadow=!0,s.add(f)}const i=new j(new vt(e-t*2,o-t*2),new ce({roughness:.5,emissive:16777215,emissiveIntensity:.18}));i.position.z=.004,i.name="photo-frame-picture",s.add(i);const r=new j(new vt(e-t*2,o-t*2),new ft({color:0,roughness:.05,clearcoat:1,transparent:!0,depthWrite:!1,blending:Zt}));r.position.z=.009,s.add(r);const n=new j(new ot(.05,.24,.01),a);return n.position.set(0,-.06,-.075),n.rotation.x=-.42,s.add(n),s.rotation.x=-.12,{group:s,photo:i}}function Kc(s,e,{zoom:o=1,x:t=0,y:a=0}={}){let i=1,r=1;s>e?i=e/s:r=s/e;const n=Math.max(1,o||1);i/=n,r/=n;const l=c=>Math.max(-1,Math.min(1,c||0));return{repeat:[i,r],offset:[(1-i)/2*(1+l(t)),(1-r)/2*(1+l(a))]}}let Xi={zoom:1,x:0,y:0};function Qs(s,e){const o=s.image,{repeat:t,offset:a}=Kc(o.width/o.height,e,Xi);s.repeat.set(...t),s.offset.set(...a),s.needsUpdate=!0}function Zc({storage:s=globalThis.localStorage}={}){const e=[];let o=null,t="",a=null,i=null;const r=(n,l)=>{if(n===t&&a)return a;a?.dispose(),a=null,t=n;const c=n?jc(s):null;return c?(a=new Ei().load(c,l),a.colorSpace=jt,a.anisotropy=8,a):null};return{apply(n,l,c=()=>{}){const u=Vc(l.giftName),d=Wc.includes(l.giftTagStyle)?l.giftTagStyle:"classic",h=n.getObjectByName("gifts")?.children.filter(M=>M.visible&&M.userData.size)??[];u.forEach((M,y)=>{const A=h[y];if(!A)return;const D=e[y]??=qc();if((M!==D.name||d!==D.style)&&(D.material.map?.dispose(),D.material.map=D.material.emissiveMap=Xc(M,d),D.material.needsUpdate=!0,D.name=M,D.style=d),D.group.parent!==A){const[O,U,X]=A.userData.size;A.add(D.group),D.group.position.set(O*.12,U*.55,X/2+.004),D.group.rotation.set(0,0,-.18+(y%2?.3:0)),D.group.scale.setScalar(3)}D.group.visible=!0}),e.forEach((M,y)=>{y>=Math.min(u.length,h.length)&&(M.group.visible=!1)});const p=typeof l.framePhoto=="string"?l.framePhoto:"";Xi={zoom:l.framePhotoZoom??1,x:l.framePhotoX??0,y:l.framePhotoY??0};const g=n.getObjectByName("painting-canvas");o=g??null;const m=n.getObjectByName("hearth"),b=p?r(p,M=>{Qs(M,g?g.geometry.parameters.width/g.geometry.parameters.height:1.4),c()}):(r("",null),null);if(g){g.userData.originalMap??=g.material.map;const M=b??g.userData.originalMap;g.material.map!==M&&(g.material.map=M,g.material.needsUpdate=!0),b?.image&&Qs(b,g.geometry.parameters.width/g.geometry.parameters.height)}!g&&m&&b?(i??=Yc(),i.group.parent!==m&&(m.add(i.group),i.group.position.set(.5,3.96,-2.74)),i.photo.material.map=i.photo.material.emissiveMap=b,i.photo.material.needsUpdate=!0,b.image&&Qs(b,(.62-.07)/(.47-.07)),i.group.visible=!0):i&&(i.group.visible=!1)},overlayObjects(){const n=e.filter(l=>l.group.visible&&l.group.parent).map(l=>l.group);return o&&o.material.map&&o.userData.originalMap!==o.material.map&&n.push(o),i?.group.visible&&i.group.parent&&n.push(i.group),n},dispose(){a?.dispose(),e.forEach(n=>n.material.map?.dispose())}}}const Qc=["fr","en","es","de","it","pt","zh","ja"],_c=Li.filter(s=>s.interior),zs={minimal:{fps:10,scale:.35,maxPixels:.5,particles:0,shadows:!1,fireQuality:"low",treeQuality:"low",bloom:!1,ao:!1,antialias:"off",shadowQuality:"low",textureQuality:"low"},economy:{fps:15,scale:.5,maxPixels:.9,particles:40,shadows:!1,fireQuality:"low",treeQuality:"low",bloom:!1,ao:!1,antialias:"off",shadowQuality:"low",textureQuality:"low"},tv:{fps:30,scale:.7,maxPixels:1.1,particles:80,shadows:!1,fireQuality:"low",treeQuality:"low",bloom:!1,ao:!1,antialias:"off",shadowQuality:"low",textureQuality:"low",automatic:!0},balanced:{fps:60,scale:1,maxPixels:5.3,particles:120,shadows:!0,fireQuality:"medium",treeQuality:"medium",bloom:!0,ao:!1,antialias:"smaa",shadowQuality:"medium",textureQuality:"medium"},high:{fps:60,scale:1,maxPixels:6.5,particles:240,shadows:!0,fireQuality:"high",treeQuality:"high",bloom:!0,ao:!0,antialias:"smaa",shadowQuality:"medium",textureQuality:"high"},ultra:{fps:120,scale:1.25,maxPixels:8.3,particles:400,shadows:!0,fireQuality:"high",treeQuality:"high",bloom:!0,ao:!0,antialias:"msaa",shadowQuality:"high",textureQuality:"high"}},Jc={natural:{toneMapping:"agx",exposure:1.12,saturation:.96,contrast:1.03,colorTemperature:0,vignette:.18,grain:.025,chromaticAberration:0,bloomStrength:.32},cinematic:{toneMapping:"aces",exposure:1.05,saturation:.92,contrast:1.12,colorTemperature:.08,vignette:.45,grain:.18,chromaticAberration:.25,bloomStrength:.7},cozy:{toneMapping:"agx",exposure:1.15,saturation:1.08,contrast:1.04,colorTemperature:.35,vignette:.35,grain:.1,chromaticAberration:0,bloomStrength:.8},frost:{toneMapping:"neutral",exposure:.95,saturation:.85,contrast:1.06,colorTemperature:-.35,vignette:.3,grain:.06,chromaticAberration:0,bloomStrength:.5},vintage:{toneMapping:"filmic",exposure:1.05,saturation:.78,contrast:.92,colorTemperature:.25,vignette:.6,grain:.4,chromaticAberration:.35,bloomStrength:.6}},Fe={type:"bool"},Ce=(s,e,o=!1)=>({type:"number",min:s,max:e,round:o}),Be=(...s)=>({type:"enum",values:s}),$c={...Object.fromEntries(Object.entries(ca).map(([s,e])=>[s,Be(...Object.keys(e.choices))])),scene:{type:"enum",values:ta},photoIndex:Ce(0,15,!0),profile:Be("minimal","economy","tv","balanced","high","ultra","custom"),fps:Ce(5,144,!0),scale:Ce(.25,1.5),maxPixels:Ce(.3,8.3),wallpaperLayout:Be("duplicate","span","perScreen"),gpuPreference:Be("default","low-power","high-performance"),particles:Ce(0,400,!0),shadows:Fe,snow:Fe,fire:Fe,smoke:Fe,embers:Fe,candles:Fe,lights:Fe,lamps:Fe,aurora:Fe,stars:Fe,clouds:Fe,fog:Fe,fogDensity:Ce(0,.08),treeModel:Be("none",..._c.map(s=>s.id)),landscapeTrees:Fe,treeMotion:Fe,treeOrnaments:Fe,treeSnow:Fe,treeGifts:Fe,fireStrength:Ce(0,2),wind:Ce(-1,1),snowSpeed:Ce(0,2),cameraAngle:Ce(-20,20),cabinLight:Ce(0,2),audioMaster:Ce(0,1),audioFire:Ce(0,1),audioWind:Ce(0,1),audioForest:Ce(0,1),fireQuality:Be("low","medium","high"),treeQuality:Be("low","medium","high"),automatic:Fe,wallpaperPaused:Fe,autoUpdate:Fe,rotation:Be("off","hourly","daily"),ambientDrift:Fe,ambientClock:Fe,theme:Be("midnight","snowlight","system"),language:Be("auto",...Qc),onboarded:Fe,wallpaperEnabled:Fe,stillWallpaper:Fe,wallpaperFps:Ce(5,144,!0),wallpaperScale:Ce(.25,1.5),batteryMode:Be("economy","pause","ignore"),pauseOnFullscreen:Fe,pauseOnHeat:Fe,gpuTempLimit:Ce(55,100,!0),cpuTempLimit:Ce(55,105,!0),pauseOnLoad:Fe,cpuLoadLimit:Ce(40,100,!0),memoryLimit:Ce(256,4096,!0),screensaverMinutes:Ce(0,240,!0),renderMode:Be("photographic","realtime"),bakeQuality:Be("draft","standard","final"),look:Be("natural","cinematic","cozy","frost","vintage","custom"),toneMapping:Be("agx","aces","neutral","filmic"),exposure:Ce(.3,2.5),bloom:Fe,bloomStrength:Ce(0,2),ao:Fe,dof:Fe,dofAperture:Ce(0,1),giftTagStyle:Be("classic","kraft","white","red","slate"),antialias:Be("off","fxaa","smaa","msaa"),shadowQuality:Be("low","medium","high"),textureQuality:Be("low","medium","high"),envIntensity:Ce(0,2),saturation:Ce(0,2),contrast:Ce(.5,1.5),colorTemperature:Ce(-1,1),vignette:Ce(0,1),grain:Ce(0,1),chromaticAberration:Ce(0,1),lightColor:Be("warm","gold","cold","multicolor","candy","forest","ice","sunset","heritage","custom"),lightAnimation:Be("steady","twinkle","breathe","chase"),ornamentPalette:Be("classic","nordic","royal","emerald","rose"),skyMood:Be("night","blueHour","dusk"),cocoaSteam:Be("realistic","always","off"),candleBurn:Fe,framePhotoZoom:Ce(1,4),framePhotoX:Ce(-1,1),framePhotoY:Ce(-1,1),roomLight:Ce(0,2),roomLightTint:Ce(-1,1),updateFrequency:Be("launch","daily","twice","hourly","never"),updateAutoInstall:Fe,updateChannel:Be("stable","beta"),screensaverClock:Fe,screensaverScene:Be("current","favorites","random"),screensaverDrift:Fe,uiMode:Be("simple","advanced"),moonLight:Ce(0,2),pet:Be("cat","dog","rabbit","none"),windowBird:Be("none","owl","robin"),wildlife:Fe,snowSize:Ce(.5,2),snowAccumulation:Be("off","slow","normal","fast"),snowDepthMax:Ce(.5,2),snowStyle:Be("fine","fluffy","blizzard"),snowDepthDebug:Ce(-1,1),fireColor:Ce(-1,1)},$o={...Object.fromEntries(Object.entries(ca).map(([s,e])=>[s,Object.keys(e.choices)[0]])),version:1,profile:"balanced",scene:"fireplace",photoIndex:0,favorites:[],...zs.balanced,snow:!0,fire:!0,smoke:!0,embers:!0,candles:!0,lights:!0,lamps:!0,aurora:!0,stars:!0,clouds:!0,fog:!0,fogDensity:.025,treeMotion:!0,treeOrnaments:!0,treeSnow:!0,treeGifts:!0,fireStrength:1,wind:0,snowSpeed:1,cameraAngle:0,cabinLight:1,audioMaster:.5,audioFire:.5,audioWind:.5,audioForest:.5,automatic:!1,wallpaperPaused:!1,autoUpdate:!0,rotation:"off",ambientDrift:!0,ambientClock:!0,giftName:"",framePhoto:"",theme:"midnight",language:"auto",onboarded:!1,wallpaperEnabled:!1,stillWallpaper:!0,wallpaperMonitors:[],wallpaperScenes:{},wallpaperLayout:"duplicate",wallpaperFps:30,wallpaperScale:1,gpuPreference:"default",batteryMode:"economy",pauseOnFullscreen:!0,pauseOnHeat:!0,gpuTempLimit:85,cpuTempLimit:90,pauseOnLoad:!1,cpuLoadLimit:90,memoryLimit:1024,screensaverMinutes:0,treeModel:"nordmann",landscapeTrees:!0,renderMode:"photographic",bakeQuality:"standard",look:"natural",...Jc.natural,dof:!1,dofAperture:.35,giftTagStyle:"classic",envIntensity:1,lightColor:"warm",lightCustomColors:"#ff3b30,#ffffff,#34c759",lightAnimation:"twinkle",ornamentPalette:"classic",skyMood:"night",cocoaSteam:"realistic",candleBurn:!1,framePhotoZoom:1,framePhotoX:0,framePhotoY:0,uiMode:"simple",roomLight:1,roomLightTint:0,updateFrequency:"daily",updateAutoInstall:!1,updateChannel:"stable",screensaverClock:!0,screensaverScene:"current",screensaverDrift:!0,moonLight:1,snowSize:1,snowAccumulation:"off",snowDepthMax:1,snowStyle:"fluffy",snowDepthDebug:-1,fireColor:0,pet:"cat",windowBird:"none",wildlife:!1,decorOverrides:{}},eu=40;function tu(s){const e={};if(!s||typeof s!="object"||Array.isArray(s))return e;let o=0;for(const[t,a]of Object.entries(s)){if(!an(t)||!a||typeof a!="object"||Array.isArray(a))continue;const i=rn[t].params;for(const[r,n]of Object.entries(a))o>=eu||!Object.hasOwn(i,r)||!nn(i[r],n)||((e[t]??={})[r]=i[r].type==="color"?n.toLowerCase():n,o++)}return e}const ou=(s,e,o,t)=>typeof s=="number"&&Number.isFinite(s)?Math.max(e,Math.min(o,s)):t;function po(s){const e=s&&typeof s=="object"?s:{},o={version:1};for(const[t,a]of Object.entries($c)){const i=$o[t];if(a.type==="bool")o[t]=typeof e[t]=="boolean"?e[t]:i;else if(a.type==="enum")o[t]=a.values.includes(e[t])?e[t]:i;else{const r=ou(e[t],a.min,a.max,i);o[t]=a.round?Math.round(r):r}}if(o.giftName=typeof e.giftName=="string"?e.giftName.replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,120):"",o.lightCustomColors=typeof e.lightCustomColors=="string"?e.lightCustomColors.replace(/[^0-9a-fA-F#, ]/g,"").slice(0,120):$o.lightCustomColors,o.framePhoto=typeof e.framePhoto=="string"&&/^[a-z0-9]{1,24}$/.test(e.framePhoto)?e.framePhoto:"",o.decorOverrides=tu(e.decorOverrides),o.favorites=Array.isArray(e.favorites)?[...new Set(e.favorites.filter(t=>ta.includes(t)))]:[],o.wallpaperMonitors=Array.isArray(e.wallpaperMonitors)?[...new Set(e.wallpaperMonitors.filter(t=>typeof t=="string"&&t.length>0&&t.length<=128))].slice(0,16):[],o.wallpaperScenes={},e.wallpaperScenes&&typeof e.wallpaperScenes=="object"&&!Array.isArray(e.wallpaperScenes))for(const[t,a]of Object.entries(e.wallpaperScenes)){if(Object.keys(o.wallpaperScenes).length>=16)break;t.length>0&&t.length<=64&&ta.includes(a)&&(o.wallpaperScenes[t]=a)}return e.wallpaperLayout===void 0&&Object.keys(o.wallpaperScenes).length&&(o.wallpaperLayout="perScreen"),o}function qi(s=globalThis){return!s.__TAURI_INTERNALS__}const _s=s=>!s.bloom&&!s.ao&&!s.shadows&&s.antialias==="off";function su(s=globalThis){const e=s.navigator?.userAgent??"";return/SMART-?TV|SmartTV|Tizen|Web0S|webOS|HbbTV|NetCast|VIDAA|Roku|CrKey|BRAVIA|AFT[A-Z]|GoogleTV|Android[^)]*\bTV\b|AppleTV|Large Screen/i.test(e)}function Lu(s){try{const e=s.getItem("winterlight.settings.v1");return e===null&&su()?po({...$o,profile:"tv",...zs.tv}):e===null&&qi()?po({...$o,profile:"economy",...zs.economy}):po(JSON.parse(e))}catch{return po($o)}}function Eu(s,e){try{return s.setItem("winterlight.settings.v1",JSON.stringify(po(e))),!0}catch{return!1}}function Ru(s){return JSON.stringify({format:"winterlight-settings",version:1,settings:po(s)},null,2)}function Ou(s){const e=JSON.parse(s);if(!e||typeof e!="object"||Array.isArray(e)||e.format!=="winterlight-settings"||e.version!==1||!e.settings||typeof e.settings!="object"||Array.isArray(e.settings)||e.settings.version!==1)throw new Error("Format ou version de sauvegarde non pris en charge.");return po(e.settings)}const au=Ro.prototype.onBeforeRender,iu=Ro.prototype.onAfterRender;function ru(s,e){for(let o=s;o&&o!==e.parent;o=o.parent)if(!o.visible)return!1;return!0}function nu(s){const e=Array.isArray(s.material)?s.material:[s.material],o=s.geometry;return Array.isArray(s.material)?o.groups.map(t=>({material:e[t.materialIndex],start:t.start,count:t.count})):[{material:s.material,start:0,count:o.index?o.index.count:o.attributes.position.count}]}function lu(s,e,o){const t=new Qt;for(const a of["position","normal","uv","color"])s.attributes[a]&&t.setAttribute(a,s.attributes[a].clone());if(s.index)t.setIndex(Array.from(s.index.array.subarray(e,e+o)));else if(e!==0||o!==s.attributes.position.count)return null;return t}function cu(s){if(!s)return 0;s.updateWorldMatrix(!0,!0);const e=new Bt().copy(s.matrixWorld).invert(),o=new Map,t=[];if(s.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||r.isSkinnedMesh||r.name||!r.material||r.geometry.morphAttributes?.position||!r.geometry.attributes.normal||!ru(r,s)||r.onBeforeRender!==au||r.onAfterRender!==iu)return;const n=nu(r);if(!n.length||n.some(u=>!u.material||u.material.transparent))return;const l=new Bt().multiplyMatrices(e,r.matrixWorld),c=[];for(const u of n){const d=lu(r.geometry,u.start,u.count);if(!d)return;d.applyMatrix4(l),c.push({geometry:d,material:u.material})}t.push(r);for(const u of c){const d=[u.material.uuid,r.castShadow,r.receiveShadow,r.renderOrder,r.frustumCulled,r.layers.mask,!!r.userData.noAO].join("|");o.has(d)||o.set(d,{object:r,material:u.material,geometries:[]}),o.get(d).geometries.push(u.geometry)}}),!t.length)return 0;const a=[],i=()=>(a.forEach(r=>r.geometry.dispose()),0);for(const{object:r,material:n,geometries:l}of o.values()){const c=["position","normal","uv","color"].filter(f=>l.every(h=>h.attributes[f]));for(const f of l)for(const h of Object.keys(f.attributes))c.includes(h)||f.deleteAttribute(h);let u=null;try{u=la(l)}catch{u=null}if(l.forEach(f=>f.dispose()),!u)return i();const d=new j(u,n);d.castShadow=r.castShadow,d.receiveShadow=r.receiveShadow,d.renderOrder=r.renderOrder,d.frustumCulled=r.frustumCulled,d.layers.mask=r.layers.mask,d.userData.noAO=r.userData.noAO,a.push(d)}s.add(...a);for(const r of t)r.removeFromParent(),r.geometry.dispose();return t.length-a.length}const uu="low",hu=256,du=[{kind:"planks",size:256,options:{planks:8,tone:[.8,.8,.8]}},{kind:"plaster",size:256,options:{tone:[.8,.8,.8]}},{kind:"panel",size:256,options:{seed:5,tone:[.8,.8,.8]}},{kind:"moon",size:256,options:null},{kind:"snow",size:256,options:{}},{kind:"needles",size:256,options:{species:"fir",fir:!0,seed:9}},{kind:"needles",size:256,options:{species:"fir",fir:!0,seed:9,channel:"normal"}},{kind:"needles",size:256,options:{species:"fir",fir:!0,seed:9,channel:"roughness"}},{kind:"needles",size:256,options:{species:"fir",fir:!0,seed:9,snow:!0,snowOnly:!0}},{kind:"bark",size:256,options:{}},{kind:"crown",size:512,options:{species:"fir",seed:3}},{kind:"needles",size:256,options:{species:"cedar",fir:!0,seed:9}},{kind:"needles",size:256,options:{species:"cedar",fir:!0,seed:9,channel:"normal"}},{kind:"needles",size:256,options:{species:"cedar",fir:!0,seed:9,channel:"roughness"}},{kind:"needles",size:256,options:{species:"cedar",fir:!0,seed:9,snow:!0,snowOnly:!0}},{kind:"crown",size:512,options:{species:"cedar",seed:3}},{kind:"needles",size:256,options:{species:"spruce",fir:!0,seed:9}},{kind:"needles",size:256,options:{species:"spruce",fir:!0,seed:9,channel:"normal"}},{kind:"needles",size:256,options:{species:"spruce",fir:!0,seed:9,channel:"roughness"}},{kind:"needles",size:256,options:{species:"spruce",fir:!0,seed:9,snow:!0,snowOnly:!0}},{kind:"crown",size:512,options:{species:"spruce",seed:3}},{kind:"needles",size:256,options:{species:"pine",fir:!0,seed:9}},{kind:"needles",size:256,options:{species:"pine",fir:!0,seed:9,channel:"normal"}},{kind:"needles",size:256,options:{species:"pine",fir:!0,seed:9,channel:"roughness"}},{kind:"needles",size:256,options:{species:"pine",fir:!0,seed:9,snow:!0,snowOnly:!0}},{kind:"crown",size:512,options:{species:"pine",seed:3}},{kind:"plaster",size:256,options:{}},{kind:"planks",size:256,options:{planks:3,seed:9,tone:[.8,.8,.8]}},{kind:"firebrick",size:512,options:{size:512}},{kind:"stone",size:256,options:{cells:2,seed:23,tone:[.8,.8,.8]}},{kind:"stone",size:256,options:{cells:12,seed:33,tone:[.8,.8,.8]}},{kind:"bark",size:256,options:{seed:61,tone:[.8,.8,.8]}},{kind:"wicker",size:256,options:{}},{kind:"planks",size:256,options:{planks:1,tone:[.8,.8,.8]}},{kind:"ornament",size:256,options:{size:256}},{kind:"fabric",size:256,options:{size:256,tone:[.8,.8,.8]}},{kind:"planks",size:256,options:{planks:12,seed:9,tone:[.8,.8,.8]}},{kind:"wicker",size:256,options:{size:256}},{kind:"planks",size:256,options:{planks:1,seed:12,tone:[.8,.8,.8]}},{kind:"planks",size:256,options:{planks:1,seed:13,tone:[.8,.8,.8]}},{kind:"bark",size:256,options:{size:256}},{kind:"fabric",size:256,options:{plaid:!0,size:256}},{kind:"paper",size:256,options:{color:[.42,.035,.04],accent:[.86,.66,.32],pattern:"stars",foil:!0,seed:41,size:256}},{kind:"paper",size:256,options:{color:[.045,.18,.11],accent:[.9,.86,.76],pattern:"stripes",seed:42,size:256}},{kind:"paper",size:256,options:{color:[.6,.46,.3],accent:[.52,.07,.06],pattern:"dots",seed:43,size:256}},{kind:"paper",size:256,options:{color:[.06,.09,.22],accent:[.82,.84,.9],pattern:"flakes",foil:!0,seed:44,size:256}},{kind:"fabric",size:256,options:{seed:47,tone:[.8,.8,.8]}},{kind:"masonry",size:256,options:{}},{kind:"stone",size:256,options:{cells:4,rows:14,bond:!0,seed:71}},{kind:"stone",size:256,options:{cells:2,rows:3,seed:72}},{kind:"stone",size:256,options:{cells:2,rows:3,seed:73}},{kind:"panel",size:256,options:{seed:74,tone:[.8,.8,.8]}},{kind:"stone",size:256,options:{cells:2,rows:3,seed:75}},{kind:"panel",size:256,options:{seed:76,stile:.17,rail:.17,tone:[.8,.8,.8]}},{kind:"stone",size:256,options:{cells:2,rows:3,seed:77}},{kind:"stone",size:256,options:{cells:2,rows:3,seed:78}},{kind:"plaster",size:256,options:{cells:2,rows:3,seed:79}},{kind:"stone",size:256,options:{cells:2,rows:3,seed:80}},{kind:"stone",size:256,options:{cells:4,rows:14,bond:!0,seed:81}},{kind:"plaster",size:256,options:{cells:2,rows:3,seed:82}}],Ms={textureQuality:uu,size:hu,requests:du},ii={flakes:{size:1,density:1,fallSpeed:1,sway:1},powder:{size:.5,density:2,fallSpeed:1.6,sway:.6},crystals:{size:1.8,density:.45,fallSpeed:.75,sway:1.3}};function Ss(s){const e=St(s,"flakeModel"),o=ii[s.flakeModel]??ii.flakes,t=Cn(s.snowStyle);return{size:o.size*e.size*t.size,density:o.density*e.density*t.density,fallSpeed:o.fallSpeed*e.fallSpeed*t.speed,sway:o.sway*e.sway*t.sway,drift:t.drift,color:e.color}}const fu={low:512,medium:1024,high:2048};function Fu(s){if(s.scene!=="fireplace")return Promise.resolve();const e=s.textureQuality===Ms.textureQuality?Ms.requests:oa(Ms.requests,Ms.size,s.textureQuality);return Ri(e).catch(()=>{})}const pu=[...Object.keys(ca),"treeModel","treeStandModel"],mu=new Set(["fireplace","cabin","tree"]);class Uu{constructor(e,o,t,a=()=>{}){this.canvas=e;const i=o;o=Do(o),this.settings=o,this.onError=t,this.onStats=a,this.running=!0,this.visible=!document.hidden,this.pacer=new Ln,this.time=0,this.combustion=1,this.frame=0,this.timer=0,this.sampleStart=0,this.sampleFrames=0,this.measuredFps=null,this.photo={state:"off",key:null,progress:0,source:null,player:null,token:0,exact:!0,variant:null},this.renderer=new ln({canvas:e,antialias:!1,powerPreference:o.gpuPreference||"default",stencil:!1,preserveDrawingBuffer:!1}),this.renderer.outputColorSpace=jt,this.renderer.shadowMap.type=cn,this.renderer.setClearColor(461068),this.post=new Rc(this.renderer),this.scene=new As,this.sceneId=o.scene,this.camera=new zi(40,1,.1,200),this.cameraTarget=new H(0,2.1,0),this.camera.position.set(6.6,4.1,9.5),this.camera.lookAt(this.cameraTarget),this.viewSpan=null,this.work=Rn();try{this.buildSelectedScene(o),this.apply(i),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.onVisibility=()=>{this.visible=!document.hidden,this.pacer.reset(),this.sampleStart=0,this.sampleFrames=0,this.visible?this.running?this.schedule():this.renderStill():this.cancelScheduled(),this.syncPhotoPlayback()},document.addEventListener("visibilitychange",this.onVisibility),this.onContextLost=r=>{r.preventDefault(),this.wasRunning=this.running,this.running=!1,this.cancelScheduled(),t("Le contexte graphique a été perdu.")},this.onContextRestored=()=>{this.disposed||(this.renderer.shadowMap.needsUpdate=!0,this.resize(!0),this.running=this.wasRunning??!0,this.pacer.reset(),this.running?this.schedule():this.renderStill())},e.addEventListener("webglcontextlost",this.onContextLost),e.addEventListener("webglcontextrestored",this.onContextRestored),this.resize(),this.schedule()}catch(r){throw this.dispose(),r}}buildKey(e){const o=si(e),t=["forest","night","cabin"].includes(o)?e.treeQuality:e.treeQuality==="low"&&_s(e)?"lite":"";return[e.scene,e.scene==="photo"?e.photoIndex:"",e.textureQuality,t].join("|")}buildSelectedScene(e){this.textures=new un(e.textureQuality,{onLoad:()=>{this.renderer.shadowMap.needsUpdate=!0,this.running||(clearTimeout(this.stillTimer),this.stillTimer=setTimeout(()=>this.renderStill(),200))},onError:this.onError}),this.builtKey=this.buildKey(e),this.builtQuality={textureQuality:e.textureQuality,treeQuality:e.treeQuality},(this.textureManifests??=new Map).set(this.builtKey,{requests:this.textures.requests,size:this.textures.size}),this.sceneKind=si(e),this.needsWarmup=!0;const o={textures:this.textures,quality:e.treeQuality,settings:e,seed:e.scene==="photo"?e.photoIndex+1:0,hiddenBase:(this.sceneDataOverride??Gs(e))?.hiddenBase??[]};if(this.sceneKind==="forest")this.forest=Bi(this.scene,o),this.moon=this.forest.moonlight;else if(this.sceneKind==="night")this.forest=zl(this.scene,o),this.moon=this.forest.moonlight;else if(this.sceneKind==="tree")this.treeScene=hn(this.scene,e.treeQuality,o),this.moon=this.treeScene.keyLight;else if(this.sceneKind==="empty")this.studio=dn(this.scene,o),this.moon=this.studio.moon;else{const a=this.sceneKind==="cabin";this.fireplace=cc(this.scene,{...o,cabin:a}),this.work.clear();const i=this.fireplace.prepareHearth;if(i)for(const r of Fn)this.work.push(()=>i(r));Object.assign(this,{fire:this.fireplace.fire,fireMaterial:this.fireplace.fireMaterial,fireLight:this.fireplace.fireLight,burningLogs:this.fireplace.burningLogs,emberMaterial:this.fireplace.emberMaterial,roomDetails:this.fireplace.roomDetails,cabin:this.fireplace.cabin,moon:this.fireplace.moon})}const t=Cs(e);t&&(this.reference=Nc(this.scene,this.textures,t,{quality:e.treeQuality,fireplace:this.fireplace})),e.treeQuality==="low"&&!this.editing&&this.scene.traverse(a=>{a.name==="life-distant-cabin"&&!a.isInstancedMesh&&!a.userData.mergedStatic&&(a.userData.mergedStatic=!0,cu(a))}),this.createOverlay(e),this.createSnow()}createOverlay(e,o=this.sceneDataOverride??Gs(e)){this.overlay?.dispose(),this.overlay=o||this.editing?fn(this.scene,{textures:this.textures,settings:e,data:o,editor:!!this.editing,onError:this.onError,onLoad:()=>{this.renderer.shadowMap.needsUpdate=!0,this.running||this.renderStill()}}):null}applySceneCamera(e,o){const t=this.overlay?.data?.camera;if(this.camera.fov=t?.fov??40,this.camera.updateProjectionMatrix(),!t)return;const[a,i,r]=t.position,[n,l,c]=t.target,u=a-n,d=r-c;this.setCamera(n+u*Math.cos(o)+d*Math.sin(o),i,c+d*Math.cos(o)-u*Math.sin(o),n,l,c)}snowKind(){return this.sceneKind==="empty"?"forest":this.sceneKind}updateEnvironment(e){const o=!mu.has(this.sceneKind),t=o?`sky:${e.skyMood}`:this.sceneKind==="cabin"?"interior:closed":"interior:window";this.envMood!==t&&(this.envTarget?.dispose(),this.envTarget=o?pn(this.renderer,e.skyMood):mn(this.renderer,{window:this.sceneKind!=="cabin"}),this.envMood=t),this.scene.environment=this.envTarget.texture,this.scene.environmentIntensity=e.envIntensity*(o?.6:.35)}createSnow(){this.snowPositions=new Float32Array,this.snowSpeeds=new Float32Array,this.snowSizes=new Float32Array,this.snowPhases=new Float32Array,this.snowGeometry=this.snowGeometryFor(),this.snowState={fall:0,drift:0},this.snowFieldKey=null,this.snow=new Ls(this.snowGeometry,qn()),this.snow.name="falling-snow",this.snow.frustumCulled=!1,this.scene.add(this.snow)}snowGeometryFor(){const e=new Qt;return e.setAttribute("position",new it(this.snowPositions,3)),e.setAttribute("flakeSize",new it(this.snowSizes,1)),e.setAttribute("phase",new it(this.snowPhases,1)),e.setAttribute("speed",new it(this.snowSpeeds,1)),e}updateSnowField(){const e=this.snow.material.uniforms,o=ua(this.sceneKind);e.domain.value.set(o.minX,o.maxX-o.minX,o.minZ,o.maxZ-o.minZ),e.heights.value.set(o.top,o.bottom);const t=this.snowKind(),a=t==="forest"||t==="night",i=this.fallingSnowEnabled()&&(a||this.snowObstacles.length>0);if(e.useField.value=i?1:0,!i)return;const r=Vn(this.sceneKind,this.snowObstacles);if(r===this.snowFieldKey)return;this.snowFieldKey=r,this.snowField=Wn(this.sceneKind,this.snowObstacles);const n=e.field.value;e.field.value=Yn(this.snowField),n.dispose()}setSnowDensity(e){this.snowGeometry.setDrawRange(0,Math.min(this.snowSpeeds.length,this.snowCount(e)))}snowCount(e){return Math.round(e*Bn*Ss(this.settings).density)}apply(e){const o=(this.sceneDataOverride??Gs(e))?.settings;o&&Object.keys(o).length&&(e={...e,...o});let t=Do(e);this.requested=e;const a=this.deferRebuild(t);a&&(t=Do({...e,...a}));const i=this.settings,r=!this.settings||["scene","photoIndex","scale","particles","fps","automatic"].some(h=>t[h]!==this.settings[h]),n=this.settings&&this.adaptive&&["scale","particles","fps","automatic"].every(h=>t[h]===this.settings[h])?this.adaptive:null;(t.scene!==this.sceneId||this.buildKey(t)!==this.builtKey)&&(this.retainPrograms(),this.disposeScene(),this.scene=new As,this.sceneId=t.scene,this.buildSelectedScene(t),this.overlayLights=!1,this.prefetch&&(this.prefetch=null,Ws())),this.settings=t,(r||!this.adaptive)&&(this.adaptive=n?{...n,slowSamples:0,fastSamples:0}:{scale:t.scale,particles:t.particles,fps:t.fps,slowSamples:0,fastSamples:0},this.sampleStart=0,this.sampleFrames=0,this.measuredFps=null),this.renderer.shadowMap.enabled=t.shadows,this.applyShadows(t),this.updateEnvironment(t);const l=Gt.degToRad(t.cameraAngle);if(this.fireplace){this.applyFireplace(t);const h=this.sceneKind==="cabin";h&&this.cabin.applySettings(t),(this.cabin||this.fireplace.view)?.setTreesVisible(t.landscapeTrees);const p=(h?0:Math.atan2(6.6,9.5))+l,g=h?10.5:9.5;this.setCamera(Math.sin(p)*g,3.6,-2.1+Math.cos(p)*g,0,1.9,-2.1)}else this.forest?(this.forest.setTreesVisible(t.landscapeTrees),this.forest.applySettings(t),this.forest.aurora.visible=t.aurora,this.forest.stars.visible=t.stars&&t.skyMood==="night",this.forest.clouds&&(this.forest.clouds.visible=t.clouds),this.forest.fog.density=t.fogDensity,this.scene.fog=t.fog?this.forest.fog:null,this.forest.animateTrees(this.time,t.treeMotion?t.wind:0),this.setCamera(Math.sin(l)*8,2.6,Math.cos(l)*8,0,2.9,-8)):this.treeScene&&(this.treeScene.applyDecor(t),this.treeScene.decorated.apply(t),this.treeScene.view?.setTreesVisible(t.landscapeTrees),this.treeScene.gifts.visible=t.treeGifts,this.treeScene.animate(this.time,t.lightAnimation,1),this.setCamera(Math.sin(l)*7.2,2.6,Math.cos(l)*7.2+.3,0,1.9,0));const c=Cs(t);if(c){const[h,p,g,m,C,b]=c.camera,M=h-m,y=g-b;this.setCamera(m+M*Math.cos(l)+y*Math.sin(l),p,b+y*Math.cos(l)-M*Math.sin(l),m,C,b),this.reference.apply(t),this.reference.animate(this.time,t)}this.studio&&this.setCamera(Math.sin(l)*8,3.2,Math.cos(l)*8,0,1.2,0),this.applySceneCamera(t,l),this.overlay?.apply(t),this.personalizer??=Zc(),this.personalizer.apply(this.scene,t,()=>{this.renderer.shadowMap.needsUpdate=!0,this.running||this.renderStill()}),this.applyLite(t),this.post.apply(this.scene,this.camera,t),this.post.setFocus(this.camera.position.distanceTo(this.cameraTarget)),this.renderer.shadowMap.autoUpdate=!!this.forest&&t.landscapeTrees&&t.treeMotion&&t.wind!==0,this.renderer.shadowMap.needsUpdate=!0;const u=Ss(t);this.snow.material.uniforms.sizeScale.value=t.snowSize*u.size,this.snow.material.uniforms.swayScale.value=u.sway,this.snow.material.uniforms.snowTint.value.set(u.color),this.snow.material.uniforms.flakeStyle.value={flakes:0,powder:1,crystals:2}[t.flakeModel];const d=this.cabin?.outside||this.moon,f=this.snow.material.uniforms;d&&f.snowLight.value.copy(d.color).multiplyScalar(.25+Math.min(d.intensity,2)*.28),f.fogDensity.value=this.scene.fog?.density??0,this.scene.fog&&f.fogColor.value.copy(this.scene.fog.color),this.snow.visible=this.fallingSnowEnabled(),this.resizeSnow(this.fallingSnowEnabled()?this.snowCount(t.particles):0),this.setSnowDensity(this.adaptive.particles),this.snowObstacles=[...this.forest?.snowObstacles??[],...this.reference?.snowObstacles??[]],this.updateSnowField(),this.updateSnowAccumulation(),this.snowDepthAt=this.time,this.updateSnowMotion(0),this.snow.material.uniforms.focusDistance.value=Math.max(1,this.camera.position.distanceTo(this.cameraTarget)),this.resize(!0),i&&i.shadows!==t.shadows&&(this.needsWarmup=!0),i&&pu.some(h=>i[h]!==t[h])&&(this.needsWarmup=!0),this.needsWarmup&&this.warmup(),this.updatePhotographic(e),this.reportStats(),this.schedule()}deferRebuild(e){const o=this.builtQuality,t=this.buildKey(e);if(!o||!this.textures||t===this.builtKey||this.editing||this.baking||this.disposed||!vn()||this.buildKey({...e,...o})!==this.builtKey)return this.prefetch&&(this.prefetch=null,Ws()),null;if(this.prefetch?.key!==t){this.prefetch&&Ws();const a=this.textureManifests.get(t),i=a?oa(a.requests,a.size,e.textureQuality,!0):oa(this.textures.requests,this.textures.size,e.textureQuality),r=this.prefetch={key:t,ready:!1};Ri(i).catch(()=>{}).then(()=>{if(!(this.prefetch!==r||this.disposed)){r.ready=!0;try{this.apply(this.requested)}catch(n){this.onError?.(String(n?.message||n))}}})}return this.prefetch.ready?null:o}warmup(){this.needsWarmup=!1;const e=this.warmToken=(this.warmToken||0)+1,o=this.renderer,t=o.getRenderTarget();let a;try{o.setRenderTarget(this.post.composer?.renderTarget1??null),a=[...o.compile(this.scene,this.camera)].map(c=>o.properties.get(c).currentProgram).filter(Boolean)}catch{return}finally{o.setRenderTarget(t)}this.warming=!0;const i=performance.now(),r=new Set(this.textures?.items);this.scene.traverse(c=>{for(const u of[c.material].flat())if(u){for(const d of Object.values(u))d?.isTexture&&r.add(d);for(const d of Object.values(u.uniforms??{}))d?.value?.isTexture&&r.add(d.value)}});const n=[...r].filter(c=>c.version>0&&!c.isRenderTargetTexture&&!c.isDepthTexture&&!c.isFramebufferTexture&&!c.isCubeTexture&&!c.isData3DTexture&&!c.isDataArrayTexture),l=()=>{if(e!==this.warmToken||this.disposed)return;const c=performance.now();for(;n.length&&performance.now()-c<6;){const u=n.pop();o.properties.get(u).__version!==u.version&&o.initTexture(u)}if(!n.length&&a.every(u=>u.isReady())||performance.now()-i>8e3){this.warming=!1,this.running||this.renderStill();return}this.warmTimer=setTimeout(l,16)};l()}setCamera(e,o,t,a,i,r){this.freeCamera||(this.camera.position.set(e,o,t),this.cameraTarget.set(a,i,r),this.camera.lookAt(this.cameraTarget))}applyShadows(e){const o=fu[e.shadowQuality];this.scene.traverse(t=>{if(!t.isLight||!t.shadow)return;const a=t.name==="fire-light"?Math.min(1024,Math.max(512,o)):t.isPointLight?o/2:o;t.shadow.mapSize.x!==a&&(t.shadow.mapSize.set(a,a),t.shadow.map?.dispose(),t.shadow.map=null),!e.shadows&&t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)})}applyLite(e){const o=_s(e);let t=!1;this.scene.traverse(a=>{if(!a.isPointLight)return;const i=o&&(a.userData.liteSkip||a.name.startsWith("candle-light"));i&&a.visible?(a.userData.liteHidden=!0,a.visible=!1,t=!0):!i&&a.userData.liteHidden&&(a.userData.liteHidden=!1,a.visible=!0,t=!0)}),t&&this.lite!==void 0&&this.lite!==o&&(this.needsWarmup=!0),this.lite=o}applyFireplace(e){this.fireplace.settings=e,this.fireplace.applyDecor(e);const o=e.hearthModel!=="none"&&e.fire&&Cs(e)?.hearth!==!1;this.fire.visible=o,o?(this.fireSimulation?this.fireSimulation.setQuality(e.fireQuality):this.fireSimulation=new Jn(this.renderer,e.fireQuality),this.fireMaterial.uniforms.fluid.value=this.fireSimulation.texture):this.fireSimulation&&(this.fireSimulation.dispose(),this.fireSimulation=null,this.fireMaterial.uniforms.fluid.value=null),o&&e.embers?(!this.embers||this.embers.quality!==e.fireQuality)&&(this.embers?.dispose(),this.embers=new ol(e.fireQuality),this.scene.add(this.embers.points)):this.embers&&(this.embers.dispose(),this.embers=null);const t=this.fireMaterial.uniforms;t.steps.value=_s(e)&&e.fireQuality==="low"?8:{low:12,medium:20,high:32}[e.fireQuality],t.smokeEnabled.value=e.smoke?1:0,t.strength.value=e.fireStrength*this.combustion,t.wind.value=e.wind,t.temperature.value=e.fireColor;const a=t.flameShape.value;e.flameModel==="low"?a.set(.52,1.18,.66):e.flameModel==="lively"?a.set(1.14,.72,1.45):a.set(1,1,1);const i=St(e,"flameModel"),r=this.fire.userData.baseBox??={scaleY:this.fire.scale.y,y:this.fire.position.y},n=Math.max(1,i.height);this.fire.scale.y=r.scaleY*n,this.fire.position.y=r.y+r.scaleY*(n-1)/2,a.set(a.x*i.height/n,a.y*i.width,a.z*i.speed),t.flameSpread.value=i.width,t.flameTint.value.set(i.color),t.flameIntensity.value=i.intensity,this.fireLight.color.setRGB(1,.42+.14*e.fireColor,.14+.16*Math.max(0,e.fireColor)).multiply(t.flameTint.value),this.fireLight.visible=o,this.fireLight.castShadow=o&&e.shadows,this.fireplace.tree.apply(e),this.fireplace.gifts.visible=e.treeGifts,this.fireplace.animateDecorations(this.time,e.lightAnimation,e.lights?1:0),this.updateFireLighting()}updateFireLighting(){const e=this.settings,o=this.fire.visible?1:0;this.fireLight.intensity=o*this.fireIntensity()*e.fireStrength*St(e,"flameModel").intensity,this.emberMaterial.emissiveIntensity=o*e.fireStrength*this.combustion*1.6,this.burningLogs.glow.emissiveIntensity=o*e.fireStrength*this.combustion*4}setViewSpan(e){const o=e??null;JSON.stringify(o)!==JSON.stringify(this.viewSpan)&&(this.viewSpan=o,this.resize(!0))}fitCamera(e){const o=this.viewSpan;o?(this.camera.aspect=o.aspect,this.camera.setViewOffset(o.fullWidth,o.fullHeight,o.x,o.y,o.width,o.height)):(this.camera.aspect=e,this.camera.clearViewOffset()),this.camera.updateProjectionMatrix()}resize(e=!1){if(this.baking)return;const o=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!o||!t)return;const a=Math.min(window.devicePixelRatio||1,qi()?1.5:2)*this.adaptive.scale,i=(this.settings.maxPixels||8.3)*1e6,r=Math.max(.1,Math.min(a,Math.sqrt(i/(o*t)))),n=o!==this.renderWidth||t!==this.renderHeight||r!==this.renderRatio;(e||n)&&(this.renderWidth=o,this.renderHeight=t,this.renderRatio=r,(n||this.renderer.getPixelRatio()!==r)&&(this.renderer.setPixelRatio(r),this.renderer.setSize(o,t,!1)),this.post.setSize(o,t,r),this.fitCamera(o/t)),this.snow.material.uniforms.viewportHeight.value=this.canvas.height,this.snow.material.uniforms.pixelRatio.value=r,this.running||this.renderStill()}render(){if(this.photo.state==="ready"&&this.renderer.getRenderTarget()===null){this.releaseRetained(),this.drawPhoto(this.renderer,this.canvas.width,this.canvas.height);return}this.renderFrame(),this.afterRender?.(this.renderer,this.camera)}drawPhoto(e,o,t){this.photo.player.render(e,o,t),Ba(this.settings)&&this.renderPersonalOverlay(e)}renderPersonalOverlay(e){const o=this.personalizer?.overlayObjects()??[];if(!o.length||e.getRenderTarget()!==null)return;for(const n of o)n.traverse(l=>l.layers.enable(1));this.overlayLights||(this.scene.traverse(n=>{n.isLight&&n.layers.enable(1)}),this.overlayLights=!0);const{background:t,fog:a}=this.scene,i=e.autoClear,r=this.camera.layers.mask;this.scene.background=null,this.scene.fog=null,this.camera.layers.set(1),e.autoClear=!1,e.clearDepth();try{e.render(this.scene,this.camera)}finally{e.autoClear=i,this.camera.layers.mask=r,this.scene.background=t,this.scene.fog=a}}renderFrame(){this.fire&&(this.fire.updateWorldMatrix(!0,!1),this.fireMaterial.uniforms.localCamera.value.copy(this.camera.position),this.fire.worldToLocal(this.fireMaterial.uniforms.localCamera.value)),this.renderer.getRenderTarget()!==null||!this.post.composer?this.renderer.render(this.scene,this.camera):this.post.render(this.time),this.releaseRetained()}resizeSnow(e){if(e===this.snowSpeeds.length)return;const o=Hn(e,this.snowPositions,this.snowSpeeds,this.snowKind(),this.snowSizes,this.snowPhases);this.snowPositions=o.positions,this.snowSpeeds=o.speeds,this.snowSizes=o.sizes,this.snowPhases=o.phases;const t=this.snowGeometryFor(),a=this.snowGeometry;this.snowGeometry=t,this.snow.geometry=t,a.dispose()}fireIntensity(){return 16*this.combustion}fallingSnowEnabled(){return this.sceneKind!=="tree"&&this.settings.snow}reportStats(){const e=this.snowPositions.byteLength+this.snowSpeeds.byteLength+this.snowSizes.byteLength+this.snowPhases.byteLength,o=this.fireSimulation?.targets.reduce((t,a)=>t+a.width*a.height*4*this.fireSimulation.bytesPerChannel,0)||0;this.onStats({fps:this.measuredFps,scale:this.adaptive.scale,particles:this.fallingSnowEnabled()?this.adaptive.particles:0,snowBytes:e,firePixelBytes:o,treeBytes:(this.treeScene?.branchMatrixBytes??0)+(this.fireplace?.tree.branchMatrixBytes??0)+(this.reference?.branchMatrixBytes??0),passes:this.post.passCount,photo:{state:this.photo.state,progress:this.photo.progress,eta:this.photo.eta??null,source:this.photo.source,width:this.photo.player?.manifest.width??null,height:this.photo.player?.manifest.height??null,exact:this.photo.exact,variant:this.photo.variant,error:this.photo.error??null,reason:this.photo.reason??null,hybrid:this.photo.state==="ready"&&Ba(this.settings)}})}schedule(){this.photo.state!=="ready"&&(!this.running||!this.visible||this.frame||(this.frame=requestAnimationFrame(this.onFrame??=e=>this.tick(e))))}cancelScheduled(){this.frame&&cancelAnimationFrame(this.frame),this.timer&&clearTimeout(this.timer),this.frame=0,this.timer=0}tick(e){if(this.frame=0,!this.running||!this.visible)return;const o=this.pacer.frame(e,this.adaptive.fps);if(o>0){if(this.photo.state==="ready")return;if(this.advance(o),this.warming||this.render(),this.work.size&&this.work.run(),this.sampleStart||(this.sampleStart=e),this.sampleFrames++,e-this.sampleStart>=(this.settings.automatic?3e3:5e3)){const t=this.sampleFrames*1e3/(e-this.sampleStart);this.settings.automatic&&(this.adaptive=An(this.adaptive,t,this.pacer.targetFps(this.adaptive.fps),{...this.settings,snow:this.fallingSnowEnabled()}),this.setSnowDensity(this.adaptive.particles),this.resize()),this.measuredFps=t,this.reportStats(),this.sampleStart=e,this.sampleFrames=0}}this.schedule()}advance(e){this.time+=e,this.fireplace?(this.animateFireplace(e),this.cabin&&(this.cabin.sky.material.uniforms.time.value=this.time)):this.forest?(this.forest.auroraMaterial.uniforms.time.value=this.time,this.forest.starMaterial.uniforms.time.value=this.time,this.forest.sky.material.uniforms.time.value=this.time,this.forest.clouds?.visible&&(this.forest.cloudMaterial.uniforms.time.value=this.time),this.forest.animateTrees(this.time,this.settings.treeMotion?this.settings.wind:0)):this.treeScene&&this.settings.lights&&this.treeScene.animate(this.time,this.settings.lightAnimation,1),this.reference?.animate(this.time,this.settings),this.overlay?.animate(this.time,this.settings),this.fallingSnowEnabled()&&this.updateSnowMotion(e),(this.time-(this.snowDepthAt??-1/0)>=1||this.time<(this.snowDepthAt??0))&&(this.snowDepthAt=this.time,this.updateSnowAccumulation())}updateSnowAccumulation(){const e=this.settings;gn(this.time,this.baking?"off":e.snowAccumulation,e.snowDepthMax,e.snowDepthDebug);const o=this.snowKind(),t=o==="forest"||o==="night";this.snow.material.uniforms.fieldRise.value=t?xn($s.snowThickness.value):0}updateSnowMotion(e){const o=this.snow.material.uniforms,t=this.settings,a=t.snowSpeed*Ss(t).fallSpeed;this.snowState.fall+=e*a;const i=t.wind*.3*Ss(t).drift;this.snowState.drift+=e*i,this.snowState.fall>1e4&&(this.snowState.fall%=1e4),Math.abs(this.snowState.drift)>1e4&&(this.snowState.drift%=1e4),o.fall.value=this.snowState.fall,o.drift.value=this.snowState.drift,o.time.value=this.time%3600,o.fallRate.value=a,o.driftRate.value=i,o.shutter.value=this.baking?0:Math.min(e,1/20)*.5}animateFireplace(e){if(this.combustion=wn(this.time),this.fireMaterial.uniforms.time.value=this.time,this.fireMaterial.uniforms.loopPeriod.value=this.baking&&this.bakeLoopSeconds||0,this.fireMaterial.uniforms.strength.value=this.settings.fireStrength*this.combustion,this.fireSimulation&&(this.fireSimulation.step(e,this.time,this.settings.fireStrength*this.combustion,this.settings.wind,!this.baking,!!this.lite),this.fireMaterial.uniforms.fluid.value=this.fireSimulation.texture),this.embers?.update(e,this.settings.fireStrength*this.combustion,this.settings.wind),this.updateFireLighting(),Wa(this.emberMaterial,this.time),Wa(this.burningLogs?.glow,this.time),this.settings.lights&&this.fireplace.animateDecorations(this.time,this.settings.lightAnimation,1),this.fireplace?.cocoa?.userData.setSteam?.(this.baking?1:bn(this.settings.cocoaSteam)),this.settings.candles){this.roomDetails.candleFlames.forEach((t,a)=>{const i=.9+.06*Math.sin(this.time*(7.3+a*1.37)+a*2)+.04*Math.sin(this.time*(17.1+a*2.3));t.scale.set(.92+.08*i,i,.92+.08*i),t.rotation.z=.04*Math.sin(this.time*(2.1+a*.4))+this.settings.wind*.08,this.roomDetails.candleLights[a].intensity=.18*i});const o=performance.now();o-(this.candleBurnAt??-1/0)>=1e3&&(this.candleBurnAt=o,this.roomDetails.setCandleBurn?.(this.settings.candleBurn&&!this.baking?lc(new Date):1))}}renderStill(){if(!(this.disposed||this.running||this.baking))try{this.render()}catch(e){console.error(e)}}setRunning(e){this.running,this.running=e,this.pacer.reset(),this.sampleStart=0,this.sampleFrames=0,e||(this.cancelScheduled(),this.renderStill()),this.syncPhotoPlayback(),this.schedule()}syncPhotoPlayback(){const e=this.photo.state==="ready"?this.photo.player:null;e&&(this.running&&this.visible?e.play():e.pause())}stop(){this.setRunning(!1)}disposeScene(){this.work?.clear(),this.overlay?.dispose(),this.overlay=null,this.studio=null,this.cabin?.dispose(),this.cabin=null,this.forest?.dispose?.(),this.fireplace?.dispose?.(),this.treeScene?.dispose?.(),this.reference?.dispose(),this.reference=null,this.embers?.dispose(),this.embers=null,this.retire(this.fireSimulation),this.fireSimulation=null,this.retire(this.snow?.material.uniforms.field.value);const e=new Set,o=new Set;this.scene.traverse(i=>{i.geometry&&e.add(i.geometry),i.material&&(Array.isArray(i.material)?i.material:[i.material]).forEach(r=>o.add(r)),i.isInstancedMesh&&i.dispose(),i.isLight&&i.shadow&&i.shadow.dispose()});const t=new Set,a=i=>{i?.isTexture&&t.add(i)};o.forEach(i=>{for(const r in i)a(i[r]);if(i.uniforms)for(const r in i.uniforms)a(i.uniforms[r]?.value)}),a(this.scene.background),e.forEach(i=>i.dispose()),o.forEach(i=>this.retire(i)),t.forEach(i=>{i!==this.envTarget?.texture&&this.retire(i)}),this.textures?.dispose(),this.textures=null,this.scene.environment=null,this.scene.clear(),this.fire=null,this.fireMaterial=null,this.forest=null,this.treeScene=null,this.moon=null,this.fireplace=null,this.roomDetails=null,this.fireLight=null,this.emberMaterial=null,this.burningLogs=null,this.snow=null,this.snowGeometry=null,this.snowPositions=null,this.snowSpeeds=null,this.snowSizes=null,this.snowPhases=null,this.snowObstacles=null,this.snowField=null,this.snowFieldKey=null,this.snowState=null}retainPrograms(){this.retained??={programs:new Set,resources:[]};for(const e of this.renderer.info.programs??[])this.retained.programs.has(e)||(e.usedTimes++,this.retained.programs.add(e))}retire(e){e&&(this.retained?this.retained.resources.push(e):e.dispose())}releaseRetained(){const e=this.retained;if(!e)return;this.retained=null,e.resources.forEach(t=>t.dispose());const o=this.renderer.info.programs;for(const t of e.programs){if(--t.usedTimes>0)continue;const a=o.indexOf(t);a>=0&&(o[a]=o[o.length-1],o.pop()),t.destroy()}}updatePhotographic(e){if(e.renderMode!=="photographic"||this.photoDisabled){this.stopPhoto();return}const o=yn(Ia(e));if(this.photo.key===o&&this.photo.state!=="error")return;this.stopPhoto();const t=++this.photo.token;Object.assign(this.photo,{state:"loading",key:o,progress:0,source:null,error:null,loadStart:null,eta:null,reason:null}),this.loadPhotographic(t,Ia(e)).catch(a=>{t===this.photo.token&&(Object.assign(this.photo,{state:"error",error:String(a?.message||a)}),this.reportStats(),this.schedule(),this.running||this.renderStill())})}async loadPhotographic(e,o){const t=()=>e===this.photo.token&&!this.disposed,a=await Mn(o);if(!t())return;if(a&&!a.exact){Object.assign(this.photo,{state:"unavailable",source:null,reason:"custom"}),this.reportStats(),this.schedule();return}if(!a){Object.assign(this.photo,{state:"unavailable",source:null,reason:"none"}),this.reportStats(),this.schedule();return}const i=new Hc(a,{onFrame:()=>{this.photo.player===i&&this.visible&&this.render()},onProgress:(r,n,l)=>{if(!t())return;const c=performance.now();this.photo.loadStart??=c;const u=(c-this.photo.loadStart)/1e3;Object.assign(this.photo,{progress:r,eta:r>.03&&r<1?Math.max(1,Math.round(u*(1-r)/r)):null}),this.reportStats()}});try{await i.ready()}catch(r){throw i.dispose(),Sn(a),r}if(!t()){i.dispose();return}this.cancelScheduled(),Object.assign(this.photo,{state:"ready",player:i,source:a.source,exact:a.exact,variant:a.variant,progress:1}),this.reportStats(),this.render(),this.syncPhotoPlayback()}cancelPhotoLoad(){this.photo.state==="loading"&&(this.photo.token++,this.photo.player?.dispose(),Object.assign(this.photo,{state:"unavailable",source:null,player:null,reason:"cancelled",progress:0,eta:null}),this.reportStats(),this.schedule(),this.running||this.renderStill())}stopPhoto(){const e=this.photo.state==="ready";this.photo.token++,this.photo.player?.dispose(),Object.assign(this.photo,{state:"off",key:null,progress:0,source:null,player:null,error:null,exact:!0,variant:null}),e&&this.schedule()}corruptedFraction(){if(this.disposed||this.baking)return 0;const e=this.renderer,o=e.getContext(),t=o.drawingBufferWidth,a=Math.max(1,Math.floor(o.drawingBufferHeight*.12));this.photo.state==="ready"?this.drawPhoto(e,o.drawingBufferWidth,o.drawingBufferHeight):this.renderFrame();const i=new Uint8Array(t*a*4);o.readPixels(0,0,t,a,o.RGBA,o.UNSIGNED_BYTE,i);let r=0,n=0;for(let l=0;l<i.length;l+=28){n++;const c=i[l],u=i[l+1],d=i[l+2];u>60&&c<u*.45&&d<u*.4&&r++}return n?r/n:0}async repairTargets(e=0){if(!(this.disposed||this.baking)){if(this.photo.state==="ready"){e===0?this.photo.player.resync():e===1?await this.photo.player.useBlob():(this.photoDisabled=!0,this.stopPhoto(),this.renderStill());return}this.post.disposePasses(),this.post.apply(this.scene,this.camera,this.settings),this.post.setFocus(this.camera.position.distanceTo(this.cameraTarget)),this.resize(!0),this.renderer.shadowMap.needsUpdate=!0,this.running||this.renderStill()}}async captureStill(e=.92){if(this.disposed||this.baking||(await this.textures?.ready?.(),this.disposed||this.baking||this.warming))return null;const o=this.renderer,t=o.getContext(),a=t.drawingBufferWidth,i=t.drawingBufferHeight;this.photo.state==="ready"?this.drawPhoto(o,a,i):this.renderFrame();const r=new Uint8Array(a*i*4);t.readPixels(0,0,a,i,t.RGBA,t.UNSIGNED_BYTE,r);let n=0,l=0;for(let p=0;p<r.length;p+=844)n+=r[p]+r[p+1]+r[p+2],l+=3;if(n/l<4)return null;const c=()=>typeof OffscreenCanvas<"u"?new OffscreenCanvas(a,i):Object.assign(document.createElement("canvas"),{width:a,height:i}),u=c();u.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(r.buffer),a,i),0,0);const d=c(),f=d.getContext("2d");f.fillStyle="#000",f.fillRect(0,0,a,i),f.translate(0,i),f.scale(1,-1),f.drawImage(u,0,0);const h=d.convertToBlob?await d.convertToBlob({type:"image/jpeg",quality:e}):await new Promise(p=>d.toBlob(p,"image/jpeg",e));return this.running||this.renderStill(),await new Promise((p,g)=>{const m=new FileReader;m.onload=()=>p(m.result),m.onerror=()=>g(m.error),m.readAsDataURL(h)})}beginBake(e,o,t=0){return this.baking=!0,this.bakeLoopSeconds=t,this.bakeId=(this.bakeId||0)+1,this.renderRatio=null,this.renderer.setPixelRatio(1),this.renderer.setSize(e,o,!1),this.post.setSize(e,o,1),this.camera.aspect=e/o,this.camera.updateProjectionMatrix(),this.snow.material.uniforms.viewportHeight.value=o,this.renderer.shadowMap.needsUpdate=!0,this.bakeId}endBake(e){e===this.bakeId&&(this.baking=!1,this.disposed||this.resize(!0))}dispose(){this.disposed=!0,clearTimeout(this.warmTimer),this.stopPhoto(),this.running=!1,this.cancelScheduled(),clearTimeout(this.stillTimer),this.resizeObserver?.disconnect(),this.onVisibility&&document.removeEventListener("visibilitychange",this.onVisibility),this.onContextLost&&this.canvas.removeEventListener("webglcontextlost",this.onContextLost),this.onContextRestored&&this.canvas.removeEventListener("webglcontextrestored",this.onContextRestored),this.disposeScene(),this.releaseRetained(),this.envTarget?.dispose(),this.envTarget=null,this.envMood=null,this.post.dispose(),Tn(this.renderer),this.renderer.dispose()}}const ri="winterlight-ambient-style",vu=`
@keyframes wl-drift {
  0%   { transform: scale(1.06) translate(-1.2%, .6%); }
  25%  { transform: scale(1.09) translate(.8%, -.4%); }
  50%  { transform: scale(1.07) translate(1.4%, .8%); }
  75%  { transform: scale(1.1) translate(-.6%, -.8%); }
  100% { transform: scale(1.06) translate(-1.2%, .6%); }
}
.wl-drift { animation: wl-drift 160s ease-in-out infinite; transform-origin: 50% 55%; will-change: transform; }
@media (prefers-reduced-motion: reduce) { .wl-drift { animation: none; transform: scale(1.02); } }
.wl-clock { position: absolute; z-index: 2; pointer-events: none; color: rgba(255, 248, 236, .78);
  font: 300 clamp(28px, 4.2vw, 72px)/1 "Cormorant Garamond", Georgia, serif; letter-spacing: .02em;
  font-variant-numeric: lining-nums tabular-nums; text-shadow: 0 2px 18px rgba(0, 0, 0, .55); transition: left 4s ease, top 4s ease, opacity 1.2s ease; }
.wl-clock small { display: block; margin-top: .35em; font: 400 clamp(11px, 1vw, 16px)/1.2 Inter, system-ui, sans-serif;
  letter-spacing: .08em; text-transform: uppercase; color: rgba(255, 248, 236, .6); }
`;function gu(){if(document.getElementById(ri))return;const s=document.createElement("style");s.id=ri,s.textContent=vu,document.head.append(s)}function Nu(s,e,{drift:o=!0,clock:t=!0,locale:a}={}){gu(),getComputedStyle(s).position==="static"&&(s.style.position="relative"),s.style.overflow="hidden";let r=null,n=0,l=0;const c=[[.06,.78],[.72,.78],[.06,.08],[.72,.08],[.39,.82]],u=()=>{if(!r)return;const f=new Date,h=f.toLocaleTimeString(a,{hour:"2-digit",minute:"2-digit"}),p=f.toLocaleDateString(a,{weekday:"long",day:"numeric",month:"long"});r.innerHTML=`${h}<small>${p}</small>`;const g=Math.floor(f.getTime()/6e4);if(g%2===0&&l!==g){l=g;const[m,C]=c[g/2%c.length];r.style.left=`${(m+Math.sin(g)*.015)*100}%`,r.style.top=`${(C+Math.cos(g)*.015)*100}%`}},d={set({drift:f=o,clock:h=t}={}){o=f,t=h,e.classList.toggle("wl-drift",!!o),t&&!r?(r=document.createElement("div"),r.className="wl-clock",r.setAttribute("aria-hidden","true"),r.style.left="6%",r.style.top="78%",s.append(r),u(),n=setInterval(u,1e4)):!t&&r&&(clearInterval(n),r.remove(),r=null)},dispose(){clearInterval(n),r?.remove(),r=null,e.classList.remove("wl-drift")}};return d.set(),d}const xu=5,wu=10,bu=3e4;function Bu(s,e,o={reasons:[],since:0},t=Date.now()){const a=new Set(o.reasons),i=[];if(!s)return{reasons:i,since:0};if(e.pauseOnFullscreen&&s.fullscreen&&i.push("fullscreen"),e.batteryMode==="pause"&&s.onBattery&&i.push("battery"),e.pauseOnHeat){const l=(c,u,d)=>c!=null&&c>=u-(a.has(d)?xu:0);l(s.gpuTemp,e.gpuTempLimit,"gpu-heat")&&i.push("gpu-heat"),l(s.cpuTemp,e.cpuTempLimit,"cpu-heat")&&i.push("cpu-heat"),s.thermal!=null&&s.thermal>=(a.has("thermal")?1:2)&&i.push("thermal")}e.pauseOnLoad&&s.cpuLoad!=null&&s.cpuLoad>=e.cpuLoadLimit-(a.has("cpu-load")?wu:0)&&i.push("cpu-load");const r=["gpu-heat","cpu-heat","thermal","cpu-load"];for(const l of o.reasons)r.includes(l)&&!i.includes(l)&&t-o.since<bu&&i.push(l);const n=i.length&&!o.reasons.length?t:i.length?o.since:0;return{reasons:i,since:n}}function Iu(s,e,o=0){let t={...s,fps:Math.min(s.fps,s.wallpaperFps),scale:s.scale*s.wallpaperScale};if(s.batteryMode==="economy"&&e?.onBattery){const a=zs.economy;t={...t,fps:Math.min(t.fps,a.fps),scale:Math.min(t.scale,a.scale),maxPixels:Math.min(t.maxPixels,a.maxPixels),particles:Math.min(t.particles,a.particles),bloom:!1,ao:!1,dof:!1,antialias:"off",shadowQuality:"low"}}return o>=1&&(t={...t,maxPixels:Math.min(t.maxPixels,2.1),ao:!1,dof:!1,antialias:t.antialias==="msaa"?"smaa":t.antialias}),o>=2&&(t={...t,textureQuality:"low",shadowQuality:"low",maxPixels:Math.min(t.maxPixels,1.2)}),o>=3&&(t={...t,particles:Math.min(t.particles,60),bloom:!1,maxPixels:Math.min(t.maxPixels,.7),scale:Math.min(t.scale,.6)}),t.scale=Math.max(.25,Math.min(1.5,t.scale)),t}const yu=3,Mu=8,Su=6e4,Tu=10*6e4,Cu=1024,Pu=2048,Hu=s=>s===Cu?Pu:s;function Gu(){const s={step:0,over:0,under:0,changedAt:-1/0,loweredAt:-1/0,locked:!1};return{get step(){return s.step},get locked(){return s.locked},observe(e,o,t=Date.now()){return e==null||!(o>0)||(e>o?(s.over++,s.under=0):e<o*.6?(s.under++,s.over=0):(s.over=0,s.under=0),t-s.changedAt<Su)||(s.over>=yu&&s.step<3?(t-s.loweredAt<Tu&&(s.locked=!0),s.step++,s.over=0,s.changedAt=t):!s.locked&&s.under>=Mu&&s.step>0&&(s.step--,s.under=0,s.changedAt=t,s.loweredAt=t)),s.step}}}const es={hourly:36e5,daily:864e5};function Au(s,e=16){return s.flatMap(o=>o==="photo"?Array.from({length:e},(t,a)=>({scene:o,photoIndex:a})):[{scene:o}])}function Wu(s,e,o=new Date,t=16){if(!es[e])return null;const a=Au(s,t);if(a.length<2)return null;const i=o.getTime()-o.getTimezoneOffset()*6e4,r=Math.floor(i/es[e]),n=Math.abs(Math.imul(r,2654435761)>>>0)%a.length;return a[n]}function Vu(s,e=new Date){if(!es[s])return null;const o=e.getTime()-e.getTimezoneOffset()*6e4;return es[s]-o%es[s]}export{Uu as E,Qc as L,Bu as a,Gu as b,Nu as c,Au as d,$o as e,zs as f,Wu as g,ku as h,_c as i,zu as j,Jc as k,Lu as l,Hu as m,Vu as n,Ru as o,Fu as p,Ou as q,Oc as r,tu as s,si as t,Cs as u,po as v,Iu as w,Eu as x};
