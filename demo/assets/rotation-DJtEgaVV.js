import{M as ue,f as ya,E as qa,g as oo,F as To,h as q,D as zt,R as Dt,P as Ss,i as Vt,j as Ro,k as vt,l as Gt,m as $e,n as at,V as H,o as tr,q as or,u as $s,w as ei,x as et,y as oe,z as We,A as zo,U as wt,N as po,G as ar,H as sr,I as Ma,J as ir,W as Et,L as Wt,K as Rt,O as ti,Q as st,T as Kt,X as Pa,Y as oi,Z as rr,_ as ai,$ as si,a0 as St,a1 as Ht,a2 as Ya,a3 as nr,a4 as pe,a5 as ao,a6 as Yt,a7 as to,a8 as Ot,a9 as ft,aa as uo,ab as lr,ac as ko,ad as jt,ae as ii,af as cr,ag as ri,ah as $a,ai as ni,aj as es,ak as ur,al as hr,am as Ts,an as dr,ao as Co,ap as yt,aq as Sa,ar as Po,as as Mt,at as Ta,au as li,av as Cs,aw as Ps,ax as ci,ay as So,az as fr,aA as _o,aB as mr,aC as ui,aD as fo,aE as Fa,aF as pr,aG as vr,aH as As,aI as Ka,a as Ao,aJ as na,aK as Na,aL as ts,aM as gr,aN as xr,aO as Ca,aP as Yo,aQ as wr,aR as br,aS as yr,aT as Mr,aU as Sr,aV as Zt,aW as Tr,aX as hi,aY as Cr,aZ as Pr,a_ as Ar,a$ as di,b0 as fi,b1 as Dr,b2 as zr,b3 as mi,b4 as kr,b5 as pi,b6 as vi,b7 as Nt,b8 as Lr,b9 as Er,ba as la,bb as ca,bc as Ds,bd as zs,be as Rr,bf as Or,bg as Fr,bh as gi,bi as xi,bj as Nr,bk as Ur,bl as Br,bm as Ir,bn as Hr,bo as wi,bp as bi,bq as yi,br as Mi,bs as Gr,bt as ks,bu as Si,bv as Wr,bw as jr,bx as Vr,by as Xr,bz as Ti,bA as qr,bB as Yr,bC as Ci,bD as Kr,d as os,bE as Zr,bF as Qr,bG as _r,bH as Ua,bI as Jr,bJ as $r,bK as en,bL as tn,bM as on,bN as Ba,bO as an,bP as Ls,bQ as sn,bR as rn,bS as nn,bT as ln,bU as cn,bV as un,bW as hn,bX as dn,bY as fn,bZ as mn,S as Za,b_ as pn,C as vn,b$ as gn}from"./scene-overlay-Dwq3XAD3.js";function xn(a,e,o,t){const s=e<o*.75?(a.slowSamples||0)+1:0,i=e>=o*.95?(a.fastSamples||0)+1:0,r={...a,slowSamples:s,fastSamples:i};return s>=2?(r.slowSamples=0,a.scale>.35?r.scale=Math.max(.35,Math.round((a.scale-.1)*100)/100):t.snow&&a.particles>0&&(r.particles=Math.max(0,a.particles-40))):i>=6&&(r.fastSamples=0,t.snow&&a.particles<t.particles?r.particles=Math.min(t.particles,a.particles+20):a.scale<t.scale&&(r.scale=Math.min(t.scale,Math.round((a.scale+.05)*100)/100))),r}const wn=1e3/60,ua=64;function Es(a,e){return Math.max(1,Math.round(1e3/Math.max(1,a)/e))}const bn=[24,30,48,50,60,72,75,90,100,120,144,165,180,240,360];function yn(a){const e=1e3/a,o=bn.reduce((t,s)=>Math.abs(s-e)<Math.abs(t-e)?s:t);return Math.abs(o-e)/o<.05?1e3/o:a}class Mn{constructor(){this.deltas=new Float64Array(ua),this.sorted=new Float64Array(ua),this.count=0,this.estimate=wn,this.reset()}reset(){this.previous=0,this.presented=0,this.grid=0}get vsync(){return this.estimate}measure(e){if(this.deltas[this.count++%ua]=e,this.count<8||this.count%16!==8)return;const o=Math.min(this.count,ua);this.sorted.set(this.deltas.subarray(0,o));const t=this.sorted.subarray(0,o).sort();let s=0;for(let i=o>>2;i<o-(o>>2);i++)s+=t[i];this.estimate=yn(s/(o-2*(o>>2)))}targetFps(e){return 1e3/(Es(e,this.vsync)*this.vsync)}frame(e,o){if(this.previous){const n=e-this.previous;n>2&&n<60&&this.measure(n)}this.previous=e;const t=this.vsync,s=Es(o,t);if(!this.presented)return this.grid=this.presented=e,s*t/1e3;const i=this.grid+Math.round((e-this.grid)/t)*t;this.grid=i+(e-i)*.05;const r=Math.round((this.grid-this.presented)/t);return r<s?0:(this.presented=this.grid,Math.min(r*t,100)/1e3)}}class Sn{constructor({budget:e=4,now:o=()=>performance.now(),onError:t=()=>{}}={}){this.budget=e,this.now=o,this.onError=t,this.tasks=[]}get size(){return this.tasks.length}push(e){this.tasks.push(e)}clear(){this.tasks.length=0}run(){const e=this.now();for(;this.tasks.length;){const o=this.tasks.shift();try{o()}catch(t){this.onError(t)}if(this.now()-e>=this.budget)break}return this.tasks.length}}function Tn(a){return new Sn(a)}const Ia=new WeakMap;function Cn(a){if(!Ia.has(a)){const e=a.pbr("masonry");a.quality!=="low"&&Object.assign(e,tr(or.stone)),Ia.set(a,e)}return Ia.get(a)}const Ko=[["granite",8549994,.86],["brick",10053971,.92],["limestone",14009508,.64],["carved",12828595,.64],["oak",16049356,.62],["iron",13223612,.36],["walnut",14263944,.38],["marble",14472903,.32],["chalet",8221027,.92],["georgian",15855334,.4],["stove",2763306,.55],["bakeoven",10115646,.9],["concrete",7236455,.7]],Pn=Ko.map(([a])=>a);function An(a,e){const o=new ue,t=new ue({...e.pbr("plaster",{},[5,4]),roughness:1});t.normalScale?.set(2.4,2.4);const s=[];function i(R,se,re,ye,me){const be=new q(R,o);be.name="hearth-facing",be.position.set(se,re,ye),be.castShadow=be.receiveShadow=!0,a.add(be),R.computeBoundingBox();const K=R.boundingBox.getSize(new H),j=R.attributes.normal,E=new Float32Array(j.count*2),Se=new Uint8Array(j.count);for(let he=0;he<j.count;he++){const te=Math.abs(j.getX(he)),ne=Math.abs(j.getY(he)),Ue=Math.abs(j.getZ(he)),[Xe,ot]=R.userData.planar?[K.x,K.y]:te>=ne&&te>=Ue?[K.z,K.y]:ne>=Ue?[K.x,K.z]:[K.x,K.y];E[he*2]=Xe,E[he*2+1]=ot,Se[he]=!R.userData.planar&&ne>te&&ne>Ue?1:0}return s.push({uv:R.attributes.uv,local:R.attributes.uv.array.slice(),extents:E,flat:Se,region:me}),be}const r=(R,se,re,ye,me,be,K)=>i(new Dt(R,se,re,3,Math.min(.025,se/5)),ye,me,be,K),n=[2,2,60,252],c=[67,3,186,186],l=[67,195,186,58],h=[];for(const R of[-1.515,1.515])h.push(r(.93,3.4,1.15,R,1.7,-3.1,n));const d=r(2.1,1,1.15,0,2.9,-3.1,c),f=new ya;f.moveTo(-1.05,0),f.quadraticCurveTo(0,.8,1.05,0),f.lineTo(1.05,1.2),f.lineTo(-1.05,1.2),f.closePath();const u=new qa(f,{depth:1.15,bevelEnabled:!1,curveSegments:22}),m=u.attributes.uv,P=u.attributes.position,g=u.attributes.normal;for(let R=0;R<m.count;R++)m.setXY(R,(P.getX(R)+1.05)/2.1,Math.abs(g.getZ(R))<.5?P.getZ(R)/1.2:P.getY(R)/1.2);u.userData.planar=!0;const p=i(u,0,2.2,-3.675,c);{const ye=[],me=[],be=[],K=[];for(let Se=0;Se<=4;Se++){const he=1.15*Se/4-.002,te=Se/4;for(let ne=0;ne<=24;ne++){const Ue=ne/24,Xe=2.1,ot=1.6*(1-2*Ue),je=Math.hypot(Xe,ot);ye.push(-1.05+2.1*Ue+ot/je*.004,1.6*Ue*(1-Ue)-Xe/je*.004,he),me.push(ot/je,-Xe/je,0),be.push(.05,.045,.04,Math.min(1,1.2-.32*te*te))}}for(let Se=0;Se<4;Se++)for(let he=0;he<24;he++){const te=Se*25+he,ne=te+24+1;K.push(te,ne,te+1,te+1,ne,ne+1)}const j=new oo;j.setAttribute("position",new To(ye,3)),j.setAttribute("normal",new To(me,3)),j.setAttribute("color",new To(be,4)),j.setIndex(K);const E=new q(j,new ue({vertexColors:!0,transparent:!0,roughness:1,side:zt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));E.name="hearth-arch-soot",E.receiveShadow=!0,E.castShadow=!1,p.add(E)}h.push(r(4.4,.3,.68,0,3.55,-2.52,l));const b=[];for(const R of[-1.515,1.515])b.push(r(1.02,.13,1.22,R,.2,-3.1,l)),b.push(r(1.02,.12,1.22,R,2.33,-3.1,l));const M=r(4.16,.09,.78,0,3.37,-2.61,l),y={chalet:"chalet",georgian:"georgian",stove:"stove",bakeoven:"bakeoven",concrete:"concrete"},A={chalet:[],georgian:[],stove:[],bakeoven:[],concrete:[]},O=new ue({...e.pbr("planks",{tone:[.46,.3,.18],planks:3,seed:9},[1.5,1]),roughness:.85});O.normalScale?.set(1.4,1.4);const U=new q(new Dt(2.7,.46,1.32,2,.07),O);U.position.set(0,2.78,-3.1),U.name="hearth-beam",U.castShadow=U.receiveShadow=!0,a.add(U),A.chalet.push(U),A.georgian.push(r(2.9,.22,1.3,0,3.12,-3.1,l),r(3.04,.1,1.36,0,3.27,-3.12,l),r(2.6,.08,1.28,0,2.97,-3.08,l));const N=(R,se,re,ye)=>{const me=new ya;me.moveTo(-R/2,0),me.lineTo(R/2,0),me.lineTo(R/2,se),me.lineTo(-R/2,se),me.closePath(),me.holes.push(re);const be=new qa(me,{depth:.7,bevelEnabled:!1,curveSegments:24}),K=be.attributes.uv,j=be.attributes.position,E=be.attributes.normal;for(let he=0;he<K.count;he++){const te=j.getX(he),ne=j.getY(he),Ue=j.getZ(he);Math.abs(E.getZ(he))>.5?K.setXY(he,(te+R/2)/R,ne/se):Math.abs(E.getX(he))>.5?K.setXY(he,Ue/.7,ne/se):K.setXY(he,(te+R/2)/R,Ue/.7)}const Se=i(be,0,0,-3.22,l);return Se.name=`hearth-${ye}`,A[ye].push(Se),Se},Y=new Ss;Y.moveTo(-1,.12),Y.lineTo(1,.12),Y.lineTo(1,.9),Y.absellipse(0,.9,1,.6,0,Math.PI,!1),Y.lineTo(-1,.12),N(4.4,3.4,Y,"bakeoven");const I=new Ss;I.moveTo(-1.7,.12),I.lineTo(1.7,.12),I.lineTo(1.7,1.35),I.lineTo(-1.7,1.35),I.lineTo(-1.7,.12),N(4.6,3.4,I,"concrete");const ae=new Uint8Array(512*4);for(let R=0;R<16;R++)for(let se=0;se<32;se++){const re=(se+.5)/32*2-1,ye=(R+.5)/16,me=(R*32+se)*4;ae.set([10,8,7,Math.round(255*Math.exp(-2*re*re)*Math.pow(1-ye,1.5)*.9)],me)}const Z=new Vt(ae,32,16,Ro);Z.needsUpdate=!0;const we=new q(new vt(3.6,.9),new Gt({map:Z,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));we.position.set(0,1.8,-2.5),we.name="hearth-concrete-soot",a.add(we),A.concrete.push(we);const Ce=new ue({color:1973790,roughness:.5,metalness:.35}),Q=(R,se,re,ye)=>{const me=new q(R,Ce);return me.name="stove-part",me.position.set(se,re,ye),me.castShadow=me.receiveShadow=!0,a.add(me),A.stove.push(me),me};Q(new Dt(1.6,.4,.9,2,.05),0,1.95,-3),Q(new Dt(1.6,.35,.9,2,.05),0,.425,-3),Q(new Dt(.2,1.15,.9,2,.04),-.7,1.175,-3),Q(new Dt(.2,1.15,.9,2,.04),.7,1.175,-3);for(const[R,se]of[[-.7,-2.7],[.7,-2.7],[-.7,-3.3],[.7,-3.3]])Q(new $e(.05,.05,.25,8),R,.2,se);Q(new $e(.1,.1,3.25,12),0,3.775,-3),Q(new $e(.14,.14,.12,12),0,2.21,-3);const ee=new q(new Dt(3,.3,.45,2,.03),O);ee.name="stove-mantel",ee.position.set(0,3.55,-3.4),ee.castShadow=ee.receiveShadow=!0,a.add(ee),A.stove.push(ee);for(const R of[-1.2,1.2])Q(new Dt(.1,.3,.35,1,.02),R,3.25,-3.3);Q(new at(2.6,2.7,.04),0,1.5,-3.5);const tt=new $e(1.48,2.06,3.7,4,12);tt.rotateY(Math.PI/4);const Pe=new q(tt,t);Pe.scale.z=.33,Pe.position.set(0,5.55,-3.44),Pe.name="hearth-hood",Pe.castShadow=Pe.receiveShadow=!0,a.add(Pe);const ze=new Map;let Ie;const Re=R=>{const se=Ko.findIndex(([ye])=>ye===R),re=["oak","walnut"].includes(R);return ze.has(R)||ze.set(R,R==="granite"?Cn(e):e.pbr(["georgian","concrete"].includes(R)?"plaster":re?"panel":"stone",R==="oak"?{seed:se+70,tone:[.74,.56,.36]}:R==="walnut"?{seed:se+70,stile:.17,rail:.17,tone:[.46,.3,.19]}:se===1||R==="bakeoven"?{cells:4,rows:14,bond:!0,seed:se+70}:{cells:se===0?3:2,rows:se===0?5:3,seed:se+70})),ze.get(R)},ke=R=>{if(R===Ie||R==="none")return;const se=Ko.findIndex(([j])=>j===R),[,re,ye]=Ko[se],me=["oak","walnut"].includes(R),be=Re(R);o.map=be.map,o.normalMap=be.normalMap,o.roughnessMap=be.roughnessMap,be.onBeforeCompile?(o.onBeforeCompile=be.onBeforeCompile,o.customProgramCacheKey=be.customProgramCacheKey):(delete o.onBeforeCompile,delete o.customProgramCacheKey),o.color.setHex(R==="granite"?10920605:re),be.color&&o.color.multiply(be.color),o.metalness=R==="iron"?.75:0,o.normalScale.setScalar(R==="granite"?.85:se<2?.6:R==="oak"?.7:R==="walnut"?.75:.22),o.needsUpdate=!0;for(const{uv:j,local:E,extents:Se,flat:he}of s){for(let te=0;te<j.count;te++)if(me){const ne=Se[te*2],Ue=Se[te*2+1],Xe=ne>Ue,ot=Math.max(ne,Ue),je=Math.min(ne,Ue),Ve=Xe?E[te*2+1]:E[te*2],Ye=Xe?E[te*2]:E[te*2+1];he[te]||je<.4?j.setXY(te,.012+Ve*Math.min(.1,je*.3),Ye*ot):j.setXY(te,Ve,Ye*Math.max(1,Math.round(ot/(R==="oak"?1.15:.6))))}else j.setXY(te,E[te*2]*Se[te*2]/.9,E[te*2+1]*Se[te*2+1]/.9);j.needsUpdate=!0}const K=y[R]??"classic";Pe.visible=se<2&&K!=="stove",h.forEach((j,E)=>{j.visible=E===2||!["stove","bakeoven","concrete"].includes(K)});for(const j of a.children)j.name.startsWith("firebox-")&&(j.visible=K!=="stove"&&!(j.name.startsWith("firebox-side")&&["bakeoven","concrete"].includes(K)));p.visible=["granite","brick","limestone","iron","walnut"].includes(R),d.visible=!p.visible&&!["chalet","stove","bakeoven","concrete"].includes(K),M.visible=se>=2&&!["stove","bakeoven","concrete"].includes(K),t.color.setHex(re),o.roughness=ye,b.forEach(j=>{j.visible=se>=2&&!["stove","bakeoven","concrete"].includes(K)});for(const[j,E]of Object.entries(A))E.forEach(Se=>{Se.visible=j===K});Ie=R};return ke.prepare=R=>{Ko.some(([se])=>se===R)&&Re(R)},ke}function Pi(a,e){return .1*Math.sin(a*.35)*Math.cos(e*.25)}function Dn(a,e,o=[]){let t=Pi(a,e)+.05;for(const s of o){const i=a-s.x,r=e-s.z;if(s.type==="roof"){const h=Math.cos(s.rotation||0),d=Math.sin(s.rotation||0),f=i*h-r*d,u=i*d+r*h;Math.abs(f)<=s.halfWidth&&Math.abs(u)<=s.halfDepth&&(t=Math.max(t,s.y+s.eaves+s.rise*(1-Math.abs(f)/s.halfWidth)));continue}const n=i*i+r*r,c=s.maxRadius??(s.profile?Math.max(...s.profile)*s.height:1.05*s.scale);if(n>c*c)continue;const l=Math.sqrt(n);if(s.profile){const h=l/s.height,d=s.profile.length-1;for(let f=d;f>=0;f--){const u=s.profile[f];if(u<h)continue;const m=f===d?0:(u-h)/(u-s.profile[f+1]);t=Math.max(t,s.y+s.height*(f+m)/d);break}continue}for(let h=0;h<4;h++){const d=(1.05-h*.17)*s.scale,f=(1.05+h*.61)*s.scale;l<=d&&(t=Math.max(t,f+.675*s.scale-1.35*s.scale*l/d)),l<=d*.55&&(t=Math.max(t,f+.675*s.scale-.47*s.scale*l/(d*.55)))}}return t}const zn=20;function as(a){return a==="forest"||a==="night"?{minX:-8,maxX:8,minZ:-17,maxZ:6,top:7.4,bottom:-.25}:a==="cabin"?{minX:-7,maxX:7,minZ:-12.5,maxZ:-4.5,top:6.2,bottom:.1}:{minX:-12,maxX:-1.5,minZ:-12,maxZ:-4.4,top:7,bottom:-.4}}function kn(a=!0,e=Math.random(),o=Math.random()){const t=a?1:.62;return e<.78?t*(.008+o**1.5*.013):e<.96?t*(.021+o*.017):t*(.038+o**1.4*.032)}function Ln(a,e=new Float32Array,o=new Float32Array,t="fireplace",s=new Float32Array,i=new Float32Array){const r=new Float32Array(a*3),n=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),h=Math.min(a,o.length);r.set(e.subarray(0,h*3)),n.set(o.subarray(0,h)),c.set(s.subarray(0,h)),l.set(i.subarray(0,h));const d=as(t),f=t==="forest"||t==="night"||t==="cabin";for(let u=h;u<a;u++)r[u*3]=d.minX+Math.random()*(d.maxX-d.minX),r[u*3+1]=d.bottom+Math.random()*(d.top-d.bottom),r[u*3+2]=d.maxZ-Math.random()**1.7*(d.maxZ-d.minZ);for(let u=0;u<a;u++)if(u>=s.length&&(c[u]=kn(f)),u>=i.length&&(l[u]=Math.random()*Math.PI*2),u>=h){const m=Math.min(1,c[u]/(f?.05:.035));n[u]=.14+Math.random()*(.34-.14*m)+.1*m}return{positions:r,speeds:n,sizes:c,phases:l}}const En=160;function Rn(a,e=[],o=En){const t=as(a),s=a==="forest"||a==="night",i=new Float32Array(o*o),r=e.map(l=>l.type==="roof"?Math.hypot(l.halfWidth,l.halfDepth):l.maxRadius??(l.profile?Math.max(...l.profile)*l.height:1.05*l.scale)),n=Math.max(1e-6,t.maxZ-t.minZ);for(let l=0;l<o;l++){const h=t.minZ+(l+.5)/o*n,d=e.filter((f,u)=>Math.abs(f.z-h)<=r[u]);for(let f=0;f<o;f++){const u=t.minX+(f+.5)/o*(t.maxX-t.minX);i[l*o+f]=s||d.length?Math.max(t.bottom,Dn(u,h,d)):t.bottom}}return{data:i,size:o,domain:t,floorAt:(l,h)=>{const d=Math.min(o-1,Math.max(0,Math.floor((l-t.minX)/(t.maxX-t.minX)*o))),f=Math.min(o-1,Math.max(0,Math.floor((h-t.minZ)/n*o)));return i[f*o+d]}}}function On(a,e=[]){let o=2166136261;const t=s=>{o=Math.imul(o^Math.round((s??0)*1e3),16777619)>>>0};for(const s of e)t(s.x),t(s.z),t(s.y),t(s.height??s.scale),t(s.eaves),t(s.rotation),t(s.halfWidth),t(s.halfDepth),t(s.rise);return`${a}:${e.length}:${o}`}const Fn=`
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
`,Nn=`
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
`;function Un(){const a=new Vt(new Float32Array([0]),1,1,$s,ei);return a.needsUpdate=!0,new et({lights:!0,uniforms:{...wt.clone(sr.lights),viewportHeight:{value:1},pixelRatio:{value:1},sizeScale:{value:1},swayScale:{value:1},flakeStyle:{value:0},snowTint:{value:new oe(1,1,1)},fall:{value:0},drift:{value:0},time:{value:0},fallRate:{value:1},driftRate:{value:0},shutter:{value:1/60},focusDistance:{value:8},aperture:{value:.03},domain:{value:new zo(0,1,0,1)},heights:{value:new We(1,0)},field:{value:a},useField:{value:0},fieldRise:{value:0},snowLight:{value:new oe(.55,.65,.8)},fogColor:{value:new oe},fogDensity:{value:0}},vertexShader:Fn,fragmentShader:Nn,transparent:!0,depthWrite:!1})}function Bn({data:a,size:e}){const o=new Vt(a,e,e,$s,ei);return o.minFilter=o.magFilter=po,o.wrapS=o.wrapT=ar,o.needsUpdate=!0,o}const In=`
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
`;function Ha(a,{scale:e=9,crackWidth:o=.5,gain:t=1,heatAttribute:s=!1,ash:i=!1}={}){const r={emberTime:{value:0},emberScale:{value:e},emberCrack:{value:o},emberGain:{value:t},emberCenter:{value:[0,0,0]},emberHalf:{value:[1,1,1]}};a.userData.ember=r;const n=a.onBeforeRender;a.onBeforeRender=function(h,d,f,u,m,P){if(n?.call(this,h,d,f,u,m,P),m.userData.emberBox)return;let g=null;if(m.isInstancedMesh?(m.computeBoundingBox(),g=m.boundingBox):(u.boundingBox??u.computeBoundingBox(),g=u.boundingBox),!g)return;const p=r.emberCenter.value,b=r.emberHalf.value;p[0]=(g.min.x+g.max.x)/2,p[1]=(g.min.y+g.max.y)/2,p[2]=(g.min.z+g.max.z)/2,b[0]=(g.max.x-g.min.x)/2,b[1]=(g.max.y-g.min.y)/2,b[2]=(g.max.z-g.min.z)/2,m.userData.emberBox=!0};const c=Object.hasOwn(a,"onBeforeCompile")?a.onBeforeCompile:null,l=Object.hasOwn(a,"customProgramCacheKey")?a.customProgramCacheKey.call(a):"";return a.onBeforeCompile=(h,d)=>{c?.call(a,h,d),Object.assign(h.uniforms,r),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vEmberPosition;
        varying vec3 vEmberPlace;
        varying float vEmberUp;
        varying float vEmberHeat;
        ${s?"attribute float emberHeat;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        // Motif attaché au morceau (repère local), position dans le foyer (repère de l'objet).
        vEmberPosition = transformed;
        vEmberPlace = transformed;
        vec4 emberNormal = vec4(objectNormal, 0.0);
        #ifdef USE_INSTANCING
          vEmberPlace = (instanceMatrix * vec4(transformed, 1.0)).xyz;
          emberNormal = instanceMatrix * emberNormal;
        #endif
        vEmberUp = normalize((modelMatrix * emberNormal).xyz).y;
        vEmberHeat = ${s?"emberHeat":"1.0"};`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vEmberPosition;
        varying vec3 vEmberPlace;
        varying float vEmberUp;
        varying float vEmberHeat;
        uniform float emberTime, emberScale, emberCrack, emberGain;
        uniform vec3 emberCenter, emberHalf;
        ${In}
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
        }`)},a.customProgramCacheKey=()=>`${l}|ember-glow2:${s?1:0}${i?1:0}`,a.needsUpdate=!0,a}function Rs(a,e){const o=a?.userData.ember;o&&(o.emberTime.value=e%3600)}const Hn=`
  varying vec2 uv0;
  void main() {
    uv0 = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Gn=`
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
`,Wn={low:48,medium:96,high:160};class jn{constructor(e,o){this.renderer=e,this.scene=new Ma,this.camera=new ir,this.material=new et({uniforms:{previous:{value:null},texel:{value:new We},dt:{value:0},time:{value:0},seed:{value:1},strength:{value:1},wind:{value:0}},vertexShader:Hn,fragmentShader:Gn,depthTest:!1,depthWrite:!1}),this.quad=new q(new vt(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.targets=[];try{this.setQuality(o)}catch(t){throw this.dispose(),t}}setQuality(e){const o=Wn[e];if(this.targets[0]?.width===o)return;this.material.uniforms.previous.value=null,this.targets.forEach(i=>i.dispose());const t=this.renderer.extensions,s=!!this.renderer.capabilities?.isWebGL2&&!!(t?.has("EXT_color_buffer_float")||t?.has("EXT_color_buffer_half_float"));this.bytesPerChannel=s?2:1,this.targets=[0,1].map(()=>new Et(o,o,{type:s?Rt:ti,depthBuffer:!1,stencilBuffer:!1,minFilter:Wt,magFilter:Wt})),this.index=0,this.material.uniforms.texel.value.set(1/o,1/o),this.material.uniforms.seed.value=1,this.draw(this.targets[this.index]),this.material.uniforms.seed.value=0}draw(e){const o=this.renderer.getRenderTarget();try{this.renderer.setRenderTarget(e),this.renderer.render(this.scene,this.camera)}finally{this.renderer.setRenderTarget(o)}}step(e,o,t,s=0,i=!0){const r=i?.016666666666666666:Math.min(Math.max(e,1e-4),.1);this.pending=i?Math.min((this.pending??r)+Math.max(0,e),r*4):r;const n=this.material.uniforms;for(n.strength.value=t,n.wind.value=s,n.dt.value=r;this.pending>=r-1e-6;)this.pending-=r,n.previous.value=this.texture,n.time.value=o-this.pending,this.index=1-this.index,this.draw(this.targets[this.index])}get texture(){return this.targets[this.index].texture}dispose(){this.targets.forEach(e=>e.dispose()),this.quad.geometry.dispose(),this.material.dispose()}}const Vn=`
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
`,Xn=`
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
`,qn={low:10,medium:28,high:56};class Yn{constructor(e){this.quality=e,this.capacity=qn[e],this.positions=new Float32Array(this.capacity*3),this.heat=new Float32Array(this.capacity),this.life=new Float32Array(this.capacity),this.maxLife=new Float32Array(this.capacity),this.velocity=new Float32Array(this.capacity*3),this.seeds=new Float32Array(this.capacity).map(()=>Math.random()*100),this.time=0,this.spawnDebt=0,this.geometry=new oo,this.geometry.setAttribute("position",new st(this.positions,3)),this.geometry.setAttribute("heat",new st(this.heat,1)),this.geometry.setAttribute("velocity",new st(this.velocity,3)),this.material=new et({uniforms:{viewportHeight:{value:1080},exposure:{value:1/40}},vertexShader:Vn,fragmentShader:Xn,transparent:!0,depthWrite:!1,blending:Kt}),this.points=new Pa(this.geometry,this.material),this.points.name="fire-sparks",this.points.frustumCulled=!1,this.points.onBeforeRender=o=>{this.material.uniforms.viewportHeight.value=o.getDrawingBufferSize(this.size??=new We).y}}spawn(){const e=this.life.findIndex(o=>o<=0);e!==-1&&(this.positions[e*3]=(Math.random()-.5)*.9,this.positions[e*3+1]=.5+Math.random()*.15,this.positions[e*3+2]=-2.85+(Math.random()-.5)*.24,this.velocity[e*3]=(Math.random()-.5)*.35,this.velocity[e*3+1]=.6+Math.random()*.9,this.velocity[e*3+2]=(Math.random()-.5)*.15,this.life[e]=this.maxLife[e]=.9+Math.random()*1.4)}update(e,o,t){if(this.time+=e,o>0)for(this.spawnDebt+=e*o*(4+10*Math.max(0,Math.sin(this.time*1.3)*Math.sin(this.time*.71))**4);this.spawnDebt>=1;)this.spawn(),this.spawnDebt-=1;const s=Math.exp(-e*1.1);for(let i=0;i<this.capacity;i++){if(this.life[i]<=0){this.heat[i]=0;continue}this.life[i]=Math.max(0,this.life[i]-e);const r=this.seeds[i],n=this.time,c=this.life[i]/this.maxLife[i];this.velocity[i*3]=this.velocity[i*3]*s+(Math.sin(n*3.1+r)*.9+Math.sin(n*7.3+r*1.7)*.4+t*.6)*e,this.velocity[i*3+1]=this.velocity[i*3+1]*s+(.35*c-.05)*e,this.velocity[i*3+2]=this.velocity[i*3+2]*s+Math.sin(n*2.3+r*2.1)*.5*e,this.positions[i*3]+=this.velocity[i*3]*e,this.positions[i*3+1]+=this.velocity[i*3+1]*e,this.positions[i*3+2]+=this.velocity[i*3+2]*e,this.heat[i]=c**1.4}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.heat.needsUpdate=!0,this.geometry.attributes.velocity.needsUpdate=!0}dispose(){this.points.removeFromParent(),this.geometry.dispose(),this.material.dispose()}}const Ga=[256,256];function Zo(a,e,o,t,s){return(St(a+37,e+11,Ga,t,s)+St(e+5,o+71,Ga,t,s+3)+St(o+19,a+43,Ga,t,s+7))/3}const Os=[[.82,.35,.45,.78],[-.6,.25,.75,.8],[.1,.9,-.4,.62],[-.45,.3,-.85,.84],[.7,-.1,-.7,.86]].map(([a,e,o,t])=>({normal:new H(a,e,o).normalize(),d:t}));function Kn(a){if(a===21)return Os;const e=new ai().setFromEuler(new si(Math.sin(a)*.5,a*2.4,Math.cos(a*1.7)*.4));return Os.map(({normal:o,d:t},s)=>({normal:o.clone().applyQuaternion(e),d:t-.1+.14*Math.abs(Math.sin(a*3.1+s))}))}function Fs({detail:a=14,seed:e=21}={}){const o=Kn(e);let t=new oi(1,a);t.deleteAttribute("normal"),t.deleteAttribute("uv"),t=rr(t);const s=t.attributes.position,i=new H,r=new H;for(let c=0;c<s.count;c++){r.fromBufferAttribute(s,c).normalize();const l=Zo(r.x*1.4,r.y*1.4,r.z*1.4,3,e)-.5,h=Zo(r.x*3.2,r.y*3.2,r.z*3.2,2,e+17)-.5,d=Zo(r.x*7,r.y*7,r.z*7,2,e+30)-.5,f=Math.pow(1-Math.min(1,Math.abs(Zo(r.x*2.6,r.y*2.6,r.z*2.6,2,e+50)-.5)*9),3);i.copy(r).multiplyScalar(1+l*.55+h*.12+d*.07-f*.035);for(const{normal:u,d:m}of o){const P=i.dot(u)-m;P>0&&i.addScaledVector(u,-P*.95*(1-Math.exp(-P*14)))}i.y*=.8,i.y<-.28&&(i.y=-.28+(i.y+.28)*.25),s.setXYZ(c,i.x,i.y,i.z)}const n=new Float32Array(s.count*2);for(let c=0;c<s.count;c++)n[c*2]=s.getX(c)*.9+s.getZ(c)*.55,n[c*2+1]=s.getY(c)*1.1+s.getZ(c)*.35;return t.setAttribute("uv",new st(n,2)),t.computeVertexNormals(),t}function Zn(a){const e=a.index.array,o=Array.from({length:a.attributes.position.count},()=>new Set);for(let t=0;t<e.length;t+=3){const[s,i,r]=[e[t],e[t+1],e[t+2]];o[s].add(i).add(r),o[i].add(s).add(r),o[r].add(s).add(i)}return o.map(t=>[...t])}function Qn(a,{thickness:e=.2}={}){const o=a.clone(),t=o.attributes.position,s=o.attributes.normal,i=new Float32Array(t.count),r=new H,n=new H;let c=-1/0;for(let u=0;u<t.count;u++)c=Math.max(c,t.getY(u));const l=.1+(c-.1)*.42,h=.1+(c-.1)*.7;for(let u=0;u<t.count;u++){r.fromBufferAttribute(t,u),n.fromBufferAttribute(s,u);const m=Zo(r.x*2.2,r.y*2.2,r.z*2.2,2,61)-.5,P=Ht.smoothstep(n.y+m*.35,.6,.92)*Ht.smoothstep(r.y+m*.1,l,h);if(i[u]=P,P>0)r.addScaledVector(n,.012).y+=e*P*(1+m*.5);else{const g=Ht.smoothstep(n.x*.6+m,-.25,.25),p=(1-Ht.smoothstep(r.y,.03,.15))*(1-Math.abs(n.y))*(.35+.65*g);if(p>.02){const b=Math.max(0,.16-r.y)*.26*p;r.x+=n.x*b+n.x*.015,r.z+=n.z*b+n.z*.015}else r.multiplyScalar(.9)}t.setXYZ(u,r.x,r.y,r.z)}const d=Zn(o),f=new Float32Array(t.array.length);for(let u=0;u<4;u++){f.set(t.array);for(let m=0;m<t.count;m++){if(i[m]<.2)continue;let P=0,g=0,p=0;for(const y of d[m])P+=t.getX(y),g+=t.getY(y),p+=t.getZ(y);const b=d[m].length,M=.6*i[m];f[m*3]+=(P/b-t.getX(m))*M,f[m*3+1]+=(g/b-t.getY(m))*M,f[m*3+2]+=(p/b-t.getZ(m))*M}t.array.set(f)}return t.needsUpdate=!0,o.computeVertexNormals(),o}const Qa=[[-1.6,-4.5,.45],[2.2,-7.5,.35],[-3.8,-10,.7],[4.6,-3.2,.3],[.8,-12,.55],[-6.5,-6,.6],[6.5,-12.5,.8],[-1,-15,.5],[3.3,-1.5,.22]],wa=Qa.length*3,Ns=[[-3.2,-7],[3.6,-9.5],[.2,-13.5]],co=a=>{const e=Math.sin(a*12.9898+78.233)*43758.5453;return e-Math.floor(e)};function _n({density:a=1,layout:e="auto"}={}){const o=Math.max(0,Math.min(wa,Math.round(Qa.length*a))),t=Qa.slice(0,o);for(let s=t.length;s<o;s++)t.push([(co(s)*2-1)*8,-2-co(s+40)*14,.2+co(s+80)*.45]);return e==="clustered"?t.map(([s,i,r],n)=>{const[c,l]=Ns[n%Ns.length];return[c+(s-c)*.3+(co(n+120)-.5)*1.2,l+(i-l)*.3+(co(n+160)-.5)*1.2,r]}):e==="scattered"?t.map(([s,i,r],n)=>[Math.max(-11,Math.min(11,s*1.7+(co(n+200)-.5)*3)),Math.max(-19,Math.min(-1.2,-1.2+(i+1.2)*1.25+(co(n+240)-.5)*2)),r]):t}const Jn=`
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
`,$n={from:[.55,7.5],to:[-1.8,-24.5]},el={from:[3.4,7.5],to:[-1.1,-24.2]},tl=new H(.45,0,3.3);function ol(a,{tracks:e=!1,trail:o=$n,oldTrail:t=el,followCabin:s="life-distant-cabin"}={}){const i={value:e?1:0},r={value:new zo(...o.from,...o.to)},n={value:new zo(...t.from,...t.to)};a.userData.snowSurface={tracks:i,trail:r,oldTrail:n};const c=Object.hasOwn(a,"onBeforeCompile")?a.onBeforeCompile:null,l=Object.hasOwn(a,"customProgramCacheKey")?a.customProgramCacheKey.call(a):"";if(e&&s){const h=Object.hasOwn(a,"onBeforeRender")?a.onBeforeRender:null,d=new H,f=[t.to[0]-o.to[0],t.to[1]-o.to[1]];let u=null,m=0;a.onBeforeRender=function(P,g,...p){h?.call(this,P,g,...p),!u?.parent&&m--<=0&&(u=g.getObjectByName(s)??null,m=120),u?.parent&&(d.copy(tl),u.localToWorld(d),r.value.z=d.x,r.value.w=d.z,n.value.z=d.x+f[0],n.value.w=d.z+f[1])}}return a.onBeforeCompile=(h,d)=>{c?.call(a,h,d),Object.assign(h.uniforms,{sgTracks:i,sgTrail:r,sgOldTrail:n,...Ya,...nr,snowThickness:Ya.snowThickness}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float snowThickness;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          vec3 sgN = normalize(mat3(modelMatrix) * objectNormal);
          transformed += objectNormal * (snowThickness - 1.) * .4 * smoothstep(.55, .9, sgN.y);
        }`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
${Jn}`).replace("#include <emissivemap_fragment>",`{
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
      #include <emissivemap_fragment>`)},a.customProgramCacheKey=()=>`${l}|snow-surface`,a}const al=`
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,sl=`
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
`;function il({fog:a,time:e,moonDirection:o,width:t=150,height:s=16,z:i=-41}){const r={mistColor:{value:a.color},time:e,amount:{value:.65},moonDirection:{value:o.clone().normalize()}},n=new et({uniforms:r,vertexShader:al,fragmentShader:sl,transparent:!0,depthWrite:!1,fog:!1}),c=new q(new vt(t,s),n);c.name="valley-mist",c.position.set(0,s/2-1.2,i),c.userData.noAO=!0;const l={base:.65};return c.onBeforeRender=(h,d)=>{r.amount.value=d.fog?.density?l.base*Math.min(2,d.fog.density/.025):0},{mist:c,material:n,strength:l}}const Wa=new Map;function rl(a=128){if(Wa.has(a))return Wa.get(a);const e=new Uint8Array(a*a*4),o=(s,i)=>{const r=Math.sin(s*127.1+i*311.7)*43758.5453;return r-Math.floor(r)};for(let s=0;s<a;s++)for(let i=0;i<a;i++){const r=o(Math.floor(i/2),Math.floor((s+i*.3)/9)),n=o(i*3.1,s*2.7),c=Math.round((.78+.22*r-.1*n)*255),l=(s*a+i)*4;e[l]=e[l+1]=e[l+2]=c,e[l+3]=255}const t=new Vt(e,a,a,Ro);return t.wrapS=t.wrapT=ko,t.colorSpace=jt,t.needsUpdate=!0,Wa.set(a,t),t}function vo(a,e,o=null,t=1){const s=a.attributes.position,i=new Float32Array(s.count*3),r=new oe,n=new oe(e);for(let c=0;c<s.count;c++){const l=s.getX(c),h=s.getY(c),d=s.getZ(c),f=Math.sin((l+t)*91.7+h*53.1+d*17.3)*.5+.5;r.copy(n).multiplyScalar(.9+.18*f);const u=o?.(l,h,d);u&&r.lerp(new oe(u[0]),u[1]),i.set([r.r,r.g,r.b],c*3)}return a.setAttribute("color",new st(i,3)),a}function bt(a=16777215,{roughness:e=.92,repeat:o=[3,3]}={}){const t=rl().clone();return t.needsUpdate=!0,t.repeat.set(...o),new ft({color:a,map:t,vertexColors:!0,roughness:e,sheen:.35,sheenRoughness:.7,sheenColor:16777215})}function Lo(a){return new ue({color:a,roughness:.7,vertexColors:!1})}function Je(a,e,o,t,s,i=[28,18]){const r=new Ot(1,i[0],i[1]).scale(a,e,o).translate(...t),n=new q(r,s);return n.castShadow=n.receiveShadow=!0,n}function ho(a,e,o,t,s,i=10){const r=new H().subVectors(e,a),n=r.length(),c=new $e(t,o,n,i,1,!1),l=new q(c,s);return l.position.copy(a).addScaledVector(r,.5),l.quaternion.setFromUnitVectors(new H(0,1,0),r.normalize()),l.castShadow=l.receiveShadow=!0,l}function Ai(a){return a.geometry.attributes.color||vo(a.geometry,16777215,null,1),a}const pt=(...a)=>Ai(Je(...a)),Di=(...a)=>Ai(ho(...a));function $o(a){a.updateMatrixWorld(!0);const e=new lr;return a.traverse(o=>{o.isMesh&&o.name!=="pet-shadow"&&e.expandByObject(o)}),a.position.y-=e.min.y,a.updateMatrixWorld(!0),a}function ss(a,e,o,t=.5){const s=uo(e,o,{kind:"round",opacity:t});s.position.y=.002,s.name="pet-shadow",a.add(s)}function nl(){const a=new pe;a.name="pet-dog";const e=bt(12618320,{repeat:[4,4]}),o=bt(16644332),t=bt(3876630,{repeat:[3,3]}),s=Lo(1314832),i=new ue({color:656900,roughness:.3}),r=pt(.3,.1,.13,[.04,.12,0],e,[40,24]);r.geometry=vo(r.geometry,12618320,(f,u)=>u>.165&&f>-.14&&f<.28?[7031339,.85]:null,2),a.add(r),a.add(pt(.07,.09,.1,[-.12,.1,0],o,[24,16])),a.add(pt(.12,.11,.1,[.19,.11,.05],bt(13933148,{repeat:[4,4]}))),a.add(pt(.05,.024,.036,[.22,.02,.12],o));const n=new Yt([[.3,.06,.12],[.36,.035,.16],[.25,.028,.19],[.08,.03,.18],[-.1,.04,.15]].map(f=>new H(...f))),c=new to(n,30,.04,10,!1);vo(c,12618320,(f,u,m)=>f<-.02?[15852486,1]:null,8);const l=new q(c,e);l.castShadow=!0,a.add(l);const h=new pe;h.position.set(-.26,.14,0),h.rotation.z=.18,a.add(h),h.add(pt(.085,.08,.08,[0,0,0],e)),h.add(pt(.13,.042,.048,[-.11,-.035,0],o)),h.add(pt(.024,.021,.028,[-.245,-.03,0],s)),h.add(pt(.012,.012,.012,[-.05,.03,.06],i),pt(.012,.012,.012,[-.05,.03,-.06],i));const d=[];for(const f of[1,-1]){const u=pt(.03,.075,.024,[.01,-.07,f*.08],t,[18,14]);u.rotation.x=f*.22,h.add(u),d.push(u)}for(const[f,u]of[[.075,e],[-.06,t]])a.add(Di(new H(-.14,.1,f),new H(-.3,.022,f),.034,.026,u)),a.add(pt(.042,.02,.036,[-.32,.02,f],o));return ss(a,1,.42,.5),$o(a),{group:a,update(f){const u=Math.sin(f*2*Math.PI/3.2);r.scale.y=1+.025*(u*.5+.5),h.position.y=.14+.002*u;const m=f/17%1,P=m<.03?Math.sin(m/.03*Math.PI)*.2:0;d[0].rotation.x=.22+P}}}function ll(){const a=new pe;a.name="pet-rabbit";const e=bt(10915706,{repeat:[3,3]}),o=bt(14866116),t=Lo(14258828),s=bt(4865331),i=Je(.1,.14,.11,[0,.13,0],e);i.geometry=vo(i.geometry,10915706,(c,l)=>l<.06&&c<.02?[14866116,.6]:null,3),a.add(i),a.add(Je(.07,.09,.075,[-.03,.1,0],o));for(const c of[.065,-.065])a.add(Je(.07,.055,.05,[.02,.045,c],e)),a.add(Je(.065,.02,.03,[-.05,.018,c],e));for(const c of[.035,-.035])a.add(ho(new H(-.07,.085,c),new H(-.09,.01,c),.014,.011,e));const r=new pe;r.position.set(-.03,.26,0),a.add(r),r.add(Je(.07,.065,.065,[0,0,0],e)),r.add(Je(.035,.03,.03,[-.058,-.025,0],o));const n=Je(.011,.009,.011,[-.07,-.01,0],t);r.add(n);for(const c of[.035,-.035])r.add(Je(.009,.009,.009,[-.04,.015,c],s));for(const c of[1,-1]){const l=new pe;l.position.set(0,.05,c*.03),r.add(l);const h=Je(.022,.09,.012,[0,.09,0],e),d=Je(.0095,.075,.006,[-.002,.09,0],t);l.add(h,d),l.rotation.z=-.08*c,c>0?l.rotation.x=.1:l.rotation.x=-.1}return a.add(Je(.04,.04,.04,[.11,.05,0],bt(16052714))),a.scale.setScalar(1.5),ss(a,.3,.22,.45),$o(a),{group:a,update(c){const l=Math.sin(c*2*Math.PI/3);i.scale.y=1+.018*(l*.5+.5);const h=Math.sin(c*2*Math.PI*3.5)*Math.sin(c*.9)>.2?1:0;n.scale.setScalar(1+.12*h),r.rotation.y=.03*Math.sin(c*.27)}}}function cl(){const a=new pe;a.name="pet-owl";const e=bt(9071942,{repeat:[3,3]}),o=bt(14207142),t=Lo(4866098),s=new ue({color:15769632,emissive:4202496,roughness:.3}),i=new ue({color:789e3,roughness:.5}),r=vo(new Ot(1,28,18).scale(.085,.11,.08).translate(0,.12,0),7033912,(l,h)=>h<.05?[14207142,.6]:null,4);a.add(new q(r,e));for(const l of[1,-1])a.add(Je(.03,.08,.02,[.005,.12,l*.075],e));const n=new pe;n.position.set(0,.25,0),a.add(n),n.add(Je(.085,.075,.08,[0,0,0],e)),n.add(Je(.066,.068,.02,[-.052,0,0],o));for(const l of[1,-1]){n.add(Je(.027,.027,.014,[-.083,.015,l*.032],s)),n.add(Je(.012,.012,.01,[-.093,.015,l*.032],i));const h=new q(new ao(.018,.05,8).translate(0,.025,0),e);h.position.set(0,.07,l*.04),h.rotation.z=l*.15,h.castShadow=!0,n.add(h)}const c=new q(new ao(.012,.026,8).rotateZ(Math.PI/2).translate(-.092,-.012,0),t);n.add(c);for(const l of[.03,-.03])a.add(Je(.02,.022,.02,[0,.02,l],e)),a.add(Je(.018,.008,.012,[-.012,.006,l],t));return a.add(ho(new H(0,.05,0),new H(.04,-.02,0),.03,.028,e)),a.scale.setScalar(1.6),$o(a),{group:a,update(l){const h=Math.sin(l*2*Math.PI/26);n.rotation.y=.7*Math.sign(h)*Math.pow(Math.abs(h),.7),n.rotation.z=.03*Math.sin(l*.4)}}}function ul(){const a=new pe;a.name="pet-robin";const e=bt(9206350,{repeat:[2,2]}),o=bt(16734738,{repeat:[2,2]}),t=bt(15326404),s=Lo(5917248),i=Lo(3024418),r=new ue({color:328451,roughness:.3}),n=pt(.046,.042,.04,[.014,.05,0],e);a.add(n),a.add(pt(.042,.04,.04,[-.036,.034,0],o)),a.add(pt(.026,.022,.024,[.02,.032,0],t));const c=new pe;c.position.set(-.042,.1,0),a.add(c),c.add(pt(.03,.03,.029,[0,0,0],e)),c.add(pt(.017,.016,.018,[-.012,-.016,0],o)),c.add(pt(.007,.007,.006,[-.02,.008,.016],r),pt(.007,.007,.006,[-.02,.008,-.016],r)),c.add(new q(new ao(.0065,.022,6).rotateZ(Math.PI/2).translate(-.04,-.004,0),i));for(const h of[.011,-.011])a.add(Di(new H(.005,.03,h),new H(.005,0,h),.004,.0035,s,6));const l=pt(.022,.006,.016,[.08,.07,0],e);return l.rotation.z=.5,a.add(l),a.scale.setScalar(4.6),$o(a),{group:a,update(h){const d=Math.sin(h*2*Math.PI/2.6);n.scale.y=1+.04*(d*.5+.5);const f=h/11%1;c.rotation.z=f<.04?.25*Math.sin(f/.04*Math.PI):0}}}function hl(){const a=new pe;a.name="pet-fox";const e=bt(12869674,{repeat:[4,4]}),o=bt(15920095),t=bt(1906452),s=Lo(854537),i=new ue({color:854278,roughness:.25}),r=Je(.2,.085,.09,[0,.24,0],e,[36,22]);r.geometry=vo(r.geometry,12869674,(f,u,m)=>u<.17&&f<-.02&&Math.abs(m)<.06?[15920095,.8]:u<.12?[1906452,.6]:null,6),a.add(r),a.add(Je(.075,.07,.07,[-.13,.19,0],o));for(const f of[.055,-.055])a.add(ho(new H(-.13,.19,f),new H(-.15,.02,f),.024,.014,e)),a.add(ho(new H(-.15,.07,f),new H(-.15,0,f),.016,.012,t)),a.add(ho(new H(.13,.19,f),new H(.14,.03,f),.03,.016,e)),a.add(ho(new H(.14,.07,f),new H(.14,0,f),.02,.014,t));const n=new pe;n.position.set(-.22,.33,0),n.rotation.z=.3,a.add(n),n.add(Je(.075,.06,.06,[0,0,0],e)),n.add(Je(.07,.03,.035,[-.09,-.025,0],o)),n.add(Je(.035,.025,.028,[-.085,-.005,0],e)),n.add(Je(.012,.011,.011,[-.128,-.01,0],s));for(const f of[1,-1])n.add(Je(.012,.01,.01,[-.05,.025,f*.035],i));const c=[];for(const f of[1,-1]){const u=new q(new ao(.038,.085,10,1).translate(0,.042,0),e);u.position.set(.03,.05,f*.04),u.rotation.z=-.1,u.rotation.x=f*.12,u.castShadow=!0;const m=new q(new ao(.02,.05,8,1).translate(0,.027,0),t);m.position.set(.03,.048,f*.04),m.rotation.copy(u.rotation),n.add(m),n.add(u),c.push(u)}const l=new Yt([[.18,.27,0],[.3,.25,.02],[.42,.2,.03],[.52,.14,.02]].map(f=>new H(...f))),h=new to(l,24,.062,12,!1);vo(h,12869674,(f,u,m)=>f>.44?[15920095,1]:null,7);const d=new q(h,e);return d.castShadow=!0,a.add(d),ss(a,.6,.24,.4),$o(a),{group:a,update(f){const u=Math.sin(f*2*Math.PI/3.4);r.scale.y=1+.018*(u*.5+.5),n.rotation.y=.04*Math.sin(f*.31),d.rotation.y=.06*Math.sin(f*.8);const m=f/19%1;c[0].rotation.z=-.1+(m<.03?.2*Math.sin(m/.03*Math.PI):0)}}}const dl=`
  varying vec2 uv0;
  varying vec3 vWorld;
  void main() {
    uv0 = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,fl=`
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
`,ml=`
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
`,pl=`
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
`;function It(a,e){const o=Math.max(0,-e-18)*.06,t=(St(a*.18+50,-e*.18+50,[100,100],4,3)-.5)*.25,s=Math.min(1,Math.abs(e)*.1),i=Math.max(0,St(a*.08+31,-e*.11+7,[80,80],3,17)-.38)*1.6,r=vl(Math.abs(a),2.5,13)*.55;return Pi(a,e)+t*s+(i+r)*s+o*St(a*.05+10,-e*.05+10,[40,40],3,9)*6}function vl(a,e,o){const t=Math.min(1,Math.max(0,(a-e)/(o-e)));return t*t*(3-2*t)}function gl(a,e,o){let t=0;for(const s of o){const i=a-s.x,r=e-s.z,n=.85*s.scale;if(Math.abs(i)>n||Math.abs(r)>n)continue;const c=1-Math.min(1,Math.hypot(i,r)/n);t=Math.max(t,.07*s.scale*c*c*(3-2*c))}return t}function Us(a,{lift:e=.6,from:o=1,to:t=15}={}){const s=a.onBeforeCompile,i=a.customProgramCacheKey;return a.onBeforeCompile=(r,n)=>{s.call(a,r,n),r.fragmentShader=r.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
        #ifdef FOG_EXP2
          float fogFactor = 1.0 - exp(- fogDensity * fogDensity * vFogDepth * vFogDepth);
        #else
          float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
        #endif
        float hazeLift = smoothstep(${o.toFixed(2)}, ${t.toFixed(2)}, vWorldPos.y);
        fogFactor *= mix(1.0, ${e.toFixed(3)}, hazeLift);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * mix(1.25, 1.0, hazeLift), fogFactor);
      #endif`)},a.customProgramCacheKey=()=>`${i.call(a)}|aerial${e}`,a}function xl(a,e,o,t){const s=new Float32Array(a.count);for(let i=0;i<t;i++){for(let r=0;r<o;r++)for(let n=0;n<e;n++){let c=0,l=0;for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++){const f=r+h,u=n+d;if(f<0||f>=o||u<0||u>=e)continue;const m=h||d?1:4;c+=a.getY(f*e+u)*m,l+=m}s[r*e+n]=c/l}for(let r=0;r<a.count;r++)a.setY(r,s[r])}}function _a(a,e,o,t,s=1){const i=Math.min(.85,.5*s),r=m=>1+m+m*m+m**3+m**4,n=r(.5)/r(i),c=220,l=90,h=new vt(a,e,c,l);h.rotateX(-Math.PI/2);const d=h.attributes.position,f=d.clone(),u=d.clone();for(let m=0;m<d.count;m++){const P=d.getX(m),g=d.getZ(m),p=P/a+.5,b=g/e+.5;let M=0,y=1,A=1,O=1;for(let ae=0;ae<5;ae++){const Z=1-Math.abs(St(p*4*A+t,b*2*A+t,[400,400],2,t+ae)*2-1),we=Z*Z*O;O=Math.min(1,we*2),M+=we*y,y*=i,A*=2.1}M*=n;const U=Math.sin(Math.PI*Math.min(1,Math.max(0,b)))*(1-Math.pow(Math.abs(p-.5)*2,4));d.setY(m,Math.max(0,M*o*U-1));const N=.68+.23*Math.cos(p*14+t)+.09*Math.sin(p*29+b*3);f.setY(m,(.16*M+N)*o*U*1.25);const Y=St(p*8+t,b*5,[20,20],3,t),I=Math.max(0,1-2.6*Math.abs(Math.sin(p*19+b*2+t+Y*2)));u.setY(m,(.69*M+I*(.55+.28*M))*o*U)}for(const m of[d,f,u])xl(m,c+1,l+1,2);return h.computeVertexNormals(),h.morphAttributes.position=[f,u],h.morphAttributes.normal=[f,u].map(m=>{const P=new oo;return P.setIndex(h.index),P.setAttribute("position",m),P.computeVertexNormals(),P.attributes.normal}),h}function zi(a,{night:e=!1,textures:o,quality:t="medium",seed:s=0,hiddenBase:i=[]}={}){const r=new ii(cr.night.fog,.025);a.fog=r;const n=new ri(9414856,1712688,.35);n.name="ambient-light",a.add(n);const c=new $a(12111344,1.6);c.name="moonlight",c.position.set(-7,12,4),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.camera.left=-16,c.shadow.camera.right=16,c.shadow.camera.top=16,c.shadow.camera.bottom=-16,c.shadow.camera.far=40,c.shadow.bias=-4e-4,c.shadow.normalBias=.03,c.shadow.radius=3,a.add(c);const l=ni(a,o.moon());l.material.uniforms.moonDirection.value.set(-.32,.3,-1).normalize();const h=o.pbr("snow",{},[30,30]),d=x=>ol(Co(new ue({...h,color:14674162,roughness:.9,normalScale:new We(1.2,1.2)}),{glints:1.5,glintScale:34}),{tracks:x}),f=d(!0),u=d(!1),m=[];for(let x=0;x<64;x++){const V=(x%2?1:-1)*((e?5:2.8)+x%8*.82+.55*Math.sin(x*3.1+s)),X=(e?-6:-2.5)-Math.floor(x/16)*4.5-x%5*.9,ie=.65+Math.abs(Math.sin(x*2.17+s*.4))*.8;m.push({x:V,z:X,y:It(V,X)-.05-.3*ie,scale:ie,rotation:x*.7+s,seed:x+1+s*97})}const P=[];for(let x=0;x<180;x++){const z=Math.floor(x/45),V=-38+x%45*1.75+Math.sin(x*7.1+s)*.8,X=-22-z*4.5-Math.abs(Math.sin(x*3.3))*3;if(Math.abs(V)<3&&z===0&&e)continue;const ie=1.1+Math.abs(Math.sin(x*1.9))*.9;P.push({x:V,z:X,y:It(V,X)-.1-.3*ie,scale:ie,rotation:x,seed:100+x})}const g=new vt(90,90,180,180),p=g.attributes.position,b=5,M=new Map,y=(x,z)=>x*1e3+z;for(const x of[...m,...P]){const z=y(Math.floor(x.x/b),Math.floor(x.z/b));M.has(z)||M.set(z,[]),M.get(z).push(x)}const A=[],O=new Float32Array(p.count*3);for(let x=0;x<p.count;x++){const z=p.getX(x),V=-p.getY(x),X=Math.floor(z/b),ie=Math.floor(V/b);A.length=0;for(let Ee=-1;Ee<=1;Ee++)for(let Ke=-1;Ke<=1;Ke++){const Pt=M.get(y(X+Ee,ie+Ke));Pt&&A.push(...Pt)}const Le=gl(z,V,A);p.setZ(x,It(z,V)-Le);let le=0;for(const Ee of A){const Ke=z-Ee.x,Pt=V-Ee.z,kt=2.2*Ee.scale;Math.abs(Ke)>kt||Math.abs(Pt)>kt||(le+=Math.exp(-(Ke*Ke+Pt*Pt)/(kt*kt*.35)))}const fe=Math.min(1,le*.45)*.28+Math.min(1,Le*6)*.08;O[x*3]=1-fe*1.15,O[x*3+1]=1-fe*.95,O[x*3+2]=1-fe*.6}g.setAttribute("color",new st(O,3)),g.computeVertexNormals(),f.vertexColors=!0,Us(f,{lift:.7,from:2,to:9});const U=new q(g,f);U.name="snow-ground",U.rotation.x=-Math.PI/2,U.receiveShadow=!0;const N=es({textures:o,hidden:ur(i),stands:[{trees:m,quality:t,foreground:!0},{trees:P,quality:t==="high"?"medium":"low"}]});a.add(...N.meshes,U);const Y=l.material.uniforms.time,I=hr(Y,{quality:t}),ae=e?-4.6:-3.2,Z=-27;I.position.set(ae,It(ae,Z)-.05,Z),I.rotation.y=.38,I.scale.setScalar(.85),Ts(a,{minX:ae-2.8,maxX:ae+2.8,minZ:Z-2.6,maxZ:Z+2.6});for(let x=-13;x>Z;x-=1.5){const z=ae*(8-x)/(8-Z),V=.9+(x- -13)/(Z- -13)*.9;Ts(a,{minX:z-V,maxX:z+V,minZ:x-.9,maxZ:x+.9})}a.add(I);const we=m.filter(x=>x.z<-5&&x.z>-15).sort((x,z)=>Math.abs(x.x)-Math.abs(z.x)).slice(0,5).map((x,z)=>{const V=x.scale*3.6,X=x.x-Math.sign(x.x)*V*.16,ie=x.z+V*.08;return{x:X,y:x.y+V*(.42+.1*(z%3)),z:ie,period:[14,19,23,29,17][z],groundY:It(X,ie)}}),Ce=dr(Y,we);a.add(Ce);const Q=o.pbr("stone",{tone:[.36,.35,.34],cells:3,seed:13},[1,1]),ee=Co(new ue({...Q,roughness:.95}),{snowCover:.3}),Pe=[21,5,38].map(x=>Fs({detail:t==="low"?8:14,seed:x}));function ze(x,z){const V=Qn(x,{thickness:z}),X=V.attributes.uv;for(let ie=0;ie<X.count;ie++)X.setXY(ie,X.getX(ie)*.006,X.getY(ie)*.006);return V}const Ie=new pe,Re=new pe;Ie.name="rocks",Re.name="rocks-snow";const ke=Pe.map(x=>new yt(x,ee,wa)),R=Pe.map(x=>new yt(ze(x,.2),u,wa));Ie.add(...ke),Re.add(...R);const se=Fs({detail:t==="low"?4:7,seed:63}),re=new yt(se,ee,16),ye=new Sa,me=new yt(ze(se,.26),u,16);for(let x=0;x<re.count;x++){const z=Le=>{const le=Math.sin((x+1)*12.9898+Le*78.233)*43758.5453;return le-Math.floor(le)},V=(z(1)*2-1)*10,X=-1.5-z(2)*17,ie=.2+z(3)*.17;ye.position.set(V,It(V,X)-ie*.3,X),ye.rotation.set((z(4)-.5)*.6,z(5)*6.3,(z(6)-.5)*.6),ye.scale.set(ie*(1+z(7)*.5),ie*(.7+z(8)*.4),ie),ye.updateMatrix(),re.setMatrixAt(x,ye.matrix),me.setMatrixAt(x,ye.matrix),re.setColorAt(x,new oe().setScalar(.8+z(9)*.35))}re.castShadow=re.receiveShadow=!0,re.computeBoundingSphere(),me.castShadow=me.receiveShadow=!0,me.computeBoundingSphere(),Ie.add(re),Re.add(me);for(const x of ke)for(let z=0;z<wa;z++)x.setColorAt(z,new oe(1,1,1));const be=new oe,K=new Sa;function j(x,[z,V,X],ie,Le){X*=Le;const le=It(z,V);K.position.set(z,le-X*.1,V),K.rotation.set(.07*Math.sin(x*2.3),x*1.3,.06*Math.cos(x*1.7)),K.scale.set(X*(1.15+.25*Math.sin(x*3.1)),X*(.9+.2*Math.cos(x*2.2)),X*(1+.2*Math.sin(x*1.4))),K.updateMatrix(),(ie==="slate"||ie==="moraine")&&(K.matrix.decompose(K.position,K.quaternion,K.scale),ie==="slate"?(K.scale.multiply(new H(1.7,.6,.92)),K.rotation.z=.08*Math.sin(x+1),K.position.y=le+K.scale.y*.17):(K.scale.multiply(new H(.84,1.3,1.14)),K.rotation.y+=x*.45),K.updateMatrix());const fe=x%ke.length,Ee=Math.floor(x/ke.length);ke[fe].setMatrixAt(Ee,K.matrix),R[fe].setMatrixAt(Ee,K.matrix);const Ke=.82+.3*(.5+.5*Math.sin(x*5.3+1.1));be.setRGB(Ke*(1+.05*Math.sin(x*2.9)),Ke,Ke*(1-.05*Math.sin(x*2.9))),ke[fe].setColorAt(Ee,be)}function E(x,{density:z,scale:V,layout:X}){const ie=_n({density:z,layout:X});ie.forEach((Le,le)=>j(le,Le,x,V)),ke.forEach((Le,le)=>{const fe=R[le];Le.count=fe.count=Math.max(0,Math.ceil((ie.length-le)/ke.length)),Le.instanceMatrix.needsUpdate=fe.instanceMatrix.needsUpdate=!0,Le.instanceColor&&(Le.instanceColor.needsUpdate=!0),Le.computeBoundingSphere(),fe.computeBoundingSphere()})}E("granite",{density:1,scale:1,layout:"auto"});for(const x of[...ke,...R])x.castShadow=x.receiveShadow=!0;a.add(Ie,Re);const Se={layout:"granite|1|1|auto",look:"granite|#ffffff|1",cap:1},he=ee.userData.enhanced.snowCover;function te(x,z){const V=x!=="none";if(Ie.visible=V,Re.visible=V&&z.snowCover>0,!V)return;const X=`${x}|${z.density}|${z.scale}|${z.layout}`;Se.layout!==X&&(E(x,z),Se.layout=X);const ie=`${x}|${z.tint}|${z.snowCover}`;Se.look!==ie&&(ee.color.setHex({granite:16777215,slate:10135475,moraine:13615010}[x]).multiply(new oe(z.tint)),ee.roughness=x==="moraine"?.69:.95,he.value=.18*z.snowCover,Se.look=ie),z.snowCover>0&&Se.cap!==z.snowCover&&(R.forEach((Le,le)=>{const fe=Le.geometry;Le.geometry=ze(Pe[le],.2*z.snowCover),fe.dispose(),Le.computeBoundingSphere()}),Se.cap=z.snowCover)}const ne=320,Ue=new Float32Array(ne*3),Xe=new Float32Array(ne),ot=new Float32Array(ne),je=new Float32Array(ne*3);let Ve=917;const Ye=()=>((Ve=Ve*16807%2147483647)-1)/2147483646,it=new oe;for(let x=0;x<ne;x++){const z=Ye()*Math.PI*2,V=Math.asin(.03+Ye()*.97);Ue[x*3]=Math.cos(z)*Math.cos(V)*60,Ue[x*3+1]=Math.sin(V)*60,Ue[x*3+2]=Math.sin(z)*Math.cos(V)*60,Xe[x]=Ye()*100,ot[x]=.12+Math.pow(Ye(),7)*2.2;const X=Ye();it.setRGB(...X<.2?[.72,.82,1]:X<.75?[.95,.95,1]:X<.92?[1,.9,.74]:[1,.76,.55]),je.set([it.r,it.g,it.b],x*3)}const de=new oo;de.setAttribute("position",new st(Ue,3)),de.setAttribute("phase",new st(Xe,1)),de.setAttribute("magnitude",new st(ot,1)),de.setAttribute("tint",new st(je,3));const ht=new et({uniforms:{time:{value:0}},vertexShader:ml,fragmentShader:pl,transparent:!0,depthWrite:!1,blending:Kt,fog:!1}),L=new Pa(de,ht);L.frustumCulled=!1,L.renderOrder=-9,L.name="stars",a.add(L);const w=new et({uniforms:{time:{value:0},intensity:{value:1},style:{value:0},auroraSpeed:{value:1},primary:{value:new oe(1,1,1)},secondary:{value:new oe(1,1,1)}},vertexShader:dl,fragmentShader:fl,transparent:!1,depthWrite:!1,side:zt,blending:Kt,fog:!1}),S=new q(new vt(110,30,1,1),w);S.position.set(4,16,-55),S.rotation.x=.25,S.renderOrder=-8,S.userData.noAO=!0,S.name="aurora",a.add(S);const T=il({fog:r,time:w.uniforms.time,moonDirection:l.material.uniforms.moonDirection.value});a.add(T.mist);let D=null;if(!e){const x=Us(Co(new ue({...o.pbr("stone",{tone:[.2,.21,.24],cells:10,seed:51},[18,6]),roughness:.95}),{snowCover:1,snowColor:13819114,glints:0}),{lift:.62,from:3,to:16});D=new q(_a(210,40,17,7,1.1),x),D.name="far-range",D.position.set(0,-1,-84),a.add(D)}const F={y:S.position.y,z:S.position.z,half:15};let W=null;function Ae(x){const z=Po(x);te(z.rockModel,Mt(z,"rockModel"));const V=Mt(z,"auroraModel");S.scale.y=V.height,S.position.y=F.y+F.half*(V.height-1)*Math.cos(S.rotation.x),S.position.z=F.z-F.half*(V.height-1)*Math.sin(S.rotation.x),w.uniforms.auroraSpeed.value=V.speed,w.uniforms.primary.value.set(V.primary),w.uniforms.secondary.value.set(V.secondary),w.uniforms.style.value={curtains:0,arc:1,ribbons:2}[z.auroraModel];const X=l.setMood(z.skyMood,z.moonLight);l.material.uniforms.starsOn.value=z.stars?{night:1,blueHour:.08,dusk:0}[z.skyMood]:0,r.color.setHex(X.fog),w.uniforms.intensity.value=({night:.55,blueHour:.08,dusk:.015}[z.skyMood]??.55)*V.intensity,L.visible=z.stars&&z.skyMood==="night",c.color.setHex(X.moonLight),c.intensity=1.6*z.moonLight*(z.skyMood==="night"?1:.8),n.intensity=.12+.3*X.ambient,Ta.glintDirection.value.copy(c.position).normalize(),Ta.glintStrength.value=z.moonLight,z.wildlife&&!W&&(W=hl(),W.group.position.set(-1.2,It(-1.2,-1.6),-1.6),W.group.rotation.y=.9,a.add(W.group),li(a,W.group,()=>{W.group.visible&&W.update(l.material.uniforms.time.value)})),W&&(W.group.visible=z.wildlife)}return{moonlight:c,aurora:S,auroraMaterial:w,stars:L,starMaterial:ht,fog:r,sky:l,applySettings:Ae,valleyMist:T,snowObstacles:N.snowObstacles,animateTrees:N.animateTrees,setTreesVisible(x){N.setTreesVisible(x),Ce.material.visible=x},hut:I,dispose:N.dispose}}const wl=`
  varying vec2 uv0;
  void main() {
    uv0 = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,bl=`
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
`;function yl(a,e={}){const o=zi(a,{...e,night:!0}),{textures:t}=e,s=t.pbr("stone",{tone:[.24,.25,.28],cells:10,seed:51},[18,6]),i=Co(new ue({...s,roughness:.95,normalScale:new We(1.5,1.5)}),{snowCover:1,snowColor:12109530,glints:0}),r={snowFloor:{value:-1e4},snowBoost:{value:0}},n=i.onBeforeCompile,c=i.customProgramCacheKey;i.onBeforeCompile=(y,A)=>{n.call(i,y,A),Object.assign(y.uniforms,r),y.fragmentShader=y.fragmentShader.replace("uniform float snowCover,",`uniform float snowFloor, snowBoost;
        uniform float snowCover,`).replace("return snowCover * smoothstep(.3, .72, normalize(vWorldNormal).y + n);","return snowCover * smoothstep(.3 - snowBoost, .72 - snowBoost, normalize(vWorldNormal).y + n) * smoothstep(snowFloor - 1.5, snowFloor + 1.5, vWorldPos.y);").replace("#include <fog_fragment>",`#ifdef USE_FOG
          #ifdef FOG_EXP2
            float fogFactor = 1.0 - exp(- fogDensity * fogDensity * vFogDepth * vFogDepth);
          #else
            float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
          #endif
          float hazeLift = smoothstep(1.0, 15.0, vWorldPos.y);
          fogFactor *= mix(1.0, .68, hazeLift);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * mix(1.25, 1.0, hazeLift), fogFactor);
        #endif`)},i.customProgramCacheKey=()=>`${c.call(i)}|snowline`;const l=i.userData.enhanced.snowColor.value.clone(),h=new pe;h.name="mountain-ranges";const d=[[0,-62,150,34,15,3],[-20,-48,90,22,9,11],[28,-50,80,20,8,19]];d.forEach(([y,A,O,U,N,Y])=>{const I=new q(_a(O,U,N,Y),i);I.position.set(y,-.3,A),I.receiveShadow=!0,I.name=`mountain-range-${h.children.length+1}`,h.add(I)}),a.add(h);const f=new et({uniforms:{time:{value:0},moonUv:{value:new H(.3,.6,0)},cloudStyle:{value:0},coverage:{value:1},cloudOpacity:{value:1},cloudSpeed:{value:1},litColor:{value:new oe(.34,.4,.52)},shadeColor:{value:new oe(.035,.045,.07)}},vertexShader:wl,fragmentShader:bl,transparent:!0,depthWrite:!1,side:zt,fog:!1}),u=new q(new vt(130,34),f);u.position.set(0,22,-58),u.rotation.x=.3,u.renderOrder=-7,u.userData.noAO=!0,u.name="clouds",a.add(u);const m=o.applySettings,P=u.position.y,g=new oe;let p=1,b="#ffffff|1";function M(y){for(const O of h.children)O.scale.y=y.height;y.roughness!==p&&(h.children.forEach((O,U)=>{const[,,N,Y,I,ae]=d[U],Z=O.geometry;O.geometry=_a(N,Y,I,ae,y.roughness),Z.dispose()}),p=y.roughness);const A=`${y.tint}|${y.snowLine}`;if(A!==b){const O=new oe(y.tint);i.color.copy(O),i.userData.enhanced.snowColor.value.copy(l).multiply(O),r.snowFloor.value=y.snowLine>1?(y.snowLine-1)*10:-1e4,r.snowBoost.value=y.snowLine<1?(1-y.snowLine)*.5:0,b=A}}return{...o,clouds:u,cloudMaterial:f,ranges:h,applySettings(y){const A=Po(y);m(A);const O=Mt(A,"cloudModel");f.uniforms.coverage.value=O.coverage,f.uniforms.cloudOpacity.value=O.opacity,f.uniforms.cloudSpeed.value=O.speed,u.position.y=P+(O.altitude-1)*16,g.set(O.tint),M(Mt(A,"ridgeModel")),f.uniforms.cloudStyle.value={bank:0,cirrus:1,billows:2}[A.cloudModel],h.visible=A.ridgeModel!=="none";for(const Y of h.children)Y.morphTargetInfluences[0]=+(A.ridgeModel==="foothills"),Y.morphTargetInfluences[1]=+(A.ridgeModel==="needles");const U=A.skyMood,N=U==="dusk"?[.9,.5,.35]:U==="blueHour"?[.45,.52,.7]:[.3,.36,.48];f.uniforms.litColor.value.setRGB(...N).multiplyScalar(.6+.4*A.moonLight).multiply(g),f.uniforms.shadeColor.value.setRGB(...U==="night"?[.03,.04,.065]:[.12,.12,.18]).multiply(g)}}}const Ml=`
  varying vec3 localPosition;
  void main() {
    localPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Sl=`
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
    int octaves = steps >= 30 ? 3 : 2;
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
`;function Tl(){return new et({uniforms:{time:{value:0},localCamera:{value:new H},steps:{value:24},smokeEnabled:{value:1},strength:{value:1},wind:{value:0},fluid:{value:null},brightness:{value:2.3},temperature:{value:0},flameShape:{value:new H(1,1,1)},flameSpread:{value:1},flameTint:{value:new oe(1,1,1)},flameIntensity:{value:1},loopPeriod:{value:0}},vertexShader:Ml,fragmentShader:Sl,transparent:!0,depthWrite:!1,fog:!1,blending:ci,blendSrc:Ps,blendDst:Cs,blendSrcAlpha:Ps,blendDstAlpha:Cs})}function Cl(a,e=0){if(e>0){const o=2*Math.PI/e,t=s=>Math.max(1,Math.round(s/o))*o;return .34*Math.sin(t(6.1)*a)+.24*Math.sin(t(9.7)*a+1.3)+.18*Math.sin(t(15.3)*a+4.1)+.24*Math.sin(t(2.3)*a+.7)}return .34*Math.sin(a*6.1)+.24*Math.sin(a*9.7+1.3)+.18*Math.sin(a*15.3+4.1)+.24*Math.sin(a*2.3+.7)}function Pl(a,e,o){const t=.15-a*.023,s=1+.07*Math.sin(e*7+o)+.035*Math.sin(e*13-a*6+o);return t*s}const Bs={wood:[.5,.34,.2],birch:[.93,.9,.84],split:[.92,.74,.48],driftwood:[.62,.6,.56]};function Is(a,e,o="wood"){const t=new $e(.13,.17,1.7,24,16),s=t.attributes.position,i=t.attributes.normal,r=new Float32Array(s.count*3),n=new Float32Array(s.count),c=new oe;for(let l=0;l<s.count;l++){const h=s.getX(l),d=s.getY(l),f=s.getZ(l),u=Math.atan2(h,f),m=Math.hypot(h,f),P=Math.abs(i.getY(l))>.5;if(m>0){const b=Pl(d,u,a);s.setXYZ(l,h/m*b,d,f/m*b)}const g=Math.max(0,1-Math.abs(d)/.85),p=.5+.5*Math.sin(u*11+d*9+a)*Math.sin(d*17+a);if(P){const b=m/.16,M=.5+.5*Math.sin(b*38+a),y=e?Math.min(1,Math.max(0,(b-.7)/.3)):0;c.setRGB(...Bs[o]??Bs.wood).multiplyScalar(.72+.2*M-.25*Math.max(0,.25-b)*4),c.lerp(new oe(.05,.035,.03),y*.9),n[l]=e?y*.35:0}else if(o==="birch"){const b=Math.sin(u*31+d*47+a)*Math.sin(d*19-u*7)>.8?1:0;c.setRGB(.92,.9,.85).multiplyScalar(.82+p*.22),c.lerp(new oe(.05,.04,.035),b*.85),c.lerp(new oe(.12,.085,.06),e?g*.3:0);const M=Math.max(0,-h/(m||1)),y=Math.max(0,-f/(m||1));n[l]=e?Math.min(1,(.2+.5*M+.3*y)*g):0}else if(e){const b=Math.max(0,h/(m||1)),M=Math.max(0,-h/(m||1)),y=Math.max(0,-f/(m||1)),A=Math.min(1,.55+.45*g);c.setRGB(...o==="driftwood"?[.4,.38,.35]:[.12,.085,.06]).lerp(new oe(.022,.018,.016),A),c.lerp(new oe(.16,.155,.15),b*g*.25*p),n[l]=Math.min(1,(.25+.75*Math.pow(g,.7))*(.35+.45*M+.35*y)*(.85+.15*Math.sin(d*2.3+a*3.1)))}else c.setRGB(.42,.3,.2).multiplyScalar(.75+p*.3),n[l]=0;r[l*3]=c.r,r[l*3+1]=c.g,r[l*3+2]=c.b}return t.setAttribute("color",new st(r,3)),t.setAttribute("emberHeat",new st(n,1)),t.computeVertexNormals(),t}const Al=`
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
`;function Dl(a,e=.4){const o={emberTime:{value:0},emberGain:{value:e}};a.userData.ember=o,a.onBeforeCompile=t=>{Object.assign(t.uniforms,o),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute float emberHeat;
        varying vec3 vCharPosition;
        varying vec3 vCharNormal;
        varying float vCharHeat;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vCharPosition = transformed;
        vCharNormal = objectNormal;
        vCharHeat = emberHeat;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        ${Al}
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
        }`)},a.customProgramCacheKey=()=>"charred-embers",a.needsUpdate=!0}function Hs(a,{count:e=3,burning:o=!0,name:t="log"}={}){const s=new pe,i=a?a.pbr("bark",{tone:[.5,.5,.5],seed:61},[1,2]):{},r=o?new So({map:i.map??null,normalMap:i.normalMap??null,vertexColors:!0,color:10132122}):new ue({...i,vertexColors:!0,roughness:1});o&&(r.emissive.setHex(16734736),r.emissiveIntensity=0,Dl(r));let n="wood";const c=M=>{const y=new pe;y.name=`${t}-${M+1}`;const A=new q(Is(M*1.7,o,n),r);A.castShadow=!0,A.receiveShadow=!0,o&&(A.onBeforeRender=f),y.add(A),y.rotation.z=Math.PI/2+(M-1)*.13,y.position.set((M-1)*.17,.42+M*.12,-2.2+M*.13),s.add(y)};for(let M=0;M<e;M++)c(M);let l=1,h=NaN,d=0;function f(){r.emissiveIntensity!==h&&(d=r.emissiveIntensity),h=r.emissiveIntensity=d*l}const u=r.color.clone(),m=new oe;let P,g;function p(M,y){if(M===e)return{x:(y-1)*.17,row:y,z:-2.2+y*.13,tilt:(y-1)*.13};const A=Math.min(4,Math.ceil((Math.sqrt(8*M+1)-1)/2)),O=I=>Math.max(Math.min(2,A),A-I);let U=0,N=y;for(;N>=O(U);)N-=O(U),U++;const Y=Math.min(O(U),M-(y-N));return{x:((N*7+U*3)%5-2)*.05,row:U,z:-2.2+(N-(Y-1)/2)*.27,tilt:(y*5%3-1)*.13}}function b(M,y={}){const A=Math.max(1,Math.round(y.count||e)),O=y.length??1,U=y.thickness??1;l=y.embers??1;const N=[M,A,O,U,y.barkTint??"#ffffff"].join("|");if(g===N)return;const Y=M==="yulelog",I=Y?1:A;for(;s.children.length<I;)c(s.children.length);r.color.copy(u).multiply(m.set(y.barkTint??"#ffffff")),s.visible=M!=="none";const ae=M==="kindling",Z=["birch","split","driftwood"].includes(M)?M:"wood";Z!==n&&(n=Z,s.children.forEach((Ce,Q)=>{const ee=Ce.children[0];ee.geometry.dispose(),ee.geometry=Is(Q*1.7,o,Z)}));const we=Y?1.9:1;s.children.forEach((Ce,Q)=>{if(Ce.visible=Q<I,Q>=I)return;const{x:ee,row:tt,z:Pe,tilt:ze}=Y?{x:0,row:0,z:-2.2,tilt:0}:p(A,Q);Ce.rotation.set(0,M==="crossed"?Q%2?-.52:.52:0,Math.PI/2+ze*(M==="driftwood"?1.6:1)),Ce.scale.set(U*we,O*(Y?.8:1),U*we*(M==="split"?.82:1)),ae&&Ce.scale.multiply(new H(.5,.75,.48));const[Ie,Re,ke]=ae?[.34,.075,.075]:[.42,.12,.15];Ce.position.set(ee,Ie-ke*(1-U*we)+tt*Re*(A===e?1:2)*U,Pe)}),P=M,g=N}return{root:s,glow:o?r:null,setModel:b,get model(){return P}}}const eo=.34;let Xo=null;function zl(){if(Xo||typeof document>"u")return Xo;const a=256,e=document.createElement("canvas");e.width=e.height=a;const o=e.getContext("2d"),t=a/2;let s=7;const i=()=>(s=s*16807%2147483647)/2147483647;o.fillStyle="#3a2716",o.fillRect(0,0,a,a);const r=o.createRadialGradient(t*1.04,t*.97,0,t,t,t*.94);r.addColorStop(0,"#8a6440"),r.addColorStop(.75,"#b48a5e"),r.addColorStop(.93,"#c9a77c"),r.addColorStop(1,"#4a321e"),o.fillStyle=r,o.beginPath(),o.arc(t,t,t*.94,0,Math.PI*2),o.fill();for(let n=3;n<t*.9;n+=2+i()*4){o.strokeStyle=`rgba(60,36,18,${.18+i()*.25})`,o.lineWidth=.6+i()*1.2,o.beginPath();for(let c=0;c<=64;c++){const l=c/64*Math.PI*2,h=n*(1+.04*Math.sin(l*3+n*.1)),d=t*1.04-n*.04+Math.cos(l)*h,f=t*.97+n*.03+Math.sin(l)*h;c?o.lineTo(d,f):o.moveTo(d,f)}o.stroke()}o.strokeStyle="rgba(25,14,6,.75)";for(let n=0;n<4;n++){const c=i()*Math.PI*2,l=t*(.1+i()*.3);o.lineWidth=1+i()*1.5,o.beginPath(),o.moveTo(t+Math.cos(c)*l,t+Math.sin(c)*l),o.lineTo(t+Math.cos(c+.05)*t*.92,t+Math.sin(c+.05)*t*.92),o.stroke()}return Xo=new ts(e),Xo.colorSpace=jt,Xo}function kl(a){const e=Object.hasOwn(a,"onBeforeCompile")?a.onBeforeCompile:null,o=Object.hasOwn(a,"customProgramCacheKey")?a.customProgramCacheKey.call(a):"";a.onBeforeCompile=(t,s)=>{t.vertexShader=t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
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
      #endif`),e?.call(a,t,s)},a.customProgramCacheKey=()=>`${o}|wl-log-uv`}let qo=null;function Gs(){if(qo||typeof document>"u")return qo;const a=1024,e=768,o=document.createElement("canvas");o.width=a,o.height=e;const t=o.getContext("2d");t.fillStyle="rgba(255,255,255,.07)",t.fillRect(0,0,a,e);let s=5;const i=()=>(s=s*16807%2147483647)/2147483647,r=1-.654,n=[];for(let c=0;c<3;c++)for(const[l,h]of[[0,r],[r,1]])n.push([c/3*a,(c+1)/3*a,l*e,h*e]);for(const[c,l,h,d]of n){const f=t.createLinearGradient(0,d,0,d-(d-h)*.35);f.addColorStop(0,"rgba(220,230,245,.14)"),f.addColorStop(1,"rgba(220,230,245,0)"),t.fillStyle=f,t.fillRect(c,h,l-c,d-h);for(const[u,m]of[[c,1],[l,-1]]){const P=(d-h)*(.16+i()*.1),g=t.createRadialGradient(u,d,0,u,d,P);g.addColorStop(0,"rgba(245,250,255,.5)"),g.addColorStop(.6,"rgba(240,247,255,.16)"),g.addColorStop(1,"rgba(240,247,255,0)"),t.fillStyle=g,t.fillRect(u-P,d-P,P*2,P),t.lineCap="round";for(let p=0;p<140;p++){const b=-i()*Math.PI/2,M=P*(.2+i()*.8),y=u,A=d,O=y+m*Math.cos(b)*M,U=A+Math.sin(b)*M;t.strokeStyle=`rgba(250,252,255,${.08+i()*.2})`,t.lineWidth=.5+i(),t.beginPath(),t.moveTo(y+m*i()*4,A),t.lineTo(O,U);for(let N=0;N<3;N++){const Y=i(),I=y+(O-y)*Y,ae=A+(U-A)*Y,Z=b+(i()-.5)*1.4,we=M*.25*i();t.moveTo(I,ae),t.lineTo(I+m*Math.cos(Z)*we,ae+Math.sin(Z)*we)}t.stroke()}}}return qo=new ts(o),qo.colorSpace=jt,qo}function Ll(a){a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      {
        // Givre : teinte propre, neutre et froide, à peine lumineuse ; il ne prend ni la lumière
        // chaude de la pièce ni le reflet spéculaire (sinon taches orangées et halo du bloom).
        float wlFrost = saturate((diffuseColor.a - .07) / .45);
        outgoingLight = mix(outgoingLight, vec3(.035, .042, .055), wlFrost);
        float wlF = pow(1. - saturate(abs(dot(normalize(normal), normalize(vViewPosition)))), 4.);
        diffuseColor.a = saturate(diffuseColor.a + wlF * .2 * (1. - wlFrost) + .02);
      }
      #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"wl-night-glass"}function El(a){const e=Object.hasOwn(a,"onBeforeCompile")?a.onBeforeCompile:null,o=Object.hasOwn(a,"customProgramCacheKey")?a.customProgramCacheKey.call(a):"";a.onBeforeCompile=(t,s)=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = saturate(mix(roughnessFactor * .82, 1., wlWear() * .6));`),e?.call(a,t,s)},a.customProgramCacheKey=()=>`${o}|wl-cabin-floor`,a.needsUpdate=!0}function Rl(a=.7,e=1.05){const o=new vt(a,e,28,42),t=o.attributes.position,s=.42,i=.06;for(let r=0;r<t.count;r++){const n=t.getX(r),c=e/2-t.getY(r)-.1;let l,h;if(c<s)l=0,h=c;else if(c<s+i*Math.PI/2){const u=(c-s)/i;l=-i*(1-Math.cos(u)),h=s+i*Math.sin(u)}else l=-i-(c-s-i*Math.PI/2),h=s+i+.02*(c-s);const d=Math.max(0,-l)/.5,f=.022*Math.sin(n*26+1.3)*d+.012*Math.sin(n*47)*d+.004*Math.sin(n*15+c*9);l+=.004*Math.sin(n*11+c*7)*(1-d),t.setXYZ(r,n*(1+.12*d),l,h+f)}return o.computeVertexNormals(),o}function Ol(a,{floor:e,textures:o,quality:t="medium",reflections:s=null}){const i=o.pbr("planks",{tone:[.55,.36,.21],planks:1,seed:12},[.45,1]),r=new ue({...i,roughness:.8,vertexColors:!0});kl(r);const n=new $e(.5,.5,1,28,1);n.rotateZ(Math.PI/2);{const C=n.attributes.uv,B=n.attributes.normal,G=[];for(let ce=0;ce<C.count;ce++){C.setXY(ce,C.getY(ce),C.getX(ce));const ge=Math.abs(B.getY(ce)),He=Math.abs(B.getX(ce))>.5?1:.42+.58*(1-Math.pow(ge,3));G.push(He,He*.97,He*.94)}n.setAttribute("color",new To(G,3))}const c=[],l=(C,B,G,ce,ge=!1)=>c.push({x0:C,x1:B,y:G,z:ce,alongZ:ge});let h=0;for(let C=eo/2;C<7;C+=eo*.92,h++){const B=C>1.65&&C<5.7,G=h%2?.18:0;B?(l(-7.6-G,-6.95,C,-4),l(-1.4,1.4,C,-4),l(6.95,7.6+G,C,-4)):l(-7.7-G,7.7+G,C,-4),l(-4.3-(.18-G),8.2,C,-7.5,!0),l(-4.3-(.18-G),8.2,C,7.5,!0)}const d=new ue({map:zl(),color:11569762,roughness:.9}),f=new yt(n,[r,d,d],c.length),u=new Sa,m=C=>{const B=Math.sin(C*127.1+311.7)*43758.5453;return B-Math.floor(B)},P=new oe;c.forEach(({x0:C,x1:B,y:G,z:ce,alongZ:ge},ve)=>{const He=B-C,Oe=(C+B)/2,Ze=1+.06*Math.sin(ve*12.9)+.04*(m(ve+3)-.5);ge?(u.position.set(ce,G,Oe),u.rotation.set(0,Math.PI/2,0)):(u.position.set(Oe,G,ce),u.rotation.set(0,0,0)),u.scale.set(He,eo*Ze,eo*Ze),u.updateMatrix(),f.setMatrixAt(ve,u.matrix);const rt=.7+.5*m(ve+7),nt=m(ve+11)*.3;P.setRGB(rt*(1-nt*.2),rt*(1-nt*.05),rt*(1+nt*.25)),f.setColorAt(ve,P)});const g=o.pbr("plaster",{tone:[.66,.61,.53]},[6,.2]),p=new ue({...g,roughness:.95}),b=new at(1,1,1),M=c.filter(({y:C})=>C+eo*.92<7),y=new yt(b,p,M.length);M.forEach(({x0:C,x1:B,y:G,z:ce,alongZ:ge},ve)=>{const He=B-C-.02,Oe=(C+B)/2,Ze=G+eo*.46;ge?(u.position.set(ce,Ze,Oe),u.rotation.set(0,Math.PI/2,0)):(u.position.set(Oe,Ze,ce),u.rotation.set(0,0,0)),u.scale.set(He,eo*.42,eo*.68),u.updateMatrix(),y.setMatrixAt(ve,u.matrix)}),y.receiveShadow=!0,f.add(y),f.castShadow=f.receiveShadow=!0,f.name="log-walls",y.name="log-chinking",a.add(f);const A=o.pbr("planks",{tone:[.42,.28,.17],planks:8,seed:14},[15.4/2.4,12.4/1.6]),O=new q(new vt(15.4,12.4),new ue({...A,roughness:.9,side:zt}));O.rotation.x=Math.PI/2,O.position.set(0,7,2),O.name="ceiling",a.add(O);const U=new ue({...o.pbr("planks",{tone:[.3,.19,.11],planks:1,seed:15},[1,4]),roughness:.8}),N=[];for(let C=-6;C<=6;C+=3){const B=new q(new at(.26,.32,12),U);B.position.set(C,6.8,2),B.castShadow=!0,B.name=`ceiling-beam-${N.length+1}`,a.add(B),N.push(B)}const Y=new ue({...o.pbr("planks",{tone:[.34,.21,.12],planks:1,seed:16}),roughness:.62}),I=new ft({color:16777215,map:Gs(),roughness:.03,transparent:!0,opacity:Gs()?1:.1,envMapIntensity:1.2,depthWrite:!1,specularIntensity:1});Ll(I);const ae=[];let Z="left",we=0;const Ce=(C,B,G,ce,ge,ve,He=.018)=>{const Oe=new q(new Dt(C,B,G,2,Math.min(He,C/2.2,B/2.2,G/2.2)),Y);return Oe.position.set(ce,ge,ve),Oe.castShadow=!0,Oe.receiveShadow=!0,a.add(Oe),Oe.name=`window-${Z}-bar-${++we}`,ae.push(Oe),Oe};for(const C of[-4.175,4.175]){Z=C<0?"left":"right",we=0,Ce(5.55,.14,.22,C,1.68,-3.9),Ce(5.55,.14,.22,C,5.66,-3.9),Ce(.14,4.05,.22,C-5.55/2,3.675,-3.9),Ce(.14,4.05,.22,C+5.55/2,3.675,-3.9),Ce(5.55+.36,.1,.05,C,5.66+.12,-3.78,.012);for(const He of[-1,1])Ce(.1,4.05+.3,.05,C+He*(5.55/2+.13),3.675,-3.78,.012);for(const He of[-1/6,1/6])Ce(.08,4.05,.1,C+He*5.55,3.675,-3.94,.012),Ce(.045,4.05,.06,C+He*5.55,3.675,-3.87,.01);Ce(5.55,.08,.1,C,4.3,-3.94,.012),Ce(5.55,.045,.06,C,4.3,-3.87,.01),Ce(5.55+.3,.07,.4,C,1.62,-3.75,.01);const ge=new q(new vt(5.55,4.05),I);ge.position.set(C,3.675,-3.95),ge.userData.noAO=!0,ge.renderOrder=2,ge.name=`window-${Z}-glass`,a.add(ge),ae.push(ge),s?.addPane(ge,5.55,4.05);const ve=fr(5.55-.1,.2,.2,C);ve.position.set(C,1.69,-4.14),a.add(ve),ae.push(ve)}const Q=4.6,ee=new _o(16761484,Q,16,2);ee.castShadow=!0,ee.shadow.mapSize.set(512,512),ee.shadow.bias=-.003,ee.shadow.radius=5;const tt=new q(new $e(.008,.008,1,6),new ue({color:1118481}));tt.name="pendant-cord",ee.name="pendant-light",tt.position.set(-1,0,1);const Pe=new Gt({color:new oe(1,.75,.45).multiplyScalar(12)}),ze=new q(new Ot(.08,16,12),Pe);ze.userData.noAO=!0;const Ie=new q(new Ot(.32,32,16,0,Math.PI*2,0,Math.PI*.55),new ft({color:16115404,roughness:.45,transparent:!0,opacity:.62,side:zt,emissive:16756848,emissiveIntensity:.8,clearcoat:1,clearcoatRoughness:.08}));Ie.userData.noAO=!0;const Re=new mr(16756066,0,14,.72,.55,2),ke=new pe;ke.name="pendant-lamp",a.add(ke),ke.add(tt);const R=4.45,se=6.95,re=new pe;re.position.set(-1,R,1),re.name="pendant-fixture",ke.add(re);const ye=(C,B)=>{C.position.set(0,B,0),re.add(C)};ze.name="pendant-bulb",Ie.name="pendant-shade",Re.name="pendant-downlight",ye(ee,-.25),ye(ze,-.15),ye(Ie,-.2),ye(Re,-.12),ye(Re.target,-5);const me={frosted:{color:16761484,point:1,spot:0,softness:5,bulb:1},lantern:{color:16766632,point:1.15,spot:0,softness:1.5,bulb:1.4},brass:{color:16755036,point:.35,spot:2.6,softness:3,bulb:.8},none:{color:16761484,point:0,spot:0,softness:5,bulb:1}},be=new ue({color:11371080,roughness:.34,metalness:.78}),K=new q(new ao(.43,.44,48,1,!0),be);be.side=zt,K.name="pendant-bell",ye(K,-.02);const j=new pe;j.name="pendant-cage",ye(j,-.15);const E=new at(.02,.54,.02);for(const C of[-.18,.18])for(const B of[-.18,.18]){const G=new q(E,be);G.position.set(C,0,B),j.add(G)}const Se=new at(.4,.035,.4);for(const C of[-.28,.28]){const B=new q(Se,be);B.position.y=C,j.add(B)}const he=new ft({...o.pbr("fabric",{tone:[.54,.24,.15],seed:52},[3,3]),roughness:.95,sheen:.85,sheenRoughness:.6,sheenColor:11038810}),te=new ft({...o.pbr("fabric",{plaid:!0,seed:54},[1.4,1.4]),roughness:.95,sheen:.7,sheenRoughness:.6,sheenColor:10121312,side:zt}),ne=new pe;ne.position.set(-4,0,.9),ne.rotation.y=.25;const Ue=(C,B)=>{const G=C.attributes.position;C.computeBoundingBox();const{min:ce,max:ge}=C.boundingBox;for(let ve=0;ve<G.count;ve++){const He=(G.getX(ve)-ce.x)/(ge.x-ce.x)*2-1,Oe=(G.getZ(ve)-ce.z)/(ge.z-ce.z)*2-1,Ze=(G.getY(ve)-ce.y)/(ge.y-ce.y)*2-1,rt=(1-He*He)*(1-Math.min(1,Oe*Oe))*Math.max(0,Ze);G.setY(ve,G.getY(ve)+rt*B)}return C.computeVertexNormals(),C},Xe=(C,B,G,ce,ge,ve,{material:He=he,rx:Oe=0,puff:Ze=0,radius:rt=.08}={})=>{const nt=new Dt(C,B,G,4,Math.min(rt,B/2.2,C/2.2));Ze&&Ue(nt,Ze);const dt=new q(nt,He);return dt.position.set(ce,ge,ve),dt.rotation.x=Oe,dt.castShadow=!0,dt.receiveShadow=!0,ne.add(dt),dt},ot=new ft({color:3806992,roughness:.9,sheen:.6,sheenColor:9067080}),je=new $e(.009,.009,1,8,1).rotateZ(Math.PI/2),Ve=(C,B,G,ce)=>{for(const ge of[-1,1]){const ve=new q(je,ot);ve.scale.x=B-.1,ve.position.set(0,ge*(G/2-.012),ce/2-.012),C.add(ve)}};Xe(2.1,.26,.95,0,.24,0,{radius:.05}),Xe(2.1,.62,.24,-0,.66,-.43,{radius:.07});for(const C of[-1,1]){Xe(.24,.46,.95,C*.99,.53,0,{radius:.1});const B=new q(new ui(.13,.72,6,16),he);B.rotation.x=Math.PI/2,B.position.set(C*1,.78,.02),B.castShadow=B.receiveShadow=!0,ne.add(B)}for(const C of[-.44,.44]){const B=Xe(.86,.17,.8,C,.45,.07,{puff:.06,radius:.07}),G=Xe(.84,.48,.18,C,.78,-.25,{rx:-.18,puff:.05,radius:.08});Ve(B,.86,.17,.8),Ve(G,.84,.48,.18)}const Ye=Xe(.42,.4,.13,-.62,.73,-.07,{material:te,rx:-.35,puff:.04,radius:.06});Ye.rotation.y=.3;const it=new q(Rl(),te);it.position.set(.45,.6,.02),it.rotation.y=-.12,it.castShadow=it.receiveShadow=!0,ne.add(it);const de=U.clone(),ht=new fo([[0,0],[.03,0],[.04,.07],[.045,.1],[0,.1]].map(([C,B])=>new We(C,B)),12),L=new pe;L.name="seating",ne.name="sofa",L.add(ne);const w=new pe,S=new pe;w.name="armchair",S.name="bench",L.add(w,S),a.add(L);const T=new ft({...o.pbr("fabric",{seed:53}),color:4351067,roughness:.84,sheen:1,sheenColor:10727843});for(const C of[-.95,.95])for(const B of[-.38,.38]){const G=new q(ht,de);G.position.set(C,0,B),G.castShadow=!0,ne.add(G)}for(const C of[w,S]){C.position.set(-4,.02,.9),C.rotation.y=.3;const B=C===w,G=B?1:2,ce=(ge,ve,He,Oe,Ze,rt,nt)=>{const dt=new q(new Dt(ge,ve,He,2,Math.min(.07,ve/3)),nt);return dt.position.set(Oe,Ze,rt),dt.castShadow=dt.receiveShadow=!0,C.add(dt),dt};for(const ge of[-1,1])for(const ve of[-1,1])ce(.09,.43,.09,ge*G*.42,.215,ve*.29,de);if(ce(G,B?.24:.13,.78,0,.49,0,B?T:de),ce(G,B?.79:.24,.13,0,.89,-.34,B?T:de).rotation.x=-.09,B)for(const ge of[-.49,.49])ce(.14,.28,.7,ge,.69,0,T);else for(const ge of[-.82,.82])ce(.07,.53,.07,ge,.69,-.38,de)}const D={sofa:{span:1.7,y:.73,z:-.07},armchair:{span:.66,y:.8,z:-.17},bench:{span:1.5,y:.74,z:-.2}},F={},W=(C,B)=>{const G=`${C.name}:${B}`;if(F[G])return F[G];const{span:ce,y:ge,z:ve}=D[C.name],He=Math.min(1,ce/B/.46),Oe=new pe;Oe.name="cushions";for(let Ze=0;Ze<B;Ze++){const rt=new q(Ye.geometry,Ze%2?C===w?he:T:te);rt.position.set(((Ze+.5)/B-.5)*ce,ge-(1-He)*.2,ve),rt.rotation.set(-.35,Math.sin(Ze*2.3+B)*.25,Math.sin(Ze*4.1)*.08),rt.scale.setScalar(He),rt.castShadow=rt.receiveShadow=!0,Oe.add(rt)}return C.add(Oe),F[G]=Oe};e?.material?.isMeshStandardMaterial&&(El(e.material),e.material.color.multiplyScalar(1.18));const Ae=new _o(16752742,0,18,1);Ae.name="cabin-bounce",Ae.castShadow=!1,Ae.position.set(-.8,.55,.6),a.add(Ae);for(const C of[-1,1]){const B=uo(7,.6,{kind:"edge",opacity:.5});B.rotation.set(Math.PI/2,0,-C*Math.PI/2,"ZYX"),B.position.set(C*(7.33-.3),3.5,-3.8),a.add(B)}const x=(C,B,G,ce)=>{const ge=uo(C,.6,{kind:"edge",opacity:.55});ge.position.set(B,.004,G),ge.rotation.y=ce,a.add(ge)};x(15,0,-3.83+.3,0);for(const C of[-1,1])x(12,C*(7.33-.3),2,-C*Math.PI/2);ne.add(uo(2.3,1.05,{opacity:.8})),w.add(uo(1.05,.85,{opacity:.75})),S.add(uo(2.05,.8,{opacity:.65})),Fa(he,[7,7],{strength:.22,relief:.5}),Fa(te,[14,14],{strength:.2,relief:.45}),Fa(T,[26,26],{strength:.14,relief:.3});const z=pr(o,4.4,3);z.rotation.y=.08,z.position.set(-.6,.012,1.2),z.receiveShadow=!0,a.add(z);const V=ni(a,o.moon(),{radius:60});V.material.uniforms.moonDirection.value.set(-.3,.25,-1).normalize();const X=new $a(12111344,1.2);X.name="outdoor-moonlight",X.target.position.set(0,0,-12);const ie=V.material.uniforms.moonDirection.value.clone().setY(.75).normalize();X.position.copy(X.target.position).addScaledVector(ie,30),X.castShadow=!0,X.shadow.mapSize.set(1024,1024),Object.assign(X.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:65}),X.shadow.bias=-3e-4,X.shadow.normalBias=.025,a.add(X,X.target);const Le=Co(new ue({...o.pbr("snow",{},[10,10]),color:14674162,roughness:.9}),{glints:1}),le=new vt(70,40,120,60),fe=le.attributes.position;for(let C=0;C<fe.count;C++){const B=fe.getX(C),G=fe.getY(C),ce=Math.max(0,G-2);fe.setZ(C,(St(B*.08+7,G*.08+7,[60,60],4,5)-.4)*.25*Math.min(1,ce)+Math.pow(ce/20,2)*4*St(B*.04,G*.04,[30,30],3,6))}le.computeVertexNormals();const Ee=new q(le,Le);Ee.rotation.x=-Math.PI/2,Ee.position.set(0,-.05,-24),Ee.receiveShadow=!0,Ee.name="outdoor-ground",a.add(Ee);const Ke=(C,B)=>{const G=-(B+24),ce=Math.max(0,G-2);return-.05+(St(C*.08+7,G*.08+7,[60,60],4,5)-.4)*.25*Math.min(1,ce)+Math.pow(ce/20,2)*4*St(C*.04,G*.04,[30,30],3,6)},Pt=[];for(let C=0;C<112;C++){const B=-16+C*37%97/97*32,G=-7.5-C*13%61/61*22;Pt.push({x:B,z:G,y:Ke(B,G)-.1,scale:.8+C%5*.15+Math.max(0,-G-15)*.03,rotation:C*.7,seed:200+C})}const kt=es({textures:o,stands:[{trees:Pt,quality:t,foreground:!0}],throughWindow:!0});a.add(...kt.meshes),a.fog=new ii(1055270,.018);const Da=vr(a,{x:0,width:80,color:As(1055270),layers:[{z:-11,y:-.4,height:3,opacity:.22},{z:-17,y:-.3,height:5,opacity:.3},{z:-24,y:0,height:8,opacity:.4},{z:-33,y:.6,height:12,opacity:.5}]});return{interiorLight:ee,sky:V,outside:X,architecture:{logs:f,ceiling:O,beams:N,glazing:ae},seats:L,setTreesVisible:kt.setTreesVisible,applySettings(C){Ka(z,Ao("rugModel",C.rugModel)),z.setParams(Mt(C,"rugModel"));const B=Ao("seatModel",C.seatModel),G=Mt(C,"seatModel");Ka(L,B);for(const nt of[ne,w,S])nt.scale.setScalar(G.scale);na(he,G.fabricTint),na(T,G.fabricTint),na(te,G.fabricTint),na(de,G.woodTint);const ce=G.cushions>0&&B!=="none"?W(L.getObjectByName(B),G.cushions):null;for(const nt of Object.values(F))nt.visible=nt===ce;Ye.visible=!ce;const ge=Ao("lampModel",C.lampModel),ve=Mt(C,"lampModel");ke.visible=ge!=="none"&&C.lamps!==!1,Ie.visible=ge==="frosted",j.visible=ge==="lantern",K.visible=ge==="brass";const He=(se-R)*ve.drop;tt.scale.y=He,tt.position.y=se-He/2,re.position.y=se-He,re.scale.setScalar(ve.scale);const Oe=me[ge]??me.frosted;ee.color.copy(Na(new oe(Oe.color),ve.lightColor)),Re.color.copy(ee.color),ee.shadow.radius=Oe.softness,Ie.material.emissive.copy(Na(new oe(16756848),ve.lightColor));const Ze=V.setMood(C.skyMood,C.moonLight);V.material.uniforms.starsOn.value=C.stars?{night:1,blueHour:.08,dusk:0}[C.skyMood]:0,a.fog.color.setHex(Ze.fog),Da.setColor(As(Ze.fog)),X.color.setHex(Ze.moonLight),X.intensity=1.2*C.moonLight;const rt=ke.visible?Q*C.cabinLight*ve.intensity:0;ee.intensity=rt*Oe.point,Ae.intensity=.9+.35*rt,Ae.color.copy(ee.color).lerp(new oe(16751184),.5),Re.intensity=rt*Oe.spot,Pe.color.copy(Na(new oe(1,.75,.45),ve.lightColor)).multiplyScalar(12*Oe.bulb*Math.max(.02,C.cabinLight*ve.intensity)),Ie.material.emissiveIntensity=.8*C.cabinLight*ve.intensity,Ta.glintDirection.value.set(-.3,.5,-1).normalize(),Ta.glintStrength.value=C.moonLight},dispose:kt.dispose}}const ea={body:0,head:1,ear:2,tail:3};function ta(a,e,o=null){const t=a.attributes.position.count;return a.setAttribute("catPart",new st(new Float32Array(t).fill(e),1)),a.setAttribute("catSpine",new st(o??new Float32Array(t),1)),a}function Fl(){const a=new Ot(1,40,24),e=a.attributes.position,o=new Float32Array(e.count),t=.2,s=.12,i=.125,r=.17,n=(l,h,d)=>Math.exp(-Math.pow((l-h)/d,2));for(let l=0;l<e.count;l++){const h=e.getX(l),d=e.getY(l),f=e.getZ(l),u=1+.1*h+.13*n(h,.55,.3)+.1*n(h,-.45,.28),m=1+.1*n(h,.55,.3)+.08*n(h,-.45,.28);let P=d*s*m,g=f*i*u;P=Math.max(P,-s*.62)+s*.62;const p=h*t/r,b=r+g;e.setXYZ(l,Math.sin(p)*b,P,r-Math.cos(p)*b),o[l]=h}const c=a.index.array;for(let l=0;l<c.length;l+=3){const h=c[l+1];c[l+1]=c[l+2],c[l+2]=h}return a.computeVertexNormals(),ta(a,ea.body,o)}function Nl(){const a=[[.25,.06,.07],[.28,.05,-.05],[.2,.04,-.15],[.02,.035,-.19],[-.14,.034,-.17],[-.25,.032,-.1],[-.31,.03,-.03]].map(l=>new H(...l)),e=new Yt(a),o=48,t=10,s=new to(e,o,.034,t,!1),i=s.attributes.position,r=new H,n=new H;for(let l=0;l<=o;l++){const h=l/o,d=1-.62*h*h;e.getPointAt(h,r);for(let f=0;f<=t;f++){const u=l*(t+1)+f;n.fromBufferAttribute(i,u).sub(r).multiplyScalar(d),n.y*=.85,i.setXYZ(u,r.x+n.x,Math.max(0,r.y+n.y),r.z+n.z)}}s.computeVertexNormals();const c=new Float32Array(i.count);for(let l=0;l<i.count;l++)c[l]=1+Math.floor(l/(t+1))/o;return ta(s,ea.tail,c)}function Ul(){const a=new Ot(.076,32,20);a.scale(1.02,.9,1.14);const e=a.attributes.position;for(let o=0;o<e.count;o++){const t=e.getX(o),s=e.getY(o);t<-.02&&e.setX(o,t*(1+.3*Math.max(0,.4-s/.07)))}return a.computeVertexNormals(),ta(a,ea.head)}function Ws(a){const e=new ao(.04,.066,12,3);return e.scale(1,1,.42),e.rotateZ(.2),e.rotateX(a*.42),e.translate(-.004,.07,a*.05),ta(e,ea.ear)}function Bl(a){const e=new ao(.024,.042,12,2);return e.scale(1,1,.3),e.rotateZ(.2),e.rotateX(a*.42),e.translate(-.004,.067,a*.058),e}function Il(a,{scale:e=1}={}){const o=new pe;o.name="sleeping-cat";const t=9,s=.011,i=p=>{const b=new ft({color:11036730,roughness:.9,sheen:.6,sheenRoughness:.6,sheenColor:8018496});return b.onBeforeCompile=M=>{M.uniforms.catTime=a,M.uniforms.catShell={value:p},M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
        uniform float catTime, catShell;
        attribute float catPart, catSpine;
        varying float vCatPart, vCatSpine;
        varying vec3 vCatLocal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vCatPart = catPart; vCatSpine = catSpine; vCatLocal = position;
        // Poils plus longs sur le dos, ras sur le museau et les oreilles, couchés vers l'arrière.
        float furLength = ${s} * (catPart > 1.5 && catPart < 2.5 ? .25 : catPart > .5 && catPart < 1.5 ? .55 : 1.) * catShell;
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
        }`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)},b.customProgramCacheKey=()=>"wl-sleeping-cat",b},r=i(0),n=Array.from({length:t},(p,b)=>i((b+1)/t)),c=(p,b)=>{const M=new q(p,r);return M.castShadow=M.receiveShadow=!0,b.add(M),n.forEach((y,A)=>{const O=new q(p,y);O.receiveShadow=!0,O.renderOrder=A+1,M.add(O)}),M},l=(p,b=0,M=0,y=0)=>{const A=c(p,o);return A.position.set(b,M,y),A};l(Fl()),l(Nl());const h=new pe;h.position.set(-.2,.095,.08),h.rotation.set(.1,-.6,-.08),o.add(h);for(const p of[Ul(),Ws(1),Ws(-1)])c(p,h);const d=new ue({color:15312032,roughness:.75});for(const p of[1,-1])h.add(new q(Bl(p),d));const f=new q(new Ot(.011,12,8).scale(.7,.8,1.1),d);f.position.set(-.091,-.006,0),h.add(f);const u=new ue({color:2758674,roughness:.6}),m=(p,b)=>.0775*Math.sqrt(Math.max(0,1-Math.pow(p/.0684,2)-Math.pow(b/.0866,2)));for(const p of[1,-1]){const b=p*.036,M=[];for(let A=-1;A<=1.001;A+=.25){const O=b+p*.013*A,U=.019+.005*A*A;M.push(new H(-m(U,O)-.002,U,O))}const y=new q(new to(new Yt(M),12,.0032,6,!1),u);h.add(y)}const P=ta(new Ot(.028,12,8).scale(1.6,.7,1),ea.head);for(const p of[.035,.085])l(P,-.2,.016,p);const g=uo(.62,.5,{kind:"round",opacity:.55});return g.position.set(0,.003,-.02),o.add(g),o.scale.setScalar(e),o}const Hl=`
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
`,Gl=`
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
`;function Wl(){const a=[];for(let e=0;e<=16;e++){const o=e/16;a.push(new We(Math.sin(Math.PI*Math.pow(o,.62))*.02*(1-o*.5),o*.11))}return new fo(a,20)}function jl(a,e,o=!1){const s=[],i=[[0,0],[.0624,0],[.063,.004],[.0612,a*.5],[.06,a-.012],[.059399999999999994,a-.004],[.0573,a],[.054,a-.004],[.0468,a-.016],[.03,a-.022],[.012,a-.024],[0,a-.023]];for(const[g,p]of i)s.push(new We(g,p));const r=new fo(s,40);{const g=r.attributes.position;for(let p=0;p<g.count;p++){const b=g.getY(p);if(b<a-.03)continue;const M=Math.atan2(g.getZ(p),g.getX(p)),y=Math.hypot(g.getX(p),g.getZ(p))>.06*.85?1:.35;g.setY(p,b+y*(.007*Math.sin(M+e)+.004*Math.sin(M*3+e)+.0025*Math.sin(M*7+e*2.3)))}}const n=[r.toNonIndexed()];let c=e*9301+49297;const l=()=>(c=(c*9301+49297)%233280)/233280,h=3+Math.floor(l()*3),d=h+(o?5:0);for(let g=0;g<d;g++){const p=g<h?Math.min(.14,a*.45):Math.min(.3,a*.8),b=.025+l()*p,M=.006+l()*.005,y=new ui(M,b,4,8);y.scale(.6,1,1);const A=l()*Math.PI*2;y.rotateY(-A),y.translate(Math.cos(A)*(.06*1.01),a-b/2-.004,Math.sin(A)*(.06*1.01)),n.push(y.toNonIndexed())}for(const g of n)g.deleteAttribute("uv"),g.setAttribute("uv",new st(new Float32Array(g.attributes.position.count*2),2));const f=pi(n),u=f.attributes.position,m=new Float32Array(u.count),P=new Float32Array(u.count);for(let g=0;g<u.count;g++)m[g]=Math.exp(-Math.max(0,a-u.getY(g))/.045),P[g]=Math.min(1,Math.max(0,u.getY(g)/a));return f.setAttribute("waxGlow",new st(m,1)),f.setAttribute("waxHeight",new st(P,1)),f.translate(0,-a/2,0),f.computeVertexNormals(),f}function Vl(){const a=new ft({color:14075560,roughness:.55,sheen:.6,sheenColor:16769724,sheenRoughness:.5}),e={value:1};return a.userData.waxGlow=e,a.onBeforeCompile=o=>{o.uniforms.waxGlowLevel=e,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},a.customProgramCacheKey=()=>"wl-wax-sss",a}function Do(a,e,o){const t=new Float32Array(e*e);let s=o;for(let i=0;i<t.length;i++)t[i]=(s=s*16807%2147483647)/2147483647;return(i,r)=>{const n=i/a*e,c=r/a*e,l=Math.floor(n),h=Math.floor(c),d=n-l,f=c-h,u=d*d*(3-2*d),m=f*f*(3-2*f),P=(g,p)=>t[(p%e+e)%e*e+(g%e+e)%e];return P(l,h)*(1-u)*(1-m)+P(l+1,h)*u*(1-m)+P(l,h+1)*(1-u)*m+P(l+1,h+1)*u*m}}function ki(a,e,o,t=!0){const s=new Uint8Array(a*e*4);for(let r=0;r<e;r++)for(let n=0;n<a;n++)s.set(o(n,r),(r*a+n)*4);const i=new Vt(s,a,e,Ro);return t&&(i.colorSpace=jt),i.wrapS=i.wrapT=ko,i.magFilter=Wt,i.minFilter=fi,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Xl(){const e=Do(128,6,7),o=Do(128,23,11),t=Do(128,64,13);return ki(128,128,(s,i)=>{const r=Math.min(1,Math.max(0,(e(s,i)*.65+o(s,i)*.35-.58)/.14)),n=.85+.3*t(s,i),c=[28,27,27].map(h=>h*n),l=[92+30*o(s,i),46+12*t(s,i),26];return[...c.map((h,d)=>h+(l[d]-h)*r*.75),255]})}function ql(){const o=Do(128,9,17),t=Do(128,31,19),s=Do(128,90,23);return ki(128,48,(i,r)=>{const n=r/48,c=Math.min(1,Math.min(i,127-i)/(128*.12)),l=Math.max(0,o(i,r*2.6)*.6+t(i,r*2.6)*.4-.62+.55*n*n)*1.8,h=Math.min(1,l*c)*(.55+.45*s(i,r*2.6)),d=180+50*s(i,r*2.6);return[d,d*.98,d*.95,Math.round(255*Math.min(.85,h))]})}function js(){const e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let s=0;s<64;s++){const i=Math.min(1,Math.hypot(s+.5-32,t+.5-32)/32),r=(.9*Math.exp(-i*i*30)+.3*Math.exp(-i*i*6))*(1-i*i),n=(t*64+s)*4;e[n]=255,e[n+1]=180+40*Math.exp(-i*i*20),e[n+2]=110+50*Math.exp(-i*i*30),e[n+3]=Math.round(255*Math.min(1,r))}const o=new Vt(e,64,64,Ro);return o.colorSpace=jt,o.magFilter=Wt,o.minFilter=fi,o.generateMipmaps=!0,o.needsUpdate=!0,o}function qe(a,e,o,t,s,i,{cast:r=!0,receive:n=!0}={}){const c=new q(e,o);return c.position.set(t,s,i),c.castShadow=r,c.receiveShadow=n,a.add(c),c}function Vs(a,e,o,t=1,s=[1,1,1]){const i=new at(a,e,o,...s),r=i.attributes.uv,n=i.attributes.normal;for(let c=0;c<r.count;c++){const l=Math.abs(n.getX(c)),h=Math.abs(n.getY(c)),d=l>.5?o:a,f=h>.5?o:e;r.setXY(c,r.getX(c)*d/t,r.getY(c)*f/t)}return i}const Yl=`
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
`;function Xs(a,e,{plaster:o=!1,planks:t=!1}={}){const s=Object.hasOwn(a,"onBeforeCompile")?a.onBeforeCompile:null,i=Object.hasOwn(a,"customProgramCacheKey")?a.customProgramCacheKey.call(a):"";a.onBeforeCompile=(r,n)=>{s?.call(a,r,n),Object.assign(r.uniforms,e),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRoomPos;`).replace("#include <project_vertex>",`#include <project_vertex>
        vRoomPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${Yl}`).replace("#include <map_fragment>",`#include <map_fragment>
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
        }`)},a.customProgramCacheKey=()=>`${i}|room:${o?1:0}${t?1:0}`,a.needsUpdate=!0}function Kl(a,e,{width:o,depth:t,wallZ:s,window:i},r,n){const c={roomFirePos:{value:new H},roomFire:{value:0},roomBox:{value:new zo(o/2,s,7,t)},roomPlanks:{value:1}};e.setSurfaces.onChange=g=>{c.roomPlanks.value=g==="classic"?1:0};const l=()=>{r.getWorldPosition(c.roomFirePos.value),c.roomFire.value=n.visible&&r.visible?r.intensity*.012:0};Xs(e.plaster,c,{plaster:!0});const h=e.floor.material;Xs(h,c,{planks:!0}),h.roughness=.46,h.normalScale.setScalar(.35),Object.assign(e.surfaces.floor.base,{roughness:h.roughness,normalScale:h.normalScale.clone()}),e.floor.onBeforeRender=l;let d=null,f=null;a.traverse(g=>{const p=g.geometry?.parameters;!g.isMesh||g.geometry.type!=="BoxGeometry"||(Math.abs(p.width-o)<.001&&Math.abs(p.height-.16)<.001&&(g.visible=!1),i&&Math.abs(p.width-(i.w+.35))<.001&&Math.abs(p.height-.06)<.001&&(d=g,f=g.material))});const u=new ue({color:12432290,roughness:.5}),m=(g,p,b,M,y,A,O=0)=>{const U=new q(p,b);return U.name=g,U.position.set(M,y,A),U.rotation.y=O,U.castShadow=U.receiveShadow=!0,a.add(U),U},P=(g,p,b,M,y)=>{m(`skirting-${g}`,new at(p,.2,.028),u,b,.1,M,y),m(`skirting-${g}-moulding`,new $e(.016,.016,p,8),u,b,.2,M,y).rotation.set(0,y,Math.PI/2,"YXZ")};P("back",o,0,s+.064,0);for(const g of[-1,1])P(g<0?"left":"right",t,g*(o/2-.014),s+t/2,g*Math.PI/2);if(i&&f){const{x:g,y:p,w:b,h:M}=i,y=g-b/2,A=g+b/2,O=p-M/2,U=p+M/2,N=.13,Y=.032,I=s+Y/2;m("window-casing-left",new at(N,M+N,Y),f,y-N/2,p+N/2,I),m("window-casing-right",new at(N,M+N,Y),f,A+N/2,p+N/2,I),m("window-casing-top",new at(b+N*2,N,Y),f,g,U+N/2,I),m("window-casing-cap",new at(b+N*2+.08,.045,Y+.03),f,g,U+N+.022,I+.015),d&&(d.geometry.dispose(),d.geometry=new at(b+N*2+.12,.045,.52),d.position.set(g,O-.0225,s+.1)),m("window-apron",new at(b+N*2,.12,Y),f,g,O-.045-.06,I)}}const Zl=new oe(16757611),Ql=new oe(12375295);function _l(a,e){const o=e.roomLight??1,t=e.roomLightTint??0,s=t>=0?Zl:Ql,i=Math.abs(t)*.6;for(const r of a)r.color.copy(r.base).lerp(s,i),r.light?r.light.intensity=r.intensity*o:r.color.multiplyScalar(o)}function Jl(a,e,o){const t=new pe;t.name="wall-sconce",t.position.set(a,e,o);const s=new ue({color:11044170,metalness:.85,roughness:.35});qe(t,new $e(.06,.06,.02,24).rotateZ(Math.PI/2),s,.01,-.12,0),qe(t,new $e(.012,.012,.2,8).rotateZ(Math.PI/2),s,.1,-.1,0);const i=qe(t,new $e(.09,.14,.2,32,1,!0),new ue({color:15391938,emissive:16754778,emissiveIntensity:2.2,roughness:.95,side:zt}),.2,0,0,{cast:!1});i.userData.noAO=!0,i.name="sconce-shade";const r=64,n=new Uint8Array(r*r*4);for(let h=0;h<r;h++)for(let d=0;d<r;d++){const f=(d+.5)/r*2-1,u=(h+.5)/r*2-1,m=Math.exp(-(f*f)/(.12+.3*Math.abs(u)))*Math.exp(-u*u*2.2),P=Math.round(255*Math.min(1,m));n.set([P,P,P,255],(h*r+d)*4)}const c=new Vt(n,r,r);c.needsUpdate=!0,c.magFilter=c.minFilter=Wt;const l=new q(new vt(1.6,2.4),new Gt({color:new oe(1,.62,.32).multiplyScalar(.22),alphaMap:c,transparent:!0,depthWrite:!1,blending:Kt}));return l.rotation.y=Math.PI/2,l.position.set(.006,0,0),l.userData.noAO=!0,l.name="sconce-glow",t.add(l),t}function $l(a){const e=a.getHours()+a.getMinutes()/60;return e>=6&&e<24?1-.75*(e-6)/18:.25}function ec(a,{textures:e,cabin:o=!1,settings:t,quality:s="medium"}){const i=new pe;a.add(i),a.background=new oe(461068);const r=new ri(11057360,2758672,.12);r.name="ambient-light",a.add(r);const n=new $a(10335452,.55);n.name="moonlight",n.position.set(-6,8,-9),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.left=-9,n.shadow.camera.right=9,n.shadow.camera.top=9,n.shadow.camera.bottom=-9,n.shadow.bias=-5e-4,n.shadow.normalBias=.03,a.add(n);const c={value:0},l=gr(a,o?{box:{min:[-7.5,0,-4.1],max:[7.5,7,9]},probe:[0,1.8,2.5],enabled:s!=="low",closure:[{size:[15,7],position:[0,3.5,9],rotation:[0,Math.PI,0],color:8016438},{lamp:[-7,3.2,8.8]},{lamp:[7,3.2,8.8]}]}:{box:{min:[-9,0,-4.4],max:[9,7,12]},probe:[0,1.8,3],enabled:s!=="low",closure:[{size:[18,7],position:[0,3.5,12],rotation:[0,Math.PI,0],color:10128248},{size:[18,16],position:[0,7,4],rotation:[Math.PI/2,0,0],color:10128248}]});let h,d=null;const f={width:18,depth:16,wallZ:-4,window:{x:-4.6,y:3.4,w:2.3,h:2.6}};if(o){const v=e.pbr("planks",{tone:[.4,.26,.15],planks:8,seed:3},[6.25,7.5]);h=qe(i,new vt(15,12),new ue({...v,roughness:.82}),0,0,2,{cast:!1}),h.rotation.x=-Math.PI/2,h.name="floor"}else d=xr(i,e,{...f,quality:s,lifeTime:c,reflections:l}),h=d.floor;const u=new pe;u.name="hearth",i.add(u);const m=An(u,e),P=e.quality==="low"?512:1024,g=e.pbr("firebrick",{size:P}),p=new So({map:g.map,normalMap:g.normalMap,vertexColors:!0});p.normalScale.set(1.2,1.2);const b=(v,k,$,_,J,Fe,Me,Qe)=>{const lt=Vs(k,$,_,1.84,Qe),De=lt.attributes.position,_e=new Float32Array(De.count*3);for(let xe=0;xe<De.count;xe++){const Be=De.getX(xe)+J,ut=De.getY(xe)+Fe,xt=De.getZ(xe)+Me,mt=Math.min(1,Math.max(0,(ut-.25)/2.2)),At=.45+.5*mt,Jt=Math.exp(-(Be*Be)/(2*At*At)),$t=Math.min(1,Math.max(0,(xt+3.5)/1)),ra=.08*Math.sin(Be*7.3+ut*3.1)*Math.sin(ut*5.7-Be*2.3),jo=Math.min(1,Math.max(0,.32+.55*mt+.45*Jt*(.3+mt)-.3*$t+ra)),qt=.2*Math.pow(1-jo,1.8)+.018;_e[xe*3]=qt,_e[xe*3+1]=qt*.93,_e[xe*3+2]=qt*.88}lt.setAttribute("color",new st(_e,3));const Ct=qe(u,lt,p,J,Fe,Me);return Ct.name=v,Ct},M=e.pbr("stone",{tone:[.17,.17,.18],cells:2,seed:23}),y=new ue({...M,roughness:.55,metalness:.05});b("firebox-back",2.1,2.15,.1,0,1.075,-3.55,[28,29,1]);for(const v of[-1,1])b(`firebox-throat-cheek-${v<0?"left":"right"}`,.3,.55,.1,v*.9,2.425,-3.55,[4,8,1]);const A=qe(u,new at(1.5,.55,.16),new Gt({color:197122}),0,2.425,-3.62);A.name="firebox-throat",A.castShadow=A.receiveShadow=!1,A.userData.noAO=!0,b("firebox-side-left",.08,2.7,1,-1.02,1.35,-3.1,[1,36,14]),b("firebox-side-right",.08,2.7,1,1.02,1.35,-3.1,[1,36,14]),qe(u,Vs(4.3,.14,1.6,1.2),y,0,.07,-2.55).name="hearth-slab";const O=new ue({map:Xl(),color:16777215,metalness:.55,roughness:.72});for(const[v,k]of[-.55,.55].entries())qe(u,new at(.05,.05,.7),O,k,.3,-2.65).name=`andiron-${v+1}`,qe(u,new $e(.025,.025,.3,8),O,k,.3,-2.32).name=`andiron-post-${v+1}`;let U=0;for(const[v,k]of[-.46,.46].entries()){qe(u,new at(.035,.03,.74),O,k,.19,-2.7).name=`grate-rail-${v+1}`;for(const $ of[-2.38,-3.02])qe(u,new at(.03,.06,.03),O,k,.16,$).name=`grate-foot-${++U}`}const N=new $e(.011,.011,.98,8).rotateZ(Math.PI/2);for(let v=0;v<6;v++)qe(u,N,O,0,.2,-2.4-v*.12).name=`grate-bar-${v+1}`;qe(u,N,O,0,.28,-2.36).name="grate-front-bar";const Y=e.pbr("stone",{tone:[1,.55,.25],cells:12,seed:33}),I=Ha(new So({color:16777215,normalMap:Y.normalMap,emissive:16730634,emissiveIntensity:.75}),{scale:15,crackWidth:.7,gain:.9,ash:!0}),ae=new oi(.06,1);{const v=ae.attributes.position,k=new H;for(let $=0;$<v.count;$++){k.fromBufferAttribute(v,$);const _=.78+.3*(.5+.5*Math.sin(k.x*71+k.y*37)*Math.sin(k.z*53-k.x*29));k.multiplyScalar(_),k.y*=.62,v.setXYZ($,k.x,k.y,k.z)}ae.computeVertexNormals()}const Z=120,we=(()=>{let v=7;return()=>(v=v*16807%2147483647)/2147483647})(),Ce=new yt(ae,I,Z);Ce.name="ember-bed";const Q=new Sa,ee=new oe;for(let v=0;v<Z;v++){const k=v*2.4,$=Math.sqrt(v/Z)*.6,_=$/.6;Q.position.set(Math.cos(k)*$*1.2,.15+we()*.05-_*.02,-2.75+Math.sin(k)*$*.45),Q.rotation.set(we()*3,we()*3,we()*3),Q.scale.setScalar(.55+we()*.9),Q.updateMatrix(),Ce.setMatrixAt(v,Q.matrix);const J=we()<.08+.3*_*_;ee.setRGB(...J?[.16,.155,.15]:[.03,.026,.024]).multiplyScalar(.85+we()*.3),Ce.setColorAt(v,ee)}u.add(Ce);const tt=Ha(new So({color:3814964,emissive:16730634,emissiveIntensity:.75}),{scale:34,crackWidth:.22,gain:.18}),Pe=new q(new Ca(1,40),tt);Pe.name="ash-bed",Pe.rotation.x=-Math.PI/2,Pe.scale.set(.78,.34,1),Pe.position.set(0,.145,-2.75),Pe.receiveShadow=!0,Pe.userData.noAO=!0,tt.userData.ember.emberTime=I.userData.ember.emberTime,Pe.onBeforeRender=()=>{tt.emissiveIntensity=I.emissiveIntensity},u.add(Pe);const ze=new q(new vt(2.1,.8),new So({color:9078144,map:ql(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));ze.rotation.x=-Math.PI/2,ze.position.set(0,.1405,-2.12),ze.receiveShadow=!0,ze.name="ash-dust",u.add(ze);const Ie=Ha(new So({color:16777215,normalMap:Y.normalMap,emissive:16730634,emissiveIntensity:.75}),{scale:15,crackWidth:.7,gain:.7,ash:!0}),Re=new yt(ae,Ie,9);Re.name="stray-embers";{let v=91;const k=()=>(v=v*16807%2147483647)/2147483647,$=new oe;for(let _=0;_<Re.count;_++)Q.position.set((k()-.5)*1.3,.148,-2.42+k()*k()*.45),Q.rotation.set(k()*.6,k()*6.28,k()*.6),Q.scale.setScalar(.25+k()*.3),Q.updateMatrix(),Re.setMatrixAt(_,Q.matrix),$.setRGB(...k()<.35?[.16,.155,.15]:[.03,.026,.024]),Re.setColorAt(_,$);Q.scale.setScalar(1)}Re.castShadow=Re.receiveShadow=!0,Ie.userData.ember.emberTime=I.userData.ember.emberTime,Re.onBeforeRender=()=>{Ie.emissiveIntensity=I.emissiveIntensity*.9},u.add(Re);const ke=Hs(e,{name:"log"});ke.root.name="burning-logs",ke.root.position.set(0,-.08,-.55),u.add(ke.root);const R=Tl(),se=new q(new at(1,1,1),R);se.scale.set(1.45,1.8,.7),se.position.set(0,1.25,-2.85),se.userData.noAO=!0,se.name="fire",u.add(se);const re=new _o(16742954,15,12,2);re.name="fire-light",re.position.set(0,1.45,-2.56),re.castShadow=!0,re.shadow.mapSize.set(1024,1024),re.shadow.bias=-6e-4,re.shadow.normalBias=.03,re.shadow.radius=3,re.shadow.camera.near=.2,u.add(re);const ye={written:NaN,base:0},me=re.position.clone(),be=a.onBeforeRender;a.onBeforeRender=(...v)=>{if(be?.apply(a,v),!u.parent)return;c.value=R.uniforms.time.value,l.update(v[0]);const k=Cl(R.uniforms.time.value,R.uniforms.loopPeriod.value);re.intensity!==ye.written&&(ye.base=re.intensity),ye.written=re.intensity=ye.base*(1+.16*k),re.position.set(me.x+.008*k,me.y+.006*k,me.z)},d&&Kl(i,d,f,re,u);const K=d?Jl(-18/2,3.15,1.5):null;K&&i.add(K);const j=[r,n].map(v=>({light:v,intensity:v.intensity,color:v.color,base:v.color.clone()}));if(K)for(const[v,k]of[["sconce-glow","color"],["sconce-shade","emissive"]]){const $=K.getObjectByName(v).material;j.push({light:null,color:$[k],base:$[k].clone()})}const E=new ue({...e.pbr("wicker",{},[7,2]),roughness:.88}),Se=new ue({...e.pbr("planks",{tone:[.5,.32,.18],planks:1}),roughness:.86}),he=new pe;he.name="log-basket",he.position.set(-2.6,0,-2.2),i.add(he);const te=qe(he,new $e(.42,.36,.45,40,1,!0),E,0,.225,0);te.name="wicker",E.side=zt,qe(te,new Ca(.36,40).rotateX(-Math.PI/2),E,0,-.215,0),qe(te,new Yo(.42,.022,8,56).rotateX(Math.PI/2),E,0,.225,0),qe(te,new Yo(.36,.016,6,48).rotateX(Math.PI/2),E,0,-.215,0);for(const v of[-1,1])qe(te,new Yo(.085,.016,8,20,Math.PI),E,v*.43,.19,0).rotation.set(0,Math.PI/2,v*-.25);const ne=new pe,Ue=new pe;ne.name="iron",Ue.name="crate",he.add(ne,Ue);const Xe=new Yo(.42,.024,10,48,Math.PI),ot=new at(.94,.09,.04);for(const v of[-.24,.24]){const k=qe(ne,Xe,O,0,.45,v);k.rotation.z=Math.PI;for(const $ of[.05,.19,.33])qe(Ue,ot,Se,0,$,v)}for(const v of[-.44,.44])qe(ne,new at(.045,.045,.58),O,v,.45,0),qe(Ue,new at(.05,.4,.52),Se,v,.2,0);const je=Hs(e,{count:5,burning:!1,name:"spare-log"});je.root.name="spare-logs",je.root.scale.setScalar(.34),je.root.children.forEach(v=>{v.position.z+=2.2,v.position.y-=.42}),je.root.position.set(-2.6,.3,-2.2),je.root.rotation.y=.55,i.add(je.root);const Ve=new pe;Ve.name="candles";const Ye=new q(new $e(.42,.44,.02,40),new ue({color:12293719,metalness:.78,roughness:.32}));Ye.position.set(0,3.716,-2.5),Ye.receiveShadow=!0,Ye.visible=!1,Ve.add(Ye);const it=Vl(),de=new ue({color:788743,roughness:.9}),ht=new et({vertexShader:Hl,fragmentShader:Gl,fog:!1,uniforms:{time:R.uniforms.time},transparent:!0,depthWrite:!1,blending:Kt}),L=Wl(),w=new wr({map:js(),color:16777215,blending:Kt,depthWrite:!1,transparent:!0,fog:!1}),S=new Yt([new H(0,-.012,0),new H(0,.004,0),new H(.003,.016,0),new H(.008,.024,0)]),T=new to(S,8,.0028,6,!1),D=new Ot(.0034,8,6),F=new Gt({color:new oe(1.6,.35,.08)}),W=[],Ae=[],x=[],z=new ue({color:12293719,roughness:.32,metalness:.78}),V=new ft({color:14326361,transparent:!0,opacity:.48,roughness:.13,side:zt,depthWrite:!1}),X=new $e(.052,.09,.08,24),ie=new $e(.13,.14,.012,32),Le=new $e(.1,.1,.5,24,1,!0),le=new $e(.11,.11,.5,8,1,!0),fe=new br(le,1),Ee=new yr({color:14267754}),Ke=new pe;for(const v of[-1,1]){const k=new q(new to(new Yt([new H(0,.02,0),new H(v*.065,.12,0),new H(v*.13,.2,0)]),16,.009,8,!1),z);k.castShadow=!0,Ke.add(k)}Ke.visible=!1;const Pt=new fo([[0,0],[.085,0],[.088,.008],[.07,.02],[.04,.032],[.024,.05],[.02,.08],[.032,.1],[.022,.12],[.016,.15],[.018,.18],[.03,.19],[.046,.198],[.044,.208],[.026,.212],[.024,.22],[0,.22]].map(([v,k])=>new We(v,k)),32),kt=new $e(.11,.085,.19,32,1,!0),Da=it.color.clone();let C=1;const B=[[-1.55,.34],[-1.3,.46],[-1.06,.26],[1.4,.38]];let G=!1,ce=0;function ge(v){if(G)return[[-.13,.26],[0,.3],[.13,.26]];if(ce){const _=ce;return Array.from({length:_},(J,Fe)=>[(Fe-(_-1)/2)*.2,.3])}if(!v||v===B.length)return B;const k=Math.ceil(v*.6),$=[];for(let _=0;_<v;_++){const J=_<k,Fe=J?_:_-k,Me=J?k:v-k,Qe=J?-1.55+Fe*Math.min(.25,1/Math.max(1,Me-1)):1.4-(Me-1)*.125+Fe*.25;$.push([Qe,.26+.2*((_*7+3)%5)/4])}return $}function ve(v,k,$,_){for(const{candle:J,body:Fe}of x)Ve.remove(J),Fe.geometry.dispose();x.length=W.length=Ae.length=0;for(const J of Ve.children.filter(Fe=>Fe.isLight))Ve.remove(J),J.dispose();ge(v).forEach(([J,Fe],Me)=>{const Qe=(Fe-.26)/.2,lt=Ht.lerp(.26*k,.46*$,Qe),De=new pe;De.name=`candle-${Me+1}`;const _e=new q(jl(lt,Me*3+1,_),it);_e.position.y=lt/2,_e.castShadow=!0,_e.receiveShadow=!0,De.add(_e);const Ct=new q(T,de);Ct.position.y=lt-.02,De.add(Ct);const xe=new q(D,F);xe.position.set(.008,.024,0),xe.userData.noAO=!0,Ct.add(xe);const Be=new pe;Be.position.y=lt-.002;const ut=new q(L,ht);ut.userData.noAO=!0;const xt=new Dr(w);xt.scale.setScalar(.24),xt.position.y=.045,xt.userData.noAO=!0,ut.add(xt),Be.add(ut),De.add(Be),W.push(ut),De.position.set(J,3.7,-2.5),Ve.add(De);const mt=new _o(16753226,.18,1.8,2);mt.name=`candle-light-${Me+1}`,mt.position.set(J,3.7+lt+.16,-2.48);let At=NaN,Jt=mt.intensity;ut.onBeforeRender=()=>{mt.intensity!==At&&(Jt=mt.intensity),At=mt.intensity=Jt*C},mt.visible=!G||Me===1,G&&Me===1&&De.add(Ke),Ae.push(mt),Ve.add(mt);const $t=qe(De,X,z,0,.04,0),ra=qe(De,kt,V,0,.095,0),jo=qe(De,Pt,z,0,0,0);jo.castShadow=!0;const qt=qe(De,ie,z,0,.006,0),ct=qe(De,Le,V,0,.25,0),gt=new zr(fe,Ee);gt.position.set(0,.25,0),De.add(gt),qt.visible=ct.visible=gt.visible=!1,x.push({candle:De,body:_e,thread:Ct,flame:Be,foot:$t,cup:ra,stick:jo,tray:qt,glass:ct,cage:gt,light:mt,height:lt})})}let He={sy:1,radius:1,lift:0,hpHeight:1},Oe=1;function Ze(){const{sy:v,radius:k,lift:$,hpHeight:_}=He;for(const{body:J,thread:Fe,flame:Me,light:Qe,height:lt}of x){const De=lt*v*Oe;J.scale.set(k,v*Oe,k),J.position.y=De/2+$;const _e=$+De;Fe.position.y=_e-.02,Me.position.y=_e-.002,Qe.position.y=3.7+(_e+.16)/_}}ve(0,1,1,!1);let rt="0|1|1|false";u.add(Ve);const nt=new pe;nt.name="garland";let dt;function rs(v){const _=Ht.clamp(.16*v,.06,.3),J=.35,Fe=[-2.12,-.71,.71,2.12],Me=[new H(-2.25,3.69-J,-2.16),new H(-2.24,3.69-J*.45,-2.13)];return Fe.forEach((Qe,lt)=>{lt>0&&Me.push(new H((Qe+Fe[lt-1])/2,3.69-_,-2.11+.04)),Me.push(new H(Qe,3.69,-2.11))}),Me.push(new H(2.24,3.69-J*.45,-2.13),new H(2.25,3.69-J,-2.16)),new Yt(Me,!1,"centripetal")}dt=rs(1);const Bi=Mr(e,"fir"),ns=900,Ii=26,ls=Math.ceil(ns*2.5),Fo=200,Ft=new yt(Sr(!0),Bi.needles,ls),so=new H,No=new H,go=new H,oa=new Zt,aa=new H,sa=new H,ia=new H,Lt=new H,Hi=new H,cs=new oe,us=new oe;Ft.castShadow=!1,nt.add(Ft);const Gi=new fo([[0,-.034],[.006,-.032],[.012,-.025],[.015,-.015],[.014,-.004],[.009,.002],[.007,.004],[0,.004]].map(([v,k])=>new We(v,k)),12),hs=new $e(.0075,.0085,.016,10);hs.translate(0,.011,0);const ds=new Gt({color:16777215}),Tt=new yt(Gi,ds,Fo),fs=new ue({color:1582618,roughness:.5,metalness:.1}),io=new yt(hs,fs,Fo);Tt.userData.noAO=!0,nt.add(Tt,io);const _t=new yt(new Ot(.0075,10,8),new ft({color:10230300,clearcoat:.9,clearcoatRoughness:.2,roughness:.35}),90);_t.castShadow=!0;const Wi=(()=>{const v=[];for(let _=0;_<=18;_++){const J=_/18,Fe=_%2?.78:1;v.push(new We(Math.sin(Math.PI*Math.pow(J,.8))*.026*(1-.35*J)*Fe+.002,J*.085-.0425))}const k=new fo(v,12),$=k.attributes.position;for(let _=0;_<$.count;_++){const J=Math.atan2($.getZ(_),$.getX(_)),Fe=$.getY(_),Me=1+.14*Math.max(0,Math.sin(J*6+Fe*140));$.setX(_,$.getX(_)*Me),$.setZ(_,$.getZ(_)*Me)}return k.computeVertexNormals(),k})(),Xt=new yt(Wi,new ue({color:5913378,roughness:.85}),14);Xt.castShadow=!0;const Bt=new Pa(new oo,new Tr({map:js(),size:.32,sizeAttenuation:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Kt,fog:!1}));Bt.userData.noAO=!0,Bt.geometry.setAttribute("position",new st(new Float32Array(Fo*3),3)),Bt.geometry.setAttribute("color",new st(new Float32Array(Fo*3),3));const Uo=new q(new oo,fs);function ms(v,k,$,_){dt=rs($),us.set(_);const J=Math.min(ls,Math.max(1,Math.round(ns*v)));let Fe=11;const Me=()=>(Fe=Fe*16807%2147483647)/2147483647;for(let xe=0;xe<J;xe++){const Be=Math.min(1,(xe+Me())/J);dt.getPointAt(Be,Lt),dt.getTangentAt(Be,aa),ia.set(0,1,0),No.crossVectors(aa,ia).normalize(),ia.crossVectors(No,aa).normalize();const ut=Math.PI*.5+Me()*Math.PI;sa.copy(ia).multiplyScalar(Math.sin(ut)).addScaledVector(No,-Math.cos(ut));const xt=Ht.clamp((3.69-Lt.y)/Ht.clamp(.16*$,.06,.3),0,1),mt=(.02+Me()*Me()*.12)*(.45+.55*xt);Lt.addScaledVector(sa,mt),so.copy(sa).multiplyScalar(.75).addScaledVector(aa,(Me()<.5?1:-1)*(.45+Me()*.35)).add(go.set(Me()-.5,Me()-.5,Me()-.5).multiplyScalar(.35)).normalize(),so.z<0&&(so.z*=-.3,so.normalize()),go.copy(sa).cross(so).normalize(),go.lengthSq()<.01&&go.set(0,0,1),No.crossVectors(so,go).normalize();const At=(.15+Me()*.15)*(.75+.3*xt);oa.makeBasis(No,so,go).scale(Hi.set(At*.75,At,1)).setPosition(Lt),Ft.setMatrixAt(xe,oa),cs.setRGB(.78+Me()*.3,.85+Me()*.25,.75+Me()*.25).multiply(us),Ft.setColorAt(xe,cs)}Ft.count=J,Ft.instanceMatrix.needsUpdate=!0,Ft.instanceColor.needsUpdate=!0,Ft.computeBoundingSphere();const Qe=Math.min(Fo,Math.round(k)||Ii);for(let xe=0;xe<Qe;xe++){const Be=(xe+.5)/Qe;Q.position.copy(dt.getPointAt(Be)),Q.position.z+=.09,Q.position.y-=.045,Q.rotation.set(.35+Math.sin(xe*1.7)*.25,0,Math.sin(xe*2.3)*.35),Q.scale.setScalar(1),Q.updateMatrix(),Tt.setMatrixAt(xe,Q.matrix),io.setMatrixAt(xe,Q.matrix)}Tt.count=io.count=Qe;{const xe=Bt.geometry.attributes.position;for(let Be=0;Be<Qe;Be++)Tt.getMatrixAt(Be,oa),Lt.set(0,-.018,0).applyMatrix4(oa),xe.setXYZ(Be,Lt.x,Lt.y,Lt.z+.03);xe.needsUpdate=!0,Bt.geometry.setDrawRange(0,Qe),Bt.geometry.computeBoundingSphere()}Tt.instanceMatrix.needsUpdate=io.instanceMatrix.needsUpdate=!0,Tt.computeBoundingSphere(),io.computeBoundingSphere();let lt=29;const De=()=>(lt=lt*16807%2147483647)/2147483647,_e=new H;for(let xe=0;xe<18;xe++){dt.getPointAt(Math.min(1,(xe*.618034+.1)%1*.92+.04+(De()-.5)*.02),_e),_e.z+=.1+De()*.04,_e.y+=(De()-.3)*.06;for(let Be=0;Be<5;Be++){const ut=Be*1.26+xe,xt=Be?.013:0;Q.position.set(_e.x+xt*Math.cos(ut),_e.y+xt*Math.sin(ut),_e.z+(Be?0:.004)),Q.rotation.set(0,0,0),Q.scale.setScalar(.85+De()*.3),Q.updateMatrix(),_t.setMatrixAt(xe*5+Be,Q.matrix)}}_t.instanceMatrix.needsUpdate=!0,_t.computeBoundingSphere();for(let xe=0;xe<Xt.count;xe++)dt.getPointAt(Math.min(1,(xe+.5+(De()-.5)*.5)/Xt.count),Lt),Q.position.set(Lt.x,Lt.y-.03,Lt.z+.1+De()*.03),Q.rotation.set(Math.PI*(.75+De()*.3),De()*6.28,(De()-.5)*.8),Q.scale.setScalar(1.15+De()*.45),Q.updateMatrix(),Xt.setMatrixAt(xe,Q.matrix);Q.scale.setScalar(1),Xt.instanceMatrix.needsUpdate=!0,Xt.computeBoundingSphere();const Ct=[];for(let xe=0;xe<=Qe*2;xe++){const Be=xe/(Qe*2),ut=dt.getPointAt(Be);ut.z+=.085,ut.y-=.03+.012*Math.abs(Math.sin(Be*Qe*Math.PI)),Ct.push(ut)}Uo.geometry.dispose(),Uo.geometry=new to(new Yt(Ct),Math.max(160,Qe*6),.0035,5,!1)}ms(1,0,1,"#ffffff");let ps="1|0|1|#ffffff";Ft.name="garland-sprigs",Tt.name="garland-bulbs",io.name="garland-sockets",_t.name="garland-berries",Uo.name="garland-wire",Xt.name="garland-pinecones",Bt.name="garland-halos",nt.add(_t,Uo,Xt,Bt),u.add(nt);const vs=Bt.geometry.attributes.color,Bo=hi({textures:e,quality:Cr(t,s),height:3.1,bulbs:120,modelName:t.treeModel,palette:t.ornamentPalette,lightColor:t.lightColor});Bo.root.position.set(3.6,.02,-2.2),i.add(Bo.root);const Io=Pr(e,[[2.4,-1.4,.55,.42,.55,.3,0],[4.4,-1.1,.42,.32,.42,-.4,2],[3.3,-.9,.32,.24,.32,.8,1]]);Io.name="gifts",i.add(Io);const ji=o?Ol(a,{floor:h,textures:e,quality:s,reflections:l}):null,ro=Il(c,{scale:1.15});ro.position.set(-.62,.14,-2.02),ro.rotation.y=-.25;const xo=Ar(c);xo.position.set(1.62,.14,-1.98),xo.rotation.y=2.4,u.add(ro,xo);const Vi={dog:nl,rabbit:ll,owl:cl,robin:ul},wo=new Map,gs=v=>{if(!wo.has(v)){const k=Vi[v]();i.add(k.group),wo.set(v,k)}return wo.get(v)},Xi={dog:[-.95,0,-.95,.5],rabbit:[.35,0,-.7,-.9]},qi=-4.9,Yi=2.1,xs=-3.9;li(a,i,()=>{for(const v of wo.values())v.group.visible&&v.update(c.value)});const Ho=(v,k)=>({...kr(k),...Mt(v,k)}),ws=u.children.filter(v=>v.name==="hearth-facing"),Go=ws[0].material,bs=u.children.find(v=>v.isMesh&&v.material!==Go&&v.geometry.type==="CylinderGeometry"&&v.geometry.parameters.radialSegments===4),za=ws.find(v=>Math.abs(v.position.y-3.55)<.001),Ki=za.position.y,bo={color:new oe,hood:new oe,roughness:1},ka=new oe,La=new oe,Zi=p.color.clone(),Qi=y.color.clone(),_i=(()=>{const $=new Uint8Array(8192);for(let Fe=0;Fe<32;Fe++)for(let Me=0;Me<64;Me++){const Qe=(Me+.5)/64*2-1,lt=(Fe+.5)/32,De=.55+.35*lt,_e=Math.exp(-(Qe*Qe)/(2*De*De*.35))*Math.pow(1-lt,1.6);$[(Fe*64+Me)*4+3]=Math.round(255*Math.min(1,_e*.85*(.85+.15*Math.sin(Me*1.3+Fe*.7))))}const _=new Vt($,64,32,Ro);_.magFilter=Wt,_.needsUpdate=!0;const J=new q(new vt(2.4,1),new Gt({color:328450,map:_,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return J.position.set(0,2.38+.5,-2.522),J.userData.noAO=!0,J.name="soot-smudge",u.add(J),J})(),yo={factor:1,written:NaN,base:0};Ce.onBeforeRender=()=>{I.emissiveIntensity!==yo.written&&(yo.base=I.emissiveIntensity),yo.written=I.emissiveIntensity=yo.base*yo.factor};const Ea=O.clone();ne.traverse(v=>{v.isMesh&&(v.material=Ea)});const Ji=[[E,E.color.clone()],[Se,Se.color.clone()],[Ea,Ea.color.clone()]];let Ra,Oa,ys;const Wo=new oe,Ms=new oe;return{hearth:u,fire:se,fireMaterial:R,fireLight:re,burningLogs:ke,emberMaterial:I,moon:n,hemisphere:r,tree:Bo,gifts:Io,cabin:ji,view:d?.view,reflections:l,cat:ro,cocoa:xo,prepareHearth:m.prepare,roomDetails:{planks:h,candles:Ve,candleFlames:W,candleLights:Ae,garland:nt,garlandMaterial:ds,garlandBulbs:Tt,setCandleBurn(v){const k=Ht.clamp(v,.25,1);k!==Oe&&(Oe=k,Ze())}},applyDecor(v){o||_l(j,v),K&&(K.visible=v.lamps!==!1);const k=Ho(v,"hearthModel"),$=Ho(v,"candleModel"),_=Ho(v,"garlandModel"),J=Ho(v,"basketModel"),Fe=Ho(v,"logModel");u.visible=v.hearthModel!=="none",m(v.hearthModel),v.hearthModel!=="none"&&Ra!==v.hearthModel&&(bo.color.copy(Go.color),bo.hood.copy(bs.material.color),bo.roughness=Go.roughness,Ra=v.hearthModel,Oa=null);const Me=[Ra,k.width,k.height,k.depth,k.stoneTint,k.roughness,k.mantelThickness,k.soot].join("|");if(Me!==Oa){u.scale.set(k.width,k.height,k.depth),u.position.z=-3.675*(1-k.depth),ka.set(k.stoneTint),Go.color.copy(bo.color).multiply(ka),bs.material.color.copy(bo.hood).multiply(ka),Go.roughness=Math.min(1,bo.roughness*k.roughness),za.scale.y=k.mantelThickness,za.position.y=Ki+.15*(k.mantelThickness-1);const ct=.3*(k.mantelThickness-1);Ve.position.y=nt.position.y=ct,p.color.copy(Zi).multiplyScalar(k.soot?.45:1),y.color.copy(Qi).multiplyScalar(k.soot?.7:1),_i.material.opacity=k.soot?1:.8,Oa=Me}ke.setModel(v.logModel,Fe),yo.factor=Fe.embers;const Qe=[v.basketModel,J.scale,J.fill,J.tint,J.side,k.width].join("|");if(Qe!==ys){Ka(he,v.basketModel),je.root.visible=v.basketModel!=="none";const ct=J.side==="right"?-1:1,gt=-(2.6+1.98*(k.width-1))*ct;he.position.x=gt,he.scale.setScalar(J.scale);const Mo=J.side==="right"&&v.basketModel!=="none"?Math.max(0,gt+.61*J.scale+.05-2.04):0;Bo.root.position.x=3.6+Mo,Io.position.x=Mo,je.root.position.set(gt,.3*J.scale,-2.2),je.root.scale.setScalar(.34*J.scale);const Vo=Math.min(je.root.children.length,Math.round(3*J.fill));je.root.children.forEach((no,lo)=>{no.visible=lo<Vo}),La.set(J.tint);for(const[no,lo]of Ji)no.color.copy(lo).multiply(La);ys=Qe}Io.setModel(v.giftModel,Mt(v,"giftModel")),d?.setSurfaces({floor:Ao("floorModel",v.floorModel),wall:Ao("wallModel",v.wallModel),floorParams:Mt(v,"floorModel"),wallParams:Mt(v,"wallModel")}),d?.setBaseboard(Ao("baseboardModel",v.baseboardModel),Mt(v,"baseboardModel"));const lt=(v.baseboardModel??"simple")==="simple";i.traverse(ct=>{ct.name?.startsWith("skirting-")&&(ct.visible=lt)}),Ve.visible=v.candles,G=v.candleModel==="threearm",ce=v.candleModel==="warmers"?Math.min(5,Math.max(3,Math.round($.count)||3)):0;const De=[$.count,$.heightMin,$.heightMax,$.drips,G,ce].join("|");De!==rt&&(ve(G?3:$.count,$.heightMin,$.heightMax,$.drips),rt=De),it.color.copy(Da).multiply(La.set($.waxColor)),C=$.flameIntensity;const _e=[1/k.width,1/k.height,1/k.depth];ro.scale.set(1.15/k.width,1.15/k.height,1.15/k.depth),xo.scale.set(..._e),ro.position.y=xo.position.y=.14;const Ct=v.pet??"cat";ro.visible=Ct==="cat";for(const ct of["dog","rabbit"]){if(Ct!==ct&&!wo.has(ct))continue;const gt=gs(ct),[Mo,Vo,no,lo]=Xi[ct];gt.group.visible=Ct===ct,gt.group.position.set(Mo,Vo,no),gt.group.rotation.y=lo}const xe=d?v.windowBird??"none":"none";for(const ct of["owl","robin"]){if(xe!==ct&&!wo.has(ct))continue;const gt=gs(ct);gt.group.visible=xe===ct,gt.group.position.set(qi,Yi,ct==="robin"?xs+.12:xs),gt.group.rotation.y=.3}const Be=v.candleModel==="tapers",ut=v.candleModel==="votives",xt=v.candleModel==="candlesticks",mt=v.candleModel==="cierges",At=v.candleModel==="warmers",Jt=v.candleModel==="lantern",$t=v.candleModel==="threearm";He={sy:Be?1.45:ut?.32:xt?1.1:mt?2.6:At?.8:Jt?.9:1,radius:Be||xt||$t?.5:mt?1.6:At?.95:Jt?.8:1,lift:Be?.06:xt||$t?.215:At?.02:0,hpHeight:k.height},Ye.visible=At,Ke.visible=$t;for(const[ct,{candle:gt,foot:Mo,cup:Vo,stick:no,flame:lo,glass:$i,cage:er}]of x.entries())gt.scale.set(..._e),Mo.visible=Be,Vo.visible=ut,no.visible=xt||$t&&ct===1,$i.visible=er.visible=Jt,lo.scale.setScalar(Math.sqrt(Math.max(0,$.flameIntensity)));Ze();const qt=[_.density,_.bulbCount,_.sag,_.foliageTint].join("|");qt!==ps&&(ms(_.density,_.bulbCount,_.sag,_.foliageTint),ps=qt),Ms.set(_.bulbColor),nt.visible=v.garlandModel!=="none",Tt.visible=v.lights,Ft.visible=v.garlandModel!=="wire",_t.visible=Ft.visible,_t.count=v.garlandModel==="berries"?90:40,Xt.visible=v.garlandModel==="fir",Bt.visible=v.lights&&v.garlandModel!=="none",Uo.visible=io.visible=v.garlandModel!=="none"},animateDecorations(v,k,$){if(Bo.animate(v,k,$),!u.visible||!nt.visible||!Tt.visible)return;const _=di(t.lightColor,t.lightCustomColors);for(let J=0;J<Tt.count;J++){const Fe=mi(v,k,J);Wo.setHex(_[J%_.length]).multiply(Ms).multiplyScalar(2.5*Fe*$),Tt.setColorAt(J,Wo),vs.setXYZ(J,Wo.r,Wo.g,Wo.b)}Tt.instanceColor.needsUpdate=!0,vs.needsUpdate=!0},set settings(v){t=v},dispose(){d?.view?.dispose(),l.dispose()}}}const mo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Qt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tc=new vi(-1,1,1,-1,0,1);class oc extends oo{constructor(){super(),this.setAttribute("position",new To([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new To([0,2,0,0,2,0],2))}}const ac=new oc;class Oo{constructor(e){this._mesh=new q(ac,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tc)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Li extends Qt{constructor(e,o="tDiffuse"){super(),this.textureID=o,this.uniforms=null,this.material=null,e instanceof et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wt.clone(e.uniforms),this.material=new et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Oo(this.material)}render(e,o,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class qs extends Qt{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,t){const s=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),i.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),i.buffers.stencil.setClear(n),i.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(s.EQUAL,1,4294967295),i.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),i.buffers.stencil.setLocked(!0)}}class sc extends Qt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ic{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){const t=e.getSize(new We);this._width=t.width,this._height=t.height,o=new Et(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rt}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Li(mo),this.copyPass.material.blending=Nt,this.clock=new Lr}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const o=this.renderer.getRenderTarget();let t=!1;for(let s=0,i=this.passes.length;s<i;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),r.needsSwap){if(t){const n=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}qs!==void 0&&(r instanceof qs?t=!0:r instanceof sc&&(t=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){const o=this.renderer.getSize(new We);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;const t=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(t,s),this.renderTarget2.setSize(t,s);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(t,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class rc extends Qt{constructor(e,o,t=null,s=null,i=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=t,this.clearColor=s,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new oe}render(e,o,t){const s=e.autoClear;e.autoClear=!1;let i,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const nc={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Eo extends Qt{constructor(e,o=1,t,s){super(),this.strength=o,this.radius=t,this.threshold=s,this.resolution=e!==void 0?new We(e.x,e.y):new We(256,256),this.clearColor=new oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Et(i,r,{type:Rt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Et(i,r,{type:Rt});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Et(i,r,{type:Rt});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),i=Math.round(i/2),r=Math.round(r/2)}const n=nc;this.highPassUniforms=wt.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new et({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new We(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=wt.clone(mo.uniforms),this.blendMaterial=new et({uniforms:this.copyUniforms,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader,blending:Kt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new oe,this._oldClearAlpha=1,this._basic=new Gt,this._fsQuad=new Oo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,o){let t=Math.round(e/2),s=Math.round(o/2);this.renderTargetBright.setSize(t,s);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(t,s),this.renderTargetsVertical[i].setSize(t,s),this.separableBlurMaterials[i].uniforms.invSize.value=new We(1/t,1/s),t=Math.round(t/2),s=Math.round(s/2)}render(e,o,t,s,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=t.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=t.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[c].uniforms.direction.value=Eo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Eo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const o=[];for(let t=0;t<e;t++)o.push(.39894*Math.exp(-.5*t*t/(e*e))/e);return new et({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new We(.5,.5)},direction:{value:new We(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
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
				}`})}}Eo.BlurDirectionX=new We(1,0);Eo.BlurDirectionY=new We(0,1);const ha={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new We},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Zt},cameraProjectionMatrixInverse:{value:new Zt},cameraWorldMatrix:{value:new Zt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new H(-1,-1,-1)},sceneBoxMax:{value:new H(1,1,1)}},vertexShader:`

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
		}`},da={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ja={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function lc(a=5){const e=Math.floor(a)%2===0?Math.floor(a)+1:Math.floor(a),o=cc(e),t=o.length,s=new Uint8Array(t*4);for(let r=0;r<t;++r){const n=o[r],c=2*Math.PI*n/t,l=new H(Math.cos(c),Math.sin(c),0).normalize();s[r*4]=(l.x*.5+.5)*255,s[r*4+1]=(l.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}const i=new Vt(s,e,e);return i.wrapS=ko,i.wrapT=ko,i.needsUpdate=!0,i}function cc(a){const e=Math.floor(a)%2===0?Math.floor(a)+1:Math.floor(a),o=e*e,t=Array(o).fill(0);let s=Math.floor(e/2),i=e-1;for(let r=1;r<=o;){if(s===-1&&i===e?(i=e-2,s=0):(i===e&&(i=0),s<0&&(s=e-1)),t[s*e+i]!==0){i-=2,s++;continue}else t[s*e+i]=r++;i++,s--}return t}const fa={defines:{SAMPLES:16,SAMPLE_VECTORS:Ei(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new We},cameraProjectionMatrixInverse:{value:new Zt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Ei(a,e,o){const t=uc(a,e,o);let s="vec3[SAMPLES](";for(let i=0;i<a;i++){const r=t[i];s+=`vec3(${r.x}, ${r.y}, ${r.z})${i<a-1?",":")"}`}return s}function uc(a,e,o){const t=[];for(let s=0;s<a;s++){const i=2*Math.PI*e*s/a,r=Math.pow(s/(a-1),o);t.push(new H(Math.cos(i),Math.sin(i),r))}return t}class hc{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let o=0;o<256;o++)this.p[o]=Math.floor(e.random()*256);this.perm=[];for(let o=0;o<512;o++)this.perm[o]=this.p[o&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,o){let t,s,i;const r=.5*(Math.sqrt(3)-1),n=(e+o)*r,c=Math.floor(e+n),l=Math.floor(o+n),h=(3-Math.sqrt(3))/6,d=(c+l)*h,f=c-d,u=l-d,m=e-f,P=o-u;let g,p;m>P?(g=1,p=0):(g=0,p=1);const b=m-g+h,M=P-p+h,y=m-1+2*h,A=P-1+2*h,O=c&255,U=l&255,N=this.perm[O+this.perm[U]]%12,Y=this.perm[O+g+this.perm[U+p]]%12,I=this.perm[O+1+this.perm[U+1]]%12;let ae=.5-m*m-P*P;ae<0?t=0:(ae*=ae,t=ae*ae*this._dot(this.grad3[N],m,P));let Z=.5-b*b-M*M;Z<0?s=0:(Z*=Z,s=Z*Z*this._dot(this.grad3[Y],b,M));let we=.5-y*y-A*A;return we<0?i=0:(we*=we,i=we*we*this._dot(this.grad3[I],y,A)),70*(t+s+i)}noise3d(e,o,t){let s,i,r,n;const l=(e+o+t)*.3333333333333333,h=Math.floor(e+l),d=Math.floor(o+l),f=Math.floor(t+l),u=1/6,m=(h+d+f)*u,P=h-m,g=d-m,p=f-m,b=e-P,M=o-g,y=t-p;let A,O,U,N,Y,I;b>=M?M>=y?(A=1,O=0,U=0,N=1,Y=1,I=0):b>=y?(A=1,O=0,U=0,N=1,Y=0,I=1):(A=0,O=0,U=1,N=1,Y=0,I=1):M<y?(A=0,O=0,U=1,N=0,Y=1,I=1):b<y?(A=0,O=1,U=0,N=0,Y=1,I=1):(A=0,O=1,U=0,N=1,Y=1,I=0);const ae=b-A+u,Z=M-O+u,we=y-U+u,Ce=b-N+2*u,Q=M-Y+2*u,ee=y-I+2*u,tt=b-1+3*u,Pe=M-1+3*u,ze=y-1+3*u,Ie=h&255,Re=d&255,ke=f&255,R=this.perm[Ie+this.perm[Re+this.perm[ke]]]%12,se=this.perm[Ie+A+this.perm[Re+O+this.perm[ke+U]]]%12,re=this.perm[Ie+N+this.perm[Re+Y+this.perm[ke+I]]]%12,ye=this.perm[Ie+1+this.perm[Re+1+this.perm[ke+1]]]%12;let me=.6-b*b-M*M-y*y;me<0?s=0:(me*=me,s=me*me*this._dot3(this.grad3[R],b,M,y));let be=.6-ae*ae-Z*Z-we*we;be<0?i=0:(be*=be,i=be*be*this._dot3(this.grad3[se],ae,Z,we));let K=.6-Ce*Ce-Q*Q-ee*ee;K<0?r=0:(K*=K,r=K*K*this._dot3(this.grad3[re],Ce,Q,ee));let j=.6-tt*tt-Pe*Pe-ze*ze;return j<0?n=0:(j*=j,n=j*j*this._dot3(this.grad3[ye],tt,Pe,ze)),32*(s+i+r+n)}noise4d(e,o,t,s){const i=this.grad4,r=this.simplex,n=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let h,d,f,u,m;const P=(e+o+t+s)*c,g=Math.floor(e+P),p=Math.floor(o+P),b=Math.floor(t+P),M=Math.floor(s+P),y=(g+p+b+M)*l,A=g-y,O=p-y,U=b-y,N=M-y,Y=e-A,I=o-O,ae=t-U,Z=s-N,we=Y>I?32:0,Ce=Y>ae?16:0,Q=I>ae?8:0,ee=Y>Z?4:0,tt=I>Z?2:0,Pe=ae>Z?1:0,ze=we+Ce+Q+ee+tt+Pe,Ie=r[ze][0]>=3?1:0,Re=r[ze][1]>=3?1:0,ke=r[ze][2]>=3?1:0,R=r[ze][3]>=3?1:0,se=r[ze][0]>=2?1:0,re=r[ze][1]>=2?1:0,ye=r[ze][2]>=2?1:0,me=r[ze][3]>=2?1:0,be=r[ze][0]>=1?1:0,K=r[ze][1]>=1?1:0,j=r[ze][2]>=1?1:0,E=r[ze][3]>=1?1:0,Se=Y-Ie+l,he=I-Re+l,te=ae-ke+l,ne=Z-R+l,Ue=Y-se+2*l,Xe=I-re+2*l,ot=ae-ye+2*l,je=Z-me+2*l,Ve=Y-be+3*l,Ye=I-K+3*l,it=ae-j+3*l,de=Z-E+3*l,ht=Y-1+4*l,L=I-1+4*l,w=ae-1+4*l,S=Z-1+4*l,T=g&255,D=p&255,F=b&255,W=M&255,Ae=n[T+n[D+n[F+n[W]]]]%32,x=n[T+Ie+n[D+Re+n[F+ke+n[W+R]]]]%32,z=n[T+se+n[D+re+n[F+ye+n[W+me]]]]%32,V=n[T+be+n[D+K+n[F+j+n[W+E]]]]%32,X=n[T+1+n[D+1+n[F+1+n[W+1]]]]%32;let ie=.6-Y*Y-I*I-ae*ae-Z*Z;ie<0?h=0:(ie*=ie,h=ie*ie*this._dot4(i[Ae],Y,I,ae,Z));let Le=.6-Se*Se-he*he-te*te-ne*ne;Le<0?d=0:(Le*=Le,d=Le*Le*this._dot4(i[x],Se,he,te,ne));let le=.6-Ue*Ue-Xe*Xe-ot*ot-je*je;le<0?f=0:(le*=le,f=le*le*this._dot4(i[z],Ue,Xe,ot,je));let fe=.6-Ve*Ve-Ye*Ye-it*it-de*de;fe<0?u=0:(fe*=fe,u=fe*fe*this._dot4(i[V],Ve,Ye,it,de));let Ee=.6-ht*ht-L*L-w*w-S*S;return Ee<0?m=0:(Ee*=Ee,m=Ee*Ee*this._dot4(i[X],ht,L,w,S)),27*(h+d+f+u+m)}_dot(e,o,t){return e[0]*o+e[1]*t}_dot3(e,o,t,s){return e[0]*o+e[1]*t+e[2]*s}_dot4(e,o,t,s,i){return e[0]*o+e[1]*t+e[2]*s+e[3]*i}}class Ut extends Qt{constructor(e,o,t=512,s=512,i,r,n){super(),this.width=t,this.height=s,this.clear=!0,this.camera=o,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=lc(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Et(this.width,this.height,{type:Rt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new et({defines:Object.assign({},ha.defines),uniforms:wt.clone(ha.uniforms),vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,blending:Nt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Er,this.normalMaterial.blending=Nt,this.pdMaterial=new et({defines:Object.assign({},fa.defines),uniforms:wt.clone(fa.uniforms),vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new et({defines:Object.assign({},da.defines),uniforms:wt.clone(da.uniforms),vertexShader:da.vertexShader,fragmentShader:da.fragmentShader,blending:Nt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new et({uniforms:wt.clone(mo.uniforms),vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:zs,blendDst:ca,blendEquation:la,blendSrcAlpha:Ds,blendDstAlpha:ca,blendEquationAlpha:la}),this.blendMaterial=new et({uniforms:wt.clone(ja.uniforms),vertexShader:ja.vertexShader,fragmentShader:ja.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ci,blendSrc:zs,blendDst:ca,blendEquation:la,blendSrcAlpha:Ds,blendDstAlpha:ca,blendEquationAlpha:la}),this._fsQuad=new Oo(null),this._originalClearColor=new oe,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),n!==void 0&&this.updatePdMaterial(n)}setSize(e,o){this.width=e,this.height=o,this.gtaoRenderTarget.setSize(e,o),this.normalRenderTarget.setSize(e,o),this.pdRenderTarget.setSize(e,o),this.gtaoMaterial.uniforms.resolution.value.set(e,o),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,o),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,o){e!==void 0?(this.depthTexture=e,this.normalTexture=o,this._renderGBuffer=!1):(this.depthTexture=new Rr,this.depthTexture.format=Or,this.depthTexture.type=Fr,this.normalRenderTarget=new Et(this.width,this.height,{minFilter:po,magFilter:po,type:Rt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const t=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=t,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=t,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let o=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,o=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,o=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,o=!0),o&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ei(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,o,t){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Ut.OUTPUT.Off:break;case Ut.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=Nt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case Ut.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Nt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case Ut.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Nt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case Ut.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:o);break;case Ut.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Nt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:o);break;case Ut.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=Nt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:o),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:o);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,o,t,s,i){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=o,this._fsQuad.render(e),e.autoClear=n,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,o,t,s,i){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,s=o.clearColor||s,i=o.clearAlpha||i,s!=null&&(e.setClearColor(s),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=o,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=n,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){const e=this.scene,o=this._visibilityCache;e.traverse(function(t){(t.isPoints||t.isLine||t.isLine2)&&t.visible&&(t.visible=!1,o.push(t))})}_restoreVisibility(){const e=this._visibilityCache;for(let o=0;o<e.length;o++)e[o].visible=!0;e.length=0}_generateNoise(e=64){const o=new hc,t=e*e*4,s=new Uint8Array(t);for(let r=0;r<e;r++)for(let n=0;n<e;n++){const c=r,l=n;s[(r*e+n)*4]=(o.noise(c,l)*.5+.5)*255,s[(r*e+n)*4+1]=(o.noise(c+e,l)*.5+.5)*255,s[(r*e+n)*4+2]=(o.noise(c,l+e)*.5+.5)*255,s[(r*e+n)*4+3]=(o.noise(c+e,l+e)*.5+.5)*255}const i=new Vt(s,e,e,Ro,ti);return i.wrapS=ko,i.wrapT=ko,i.needsUpdate=!0,i}}Ut.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const ma={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};class dc extends Qt{constructor(e,o,t){super(),this.scene=e,this.camera=o;const s=t.focus!==void 0?t.focus:1,i=t.aperture!==void 0?t.aperture:.025,r=t.maxblur!==void 0?t.maxblur:1;this._renderTargetDepth=new Et(1,1,{minFilter:po,magFilter:po,type:Rt}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new gi,this._materialDepth.depthPacking=xi,this._materialDepth.blending=Nt;const n=wt.clone(ma.uniforms);n.tDepth.value=this._renderTargetDepth.texture,n.focus.value=s,n.aspect.value=o.aspect,n.aperture.value=i,n.maxblur.value=r,n.nearClip.value=o.near,n.farClip.value=o.far,this.materialBokeh=new et({defines:Object.assign({},ma.defines),uniforms:n,vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader}),this.uniforms=n,this._fsQuad=new Oo(this.materialBokeh),this._oldClearColor=new oe}render(e,o,t){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);const s=e.getClearAlpha(),i=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=t.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(s),e.autoClear=i}setSize(e,o){this.materialBokeh.uniforms.aspect.value=e/o,this._renderTargetDepth.setSize(e,o)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}}const pa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fc extends Qt{constructor(){super(),this.uniforms=wt.clone(pa.uniforms),this.material=new Nr({name:pa.name,uniforms:this.uniforms,vertexShader:pa.vertexShader,fragmentShader:pa.fragmentShader}),this._fsQuad=new Oo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ur.getTransfer(this._outputColorSpace)===Br&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ir?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const mc={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new We(1/1024,1/512)}},vertexShader:`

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

		}`};class pc extends Li{constructor(){super(mc)}setSize(e,o){this.material.uniforms.resolution.value.set(1/e,1/o)}}const va={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new We(1/1024,1/512)}},vertexShader:`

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

		}`},ga={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new We(1/1024,1/512)}},vertexShader:`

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

		}`},Va={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new We(1/1024,1/512)}},vertexShader:`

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

		}`};class vc extends Qt{constructor(){super(),this._edgesRT=new Et(1,1,{depthBuffer:!1,type:Rt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Et(1,1,{depthBuffer:!1,type:Rt}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,o=new Image;o.src=this._getAreaTexture(),o.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new ks,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=o,this._areaTexture.minFilter=Wt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const t=new Image;t.src=this._getSearchTexture(),t.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new ks,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=t,this._searchTexture.magFilter=po,this._searchTexture.minFilter=po,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=wt.clone(va.uniforms),this._materialEdges=new et({defines:Object.assign({},va.defines),uniforms:this._uniformsEdges,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader}),this._uniformsWeights=wt.clone(ga.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new et({defines:Object.assign({},ga.defines),uniforms:this._uniformsWeights,vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader}),this._uniformsBlend=wt.clone(Va.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new et({uniforms:this._uniformsBlend,vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader}),this._fsQuad=new Oo(null)}render(e,o,t){this._uniformsEdges.tDiffuse.value=t.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=t.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,o){this._edgesRT.setSize(e,o),this._weightsRT.setSize(e,o),this._materialEdges.uniforms.resolution.value.set(1/e,1/o),this._materialWeights.uniforms.resolution.value.set(1/e,1/o),this._materialBlend.uniforms.resolution.value.set(1/e,1/o)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const gc={agx:yi,aces:bi,neutral:Mi,filmic:wi},Ys={uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1},time:{value:0},resolution:{value:new We(1,1)},saturation:{value:1},contrast:{value:1},temperature:{value:0},vignette:{value:.25},grain:{value:.08},aberration:{value:0}},fragmentShader:`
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
    }`};class xc extends fc{constructor(){super(),Object.assign(this.uniforms,wt.clone(Ys.uniforms)),this.material.fragmentShader=Ys.fragmentShader,this.material.name="GradedOutputShader"}}const wc=()=>{},Ri=new oe;function Oi(a,e){a.traverseVisible(o=>{o.isReflector&&(e.push([o,o.onBeforeRender]),o.onBeforeRender=wc)})}function Fi(a){for(const[e,o]of a)e.onBeforeRender=o}function bc(a,e){return e||a.isPoints||a.isLine||a.isLine2||a.isSprite||!!a.userData.noAO}function yc(a,e){const o=new Set,t=new Set,s=new Set,i=[],r=[],n=(d,f)=>{for(const u of d)u.visible&&(f&&s.has(u)?(r.push([u,u.colorWrite,u.depthWrite]),u.colorWrite=!1,u.depthWrite=!1):(u.visible=!1,i.push(u)))},c=()=>{for(const d of i)d.visible=!0;for(const[d,f,u]of r)d.colorWrite=f,d.depthWrite=u;i.length=0,r.length=0},l=d=>{o.clear(),t.clear(),s.clear();const f=(u,m)=>{if(!u.visible)return;const P=bc(u,m),g=u.material;if(g)for(const p of Array.isArray(g)?g:[g])p&&(P||p.transparent?(o.add(p),u.castShadow&&s.add(p)):t.add(p));for(const p of u.children)f(p,P)};f(d,!1);for(const u of o)t.delete(u)},h=a.render;a.render=function(d,...f){l(this.scene);const u=d.shadowMap;try{n(o,u.enabled&&(u.autoUpdate||u.needsUpdate)),h.call(this,d,...f)}finally{c()}},e.renderDeferred=function(d,f){if(!o.size)return;const u=d.shadowMap,m=u.autoUpdate,P=u.needsUpdate,g=this.scene.background;try{n(t,!1),u.autoUpdate=!1,u.needsUpdate=!1,this.scene.background=null,this.scene.overrideMaterial=null,d.autoClear=!1,d.setRenderTarget(f),d.render(this.scene,this.camera)}finally{c(),this.scene.background=g,u.autoUpdate=m,u.needsUpdate=P}}}function Mc(a){a._overrideVisibility=function(){const s=this._visibilityCache;this.scene.traverse(i=>{if(!i.visible)return;const r=i.material,n=Array.isArray(r)?r:r?[r]:[];(i.isPoints||i.isLine||i.isLine2||i.isSprite||i.userData.noAO||n.some(c=>c.transparent||c.alphaTest>0))&&(i.visible=!1,s.push(i))})};const e=a.setSize;a.setSize=function(s,i){e.call(this,Math.max(1,Math.round(s/2)),Math.max(1,Math.round(i/2)))},a.output=Ut.OUTPUT.Off,a.needsSwap=!1;const o=a.render;a.render=function(s,i,r,...n){const c=this.scene.overrideMaterial,l=s.getClearColor(Ri),h=s.getClearAlpha(),d=s.autoClear,f=s.getRenderTarget(),u=[];try{Oi(this.scene,u),o.call(this,s,i,r,...n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(s,this.blendMaterial,this.renderToScreen?null:r),this.renderDeferred?.(s,this.renderToScreen?null:r)}finally{Fi(u),this._restoreVisibility(),this.scene.overrideMaterial=c,s.setClearColor(l,h),s.autoClear=d,s.setRenderTarget(f)}};const t=a.dispose;a.dispose=function(){t.call(this),this.gtaoMaterial.dispose(),this.blendMaterial.dispose()}}class Sc extends dc{constructor(e,o,t){super(e,o,t),this.depthMaterials=new Map}clearDepthMaterials(){for(const e of this.depthMaterials.values())e.dispose();this.depthMaterials.clear()}depthMaterial(e,o){let t=this.depthMaterials.get(e);t||(t=new gi({depthPacking:xi,blending:Nt}),this.depthMaterials.set(e,t)),o.add(e);let s=!1;for(const r of["map","alphaMap","side","alphaHash","displacementMap","displacementScale","displacementBias","clippingPlanes","clipIntersection","clipShadows","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","depthTest"])t[r]!==e[r]&&(s=!0),t[r]=e[r];const i=e.alphaTest/Math.max(e.opacity,Number.EPSILON);return t.alphaTest!==i&&(s=!0),t.alphaTest=i,t.visible=e.visible&&e.opacity>0&&e.depthWrite&&(!e.transparent||e.alphaTest>0)&&!(e.transmission>0),s&&(t.needsUpdate=!0),t}render(e,o,t){const s=this.scene,i=s.overrideMaterial,r=s.background,n=e.getClearColor(Ri),c=e.getClearAlpha(),l=e.autoClear,h=e.getRenderTarget(),d=[],f=[],u=new Set;try{Oi(s,f),s.overrideMaterial=null,s.background=null,s.traverseVisible(m=>{if(!(!m.material&&!m.userData.noAO)){if(d.push([m,m.material,m.visible]),!m.isMesh||m.userData.noAO){m.visible=!1;return}m.material=Array.isArray(m.material)?m.material.map(P=>this.depthMaterial(P,u)):this.depthMaterial(m.material,u)}}),e.autoClear=!1,e.setClearColor(16777215,1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(s,this.camera)}finally{Fi(f);for(const[m,P,g]of d)P!==void 0&&(m.material=P),m.visible=g;s.overrideMaterial=i,s.background=r,e.setClearColor(n,c),e.autoClear=l,e.setRenderTarget(h);for(const[m,P]of this.depthMaterials)u.has(m)||(P.dispose(),this.depthMaterials.delete(m))}this.uniforms.tColor.value=t.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far;try{e.autoClear=!1,e.setRenderTarget(this.renderToScreen?null:o),this.renderToScreen||e.clear(),this._fsQuad.render(e)}finally{e.setClearColor(n,c),e.autoClear=l,e.setRenderTarget(h)}}dispose(){this.clearDepthMaterials(),super.dispose()}}class Tc{constructor(e){this.renderer=e,this.structure="",this.width=1,this.height=1,this.pixelRatio=1,this.focus=10}structureKey(e){return[e.bloom,e.ao,e.dof,e.antialias].join("|")}build(e,o,t){this.disposePasses();const s=t.antialias==="msaa"&&this.renderer.capabilities.isWebGL2?4:0,i=new Et(this.width*this.pixelRatio,this.height*this.pixelRatio,{type:Rt,samples:s});this.composer=new ic(this.renderer,i),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height),this.renderPass=new rc(e,o),this.composer.addPass(this.renderPass),t.ao&&(this.ao=new Ut(e,o,this.width,this.height),Mc(this.ao),yc(this.renderPass,this.ao),this.ao.updateGtaoMaterial({radius:.45,distanceExponent:1.5,thickness:1.2,scale:1,samples:12}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:12}),this.composer.addPass(this.ao)),t.dof&&(this.bokeh=new Sc(e,o,{focus:this.focus,aperture:.002,maxblur:.008}),this.composer.addPass(this.bokeh)),t.bloom&&(this.bloom=new Eo(new We(this.width,this.height),t.bloomStrength,.35,.95),this.composer.addPass(this.bloom)),this.grading=new xc,this.composer.addPass(this.grading),t.antialias==="fxaa"?this.composer.addPass(new pc):t.antialias==="smaa"&&this.composer.addPass(new vc),this.setSize(this.width,this.height,this.pixelRatio),this.structure=this.structureKey(t),this.scene=e}apply(e,o,t){!this.composer||this.structure!==this.structureKey(t)?this.build(e,o,t):this.scene!==e&&this.setScene(e,o),this.renderer.toneMapping=gc[t.toneMapping],this.renderer.toneMappingExposure=t.exposure,this.bloom&&(this.bloom.strength=t.bloomStrength),this.bokeh&&(this.bokeh.uniforms.aperture.value=4e-4+t.dofAperture*.004);const s=this.grading.uniforms;s.saturation.value=t.saturation,s.contrast.value=t.contrast,s.temperature.value=t.colorTemperature,s.vignette.value=t.vignette,s.grain.value=t.grain,s.aberration.value=t.chromaticAberration}setScene(e,o){this.scene=e,this.renderPass.scene=e,this.renderPass.camera=o,this.ao&&(this.ao.scene=e,this.ao.camera=o),this.bokeh&&(this.bokeh.clearDepthMaterials(),this.bokeh.scene=e,this.bokeh.camera=o)}setFocus(e){this.focus=e,this.bokeh&&(this.bokeh.uniforms.focus.value=e)}setSize(e,o,t){if(this.width=e,this.height=o,this.pixelRatio=t,!this.composer)return;const s=Math.max(1,Math.floor(e*t)),i=Math.max(1,Math.floor(o*t));this.composer.setPixelRatio(1),this.composer.setSize(s,i),this.grading.uniforms.resolution.value.set(s,i)}render(e){this.grading.uniforms.time.value=e,this.composer.render()}get passCount(){return this.composer?this.composer.passes.length:0}disposePasses(){this.composer&&(this.composer.passes.forEach(e=>e.dispose?.()),this.composer.dispose(),this.composer=null,this.ao=null,this.bloom=null,this.bokeh=null,this.grading=null,this.renderPass=null)}dispose(){this.disposePasses()}}class Aa extends q{constructor(e,o={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Si;const t=this,s=o.color!==void 0?new oe(o.color):new oe(8355711),i=o.textureWidth||512,r=o.textureHeight||512,n=o.clipBias||0,c=o.shader||Aa.ReflectorShader,l=o.multisample!==void 0?o.multisample:4,h=new Wr,d=new H,f=new H,u=new H,m=new Zt,P=new H(0,0,-1),g=new zo,p=new H,b=new H,M=new zo,y=new Zt,A=this.camera,O=new Et(i,r,{samples:l,type:Rt}),U=new et({name:c.name!==void 0?c.name:"unspecified",uniforms:wt.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});U.uniforms.tDiffuse.value=O.texture,U.uniforms.color.value=s,U.uniforms.textureMatrix.value=y,this.material=U,this.onBeforeRender=function(N,Y,I){if(f.setFromMatrixPosition(t.matrixWorld),u.setFromMatrixPosition(I.matrixWorld),m.extractRotation(t.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),p.subVectors(f,u),p.dot(d)>0===!0&&this.forceUpdate===!1)return;p.reflect(d).negate(),p.add(f),m.extractRotation(I.matrixWorld),P.set(0,0,-1),P.applyMatrix4(m),P.add(u),b.subVectors(f,P),b.reflect(d).negate(),b.add(f),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(m),A.up.reflect(d),A.lookAt(b),A.far=I.far,A.updateMatrixWorld(),A.projectionMatrix.copy(I.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(A.projectionMatrix),y.multiply(A.matrixWorldInverse),y.multiply(t.matrixWorld),h.setFromNormalAndCoplanarPoint(d,f),h.applyMatrix4(A.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const Z=A.projectionMatrix;M.x=(Math.sign(g.x)+Z.elements[8])/Z.elements[0],M.y=(Math.sign(g.y)+Z.elements[9])/Z.elements[5],M.z=-1,M.w=(1+Z.elements[10])/Z.elements[14],g.multiplyScalar(2/g.dot(M)),Z.elements[2]=g.x,Z.elements[6]=g.y,Z.elements[10]=g.z+1-n,Z.elements[14]=g.w,t.visible=!1;const we=N.getRenderTarget(),Ce=N.xr.enabled,Q=N.shadowMap.autoUpdate;N.xr.enabled=!1,N.shadowMap.autoUpdate=!1,N.setRenderTarget(O),N.state.buffers.depth.setMask(!0),N.autoClear===!1&&N.clear(),N.render(Y,A),N.xr.enabled=Ce,N.shadowMap.autoUpdate=Q,N.setRenderTarget(we);const ee=I.viewport;ee!==void 0&&N.state.viewport(ee),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return O},this.dispose=function(){O.dispose(),t.material.dispose()}}}Aa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Cc=[{name:"Refuge dans la forêt",scene:"forest",kind:"refuge",mood:"blueHour",camera:[8,3.5,9,0,2,-9]},{name:"Balcon au crépuscule",scene:"night",kind:"balcony",mood:"blueHour",camera:[5,2.8,7,0,2,-8]},{name:"Jardin d’hiver vitré",scene:"cabin",kind:"glasshouse",mood:"blueHour",camera:[7,3,8,0,2,-2]},{name:"Grand salon alpin",scene:"cabin",kind:"lounge",mood:"blueHour",camera:[6,3.2,8,0,2,-2]},{name:"Chalet illuminé",scene:"night",kind:"chalet",mood:"blueHour",camera:[7,3.2,10,0,2,-8]},{name:"Sentier des lanternes",scene:"forest",kind:"trail",mood:"blueHour",camera:[0,2.2,7,0,2.8,-12]},{name:"Village de Noël",scene:"night",kind:"village",mood:"night",camera:[0,2.3,8,0,3,-15]},{name:"Salon au coin du feu",scene:"cabin",kind:"fireside",mood:"night",camera:[5,2.8,8,0,1.8,-2]},{name:"Terrasse panoramique",scene:"night",kind:"terrace",mood:"blueHour",camera:[5,2.7,6,0,2.5,-12]},{name:"Refuge au bord du lac",scene:"night",kind:"lake",mood:"dusk",camera:[5,3.4,11,0,1.9,-14]},{name:"Table de fête",scene:"cabin",kind:"dining",mood:"night",camera:[5.5,3.2,8,0,1.8,-.8]},{name:"Chambre sous les combles",scene:"cabin",kind:"bedroom",hearth:!1,mood:"blueHour",camera:[5,2.8,8,0,1.8,-1]},{name:"Salon face aux sapins",scene:"cabin",kind:"panorama",mood:"blueHour",camera:[6,2.8,8,0,1.9,-2]},{name:"Balcon des sommets",scene:"night",kind:"alpine",mood:"blueHour",camera:[5,2.7,6,0,3,-15]},{name:"Porche des guirlandes",scene:"forest",kind:"porch",mood:"night",camera:[4,2.4,6,0,2,-10]},{name:"Chalet sous les étoiles",scene:"night",kind:"starlit",mood:"night",camera:[8,3.6,11,0,2,-9]}];function ba(a){return a.scene==="photo"?Cc[a.photoIndex]:null}function Ks(a){return ba(a)?.scene??jr(a.scene)}function Pc(a,{minX:e,maxX:o,minZ:t,maxZ:s}){a.traverse(i=>{if(!i.isInstancedMesh||!i.name.startsWith("conifer:"))return;const r=i.instanceMatrix.array;let n=!1;for(let c=0;c<i.count;c++){const l=c*16,h=r[l+12],d=r[l+14],f=Math.min(1.5,Math.abs(r[l+5])*.12);h>e-f&&h<o+f&&d>t-f&&d<s+f&&r[l+13]>-500&&(r[l+13]-=1e3,n=!0)}n&&(i.instanceMatrix.needsUpdate=!0)})}function Ac(a,e,o){const t=(p,b)=>{const M=-(b+24),y=Math.max(0,M-2);return-.05+(St(p*.08+7,M*.08+7,[60,60],4,5)-.4)*.25*Math.min(1,y)+Math.pow(y/20,2)*4*St(p*.04,M*.04,[30,30],3,6)},s=(p,b,M)=>{const y=Math.min(1,Math.max(0,(M-p)/(b-p)));return y*y*(3-2*y)},i=(p,b)=>t(p,b)-.03+s(-3,1,b)*s(8.5,13,Math.abs(p))*((St(p*.09+3,b*.09+3,[40,40],3,2)-.35)*.7+Math.pow(Math.max(0,Math.abs(p)-12)/25,2)*2.5),l=new vt(140,74,140,74),h=l.attributes.position;for(let p=0;p<h.count;p++)h.setZ(p,i(h.getX(p),-44+74/2-h.getY(p)));l.computeVertexNormals();const d=new q(l,Co(new ue({...e.pbr("snow",{},[20,10]),color:14674162,roughness:.9}),{glints:1}));d.rotation.x=-Math.PI/2,d.position.set(0,0,-44+74/2),d.receiveShadow=!0,d.name="glasshouse-side-ground",d.raycast=()=>{},a.add(d);let f=4242;const u=()=>(f=f*16807%2147483647)/2147483647,m=[],P=(p,b,M,y,A)=>{for(let O=0;O<p;O++){const U=b+u()*(M-b),N=y+u()*(A-y);m.push({x:U,z:N,y:i(U,N)-.1,scale:.75+u()*.7+Math.max(0,Math.abs(U)-15)*.02,rotation:u()*6.3,seed:900+m.length})}};P(34,-36,-10,-7,24),P(26,10,36,-7,24),P(24,-42,-17,-32,-7),P(14,17,42,-32,-7);const g=es({textures:e,stands:[{trees:m,quality:o,foreground:!0}],throughWindow:!0});return g.meshes.forEach(p=>{p.raycast=()=>{}}),a.add(...g.meshes),{setTreesVisible:g.setTreesVisible,dispose(){g.dispose(),l.dispose(),d.material.dispose()}}}function Dc(a,e,o,{quality:t="medium",fireplace:s}={}){const i=new pe;i.name=`reference:${o.kind}`,a.add(i);const r=new ue({...e.pbr("planks",{tone:[.46,.3,.17],planks:5,seed:64},[3,2]),roughness:.78}),n=new ue({...e.pbr("bark",{seed:65}),color:5325619,roughness:.89}),c=new ue({...e.pbr("snow",{},[5,4]),roughness:.86}),l=new ue({color:11045460,roughness:.3,metalness:.85}),h=new ue({color:2435626,roughness:.4,metalness:.8}),d=new ft({...e.pbr("fabric",{seed:67},[3,3]),color:14800836,roughness:.9,sheen:1,sheenColor:15260876,sheenRoughness:.8}),f=new ft({...e.pbr("fabric",{plaid:!0,seed:68},[1,1.2]),roughness:.93,sheen:.8}),u=new ft({color:13229024,roughness:.045,metalness:.05,transparent:!0,opacity:.14,depthWrite:!1,clearcoat:1,envMapIntensity:1.1,side:zt}),m=new ft({color:15655628,roughness:.32,clearcoat:1,clearcoatRoughness:.06}),P=new ft({color:8075818,roughness:.45,clearcoat:.8,clearcoatRoughness:.12}),g=new ft({color:2758155,roughness:.08,clearcoat:1,clearcoatRoughness:.02}),p=new ft({color:15919058,roughness:.5,sheen:.5,sheenColor:16770754,emissive:16751168,emissiveIntensity:.35}),b=new ue({...e.pbr("planks",{tone:[.36,.22,.12],planks:1,seed:66},[1,2]),roughness:.62}),M=new ue({color:1911326,roughness:.55,metalness:.2}),y=new Gt({color:new oe(1,.59,.23).multiplyScalar(3.5)}),A=Array.from({length:5},()=>new Gt),O=new ue({color:5190688,roughness:.55,emissive:16756055,emissiveIntensity:.7}),U=Vr(),N=[],Y=[],I=[],ae={value:0},Z=a.getObjectByName?.("life-distant-cabin");Z&&o.kind!=="trail"&&(Z.visible=!1);const we=[],Ce=[];let Q=!0,ee,tt=null;const Pe=(L,w=32)=>new fo(L.map(([S,T])=>new We(S,T)),w),ze=Pe([[0,0],[.058,0],[.064,.006],[.068,.03],[.07,.118],[.067,.124],[.062,.12],[.06,.03],[.056,.014],[0,.014]],40),Ie=new Yo(.032,.008,10,24,Math.PI*1.25);Ie.rotateZ(-Math.PI*.62);const Re=new Ca(.061,32);Re.rotateX(-Math.PI/2);const ke=Pe([[0,0],[.17,0],[.19,.008],[.24,.02],[.255,.026],[.25,.03],[.22,.024],[.18,.012],[0,.012]],48),R=Pe([[0,0],[.055,0],[.058,.004],[.012,.018],[.009,.11],[.03,.13],[.07,.17],[.082,.24],[.08,.245],[.077,.24],[.066,.172],[.026,.136],[0,.132]],32),se=Pe([[0,0],[.036,0],[.036,.17],[.033,.178],[.024,.172],[.003,.175],[0,.175]],20),re=Pe([[0,0],[.012,.012],[.016,.03],[.012,.05],[.005,.068],[0,.078]],12),ye=Pe([[0,0],[.028,0],[.03,.02],[.024,.2],[.03,.4],[.034,.48],[.032,.5],[0,.5]],12),me=Pe([[0,0],[.045,0],[.05,.03],[.04,.25],[.052,.5],[.058,.62],[.055,.68],[0,.68]],14),be=Pe([[0,0],[.035,0],[.045,.08],[.05,.12],[0,.12]],12),K=new Dt(.46,.42,.14,4,.06);{const L=K.attributes.position;for(let w=0;w<L.count;w++){const S=L.getX(w)/.23,T=L.getY(w)/.21,D=Math.max(0,1-S*S)*Math.max(0,1-T*T);L.setZ(w,L.getZ(w)*(.55+D*1.1))}K.computeVertexNormals()}const j=(L,w,S,T,D,F)=>{const W=new q(w,S);return W.position.set(T,D,F),W.castShadow=S!==u&&S!==y&&S!==U,W.receiveShadow=!0,L.add(W),W},E=(L,w,S,T,D,F,W,Ae=r,x=!1)=>{const z=x?new Dt(w,S,T,5,Math.min(.09,S/3)):new at(w,S,T);if(x&&(Ae===d||Ae===f)){const V=z.attributes.position;for(let X=0;X<V.count;X++){if(V.getY(X)<0)continue;const ie=V.getX(X)/w,Le=V.getZ(X)/T,le=Math.cos(ie*Math.PI)*Math.cos(Le*Math.PI);V.setY(X,V.getY(X)+le*Math.min(.07,S*.18)+.008*Math.sin(ie*27+Le*18)*le)}z.computeVertexNormals()}return j(L,z,Ae,D,F,W)},Se={},he=(L,w)=>(L.name=`${w}-${Se[w]=(Se[w]??0)+1}`,L);function te(L,w,S,T=32){const D=he(new pe,"string-lights");L.add(D),N.push(D);const F=[];for(let W=0;W<=T;W++){const Ae=W/T,x=new H().lerpVectors(new H(...w),new H(...S),Ae);x.y-=Math.sin(Ae*Math.PI)*.35,F.push(x),we.push({parent:D,position:x,color:W%A.length,seed:W})}j(D,new to(new Yt(F),T*2,.006,4),h,0,0,0)}function ne(L,w,S,T){const D=he(new pe,"lantern");L.add(D),D.position.set(w,S,T),N.push(D),E(D,.26,.045,.26,0,.05,0,h),E(D,.29,.045,.29,0,.43,0,h);for(const Ae of[-.11,.11])for(const x of[-.11,.11])E(D,.015,.36,.015,Ae,.24,x,h);E(D,.21,.33,.21,0,.24,0,u),j(D,se,p,0,.06,0);const F=j(D,re,y,0,.245,0);F.castShadow=!1,F.userData.noAO=!0;const W=new _o(16758120,1.2,3,2);W.position.set(0,.3,0),D.add(W)}function Ue(L,w,S,T=.1){for(let D=-w/2;D<=w/2;D+=.5)E(L,.055,1.08,.055,D,T+.54,S);for(const D of[.25,1.08])E(L,w,.09,.12,0,T+D,S);E(L,w,.045,.15,0,T+1.15,S,c,!0),te(L,[-w/2,T+1,S+.07],[w/2,T+1,S+.07],40)}function Xe(L,w,S,T=0){const D=he(new pe,"chair");D.position.set(w,0,S),D.rotation.y=T,L.add(D);for(const W of[-.29,.29])for(const Ae of[-.26,.26])j(D,ye,b,W,0,Ae).rotation.set(Ae*.12,0,-W*.12);E(D,.66,.07,.62,0,.5,0,r,!0),E(D,.68,.11,.66,0,.59,.01,d,!0);const F=new pe;F.position.set(0,.55,-.29),F.rotation.x=-.1,D.add(F);for(const W of[-.29,.29])E(F,.055,.62,.055,W,.31,0,r,!0);E(F,.64,.1,.05,0,.58,0,r,!0);for(const W of[-.15,0,.15])E(F,.04,.42,.025,W,.3,0,r,!0);return D}function ot(L,w,S,T=2.2,D=1.2,F=.75){const W=he(new pe,"table");W.position.set(w,0,S),L.add(W),E(W,T,.07,D,0,F-.035,0,r,!0),E(W,T-.3,.1,D-.3,0,F-.12,0,r);for(const Ae of[-1,1])for(const x of[-1,1]){const z=j(W,me,b,Ae*(T/2-.17),0,x*(D/2-.17));z.scale.y=(F-.07)/.68}return W}let je=0;function Ve(L,w,S,T){const D=je++%2?P:m;j(L,ze,D,w,S,T),j(L,Ie,D,w+.078,S+.065,T).scale.set(1,1.15,1),j(L,Re,g,w,S+.1,T).castShadow=!1;const W=qr(ae,{opacity:o.scene==="cabin"?.08:.12});W.position.set(w,S+.11,T),L.add(W)}function Ye(L,w,S,T=4.4){const D=hi({textures:e,quality:t,modelName:"etages-emeraude",height:T,bulbs:100});D.root.position.set(w,It(w,S),S),L.add(D.root),Y.push(D),Ce.push({x:w,z:S,y:D.root.position.y,height:T,profile:Ti.find(F=>F.id==="etages-emeraude").profile})}function it(L,w,S=5,T=4,D=0){const F=new pe;F.name="chalet-building",F.position.set(L,It(L,w),w),i.add(F);const W=2.9+D*.13;I.push({type:"roof",x:L,z:w,y:F.position.y,eaves:W+.1,rise:S/2*Math.tan(.58),halfWidth:S/2+.45,halfDepth:T/2+.55}),E(F,S,.32,T,0,.16,0,n);for(let le=.44;le<W;le+=.22){for(const fe of[-1,1]){const Ee=j(F,new $e(.12,.13,T+.22,12),n,fe*S/2,le,0);Ee.rotation.x=Math.PI/2}E(F,S,.22,.2,0,le,-T/2);for(const fe of[-1,1])E(F,S*.23,.22,.2,fe*S*.385,le,T/2)}E(F,S*.52,W-.3,.12,0,(W+.3)/2,T/2-.18,r);const Ae=[],x=new ue({color:1846586,roughness:.08,metalness:0,transparent:!0,opacity:.45,depthWrite:!1}),z=(le,fe,Ee,Ke,Pt,kt)=>Ae.push(new at(le,fe,Ee).translate(Ke,Pt,kt));for(const le of[-1,1]){const fe=le*S*.29,Ee=T/2+.07;E(F,.85,.95,.035,fe,1.65,T/2+.025,O),E(F,.85,.95,.02,fe,1.65,T/2+.085,x),E(F,.85,.95,.02,fe,1.65,T/2+.1,U).renderOrder=2;for(const Ke of[-.45,.45])z(.05,1.05,.08,fe+Ke,1.65,Ee);for(const Ke of[-.5,.5])z(.95,.05,.08,fe,1.65+Ke,Ee);z(.03,.95,.04,fe,1.65,T/2+.1),z(.85,.03,.04,fe,1.65,T/2+.1),z(1.1,.05,.15,fe,1.1,T/2+.075);for(const Ke of[-.62,.62])z(.26,1.12,.035,fe+Ke,1.65,T/2+.06);E(F,1,.05,.12,fe,1.15,T/2+.08,c,!0)}j(F,pi(Ae),r,0,0,0),[16777215,15920356,15129803,16052198,14273976].forEach((le,fe)=>{const Ee=r.clone();Ee.color.setHex(le),E(F,.166,2.1,.18,-.332+fe*.166,1.3,T/2+.04,Ee)});for(const le of[-1,1])E(F,.08,2.2,.16,le*.455,1.35,T/2+.08,r);E(F,1,.1,.16,0,2.4,T/2+.08,r),E(F,.92,.05,.22,0,.355,T/2+.13,r),j(F,new Ot(.035,10,8),l,.3,1.3,T/2+.15),E(F,.035,.2,.02,.3,1.3,T/2+.13,l);const V=.58,X=(S/2+.42)/Math.cos(V);for(const le of[-1,1]){const fe=E(F,X,.15,T+1,le*(S/4+.16),W+.7,0,r);fe.rotation.z=-le*V;const Ee=E(F,X+.05,.13,T+1.06,le*(S/4+.16),W+.84,0,c,!0);Ee.rotation.z=-le*V}const ie=new ya;ie.moveTo(-S/2,0),ie.lineTo(S/2,0),ie.lineTo(0,S/2*Math.tan(V)),ie.closePath();for(const le of[-1,1])j(F,new qa(ie,{depth:.14,bevelEnabled:!1}),r,0,W,le*T/2);E(F,.54,1.8,.6,-S*.28,W+1.1,-.5,n),E(F,.67,.12,.75,-S*.28,W+2.03,-.5,c,!0);const Le=Xr(ae,{scale:.8+D*.05});return Le.position.set(-S*.28,W+2.12,-.5),F.add(Le),E(F,S+.8,.2,1.4,0,.23,T/2+.6),E(F,1.4,.15,.65,0,.12,T/2+1.45,c,!0),te(F,[-S/2,W,T/2+.18],[S/2,W,T/2+.18]),ne(F,.7,.4,T/2+.6),F}const de=o.kind;if(["refuge","chalet","starlit","lake"].includes(de)&&(it(de==="lake"?1:0,de==="lake"?-18:-10,de==="refuge"?4:6,4.6),de!=="refuge"&&de!=="lake"&&Ye(i,4.7,-7,4.2),Ue(i,7,de==="lake"?-14:-5)),de==="village"){for(let L=0;L<8;L++){const w=L%2?1:-1,S=it(w*(7.6+L*.18),-7-Math.floor(L/2)*8,5.8,5.2,L%3);S.rotation.y=-w*.18}Ye(i,0,-16,6),te(i,[-8,6,-8],[8,6,-8],48),te(i,[-8,6,-22],[8,6,-22],48)}if(de==="trail"){for(let L=0;L<8;L++){const w=(L%2?1:-1)*(3+.3*Math.sin(L)),S=-3-L*2.2;E(i,.1,2.5,.1,w,1.25,S,n),ne(i,w,2,S)}te(i,[-3,3.4,-7],[3,3.4,-7])}if(["balcony","terrace","alpine","porch"].includes(de)){Pc(a,{minX:-6.6,maxX:6.6,minZ:-5,maxZ:7}),E(i,12,.23,10,0,.12,1),Ue(i,12,-3.8,.25);for(const w of[-5.5,5.5])E(i,.24,5.3,.24,w,2.85,-3.4);for(const w of[-1,1]){const S=E(i,6.4,.2,11,w*3,5.6,1);S.rotation.z=-w*.28}I.push({type:"roof",x:0,z:1,y:0,eaves:4.8,rise:1.7,halfWidth:6.3,halfDepth:5.5});const L=ot(i,-.4,-.4,1.8,1.1);if(Xe(i,-2,.3,-.35),Xe(i,1.8,.1,.45),Ve(L,-.45,.82,0),Ve(L,.4,.82,.15),ne(L,0,.82,-.25),it(de==="alpine"?-7:5,-20,5.2,4.4),(de==="terrace"||de==="balcony")&&Ye(i,-4,-2,3.5),de==="porch"&&te(i,[-5,4.6,-4],[5,4.6,-4],48),de==="alpine"){for(let w=0;w<4;w++)it(-11+w*7,-30-w%2*6,3.8+w*.3,3.2);ne(i,-5,.3,1)}if(de==="terrace"){const w=ot(i,2.8,-1.4,1.2,1.2,.85);Xe(i,4.2,-1,Math.PI/2),Ve(w,.2,.92,.1)}de==="balcony"&&(Ue(i,4,3.7,.25),te(i,[-5.5,4.8,-3.4],[-5.5,4.8,4],28))}let ht;if(de==="lake"){const L=a.children.find(T=>T.name==="snow-ground");if(L){const T=L.geometry.attributes.position;for(let D=0;D<T.count;D++){const F=Math.hypot(T.getX(D)/8.5,(-T.getY(D)+5)/10.2);F<1.05&&T.setZ(D,Math.min(T.getZ(D),-.12+Math.max(0,F-.9)*3))}T.needsUpdate=!0,L.geometry.computeVertexNormals()}ht=new Aa(new Ca(8.5,96),{color:10796490,textureWidth:t==="high"?768:384,textureHeight:t==="high"?768:384,clipBias:.003}),ht.name="reflecting-lake";const w=ht.onBeforeRender,S=new oe;ht.onBeforeRender=(T,D,F,...W)=>{const Ae=D.background;S.copy(D.fog?.color??new oe(3817292)).multiplyScalar(1.6),D.background=S;try{w.call(ht,T,D,F,...W)}finally{D.background=Ae}},ht.rotation.x=-Math.PI/2,ht.position.set(0,.22,-5),ht.scale.y=1.2,i.add(ht);for(let T=0;T<22;T++){const D=T/22*Math.PI*2;j(i,new Ot(1,16,8),c,Math.cos(D)*8.1,.23,-5+Math.sin(D)*9.7).scale.set(.6+T%3*.3,.08,.8)}}if(s){const L=ot(i,-.3,.6,2.1,1.1,.65);if(Ve(L,-.6,.72,.1),Ve(L,.6,.72,-.1),ne(L,0,.72,0),s.cocoa&&(s.cocoa.visible=de==="dining"||de==="bedroom"),de==="dining"){L.visible=!1;const w=ot(i,0,.6,2,4.1,.9);E(w,.56,.014,4.16,0,.973,0,f);for(let S=0;S<6;S++){const T=S%2?1:-1,D=-1.35+Math.floor(S/2)*1.25;Xe(i,T*1.45,D+.6,T*Math.PI/2),j(w,ke,m,T*.63,.98,D),j(w,ke,m,T*.63,.995,D).scale.setScalar(.76),j(w,R,u,T*.55,.98,D-.36).castShadow=!1;for(const F of[-.3,.3])E(w,.018,.014,.27,T*.63+F,1,D,l)}for(const S of[-1,0,1])ne(w,0,.98,S)}if(de==="bedroom"){L.visible=!1,E(i,2.5,.4,3.4,-.3,.28,.2,r,!0),E(i,2.45,.38,3.3,-.3,.65,.2,d,!0),E(i,2.5,.09,2.2,-.3,.89,.7,f,!0),E(i,2.55,1.1,.18,-.3,1.04,-1.5,r,!0);for(const w of[-.9,.35]){const S=E(i,1.04,.25,.65,w,.98,-.95,d,!0);S.rotation.x=-.16}ot(i,-2.3,-1,.7,.65,.65),ne(i,-2.3,.73,-1);for(const w of[-1,1]){const S=E(i,8.4,.15,12,w*3.7,5.5,1);S.rotation.z=-w*.55,te(i,[w*7,3.6,-3.6],[0,7.4,-3.6],50)}}if(de==="lounge"||de==="panorama"||de==="glasshouse"){ee=new pe,ee.name="daybed",i.add(ee),ee.position.set(-3.2,0,1.8),ee.rotation.y=.3;for(const w of[-1.4,1.4])for(const S of[-.45,.45])j(ee,be,b,w,0,S);E(ee,3.1,.3,1.1,0,.27,0,d,!0),E(ee,3.1,.62,.24,0,.74,-.46,d,!0);for(const w of[-1.43,1.43])E(ee,.26,.62,1.16,w,.5,0,d,!0);for(const w of[-.87,0,.87])E(ee,.86,.2,.9,w,.52,.06,d,!0);for(const w of[-.87,0,.87]){const S=E(ee,.84,.5,.2,w,.86,-.27,d,!0);S.rotation.x=-.2}for(const[w,S]of[[-1.05,.25],[1.02,-.3]])j(ee,K,f,w,.78,-.08).rotation.set(-.35,S,0);E(ee,.8,.05,1.2,-.6,.64,.08,f,!0).rotation.z=-.05}if(de==="glasshouse"){const w=new pe;w.name="glasshouse-frame",i.add(w);for(const T of[-7.5,-3.75,0,3.75,7.5])E(w,.08,6.7,.08,T,3.35,-3.75,h);for(const T of[1.5,4.1,6.7])E(w,15,.08,.08,0,T,-3.75,h);for(const T of[-7.5,7.5]){for(const D of[0,3.9,7.75])E(w,.08,6.7,.08,T,3.35,D,h);for(const D of[1.5,4.1,6.7])E(w,.08,.08,11.5,T,D,2,h)}const S=new ft({color:0,roughness:.04,metalness:0,transparent:!0,opacity:.06,depthWrite:!1,envMapIntensity:.6,side:zt});E(w,15,6.5,.025,0,3.35,-3.8,S).castShadow=!1,E(w,15,.025,12,0,6.7,1.8,S).castShadow=!1;for(const T of[-7.5,7.5])E(w,.025,6.5,12,T,3.35,1.8,S).castShadow=!1;if(s.reflections)for(const[T,D,F,W]of[[0,-3.786,0,15],[-7.486,1.8,Math.PI/2,12],[7.486,1.8,-Math.PI/2,12]]){const Ae=new pe;Ae.position.set(T,3.35,D),Ae.rotation.y=F,w.add(Ae),s.reflections.addPane(Ae,W,6.5,0)}te(w,[-7.3,6.3,-3.5],[7.3,6.3,-3.5],64),tt=Ac(i,e,t)}}if(we.length){const L=Pe([[0,-.034],[.006,-.032],[.012,-.025],[.015,-.015],[.014,-.004],[.009,.002],[.007,.004],[0,.004]],10),w=new $e(.0075,.0085,.016,8);w.translate(0,.011,0),i.updateMatrixWorld(!0);const S=i.matrixWorld.clone().invert(),T=new pe;T.name="string-light-bulbs",i.add(T),N.push(T);const D=new Zt,F=new ai,W=new si,Ae=new H(1,1,1),x=we.map(({parent:V,position:X,seed:ie})=>(W.set(Math.sin(ie*1.7)*.3,0,Math.sin(ie*2.3)*.3),D.compose(X,F.setFromEuler(W),Ae),new Zt().multiplyMatrices(S,V.matrixWorld).multiply(D)));A.forEach((V,X)=>{const ie=x.filter((le,fe)=>we[fe].color===X),Le=new yt(L,V,ie.length);ie.forEach((le,fe)=>Le.setMatrixAt(fe,le)),Le.userData.noAO=!0,T.add(Le)});const z=new yt(w,M,x.length);x.forEach((V,X)=>z.setMatrixAt(X,V)),T.add(z)}return{root:i,get snowObstacles(){return Q?[...I,...Ce]:I},get branchMatrixBytes(){return Y.reduce((L,w)=>L+w.branchMatrixBytes,0)},apply(L){Q=L.landscapeTrees,tt?.setTreesVisible(L.landscapeTrees),N.forEach(S=>{S.visible=L.lights}),Y.forEach(S=>{S.root.visible=L.landscapeTrees,S.apply({...L,treeModel:"etages-emeraude"}),S.root.visible=L.landscapeTrees});const w=Po(L);if(s?.cabin){s.hearth.visible=o.hearth!==!1&&w.hearthModel!=="none";const{architecture:S,seats:T}=s.cabin;S.logs.visible=de!=="glasshouse",S.ceiling.visible=!["glasshouse","bedroom"].includes(de),S.beams.forEach(D=>{D.visible=de!=="glasshouse"}),S.glazing.forEach(D=>{D.visible=de!=="glasshouse"}),T.visible=!["bedroom","dining"].includes(de)&&(!ee||w.seatModel!=="sofa"),de==="bedroom"&&(s.hemisphere.intensity=.22,s.cabin.interiorLight.intensity=w.lampModel==="none"?0:18*L.cabinLight)}ee&&(ee.visible=w.seatModel==="sofa")},animate(L,w){ae.value=L,Y.forEach((T,D)=>{T.animate(L,w.lightAnimation,1);const F=w.treeMotion?w.wind:0;T.root.rotation.z=.006*F*Math.sin(L*.7+D*1.9),T.root.rotation.x=.004*F*Math.sin(L*.9+D)});const S=di(w.lightColor,w.lightCustomColors);A.forEach((T,D)=>{T.color.setHex(S[D%S.length]).multiplyScalar(2.5*mi(L,w.lightAnimation,D))})},dispose(){ht?.getRenderTarget().dispose(),tt?.dispose()}}}const zc=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,kc=`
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
`,Zs=typeof HTMLVideoElement<"u"&&"requestVideoFrameCallback"in HTMLVideoElement.prototype;function Qs(a,e,o=["error"],t=3e4){return new Promise((s,i)=>{const r=(l,h)=>{clearTimeout(c),[...e,...o].forEach(d=>a.removeEventListener(d,n[d])),l(h)},n={};e.forEach(l=>{n[l]=()=>r(s)}),o.forEach(l=>{n[l]=()=>r(i,a.error||new Error("Lecture de la boucle impossible."))}),Object.entries(n).forEach(([l,h])=>a.addEventListener(l,h));const c=setTimeout(()=>r(i,new Error("Chargement de la boucle trop long.")),t)})}class Lc{constructor(e,{onFrame:o=()=>{}}={}){this.manifest=e.manifest,this.source=e.source,this.onFrame=o,this.playing=!1,this.disposed=!1,this.videos=[this.createVideo(e.video),this.createVideo(e.video)],this.textures=this.videos.map(t=>{const s=new Yr(t);return s.colorSpace=jt,s.minFilter=Wt,s.magFilter=Wt,s.generateMipmaps=!1,s}),this.active=0,this.posterTexture=null,this.posterUrl=e.poster,this.material=new et({uniforms:{map:{value:this.textures[0]},cover:{value:new We(1,1)},grain:{value:Number(this.manifest.settings?.grain)||0},time:{value:0}},vertexShader:zc,fragmentShader:kc,depthTest:!1,depthWrite:!1}),this.mesh=new q(new vt(2,2),this.material),this.mesh.frustumCulled=!1,this.scene=new Ma,this.scene.add(this.mesh),this.camera=new vi(-1,1,1,-1,0,1),this.lastFrameDuration=1/this.manifest.fps,this.swapping=!1,this.loops=0,this.restarts=0,Zs?this.videos.forEach((t,s)=>this.watch(t,s)):this.videos[0].loop=!0,this.videos.forEach((t,s)=>t.addEventListener("ended",()=>{this.disposed||s!==this.active||!this.playing||this.swapping||this.restart(t)}))}restart(e){this.restarts++,e.currentTime=0,e.play().catch(()=>{})}createVideo(e){const o=document.createElement("video");return o.crossOrigin="anonymous",o.muted=!0,o.defaultMuted=!0,o.playsInline=!0,o.setAttribute("playsinline",""),o.preload="auto",o.disablePictureInPicture=!0,o.src=e,o}watch(e,o){const t=(s,i)=>{if(this.disposed)return;if(e.requestVideoFrameCallback(t),o!==this.active){this.swapping&&!e.paused&&this.completeSwap(o);return}this.onFrame();const n=(Number.isFinite(e.duration)?e.duration:this.manifest.duration)-i.mediaTime;!this.swapping&&n<=this.lastFrameDuration*4&&this.beginSwap(Math.max(0,n-this.lastFrameDuration))};e.requestVideoFrameCallback(t)}beginSwap(e){const o=this.videos[this.active],t=this.videos[1-this.active];t.readyState<2||(this.swapping=!0,clearTimeout(this.swapTimer),this.swapTimer=setTimeout(()=>{this.disposed||!this.swapping||!this.playing||t.play().catch(()=>{this.swapping=!1,o.ended&&this.playing&&this.restart(o)})},e*1e3))}completeSwap(e){const o=this.videos[this.active];this.active=e,this.loops++,this.swapping=!1,this.material.uniforms.map.value=this.textures[e],this.onFrame(),o.pause(),o.currentTime=0}async ready(){const e=Qs(this.videos[0],["loadeddata"]),o=this.posterUrl?new Ci().loadAsync(this.posterUrl).then(t=>(t.colorSpace=jt,t.minFilter=Wt,t.generateMipmaps=!1,this.disposed?(t.dispose(),!1):(this.posterTexture=t,!0))).catch(()=>!1):Promise.resolve(!1);return e.then(()=>this.onFrame(),t=>{this.failed=t}),this.relayReady=Qs(this.videos[1],["loadeddata"]).catch(()=>{}),await new Promise((t,s)=>{e.then(t,s),o.then(i=>{i&&t()})}),this}get time(){return this.videos[this.active].currentTime}play(){this.playing=!0,this.videos[this.active].play().catch(()=>{}),Zs||this.startFallbackLoop()}pause(){this.playing=!1,this.videos.forEach(e=>e.pause()),this.swapping=!1,clearTimeout(this.swapTimer),cancelAnimationFrame(this.fallbackFrame)}startFallbackLoop(){cancelAnimationFrame(this.fallbackFrame);const e=()=>{!this.playing||this.disposed||(this.onFrame(),this.fallbackFrame=requestAnimationFrame(e))};this.fallbackFrame=requestAnimationFrame(e)}render(e,o,t){const i=this.videos[this.active].readyState>=2||!this.posterTexture?this.textures[this.active]:this.posterTexture;this.material.uniforms.map.value=i,this.material.uniforms.time.value=performance.now()/1e3;const r=this.manifest.width/this.manifest.height,n=o/t;this.material.uniforms.cover.value.set(Math.min(1,n/r),Math.min(1,r/n));const c=e.getRenderTarget();e.setRenderTarget(null),e.render(this.scene,this.camera),e.setRenderTarget(c)}dispose(){this.disposed=!0,this.pause();for(const e of this.videos)e.removeAttribute("src"),e.load();this.textures.forEach(e=>e.dispose()),this.posterTexture?.dispose(),this.material.dispose(),this.mesh.geometry.dispose()}}const is="winterlight.photo.v1",Ec=24;function Rc(a){return typeof a=="string"?a.replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,Ec):""}function Oc(a=globalThis.localStorage){try{const e=a?.getItem(is);return typeof e=="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(e)?e:null}catch{return null}}async function au(a,e=globalThis.localStorage){if(!a||!/^image\//.test(a.type))throw new Error("Choisissez une image (JPEG, PNG ou WebP).");if(a.size>40*1048576)throw new Error("Image trop lourde (40 Mo au plus).");let o;try{o=await createImageBitmap(a)}catch{throw new Error("Cette image ne peut pas être lue. Essayez une autre photo (JPEG, PNG ou WebP).")}const t=Math.min(1,1280/Math.max(o.width,o.height)),s=document.createElement("canvas");s.width=Math.round(o.width*t),s.height=Math.round(o.height*t),s.getContext("2d").drawImage(o,0,0,s.width,s.height),o.close?.();const i=s.toDataURL("image/jpeg",.88);return e.setItem(is,i),Date.now().toString(36)}function su(a=globalThis.localStorage){try{a.removeItem(is)}catch{}}function Fc(a){const e=document.createElement("canvas");e.width=512,e.height=300;const o=e.getContext("2d"),t=o.createLinearGradient(0,0,512,300);t.addColorStop(0,"#f3e8d2"),t.addColorStop(1,"#e6d6b8"),o.fillStyle=t,o.fillRect(0,0,512,300);for(let n=0;n<1800;n++)o.fillStyle=`rgba(${Math.random()>.5?"120,96,60":"255,250,240"},${.04+Math.random()*.05})`,o.fillRect(Math.random()*512,Math.random()*300,1+Math.random()*2,1);o.strokeStyle="rgba(150,40,30,.55)",o.lineWidth=5,o.strokeRect(22,22,468,256),o.fillStyle="#4a2a1c",o.textAlign="center",o.textBaseline="middle";let s=112;const i=n=>`italic ${n}px "Cormorant Garamond", "Snell Roundhand", "Segoe Script", Georgia, serif`;for(o.font=i(s);o.measureText(a).width>400&&s>36;)s-=6,o.font=i(s);o.fillText(a,280,158),o.fillStyle="#c9b48c",o.beginPath(),o.arc(62,150,18,0,Math.PI*2),o.fill(),o.fillStyle="#3a2c20",o.beginPath(),o.arc(62,150,9,0,Math.PI*2),o.fill();const r=new ts(e);return r.colorSpace=jt,r.anisotropy=8,r}function Nc(){const a=new pe;a.name="gift-tag";const e=new ya,o=.11,t=.064,s=.016;e.moveTo(-o/2+s,-t/2),e.lineTo(o/2,-t/2),e.lineTo(o/2,t/2),e.lineTo(-o/2+s,t/2),e.lineTo(-o/2,t/2-s),e.lineTo(-o/2,-t/2+s),e.closePath();const i=new Kr(e),r=i.attributes.uv,n=i.attributes.position;for(let d=0;d<r.count;d++)r.setXY(d,n.getX(d)/o+.5,n.getY(d)/t+.5);const c=new ue({roughness:.86,side:zt}),l=new q(i,c);l.castShadow=!0,l.receiveShadow=!0,a.add(l);const h=new q(new $e(.0012,.0012,.07,5),new ue({color:13218956,roughness:.9}));return h.position.set(-o/2+.012,.035,-.002),h.rotation.z=-.5,a.add(h),{group:a,material:c}}function Uc(){const a=new pe;a.name="photo-frame";const e=.62,o=.47,t=.035,s=new ue({color:3876118,roughness:.55,metalness:.05});for(const[c,l,h,d]of[[e,t,0,o/2-t/2],[e,t,0,-o/2+t/2],[t,o,-e/2+t/2,0],[t,o,e/2-t/2,0]]){const f=new q(new at(c,l,.018),s);f.position.set(h,d,0),f.castShadow=!0,a.add(f)}const i=new q(new vt(e-t*2,o-t*2),new ue({roughness:.5,emissive:16777215,emissiveIntensity:.18}));i.position.z=.004,i.name="photo-frame-picture",a.add(i);const r=new q(new vt(e-t*2,o-t*2),new ft({color:0,roughness:.05,clearcoat:1,transparent:!0,depthWrite:!1,blending:Kt}));r.position.z=.009,a.add(r);const n=new q(new at(.05,.24,.01),s);return n.position.set(0,-.06,-.075),n.rotation.x=-.42,a.add(n),a.rotation.x=-.12,{group:a,photo:i}}function Bc(a,e,{zoom:o=1,x:t=0,y:s=0}={}){let i=1,r=1;a>e?i=e/a:r=a/e;const n=Math.max(1,o||1);i/=n,r/=n;const c=l=>Math.max(-1,Math.min(1,l||0));return{repeat:[i,r],offset:[(1-i)/2*(1+c(t)),(1-r)/2*(1+c(s))]}}let Ni={zoom:1,x:0,y:0};function Xa(a,e){const o=a.image,{repeat:t,offset:s}=Bc(o.width/o.height,e,Ni);a.repeat.set(...t),a.offset.set(...s),a.needsUpdate=!0}function Ic({storage:a=globalThis.localStorage}={}){let e=null,o="",t="",s=null,i=null;const r=(n,c)=>{if(n===t&&s)return s;s?.dispose(),s=null,t=n;const l=n?Oc(a):null;return l?(s=new Ci().load(l,c),s.colorSpace=jt,s.anisotropy=8,s):null};return{apply(n,c,l=()=>{}){const h=Rc(c.giftName),f=n.getObjectByName("gifts")?.children.find(b=>b.visible&&b.userData.size);if(h&&f){if(e??=Nc(),h!==o&&(e.material.map?.dispose(),e.material.map=Fc(h),e.material.needsUpdate=!0,o=h),e.group.parent!==f){const[b,M,y]=f.userData.size;f.add(e.group),e.group.position.set(b*.12,M*.55,y/2+.004),e.group.rotation.set(0,0,-.18),e.group.scale.setScalar(1.7)}e.group.visible=!0}else e&&(e.group.visible=!1);const u=typeof c.framePhoto=="string"?c.framePhoto:"";Ni={zoom:c.framePhotoZoom??1,x:c.framePhotoX??0,y:c.framePhotoY??0};const m=n.getObjectByName("painting-canvas"),P=n.getObjectByName("hearth"),p=u?r(u,b=>{Xa(b,m?m.geometry.parameters.width/m.geometry.parameters.height:1.4),l()}):(r("",null),null);if(m){m.userData.originalMap??=m.material.map;const b=p??m.userData.originalMap;m.material.map!==b&&(m.material.map=b,m.material.needsUpdate=!0),p?.image&&Xa(p,m.geometry.parameters.width/m.geometry.parameters.height)}!m&&P&&p?(i??=Uc(),i.group.parent!==P&&(P.add(i.group),i.group.position.set(.5,3.96,-2.74)),i.photo.material.map=i.photo.material.emissiveMap=p,i.photo.material.needsUpdate=!0,p.image&&Xa(p,(.62-.07)/(.47-.07)),i.group.visible=!0):i&&(i.group.visible=!1)},dispose(){s?.dispose(),e?.material.map?.dispose()}}}const _s={flakes:{size:1,density:1,fallSpeed:1,sway:1},powder:{size:.5,density:2,fallSpeed:1.6,sway:.6},crystals:{size:1.8,density:.45,fallSpeed:.75,sway:1.3}};function xa(a){const e=Mt(a,"flakeModel"),o=_s[a.flakeModel]??_s.flakes,t=mn(a.snowStyle);return{size:o.size*e.size*t.size,density:o.density*e.density*t.density,fallSpeed:o.fallSpeed*e.fallSpeed*t.speed,sway:o.sway*e.sway*t.sway,drift:t.drift,color:e.color}}const Hc={low:512,medium:1024,high:2048},Gc=[...Object.keys(os),"treeModel","treeStandModel"],Wc=new Set(["fireplace","cabin","tree"]);class iu{constructor(e,o,t,s=()=>{}){this.canvas=e;const i=o;o=Po(o),this.settings=o,this.onError=t,this.onStats=s,this.running=!0,this.visible=!document.hidden,this.pacer=new Mn,this.time=0,this.combustion=1,this.frame=0,this.timer=0,this.sampleStart=0,this.sampleFrames=0,this.measuredFps=null,this.photo={state:"off",key:null,progress:0,source:null,player:null,token:0,exact:!0,variant:null},this.renderer=new Zr({canvas:e,antialias:!1,powerPreference:o.gpuPreference||"default",stencil:!1,preserveDrawingBuffer:!1}),this.renderer.outputColorSpace=jt,this.renderer.shadowMap.type=Qr,this.renderer.setClearColor(461068),this.post=new Tc(this.renderer),this.scene=new Ma,this.sceneId=o.scene,this.camera=new Si(40,1,.1,200),this.cameraTarget=new H(0,2.1,0),this.camera.position.set(6.6,4.1,9.5),this.camera.lookAt(this.cameraTarget),this.viewSpan=null,this.work=Tn();try{this.buildSelectedScene(o),this.apply(i),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.onVisibility=()=>{this.visible=!document.hidden,this.pacer.reset(),this.sampleStart=0,this.sampleFrames=0,this.visible?this.running?this.schedule():this.renderStill():this.cancelScheduled(),this.syncPhotoPlayback()},document.addEventListener("visibilitychange",this.onVisibility),this.onContextLost=r=>{r.preventDefault(),this.running=!1,this.cancelScheduled(),t("Le contexte graphique a été perdu. Rechargez la page pour réessayer.")},e.addEventListener("webglcontextlost",this.onContextLost),this.resize(),this.schedule()}catch(r){throw this.dispose(),r}}buildKey(e){const o=Ks(e),t=["forest","night","cabin"].includes(o)?e.treeQuality:"";return[e.scene,e.scene==="photo"?e.photoIndex:"",e.textureQuality,t].join("|")}buildSelectedScene(e){this.textures=new _r(e.textureQuality,{onLoad:()=>{this.renderer.shadowMap.needsUpdate=!0,this.running||(clearTimeout(this.stillTimer),this.stillTimer=setTimeout(()=>this.renderStill(),200))},onError:this.onError}),this.builtKey=this.buildKey(e),this.builtQuality={textureQuality:e.textureQuality,treeQuality:e.treeQuality},(this.textureManifests??=new Map).set(this.builtKey,{requests:this.textures.requests,size:this.textures.size}),this.sceneKind=Ks(e),this.needsWarmup=!0;const o={textures:this.textures,quality:e.treeQuality,settings:e,seed:e.scene==="photo"?e.photoIndex+1:0,hiddenBase:(this.sceneDataOverride??Ua(e))?.hiddenBase??[]};if(this.sceneKind==="forest")this.forest=zi(this.scene,o),this.moon=this.forest.moonlight;else if(this.sceneKind==="night")this.forest=yl(this.scene,o),this.moon=this.forest.moonlight;else if(this.sceneKind==="tree")this.treeScene=Jr(this.scene,e.treeQuality,o),this.moon=this.treeScene.keyLight;else if(this.sceneKind==="empty")this.studio=$r(this.scene,o),this.moon=this.studio.moon;else{const s=this.sceneKind==="cabin";this.fireplace=ec(this.scene,{...o,cabin:s}),this.work.clear();const i=this.fireplace.prepareHearth;if(i)for(const r of Pn)this.work.push(()=>i(r));Object.assign(this,{fire:this.fireplace.fire,fireMaterial:this.fireplace.fireMaterial,fireLight:this.fireplace.fireLight,burningLogs:this.fireplace.burningLogs,emberMaterial:this.fireplace.emberMaterial,roomDetails:this.fireplace.roomDetails,cabin:this.fireplace.cabin,moon:this.fireplace.moon})}const t=ba(e);t&&(this.reference=Dc(this.scene,this.textures,t,{quality:e.treeQuality,fireplace:this.fireplace})),this.createOverlay(e),this.createSnow()}createOverlay(e,o=this.sceneDataOverride??Ua(e)){this.overlay?.dispose(),this.overlay=o||this.editing?en(this.scene,{textures:this.textures,settings:e,data:o,editor:!!this.editing,onError:this.onError,onLoad:()=>{this.renderer.shadowMap.needsUpdate=!0,this.running||this.renderStill()}}):null}applySceneCamera(e,o){const t=this.overlay?.data?.camera;if(this.camera.fov=t?.fov??40,this.camera.updateProjectionMatrix(),!t)return;const[s,i,r]=t.position,[n,c,l]=t.target,h=s-n,d=r-l;this.setCamera(n+h*Math.cos(o)+d*Math.sin(o),i,l+d*Math.cos(o)-h*Math.sin(o),n,c,l)}snowKind(){return this.sceneKind==="empty"?"forest":this.sceneKind}updateEnvironment(e){const o=!Wc.has(this.sceneKind),t=o?`sky:${e.skyMood}`:this.sceneKind==="cabin"?"interior:closed":"interior:window";this.envMood!==t&&(this.envTarget?.dispose(),this.envTarget=o?tn(this.renderer,e.skyMood):on(this.renderer,{window:this.sceneKind!=="cabin"}),this.envMood=t),this.scene.environment=this.envTarget.texture,this.scene.environmentIntensity=e.envIntensity*(o?.6:.35)}createSnow(){this.snowPositions=new Float32Array,this.snowSpeeds=new Float32Array,this.snowSizes=new Float32Array,this.snowPhases=new Float32Array,this.snowGeometry=this.snowGeometryFor(),this.snowState={fall:0,drift:0},this.snowFieldKey=null,this.snow=new Pa(this.snowGeometry,Un()),this.snow.name="falling-snow",this.snow.frustumCulled=!1,this.scene.add(this.snow)}snowGeometryFor(){const e=new oo;return e.setAttribute("position",new st(this.snowPositions,3)),e.setAttribute("flakeSize",new st(this.snowSizes,1)),e.setAttribute("phase",new st(this.snowPhases,1)),e.setAttribute("speed",new st(this.snowSpeeds,1)),e}updateSnowField(){const e=this.snow.material.uniforms,o=as(this.sceneKind);e.domain.value.set(o.minX,o.maxX-o.minX,o.minZ,o.maxZ-o.minZ),e.heights.value.set(o.top,o.bottom);const t=this.snowKind(),s=t==="forest"||t==="night",i=this.fallingSnowEnabled()&&(s||this.snowObstacles.length>0);if(e.useField.value=i?1:0,!i)return;const r=On(this.sceneKind,this.snowObstacles);if(r===this.snowFieldKey)return;this.snowFieldKey=r,this.snowField=Rn(this.sceneKind,this.snowObstacles);const n=e.field.value;e.field.value=Bn(this.snowField),n.dispose()}setSnowDensity(e){this.snowGeometry.setDrawRange(0,Math.min(this.snowSpeeds.length,this.snowCount(e)))}snowCount(e){return Math.round(e*zn*xa(this.settings).density)}apply(e){const o=(this.sceneDataOverride??Ua(e))?.settings;o&&Object.keys(o).length&&(e={...e,...o});let t=Po(e);this.requested=e;const s=this.deferRebuild(t);s&&(t=Po({...e,...s}));const i=this.settings,r=!this.settings||["scene","photoIndex","scale","particles","fps","automatic"].some(f=>t[f]!==this.settings[f]);(t.scene!==this.sceneId||this.buildKey(t)!==this.builtKey)&&(this.retainPrograms(),this.disposeScene(),this.scene=new Ma,this.sceneId=t.scene,this.buildSelectedScene(t),this.prefetch&&(this.prefetch=null,Ba())),this.settings=t,(r||!this.adaptive)&&(this.adaptive={scale:t.scale,particles:t.particles,slowSamples:0,fastSamples:0},this.sampleStart=0,this.sampleFrames=0,this.measuredFps=null),this.renderer.shadowMap.enabled=t.shadows,this.applyShadows(t),this.updateEnvironment(t);const n=Ht.degToRad(t.cameraAngle);if(this.fireplace){this.applyFireplace(t);const f=this.sceneKind==="cabin";f&&this.cabin.applySettings(t),(this.cabin||this.fireplace.view)?.setTreesVisible(t.landscapeTrees);const u=(f?0:Math.atan2(6.6,9.5))+n,m=f?10.5:9.5;this.setCamera(Math.sin(u)*m,3.6,-2.1+Math.cos(u)*m,0,1.9,-2.1)}else this.forest?(this.forest.setTreesVisible(t.landscapeTrees),this.forest.applySettings(t),this.forest.aurora.visible=t.aurora,this.forest.stars.visible=t.stars&&t.skyMood==="night",this.forest.clouds&&(this.forest.clouds.visible=t.clouds),this.forest.fog.density=t.fogDensity,this.scene.fog=t.fog?this.forest.fog:null,this.forest.animateTrees(this.time,t.treeMotion?t.wind:0),this.setCamera(Math.sin(n)*8,2.6,Math.cos(n)*8,0,2.9,-8)):this.treeScene&&(this.treeScene.applyDecor(t),this.treeScene.decorated.apply(t),this.treeScene.view?.setTreesVisible(t.landscapeTrees),this.treeScene.gifts.visible=t.treeGifts,this.treeScene.animate(this.time,t.lightAnimation,1),this.setCamera(Math.sin(n)*7.2,2.6,Math.cos(n)*7.2+.3,0,1.9,0));const c=ba(t);if(c){const[f,u,m,P,g,p]=c.camera,b=f-P,M=m-p;this.setCamera(P+b*Math.cos(n)+M*Math.sin(n),u,p+M*Math.cos(n)-b*Math.sin(n),P,g,p),this.reference.apply(t),this.reference.animate(this.time,t)}this.studio&&this.setCamera(Math.sin(n)*8,3.2,Math.cos(n)*8,0,1.2,0),this.applySceneCamera(t,n),this.overlay?.apply(t),this.personalizer??=Ic(),this.personalizer.apply(this.scene,t,()=>{this.renderer.shadowMap.needsUpdate=!0,this.running||this.renderStill()}),this.post.apply(this.scene,this.camera,t),this.post.setFocus(this.camera.position.distanceTo(this.cameraTarget)),this.renderer.shadowMap.autoUpdate=!!this.forest&&t.landscapeTrees&&t.treeMotion&&t.wind!==0,this.renderer.shadowMap.needsUpdate=!0;const l=xa(t);this.snow.material.uniforms.sizeScale.value=t.snowSize*l.size,this.snow.material.uniforms.swayScale.value=l.sway,this.snow.material.uniforms.snowTint.value.set(l.color),this.snow.material.uniforms.flakeStyle.value={flakes:0,powder:1,crystals:2}[t.flakeModel];const h=this.cabin?.outside||this.moon,d=this.snow.material.uniforms;h&&d.snowLight.value.copy(h.color).multiplyScalar(.25+Math.min(h.intensity,2)*.28),d.fogDensity.value=this.scene.fog?.density??0,this.scene.fog&&d.fogColor.value.copy(this.scene.fog.color),this.snow.visible=this.fallingSnowEnabled(),this.resizeSnow(this.fallingSnowEnabled()?this.snowCount(t.particles):0),this.setSnowDensity(this.adaptive.particles),this.snowObstacles=[...this.forest?.snowObstacles??[],...this.reference?.snowObstacles??[]],this.updateSnowField(),this.updateSnowAccumulation(),this.snowDepthAt=this.time,this.updateSnowMotion(0),this.snow.material.uniforms.focusDistance.value=Math.max(1,this.camera.position.distanceTo(this.cameraTarget)),this.resize(!0),i&&i.shadows!==t.shadows&&(this.needsWarmup=!0),i&&Gc.some(f=>i[f]!==t[f])&&(this.needsWarmup=!0),this.needsWarmup&&this.warmup(),this.updatePhotographic(e),this.reportStats(),this.schedule()}deferRebuild(e){const o=this.builtQuality,t=this.buildKey(e);if(!o||!this.textures||t===this.builtKey||this.editing||this.baking||this.disposed||!an()||this.buildKey({...e,...o})!==this.builtKey)return this.prefetch&&(this.prefetch=null,Ba()),null;if(this.prefetch?.key!==t){this.prefetch&&Ba();const s=this.textureManifests.get(t),i=s?Ls(s.requests,s.size,e.textureQuality,!0):Ls(this.textures.requests,this.textures.size,e.textureQuality),r=this.prefetch={key:t,ready:!1};sn(i).catch(()=>{}).then(()=>{if(!(this.prefetch!==r||this.disposed)){r.ready=!0;try{this.apply(this.requested)}catch(n){this.onError?.(String(n?.message||n))}}})}return this.prefetch.ready?null:o}warmup(){this.needsWarmup=!1;const e=this.warmToken=(this.warmToken||0)+1,o=this.renderer,t=o.getRenderTarget();let s;try{o.setRenderTarget(this.post.composer?.renderTarget1??null),s=[...o.compile(this.scene,this.camera)].map(l=>o.properties.get(l).currentProgram).filter(Boolean)}catch{return}finally{o.setRenderTarget(t)}this.warming=!0;const i=performance.now(),r=new Set(this.textures?.items);this.scene.traverse(l=>{for(const h of[l.material].flat())if(h){for(const d of Object.values(h))d?.isTexture&&r.add(d);for(const d of Object.values(h.uniforms??{}))d?.value?.isTexture&&r.add(d.value)}});const n=[...r].filter(l=>l.version>0&&!l.isRenderTargetTexture&&!l.isDepthTexture&&!l.isFramebufferTexture&&!l.isCubeTexture&&!l.isData3DTexture&&!l.isDataArrayTexture),c=()=>{if(e!==this.warmToken||this.disposed)return;const l=performance.now();for(;n.length&&performance.now()-l<6;){const h=n.pop();o.properties.get(h).__version!==h.version&&o.initTexture(h)}if(!n.length&&s.every(h=>h.isReady())||performance.now()-i>8e3){this.warming=!1,this.running||this.renderStill();return}this.warmTimer=setTimeout(c,16)};c()}setCamera(e,o,t,s,i,r){this.freeCamera||(this.camera.position.set(e,o,t),this.cameraTarget.set(s,i,r),this.camera.lookAt(this.cameraTarget))}applyShadows(e){const o=Hc[e.shadowQuality];this.scene.traverse(t=>{if(!t.isLight||!t.shadow)return;const s=t.name==="fire-light"?Math.min(1024,Math.max(512,o)):t.isPointLight?o/2:o;t.shadow.mapSize.x!==s&&(t.shadow.mapSize.set(s,s),t.shadow.map?.dispose(),t.shadow.map=null),!e.shadows&&t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null)})}applyFireplace(e){this.fireplace.settings=e,this.fireplace.applyDecor(e);const o=e.hearthModel!=="none"&&e.fire&&ba(e)?.hearth!==!1;this.fire.visible=o,o?(this.fireSimulation?this.fireSimulation.setQuality(e.fireQuality):this.fireSimulation=new jn(this.renderer,e.fireQuality),this.fireMaterial.uniforms.fluid.value=this.fireSimulation.texture):this.fireSimulation&&(this.fireSimulation.dispose(),this.fireSimulation=null,this.fireMaterial.uniforms.fluid.value=null),o&&e.embers?(!this.embers||this.embers.quality!==e.fireQuality)&&(this.embers?.dispose(),this.embers=new Yn(e.fireQuality),this.scene.add(this.embers.points)):this.embers&&(this.embers.dispose(),this.embers=null);const t=this.fireMaterial.uniforms;t.steps.value={low:12,medium:20,high:32}[e.fireQuality],t.smokeEnabled.value=e.smoke?1:0,t.strength.value=e.fireStrength*this.combustion,t.wind.value=e.wind,t.temperature.value=e.fireColor;const s=t.flameShape.value;e.flameModel==="low"?s.set(.52,1.18,.66):e.flameModel==="lively"?s.set(1.14,.72,1.45):s.set(1,1,1);const i=Mt(e,"flameModel"),r=this.fire.userData.baseBox??={scaleY:this.fire.scale.y,y:this.fire.position.y},n=Math.max(1,i.height);this.fire.scale.y=r.scaleY*n,this.fire.position.y=r.y+r.scaleY*(n-1)/2,s.set(s.x*i.height/n,s.y*i.width,s.z*i.speed),t.flameSpread.value=i.width,t.flameTint.value.set(i.color),t.flameIntensity.value=i.intensity,this.fireLight.color.setRGB(1,.42+.14*e.fireColor,.14+.16*Math.max(0,e.fireColor)).multiply(t.flameTint.value),this.fireLight.visible=o,this.fireLight.castShadow=o&&e.shadows,this.fireplace.tree.apply(e),this.fireplace.gifts.visible=e.treeGifts,this.fireplace.animateDecorations(this.time,e.lightAnimation,e.lights?1:0),this.updateFireLighting()}updateFireLighting(){const e=this.settings,o=this.fire.visible?1:0;this.fireLight.intensity=o*this.fireIntensity()*e.fireStrength*Mt(e,"flameModel").intensity,this.emberMaterial.emissiveIntensity=o*e.fireStrength*this.combustion*1.6,this.burningLogs.glow.emissiveIntensity=o*e.fireStrength*this.combustion*4}setViewSpan(e){const o=e??null;JSON.stringify(o)!==JSON.stringify(this.viewSpan)&&(this.viewSpan=o,this.resize(!0))}fitCamera(e){const o=this.viewSpan;o?(this.camera.aspect=o.aspect,this.camera.setViewOffset(o.fullWidth,o.fullHeight,o.x,o.y,o.width,o.height)):(this.camera.aspect=e,this.camera.clearViewOffset()),this.camera.updateProjectionMatrix()}resize(e=!1){if(this.baking)return;const o=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!o||!t)return;const s=Math.min(window.devicePixelRatio||1,2)*this.adaptive.scale,i=(this.settings.maxPixels||8.3)*1e6,r=Math.max(.1,Math.min(s,Math.sqrt(i/(o*t)))),n=o!==this.renderWidth||t!==this.renderHeight||r!==this.renderRatio;(e||n)&&(this.renderWidth=o,this.renderHeight=t,this.renderRatio=r,(n||this.renderer.getPixelRatio()!==r)&&(this.renderer.setPixelRatio(r),this.renderer.setSize(o,t,!1)),this.post.setSize(o,t,r),this.fitCamera(o/t)),this.snow.material.uniforms.viewportHeight.value=this.canvas.height,this.snow.material.uniforms.pixelRatio.value=r,this.running||this.renderStill()}render(){if(this.photo.state==="ready"&&this.renderer.getRenderTarget()===null){this.releaseRetained(),this.photo.player.render(this.renderer,this.canvas.width,this.canvas.height);return}this.renderFrame(),this.afterRender?.(this.renderer,this.camera)}renderFrame(){this.fire&&(this.fire.updateWorldMatrix(!0,!1),this.fireMaterial.uniforms.localCamera.value.copy(this.camera.position),this.fire.worldToLocal(this.fireMaterial.uniforms.localCamera.value)),this.renderer.getRenderTarget()!==null||!this.post.composer?this.renderer.render(this.scene,this.camera):this.post.render(this.time),this.releaseRetained()}resizeSnow(e){if(e===this.snowSpeeds.length)return;const o=Ln(e,this.snowPositions,this.snowSpeeds,this.snowKind(),this.snowSizes,this.snowPhases);this.snowPositions=o.positions,this.snowSpeeds=o.speeds,this.snowSizes=o.sizes,this.snowPhases=o.phases;const t=this.snowGeometryFor(),s=this.snowGeometry;this.snowGeometry=t,this.snow.geometry=t,s.dispose()}fireIntensity(){return 16*this.combustion}fallingSnowEnabled(){return this.sceneKind!=="tree"&&this.settings.snow}reportStats(){const e=this.snowPositions.byteLength+this.snowSpeeds.byteLength+this.snowSizes.byteLength+this.snowPhases.byteLength,o=this.fireSimulation?.targets.reduce((t,s)=>t+s.width*s.height*4*this.fireSimulation.bytesPerChannel,0)||0;this.onStats({fps:this.measuredFps,scale:this.adaptive.scale,particles:this.fallingSnowEnabled()?this.adaptive.particles:0,snowBytes:e,firePixelBytes:o,treeBytes:(this.treeScene?.branchMatrixBytes??0)+(this.fireplace?.tree.branchMatrixBytes??0)+(this.reference?.branchMatrixBytes??0),passes:this.post.passCount,photo:{state:this.photo.state,progress:this.photo.progress,source:this.photo.source,width:this.photo.player?.manifest.width??null,height:this.photo.player?.manifest.height??null,exact:this.photo.exact,variant:this.photo.variant,error:this.photo.error??null}})}schedule(){this.photo.state!=="ready"&&(!this.running||!this.visible||this.frame||(this.frame=requestAnimationFrame(this.onFrame??=e=>this.tick(e))))}cancelScheduled(){this.frame&&cancelAnimationFrame(this.frame),this.timer&&clearTimeout(this.timer),this.frame=0,this.timer=0}tick(e){if(this.frame=0,!this.running||!this.visible)return;const o=this.pacer.frame(e,this.settings.fps);if(o>0){if(this.photo.state==="ready")return;if(this.advance(o),this.warming||this.render(),this.work.size&&this.work.run(),this.sampleStart||(this.sampleStart=e),this.sampleFrames++,e-this.sampleStart>=5e3){const t=this.sampleFrames*1e3/(e-this.sampleStart);this.settings.automatic&&(this.adaptive=xn(this.adaptive,t,this.pacer.targetFps(this.settings.fps),{...this.settings,snow:this.fallingSnowEnabled()}),this.setSnowDensity(this.adaptive.particles),this.resize()),this.measuredFps=t,this.reportStats(),this.sampleStart=e,this.sampleFrames=0}}this.schedule()}advance(e){this.time+=e,this.fireplace?(this.animateFireplace(e),this.cabin&&(this.cabin.sky.material.uniforms.time.value=this.time)):this.forest?(this.forest.auroraMaterial.uniforms.time.value=this.time,this.forest.starMaterial.uniforms.time.value=this.time,this.forest.sky.material.uniforms.time.value=this.time,this.forest.clouds?.visible&&(this.forest.cloudMaterial.uniforms.time.value=this.time),this.forest.animateTrees(this.time,this.settings.treeMotion?this.settings.wind:0)):this.treeScene&&this.settings.lights&&this.treeScene.animate(this.time,this.settings.lightAnimation,1),this.reference?.animate(this.time,this.settings),this.overlay?.animate(this.time,this.settings),this.fallingSnowEnabled()&&this.updateSnowMotion(e),(this.time-(this.snowDepthAt??-1/0)>=1||this.time<(this.snowDepthAt??0))&&(this.snowDepthAt=this.time,this.updateSnowAccumulation())}updateSnowAccumulation(){const e=this.settings;rn(this.time,this.baking?"off":e.snowAccumulation,e.snowDepthMax,e.snowDepthDebug);const o=this.snowKind(),t=o==="forest"||o==="night";this.snow.material.uniforms.fieldRise.value=t?nn(Ya.snowThickness.value):0}updateSnowMotion(e){const o=this.snow.material.uniforms,t=this.settings,s=t.snowSpeed*xa(t).fallSpeed;this.snowState.fall+=e*s;const i=t.wind*.3*xa(t).drift;this.snowState.drift+=e*i,this.snowState.fall>1e4&&(this.snowState.fall%=1e4),Math.abs(this.snowState.drift)>1e4&&(this.snowState.drift%=1e4),o.fall.value=this.snowState.fall,o.drift.value=this.snowState.drift,o.time.value=this.time%3600,o.fallRate.value=s,o.driftRate.value=i,o.shutter.value=this.baking?0:Math.min(e,1/20)*.5}animateFireplace(e){if(this.combustion=ln(this.time),this.fireMaterial.uniforms.time.value=this.time,this.fireMaterial.uniforms.loopPeriod.value=this.baking&&this.bakeLoopSeconds||0,this.fireMaterial.uniforms.strength.value=this.settings.fireStrength*this.combustion,this.fireSimulation&&(this.fireSimulation.step(e,this.time,this.settings.fireStrength*this.combustion,this.settings.wind,!this.baking),this.fireMaterial.uniforms.fluid.value=this.fireSimulation.texture),this.embers?.update(e,this.settings.fireStrength*this.combustion,this.settings.wind),this.updateFireLighting(),Rs(this.emberMaterial,this.time),Rs(this.burningLogs?.glow,this.time),this.settings.lights&&this.fireplace.animateDecorations(this.time,this.settings.lightAnimation,1),this.fireplace?.cocoa?.userData.setSteam?.(this.baking?1:cn(this.settings.cocoaSteam)),this.settings.candles){this.roomDetails.candleFlames.forEach((t,s)=>{const i=.9+.06*Math.sin(this.time*(7.3+s*1.37)+s*2)+.04*Math.sin(this.time*(17.1+s*2.3));t.scale.set(.92+.08*i,i,.92+.08*i),t.rotation.z=.04*Math.sin(this.time*(2.1+s*.4))+this.settings.wind*.08,this.roomDetails.candleLights[s].intensity=.18*i});const o=performance.now();o-(this.candleBurnAt??-1/0)>=1e3&&(this.candleBurnAt=o,this.roomDetails.setCandleBurn?.(this.settings.candleBurn&&!this.baking?$l(new Date):1))}}renderStill(){if(!(this.disposed||this.running||this.baking))try{this.render()}catch(e){console.error(e)}}setRunning(e){this.running,this.running=e,this.pacer.reset(),this.sampleStart=0,this.sampleFrames=0,e||(this.cancelScheduled(),this.renderStill()),this.syncPhotoPlayback(),this.schedule()}syncPhotoPlayback(){const e=this.photo.state==="ready"?this.photo.player:null;e&&(this.running&&this.visible?e.play():e.pause())}stop(){this.setRunning(!1)}disposeScene(){this.work?.clear(),this.overlay?.dispose(),this.overlay=null,this.studio=null,this.cabin?.dispose(),this.cabin=null,this.forest?.dispose?.(),this.fireplace?.dispose?.(),this.treeScene?.dispose?.(),this.reference?.dispose(),this.reference=null,this.embers?.dispose(),this.embers=null,this.retire(this.fireSimulation),this.fireSimulation=null,this.retire(this.snow?.material.uniforms.field.value);const e=new Set,o=new Set;this.scene.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>o.add(s)),t.isInstancedMesh&&t.dispose(),t.isLight&&t.shadow&&t.shadow.dispose()}),e.forEach(t=>t.dispose()),o.forEach(t=>this.retire(t)),this.textures?.dispose(),this.textures=null,this.scene.environment=null,this.scene.clear(),this.fire=null,this.fireMaterial=null,this.forest=null,this.treeScene=null,this.moon=null,this.fireplace=null,this.roomDetails=null,this.fireLight=null,this.emberMaterial=null,this.burningLogs=null,this.snow=null,this.snowGeometry=null,this.snowPositions=null,this.snowSpeeds=null,this.snowSizes=null,this.snowPhases=null,this.snowObstacles=null,this.snowField=null,this.snowFieldKey=null,this.snowState=null}retainPrograms(){this.retained??={programs:new Set,resources:[]};for(const e of this.renderer.info.programs??[])this.retained.programs.has(e)||(e.usedTimes++,this.retained.programs.add(e))}retire(e){e&&(this.retained?this.retained.resources.push(e):e.dispose())}releaseRetained(){const e=this.retained;if(!e)return;this.retained=null,e.resources.forEach(t=>t.dispose());const o=this.renderer.info.programs;for(const t of e.programs){if(--t.usedTimes>0)continue;const s=o.indexOf(t);s>=0&&(o[s]=o[o.length-1],o.pop()),t.destroy()}}updatePhotographic(e){if(e.renderMode!=="photographic"){this.stopPhoto();return}const o=un(e);if(this.photo.key===o&&this.photo.state!=="error")return;this.stopPhoto();const t=++this.photo.token;Object.assign(this.photo,{state:"loading",key:o,progress:0,source:null,error:null}),this.loadPhotographic(t,e).catch(s=>{t===this.photo.token&&(Object.assign(this.photo,{state:"error",error:String(s?.message||s)}),this.reportStats(),this.schedule(),this.running||this.renderStill())})}async loadPhotographic(e,o){const t=()=>e===this.photo.token&&!this.disposed,s=await hn(o);if(!t())return;if(!s){Object.assign(this.photo,{state:"unavailable",source:null}),this.reportStats(),this.schedule();return}const i=new Lc(s,{onFrame:()=>{this.photo.player===i&&this.visible&&this.render()}});try{await i.ready()}catch(r){throw i.dispose(),dn(s),r}if(!t()){i.dispose();return}this.cancelScheduled(),Object.assign(this.photo,{state:"ready",player:i,source:s.source,exact:s.exact,variant:s.variant,progress:1}),this.reportStats(),this.render(),this.syncPhotoPlayback()}stopPhoto(){const e=this.photo.state==="ready";this.photo.token++,this.photo.player?.dispose(),Object.assign(this.photo,{state:"off",key:null,progress:0,source:null,player:null,error:null,exact:!0,variant:null}),e&&this.schedule()}corruptedFraction(){if(this.disposed||this.baking||this.photo.state==="ready")return 0;const e=this.renderer,o=e.getContext(),t=o.drawingBufferWidth,s=Math.max(1,Math.floor(o.drawingBufferHeight*.12));this.renderFrame();const i=new Uint8Array(t*s*4);o.readPixels(0,0,t,s,o.RGBA,o.UNSIGNED_BYTE,i);let r=0,n=0;for(let c=0;c<i.length;c+=28)n++,i[c+1]>110&&i[c]<25&&i[c+2]<25&&r++;return n?r/n:0}async captureStill(e=.92){if(this.disposed||this.baking||(await this.textures?.ready?.(),this.disposed||this.baking||this.warming))return null;const o=this.renderer,t=o.getContext(),s=t.drawingBufferWidth,i=t.drawingBufferHeight;this.photo.state==="ready"?this.photo.player.render(o,s,i):this.renderFrame();const r=new Uint8Array(s*i*4);t.readPixels(0,0,s,i,t.RGBA,t.UNSIGNED_BYTE,r);let n=0,c=0;for(let u=0;u<r.length;u+=844)n+=r[u]+r[u+1]+r[u+2],c+=3;if(n/c<4)return null;const l=new ImageData(s,i),h=s*4;for(let u=0;u<i;u++)l.data.set(r.subarray((i-1-u)*h,(i-u)*h),u*h);for(let u=3;u<l.data.length;u+=4)l.data[u]=255;const d=new OffscreenCanvas(s,i);d.getContext("2d").putImageData(l,0,0);const f=await d.convertToBlob({type:"image/jpeg",quality:e});return this.running||this.renderStill(),await new Promise((u,m)=>{const P=new FileReader;P.onload=()=>u(P.result),P.onerror=()=>m(P.error),P.readAsDataURL(f)})}beginBake(e,o,t=0){return this.baking=!0,this.bakeLoopSeconds=t,this.bakeId=(this.bakeId||0)+1,this.renderRatio=null,this.renderer.setPixelRatio(1),this.renderer.setSize(e,o,!1),this.post.setSize(e,o,1),this.camera.aspect=e/o,this.camera.updateProjectionMatrix(),this.snow.material.uniforms.viewportHeight.value=o,this.renderer.shadowMap.needsUpdate=!0,this.bakeId}endBake(e){e===this.bakeId&&(this.baking=!1,this.disposed||this.resize(!0))}dispose(){this.disposed=!0,clearTimeout(this.warmTimer),this.stopPhoto(),this.running=!1,this.cancelScheduled(),clearTimeout(this.stillTimer),this.resizeObserver?.disconnect(),this.onVisibility&&document.removeEventListener("visibilitychange",this.onVisibility),this.onContextLost&&this.canvas.removeEventListener("webglcontextlost",this.onContextLost),this.disposeScene(),this.releaseRetained(),this.envTarget?.dispose(),this.envTarget=null,this.envMood=null,this.post.dispose(),fn(this.renderer),this.renderer.dispose()}}const Js="winterlight-ambient-style",jc=`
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
`;function Vc(){if(document.getElementById(Js))return;const a=document.createElement("style");a.id=Js,a.textContent=jc,document.head.append(a)}function ru(a,e,{drift:o=!0,clock:t=!0,locale:s}={}){Vc(),getComputedStyle(a).position==="static"&&(a.style.position="relative"),a.style.overflow="hidden";let r=null,n=0,c=0;const l=[[.06,.78],[.72,.78],[.06,.08],[.72,.08],[.39,.82]],h=()=>{if(!r)return;const f=new Date,u=f.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"}),m=f.toLocaleDateString(s,{weekday:"long",day:"numeric",month:"long"});r.innerHTML=`${u}<small>${m}</small>`;const P=Math.floor(f.getTime()/6e4);if(P%2===0&&c!==P){c=P;const[g,p]=l[P/2%l.length];r.style.left=`${(g+Math.sin(P)*.015)*100}%`,r.style.top=`${(p+Math.cos(P)*.015)*100}%`}},d={set({drift:f=o,clock:u=t}={}){o=f,t=u,e.classList.toggle("wl-drift",!!o),t&&!r?(r=document.createElement("div"),r.className="wl-clock",r.setAttribute("aria-hidden","true"),r.style.left="6%",r.style.top="78%",a.append(r),h(),n=setInterval(h,1e4)):!t&&r&&(clearInterval(n),r.remove(),r=null)},dispose(){clearInterval(n),r?.remove(),r=null,e.classList.remove("wl-drift")}};return d.set(),d}const Xc=["fr","en","es","de","it","pt","zh","ja"],qc=Ti.filter(a=>a.interior),Ui={minimal:{fps:10,scale:.35,maxPixels:.5,particles:0,shadows:!1,fireQuality:"low",treeQuality:"low",bloom:!1,ao:!1,antialias:"off",shadowQuality:"low",textureQuality:"low"},economy:{fps:15,scale:.5,maxPixels:.9,particles:40,shadows:!1,fireQuality:"low",treeQuality:"low",bloom:!1,ao:!1,antialias:"off",shadowQuality:"low",textureQuality:"low"},balanced:{fps:60,scale:1,maxPixels:5.3,particles:120,shadows:!0,fireQuality:"medium",treeQuality:"medium",bloom:!0,ao:!1,antialias:"smaa",shadowQuality:"medium",textureQuality:"medium"},high:{fps:60,scale:1,maxPixels:6.5,particles:240,shadows:!0,fireQuality:"high",treeQuality:"high",bloom:!0,ao:!0,antialias:"smaa",shadowQuality:"medium",textureQuality:"high"},ultra:{fps:120,scale:1.25,maxPixels:8.3,particles:400,shadows:!0,fireQuality:"high",treeQuality:"high",bloom:!0,ao:!0,antialias:"msaa",shadowQuality:"high",textureQuality:"high"}},Yc={natural:{toneMapping:"agx",exposure:1.12,saturation:.96,contrast:1.03,colorTemperature:0,vignette:.18,grain:.025,chromaticAberration:0,bloomStrength:.32},cinematic:{toneMapping:"aces",exposure:1.05,saturation:.92,contrast:1.12,colorTemperature:.08,vignette:.45,grain:.18,chromaticAberration:.25,bloomStrength:.7},cozy:{toneMapping:"agx",exposure:1.15,saturation:1.08,contrast:1.04,colorTemperature:.35,vignette:.35,grain:.1,chromaticAberration:0,bloomStrength:.8},frost:{toneMapping:"neutral",exposure:.95,saturation:.85,contrast:1.06,colorTemperature:-.35,vignette:.3,grain:.06,chromaticAberration:0,bloomStrength:.5},vintage:{toneMapping:"filmic",exposure:1.05,saturation:.78,contrast:.92,colorTemperature:.25,vignette:.6,grain:.4,chromaticAberration:.35,bloomStrength:.6}},Ne={type:"bool"},Te=(a,e,o=!1)=>({type:"number",min:a,max:e,round:o}),Ge=(...a)=>({type:"enum",values:a}),Kc={...Object.fromEntries(Object.entries(os).map(([a,e])=>[a,Ge(...Object.keys(e.choices))])),scene:{type:"enum",values:Za},photoIndex:Te(0,15,!0),profile:Ge("minimal","economy","balanced","high","ultra","custom"),fps:Te(5,144,!0),scale:Te(.25,1.5),maxPixels:Te(.3,8.3),wallpaperLayout:Ge("duplicate","span","perScreen"),gpuPreference:Ge("default","low-power","high-performance"),particles:Te(0,400,!0),shadows:Ne,snow:Ne,fire:Ne,smoke:Ne,embers:Ne,candles:Ne,lights:Ne,lamps:Ne,aurora:Ne,stars:Ne,clouds:Ne,fog:Ne,fogDensity:Te(0,.08),treeModel:Ge("none",...qc.map(a=>a.id)),landscapeTrees:Ne,treeMotion:Ne,treeOrnaments:Ne,treeSnow:Ne,treeGifts:Ne,fireStrength:Te(0,2),wind:Te(-1,1),snowSpeed:Te(0,2),cameraAngle:Te(-20,20),cabinLight:Te(0,2),audioMaster:Te(0,1),audioFire:Te(0,1),audioWind:Te(0,1),audioForest:Te(0,1),fireQuality:Ge("low","medium","high"),treeQuality:Ge("low","medium","high"),automatic:Ne,wallpaperPaused:Ne,autoUpdate:Ne,rotation:Ge("off","hourly","daily"),ambientDrift:Ne,ambientClock:Ne,theme:Ge("midnight","snowlight","system"),language:Ge("auto",...Xc),onboarded:Ne,wallpaperEnabled:Ne,stillWallpaper:Ne,wallpaperFps:Te(5,144,!0),wallpaperScale:Te(.25,1.5),batteryMode:Ge("economy","pause","ignore"),pauseOnFullscreen:Ne,pauseOnHeat:Ne,gpuTempLimit:Te(55,100,!0),cpuTempLimit:Te(55,105,!0),pauseOnLoad:Ne,cpuLoadLimit:Te(40,100,!0),memoryLimit:Te(256,4096,!0),screensaverMinutes:Te(0,240,!0),renderMode:Ge("photographic","realtime"),bakeQuality:Ge("draft","standard","final"),look:Ge("natural","cinematic","cozy","frost","vintage","custom"),toneMapping:Ge("agx","aces","neutral","filmic"),exposure:Te(.3,2.5),bloom:Ne,bloomStrength:Te(0,2),ao:Ne,dof:Ne,dofAperture:Te(0,1),antialias:Ge("off","fxaa","smaa","msaa"),shadowQuality:Ge("low","medium","high"),textureQuality:Ge("low","medium","high"),envIntensity:Te(0,2),saturation:Te(0,2),contrast:Te(.5,1.5),colorTemperature:Te(-1,1),vignette:Te(0,1),grain:Te(0,1),chromaticAberration:Te(0,1),lightColor:Ge("warm","gold","cold","multicolor","candy","forest","ice","sunset","heritage","custom"),lightAnimation:Ge("steady","twinkle","breathe","chase"),ornamentPalette:Ge("classic","nordic","royal","emerald","rose"),skyMood:Ge("night","blueHour","dusk"),cocoaSteam:Ge("realistic","always","off"),candleBurn:Ne,framePhotoZoom:Te(1,4),framePhotoX:Te(-1,1),framePhotoY:Te(-1,1),roomLight:Te(0,2),roomLightTint:Te(-1,1),updateFrequency:Ge("launch","daily","twice","hourly","never"),updateAutoInstall:Ne,updateChannel:Ge("stable","beta"),screensaverClock:Ne,screensaverScene:Ge("current","favorites","random"),screensaverDrift:Ne,uiMode:Ge("simple","advanced"),moonLight:Te(0,2),pet:Ge("cat","dog","rabbit","none"),windowBird:Ge("none","owl","robin"),wildlife:Ne,snowSize:Te(.5,2),snowAccumulation:Ge("off","slow","normal","fast"),snowDepthMax:Te(.5,2),snowStyle:Ge("fine","fluffy","blizzard"),snowDepthDebug:Te(-1,1),fireColor:Te(-1,1)},Ja={...Object.fromEntries(Object.entries(os).map(([a,e])=>[a,Object.keys(e.choices)[0]])),version:1,profile:"balanced",scene:"fireplace",photoIndex:0,favorites:[],...Ui.balanced,snow:!0,fire:!0,smoke:!0,embers:!0,candles:!0,lights:!0,lamps:!0,aurora:!0,stars:!0,clouds:!0,fog:!0,fogDensity:.025,treeMotion:!0,treeOrnaments:!0,treeSnow:!0,treeGifts:!0,fireStrength:1,wind:0,snowSpeed:1,cameraAngle:0,cabinLight:1,audioMaster:.5,audioFire:.5,audioWind:.5,audioForest:.5,automatic:!1,wallpaperPaused:!1,autoUpdate:!0,rotation:"off",ambientDrift:!0,ambientClock:!0,giftName:"",framePhoto:"",theme:"midnight",language:"auto",onboarded:!1,wallpaperEnabled:!1,stillWallpaper:!0,wallpaperMonitors:[],wallpaperScenes:{},wallpaperLayout:"duplicate",wallpaperFps:30,wallpaperScale:1,gpuPreference:"default",batteryMode:"economy",pauseOnFullscreen:!0,pauseOnHeat:!0,gpuTempLimit:85,cpuTempLimit:90,pauseOnLoad:!1,cpuLoadLimit:90,memoryLimit:1024,screensaverMinutes:0,treeModel:"nordmann",landscapeTrees:!0,renderMode:"photographic",bakeQuality:"standard",look:"natural",...Yc.natural,dof:!1,dofAperture:.35,envIntensity:1,lightColor:"warm",lightCustomColors:"#ff3b30,#ffffff,#34c759",lightAnimation:"twinkle",ornamentPalette:"classic",skyMood:"night",cocoaSteam:"realistic",candleBurn:!1,framePhotoZoom:1,framePhotoX:0,framePhotoY:0,uiMode:"simple",roomLight:1,roomLightTint:0,updateFrequency:"daily",updateAutoInstall:!1,updateChannel:"stable",screensaverClock:!0,screensaverScene:"current",screensaverDrift:!0,moonLight:1,snowSize:1,snowAccumulation:"off",snowDepthMax:1,snowStyle:"fluffy",snowDepthDebug:-1,fireColor:0,pet:"cat",windowBird:"none",wildlife:!1,decorOverrides:{}},Zc=40;function Qc(a){const e={};if(!a||typeof a!="object"||Array.isArray(a))return e;let o=0;for(const[t,s]of Object.entries(a)){if(!pn(t)||!s||typeof s!="object"||Array.isArray(s))continue;const i=vn[t].params;for(const[r,n]of Object.entries(s))o>=Zc||!Object.hasOwn(i,r)||!gn(i[r],n)||((e[t]??={})[r]=i[r].type==="color"?n.toLowerCase():n,o++)}return e}const _c=(a,e,o,t)=>typeof a=="number"&&Number.isFinite(a)?Math.max(e,Math.min(o,a)):t;function Jo(a){const e=a&&typeof a=="object"?a:{},o={version:1};for(const[t,s]of Object.entries(Kc)){const i=Ja[t];if(s.type==="bool")o[t]=typeof e[t]=="boolean"?e[t]:i;else if(s.type==="enum")o[t]=s.values.includes(e[t])?e[t]:i;else{const r=_c(e[t],s.min,s.max,i);o[t]=s.round?Math.round(r):r}}if(o.giftName=typeof e.giftName=="string"?e.giftName.replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,24):"",o.lightCustomColors=typeof e.lightCustomColors=="string"?e.lightCustomColors.replace(/[^0-9a-fA-F#, ]/g,"").slice(0,120):Ja.lightCustomColors,o.framePhoto=typeof e.framePhoto=="string"&&/^[a-z0-9]{1,24}$/.test(e.framePhoto)?e.framePhoto:"",o.decorOverrides=Qc(e.decorOverrides),o.favorites=Array.isArray(e.favorites)?[...new Set(e.favorites.filter(t=>Za.includes(t)))]:[],o.wallpaperMonitors=Array.isArray(e.wallpaperMonitors)?[...new Set(e.wallpaperMonitors.filter(t=>typeof t=="string"&&t.length>0&&t.length<=128))].slice(0,16):[],o.wallpaperScenes={},e.wallpaperScenes&&typeof e.wallpaperScenes=="object"&&!Array.isArray(e.wallpaperScenes))for(const[t,s]of Object.entries(e.wallpaperScenes)){if(Object.keys(o.wallpaperScenes).length>=16)break;t.length>0&&t.length<=64&&Za.includes(s)&&(o.wallpaperScenes[t]=s)}return e.wallpaperLayout===void 0&&Object.keys(o.wallpaperScenes).length&&(o.wallpaperLayout="perScreen"),o}function nu(a){try{return Jo(JSON.parse(a.getItem("winterlight.settings.v1")))}catch{return Jo(Ja)}}function lu(a,e){try{return a.setItem("winterlight.settings.v1",JSON.stringify(Jo(e))),!0}catch{return!1}}function cu(a){return JSON.stringify({format:"winterlight-settings",version:1,settings:Jo(a)},null,2)}function uu(a){const e=JSON.parse(a);if(!e||typeof e!="object"||Array.isArray(e)||e.format!=="winterlight-settings"||e.version!==1||!e.settings||typeof e.settings!="object"||Array.isArray(e.settings)||e.settings.version!==1)throw new Error("Format ou version de sauvegarde non pris en charge.");return Jo(e.settings)}const Jc=5,$c=10,eu=3e4;function hu(a,e,o={reasons:[],since:0},t=Date.now()){const s=new Set(o.reasons),i=[];if(!a)return{reasons:i,since:0};if(e.pauseOnFullscreen&&a.fullscreen&&i.push("fullscreen"),e.batteryMode==="pause"&&a.onBattery&&i.push("battery"),e.pauseOnHeat){const c=(l,h,d)=>l!=null&&l>=h-(s.has(d)?Jc:0);c(a.gpuTemp,e.gpuTempLimit,"gpu-heat")&&i.push("gpu-heat"),c(a.cpuTemp,e.cpuTempLimit,"cpu-heat")&&i.push("cpu-heat"),a.thermal!=null&&a.thermal>=(s.has("thermal")?1:2)&&i.push("thermal")}e.pauseOnLoad&&a.cpuLoad!=null&&a.cpuLoad>=e.cpuLoadLimit-(s.has("cpu-load")?$c:0)&&i.push("cpu-load");const r=["gpu-heat","cpu-heat","thermal","cpu-load"];for(const c of o.reasons)r.includes(c)&&!i.includes(c)&&t-o.since<eu&&i.push(c);const n=i.length&&!o.reasons.length?t:i.length?o.since:0;return{reasons:i,since:n}}function du(a,e,o=0){let t={...a,fps:Math.min(a.fps,a.wallpaperFps),scale:a.scale*a.wallpaperScale};if(a.batteryMode==="economy"&&e?.onBattery){const s=Ui.economy;t={...t,fps:Math.min(t.fps,s.fps),scale:Math.min(t.scale,s.scale),maxPixels:Math.min(t.maxPixels,s.maxPixels),particles:Math.min(t.particles,s.particles),bloom:!1,ao:!1,dof:!1,antialias:"off",shadowQuality:"low"}}return o>=1&&(t={...t,maxPixels:Math.min(t.maxPixels,2.1),ao:!1,dof:!1,antialias:t.antialias==="msaa"?"smaa":t.antialias}),o>=2&&(t={...t,textureQuality:"low",shadowQuality:"low",maxPixels:Math.min(t.maxPixels,1.2)}),o>=3&&(t={...t,particles:Math.min(t.particles,60),bloom:!1,maxPixels:Math.min(t.maxPixels,.7),scale:Math.min(t.scale,.6)}),t.scale=Math.max(.25,Math.min(1.5,t.scale)),t}function fu(a,e,o,t=1){if(e==null)return a;const s=e*t;return s>o&&a<3?a+1:s<o*.75&&a>0?a-1:a}const Qo={hourly:36e5,daily:864e5};function tu(a,e=16){return a.flatMap(o=>o==="photo"?Array.from({length:e},(t,s)=>({scene:o,photoIndex:s})):[{scene:o}])}function mu(a,e,o=new Date,t=16){if(!Qo[e])return null;const s=tu(a,t);if(s.length<2)return null;const i=o.getTime()-o.getTimezoneOffset()*6e4,r=Math.floor(i/Qo[e]),n=Math.abs(Math.imul(r,2654435761)>>>0)%s.length;return s[n]}function pu(a,e=new Date){if(!Qo[a])return null;const o=e.getTime()-e.getTimezoneOffset()*6e4;return Qo[a]-o%Qo[a]}export{iu as E,Xc as L,tu as a,Ui as b,ru as c,Ja as d,mu as e,pu as f,au as g,su as h,qc as i,Yc as j,cu as k,nu as l,uu as m,fu as n,Ks as o,hu as p,ba as q,Cc as r,Qc as s,lu as t,Jo as v,du as w};
