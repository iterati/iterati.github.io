import{s as O,d as D,e as C,v as ae,q as qn,r as Kn,k as Ie,g as Xn,t as $n,n as Vn,h as Yn,b as jn}from"./look-BpGerFkD.js";import{p as U,l as Zn,e as Qn,m as Ke,o as Jn,n as et,g as n,d as b,q as Re}from"./page-BS-zbweb.js";import{s as nt,h as Xe,V as tt,d as ot,r as at,i as st,f as rt}from"./step-C_foR-6l.js";import{d as Oe,B as it,y as lt,o as ht,n as ct,S as ut,E as ft,P as dt,a as pt,b as mt,W as wt,w as gt,D as vt,u as hn,z as bt,p as xt,A as yt,m as Et,C as At}from"./warm-CV365GAT.js";import{o as m,m as F,a as Rt,c as K,b as St,s as kt}from"./look-D5GN-ayG.js";import{g as Tt}from"./glide-DtrXDqXu.js";import{W as Ue,n as Lt}from"./walls-kQAK4L3k.js";import{O as Mt}from"./post-DYhDbgbL.js";import"./midi-BuTv5n4Z.js";const T=3,z=2,ne=2,Ft=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uPal[16];
uniform vec3 uCam;      // the eye, for looks that push material aside
out vec4 fragColor;
const float R = ${T.toFixed(1)};
const float TR = ${z.toFixed(1)};
const float PI = 3.14159265;
// a count round the ring, given as it was drawn on a ring of radius 6: as many as this ring holds at the same size, and whole so that it closes
#define AROUND(n) floor((n) * R / 6.0 + 0.5)
// the wall as a box, in world units: u along the ring, v round the tube, w depth from the wall inward (u and v wrap round)
vec3 wc(vec3 p) {
  vec2 q = vec2(length(p.xz) - R, p.y);
  return vec3(atan(p.z, p.x) * R, atan(q.y, q.x) * TR, TR - length(q));
}
vec3 pal(float t) { // Tapestry palette, run there and back
  float x = abs(fract(t * 0.5) * 2.0 - 1.0) * 15.0;
  int i = int(min(x, 14.0));
  return mix(uPal[i], uPal[i + 1], x - float(i));
}
vec3 gCol;    // set by map(): the colour of the point it measured
float gEmit;  // and how much it glows (0 dull, 1 neon)
`,ze=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,ee=["along","across","lean","loop","flat","ends"],Se={id:"view",name:"view",range:[0,6],init:0,wander:0},ke={id:"lens",name:"lens",range:[.6,1.5],init:1,wander:0},Pt=Oe/2,cn={weight:0,x:0,y:0,yaw:0,bank:0,speed:1,lens:0,reach:.12,loop:0,flat:0,pano:0},j=e=>({...cn,weight:1,...e}),$e={along:cn,across:j({x:-1.1,yaw:1.45,lens:128,reach:.035}),lean:j({x:1.05,y:-.55,yaw:-.12,bank:.42,speed:2,lens:118,reach:.06}),loop:j({yaw:.35,lens:100,reach:.04,loop:1}),ends:j({yaw:Math.PI/2,lens:360,reach:.06,pano:1}),flat:j({yaw:.3,lens:100,reach:.07,flat:1})},Nt={gyroid:1,hilbert:.8,tentacles:.8};function _t(e,t,o){if(e>=.5)return Math.max(0,e-1);const a=O(o*131+Math.floor(Math.max(0,t)/Pt));return a(),5*a()}function It(e){const t=Math.min(ee.length-2,Math.floor(e)),o=e-t,[a,s]=[$e[ee[t]],$e[ee[t+1]]],r={...a};for(const i of Object.keys(a))r[i]=a[i]+(s[i]-a[i])*o;return r.pano=s.pano&&o>=.5?1:0,!a.lens||!s.lens?r.lens=a.lens||s.lens:s.pano&&(r.lens=r.pano?s.lens:a.lens),r}const Ot=1.2,Ut=.4,zt=(e,t,o)=>Math.abs(t-e)<.001?t:e+(t-e)*o;function Bt(e,t,o,a){const s={...t,wave:o?Ut:0};if(!e)return s;const r=1-Math.exp(-a/Ot),i={...e},l=e.pano!==s.pano;for(const h of Object.keys(s))i[h]=l&&h!=="wave"?s[h]:zt(e[h],s[h],r);if(e.weight===0)for(const h of["x","y","yaw","bank"])i[h]=s[h];else if(s.weight===0)for(const h of["x","y","yaw","bank"])i[h]=e[h];return s.lens===0?i.lens=e.lens:e.weight===0&&(i.lens=s.lens),i}const Dt=(e,t,o)=>e??(o>0&&Math.floor(t/Oe)%2===1),G=60/it,Ct=4,me=e=>Ct+e*G,Be=(e,t)=>e==="hilbert"?.11*me(t):0,Te=.72,Ve=16,Ye=32,Ht=3,Gt=8,Wt=3,qt=1.2,Kt=1,Xt=1.2,ue=1.5,$t=.5,te=2*Math.PI;function un(e){const t=e.get("k.ringwander")!=="0";return{ring:T,wanderOn:t,wander:t?1:0,seed:Number(e.get("k.ringseed")??1)||1,held:0,surge:0,along:0,x:0,y:0,yaw:0,pitch:0,idle:0,turns:0,dodge:[0,0]}}const Z=e=>{const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},L=(e,t,o)=>e+(t-e)*o,Vt=e=>e-te*Math.round(e/te);function De(e,t,o=Te){const a=Math.hypot(e,t);return a>o?[e*o/a,t*o/a]:[e,t]}function fn(e,t,o){const a=e.wander,s=Yt(e.seed,t-e.held),r=o?.view.weight??0,i={x:o?o.view.x*o.aside:0,y:o?.view.y??0,yaw:o?.view.yaw??0,pitch:0,roll:o?-o.view.bank*(1+.45*Math.sin(2*Math.PI*o.beats/16)):0};return{x:L(a*s.x,i.x,r),y:L(a*s.y,i.y,r),yaw:L(a*s.yaw,i.yaw,r),pitch:L(a*s.pitch,i.pitch,r),roll:s.roll,bank:i.roll,weight:r,reach:o?Math.max(Te,Math.hypot(i.x,i.y)*r):Te}}function je(e,t){const o=O(e*7919+t),a=o()<.75?L(.4,.72,o()):-L(.2,.6,o()),[s,r]=De(a,L(-.5,.5,o()));return{x:s,y:r,yaw:L(.1,.35,o()),pitch:L(-.1,.12,o()),roll:-L(.18,.38,o())}}function Yt(e,t){const o=Math.floor(t/Ve),a=Z(t/Ve-o),s=je(e,o),r=je(e,o+1),i={x:L(s.x,r.x,a),y:L(s.y,r.y,a),yaw:L(s.yaw,r.yaw,a),pitch:L(s.pitch,r.pitch,a),roll:L(s.roll,r.roll,a)},l=Math.floor(t/Ye),h=t-l*Ye,u=O(e*104729+l),p=u();if(p<.25)return i;const c=p>=.65,d=u()<.7?-1:1,g=c?Math.PI-.35:d*L(.8,1.15,u()),f=c?Z((h-4)/12)-Z((h-20)/12):Z((h-8)/8)-Z((h-20)/8);return i.yaw=L(i.yaw,g,f),i}const dn=(e,t)=>(me(t)*ne+e.along)/T;function pn(e,t,o,a,s=null){const r=e.wander,i=fn(e,t,a),[l,h]=De(i.x+e.x+e.dodge[0],i.y+e.y+e.dodge[1],i.reach),u=i.yaw+e.yaw,p=Math.max(-ue,Math.min(ue,i.pitch+e.pitch)),c=L(o-r*(o-(o?te*e.turns:0)-i.roll),i.bank,i.weight),d=[0,Math.cos(c),Math.sin(c)],g=[0,-Math.sin(c),Math.cos(c)],f=[1,0,0],v=f.map((A,M)=>A*Math.cos(u)+d[M]*Math.sin(u)),y=d.map((A,M)=>A*Math.cos(u)-f[M]*Math.sin(u)),E=v.map((A,M)=>A*Math.cos(p)+g[M]*Math.sin(p)),k=g.map((A,M)=>A*Math.cos(p)-v[M]*Math.sin(p)),R=s===null?dn(e,t):s%1*te,S=([A,M,P])=>[-Math.sin(R)*A-Math.cos(R)*M,P,Math.cos(R)*A-Math.sin(R)*M];return{pos:[(e.ring-l)*Math.cos(R),h,(e.ring-l)*Math.sin(R)],ring:e.ring,right:S(y),up:S(k),fwd:S(E),local:{right:y,up:k,fwd:E},off:Math.hypot(l,h),th:R,turned:u!==0||p!==0||c!==0||e.along!==0}}function jt(e,t,o){e.yaw=Vt(e.yaw+t),e.pitch=Math.max(-ue,Math.min(ue,e.pitch+o)),e.idle=0}function Zt(e,t){e.wanderOn=!e.wanderOn,e.turns=Math.round(t/te)}function Qt(e,t){const{keys:o,dt:a,passed:s}=t;e.wander=Tt(e.wander,e.wanderOn,a);const[r,i]=t.dodge??[0,0],l=1-Math.exp(-a/$t);e.dodge=[e.dodge[0]+(r-e.dodge[0])*l,e.dodge[1]+(i-e.dodge[1])*l],!t.fly&&!t.heldBeat&&(e.held+=s,e.along-=s*G*ne),t.fly&&(e.along+=s*G*ne*((t.view?.view.speed??1)-1)),t.drop&&t.fly&&e.wanderOn&&(e.surge=t.wave?Gt:Ht);const h=e.surge*(1-Math.exp(-s/Wt));e.surge-=h,e.along+=h;const u=(g,f)=>Number(g.some(v=>o.has(v)))-Number(f.some(v=>o.has(v))),p=u(["w","arrowup"],["s","arrowdown"]),c=u(["d","arrowright"],["a","arrowleft"]),d=u(["space"],["shift"]);if(p||c||d){const g=pn(e,t.drift,t.spin,t.view).local,f=g.fwd.map((k,R)=>(k*p+g.right[R]*c+(R===2?d:0))*qt*a);e.along+=f[0];const v=fn(e,t.drift,t.view),[y,E]=De(v.x+e.x+f[1],v.y+e.y+f[2],v.reach);e.x=y-v.x,e.y=E-v.y,e.idle=0}else t.dragging?e.idle=0:e.idle+=a;if(t.fly&&e.idle>Kt){const g=Math.exp(-a/Xt),f=v=>Math.abs(v)*g<1e-4?0:v*g;e.x=f(e.x),e.y=f(e.y),e.yaw=f(e.yaw),e.pitch=f(e.pitch)}}const w=(e,t,o,a,s,r,i=()=>0,l=0)=>({id:e,name:t,range:o,init:a,wander:0,beats:r,sway:[-2*s,2*s],hit:i,push:l}),mn=e=>Math.min(1,e.shape+e.surge+.5*e.build),Ce=[w("order","order",[4,3],3.6,.25,56,e=>e.surge,-.3),w("relief","relief",[.3,2.2],1.2,.3,24,mn,.3),w("width","pill width",[.6,1.15],.9,.08,40,e=>e.wide,.1),w("pill","pill length",[.05,.95],.55,.12,36),w("spiral","row spiral",[0,3],1.2,.35,72),w("stand","what stands out",[0,1],.5,.2,90),w("fold","fold",[0,1],0,.1,32,e=>e.surge,.3),w("twist","twist",[-1,1],0,.3,48,e=>e.build,.3),w("pinch","pinch",[0,1],0,.15,28,e=>e.spark,.2)],He=[w("scale","scale",[3.5,7.5],5.75,.6,148),w("thick","thickness",[-.18,.45],.1,.06,92),w("stretch","stretch",[.85,2.4],1.4,.2,116),w("warp","warp",[0,1],.55,.15,164),w("open","opening",[-.6,.6],0,.1,76),w("breathe","breathing holes",[0,1.6],.8,.2,60),w("surface","surface",[0,3],.5,.35,196),w("grooves","grooves",[0,1],0,0,64)],Ge=[w("wet","wet gloss",[0,1],.6,.08,132),w("body","matt body",[0,1],.4,.06,172),w("within","light within",[0,1],.3,.08,84)],we=[w("lamp","lamp reach",[.45,1.8],1,.08,68),w("glow","glow",[0,2],.8,.15,52,mn,.2),w("run","running light",[0,1],.5,.1,100),w("kick","kick",[0,2],1,.1,44),w("along","runs: rings to shape",[0,1],.5,.25,180)],wn=[C("hshape","shape"),C("gshape","shape"),C("material","material"),C("wlight","light")],Jt=[D("hshape","hshape",[["order",4,3.2],["relief",.4,2],["width",.7,1.1],["pill",.15,.95],["spiral",0,2.4],["stand",0,1]]),D("gshape","gshape",[["scale",7.5,4],["thick",-.1,.3],["stretch",.9,1.9],["warp",.1,1],["open",-.3,.3],["breathe",.2,1.4],["surface",0,1]]),D("material","material",[["wet",.2,1],["body",.8,0],["within",0,.6]]),D("wlight","wlight",[["lamp",.55,1.6],["glow",0,1.6],["run",0,1],["kick",.2,1.8]])],eo=32,no=24;function V(e,t,o){const a=O(t.visit),s=t.place===null?t.beats:0;return e.map(r=>{const i=t.list.indexOf(r),l=.5+.5*Math.sin(2*Math.PI*(s/r.beats+a())),h=t.level*(r.sway[0]+(r.sway[1]-r.sway[0])*l+r.push*r.hit(o)),[u,p]=[...r.range].sort((c,d)=>c-d);return Math.min(p,Math.max(u,ae(r,t.knobs[i].now)+h))})}function to(e,t){const[o,a,s,r,i,l,h,u,p]=V(Ce,e,t),c=e.place===null?e.beats:0,d=2*Math.PI*O(e.seed)();return{uShift:m("vec4",4-o,a-1,h,u),uBand:m("vec4",s,p,d+2*Math.PI*c/eo,d+2*Math.PI*c/no),uCut:m("vec3",r,i,l)}}function oo(e,t){const[o,a,s,r,i,l,h,u]=V(He,e,t),p=e.place===null?e.beats:0;return{uCell:m("vec4",o,a,s,r),uHole:m("vec4",i,l,h,2*Math.PI*p/16),uGroove:m("float",u)}}function ao(e,t){const[o,a,s]=V(Ge,e,t),[r,i,l,h,u]=V(we,e,t);return{uniforms:{uSkin:m("vec4",o,.9*o,a,s),uLamp:m("vec3",r,i,l)},kick:h,along:u}}const ge=[w("length","arm length",[.5,1.7],1,.26,204),w("thickness","thickness",[.5,1.6],1,.25,275),w("taper","taper",[0,.9],.67,.2,174),w("curl","curl",[0,2.5],1,.5,149),w("density","how many",[.2,1],.7,.14,313),w("swell","swells",[0,1.5],1,.2,187),w("sway","sway",[0,2],1,.4,166),w("flow","flow",[.2,2],1,.3,267),w("reach","reaching",[0,2],1,.4,128),w("clearness","clear glass",[0,1],.8,.18,237),w("inner","inner light",[0,2.5],1,.3,141,e=>e.wide,.3),w("rim","rim light",[0,2.5],1,.4,216),w("colors","colors at once",[0,2],1,.12,153)],gn=[C("tshape","shape"),C("tmaterial","material"),C("tlight","light")],so=[D("tshape","tshape",[["length",.6,1.4],["curl",.2,1.8],["density",.45,.95],["swell",.6,1.4],["sway",.4,1.6],["reach",.2,1.8]]),D("tmaterial","tmaterial",[["thickness",1.4,.6],["taper",.5,.84],["clearness",.6,1]]),D("tlight","tlight",[["inner",.1,1.9],["rim",.2,1.8]])],ro=[2,6,13];function ve(){const e=qn(lt(o=>({...o,spread:.68+.2*o.spread,strength:.6*o.strength,groups:3}))),t=[];return e.forEach((o,a)=>{a&&Math.abs(Kn(o[2]-e[a-1][2]))<1?t.at(-1).push(o):t.push([o])}),t.length===3?t.map(o=>o[o.length>>1]):ro.map(o=>e[o])}const io=3,Ze=4,lo=1.036,ho=6,vn=e=>Math.min(Math.PI*e,ho)/T;function bn(e,t,o){const a=(e.beats-t)*G,s=Math.min(1,Math.max(0,a/1.1)),r=Math.min(1,Math.max(0,(14-a)/4));return o*s*s*(3-2*s)*r*(.5+.55*e.bass)}function co(e,t,o){const[a,s,r,i,l,h,u,,p,c,d,g,f]=V(ge,e,t),v=e.place===null?e.beats:0,y=new Array(16).fill(0);e.place===null&&e.swells.forEach((S,A)=>y.splice(A*4,4,S.th%(2*Math.PI),S.ph,h*bn(e,S.born,S.size),S.wide));const E=Array.from({length:io},(S,A)=>{const M=e.level>0&&e.place===null?(v%Ze+A*Ze)*G:-1,P=o-M*ne/T;return[T*Math.cos(P),0,T*Math.sin(P),M]}).flat(),k=e.level*e.snapped,R=e.place===null?e.armTime??0:0;return{uPal:F("vec3",Ie(e.armPal??ve())),uCore:m("float",0),uLap:m("float",0),uSpan:m("float",vn(e.eye.ring)),uSpread:m("float",f),uFlow:m("float",R),uBulge:F("vec4",y),uKick:F("vec4",E),uAlive:m("float",e.level),uStretch:m("float",k),uBass:m("float",e.bass),uDim:m("float",1/(1+.35*k)),uLength:m("float",a),uThickness:m("float",s),uTaper:m("float",r),uCurl:m("float",i),uDensity:m("float",l),uSway:m("float",u),uReach:m("float",p),uClearness:m("float",c),uInner:m("float",d),uRim:m("float",g)}}const q={id:"hole",name:"hole",range:[.5,4],init:1,wander:0},I=[ut,ft,q,...dt,...pt,...Ce,...He,...Ge,...we,...ge,...gn,...wn,Se,ke];function uo(e){const t=ee.indexOf(e.get("k.view")),o=new URLSearchParams(e);return t>=0&&o.set("k.view",String(t+1)),{...ct(o,I),visit:Number(e.get("visit")??Math.floor(Xn.next()*1e6)),ringLook:(a=>a==="tentacles"||a==="beads"?"tentacles":a==="gyroid"?a:"hilbert")(e.get("k.ring")),ringWant:null,snap:0,snapped:0,breath:0,breathSpeed:0,swells:[],nextSwell:0,bass:0,armTime:null,armPal:null,armTurns:[],turned:1,eye:un(e),view:null,waveHeld:e.has("k.wave")?e.get("k.wave")!=="0":null,place:e.has("place")?Number(e.get("place")):null}}let x;function fo(e){x=uo(e),ht(x)}fo(U);const xn=U.has("frame"),Le=ge.map(e=>e.id),oe=gn.map(e=>e.id),yn=["fold","pinch","along"],Me=Ce.map(e=>e.id).filter(e=>!yn.includes(e)),Fe=He.map(e=>e.id),Pe=Ge.map(e=>e.id),Ne=we.map(e=>e.id).filter(e=>!yn.includes(e)),fe=wn.map(e=>e.id),po=[...so,...Jt],Qe=Object.fromEntries([...Me.map(e=>[e,"hilbert"]),...Fe.map(e=>[e,"gyroid"]),...[...Le,...oe].map(e=>[e,"tentacles"]),["hshape","hilbert"],["gshape","gyroid"],...["material","wlight",...Pe,...Ne].map(e=>[e,"hilbert gyroid"]),["groups","hilbert gyroid"]]),En=e=>!Qe[e]||Qe[e].includes(x.ringLook),mo=[...new Set([...fe,...oe,...I.map(e=>e.id)])],wo=()=>["speed","energy","hole","exposure","view",...[...fe,...oe].filter(En)],{controls:Je,page:de}=Zn({name:"tori",knobs:I,state:()=>x.knobs,panel:["speed","energy","hole",...fe,...oe,"view","lens",...mt,"exposure"],macros:po,atOnce:{address:U,ids:[...fe,...oe,...Le,...Me,...Fe,...Pe,...Ne,"lens"]},saved:{address:U,ids:mo.filter(e=>e!=="speed"&&e!=="energy")},folded:Qn("more",{"Hilbert's shape":Me,"the gyroid's shape":Fe,material:Pe,light:Ne,Tentacles:Le}),key:e=>{const t=Ue[Number(e)-1];if(t)x.ringWant=t===x.ringLook?null:t;else if(e==="v")Je.set("view",(Math.floor(Je.get("view"))+1)%(ee.length+1)),de.showKnobs();else if(e==="g")Zt(x.eye,Be(x.ringLook,x.drift));else return!1;return!0},look:(e,t)=>jt(x.eye,e,t),knobBank:wo,means:En,help:()=>({title:"Tori · a torus flown inside: Hilbert band, gyroid and tentacles",first:"1 to 3 pick the wall · V next view",after:"",wander:`wander ${x.eye.wanderOn?"off":"on"}`})}),_e=e=>Math.round(e*T/6),go=_e(320),vo=`#define PILLS ${go}.0
#define HUES ${_e(8)}.0
#define PULSES ${_e(6)}.0
#define AROUND_LOOP(n) floor(n * ${T}.0 / 6.0 + 0.5)
#define LOOP_RADIUS ${T}.0
`,bo=`// uon sketch 3: the wall is a shell of gyroid infill (6 periods a unit of the ring's radius round the ring, 12 round the tube,
// about two cells deep), seen from inside the tube so it bends away to a vanishing point. Sheets are dark wet glass with rounded
// edges, large and smooth, grooved only as far as "grooves" asks. The wall has no colour of its own: coloured lamps travel deep in its
// holes and behind it, and a few fly round inside the tube (uniforms.ts, lampsNow). They are seen themselves, as soft orbs, and the
// wall is seen by what it lets through at its thin places and by what its faces reflect, as the ice tunnel is. Mirror-symmetric (the field folds the tube angle).
#define UON
uniform vec4 uCell; // cells a unit, what is added to the sheets' thickness, the cells' stretch along the tube, their warp
uniform vec4 uHole; // holes opened to one side, how deep they breathe, which surface (0 gyroid, P, diamond, 3 caves), the breath's phase
uniform vec4 uSkin; // wet gloss, mirroring, matt body, light within
uniform vec3 uLamp; // lamp, glow, running light
const int LAMPS = 10;
const int DEEP = 6; // the first of them are in the wall's holes and behind it, the rest fly inside the tube
uniform vec4 uLampAt[LAMPS];  // where on the built wall, and how far it lights
uniform vec3 uLampHue[LAMPS]; // its colour, at its strength of the moment
uniform vec3 uLampTail[LAMPS]; // from a flying lamp to the end of the streak behind it (nought for the others)
uniform float uGroove; // 0: smooth faces with a few broad channels, 1: every fine groove
uniform float uBeat;
uniform float uKick; // the music's kick, as hard as the light answers it
#define K uCell.x
// added to a short loop's count: it is 0 at every real width, but the compiler cannot know that, so it does not unroll the
// loop: each loop here holds the one place the field is compiled for its taps, which keeps Firefox's first picture quick
#define ZERO (int(uRes.x) >> 20)
// The wall is marched as it is drawn: with energy it changes shape, holes joining and parting. Tori warps the wall it built
// (shaders.ts): WORLD is the point as it is seen, NORMAL turns a normal of the built wall with it and BUILT a direction back.
// Four forms run round the ring, one after another: the gyroid, the Schwarz P surface, the diamond surface and caves (the gyroid twice the size across the wall), each blending into the next.
uniform vec4 uForm; // how much of the change shows (0: the gyroid), which form is at angle 0, how far the cells breathe, how much the sheets thin
uniform vec3 uSwell; // how far the wall swells, where the swell has got to, and its lobes round the ring (a whole number: no seam)
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uFwd;
uniform vec4 uLens; // the eye's lens: across, up, shifted sideways, 1 for the whole circle
vec3 vP;
vec3 vN;
vec3 vW;
mat3 vT;
vec3 gRd;      // the ray march() last cast,
vec3 gAcross;  // how it turns from this pixel to the next one across
vec3 gUpward;  // and up,
float gAt;     // how far along it the wall is,
float gPassed; // where it first went by a wall within a pixel or so (gAt if it never did)
bool gRanOut;  // and whether it ran out of steps
vec3 gEye;     // the eye, on the built wall,
vec3 gBeyond;  // where the ray first was behind the wall (a ray through a hole), or else where it ended
float gZ;      // set by wallAt: the depth of the point it was last given
vec4 gForm; // set by lattice(), for the point it was last given: how much of each form is there,
float gHalf; // and the field's value at the sheets' faces (0.7 on the gyroid)
#define HALF gHalf
// sine and cosine of m waves round the ring at the angle th. m is any number, so that the scale can be stood between: near
// the far side (th = ±PI) the two ways round are blended, and the ring closes
vec2 aroundRing(float th, float m) {
  float a = m * th;
  float b = a - sign(th) * 2.0 * PI * m;
  return mix(vec2(sin(a), cos(a)), vec2(sin(b), cos(b)), 0.5 * smoothstep(PI - 0.6, PI, abs(th)));
}
vec2 turned(vec2 w, float a) { return w * cos(a) + vec2(w.y, -w.x) * sin(a); } // (sin, cos) of the angle plus a
vec2 gX;     // set by lattice(): the sine and cosine along the ring,
vec2 gHalfX; // and at half as many waves, for the caves
vec3 lattice(vec3 q) {
  float s = TR * asin(abs(sin(q.y / TR)));
  float th = q.x / R;
  float cycles = AROUND(2.0); // times round the four forms in a lap, whole so that the ring closes
  vec4 near = mod(cycles * th * 4.0 / (2.0 * PI) + uForm.y - vec4(0.0, 1.0, 2.0, 3.0) + 2.0, 4.0) - 2.0;
  vec4 chosen = max(1.0 - abs(uHole.z - vec4(0.0, 1.0, 2.0, 3.0)), 0.0);
  gForm = mix(chosen, 1.0 - smoothstep(0.2, 0.8, abs(near)), uForm.x);
  // about as much of each form is solid as of the gyroid. length(): two fields blended partly cancel, and the sheets of a
  // blend would swell until the wall closed to a skin
  gHalf = max(dot(gForm, vec4(0.7, 0.5, 0.45, 0.28)) * length(gForm) - uForm.w + uCell.y + 0.32 * uHole.y * sin(6.0 * th - uHole.w), 0.1);
  vec3 k = vec3(0.0, s, q.z) * K;
  // the cells stretch and squeeze along the tube, and grow and shrink across it
  float lobes = 3.0 * cycles;
  float along = uForm.z * K * R / lobes * sin(lobes * th + uForm.y);
  k.y += 0.6 * uForm.z * sin(2.0 * cycles * th - 0.7 * uForm.y) * (s - 0.25 * PI * TR) * K; // about mid-wall: less shear
  float waves = K * R / uCell.z;
  vec2 xr = aroundRing(th, waves);
  float bend = along + uCell.w * sin(k.y + 0.9);
  gX = turned(xr, bend);
  if (gForm.w > 0.0) gHalfX = turned(aroundRing(th, 0.5 * waves), 0.5 * bend);
  return vec3(0.0, k.y + uCell.w * sin(k.z + 1.7), k.z + uCell.w * turned(xr, along + 2.4).x);
}
float fieldAt(vec3 k3) {
  vec3 s = vec3(gX.x, sin(k3.yz));
  vec3 c = vec3(gX.y, cos(k3.yz));
  float f = gForm.x * dot(s, c.yzx) + gForm.y * 0.6 * (c.x + c.y + c.z) + gForm.z * (s.x * s.y * s.z + s.x * c.y * c.z + c.x * s.y * c.z + c.x * c.y * s.z);
  if (gForm.w > 0.0) {
    vec3 h = k3 * vec3(0.5, 0.5, 1.0); // not in depth: a sheet could then lie along the wall and close it to a skin
    f += gForm.w * dot(vec3(gHalfX.x, sin(h.yz)), vec3(cos(h.yz), gHalfX.y));
  }
  return f - uHole.x;
}
// > 0 inside a sheet, about a distance, edges rounded and sides channelled; the swell moves it in depth
float wallAt(vec3 p) {
  vec3 q = wc(p);
  q.z -= uSwell.x * sin(uSwell.z * q.x / R - uSwell.y);
  gZ = q.z;
  float face = 0.775 - abs(q.z + 0.325);
  if (face < -0.05) return face; // well clear of the slab (the tube's open middle): the field need not be read
  float f = fieldAt(lattice(q));
  float channel = 0.5 + 0.5 * cos(2.0 * PI * q.z / 0.3125);
  float side = (gHalf - abs(f)) / (1.083 * K) - (0.006 + 0.02 * uGroove) * channel * channel * channel * channel;
  return side < 0.07 && face < 0.07 ? 0.07 - length(vec2(0.07 - side, 0.07 - face)) : min(side, face);
}
// the eye's ray through a point of the picture (in pixels): a straight lens or the whole circle round a cylinder
vec3 rayAt(vec2 pixel) {
  vec2 ndc = 2.0 * pixel / uRes - 1.0;
  float turn = ndc.x * PI;
  vec3 rd = uLens.w > 0.5 ? uRight * sin(turn) + uUp * (ndc.y / uLens.y) + uFwd * cos(turn)
    : uRight * ((ndc.x + uLens.z) / uLens.x) + uUp * (ndc.y / uLens.y) + uFwd;
  return normalize(rd);
}
// the eye's ray to the wall, from this far along it: sets vP and vN; 0 if it gets through every hole into the dark
float march(vec2 pixel, float from) {
  vec3 rd = rayAt(pixel);
  gRd = rd;
  // the neighbouring pixels' rays, in a loop so that rayAt is compiled once here
  for (int i = 0; i < 2 + ZERO; i++) {
    vec3 turned = rayAt(pixel + vec2(i == 0, i == 1)) - rd;
    if (i == 0) gAcross = turned;
    else gUpward = turned;
  }
  float apart = length(gAcross); // a pixel's width a unit along the ray
  float before = -1e3; // the last step's distance,
  bool nearing = false; // and whether the ray was then still getting closer
  gPassed = 1e3;
  gRanOut = false;
  bool through = false; // the ray has been behind the wall
  // the field is read on the wall as built, so where the views have warped it a step along the ray goes less far
  // (and where the donut's bend presses it together along the ring: gStretch)
  float shrink = min(uShape.x, uShape.y) * (1.0 - uWarp.y - uPush) / (1.0 + 0.5 * uShape.z) * min(uCell.z, 1.0) / (0.75 + 0.45 * uCell.w);
  // one loop for the three stages (0 stepping, 1 halving back to the face after a step went in, 2 the normal's four taps),
  // so that wallAt is compiled once
  float t = from;
  float back = t;
  float deep = t;
  float hit = 0.0;
  int stage = 0;
  int n = 0; // taps done in this stage
  vec3 slope = vec3(0.0);
  vec3 built = uCam; // the point of the built wall the field was last read at, before a normal tap's step off it
  for (int i = 0; i < 88 + ZERO; i++) {
    float at = stage == 1 ? 0.5 * (back + deep) : t;
    vec3 e = stage != 2 ? vec3(0.0) : vec3((n == 0 || n == 3) ? 1.0 : -1.0, (n == 2 || n == 3) ? 1.0 : -1.0, (n == 1 || n == 3) ? 1.0 : -1.0);
    built = builtAt(uCam + rd * at);
    float d = wallAt(built + 0.004 * e); // e is in the built wall's axes, so the normal is too
    if (i == 0 && from <= 0.05) gEye = built; // the further samples start part way, from the same eye
    if (stage == 0) {
      if (!through) gBeyond = built;
      through = through || gZ < -1.2;
      // the ray was closest to a wall at the last step and now leaves it: a silhouette's outer side, if that was within a pixel or so
      if (nearing && d < before && -before < 1.3 * apart * back) gPassed = min(gPassed, back);
      nearing = d > before;
      before = d;
      if (d > 0.0 || t > 14.0 || i >= 76) {
        gRanOut = i >= 76; // 77 steps, which leaves 7 turns to halve in and 4 for the normal
        hit = step(-0.02, d) * step(t, 14.0);
        stage = d > 0.0 ? 1 : 2;
        deep = t;
      } else {
        back = t;
        t += max(-0.9 * shrink * gStretch * d, 0.004 + 0.003 * t);
      }
    } else if (stage == 1) {
      if (d > 0.0) deep = at;
      else back = at;
      if (++n == 7) { // fewer leave the hit far enough inside a sheet to show as rings on it
        t = deep;
        n = 0;
        stage = 2;
      }
    } else {
      slope += e * d;
      if (++n == 4) break;
    }
  }
  gAt = t;
  gPassed = min(gPassed, t);
  vW = uCam + rd * t;
  vP = built; // the taps are all at t: compiled once, in the loop, for Firefox's first picture
  vT = turnAt(vW);
  vN = -slope / max(length(slope), 1e-6);
  return hit;
}
// the thin grooves, one at every whole number of c: how deep the point is in one, and that depth's slope along c
vec2 grooveAt(float c) {
  float w = 0.5 + 0.5 * cos(6.2832 * c);
  return vec2(w * w * w * w, -4.0 * w * w * w * 3.14159 * sin(6.2832 * c));
}
// how much c changes from a pixel to the next, g its slope a unit of the built wall. The march takes several samples of an edge
// in a loop, where the card has no derivatives, and across an edge they would measure the jump: so the pixel's own footprint
// on the wall (ax, ay) says it
#define WIDE(c, g) (abs(dot(g, ax)) + abs(dot(g, ay)))
// 1 while a groove is several pixels apart from the next, 0 before it is under a pixel or two: beyond that it would shimmer
float seen(float wide) { return 1.0 - smoothstep(0.12, 0.32, wide); }
// how fast a groove's slope (grooveAt's second number) changes along c
float bendAt(float c) {
  float w = 0.5 + 0.5 * cos(6.2832 * c);
  float wave = sin(6.2832 * c);
  return 39.48 * w * w * (3.0 * wave * wave - 2.0 * w * cos(6.2832 * c));
}
// the band c lies in, stepping to the next over a pixel or so at the groove: a hard floor() dots the groove floors
float band(float c, float wide) {
  float w = min(1.5 * wide, 1.0);
  return floor(c) + smoothstep(1.0 - w, 1.0, fract(c));
}
void main() {
  // one sample, at the pixel's centre; two more where that one finds an edge (two, not three, keeps every view under 4 ms):
  // a silhouette from either side, a ray that ran out of steps along a wall, or a groove's glint thinner than the pixel.
  // Inside a face the picture is as sharp as one sample draws it
  int samples = 1;
  float from = 0.05; // where the further rays set out: short of the first wall the centre's ray came near
  vec3 sum = vec3(0.0);
  vec3 centreP = vec3(0.0);
  vec3 centreW = vec3(0.0);
  for (int sampled = 0; sampled < samples + ZERO; sampled++) {
  vec2 off = sampled == 0 ? vec2(0.0) : sampled == 1 ? vec2(0.36, -0.22) : vec2(-0.21, 0.38);
  float hit = march(gl_FragCoord.xy + off, from);
  vec3 q = wc(vP);
  vec3 rd = normalize(WORLD - uCam);
  vec3 n = normalize(vN);
  if (dot(NORMAL(n), rd) > 0.0) n = -n;
  float dist = length(WORLD - uCam);
  // the light reaches only so far, so the tube's far end falls into the dark
  float att = 1.0 / (1.0 + 6.0 * REACH * dist * dist / (uLamp.x * uLamp.x));
  vec3 out3 = vec3(cos(q.x / R), 0.0, sin(q.x / R));
  vec3 radial = normalize(vec3(out3.x * cos(q.y / TR), sin(q.y / TR), out3.z * cos(q.y / TR)));
  // two sets of lines: depth on the sheets' sides, the field on their cut faces. Neither runs on the rounded edge between: there the number it
  // follows barely changes across the surface, so its lines saw; the rim is left smooth for the highlight. Told by depth and field, not by the normal; on a face the field alone ends the lines (the depth gate is kept wide of it).
  // the face's lines follow the field at the depth the face was cut at, not at the pixel's own: the field changes with depth, so every facet of the channel would saw them
  vec3 onCut = vec3(q.x, q.y, q.z > -0.325 ? 0.45 : -1.1);
  // one loop reads the field for everything here, so that it is compiled once: at the point (with its lattice), at the face
  // the pixel was cut from, a small step off the point each way, then off the surface along its normal and into it
  float f = 0.0;
  float fc = 0.0;
  vec3 near = vec3(0.0);
  float shut = 0.0;  // how shut in: four taps out, inside another sheet
  float thick = 0.0; // how much glass lies behind: three taps in
  for (int i = 0; i < 12 + ZERO; i++) {
    vec3 tap = vec3(i == 2, i == 3, i == 4);
    vec3 at = i == 1 ? onCut : wc(i < 5 ? vP + 0.004 * tap : vP + n * (i < 9 ? 0.14 * float(i - 4) : -0.13 * float(i - 8)));
    float value = fieldAt(lattice(at));
    if (i == 0) f = value;
    else if (i == 1) fc = value;
    else if (i < 5) near += tap * value;
    else {
      // inside the infill slab -1.1 < z < 0.45 cut flat at both faces; without the rounded edges and channels
      float inside = smoothstep(0.0, i < 9 ? 0.25 : 0.12, min(HALF - abs(value), 3.0 * (0.775 - abs(at.z + 0.325))));
      if (i < 9) shut += inside / float(i - 4);
      else thick += inside;
    }
  }
  float onSide = 1.0 - smoothstep(0.62, 0.69, abs(q.z + 0.325));
  float onFace = smoothstep(0.66, 0.7, abs(q.z + 0.325)) * (1.0 - smoothstep(HALF - 0.08, HALF - 0.02, abs(fc)));
  float cSide = q.z * 12.8; // four lines to each channel down the side (wallAt)
  float cCut = fc * 6.0;
  // the field's slope along the face, per world unit: taps off the point, less their pull along the depth
  vec3 slopeCut = 6.0 * (near - f) / 0.004;
  slopeCut -= radial * dot(slopeCut, radial);
  // the pixel's two sides laid on the wall (its tangent plane), then taken to the wall as built
  vec3 face = NORMAL(n);
  float slant = min(dot(face, gRd), -0.2);
  vec3 ax = gAt * (gAcross - gRd * (dot(face, gAcross) / slant)) * vT;
  vec3 ay = gAt * (gUpward - gRd * (dot(face, gUpward) / slant)) * vT;
  float wideSide = WIDE(cSide, -12.8 * radial);
  float wideCut = WIDE(cCut, slopeCut);
  float seenSide = seen(wideSide);
  float seenCut = seen(wideCut);
  seenSide *= onSide * uGroove;
  seenCut *= onFace;
  vec2 gSide = grooveAt(cSide) * seenSide;
  vec2 gCut = grooveAt(cCut) * seenCut * uGroove;
  vec3 lean = gSide.y * -12.8 * radial + gCut.y * slopeCut;
  // a broad channel along the middle of each face, which parts it into two rounded bands
  float split = exp(-fc * fc / 0.02) * seenCut * (0.3 + 0.7 * uGroove);
  lean += 2.0 * split * fc / 0.02 * slopeCut / 6.0; // the slope of that channel's depth
  lean -= n * dot(lean, n);
  float fine = max(gSide.x + gCut.x, 0.9 * split);
  n = normalize(n + 0.004 * lean); // the grooves are relief: they bend the light, the reflections and the highlights
  // where the surface turns fast from pixel to pixel the highlight is widened, or it would sparkle
  // how far the grooves' relief turns the light within this pixel
  float bent = 0.004 * (12.8 * abs(bendAt(cSide)) * wideSide * seenSide + abs(bendAt(cCut)) * wideCut * seenCut * uGroove * length(slopeCut));
  float turning = (length(ax) + length(ay)) / 0.07 + bent; // the first as on the sheets' rounded edges, of this radius
  float rough = clamp(turning * 1.6, 0.0, 1.0);
  float ao = 1.0 - 0.95 * shut / 2.0833; // 2.0833 = 1 + 1/2 + 1/3 + 1/4, the most the taps can add
  float thin = 1.0 - thick / 3.0;
  thin *= thin;
  float wet = uSkin.x;
  float shine = mix(mix(6.0, 220.0, wet * wet), 12.0, rough);
  // the lamps are on the built wall, and so is everything asked about them
  vec3 sight = BUILT(rd);
  float fresnel = pow(1.0 - max(dot(n, -sight), 0.04), 3.0);
  vec3 bounce = reflect(sight, n);
  // the eye's line to the point, or through the hole, for the lamps that are seen themselves
  vec3 line = (hit > 0.0 ? vP : gBeyond) - gEye;
  float len = length(line);
  line /= max(len, 1e-4);
  vec3 lies = vec3(0.0);  // on the faces: matt light and mirrored lamps
  vec3 glows = vec3(0.0); // through the glass: thin places and edges with a lamp behind
  vec3 orbs = vec3(0.0);  // the lamps themselves
  float glow = uLamp.y;
  float within = uSkin.w;
  for (int i = 0; i < LAMPS + ZERO; i++) {
    vec3 lamp = uLampAt[i].xyz;
    float reach = uLampAt[i].w * uLampAt[i].w;
    vec3 to = lamp - vP;
    float d2 = dot(to, to);
    vec3 l = to * inversesqrt(d2);
    float by = reach / (reach + d2);
    by *= by;
    float toward = max(dot(bounce, l), 0.0);
    // a mirrored lamp is seen from far off (across the tube), so it falls off much slower than the light it gives
    float mirrored = (pow(toward, shine) * 4.0 * wet * wet + 0.025 * pow(toward, 6.0) * wet) * reach / (reach + 0.07 * d2);
    float flies = step(float(DEEP) - 0.5, float(i));
    float size = mix(0.19, 0.13, flies) * (0.7 + 0.6 * glow);
    // the lamp's own image in the wet face: a soft disc that slides over the wall as the lamp passes (no sharper than the face's shine)
    float image = exp(-(1.0 - dot(bounce, l)) * min(d2 / (6.0 * size * size), shine)) * wet * reach / (reach + 0.07 * d2);
    lies += uLampHue[i] * (max(dot(n, l), 0.0) * by * (1.1 * uSkin.z * uSkin.z + 0.04) * (1.0 - 0.85 * wet) + mirrored + (0.5 + 1.5 * flies) * image);
    // dry glass is matt: it takes a lamp's light all round, from further off than a mirror-dark face does
    lies += uLampHue[i] * pow(1.0 - wet, 4.0) * (0.3 + 0.7 * max(dot(n, l), 0.0)) * 0.6 * reach / (reach + 0.5 * d2);
    glows += uLampHue[i] * by * (0.03 + max(dot(-n, l), 0.0)) * (thin * (0.05 + 5.0 * within) + fresnel * (0.3 + 4.0 * within));
    // light within the glass: the whole of a sheet near a lamp glows, whichever way it faces
    glows += uLampHue[i] * reach / (reach + 2.0 * d2) * within * within * (0.15 + thin) * 0.9;
    // seen through a hole it is whole; behind the wall it shows through where the glass is thin. A flying one trails a streak:
    // u is how far down it the eye's line passes closest (nought with no tail)
    vec3 from = lamp - gEye;
    vec3 tail = uLampTail[i];
    float b = dot(tail, line);
    float u = clamp((dot(from, line) * b - dot(from, tail)) / max(dot(tail, tail) - b * b, 1e-3), 0.0, 1.0);
    from += tail * u;
    float s = dot(from, line);
    float away = length(from - line * max(s, 0.0));
    // no wider to the eye than a small ball, however near it passes, or it floods the picture
    float wide = min(size, 0.02 + 0.05 * max(s, 0.0)) * (1.0 - 0.6 * u);
    float x = away * away / (wide * wide);
    float shows = hit > 0.0 ? smoothstep(-0.1, 0.1, len - s) + thin * (0.25 + within) * exp(-1.1 * max(s - len, 0.0)) : 1.0;
    vec3 white = vec3(max(uLampHue[i].r, max(uLampHue[i].g, uLampHue[i].b)));
    orbs += (uLampHue[i] * (5.0 * exp(-x * x) + 1.1 * exp(-0.45 * x) + 0.05 * glow / (1.0 + 0.2 * x)) + white * 1.2 * exp(-3.0 * x)) *
      (1.0 - 0.85 * u) * shows * smoothstep(0.4, 1.4, s) / (1.0 + 0.02 * s * s);
  }
  // the running light: rings down the tube that brighten what the lamps give as they pass
  float ring = pow(0.5 + 0.5 * cos(6.0 * q.x / R - 1.5708 * uBeat), 8.0);
  float run = mix(1.0, 0.3 + 6.0 * ring, uLamp.z);
  vec3 col = (lies * 1.7 + glows * 1.3 * glow) * run * att * mix(0.1, 1.0, ao);
  col *= 1.0 - 0.75 * fine; // the groove's own floor is shut in
  col += glows * glow * 0.5 * smoothstep(0.55, 1.0, fine) * run * att; // and the grooves glow with what is behind them
  col = col * hit + orbs * mix(1.0, att, 0.2) * 1.2 * glow; // a lamp is its own light: neither the dark nor the running light takes it
  sum += col;
  if (sampled == 0) {
    centreP = vP;
    centreW = vW;
    from = max(0.96 * gPassed - 0.02, 0.05);
    // and a groove that turns the light so fast that its glint is thinner than the pixel
    if (gRanOut || gPassed < 0.97 * gAt || (hit > 0.0 && (bent > 0.25 || dot(NORMAL(n), rd) > -0.22))) samples = 3;
  }
  }
  vP = centreP; // what follows (the ring's marks) is smooth: the centre's place does for the pixel
  vW = centreW;
  vec3 col = sum / float(samples);
  fragColor = vec4(col, 1.0);
}
`,xo=`// uon sketch 1, pass 2 (uon videos 1-5, f1.png): a prebaked mesh. ONE closed Hilbert curve on the tube wall (three order-4 curves chained round the ring),
// swept into a thick rounded band whose surface is cut into long nested loops (a sunken floor, two channels, raised rims) with hairlines following them;
// the band sinks and swells so runs pass over and under each other, and each shades the other where they pass.
// Glossy chrome in the palette's colours, changing along the band and with the view, hard highlights, black gaps. No bloom, no fog. The fold pass mirrors the picture both ways.
// The mesh is baked by meshes/hilbertBake.js; the three shaders are split by the //// lines.
//// VERTEX
#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aSA; // s along the loop 0..1, alpha round the section 0..1
layout(location = 3) in float aOpen; // the bake's contact shadow: 1 open, less beside and under other runs
out float vOpen;
uniform float uKick; // the music's kick, 1 as it lands and falling to 0
uniform float uBeat; // the show's beats
out vec3 vP;
out vec3 vN;
out vec2 vSA;
// the hit's swells: PULSES of them along the loop, running down the band one pulse spacing every 4 beats
float swell(float s) { return pow(0.5 + 0.5 * cos(6.2831853 * (PULSES * s - 0.25 * uBeat)), 6.0); }

// The band's changes of shape (shape.ts; all at rest: the baked mesh, as it was made). x: how far the curve goes to the order below, where
// the wave of change is. y: how far the relief grows. z: how far the band folds. w: how far its section rolls
uniform vec4 uShift;
uniform vec3 uCut; // the pills' half length (of 1.9), how far their ends slant round the band, what stands out
uniform vec4 uBand; // x: the width. y: the pinch between pills. z: where the wave of change is round the ring. w: how far what runs along the loop has got
precision highp sampler2D;
uniform sampler2D uSpine; // the centre lines, a column for each row of the mesh (meshes/hilbertBake.js hilbertSpine)
// the bake's numbers: the band's radius at each order, the angle of the section either side of the axis, its columns
const float BAND = 0.27;
const float BAND_LOWER = 0.45; // the lower order's cells are twice as wide: its band is thicker, with more black between
const float SPAN = 1.9;
float bump(float f, float at, float width) { return exp(-(f - at) * (f - at) / (width * width)); }
// the point of the changed band at column i of the spine and alpha round the section; middle: the centre it goes round; low: how far down an order
vec3 shaped(int i, float alpha, out vec3 middle, out float low) {
  int n = textureSize(uSpine, 0).x;
  i = (i + n) % n;
  float s = float(i) / float(n);
  vec3 c = texelFetch(uSpine, ivec2(i, 0), 0).xyz;
  // one wave of change round the ring: a stretch of one order, the way over, a stretch of the other
  low = uShift.x * smoothstep(-0.6, 0.6, sin(atan(c.z, c.x) - uBand.z));
  vec3 t = normalize(mix(texelFetch(uSpine, ivec2(i, 1), 0).xyz, texelFetch(uSpine, ivec2(i, 3), 0).xyz, low) + vec3(1e-6));
  c = mix(c, texelFetch(uSpine, ivec2(i, 2), 0).xyz, low);
  vec3 out3 = c - LOOP_RADIUS * normalize(vec3(c.x, 0.0, c.z));
  vec3 wallward = normalize(out3 - t * dot(out3, t));
  vec3 side = cross(t, wallward);
  float grow = uShift.y;
  float run = uBand.w;
  // folds: the band rises from the wall and sinks into it, running along the loop. Kept shallow enough that no run comes within the
  // eye's reach of the tube's middle (eye.ts)
  c -= wallward * uShift.z * (0.13 * sin(6.2831853 * AROUND_LOOP(17.0) * s + run) + 0.05 * sin(6.2831853 * AROUND_LOOP(41.0) * s - 2.0 * run));
  float a = 3.14159265 + SPAN * (2.0 * alpha - 1.0) + 0.9 * uShift.w * sin(6.2831853 * AROUND_LOOP(23.0) * s - run);
  float ph = s * PILLS + uCut.y * (alpha - 0.5);
  float f = length(vec2(max(abs(fract(ph) - 0.5) * 1.9 - uCut.x, 0.0), (alpha - 0.5) * 2.0 * SPAN * BAND));
  float profile = 1.0 - 0.2 * (1.0 - smoothstep(0.055, 0.11, f)) + 0.11 * bump(f, 0.135, 0.028) - 0.36 * bump(f, 0.215, 0.025) + 0.08 * bump(f, 0.295, 0.035) - 0.28 * bump(f, 0.38, 0.025);
  // what stands out: the rims round each pill, or the pill itself, domed over a sunken rim
  float domed = 1.0 + 0.55 * (1.0 - smoothstep(0.0, 0.25, f)) - 0.45 * smoothstep(0.2, 0.4, f);
  profile = mix(profile, domed, uCut.z);
  // the relief grows: the channels deepen and the rims stand up, and knuckles rise along the band
  float relief = 1.0 + grow * (profile - 1.0) + 0.16 * grow * sin(6.2831853 * AROUND_LOOP(71.0) * s + run);
  // the pinch: drawn in toward each pill's two ends
  float pinched = 1.0 - uBand.y * smoothstep(0.3, 0.5, abs(fract(ph) - 0.5));
  float radius = mix(BAND, BAND_LOWER, low) * uBand.x * (1.0 + 0.1 * sin(6.2831853 * AROUND_LOOP(5.0) * s)) * relief * pinched;
  middle = c;
  return c + radius * (cos(a) * wallward + sin(a) * side);
}

void main() {
  vSA = aSA;
  vOpen = aOpen;
  vN = aNormal;
  vec3 p = aPos;
  {
    int i = int(aSA.x * float(textureSize(uSpine, 0).x) + 0.5);
    vec3 middle, unused;
    float low, other;
    p = shaped(i, aSA.y, middle, low);
    vec3 along = shaped(i + 1, aSA.y, unused, other) - shaped(i - 1, aSA.y, unused, other);
    vec3 round = shaped(i, min(aSA.y + 0.0125, 1.0), unused, other) - shaped(i, max(aSA.y - 0.0125, 0.0), unused, other);
    vN = normalize(cross(along, round) + vec3(1e-9));
    if (dot(vN, p - middle) < 0.0) vN = -vN;
    vOpen = mix(aOpen, 0.85, low); // the baked contact shadow is the finer curve's
  }
  vP = p + vN * (0.07 * uKick * swell(aSA.x)); // a kick swells the band where a pulse is (0.07: a quarter of the band's radius)
}
//// FRAGMENT
#version 300 es
precision highp float;
in vec3 vP;
in vec3 vN;
in vec2 vSA;
uniform vec3 uEye;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uFwd;
uniform float uTime;
uniform vec3 uPal[16]; // the show's palette, sent to every wall; the band takes three of it (uHues)
uniform vec3 uHues[3];
uniform vec3 uCut;
uniform vec4 uSkin; // wet gloss, mirroring, matt body, light within
uniform vec3 uLamp; // lamp, glow, running light
uniform float uAlong; // what the running light runs along (0: rings down the tube, 1: the band)
// a slider as it is up to \`at\`, the furthest the show itself carries it from its start, and \`gain\` times as strong beyond: the show's own picture is as it was, and the
// far end of the slider can be told from it on a phone
float beyond(float x, float at, float gain) { return x + (gain - 1.0) * max(x - at, 0.0); }
// one of the three colours, in patches: t counts in rounds of the three
vec3 hues(float t) {
  float x = fract(t) * 3.0;
  int i = int(min(x, 2.0));
  return mix(uHues[i], uHues[(i + 1) % 3], smoothstep(0.82, 1.0, fract(x)));
}
uniform float uKick;
uniform float uBeat;
out vec4 fragColor;
const float TAU = 6.2831853;
// the field of loops the mesh's channels follow, in the bake's numbers (meshes/hilbertBake.js; its PILLS, HUES and PULSES are defined by the page)
const float PILL_LENGTH = 1.9;
const float WIDTH = 1.026; // the section's arc, 2 * 1.9 * 0.27
in float vOpen;
// a channel at f = at, as wide as a pixel at least: when it is narrower than the pixel it gets wider and fainter, keeping its average
float channel(float f, float at, float width, float px) {
  float w = sqrt(width * width + px * px);
  return width / w * exp(-(f - at) * (f - at) / (w * w));
}
void main() {
  vec3 n = normalize(vN);
  vec3 v = uEye - vP;
  float dist = length(v);
  v /= dist;
  if (dot(n, v) < 0.0) n = -n;
  // the field the mesh's channels follow (hilbertBake.js): distance on the band to the short line down the middle of this pill
  float along = max(abs(fract(vSA.x * PILLS + uCut.y * (vSA.y - 0.5)) - 0.5) * PILL_LENGTH - uCut.x, 0.0);
  float f = length(vec2(along, (vSA.y - 0.5) * WIDTH));
  float px = fwidth(f); // how much of the field one pixel covers
  // the band's grooves are the field's two channels (the darkening, the lips and a hit's flash below follow them)
  float groove = min(channel(f, 0.215, 0.034, px) + channel(f, 0.38, 0.034, px), 1.0);
  // the hairlines: fine grooves at equal steps of f, cut into the normal; gone before a step is a few pixels
  const float PITCH = 0.034;
  float fine = 1.0 - smoothstep(0.12, 0.3, px / PITCH);
  float phi = TAU * f / PITCH;
  float hair = pow(0.5 + 0.5 * cos(phi), 3.0) * fine; // 1 in a hairline's bottom
  float slope = 0.0045 * 1.5 * pow(0.5 + 0.5 * cos(phi), 2.0) * sin(phi) * (TAU / PITCH) * fine; // d(height)/df
  vec3 px1 = dFdx(vP);
  vec3 py1 = dFdy(vP);
  vec3 r1 = cross(py1, n);
  vec3 r2 = cross(n, px1);
  float det = dot(px1, r1);
  vec3 grad = sign(det) * slope * (dFdx(f) * r1 + dFdy(f) * r2);
  // a highlight narrower than the pixel's spread of normals would sparkle: it widens and dims instead
  float spread = dot(fwidth(n), fwidth(n));
  n = normalize(abs(det) * n - grad);
  float cosv = clamp(dot(n, v), 0.02, 1.0);
  vec3 r = reflect(-v, n);
  vec3 rc = vec3(dot(r, uRight), dot(r, uUp), dot(r, uFwd)); // the reflection in the eye's frame: studio lights that ride with the camera
  float s = vSA.x;
  // colour: three of the palette's, in stretches along the loop, which the curve folds into patches side by side
  float at = 5.0 * s + 0.02 * uTime;
  vec3 tint = hues(at);
  float film = 0.9 * (1.0 - cosv) + 0.3 * rc.y + 0.3 * uKick; // a kick turns the thin film's lightness
  float lit = 0.5 + 0.5 * cos(TAU * film);
  float mirrored = min(1.0, 2.0 * uSkin.y);
  vec3 irid = tint * mix(0.8, 0.25 + 1.5 * lit * lit, mirrored); // matt: one even lightness
  vec3 line = tint;
  // the studio: two white strips, two softboxes in colours from further along the palette, and thin bright slits that make the hard stripes on chrome
  float wet = uSkin.x;
  float shine = wet < 0.5 ? mix(7.0, 90.0, 2.0 * wet) : mix(90.0, 260.0, 2.0 * wet - 1.0);
  float gloss = shine / (1.0 + shine * spread);
  float key = pow(max(dot(rc, normalize(vec3(-0.45, 0.7, 0.55))), 0.0), gloss) * (gloss + 8.0) / 98.0 * 1.6;
  float fill = pow(max(dot(rc, normalize(vec3(0.7, -0.35, 0.6))), 0.0), 14.0);
  float rim = pow(max(dot(rc, normalize(vec3(0.0, 0.1, -1.0))), 0.0), 6.0);
  float slits = smoothstep(0.86, 0.97, sin(7.0 * rc.y + 2.0 * rc.x + 0.6)) + smoothstep(0.9, 0.98, sin(9.0 * rc.x - 3.0 * rc.y + 2.0));
  float fres = 0.12 + 0.88 * pow(1.0 - cosv, 4.0);
  // the room's thin slits fade where they turn faster than the pixels, as on the far crumpled bends
  slits *= 1.0 - smoothstep(0.5, 1.6, fwidth(9.0 * rc.x - 3.0 * rc.y));
  vec3 env = vec3(1.0, 0.97, 0.92) * key * 4.0 + line * fill * 2.0 + hues(at + 0.3333) * rim * 1.5 + irid * slits * 1.6;
  float soaked = beyond(uSkin.x, 0.76, 9.0) / max(uSkin.x, 1e-3); // turned up: the mirror grows fast
  vec3 col = env * mix(vec3(1.0), mix(tint, irid, 0.55), 0.85) * (0.2 + 0.8 * fres) * uSkin.y * 2.2 * soaked;
  // a lamp on the camera lights the body in the band's colour, fading with distance
  float lamp = cosv / (1.0 + 0.06 * dist * dist);
  col += mix(tint, irid, 0.5) * 0.14 * lamp * (0.2 + 1.5 * uSkin.z);
  // the matt body: an even, soft light that wet glass has none of
  float matt = uSkin.z;
  col += tint * matt * matt * (0.15 + 1.6 * max(dot(n, normalize(uUp * 0.6 - uRight * 0.5 + v)), 0.0)) / (1.0 + 0.06 * dist * dist);
  // the grooves: dark in the bottom, a bright coloured line on the lip
  col *= 1.0 - 0.8 * groove;
  col += line * pow(groove, 0.5) * 0.12 * (1.0 - groove) * lamp * 4.0 * (0.2 + 1.6 * uSkin.x);
  // the hit: the pulses running down the band light up, and the groove lips flash (shading only: the band's own colours, nothing washes over it)
  float run = pow(0.5 + 0.5 * cos(TAU * (PULSES * s - 0.25 * uBeat)), 6.0);
  col += irid * run * uKick * 0.8 * (0.5 + 0.5 * lamp * 4.0);
  col += line * pow(groove, 0.5) * (1.0 - groove) * uKick * 0.8;
  // occlusion in the channels and the pill's floor, the contact shadow from the other runs, and the hairlines: dark bottoms, a coloured lip on the rims
  col *= 0.88; // a darker body, as the reference's: the light is on the ridges
  float sunk = 1.0 - smoothstep(0.055 - px, 0.11 + px, f);
  float open = (1.0 - 0.4 * sunk) * (0.25 + 1.0 * vOpen);
  col *= open * (1.0 - 0.75 * hair * mirrored);
  float lip = channel(f, 0.135, 0.014, px) + channel(f, 0.295, 0.014, px);
  col += line * lip * (0.12 + 0.5 * lamp) * vOpen * (0.2 + 1.6 * uSkin.x);
  // glossy: a hard white glint from a lamp up and beside the eye, which is what shows the ridges' shape
  vec3 glint = normalize(uUp * 0.6 - uRight * 0.5 + v);
  col += vec3(0.9, 0.95, 1.0) * pow(max(dot(n, glint), 0.0), gloss) * (gloss + 8.0) / 98.0 * 1.4 * open * (1.0 - hair) * (0.3 + lamp) * (0.1 + 1.8 * beyond(wet, 0.76, 6.0));
  col /= 1.0 + 3.0 * spread; // where the relief turns faster than the pixels its glints average out, so they are dimmed
  // a hit's light comes down, so the channels and lines stay readable at its peak
  col /= 1.0 + 0.7 * uKick;
  // the side of the band that faces the wall and the sides at a graze fall into the dark gap
  float inner = smoothstep(0.0, 0.5, cosv);
  // the lamp's reach: how far down the tube the band is still lit (the post layer levels the picture, so a plain
  // gain would not show)
  col *= (0.25 + 0.75 * inner) / (1.0 + 0.06 * dist * dist / (uLamp.x * uLamp.x * uLamp.x));
  // light within the glass: in the pill's floor, seen face on, in the next colour
  vec3 next = hues(at + 0.3333);
  // (turned up it spreads from the pill's floor over everything between the grooves)
  col += next * beyond(uSkin.w, 0.46, 7.5) * mix(sunk, 1.0 - groove, smoothstep(0.46, 1.0, uSkin.w)) * cosv * cosv * 0.9 * vOpen;
  // the running light: rings down the tube, or pulses along the band
  float ring = pow(0.5 + 0.5 * cos(12.0 * atan(vP.z, vP.x) - TAU * 0.25 * uBeat), 12.0);
  float glide = mix(ring, run, uAlong) * beyond(uLamp.z, 0.7, 7.7);
  col += mix(tint, vec3(1.0), 0.25) * glide * (0.3 + uLamp.y) * 2.5 * vOpen;
  col += next * uLamp.y * lip * 0.9 * vOpen * (1.0 - 0.6 * uCut.z); // and the lips glow
  col += next * uCut.z * (1.0 - smoothstep(0.08, 0.2, f)) * 0.5 * vOpen; // what stands out is lit: the pill itself
  fragColor = vec4(col, 1.0);
}
//// FOLD
#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uRes;
out vec4 fragColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec3 c = texture(uScene, 0.5 - abs(uv - 0.5)).rgb; // mirror both ways about the vanishing centre
  c = 1.0 - exp(-c);
  c *= 1.0 - 0.45 * dot(uv - 0.5, uv - 0.5);
  fragColor = vec4(pow(c, vec3(0.4545)), 1.0);
}
`,yo=`// The wall of the Tori's ring as a field of glass arms. One tube mesh, instanced: the vertex shader lays it along a cubic
// curve whose three legs turn further and further from the wall's normal, so an arm bends along its length and keeps
// (nearly) its length. Everything an arm does is worked out from the time, the eye's way and the beat, so nothing is kept
// per arm but where it is rooted. An arm is worked out on the built ring, then bent to the ring that is seen (shaders.ts,
// seen), so the hole's size, the views and the wave reach it as they reach the other walls.
// See-through without sorting, in two layers: each arm's core, a thin tube of light, and its skin, bright where it is seen
// edge-on, are both laid over the picture without writing depth, so arms show through arms. The ground hides nothing by
// depth (its horizon on the inner wall cut a hard curve through the arms behind it): an arm fades the further the eye's
// line to it goes under the ground, so a swell is still seen as a mass.
// The colours are worked out as the screen shows them; the last pass (LIGHT) turns them into light.

//// WALL
const float TR = 2.0;
const float TAU = 6.2831853;
uniform float uFlow;    // the arms' own clock, seconds
uniform vec4 uBulge[4]; // the swells: where round the ring, where round the tube, how far into the tube, how wide

// a swell: the ground itself rises, short along the ring and a third of the way round the tube or more
float rise(float th, float ph, out vec2 slope) {
  float h = 0.0;
  slope = vec2(0.0);
  for (int i = 0; i < 4; i++) {
    vec4 b = uBulge[i];
    if (b.z <= 0.0) continue;
    vec2 d = vec2(wrapped(th - b.x) * RING, wrapped(ph - b.y) * TR);
    vec2 wide = vec2(b.w * 0.65, b.w);
    float g = b.z * exp(-dot(d / wide, d / wide));
    h += g;
    slope += -2.0 * d / (wide * wide) * g;
  }
  return 1.5 * tanh(h / 1.5);
}

// a point of the built wall: its place, the normal into the tube and the two tangents, with the swells
void wall(float th, float ph, out vec3 pos, out vec3 n, out vec3 tu, out vec3 tv, out float h) {
  vec2 slope;
  h = rise(th, ph, slope);
  float r = TR - h;
  float ct = cos(th), st = sin(th), cp = cos(ph), sp = sin(ph);
  pos = vec3((RING + r * cp) * ct, r * sp, (RING + r * cp) * st);
  tu = vec3(-st, 0.0, ct);
  tv = vec3(-sp * ct, cp, -sp * st);
  // the arms stand on the raised ground, leaning a little down its flanks
  n = normalize(-vec3(cp * ct, sp, cp * st) - (tu * slope.x + tv * slope.y) * 0.5);
}

// how many hue steps from the wall's first a place is: two waves round ring and tube (whole counts, so they close)
uniform float uSpread;
float patches(float th, float ph) {
  return 1.2 * sin(th + ph + 1.2 * sin(2.0 * th - ph) - uFlow * 0.23) + 0.35 * sin(3.0 * th - 2.0 * ph - uFlow * 0.4);
}

//// VERTEX
#version 300 es
precision highp float;
//// SEEN
layout(location = 0) in vec3 aMesh;  // along the arm 0..1, angle round it, how far onto the rounded tip 0..1
layout(location = 1) in vec4 aRoot;  // ring angle, tube angle, chance, length
uniform float uLap;     // added to a root's ring angle, the built angle from the eye
uniform vec4 uKick[3];  // where it landed, and its age in seconds
uniform float uAlive;   // how hard the currents run (energy)
uniform float uStretch; // a drop's
uniform float uBass;
uniform float uCore;    // 1 the core's pass, 0 the skin's
uniform float uLength, uThickness, uTaper, uCurl, uDensity, uSway, uReach;
out vec3 vBuilt;
out vec3 vNormal;
out float vHue;
out float vS;
out float vGlow;
out float vAngle;
out float vLength;
out float vChance;
out float vKick;
out float vVisit;
out float vClear;

// 1 seen clear, towards 0 the deeper the line from the eye to w runs under the ground (soft, so no outline)
float unhidden(vec3 w) {
  if (uBulge[0].z + uBulge[1].z + uBulge[2].z + uBulge[3].z <= 0.0) return 1.0;
  float under = 0.0;
  for (int i = 1; i <= 4; i++) {
    vec3 q = builtAt(mix(uEye, w, float(i) / 4.5));
    vec2 c = vec2(length(q.xz) - RING, q.y);
    vec2 slope;
    under = max(under, length(c) - (TR - rise(atan(q.z, q.x), atan(c.y, c.x), slope)));
  }
  return 1.0 - 0.9 * smoothstep(0.0, 1.2, under);
}

// the eye's way some seconds back: round the ring behind it
vec3 back(vec3 eye, float seconds) {
  float a = seconds * 0.6667; // FLY_SPEED / RING
  return vec3(eye.x * cos(a) + eye.z * sin(a), eye.y, eye.z * cos(a) - eye.x * sin(a));
}

void main() {
  float th = aRoot.x, ph = aRoot.y, h = aRoot.z;
  float h2 = fract(h * 91.7), h3 = fract(h * 517.3);
  // thinned by chance, evenly over the wall: an arm left out is put outside the picture
  if (fract(h * 331.1) >= uDensity) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
  vec3 eye = builtAt(uEye);
  vec3 fwd = normalize(builtAt(uEye + 0.05 * uFwd) - eye);
  vec3 root, n, tu, tv;
  float swell;
  wall(th, ph, root, n, tu, tv, swell);
  // the whole circle's further passes draw only what lies behind: an arm well ahead has nothing there
  if (uSeam != 0.0 && dot(root - eye, fwd) > 2.5) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
  float len = aRoot.w * uLength;

  // the currents: two waves travelling through the field (whole counts, so they close round ring and tube), each arm a
  // little behind its neighbour up-current
  float t = uFlow;
  vec2 flow = vec2(
    sin(7.0 * th + 2.0 * ph - 1.3 * t) + 0.7 * sin(3.0 * th - 3.0 * ph + 0.8 * t + 2.0),
    sin(5.0 * th - 2.0 * ph - 0.9 * t + 1.0) + 0.7 * sin(9.0 * th + 4.0 * ph + 0.6 * t));
  vec3 bend = (tu * flow.x + tv * flow.y) * (0.22 + 0.5 * uAlive) * uSway;
  float breath = sin(1.3 * t - 4.0 * th + ph);
  len *= 1.0 + 0.09 * breath + 0.12 * uBass + 0.2 * uStretch;
  bend *= 1.0 - 0.75 * uStretch;
  // the tip curls on its own time
  float turn = t * (0.7 + h2) + h * TAU;
  vec3 curl = (tu * cos(turn) + tv * sin(turn)) * (0.35 + 0.7 * h3) * (1.0 - 0.7 * uStretch) * uCurl;

  // they notice you: each follows where the eye was a moment ago (its own moment), so the field trails after you
  float moment = floor(h3 * 3.999);
  vec3 seenEye = back(eye, moment == 0.0 ? 0.0 : moment == 1.0 ? 0.35 : moment == 2.0 ? 0.8 : 1.4);
  vec3 mid = root + n * len * 0.7;
  float near = smoothstep(2.1, 0.7, distance(mid, seenEye)) * smoothstep(0.15, 0.4, h2 + 0.3) * min(uReach, 1.15);
  vec3 toSeen = normalize(seenEye - root);
  vec3 want = (toSeen - n * dot(toSeen, n)) * 1.5;
  bend = mix(bend, want, near * 0.85);
  len *= 1.0 + 0.22 * near;

  // now and then one reaches right across the way ahead, and draws back as you arrive
  float ahead = wrapped(th - uAt) * RING;
  float turnOfReach = floor(t / 4.0 + h * 13.0);
  float reach = step(h2, 0.0035 * uReach) * step(fract(sin(turnOfReach * 12.9898 + h * 78.2) * 43758.5), 0.6)
    * smoothstep(4.5, 3.0, ahead) * smoothstep(0.3, 1.4, ahead);
  if (reach > 0.0) {
    vec3 across = eye + fwd * ahead * 0.8 - root;
    len = mix(len, min(length(across) * 1.25, 2.9 * uLength), reach);
    n = normalize(mix(n, normalize(across), reach));
    // it feels its way over: an arc with a slow snaking in it, its tip hooked
    vec3 aside = normalize(cross(n, fwd));
    bend = mix(bend, aside * (1.3 * sin(t * 1.9 + h * TAU)) + curl + fwd * 0.7, reach);
  }

  // a few pass really close: each reaches to a point just beside the eye's way, on its own side, so none crosses it
  float visit = step(abs(h2 - 0.5), 0.0015) * smoothstep(3.4, 2.2, ahead) * smoothstep(-0.7, 0.0, ahead) * min(uReach, 1.0);
  if (visit > 0.0) {
    vec3 own = root - eye;
    own -= fwd * dot(own, fwd);
    vec3 goal = eye + normalize(own) * 0.3 + fwd * clamp(ahead * 0.6, 0.25, 1.6) - root;
    len = mix(len, min(length(goal) * 1.08, 2.8 * uLength), visit);
    n = normalize(mix(n, normalize(goal), visit));
    bend = mix(bend, curl * 0.3, visit);
    curl *= 1.0 - 0.7 * visit;
  }

  // a kick's flinch, running off through the field: each arm draws in and away as the front reaches it, and its light runs
  // down from the tip
  float flinch = 0.0;
  float running = 0.0;
  float kickLight = 0.0;
  for (int i = 0; i < 3; i++) {
    float age = uKick[i].w;
    if (age < 0.0 || age > 5.0) continue;
    // the wave starts as a ring about the eye's own reach, so the arms near you flinch at once
    float far = max(distance(root, uKick[i].xyz) - 1.8, 0.0);
    float since = age - far / 4.0; // the wave runs 4 units a second
    if (since < 0.0) continue;
    float f = (1.0 - exp(-since * 30.0)) * exp(-since * 3.0) * exp(-far * 0.08);
    vec3 away = normalize(root - uKick[i].xyz);
    bend += (away - n * dot(away, n)) * f * 4.0;
    flinch += f;
    float at = (aMesh.x - (1.05 - since * 1.7)) / 0.16;
    float lit = exp(-at * at) * exp(-far * 0.14) * exp(-since * 1.2);
    running += lit;
    // the light on top comes up over a few frames: on every tip in one frame it read as a flash
    kickLight += lit * smoothstep(0.0, 0.14, since);
  }
  len *= 1.0 - 0.75 * min(flinch, 1.0);
  vKick = kickLight;

  // round bends: a hard pull is held to what the three legs can share without a corner, and each leg turns as much
  // further than the last
  bend *= 1.1 / max(length(bend), 1.1);
  vec3 d1 = normalize(n + bend * 0.45 + curl * 0.05);
  vec3 d2 = normalize(n + bend * 0.95 + curl * 0.35);
  vec3 d3 = normalize(n + bend * 1.45 + curl * 0.75);
  vec3 p1 = root + d1 * len * 0.36;
  vec3 p2 = p1 + d2 * len * 0.34;
  vec3 p3 = p2 + d3 * len * 0.3;
  float s = aMesh.x, u = 1.0 - s;
  vec3 p = u * u * u * root + 3.0 * u * u * s * p1 + 3.0 * u * s * s * p2 + s * s * s * p3;
  vec3 tan = normalize(3.0 * u * u * (p1 - root) + 6.0 * u * s * (p2 - p1) + 3.0 * s * s * (p3 - p2));
  vec3 side = normalize(cross(tan, abs(dot(tan, tv)) < 0.95 ? tv : tu));
  vec3 bin = cross(tan, side);
  // a ripple running out to the tip
  p += side * sin(s * 7.0 - t * (2.2 + h) + h * TAU) * s * s * 0.05 * (0.5 + uAlive);
  // one reaching over snakes along its whole length: never a straight bar
  p += bin * sin(s * 8.0 - t * 2.6 + h * TAU) * s * 0.2 * reach;

  // nothing through the eye: an arm's middle line is pushed round the eye and the short way ahead of it, and the arm
  // thins as it comes near. (Pushing its skin instead would open the tube up around the eye.)
  vec3 rel = p - eye;
  // eased at both ends, not clamped: a clamp puts a corner into an arm that passes there
  float k = 0.4 + 0.4 * tanh((dot(rel, fwd) - 0.4) / 0.4);
  vec3 off = rel - fwd * k;
  float l = length(off);
  float clear = mix(0.45, 0.24, visit);
  if (l < 2.0 * clear) p = eye + fwd * k + (off + side * 1e-3) / length(off + side * 1e-3) * (clear + l * l / (4.0 * clear));
  float thick = 0.066 * uThickness * (1.0 - uTaper * s) * (0.8 + 0.45 * h3) * (1.0 + 0.25 * flinch) * (1.0 + 0.4 * reach);
  float away = distance(p, eye);
  // far off an arm is drawn fatter (and dimmer), so that the far wall is soft light and not a grain of thin lines
  thick *= mix(mix(0.4, 1.0, smoothstep(0.4, 1.4, away)), 0.85, visit) * (1.0 + 0.55 * clamp(away - 2.0, 0.0, 1.6));
  thick *= mix(1.2, 0.34, uCore);
  float cap = aMesh.z * 1.5708;
  vec3 out3 = cos(aMesh.y) * side + sin(aMesh.y) * bin;
  vec3 normal = normalize(out3 * cos(cap) + tan * sin(cap));
  p += (out3 * cos(cap) + tan * sin(cap)) * thick;

  // the hue, counted in steps from one of the wall's three to the next: whole patches of the wall have their own, moving
  // on with time; an arm is one step further at its tip than at its root; one in eleven is a step off its patch
  vHue = uSpread * (patches(th, ph) + 0.75 * smoothstep(0.35, 0.85, s) + 0.12 * (h3 - 0.5) + step(0.91, h2) * 0.8) + uFlow * 0.07;
  vGlow = running * 1.6 + reach * 0.25 * s + near * (0.25 * s * s + exp(-pow((s - 1.0 + fract(t * 0.9 + h)) / 0.12, 2.0)) * 0.6);
  vGlow += smoothstep(0.82, 1.0, s) * (0.3 + 0.2 * breath);
  // the arms on a swell burn brighter, so that the whole raised ground is seen coming
  vGlow += min(swell, 1.0) * (0.12 + 0.3 * s);
  vAngle = aMesh.y;
  vLength = len;
  vChance = h;
  vS = s;
  vVisit = visit;
  vBuilt = p;
  seen(p, normal, th + uLap + wrapped(atan(p.z, p.x) - th));
  vNormal = normalize(vT * normal);
  vClear = unhidden(vW);
}

//// FRAGMENT
#version 300 es
precision highp float;
//// MARKS
uniform vec3 uEye;
uniform float uFlow;
uniform float uCore;
uniform float uClearness, uInner, uRim;
//// PAL
//// SEAM
in vec3 vW;
in vec3 vBuilt;
in vec3 vNormal;
in float vHue;
in float vS;
in float vGlow;
in float vAngle;
in float vLength;
in float vChance;
in float vKick;
in float vVisit;
in float vClear;
out vec4 color;
void main() {
  uncrossed();
  seam();
  vec3 n = normalize(vNormal);
  vec3 toEye = uEye - vW;
  float far = length(toEye);
  float face = abs(dot(n, toEye / far));
  vec3 hue = pal(vHue);
  float deep = smoothstep(0.02, 0.75, vS); // dark between the roots
  float fog = exp(-max(far - 1.2, 0.0) * 0.68);
  float close = smoothstep(2.0, 0.6, far);
  // light running out along the inside of the arm
  float run = pow(0.5 + 0.5 * sin(vS * vLength * 9.0 - uFlow * 3.2 + vChance * 40.0), 6.0);
  vec3 c;
  if (uCore > 0.5) {
    // close to, the core is a string of small lights
    float beads = mix(1.0, 0.25 + 1.1 * pow(0.5 + 0.5 * cos(vS * vLength * 75.0), 3.0), close);
    c = hue * (0.2 + 0.7 * run + 0.7 * vGlow) * beads + hue * run * run * 0.14;
    c *= (0.2 + 0.8 * deep) * uInner * mix(0.45, 1.0, uClearness);
  } else {
    float rim = pow(1.0 - face, 2.5);
    // the less clear the glass, the more its whole body holds the light
    float milk = mix(0.22, 0.004, uClearness) * face;
    c = hue * (0.008 + milk + 0.55 * rim * uRim + 0.08 * run * uInner + 0.2 * vGlow);
    // seen close: rings in the skin, and two rows of suckers, each with its own small light
    float ring = pow(0.5 + 0.5 * cos(vS * vLength * 48.0), 14.0);
    vec2 cell = vec2(fract(vS * vLength * 14.0) - 0.5, (abs(fract(vAngle / 6.2831853) - 0.5) - 0.16) * 6.0);
    float sucker = smoothstep(0.34, 0.25, length(cell)) * smoothstep(0.08, 0.2, length(cell));
    c += (hue * ring * 0.3 + pal(vHue + 1.0) * sucker * 0.85) * close * (0.4 + 0.6 * face);
    // a visitor is sharp: a harder edge, and its suckers lit
    c += (hue * pow(1.0 - face, 6.0) * 0.6 + pal(vHue + 1.0) * sucker * 0.8 + hue * 0.03) * vVisit;
    c *= 0.12 + 0.88 * deep;
  }
  // one right by the eye fades (it would fill the picture and be gone a moment later), but not a visitor
  c *= mix(fog * (0.1 + 0.9 * smoothstep(0.45, 1.6, far)), 0.9, vVisit);
  // a kick's light, on top and hardly fogged, so that the wave is seen running off
  if (uCore < 0.5) c += hue * vKick * 0.7 * (0.05 + 0.95 * deep) * exp(-max(far - 1.0, 0.0) * 0.2) * smoothstep(0.35, 1.3, far);
  // the light inside is the whole arm's too: the core alone is too thin to be seen change
  c = marked(c * vClear * (0.3 + 0.7 * uInner), vBuilt);
  // bright keeps its hue (all channels scaled together, none clipped alone), and each layer covers what is behind by its
  // own brightness, so that a crowd of arms of different hues never adds up to white
  c /= 1.0 + 0.3 * max(c.r, max(c.g, c.b));
  float peak = max(c.r, max(c.g, c.b));
  color = vec4(c / max(peak, 1.0), min(peak, 1.0) * 0.7);
}

//// GROUND
#version 300 es
precision highp float;
//// SEEN
layout(location = 0) in vec2 aAt; // along the ring -1..1 round the eye, tube angle
uniform float uSpan; // the built angle that 1 is
out float vHue;
out float vSwell;
out vec3 vNormal;
void main() {
  float rel = aAt.x * uSpan;
  float th = uAt + rel;
  vec3 p, n, tu, tv;
  wall(th, aAt.y, p, n, tu, tv, vSwell);
  p -= n * 0.04;
  // the ground's own normal (the arms' leans less)
  vec3 a, b, c, d, e;
  float h;
  wall(th + 0.02, aAt.y, a, c, d, e, h);
  wall(th, aAt.y + 0.03, b, c, d, e, h);
  vec3 ground = normalize(cross(a - p, b - p));
  vHue = uSpread * patches(th, aAt.y) + uFlow * 0.07;
  seen(p, ground, rel);
  vNormal = normalize(vT * ground);
}

//// SOIL
#version 300 es
precision highp float;
//// MARKS
uniform vec3 uEye;
//// PAL
//// SEAM
in vec3 vW;
in vec3 vNormal;
in float vHue;
in float vSwell;
out vec4 color;
void main() {
  uncrossed();
  seam();
  // dark water and dark ground. A swell's ground is lit, brightest down its flanks, with no line drawn on it: any
  // curve longer than an arm reads as an outline
  vec3 toEye = uEye - vW;
  float far = length(toEye);
  float rim = 1.0 - abs(dot(normalize(vNormal), toEye / far));
  float up = smoothstep(0.05, 0.8, vSwell);
  // gone where the ground is seen edge-on, so that it has no outline
  vec3 c = pal(vHue) * 0.008 + pal(vHue + 1.0) * up * (0.06 + 0.55 * rim * rim) * smoothstep(0.0, 0.45, 1.0 - rim);
  color = vec4(vec3(0.0, 0.004, 0.011) + c * exp(-far * 0.2), 1.0);
}

//// LIGHT
#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uRes;
uniform float uGain, uDim; // the show's light; and what a drop takes of it, so that the water stays dark
out vec4 fragColor;
void main() {
  fragColor = vec4(pow(texture(uScene, gl_FragCoord.xy / uRes).rgb, vec3(2.2)) * uGain * uDim * 0.92, 1.0);
}
`,An=1.5,be=`
uniform float uAt;    // where the eye is round the ring
uniform vec2 uWarp;   // where the wave's squeeze is round the ring, and how deep
uniform float uPush;  // what the kick takes of the section
uniform float uRing;  // the seen ring's radius
const float RING = ${T.toFixed(1)};
float wrapped(float a) { return a - 6.2831853 * floor(a / 6.2831853 + 0.5); }
// how much of the section is left at th, and in z how fast that changes along the ring
vec2 squeezed(float th) {
  float away = wrapped(th - uWarp.x) * RING;
  float dip = uWarp.y * exp(-away * away / 2.0);
  return vec2(1.0 - dip - uPush, dip * away * RING);
}
// the built angle of what is seen at w
float builtAngle(vec3 w) { return uAt + wrapped(atan(w.z, w.x) - uAt) * uRing / RING; }
// how much the bend presses the wall together along the ring, at this far outward of the centre line: a march steps less there
float stretchAt(float x) { return clamp(RING * (uRing + x) / (uRing * max(RING + x, 0.2)), 0.3, 1.0); }
`,Rn=`
uniform vec3 uShape;  // the section wide, tall, and its turns a lap
mat2 sectionAt(float th, float left) {
  float a = uShape.z * wrapped(th - uAt);
  return mat2(cos(a), sin(a), -sin(a), cos(a)) * mat2(uShape.x, 0.0, 0.0, uShape.y) * left;
}
mat3 frameAt(float th) {
  vec3 out3 = vec3(cos(th), 0.0, sin(th));
  return mat3(out3, vec3(0.0, 1.0, 0.0), vec3(-out3.z, 0.0, out3.x));
}
// th: the built angle; M: sectionAt; q: the seen section (outward, up); r: the built point's distance from the ring's axis;
// left: squeezed; at: the seen angle
mat3 turnOf(float th, mat2 M, vec2 q, float r, vec2 left, float at) {
  // the warp's slope, in the ring's own axes (outward, up, along): the section's, and what changes along the ring
  vec2 along = (uShape.z * vec2(-q.y, q.x) + q * (left.y / left.x)) / r;
  mat3 slope = mat3(vec3(M[0], 0.0), vec3(M[1], 0.0), vec3(along, max(uRing + q.x, 0.02) * RING / (uRing * r)));
  return frameAt(at) * transpose(inverse(slope)) * transpose(frameAt(th));
}
`,Sn=`
float gStretch = 1.0; // stretchAt the last point builtAt was asked for
vec3 builtAt(vec3 w) {
  float th = builtAngle(w);
  vec2 q = inverse(sectionAt(th, squeezed(th).x)) * vec2(length(w.xz) - uRing, w.y);
  gStretch = stretchAt(q.x);
  return vec3(cos(th) * (RING + q.x), q.y, sin(th) * (RING + q.x));
}
mat3 turnAt(vec3 w) {
  float th = builtAngle(w);
  vec2 left = squeezed(th);
  mat2 M = sectionAt(th, left.x);
  vec2 q = vec2(length(w.xz) - uRing, w.y);
  return turnOf(th, M, q, RING + (inverse(M) * q).x, left, atan(w.z, w.x));
}
`,kn=`
${be}
${Rn}
uniform vec3 uEye;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uFwd;
uniform vec4 uLens;   // across, up, the lens shifted sideways, 1 for the whole circle
uniform vec2 uDepth;  // near and far
uniform float uSeam;  // the whole circle's further passes: what lies behind the eye, a turn over to the right (1) or left (-1)
out vec3 vW;          // the point as it is seen
out mat3 vT;          // the normals' turn
out vec2 vAhead;      // across and ahead of the eye
out float vFar;       // how far round the seen ring from the eye: past a half turn is not drawn (the ring would overlap itself)
// rel: the built angle from the eye, not wrapped
void seen(vec3 p, vec3 n, float rel) {
  float th = uAt + rel;
  // signed: the gyroid's deepest points lie past the built ring's axis
  float r = dot(p.xz, vec2(cos(th), sin(th)));
  vec2 left = squeezed(th);
  mat2 M = sectionAt(th, left.x);
  vec2 q = M * vec2(r - RING, p.y);
  vFar = rel * RING / uRing;
  float at = uAt + vFar;
  float round = max(uRing + q.x, 0.02); // the tightest ring's inner wall is pressed against its axis, not through it
  vec3 w = vec3(cos(at) * round, q.y, sin(at) * round);
  vW = w;
  vT = turnOf(th, M, q, max(r, 0.05), left, at);
  vec3 d = w - uEye;
  vec3 v = vec3(dot(d, uRight), dot(d, uUp), dot(d, uFwd));
  vAhead = v.xz;
  if (uLens.w > 0.5) {
    float turn = atan(v.x, v.z);
    bool behind = abs(turn) > 1.5707963;
    if (uSeam > 0.0 && turn < 0.0) turn += 6.2831853;
    if (uSeam < 0.0 && turn > 0.0) turn -= 6.2831853;
    gl_Position = uSeam != 0.0 && !behind ? vec4(0.0, 0.0, 2.0, 1.0) : vec4(turn / 3.14159265, uLens.y * v.y / length(v.xz), length(d) / 30.0 - 1.0, 1.0);
  } else {
    float near = uDepth.x;
    float far = uDepth.y;
    gl_Position = vec4(v.x * uLens.x - v.z * uLens.z, v.y * uLens.y, (v.z * (far + near) - 2.0 * far * near) / (far - near), v.z);
  }
}
`,We=`
uniform float uLoop;
vec3 marked(vec3 col, vec3 p) {
  float th = atan(p.z, p.x);
  if (uWarp.y > 0.0) {
    float away = wrapped(th - uWarp.x) * RING;
    col *= 1.0 + 3.0 * uWarp.y * exp(-away * away / 1.2);
  }
  if (uLoop == 0.0) return col;
  float six = fract(th / 6.2831853) * 6.0;
  float band = floor(six) + smoothstep(0.8, 1.0, fract(six));
  vec3 hue = clamp(abs(mod(band + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0) * 0.9 + 0.1;
  return col * mix(vec3(1.0), hue * 1.9, 0.38 * uLoop);
}
`,Tn=`
uniform vec4 uLens;
uniform vec2 uSize;
in vec2 vAhead;
in float vFar;
void uncrossed() {
  if (abs(vFar) > 3.14159265) discard;
  if (uLens.w < 0.5) return;
  float a = (gl_FragCoord.x / uSize.x * 2.0 - 1.0) * 3.14159265;
  vec2 ahead = normalize(vAhead);
  if (dot(ahead, vec2(sin(a), cos(a))) < 0.95 || length(fwidth(ahead)) < 3.14159265 / uSize.x) discard;
}
`,Eo=`#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uRes;
uniform float uOpen; // 0: the full mirror; 1: none, the seams having slid from the centre to the right and top edges
out vec4 fragColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 at = uOpen > 0.0 ? min(uv, 1.0 + uOpen - uv) : 0.5 - abs(uv - 0.5);
  fragColor = vec4(texture(uScene, at).rgb, 1.0);
}
`,Ao=`uniform vec3 uWave;
vec3 waved(vec3 c, float away) {
  if (uWave.x == 0.0) return c;
  float a = uWave.x * sin(6.2831853 * (away * uWave.z - uWave.y));
  vec3 k = vec3(0.57735);
  return max(c * cos(a) + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - cos(a)), 0.0);
}
`,en="out vec4 fragColor;",Ro="fragColor = vec4(col, 1.0);";function X(e,t,o){if(!e.includes(t))throw new Error(`ring: the look no longer says "${t}"`);return e.replace(t,()=>o)}function Ln(e,t,o,a=""){const s=X(e,en,`uniform float uGain;
${t}${o?Ao:""}${wt}${en}`);return X(s,Ro,`${a}fragColor = vec4(warmDark(${o?`waved(col, ${o})`:"col"} * uGain), 1.0);`)}const So=`uniform float uReach;
#define REACH uReach
#define NORMAL(n) normalize(vT * (n))
#define BUILT(d) normalize((d) * vT)
#define WORLD vW
`,ko=()=>[ze,Ln(Ft+So+bo,`${be}${Rn}${Sn}${We}`,null,`col = marked(col, vP);
  `)];function To(){const[e,t]=xo.split(/^\/\/\/\/ (?:VERTEX|FRAGMENT|FOLD)\s*$/m).slice(1).map(s=>s.trim().replace(`
`,`
${vo}`)),o=`${X(e,"void main()","void wallMain()")}
${kn}
void main() {
  wallMain();
  // the band's angle runs once round the loop as s does, within a half turn of it: so it is continuous over every triangle
  float along = 6.2831853 * aSA.x - 3.14159265;
  float th = along + wrapped(atan(vP.z, vP.x) - along);
  int lap = gl_InstanceID == 2 ? -1 : gl_InstanceID; // the loop's repeats: the eye's own, ahead, behind
  seen(vP, vN, th - wrapped(uAt) + 6.2831853 * float(lap));
  vP = vW;
  vN = normalize(vT * vN);
}
`,a=`${be}${We}${Tn}`;return[o,Ln(t,a,"length(vP - uEye)",`uncrossed();
  col = marked(col, vP);
  `)]}const Lo=`uniform vec3 uPal[3];
vec3 pal(float t) {
  float x = mod(t, 3.0);
  int i = int(min(x, 2.999));
  return mix(uPal[i], uPal[i == 2 ? 0 : i + 1], smoothstep(0.35, 0.65, fract(x)));
}
`,Mo=`void seam() {
  float a = (gl_FragCoord.x / uSize.x * 2.0 - 1.0) * 3.14159265;
  if (uLens.w > 0.5 && dot(normalize(vAhead), vec2(sin(a), cos(a))) < 0.999) discard;
}
`;function Fo(){const[e,t,o,a,s,r]=yo.split(/^\/\/\/\/ (?:WALL|VERTEX|FRAGMENT|GROUND|SOIL|LIGHT)\s*$/m).slice(1).map(h=>h.trim()),i=h=>X(h,"//// SEEN",`${kn}${Sn}${e}`),l=h=>X(X(h,"//// MARKS",`${be}${We}${Tn}`),`//// PAL
//// SEAM`,Lo+Mo);return{arms:[i(t),l(o)],ground:[i(a),l(s)],light:[ze,r]}}const Po=()=>[ze,Eo],No=1.2,_o=Oe*4,nn=1.5,Io=ne/2,Oo=.4,Uo=.15,zo=8;function Bo(e,t,o,a,s){a&&(e.snap=1),e.snap*=Math.exp(-o/zo),e.snapped+=(e.snap-e.snapped)*(1-Math.exp(-t/Uo));const r=I.indexOf(q),i=ae(q,e.knobs[r].now),l=Math.sin(2*Math.PI*e.drift/_o),h=q.range[l>0?1:0],u=Math.abs(l)*Math.min(1,2*e.level)*Math.log(h/i);e.breathSpeed+=((u-e.breath)/nn**2-2*e.breathSpeed/nn)*t;const p=.95*Io/(i*Math.exp(e.breath));e.breathSpeed=Math.min(p,Math.max(-p,e.breathSpeed)),e.breath+=e.breathSpeed*t,s&&([e.breath,e.breathSpeed]=[u,0]);const c=i*Math.exp(e.breath)*(1-Oo*e.level*e.snapped);e.eye.ring=z+Math.min(q.range[1],Math.max(q.range[0],c))}const tn=8,Do=5.5;function Co(e,t,o){const a=ve();e.armPal=e.armPal?$n(e.armPal,a,1-Math.exp(-t/1.5),e.armTurns):a;const s=Ke.ear.heard,r=Ke.kind!==null,i=e.level*(r?s.breakdown?0:s.bass:.35+.35*Math.sin(2*Math.PI*e.beats/24));e.bass=r?e.bass+(i-e.bass)*(1-Math.exp(-t/(i>e.bass?.25:1.1))):i;const l=ge.find(c=>c.id==="flow"),h=ae(l,e.knobs[I.indexOf(l)].now)*(1+.3*e.level*Math.sin(2*Math.PI*e.beats/127));if(e.armTime=e.armTime===null?me(e.drift):e.armTime+o*G*h,e.ringLook!=="tentacles")return e.swells=[],[0,0];const u=dn(e.eye,e.drift);if(e.level>0&&e.beats>=e.nextSwell){e.nextSwell=(Math.floor(e.beats/tn)+1)*tn;const c=O(e.seed*31+e.nextSwell);e.swells=[...e.swells.slice(-3),{th:u+Do/T,ph:c()*2*Math.PI,wide:2.5+.5*c(),size:1.8+.8*e.level,born:e.beats}]}const p=[0,0];for(const c of e.swells){const d=(c.th-u-2*Math.PI*Math.round((c.th-u)/(2*Math.PI)))*T,g=Math.min(1.5,bn(e,c.born,c.size))*Math.exp(-(((d-.6)/2.2)**2))*.8;p[0]+=Math.cos(c.ph)*g,p[1]-=Math.sin(c.ph)*g}return p}function Ho(e,t,o,a){e.turned=Math.min(1,e.turned+o/No),e.ringWant&&t.ready(e.ringWant)&&(e.turned=0,e.ringLook=e.ringWant,e.ringWant=null);const{change:s,slowStep:r,lastBeats:i}=nt(e,t,o,a,e.eye.wander);s&&(e.ringWant=Lt(e.ringLook));const l=gt(i,e.beats)&&e.level>=vt,h=Dt(e.waveHeld,e.beats,e.level),u=e.view?.pano;return e.view=Bt(e.view,It(_t(ae(Se,e.knobs[I.indexOf(Se)].now),e.beats,e.visit)),h,o),u!==void 0&&u!==e.view.pano&&(e.turned=0),Bo(e,o,r,l,t.settled),Qt(e.eye,{wave:h,dodge:Co(e,o,r),view:Mn(e),keys:et,dragging:Jn.dragging,fly:e.fly,dt:o,passed:r,drift:e.drift,spin:Be(e.ringLook,e.drift),drop:l,heldBeat:t.heldBeat}),s!==null}const Mn=e=>e.view?{view:e.view,aside:Nt[e.ringLook],beats:e.beats}:void 0,Go=e=>An*Math.tan(.4*Math.acos(1-.8*z/e)),Wo=.1,qo=.022,Ko={gyroid:.4,hilbert:.5,tentacles:0},Xo=1.8,$o=.25,Vo=.1,Yo=.4;function jo(e,t,o){const a=t/8-Math.round(t/8),s=1-o*Math.exp(-((2*Math.PI*T*a)**2)/2),r=[e.ring*Math.cos(e.th),0,e.ring*Math.sin(e.th)];return{...e,pos:e.pos.map((i,l)=>r[l]+(i-r[l])*s)}}function Zo(e){const t=e-Math.floor(e),o=t<.25?t/.25:(1-t)/.75;return o*o*(3-2*o)}function ye({pos:e,right:t,up:o,fwd:a},s,r,i,l,{width:h,height:u}){const p=h/u,c=Qo(s,i,p)/(s.pano?1:r);return{uEye:F("vec3",e),uRight:F("vec3",t),uUp:F("vec3",o),uFwd:F("vec3",a),uLens:m("vec4",c/p,s.pano?p/Math.PI:c,l*(2/p),s.pano),uDepth:m("vec2",.05,60),uSeam:m("float",0)}}const Qo=(e,t,o)=>e.lens&&!e.pano?t+(o/Math.tan(e.lens*Math.PI/360)-t)*e.weight:t;function Jo(e,t,o){const a=hn(e.level),s=e.place===null?e.beats/yt:0,r=s-Math.floor(s),i=Math.floor(s)+r*r*(3-2*r)+4*O(e.seed)()+$o*o;return{uForm:m("vec4",a.morph,i%4,a.breathe,Vo*Math.min(1,(t.wide>0?o:0)+t.surge))}}const on=6,Q=10,ea=1.5,Ee=4,J=7,na=1,ta=.9,oa=.7,aa=.22,sa=.45,ra=.6,se=(e,t,o)=>{const a=Math.min(1,Math.max(0,(o-e)/(t-e)));return a*a*(3-2*a)};function ia(e,t,o,a,s){const r=Ie(e.armPal??ve()).map(f=>Math.pow(f,2.2)),i=O(e.visit),l=[],h=[],u=[],p=(f,v,y,E)=>{const k=t+f/T,R=z-y,S=T+R*Math.cos(v);return l.push(S*Math.cos(k),R*Math.sin(v),S*Math.sin(k),E),k},c=(f,v)=>{const y=r.slice(3*(f%3),3*(f%3)+3);h.push(...y.map(E=>E/Math.max(...y,.05)*v))};for(let f=0;f<on;f++){const v=(f%2?-1:1)*(.35+.9*i()),y=(((f+i())/on*Q+v*o)%Q+Q)%Q,E=2.39996*f+6.28*i()+.12*v*o,k=-.65-.45*Math.sin(1.7*f+.21*o);p(y-ea,E,k,.35+.45*a),u.push(0,0,0),c(f,se(0,1.2,y)*se(0,3,Q-y)*(.45+.55*a)*(1+s))}const d=e.beats-Math.floor(e.beats),g=e.beats+ra*e.level*(d*d*(3-2*d)-d);for(let f=0;f<Ee;f++){const v=f%2?-1:1,y=v*(v>0?ta:oa)*(.8+.4*i()),E=(((f+.5*i())/Ee*J+y*g)%J+J)%J,k=f*2*Math.PI/Ee+6.28*i()+v*aa*g,R=.6+.5*i(),S=p(E-na,k,z-R,.4+.4*a),A=-v*sa;u.push(-Math.sin(S)*A,0,Math.cos(S)*A),c(f+1,se(0,.8,E)*se(0,2.5,J-E)*(.6+.4*a)*(1+s))}return{uLampAt:F("vec4",l),uLampHue:F("vec3",h),uLampTail:F("vec3",u)}}function la(e,t){const o=e.place!==null,a=me(o?0:e.drift),s=e.view,r=ae(ke,e.knobs[e.list.indexOf(ke)].now),i=pn(e.eye,o?0:e.drift,Be(e.ringLook,o?0:e.drift),Mn(e),e.place),l=jo(i,e.beats,s.wave),h=o?0:e.travel,u=e.level*Zo(e.beats),p=m("vec2",t.width,t.height),c=hn(e.level),d=o?bt(0,e.beats,0,e.seed):Rt(e),g=(B,xe)=>(o?0:e.eye.wander)*Math.sin(2*Math.PI*(e.drift+e.ahead)/B+xe),f={uTime:m("float",a+(o?0:e.ahead)*G*.3),uGain:m("float",(1+Wo*u)*(1+.25*e.level*g(160,0))*(1+Ko[e.ringLook]*e.level)),uPal:F("vec3",Vn(xt(),c.spread,h).map(B=>Math.pow(B,2.2))),uWave:m("vec3",.25*c.wave*(1+.5*d.spark+.5*d.surge),2*h,.22+.1*g(256,2))},v=ao(e,d),y={...v.uniforms,uBeat:m("float",e.beats),uKick:m("float",Math.min(1.5,v.kick*(.5*u+d.surge)))},E=c.swell*(1+.4*g(192,4))*(.35+.65*Math.min(1,d.shape+d.surge+.5*d.build)),k=m("vec3",E,h*Math.PI,Math.round(14*T/6)),R=l.th+2*Math.PI*(1-e.beats/8%1),S={uRing:m("float",l.ring),uAt:m("float",l.th%(2*Math.PI)),uWarp:m("vec2",R%(2*Math.PI),s.wave),uPush:m("float",qo*u)},A={uLoop:m("float",s.loop)},M=Math.max(1,Math.round(T/3)),P=Math.min(.45,.4*(l.ring/z-1)),W={uShape:m("vec3",1+P*s.flat,1-.3*s.flat,M*s.flat)},Y={...S,...A,...W,uSize:p};if(e.ringLook==="hilbert"){const B=Math.max(s.weight,Math.min(1,l.off/Yo));return{uniforms:{...f,...y,uHues:F("vec3",Ie(e.armPal??ve()).map(xe=>Math.pow(xe,2.2))),uAlong:m("float",v.along),...to(e,d),...Y,...ye(l,s,r,Xo,0,t)},fold:{uRes:p,uOpen:m("float",B*B*(3-2*B))}}}if(e.ringLook==="tentacles")return{uniforms:{uRes:p,uGain:f.uGain,...Y,...ye(l,s,r,lo,0,t),...co(e,d,l.th%(2*Math.PI))},fold:null};const zn={uRes:p,uCam:F("vec3",l.pos),...f},Bn=Go(l.ring)*(1-e.eye.wander)*(1-s.weight),{uRight:Dn,uUp:Cn,uFwd:Hn,uLens:Gn}=ye(l,s,r,2*An,Bn,t),qe={...zn};delete qe.uWave;const Wn=ia(e,l.th,a,V(we,e,d)[0],.6*y.uKick.value[0]);return{uniforms:{...qe,...Wn,...y,...oo(e,d),...S,...A,...W,...Jo(e,d,u),uRight:Dn,uUp:Cn,uFwd:Hn,uLens:Gn,uSwell:k,uReach:m("float",s.reach)},fold:null}}const H=6e3,$=2*Math.PI;function Fn(e,t){const o=[];for(let a=0;a<e-1;a++)for(let s=0;s<t;s++){const r=a*(t+1)+s,i=r+t+1;o.push(r,i,r+1,r+1,i,i+1)}return new Uint32Array(o)}function re(e,t){const o=[...Array.from({length:e},(s,r)=>[r/(e-1),0]),[1,.4],[1,.75],[1,1]],a=[];for(const[s,r]of o)for(let i=0;i<=t;i++)a.push(s,i/t*$,r);return{mesh:new Float32Array(a),index:Fn(o.length,t)}}function ha(){const e=O(12),t=new Float32Array(H*4);for(let o=0;o<H;o++){const a=(o+e())/H*$,s=o*.6180339887498949%1*$;let r=s;for(let l=0;l<8;l++)r-=(r+z/T*Math.sin(r)-s)/(1+z/T*Math.cos(r));const i=e();t.set([a,r+(e()-.5)*.12,i,.6+.55*e()**1.5],o*4)}return t}function ca(e){const t=(c,d)=>{e.bindBuffer(c,e.createBuffer()),e.bufferData(c,d,e.STATIC_DRAW)},o=(c,d,g)=>{const f=e.createVertexArray();return e.bindVertexArray(f),t(e.ARRAY_BUFFER,c),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,d,e.FLOAT,!1,0,0),t(e.ELEMENT_ARRAY_BUFFER,g),{vao:f,count:g.length}},a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,ha(),e.STATIC_DRAW);const s=({mesh:c,index:d})=>{const g=o(c,3,d);return e.enableVertexAttribArray(1),e.vertexAttribDivisor(1,1),g},r=[s(re(7,4)),s(re(10,7))],i=[s(re(18,5)),s(re(28,10))],[l,h]=[192,96],u=[];for(let c=0;c<=l;c++)for(let d=0;d<=h;d++)u.push(c/l*2-1,d/h*$);const p=o(new Float32Array(u),2,Fn(l+1,h));return e.bindVertexArray(null),{ground(){e.bindVertexArray(p.vao),e.drawElements(e.TRIANGLES,p.count,e.UNSIGNED_INT,0)},arms(c,d,g,f){const v=vn(d),y=E=>Math.floor((c+E)/$*H);for(const[E,k,R]of[[y(-v),y(-.4),r],[y(-.4),y(1.1),i],[y(1.1),y(v),r]])for(const[S,{vao:A,count:M}]of R.entries()){f(1-S),e.bindVertexArray(A),e.bindBuffer(e.ARRAY_BUFFER,a);for(let P=E;P<k;){const W=Math.floor(P/H),Y=Math.min(k,(W+1)*H);g(W*$-c),e.vertexAttribPointer(1,4,e.FLOAT,!1,16,(P-W*H)*16),e.drawElementsInstanced(e.TRIANGLES,M,e.UNSIGNED_INT,0,Y-P),P=Y}}e.bindVertexArray(null)}}}function le(e,t){const o=(i,l)=>{const h=n.createShader(i);return n.shaderSource(h,l),n.compileShader(h),n.attachShader(a,h),h},a=n.createProgram(),s=[o(n.VERTEX_SHADER,e),o(n.FRAGMENT_SHADER,t)];return n.linkProgram(a),{program:a,check:()=>{if(!n.getProgramParameter(a,n.LINK_STATUS))throw new Error(`ring: ${n.getProgramInfoLog(a)}${s.map(i=>n.getShaderInfoLog(i)).join("")}`)}}}function pe(e,t){const{program:o,check:a}=le(e,t);return a(),Pn(o)}function Pn(e){const t=new Map;return{program:e,u:a=>{let s=t.get(a);return s===void 0&&t.set(a,s=n.getUniformLocation(e,a)),s}}}function ua(){const e={data:null},t=new Worker(new URL(""+new URL("meshWorker-BYOzQ7G7.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=o=>{e.data=o.data,t.terminate()},t.postMessage(null),e}function fa(e,t,o){const[a,s]=new Uint32Array(e,0,2),r=n.createVertexArray();n.bindVertexArray(r),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Uint8Array(e,8,a*t),n.STATIC_DRAW);for(const[i,l,h,u,p]of o)n.enableVertexAttribArray(i),n.vertexAttribPointer(i,l,h,u,t,p);return n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ELEMENT_ARRAY_BUFFER,new Uint32Array(e,8+a*t,s),n.STATIC_DRAW),n.bindVertexArray(null),{vao:r,indexCount:s}}function da({texels:e,points:t}){const o=n.createTexture();return n.bindTexture(n.TEXTURE_2D,o),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,t,4,0,n.RGBA,n.FLOAT,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),o}function pa(e,t){const o=ua();let a=null;return()=>a??=o.data&&{...fa(o.data.bytes,e,t),spine:da(o.data.spine)}}function Nn(e,t){for(const o of[1,-1])n.uniform1f(e.u("uSeam"),o),t();n.uniform1f(e.u("uSeam"),0)}function an(e,t=1){e&&(n.bindVertexArray(e.vao),n.drawElementsInstanced(n.TRIANGLES,e.indexCount,n.UNSIGNED_INT,0,t),n.bindVertexArray(null))}let N=null;function _n(e,t,o,a){if(N&&N.width===e&&N.height===t&&N.deep===o)return N;N&&(n.deleteFramebuffer(N.msaa),n.deleteFramebuffer(N.resolved),n.deleteTexture(N.resolvedTexture));const s=o?n.RGBA16F:n.RGBA8,r=p=>{const c=n.createRenderbuffer();return n.bindRenderbuffer(n.RENDERBUFFER,c),n.renderbufferStorageMultisample(n.RENDERBUFFER,p,n.DEPTH_COMPONENT24,e,t),c},i=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,i);const l=n.createRenderbuffer();n.bindRenderbuffer(n.RENDERBUFFER,l),n.renderbufferStorageMultisample(n.RENDERBUFFER,a,s,e,t),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,l),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,r(a));const h=n.createTexture();n.bindTexture(n.TEXTURE_2D,h),n.texImage2D(n.TEXTURE_2D,0,s,e,t,0,n.RGBA,o?n.HALF_FLOAT:n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const u=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,u),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,h,0),N={width:e,height:t,deep:o,msaa:i,resolved:u,resolvedTexture:h},N}const sn=new Map;function ma(e){let t=null;return{ready:()=>!0,draw({uniforms:o}){n.bindFramebuffer(n.FRAMEBUFFER,b.frame),n.viewport(0,0,b.width,b.height),K(t??=pe(...e()),o),n.drawArrays(n.TRIANGLES,0,3)}}}function wa(){const e=pe(...To()),t=pe(...Po()),o=pa(20,[[0,3,n.FLOAT,!1,0],[1,3,n.BYTE,!0,12],[2,2,n.UNSIGNED_SHORT,!0,16],[3,1,n.UNSIGNED_BYTE,!0,15]]);return{ready:()=>o()!==null,draw({uniforms:a,fold:s}){const r=o(),i=_n(b.width,b.height,Re,4);n.bindFramebuffer(n.FRAMEBUFFER,i.msaa),n.viewport(0,0,b.width,b.height),n.clearColor(0,0,0,1),n.clearDepth(1),n.enable(n.DEPTH_TEST),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),K(e,a),r&&(n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,r.spine),n.uniform1i(e.u("uSpine"),1),n.activeTexture(n.TEXTURE0)),an(r,3),a.uLens.value[3]>.5&&Nn(e,()=>an(r,3)),n.disable(n.DEPTH_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,i.msaa),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,i.resolved),n.blitFramebuffer(0,0,b.width,b.height,0,0,b.width,b.height,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,b.frame),K(t,s),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,i.resolvedTexture),n.uniform1i(t.u("uScene"),0),n.drawArrays(n.TRIANGLES,0,3)}}}function ga(){const e=Fo(),t=[le(...e.arms),le(...e.ground),le(...e.light)],[o,a,s]=t.map(({program:l})=>Pn(l)),r=ca(n);let i=!1;return{ready(){return!i&&(!Xe||t.every(({program:l})=>n.getProgramParameter(l,Xe.COMPLETION_STATUS_KHR)))&&(t.forEach(({check:l})=>l()),i=!0),i},draw({uniforms:l}){const h=_n(b.width,b.height,!1,xn?0:2),[u,p]=[l.uAt.value[0],l.uRing.value[0]],c=l.uLens.value[3]>.5,d=(g,f)=>{f(),c&&Nn(g,f)};n.bindFramebuffer(n.FRAMEBUFFER,h.msaa),n.viewport(0,0,b.width,b.height),n.clearColor(0,.004,.011,1),n.clearDepth(1),n.enable(n.DEPTH_TEST),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),K(a,l),d(a,r.ground),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),K(o,l),d(o,()=>r.arms(u,p,g=>n.uniform1f(o.u("uLap"),g),g=>n.uniform1f(o.u("uCore"),g))),n.disable(n.BLEND),n.bindFramebuffer(n.READ_FRAMEBUFFER,h.msaa),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,h.resolved),n.blitFramebuffer(0,0,b.width,b.height,0,0,b.width,b.height,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,b.frame),K(s,l),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,h.resolvedTexture),n.uniform1i(s.u("uScene"),0),n.drawArrays(n.TRIANGLES,0,3)}}}const va={tentacles:ga,gyroid:()=>ma(ko),hilbert:wa},In=e=>{let t=sn.get(e);return t||sn.set(e,t=va[e]()),t},he=e=>In(e).ready();let _=null,ie=null,rn=0,Ae=null;function On(){_&&(n.deleteFramebuffer(_.frame),n.deleteTexture(_.texture),_=null)}function ba(){On();const{width:e,height:t}=b,o=n.createTexture();n.bindTexture(n.TEXTURE_2D,o),n.texImage2D(n.TEXTURE_2D,0,Re?n.RGBA16F:n.RGBA8,e,t,0,n.RGBA,Re?n.HALF_FLOAT:n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST);const a=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,o,0),n.bindFramebuffer(n.READ_FRAMEBUFFER,b.frame),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a),n.blitFramebuffer(0,0,e,t,0,0,e,t,n.COLOR_BUFFER_BIT,n.NEAREST),_={texture:o,frame:a,width:e,height:t}}function xa({texture:e},t){Ae??=pe(tt,Mt),n.bindFramebuffer(n.FRAMEBUFFER,b.frame),n.viewport(0,0,b.width,b.height),n.useProgram(Ae.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,e),n.uniform1i(Ae.u("uImage"),0),n.enable(n.BLEND),n.blendColor(0,0,0,t),n.blendFunc(n.CONSTANT_ALPHA,n.ONE_MINUS_CONSTANT_ALPHA),n.drawArrays(n.TRIANGLES,0,3),n.disable(n.BLEND)}function ya(){const e=x.view.pano;ie&&(ie!==x.ringLook||rn!==e)&&ba(),ie=x.ringLook,rn=e,In(ie).draw(la(x,b)),(x.turned>=1||_&&(_.width!==b.width||_.height!==b.height))&&On(),_&&xa(_,1-x.turned*x.turned*(3-2*x.turned))}const ln=U.get("walls")?.split(",");function Ea(e){x.ringLook=e,x.ringWant=null,x.eye=un(U),x.knobs=Et(I,Yn(I),U),Object.assign(x,{fly:!1,hands:!1,beats:Number(U.get("beat")??0),lastBeats:null,lastDrift:null,travel:0,breath:0,breathSpeed:0,ahead:0,swells:[],nextSwell:0,armTime:null,armPal:null,drive:At()}),de.buildKnobs(),de.show()}const Aa=St(Ue.filter(e=>!ln||ln.includes(e)).map(e=>({key:e,name:e})),Ea,e=>he(e));function Ra(e){const{look:t,extra:o}=kt(e);return t.bloom=0,e.ringLook==="tentacles"&&Object.assign(t,{contrast:1,saturation:1}),{look:t,extra:{...o,kick:0,streak:0,flash:e.ringLook==="tentacles"?0:o.flash,black:e.ringLook==="tentacles"?0:o.black,hero:null,show:[0,0,0,0]}}}let ce=!1;const Sa=rt();let Un=0;Object.assign(window,{setPlace:e=>x.place=e,setKnob:(e,t)=>{const o=I.findIndex(a=>a.id===e);x.knobs[o].set=jn(I[o],t)},toriInfo:()=>({...ot(),revealed:Un===1,shown:ce?`ring ${x.ringLook}`:null,programs:[]})});at({page:de,step:(e,t,o)=>Ho(x,{...e,ready:he,settled:xn},t,o),drawScene:()=>(st(),!ce&&he(x.ringLook)&&(ce=!0,Ue.forEach(he)),n.bindFramebuffer(n.FRAMEBUFFER,b.frame),n.viewport(0,0,b.width,b.height),ya(),{order:1}),frameLook:()=>Ra(x),reveal:(e,t)=>Un=ce?Sa(t):0,bench:Aa});
