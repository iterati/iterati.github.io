import{d as Z,e as q,v as Re,P as K,c as Oe,b as Pe,s as ce,L as j,D as ze,q as He,r as Ce,t as Ie,i as fe}from"./look-BpGerFkD.js";import{S as Fe,E as Ne,P as qe,a as Ge,b as Ue,W as We,o as De,n as Be,x as C,y as $e,k as F,u as Ke}from"./warm-CV365GAT.js";import{T as Ze}from"./post-DYhDbgbL.js";import{g as Qe}from"./glide-DtrXDqXu.js";const v=[{id:"core",driver:"high",shapes:["width of the white core, in seam widths","sharpness of its edge","unused"]},{id:"halo",driver:"bass",shapes:["width of the wide halo, in tube-glows","share of the glow that is wide","swell on the kick"]},{id:"reflect",driver:"mid",shapes:["width of the gloss, room units","how far the spill reaches, room units","the spill, as a share of the gloss"]},{id:"pulse",driver:"tension",shapes:["length of a packet, times its own","how fast its tail dies, times its own","how far the colour runs on down its tail"]},{id:"haze",driver:"calm",shapes:["how soft far lines grow, per room unit","the fog left over at full weight (1 = none lifted)","unused"]},{id:"web",driver:"tension",shapes:["the distance the far lines begin at, room units","the length they take to arrive","unused"]}],Ye=v.length,b=[{name:"wire",look:{core:{weight:1,range:.3,shape:[1.6,2,0]},halo:{weight:.3,range:.15,shape:[3,.3,.5]},reflect:{weight:.15,range:.1,shape:[.2,.15,.1]},pulse:{weight:1.6,range:.5,shape:[1,1,.3]},haze:{weight:0,range:0,shape:[.1,.5,0]},web:{weight:.6,range:.2,shape:[2.8,4,0]}}},{name:"glass",look:{core:{weight:.4,range:.2,shape:[1,1.5,0]},halo:{weight:1.5,range:.4,shape:[3.5,.5,.8]},reflect:{weight:.7,range:.4,shape:[.25,.25,.3]},pulse:{weight:.7,range:.3,shape:[1.4,.8,.15]},haze:{weight:.15,range:.1,shape:[.12,.6,0]},web:{weight:.8,range:.2,shape:[2.8,5,0]}}},{name:"haze",look:{core:{weight:.15,range:.1,shape:[.8,1,0]},halo:{weight:.8,range:.3,shape:[3.5,.45,.4]},reflect:{weight:.3,range:.2,shape:[.5,.45,.5]},pulse:{weight:.6,range:.3,shape:[1.8,.6,.1]},haze:{weight:1,range:.4,shape:[.12,.35,0]},web:{weight:1.3,range:.3,shape:[1.2,3,0]}}}],je=e=>Math.max(0,b.findIndex(t=>t.name===e)),Ve=4,ka=4*Ve;function de(e,t,a){const o=a*a*(3-2*a),s=(r,i)=>r+(i-r)*o,n={};for(const{id:r}of v){const[i,l]=[e[r],t[r]];n[r]={weight:s(i.weight,l.weight),range:s(i.range,l.range),shape:i.shape.map((h,f)=>s(h,l.shape[f]))}}return n}const Xe=(e,t)=>Math.max(0,e.weight+e.range*(2*t-1)),V=["web","reflect","haze"];function va(e,t){return v.map(({id:a})=>{const o=V.indexOf(a);if(o<0)return 1;const s=Math.min(1,Math.max(0,e*V.length-o));return 1-t*(1-s)})}function xa(e,t,a=v.map(()=>1)){return v.flatMap(({id:o,driver:s},n)=>[Xe(e[o],t[s])*a[n],...e[o].shape])}function Ea(e,t,a){const o=s=>.5+(s-.5)*t;return{bass:o(e.bass),mid:o(e.mid),high:o(e.high),tension:a,calm:o(1-e.alive)}}function S(e,t,a){return{id:e,name:t,range:[0,a],init:1,curve:Math.log2(a),wander:0}}const g=[Fe,Ne,{id:"lag",name:"echo delay",tip:"each room further off runs a little later",range:[0,1/27],init:1/128,curve:3,wander:0},{id:"hueShift",name:"echo color",tip:"each room further off is tinted a step further round the colors",range:[0,1/6],init:0,curve:2,wander:0},{id:"thick",name:"rod thickness",range:[.006,.14],init:.02,curve:1.6},{id:"lasers",name:"laser beams",range:[0,6],init:1},{id:"glow",name:"glow",tip:"light hanging in the air",range:[0,6],init:.2,curve:2},S("fog","fog",4),...qe,...Ge,{id:"along",name:"color along a rod",range:[0,2.5],init:.5,curve:2,wander:0},{id:"depth",name:"color with depth",range:[0,.7],init:.15,wander:0},S("halo","halo",5),S("web","far web",4),S("lost","shape light lost",4),S("glare","bloom",2),{id:"neon",name:"line style",tip:"the lines as thin wire, as glass or softly glowing, and round to wire again",range:[0,b.length],init:0,wander:0,wraps:!0},q("lightAll","Light"),{id:"core",name:"rod core",range:[.1,.85],init:.42,wander:0},{id:"rings",name:"ring spacing",range:[.015,.2],init:.05,curve:2,wander:0},{id:"grooves",name:"groove spacing",range:[.025,.14],init:.055,curve:1.6,wander:0},{id:"glint",name:"glint width",range:[.4,3.4],init:1,curve:2,wander:0},{id:"size",name:"solid size",range:[.2,.36],init:.32,wander:0},{id:"form",name:"solid form",range:[-1,1],init:0,wander:0},{id:"apart",name:"plates apart",range:[0,1],init:0,wander:0},{id:"lens",name:"lens",range:[1.1,2.4],init:1.6,wander:0},q("materialAll","Material"),q("shapeAll","Shape")],Je=Z("lightAll","Light",[["halo",.25,1.6,1],["web",.3,1.5,1],["fog",2,.7,1],["lost",2.5,.6,1],["glow",0,1.2,.2],["lasers",0,3,1],["glare",.25,1.25,1]]),Q=Z("materialAll","Material",[["core",.75,.2,.42],["rings",.12,.025,.05],["grooves",.1,.04,.055],["glint",3,.45,1],["along",.2,1.2,.5]]),ue=Z("shapeAll","Shape",[["thick",.02,.095,.02],["size",.22,.34,.32],["form",-1,1,0],["apart",0,.1,0],["lens",2,1.6,1.6]]),Aa=["depth"],La=["speed","energy",...Ue,"exposure","lightAll","materialAll","shapeAll"],Sa={Light:Je.targets.map(e=>e.knob),Material:Q.targets.map(e=>e.knob),Shape:ue.targets.map(e=>e.knob),"look and time":["neon","lag","hueShift"]},et=e=>g.map((t,a)=>Re(t,e[a].now)),M=e=>g.findIndex(t=>t.id===e),tt=`uniform float uKnob[${g.length}];
${g.map((e,t)=>`#define K_${e.id.replace(/[A-Z]/g,a=>"_"+a).toUpperCase()} uKnob[${t}]`).join(`
`)}
`,k=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ta=e=>Math.hypot(e[0],e[1],e[2]),_a=(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a],Ma=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ra=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],X=e=>{const t=Math.hypot(...e);return e.map(a=>a/t)},G=(1+Math.sqrt(5))/2,me=[0,0,0,1],E=(e,t,a)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+a*e[3]*t[3],Y=(e,t)=>t===1?Math.cos(e):Math.cosh(e),_=(e,t)=>t===1?Math.sin(e):Math.sinh(e);function at(e,t,a){const o=E(e,t,a);return a===1?Math.acos(Math.min(1,Math.max(-1,o))):Math.acosh(Math.max(1,-o))}const A=(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a,e[3]+t[3]*a],L=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t],R=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function T(e,t){const a=[0,0,0,0];for(let o=0;o<4;o++)for(let s=0;s<4;s++)a[s]+=e[o*4+s]*t[o];return a}function ge(e,t){const a=new Array(16).fill(0);for(let o=0;o<4;o++)for(let s=0;s<4;s++)for(let n=0;n<4;n++)a[o*4+s]+=e[n*4+s]*t[o*4+n];return a}function ot(e,t){const a=new Array(16);for(let o=0;o<4;o++)for(let s=0;s<4;s++)a[o*4+s]=e[s*4+o]*(s===3?t:1)*(o===3?t:1);return a}function st(e,t){const[a,o,s]=e,n=Math.cos(t),r=Math.sin(t),i=1-n;return[i*a*a+n,i*a*o+s*r,i*a*s-o*r,0,i*a*o-s*r,i*o*o+n,i*o*s+a*r,0,i*a*s+o*r,i*o*s-a*r,i*s*s+n,0,0,0,0,1]}function nt(e,t,a){const o=Y(t,a),s=_(t,a),n=R.slice();for(let r=0;r<3;r++){for(let i=0;i<3;i++)n[r*4+i]+=(o-1)*e[i]*e[r];n[r*4+3]=-a*s*e[r]}for(let r=0;r<3;r++)n[12+r]=s*e[r];return n[15]=o,n}function rt(e,t){const a=R.slice(),o=[e[0],e[1],e[2],t*e[3]];for(let s=0;s<4;s++)for(let n=0;n<4;n++)a[s*4+n]-=2*e[n]*o[s];return a}const m=(()=>{const e=[];for(const a of[1,-1])for(const o of[G,-G])e.push([0,a,o],[a,o,0],[o,0,a]);const t=Math.hypot(1,G);return e.map(a=>a.map(o=>o/t))})();function it(e,t){const a=(1+Math.cos(e))/(1-1/Math.sqrt(5));return t===1?Math.acos(Math.sqrt(a)):Math.acosh(Math.sqrt(a))}function ht(e,t,a){return a===1?[-Math.cos(t)*e[0],-Math.cos(t)*e[1],-Math.cos(t)*e[2],Math.sin(t)]:[-Math.cosh(t)*e[0],-Math.cosh(t)*e[1],-Math.cosh(t)*e[2],-Math.sinh(t)]}const lt=1/Math.sqrt(5),H=(e,t)=>Math.abs(k(m[e],m[t])-lt)<1e-9;function ct(e,t){const a=[];for(let o=0;o<12;o++)for(let s=o+1;s<12;s++)for(let n=s+1;n<12;n++){if(!H(o,s)||!H(s,n)||!H(o,n))continue;const r=[0,1,2].map(u=>m[o][u]+m[s][u]+m[n][u]),i=Math.hypot(...r),l=r.map(u=>u/i),h=k(m[o],l),f=t===1?Math.atan(Math.tan(e)/h):Math.atanh(Math.tanh(e)/h);a.push({at:[_(f,t)*l[0],_(f,t)*l[1],_(f,t)*l[2],Y(f,t)],faces:[o,s,n]})}return a}function U(e,t,a,o,s){const n=it(o,a),r=m.map(h=>ht(h,n,a)),i=m.map((h,f)=>{if(s==="mirror")return{normal:r[f],glue:rt(r[f],a),partner:f};const u=ge(nt(h,2*n,a),st(h,s)),N=m.findIndex(Me=>k(h,Me)<-.99);return{normal:r[f],glue:ot(u,a),partner:N}}),l=[];for(let h=0;h<12;h++)for(let f=h+1;f<12;f++)H(h,f)&&l.push({faces:[h,f]});return{id:e,name:t,k:a,faces:i,edges:l,inradius:n,mirrored:s==="mirror"}}const ft=[U("poincare","Poincaré dodecahedral space",1,2*Math.PI/3,Math.PI/5),U("mirrored","Mirrored dodecahedron",-1,Math.PI/2,"mirror"),U("seifert-weber","Seifert–Weber space",-1,2*Math.PI/5,3*Math.PI/5)];function dt(e,t){let a=R,o=t;for(let s=0;s<32;s++){let n=-1,r=-1e-12;if(e.faces.forEach((i,l)=>{const h=E(o,i.normal,e.k);h<r&&([r,n]=[h,l])}),n<0)break;a=ge(e.faces[n].glue,a),o=T(e.faces[n].glue,o)}return a}const pe={right:[1,0,0,0],up:[0,1,0,0],forward:[0,0,1,0],pos:me},ut=(e,t,a,o)=>{const s=Y(a,o),n=_(a,o);return{...e,pos:A(L(e.pos,s),e[t],n),[t]:A(L(e[t],s),e.pos,-o*n)}},J=ut;function mt(e,t,a){const o=(l,h,f)=>[A(L(l,Math.cos(f)),h,Math.sin(f)),A(L(h,Math.cos(f)),l,-Math.sin(f))],[s,n]=o(e.forward,e.right,t),[r,i]=o(s,e.up,a);return{pos:e.pos,right:n,up:i,forward:r}}function we(e,t){const a=l=>L(l,1/Math.sqrt(Math.abs(E(l,l,t)))),o=a(e.pos),s=(l,h,f)=>A(l,h,-E(l,h,t)/f),n=a(s(e.forward,o,t)),r=a(s(s(e.right,o,t),n,1)),i=a(s(s(s(e.up,o,t),n,1),r,1));return{pos:o,forward:n,right:r,up:i}}function Oa(e,t){const a=dt(e,t.pos);return a===R?t:we({pos:T(a,t.pos),right:T(a,t.right),up:T(a,t.up),forward:T(a,t.forward)},e.k)}R.map(e=>-e);const Pa=e=>e.k<0?1/0:e.id==="projective"?Math.PI:2*Math.PI;function za(e){const t=e.k,a=e.inradius,s=m.filter((i,l)=>m.findIndex(h=>i[0]+h[0]===0&&i[1]+h[1]===0&&i[2]+h[2]===0)>l).map((i,l)=>({a:me,u:[...i,0],lo:-a,hi:a,axis:l}));if(e.id==="projective")return s;const n=ct(a,t),r=[];return n.forEach((i,l)=>n.forEach((h,f)=>{if(f<=l||i.faces.filter(N=>h.faces.includes(N)).length<2)return;const u=A(h.at,i.at,-E(h.at,i.at,t)/t);r.push({a:i.at,u:L(u,1/Math.sqrt(E(u,u,t))),lo:0,hi:at(i.at,h.at,t),axis:-1})})),[...s,...r]}const x=(e,t,a=0)=>e.flatMap(o=>[o,o.map(s=>-s)]).map(o=>({normal:X(o),dist:t(X(o)),screw:a})),w=[1,-1],gt={id:"rhombic",faces:x([[1,1,0],[1,-1,0],[0,1,1],[0,1,-1],[1,0,1],[1,0,-1]],()=>Math.SQRT2),corners:[...[0,1,2].flatMap(e=>w.map(t=>[0,1,2].map(a=>a===e?2*t:0))),...w.flatMap(e=>w.flatMap(t=>w.map(a=>[e,t,a])))],edge:Math.sqrt(3)},O=Math.SQRT2/(Math.sqrt(3)/2),pt={id:"truncated",faces:[...x([[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1]],()=>Math.SQRT2),...x([[1,0,0],[0,1,0],[0,0,1]],()=>O)],corners:[0,1,2].flatMap(e=>[0,1,2].filter(t=>t!==e).flatMap(t=>w.flatMap(a=>w.map(o=>{const s=[0,0,0];return s[t]=a*O/2,s[3-e-t]=o*O,s})))),edge:O/Math.SQRT2},p=Math.SQRT2;function wt(e,t){return{id:e,faces:[...x([[1,0,0],[0,0,1]],()=>p),...x([[0,1,0]],()=>p,t)],corners:w.flatMap(a=>w.flatMap(o=>w.map(s=>[a*p,o*p,s*p]))),edge:2*p}}const W=p/Math.cos(Math.PI/6);function bt(e,t){return{id:e,faces:[...x([0,1,2].map(a=>[Math.cos(a*Math.PI/3),0,Math.sin(a*Math.PI/3)]),()=>p),...x([[0,1,0]],()=>p,t)],corners:w.flatMap(a=>[0,1,2,3,4,5].map(o=>{const s=Math.PI/6+o*Math.PI/3;return[W*Math.cos(s),a*p,W*Math.sin(s)]})),edge:W}}const yt=wt("half-turn",Math.PI),kt=bt("third-turn",2*Math.PI/3),be=[[1,0,0],[0,1,0],[0,0,1]],vt=(e,t)=>[k(e[0],t),k(e[1],t),k(e[2],t)],xt=(e,t)=>e.map(a=>[0,1,2].map(o=>a[0]*t[0][o]+a[1]*t[1][o]+a[2]*t[2][o]));function Et(e,t){const a=Math.cos(t),o=Math.sin(t),[s,n,r]=e,i=1-a;return[[a+i*s*s,i*s*n-o*r,i*s*r+o*n],[i*s*n+o*r,a+i*n*n,i*n*r-o*s],[i*s*r-o*n,i*n*r+o*s,a+i*r*r]]}const At=e=>e.screw?Et(e.normal,-e.screw):be,Lt=(e,t)=>e.faces.map(a=>a.dist-k(a.normal,t));function Ha(e,t){let a=t,o=be;for(let s=0;s<32;s++){const n=Lt(e,a),r=n.indexOf(Math.min(...n));if(n[r]>=0)break;const i=e.faces[r],l=At(i);a=vt(l,a.map((h,f)=>h-2*i.dist*i.normal[f])),o=xt(l,o)}return{pos:a,turn:o}}const Ca=e=>Math.atan2(e[0][2],e[0][0]);function Ia(e){const t=(s,n)=>Math.abs(k(s.normal,n)-s.dist)<1e-9,a=e.faces.filter((s,n)=>n%2===0).map((s,n)=>({a:s.normal.map(r=>-r*s.dist),w:s.normal,len:2*s.dist,axis:n})),o=[];return e.corners.forEach((s,n)=>e.corners.forEach((r,i)=>{if(i<=n||e.faces.filter(h=>t(h,s)&&t(h,r)).length<2)return;const l=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2]);o.push({a:s,w:[(r[0]-s[0])/l,(r[1]-s[1])/l,(r[2]-s[2])/l],len:l,axis:-1})})),[...a,...o]}const St=.8,d=e=>Number.isInteger(e)?`${e}.`:`${e}`,Tt=.12,y=.1,I=.4,_t=.34,Mt=1,Rt=.42,Ot=.24,Fa=18,Pt=.35,Na=1,zt=.15,qa=1,Ga=.5,Ht=.35,Ct=.2,Ua=9,Wa=2.4,It=e=>Math.min(1,Math.max(0,2*e)),Da=(e,t=Pt)=>1+(t-1)*It(e);function Ba(e){return e<0||e>=I?0:e<y?e/y:(1-(e-y)/(I-y))**2}const $a=e=>Tt*Math.sqrt(Math.min(1,Math.max(0,e))),Ka=e=>_t/Math.sqrt(Math.min(1,Math.max(.25,e))),Ft=`
// ---- The rig ----
// Pillars: one down each axis, through the centre and out through the middle of a face. The glue carries the
// middle of a face to the middle of its partner, axis onto axis. A pillar ends at the outside of the first wall it meets
// (the neighbour's is its own copy, starting on the wall's other side), so across the glued rooms a rod reads as one line
// (it cycles whole, in pieces and gone, see "The rods' cycle" below). Near, they are glass tubes with a lit core (rodGlass); far, thin rods
// of black chrome with a seam of light down each side. Between beats the seam glows low;
// on a kick a packet of white-hot light leaves every room's centre and runs out along it, a tail behind it in the
// palette's first hue. A room further away is later (uLag seconds a room unit), and the packets travel at the speed
// that matches it (1 / uLag room units a second), so the beat runs out from room to room (each room's packets start at its
// own centre, a room's lag later) and away to infinity. The renderers meet the rods through rodCut (meetLines). The beams of light are drawn in the post layer.
// ---- The neon's layers (neonLooks.ts): weight, then three shape numbers, per layer ----
uniform vec4 uNeon[${Ye}];
#define L_CORE uNeon[0]    // tube core: width of the white core in seam widths, edge sharpness
#define L_HALO uNeon[1]    // halo: width of the wide glow (times the tight one), its share, swell on the kick
#define L_REFL uNeon[2]    // reflections: gloss width, spill reach, spill share (room units)
#define L_PULSE uNeon[3]   // pulses: packet length, tail fall, colour run down the tail
#define L_HAZE uNeon[4]    // lit haze: softening a room unit, the fog left at full weight
#define L_WEB uNeon[5]     // the web: where the far lines begin, how long they take to arrive (room units)
// the exponential fog's share the lit haze leaves: far lines stay lit longer (a floor, so the web still ends)
float hazeFog() { return clamp(1. - L_HAZE.x * (1. - L_HAZE.z), .15, 1.); }
// the web layer's share of a line at ray distance t (room units): all of it near, its weight beyond
float webLayer(float t) { return mix(1., L_WEB.x, smoothstep(L_WEB.y, L_WEB.y + L_WEB.z, t)); }
// how wide a line's glow is at this distance (g, room units): the lit haze softens far lines, near stay crisp
float haloReach(float g, float away) {
  return g * (1. + L_HAZE.x * L_HAZE.y * away) * (1. + L_HALO.z * (L_HALO.y - 1.));
}
// closed form of g²/(g² + dist²) summed along the ray's stretch (d: how near it comes, ra: how fast it moves off, sc: where it is nearest, len: the stretch)
float glowSum(float g, float d, float ra, float sc, float len) {
  float k = sqrt(g * g + d * d);
  return g * g * (atan(ra * (len - sc) / k) + atan(ra * sc / k)) / (ra * k);
}
// The halo layer's light on the stretch: the tight glow and the wide one (two falloffs), more on the kick, and the lit haze:
// far lines are softer and the haze round them is lit more
float haloOf(float g, float d, float ra, float sc, float len, float away, float kick) {
  float soft = 1. + L_HAZE.x * L_HAZE.y * away;
  float sum = (1. - L_HALO.z) * glowSum(g * soft, d, ra, sc, len);
  if (L_HALO.z > .01) sum += L_HALO.z * .35 * glowSum(g * soft * L_HALO.y, d, ra, sc, len);
  return L_HALO.x * (1. + 1.5 * L_HAZE.x * smoothstep(2., 8., away)) * (1. + L_HALO.w * kick) * sum;
}
// The glow round a pillar stops with the pillar: o is how far past its end the ray's nearest point to the line is (room
// units; 0 along it), g the glow's width. The same falloff as the glow's own, so the haze ends in a soft round end.
float endGlow(float o, float g) { return g * g / (g * g + o * o); }
float neonFade(float t); // how much of the neon shows at ray distance t (the renderer's units): it fades sooner
// how strong a kick that landed this many seconds ago is (show.ts, kickAfter)
float kickOf(float s) {
  if (s < 0. || s >= ${d(I)}) return 0.;
  if (s < ${d(y)}) return s / ${d(y)};
  float left = 1. - (s - ${d(y)}) / ${d(I-y)};
  return left * left;
}
// the beat as a room at distance t (room units) sees it: each room further off is uLag seconds a room unit later
float beatAt(float t) { return uShow.x - uLag * t * uShow.y / 60.; }
// the same beat on the slow clock (uSlow): the music's beats at the pace the energy allows, for what drifts rather than thumps
float slowOf(float beat) { return uSlow.x + (beat - uShow.x) * uSlow.y; }
// the gem's kick: the kick, and a tail that dies away over a beat, so that with a time shift the wave of light is seen
// running out from shape to shape, each a little further down its tail than the one before
float gemKickTail(float b) { return .6 * pow(1. - fract(b), 4.) * smoothstep(0., .1, fract(b)) * uHear.z * uBeat; }
// the last bar of the phrase is the flight: the rods stay lit and the gem glows, so the way through the wall is never dark
float flightNow() { return smoothstep(59.8, 60.5, uShow.x); }
// (the energy scales the kick, not the flight: that glow is a slow swell, and stays so the way through the wall is never dark)
float kickAtBeat(float b) { return max(kickOf(fract(b) * 60. / uShow.y) * uBeat, .5 * flightNow()) * uHear.z; }
// the same hit as the shape feels it: far stronger than its light, since a swell lights nothing white, and already most of
// its way there at half energy
float shapeKick(float b) { return kickOf(fract(b) * 60. / uShow.y) * sqrt(uHear.w) * uHear.z; }
float gemKick(float b) { return max(kickAtBeat(b), gemKickTail(b)); }
// a shape far off is dim, but its kick is not dimmed with it: the wave of light running out from shape to shape shows at every distance
float gemPulse(float gem) { return 1. + max(2. * flightNow() * uHear.z, ${d(Mt)} * gemKick(beatAt(gem))); }
// the palette: one of Tapestry's, its stops filled in OKLCh (palette.ts) and run there and back (so it has no seam).
// The palette fades into the next, colour into colour. Worked out once a frame, on the CPU (state.ts, paletteNow): at
// every call site it made the program a third slower to build.
vec3 paletteAt(float x) {
  float u = abs(fract(x * .5) * 2. - 1.) * float(${K-1});
  int i = min(int(u), ${K-2});
  return mix(uPal[i], uPal[i + 1], u - float(i));
}
// The palette runs through the picture three ways: out through the rooms (every room further off is further on),
// along each rod (x room units from the room's centre) and slowly through time.
vec3 rigColour(float away, float x) {
  // the rods start half way round from the shapes' clean stop, so web and shapes are different colours
  return shifted(paletteAt(uPalPhase + uRodPos - away * K_DEPTH - x * K_ALONG), away);
}
// the haze round a rod takes the seam's light less its white (the packets' heads), the more the higher its knob, so that a
// strong haze is coloured air and not white. Arithmetic only: a second palette lookup here cost .8 ms a frame
vec3 hazeLight(vec3 light) { return light - .85 * smoothstep(0., 1.5, K_GLOW) * min(light.r, min(light.g, light.b)); }
// the haze's glow is wider as its knob goes up, so that at the top it fills the air and is not a line's edge
#define HAZE_WIDE (1. + K_GLOW / 6.)
// the packets alone, x room units from the room's centre, on this beat, at this distance from the eye (blur: how much
// their heads are spread, for the haze round a rod and for rods too far to be sharp, where one point stands for a stretch)
vec3 packetLight(float x, float beat, float away, float blur) {
  float beatS = 60. / (uShow.y * uSlow.y);
  float v = min(1. / max(uLag, 1e-4), 40.);
  float slow = slowOf(beat); // the packets drift on the slow clock; the kick that sends them stays on the music's
  float n = floor(slow), f = slow - n;
  float hot = ${d(Ct)} * exp(-blur * 4.);
  vec3 c = vec3(0);
  // the packet that has just left, the one before, and the next, coming in to the centre
  // min(uFaces, 0) is 0 but not a constant, so the compiler keeps this loop rolled (as the gem's other loops are): fewer live
  // registers in the ray loop, room 1 16.5 -> 15.7 ms, room 6 17.9 -> 17.3 at 1080p (kb/reports/space-rods-cost.md)
  for (int k = -1 + min(uFaces, 0); k <= 1; k++) {
    float p = v * (f * beatS + float(k) * beatS);
    float behind = (p >= 0. ? 1. : -1.) * (abs(p) - x);
    float amp = (mod(n - float(k), 4.) < .5 || flightNow() > .5 ? 1. : .5) * exp(-abs(p) * .16);
    float wide = (.0016 + blur * blur) * L_PULSE.y;
    float head = exp(-behind * behind / wide) * 14. * .04 / sqrt(wide);
    float body = behind > 0. ? exp(-behind * 1.1 * L_PULSE.z) * 2.6 : 0.;
    // (the colour runs on down the tail: the packet is a streak of the palette, not one colour)
    vec3 tail = rigColour(away, x - behind * L_PULSE.w);
    c += amp * (${d(Ht)} * head * mix(tail, vec3(1), hot) + body * tail);
  }
  return c * L_PULSE.x * uHear.w; // no energy, no packets: the beat is not shown
}
// the light on a seam: low between beats (more as the tension builds), a flash along it on the kick, and the packets
// A room's rods shine at about a third of the gem's edges for the nearest two shells of rooms (a shell: one room's
// length, 2.8 room units) and fall off after; the kick's wave runs out through four.
vec3 seamLight(float x, float beat, float away, float blur) {
  float shell = away / 2.8;
  float calm = 1. / (1. + pow(max(shell - 2., 0.) * 1.1, 2.));
  float wave = 1. / (1. + pow(max(shell - 4., 0.) * 1.1, 2.));
  // the highs sparkle along the seam: points that flicker on and off with the beat's eighths
  float spark = 0.;
  if (uHear.y > .01) spark = pow(fract(sin(floor(x * 9.) * 12.9898 + floor(beat * 8.) * 78.233) * 43758.5453), 3.) * uHear.y * calm;
  return rigColour(away, x) * ((.24 + .5 * uShow.z) * calm * uHear.z + 1.2 * kickAtBeat(beat) * wave + 6. * spark) + packetLight(x, beat, away, blur) * uHear.z;
}
// ---- The rods' cycle (item space-rods-touch) ----
// The rods run to the wall's plane, where the copy in the next room starts, so a rod reads as one line through the wall.
// Everything below depends only on how far a point is from its nearer wall and on the beat, so the two copies agree at the plane.
// Every CYCLE_BEATS (four bars) the rods go out and come back: they are whole, then break and go (a wipe from the core
// or into pieces that shrink to nothing), stay gone a moment, then come back from the core or from the walls, alternating each cycle:
//   even cycle: break into pieces that shrink about their middles until they vanish; return as light emitted from the core
//   odd cycle:  retract to the core; return from the walls inwards
// The energy scales it (no energy, rods always whole, as the packets go dark), and a light pulse leaves the core on every beat.
uniform float uRodSteady; // 1: the rods keep the one beat in every room (no time shift), as the centre does its own thing (default; ?k.rodsteady=0 turns it off)
float rodBeat(float t) { return uRodSteady > .5 ? uShow.x : beatAt(t); }
#define CYCLE_BEATS 16.
#define PIECE_LEN .18 // room units: a rod's half is about 1.4, so about eight pieces, each long enough to read as a piece
#define FRONT_LEN .12 // room units of a wipe's front that burn bright
#define PULSE_SPEED 1.4 // room units a beat the pulse runs from the core: about a rod's half in one beat
// how whole the rods are at this beat: 1 whole, 0 gone. Whole to p .5 (8 beats), going to .65, gone to .75 (1.6 beats), back by .95
float rodWhole(float beat) {
  float p = fract(beat / CYCLE_BEATS);
  float s = p < .7 ? 1. - smoothstep(.5, .65, p) : smoothstep(.75, .95, p);
  return 1. - (1. - s) * uHear.w;
}
// is the rod cut away at x (room units from its nearer wall; half the rod's length: half_)? edge: 1 on a cut's lit end
bool rodCut(float x, float half_, float beat, out float edge) {
  edge = 0.;
  float s = rodWhole(beat);
  if (s > .999) return false;
  float p = fract(beat / CYCLE_BEATS);
  bool odd = mod(floor(beat / CYCLE_BEATS), 2.) > .5;
  if (p < .7 && !odd) {
    float f = abs(fract(x / PIECE_LEN) - .5) * 2.; // 0 at a piece's middle, 1 at its ends
    edge = smoothstep(.5 * s, s, f) * (1. - s);
    return f > s;
  }
  float d = (p >= .7 && odd) ? x : half_ - x; // from where the wipe starts: the walls or the core
  float front = s * half_;
  edge = (1. - smoothstep(0., FRONT_LEN, front - d)) * (1. - s);
  return d > front;
}
// ---- The rods' surface close up ----
// A glass tube: a lit core inside (the seam's light, packets and all), a highlight on the
// skin, fine rings and flutes, a machined collar at each wall, and where a piece is cut a solid end. Everything along the rod
// is measured from the nearer wall, as the cycle's cuts are: it sticks to the rod, and the two rooms' copies agree there.
float gRodSide;  // how far off the rod's middle the eye sees the point, -1 to 1 (radii), signed: the highlight keeps to one side
float gRodSlant; // the sine of the angle between the ray and the rod: a pixel covers more of the rod's length the smaller it is
float gRodWall;  // room units from the rod's nearer wall
bool gRodEnd;    // the point is on a piece's cut end, not on the skin
#define RING_PITCH K_RINGS
#define FLUTES 8.
#define CORE_R K_CORE // the lit core's radius, in the rod's
#define COLLAR .085 // the collar's length on each side of a wall, room units
// how much of the detail shows: all of it while the rod's radius is over 8 pixels, none under 4 (the far rod: chrome and seams)
float rodNear(float R, float foot) { return smoothstep(4., 8., R / foot); }
// a line width w wide, d from its middle, the pixel's size px (all in one unit)
float fineLine(float d, float w, float px) { return 1. - smoothstep(max(.5 * w - .5 * px, 0.), .5 * w + .5 * px, d); }
// How far on, in distance from the wall, the kept rod begins, going way (+1: away from the wall) from a cut point x: the end a
// ray through the gap meets (rodCut's three shapes). 1e5: none that way, or too little of the rod left to have an end
float rodEndOn(float x, float way, float half_, float beat) {
  float s = rodWhole(beat);
  if (s < .03) return 1e5;
  float p = fract(beat / CYCLE_BEATS);
  bool odd = mod(floor(beat / CYCLE_BEATS), 2.) > .5;
  if (p < .7 && !odd) return mod(-.5 * s - (fract(x / PIECE_LEN) - .5) * way, 1.) * PIECE_LEN;
  bool fromWall = p >= .7 && odd;
  if ((fromWall ? way : -way) > 0.) return 1e5;
  return (fromWall ? x : half_ - x) - s * half_;
}
// light: the seam's light there (seamLight), A the rod's colour; calm, kick, edge as rodColour has them
vec3 rodGlass(vec3 A, vec3 light, float round_, float R, float foot, float facing, float beat, float calm, float kick, float edge) {
  float px = foot / R;                                  // a pixel, in radii
  float rho = sqrt(max(1. - facing * facing, 0.));      // how far off the middle, 0 to 1
  vec3 white = vec3(1., .96, .9);
  vec3 lit = light * L_HALO.x + A * (.1 + .6 * uShow.z) * calm;
  // the core's disc and how far out in it, worked out once: its radius is a knob, and every use of one costs the frame
  float inCore = fineLine(rho, 2. * CORE_R, px), across = rho / CORE_R;
  if (gRodEnd) {
    // the cut end, solid glass seen into: the core's disc, a ring in the glass round it, and the bright ground rim
    return A * (.06 + .1 * rho) * calm
      + inCore * (lit * 1.5 + L_CORE.x * white * (1. + 2. * kick) * calm * (1. - .7 * across))
      + (.35 * fineLine(abs(rho - .66), .07, px) + fineLine(abs(rho - .9), .14, px)) * mix(A, white, .45) * (.7 + 2. * kick) * calm;
  }
  // rings and flutes, each gone before it is finer than about four pixels
  float along = gRodWall;
  float alongPx = foot / max(gRodSlant * max(facing, .3), .08);
  float ringsSeen = 1. - smoothstep(.12, .3, alongPx / RING_PITCH);
  float ringAt = abs(fract(along / RING_PITCH) - .5) * RING_PITCH;
  float fine = min(RING_PITCH / .05, 1.); // rings closer than at the start have thinner lines
  float groove = fineLine(ringAt, .008 * fine, alongPx) * ringsSeen;
  float lip = fineLine(abs(ringAt - .0065 * fine), .0032 * fine, alongPx) * ringsSeen;
  float turnPx = px / max(facing, .3); // a pixel round the rod, radians
  float flutesSeen = 1. - smoothstep(.12, .3, turnPx * FLUTES / TAU);
  float flute = fineLine(abs(fract(round_ * FLUTES / TAU) - .5) * TAU / FLUTES, .13, turnPx) * flutesSeen;
  // the lit core inside, rounded, and between it and the skin dark glass that thickens to a tinted rim
  float round2 = sqrt(max(1. - across * across, 0.));
  vec3 c = A * (.008 + .3 * pow(rho, 5.) * (1. + kick)) * calm
    + inCore * (lit * (.7 + 1.4 * round2) + L_CORE.x * white * pow(round2, 5.) * (1.3 + 3. * kick) * calm);
  // the core's filament, as bright as the far rod's seams, so the bloom takes hold of a near rod as it does of a far one
  c += fineLine(rho, .3, px) * light * L_HALO.x * 5.;
  c *= (1. - .85 * groove) * (1. - .6 * flute);
  c += (lip * (.3 + .9 * kick) * (.35 + .65 * rho) + flute * .09 * rho) * mix(A, white, .35) * calm;
  // the highlights on the skin: a sharp one to one side, a faint one to the other
  c += (fineLine(abs(gRodSide + .66), .13, px) + .3 * fineLine(abs(gRodSide - .8), .08, px)) * mix(A, white, .7) * (.55 + kick) * calm * (1. - .7 * groove);
  // what lights its cut ends, as on the far rod
  c += L_CORE.x * edge * edge * mix(A, vec3(1.), .4) * (2. + 6. * kick) * calm;
  // the collar: dark turned metal, a bevel at each end, a knurled band between, and a lit line where it meets the wall
  if (gRodWall < COLLAR + alongPx) {
    float on = 1. - smoothstep(COLLAR - .5 * alongPx, COLLAR + .5 * alongPx, gRodWall);
    float knurlSeen = 1. - smoothstep(.15, .35, turnPx * 20. / TAU);
    float knurl = mix(.5, smoothstep(-.3, .3, sin(round_ * 20.) * sin(gRodWall * TAU / .011)), knurlSeen * ringsSeen);
    float inBand = smoothstep(.018, .022, gRodWall) * (1. - smoothstep(.056, .06, gRodWall));
    vec3 metal = mix(A, vec3(.5), .55) * (.02 + .16 * pow(facing, 2.) + .12 * pow(rho, 4.) + .35 * fineLine(abs(gRodSide + .5), .22, px));
    metal *= mix(1., .3 + 1.4 * knurl, inBand);
    metal += (fineLine(abs(gRodWall - .075), .007, alongPx) + fineLine(abs(gRodWall - .014), .004, alongPx)) * mix(A, white, .5) * (.45 + .9 * facing + kick);
    metal += fineLine(gRodWall, .009, alongPx) * lit * 2.5;
    c = mix(c, metal * calm, on);
  }
  return c;
}
// A rod's colour where the ray meets it: along (room units from the centre), round (radians), its axis, its radius,
// a pixel's size there, the beat there and the distance there, and edge, how lit a cut's end is here (rodCut: 1 on the
// cut's lit end, 0 elsewhere). Far off, black chrome: only a rim, a thin streak and the seams; near, glass (rodGlass).
// A rod too far to be sharp spreads its light over the pixel, the packets' heads blurred to a wave running out along it.
vec3 rodColour(float along, float round_, int axis, float R, float foot, float beat, float away, float facing, float edge) {
  vec3 A = rigColour(away, along);
  float kick = kickAtBeat(beat);
  float calm = exp(-max(away / 2.8 - 2., 0.) * 1.2);
  vec3 c = (A * (.005 + .2 * pow(1. - facing, 3.) * (.2 + kick)) + .05 * pow(facing, 30.) * (.3 + kick)) * calm;
  // two seams, a razor thin line down the rod's whole length
  // (always on the near side, a little either side of the middle seen from the eye, never round the back: a seam fixed to
  // the rod's own angle swings out of sight along the rod and left a dashed line)
  float s = abs(sqrt(1. - facing * facing) - .78) * R;
  float aa = max(.004, .7 * foot) * (1. + 2.5 * uHear.x); // the bass widens the seams
  float seam = (1. - smoothstep(.5 * aa, aa, s)) * min(1., .004 / aa);
  // the core layer: a hot near-white line down the middle of the seam, narrower than it
  float core = pow(1. - smoothstep(0., .5 * aa * L_CORE.y, s), L_CORE.z) * min(1., .004 / aa);
  c += L_CORE.x * core * vec3(1., .96, .9) * (2.5 + 4. * kick) * calm;
  // a cut's end, the whole ring of the tube lit in the rod's colour (the core layer's weight, as the hot line is)
  c += L_CORE.x * edge * edge * mix(A, vec3(1.), .4) * (2. + 6. * kick) * calm;
  // the light that leaves the core on every beat and runs down the rod to the wall (the pulse layer's weight; none with no energy)
  float f = fract(beat);
  float pulse = exp(-pow((abs(along) - f * PULSE_SPEED) / .07, 2.)) * (1. - f);
  c += pulse * mix(A, vec3(1.), .5) * 6. * L_PULSE.x * uHear.w * calm;
  // the rod's own line shines more than the haze round it (its light is one thin line, the haze's spread wide); the halo layer is its colour
  vec3 light = seamLight(abs(along), beat, away, foot * 10.);
  vec3 plain = c + seam * 3.5 * L_HALO.x * (light + A * (.07 + .5 * uShow.z) * calm);
  vec3 glass = rodGlass(A, light, round_, R, foot, facing, beat, calm, kick, edge) + pulse * mix(A, vec3(1.), .5) * 4. * L_PULSE.x * uHear.w * calm;
  return mix(plain, glass, rodNear(R, foot));
}
// ---- The hero ----
// The centre shape is the slice a four-dimensional solid leaves in our space as it turns (slice.ts: the 24-cell and the
// tesseract, 16 pairs of faces, one family pushed out of the way as it morphs from one to the other on a phrase), in black
// glass, pushed out a little on each kick. As the tension builds its faces move out along their normals as thick plates,
// with the light from inside in the gaps; on the drop they are back within a beat. Within REACH only.
// (the beat and a bass note do not add up: the larger of the two swells it, so it stays inside the ball the walk goes round)
float heroSize(float beat) { return HERO_SIZE * (gBreath + max(${d(Rt)} * shapeKick(beat), ${d(Ot)} * uHear.x)); }
// how far the plates are out, room units, and the thickness of one
// (.5, was .4: the plates go further out, and with the ripple below stay inside the shape's outer cut, GEM_EDGE, at the breath's top)
float apartOut(float size) { return uApart * .5 * size; }
// The plates do not leave together: each side's distance out ripples with its direction and the beat, a wave that runs
// through the shape once every four beats (the angle's 1.5708 a beat) and swells a plate by up to 30 % or draws it in by as much. The factors
// 2.9, 1.7, 2.3 only make neighbouring sides' phases differ by about a third of a turn, so the wave reads as a wave and not as noise.
float plateOut(float e, vec3 n, float beat) { return e * (1. + .3 * sin(dot(n, vec3(2.9, 1.7, 2.3)) * 2.1 - 1.5708 * beat)); }
#define PLATE_THICK .26
#define HERO_PLATE_GRIP .6 // how much of its distance the plates' value is held back to, so the march stays clear of what is left out
#define GROOVE_PITCH K_GROOVES // a face's units (the shape's radii): about a dozen lines from an edge to the face's middle, finer than the first try (.09), which read as fat stripes
#define RING_SPREAD 1.2 // radians a core ring spreads in a beat: from the rod to about the faces' edges (a face is about a radian across)
// the plate of the face with direction nw (distance dw out, inverse iw), moved out by e: its cone from the middle, cut to its thickness.
// The wall is the plane through the middle between this face and the next in reach, nk (inverse ik): the other walls are far from a
// point that is near these two, and the march is held back a little for what is left out
float plateOf(vec3 q, vec3 nw, float dw, float iw, vec3 nk, float ik, float e, float size) {
  vec3 qq = q - e * nw;
  float a = dot(nw, qq) - dw * size;
  return max(max(a, -a - PLATE_THICK * size), dot(nk * ik - nw * iw, qq) / (ik + iw));
}
vec2 heroOf(vec3 q) {
  float out_ = length(q) - ${d(St)};
  if (out_ > .1) return vec2(out_, 30.);
  float beat = uShow.x + (gT - uTime) * uShow.y / 60.;
  float size = heroSize(beat), e = apartOut(size);
  // the two faces the point is nearest in reach (in the way of the plates), and how far the whole shape with every face e
  // further out is (the plates are all inside it, and with e = 0 it is the shape): far from that, no plate is near
  float b1 = -1e5, b2 = -1e5, d = -1e5;
  vec3 n1 = vec3(1, 0, 0), n2 = vec3(0, 1, 0);
  vec2 f1 = vec2(1), f2 = vec2(1); // (how far out, inverse) of each
  // A fixed bound (not min(uFaces, 0)) lets the compiler unroll this loop: room 1 19.4 -> 16.6 ms at 1080p
  // (kb/reports/space-room1-cost.md). The other loops keep min(uFaces, 0): unrolling them all gave no further gain.
  for (int i = 0; i < 16; i++) {
    float x = dot(gF[i].xyz, q), a = abs(x);
    vec3 n = x < 0. ? -gF[i].xyz : gF[i].xyz;
    float ei = e > 0. ? plateOut(e, n, beat) : 0.;
    d = max(d, a - gF[i].w * size - ei);
    float r = (a - ei) * (1. / gF[i].w); // (the side of the pair that is the nearer)
    vec2 f = vec2(gF[i].w, (1. / gF[i].w));
    if (r > b1) { b2 = b1; n2 = n1; f2 = f1; b1 = r; n1 = n; f1 = f; } else if (r > b2) { b2 = r; n2 = n; f2 = f; }
  }
  if (e > .002 && d < .1 * size) {
    float whole = d;
    // the two plates in one loop (one copy of plateOf in the program, not two: the program links quicker)
    float plates = 1e5;
    for (int k = min(uFaces, 0); k < 2; k++) {
      bool one = k == 0;
      vec3 nw = one ? n1 : n2;
      plates = min(plates, plateOf(q, nw, one ? f1.x : f2.x, one ? f1.y : f2.y, one ? n2 : n1, one ? f2.y : f1.y, plateOut(e, nw, beat), size));
    }
    d = HERO_PLATE_GRIP * plates;
    d = max(min(d, length(q) - .25 * uApart * size), whole);
  }
  return vec2(max(d, out_), 31.);
}
// Where a ray from q along v (room units; the room's time set by atTime) first meets the shape, within len: -1 if it
// misses. The shape is convex, so the ray is inside where it is inside every pair of its planes (a slab test): the far
// shapes are met so, once, not marched. Sharp-edged, whole (a third of the plates' reach added to every face); only used where the shape is a few pixels.
float gemHit(vec3 q, vec3 v, float len) {
  float beat = uShow.x + (gT - uTime) * uShow.y / 60.;
  float size = heroSize(beat), e = apartOut(size);
  float tn = 0., tf = len;
  for (int i = min(uFaces, 0); i < 16; i++) {
    float r = gF[i].w * size + .5 * e, nd = dot(gF[i].xyz, v), no = dot(gF[i].xyz, q);
    if (abs(nd) < 1e-6) {
      if (abs(no) > r) return -1.;
      continue;
    }
    float a = (-r - no) / nd, b = (r - no) / nd;
    tn = max(tn, min(a, b));
    tf = min(tf, max(a, b));
  }
  return tn < tf ? tn : -1.;
}
// Does the straight segment a-b (room units; the room's time set by atTime) pass the shape by, everywhere by more than
// margin? A slab test of the shape's hull with every plate as far out as its ripple can take it (plateOut: 1.3 e).
// heroOf is never less than the distance out of that hull, so a segment that misses it holds no point the march could
// count as a hit: the room can be crossed without marching, and no hit changes.
bool gemMissed(vec3 a, vec3 b, float margin) {
  float beat = uShow.x + (gT - uTime) * uShow.y / 60.;
  float size = heroSize(beat), e = apartOut(size);
  vec3 v = b - a;
  float tn = 0., tf = 1.;
  for (int i = 0; i < 16; i++) { // (a fixed bound, unrolled, as heroOf's)
    float r = gF[i].w * size + 1.3 * e + margin, nd = dot(gF[i].xyz, v), no = dot(gF[i].xyz, a);
    if (abs(nd) < 1e-6) {
      if (abs(no) > r) return true;
      continue;
    }
    float near = (-r - no) / nd, far = (r - no) / nd;
    tn = max(tn, min(near, far));
    tf = min(tf, max(near, far));
  }
  return tn > tf;
}
// What stands behind and inside the glass, along the ray it bends (one refraction, so it slides as the eye moves): three
// lamps, one of each hue group, circling inside the shape and seen only by what they light: the far faces, each a flat
// facet, the brighter the nearer a lamp
// is to it, so the light steps at their edges; and the far side's edges, where light passes. own: the near face's hue,
// which the far faces take too, so that the three hues stay in areas.
vec3 throughGlass(vec3 q, vec3 rd, float size, float beat, float away, vec3 own, float w) {
  float tf = 1e5, next = 1e5;
  vec3 back = vec3(0, 0, 1);
  for (int i = min(uFaces, 0); i < 16; i++) {
    float nd = dot(gF[i].xyz, rd), no = dot(gF[i].xyz, q), r = gF[i].w * size;
    if (abs(nd) < 1e-5) continue;
    float out_ = ((nd > 0. ? r : -r) - no) / nd;
    if (out_ < tf) { next = tf; tf = out_; back = nd > 0. ? gF[i].xyz : -gF[i].xyz; } else if (out_ < next) next = out_;
  }
  if (tf <= 0. || tf > 1e4) return vec3(0);
  vec3 light = own * .006;
  vec3 middle = back * size; // (near enough: a face is about the shape's radius out)
  float turn = slowOf(beat) * TAU / 16.;
  for (int k = min(uFaces, 0); k < 3; k++) { // (rolled: fewer live registers in the ray loop)
    float a = turn + float(k) * TAU / 3.;
    vec3 lamp = size * .6 * vec3(cos(a), sin(a), .6 * sin(2. * a + float(k)));
    vec3 from = middle - lamp;
    float u = dot(from, from) / (size * size);
    // one level a facet (u: from its middle), falling off so fast that only the facets a lamp stands before light up
    light += uHues[k] * (.0066 / (.008 + u * u * u));
  }
  // the far side's edges; the ray goes in or misses by a pixel at the outline, so their light dies away with the way through
  float edge = (1. - smoothstep(0., w, next - tf)) * smoothstep(0., 4. * w, tf);
  return light + edge * own * .35;
}
// which face a point of the surface is on: how far from the face it is nearest to (gap, in the shape's own radii), the face's
// direction, and how far out the point is as a share of that face's distance (1 on the face, less on a plate's back)
// group: which of the three hue groups colours it. The cube's four pairs of faces (12 and on) take one both sides: by side,
// the three of its faces seen at once could all be one group
struct Plate { int group; float gap; vec3 n; float out_; };
Plate plateAt(vec3 q, float size, float e, float beat) {
  float b1 = -1e5, b2 = -1e5;
  vec3 n1 = vec3(1, 0, 0);
  int h = 0;
  for (int i = min(uFaces, 0); i < 16; i++) {
    float x = dot(gF[i].xyz, q);
    vec3 n = x < 0. ? -gF[i].xyz : gF[i].xyz;
    float r = (abs(x) - (e > 0. ? plateOut(e, n, beat) : 0.)) * (1. / gF[i].w) / size;
    if (r > b1) { b2 = b1; b1 = r; n1 = n; h = i; } else if (r > b2) b2 = r;
  }
  return Plate(h < 12 ? h % 3 : h % 3, b1 - b2, n1, b1);
}
// What the ray sees where it meets the gem at q (room units) facing n, looking along v. The near shapes are thick dark
// glass: the body near black in its own hue, the light behind and inside it (throughGlass), the rods mirrored in it, bright
// only at its edges and glints, and faint outlines drawn in it. Shapes further off are small solids.
vec3 heroSurface(vec3 q, vec3 v, float beat, float away) {
  float size = heroSize(beat), e = apartOut(size);
  Plate f = plateAt(q, size, e, beat);
  // far off a shape is a few pixels of flat faces: no glints in it, and nothing mirrored or seen through it
  bool distant = away > FAR_DETAIL;
  // it faces as its face does (dark glass needs no finer measure), and a plate's back, seen when they are apart, the other way
  vec3 n = uApart > .002 && f.out_ < .87 ? -f.n : f.n;
  vec3 A = rigColour(away, 0.);
  // the near shapes' faces take three separate hue groups, a face each (uHues), its edges the next group's: areas of
  // colour side by side. Far off, one stop of the palette, each room further off a little further round
  float gp = uGemPos + max(away - 3., 0.) * GEM_DEPTH + uPalPhase * smoothstep(3., 8., away);
  float grouped = 1. - smoothstep(4., 6., away);
  vec3 far_ = paletteAt(gp), own = mix(far_, uHues[f.group], grouped);
  vec3 faceC = shifted(own, away), edgeC = shifted(mix(far_, uHues[(f.group + 1) % 3], grouped), away);
  // how small the gem looks: under about 40 pixels its edges thin out in proportion, and its faces carry the colour
  float small = 1. - smoothstep(25., 70., 2. * HERO_SIZE / max(gFoot, 1e-9));
  float c = max(dot(n, -v), 0.);
  float fres = pow(1. - c, 5.);
  float kick = gemKick(beat);
  vec3 r = reflect(v, n);
  float lamp = max(dot(n, normalize(vec3(.5, .8, -.35))), 0.);
  // A shape seen small is a small solid: its faces carry the colour.
  float glass = (1. - small) * (1. - smoothstep(3.6, 4.6, away)); // only the nearest shape is glass: the rest are small solids
  float solidLevel = .15 + .55 * lamp;
  vec3 col = faceC * mix(solidLevel * (1. + 1.5 * kick), .006 + .012 * lamp, glass) + faceC * fres * (.15 + 1.5 * kick);
  vec3 rd = refract(v, n, 1. / 1.5);
  float thin = mix(1., .4, small); // the edges' width, and with it their light, under about 40 pixels
  float w = max(1.5 * gFoot / HERO_SIZE * thin, .0015);
  // seen at a slant a line's width shows thinner and the march's stopping point wanders across it, so it breaks into dots:
  // the width grows as the face turns away and the light drops by the same share (the line's coverage stays what it was)
  float slant = clamp(c, .25, 1.);
  // (the light inside flares on the kick; through a face that fills the screen it is held down, or the face is a pale sheet)
  float huge = smoothstep(.25, .65, 2. * HERO_SIZE / max(gFoot * uRes.y, 1e-9)); // (the shape's width, in screen heights)
  if (glass > 0. && dot(rd, rd) > .5) col += glass * (1. - fres) * (.75 + 1.3 * kick) * (1. - .85 * huge) * throughGlass(q, rd, size, beat, away, faceC, w * 3. / slant);
  // The grooves, faint (from the torus work: thin lines running with the shape of a band, as in its Hilbert band): nested outlines
  // inside each face, one every GROOVE_PITCH in the face's own radii from its edges, that flow slowly in towards the middle. They
  // fade as a line nears a pixel in pitch (so they never shimmer), within a few pixels of the edge and towards a
  // face's middle.
  if (!distant) {
    float px = max(gFoot / HERO_SIZE, 1e-4) / max(c, .25); // a pixel in the face's units (longer along a face seen at a slant: the lines fade there before they alias)
    // (all in pitches, so that the pitch, a knob, is divided by twice and no more: constants fold, .5 ms a frame less)
    float pitches = px / GROOVE_PITCH;
    float dist = abs(fract(f.gap / GROOVE_PITCH - .25 * slowOf(beat)) - .5); // from the middle of the nearest line
    float wd = max(.09, 1.2 * pitches); // a line's width: under a tenth of the pitch, at least a pixel
    float seen = (1. - smoothstep(.15, .35, pitches)) * smoothstep(.04, .12, f.gap) * (1. - smoothstep(.6, 1.1, f.gap)) * (1. - small);
    float groove = (1. - smoothstep(.5 * wd, wd, dist)) * seen;
    col += edgeC * groove * (.012 + .025 * lamp + .08 * fres + .15 * kick);
  }
  // no face burns out to white, and glass stays dark however much stands behind it: the light so far is held under a soft
  // shoulder (lower for glass), its hue kept. The glints, the mirrored rods and the edges go on over it
  float over = max(max(col.r, max(col.g, col.b)) - mix(.35, .12, glass), 0.);
  col /= 1. + over * mix(1., 2.2, glass);
  // wet glass (a glint width under 1): the face goes blacker under what it mirrors
  float wet = clamp((1. - K_GLINT) * 2., 0., 1.), satin = clamp((K_GLINT - 1.) * .5, 0., 1.);
  col *= 1. - .7 * wet * glass;
  // the strip lamps all round that the face mirrors, away from the middle of the slider only: wet glass shows them sharp and
  // bright, satin black takes them soft, wide and faint, never as one even colour
  float sharp = 6. + 40. * wet - 3. * satin, lamps = distant ? 0. : 1.5 * wet + .09 * satin;
  float shine = (.35 + .65 * fres) / (K_GLINT * K_GLINT); // wet glass mirrors the rods brightly, satin hardly
  // (past two rooms the rods in the glass are a few pixels: left out, as they were never seen there)
  for (int i = min(uFaces, 0); i < 3; i++) {
    if (away > FAR_DETAIL) break;
    if (lamps > 0.) { // (in this loop, not one of its own, which cost every frame .6 ms more)
      float turn = float(i) * 2.4;
      vec3 way = uRig * vec3(cos(turn), sin(turn), .3), along = uRig * vec3(-sin(turn), cos(turn), .5);
      // (the lamps are near: they shift with the place on the face too, so that a face is never filled evenly by one)
      float band = pow(.5 + .5 * cos(7. * dot(r, way) + 7. * dot(q, along) / size + turn), sharp);
      col += uHues[i] * band * max(.3 + cos(4. * dot(r, along) - turn), 0.) * lamps; // (the second factor gives each lamp ends)
    }
    vec3 a = uAxis[i].xyz, w = cross(r, a);
    float den = dot(w, w), b = dot(r, a);
    if (den < 1e-4) continue;
    float s = (b * dot(a, q) - dot(r, q)) / (1. - b * b);
    if (s < 0.) continue;
    // the tube as the glass shows it: a thin sharp line and, wider, the glossy reflection of its colours
    float miss = abs(dot(q, w)) / sqrt(den);
    float gloss = L_REFL.x * (.2 + .8 * fres) * exp(-miss / L_REFL.y) * (.4 + .6 * glass);
    col += smoothstep(.02, .3, den) * (exp(-pow(miss / .025, 2.)) * shine * 5. + .3 * gloss) * A * (.9 + 1.5 * kickAtBeat(beat));
  }
  // The rods meet the core: where each axis leaves the gem, a hot point of the rod's light, and on the kick a ring of it
  // spreads over the faces from there, over a beat, dying as it goes (the ring's brightness is the gem's own kick and its tail,
  // so it is as strong as the energy and none in the calm; the pulses layer weights the ring, the core layer the point).
  // Every room's gem is the same gem and every rod meets it the same, each at its own beat (beat: the room's time shift).
  if (!distant) {
    vec3 qn = q / max(length(q), 1e-4);
    float age = fract(beat);
    float spread = RING_SPREAD * age;
    float ringW = .05 + .08 * age; // radians: the ring is thin when it is born and softens as it spreads
    float ringLife = (1. - age) * (1. - age);
    for (int i = min(uFaces, 0); i < uAxis.length(); i++) {
      if (uAxis[i].w <= 0.) continue; // an axis the room does not have
      float th = acos(min(abs(dot(qn, uAxis[i].xyz)), 1.));
      float spot = exp(-pow(th / .1, 2.));
      float ring = exp(-pow((th - spread) / ringW, 2.)) * ringLife;
      // (on a face that fills the screen these are a pale soft wash, so they are held down there with the light inside)
      col += mix(A, vec3(1.), .35) * (L_CORE.x * spot * (.3 + 3. * kick) + L_PULSE.x * ring * 1.2 * kick) * (1. - .85 * huge);
    }
  }
  float edge = (1. - smoothstep(0., w / slant, f.gap * 1.1)) * slant * thin;
  col += edge * (edgeC * (mix(.08, .65, glass) + fres * 2. + 1.5 * kick));
  // apart: the glow from inside, seen through the gaps
  float inside = length(q);
  // (a glow that thins away from the middle, never a flat fill)
  float core = 1. - smoothstep(0., .3, inside / (uApart * size + 1e-4));
  col += mix(edgeC, vec3(1), .35) * (mix(.3, ${d(zt)}, min(1., 2. * uHear.w)) + 1.2 * kick) * uApart * core * core;
  return col;
}
vec2 contentsOf(vec3 q) { return heroOf(q); }
`,Nt=e=>{const t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]},ye=[];for(let e=0;e<4;e++)for(let t=e+1;t<4;t++)for(const a of[1,-1]){const o=[0,0,0,0];o[e]=1,o[t]=a,ye.push(Nt(o))}const qt=[0,1,2,3].map(e=>{const t=[0,0,0,0];return t[e]=1,t}),Gt=[...ye,...qt],D=5,P=64,B={xw:1,yw:2,breathe:2},ee={zw:.9,xz:.4},Ut=.08,Za=1.25,Wt=.32,ke=Math.SQRT2,Qa=2*ke,Ya=80,Dt=7;function Bt(e){const t=e.faces.filter((a,o)=>o%2===0);return{axes:t.map(a=>a.normal),halves:t.map(a=>a.dist)}}const ja={axes:m.filter((e,t)=>m.findIndex(a=>e[0]+a[0]===0&&e[1]+a[1]===0&&e[2]+a[2]===0)>t),halves:[0,1,2,3,4,5].map(()=>ke)},$t=()=>{const e=[];for(const[t,a]of Gt.entries()){const o=a.flatMap((n,r)=>Math.abs(n)>1e-9?[r]:[]),s=o.length>1?`c${o[0]}.xyz * .70710678 ${a[o[1]]<0?"-":"+"} c${o[o.length-1]}.xyz * .70710678`:`c${o[0]}.xyz`;e.push(`  m = ${s}; l = max(length(m), 1e-3); gF[${t}] = vec4(m / l, (${t<12?"reach.x":"reach.y"}) / l); longest = max(longest, l);`)}return e.join(`
`)},Va=(e,t)=>e.replace(`#version 300 es
`,`#version 300 es
#define HDR ${t?1:0}
`),te=30,Xa=`
${tt}
uniform float uGemDecay; // the gem's light lost a room unit (the room's own: CHOICES, gemDecay; .3 unless it asks for less)
uniform float uWebFog;   // the flat web's fog scale (CHOICES, webFog; 1 unless the room asks for a thinner one)
uniform int uFaces; // how many faces the room has: also 0 for a loop's start, so the compiler cannot unroll it (the gem's taps)
uniform mat3 uRig;      // the rig's frame in the room's map: columns right, up, ahead (the axis the eye looks down)
uniform vec3 uPal[${K}]; // the palette now, worked out once a frame (state.ts, paletteNow; palette.ts)
uniform float uPalPhase;   // how far round the palette the picture has slowly drifted
uniform float uRodPos;     // where on the palette the rods start: the stop whose hue is furthest from the gem's (palette.ts, rodStop)
uniform float uGemPos;     // where on the palette the far shapes' faces are: its brightest, cleanest stop (palette.ts, gemStop)
uniform vec3 uHues[3];     // the near shapes' faces: one colour of each of three hue groups (palette.ts, faceStops)
uniform vec3 uShow; // beats into the phrase (0 to 64), beats a minute, tension (0 to 1): show.ts
uniform vec2 uSlow; // the slow clock (stepShow.ts, state.drift): its beat in the phrase (0 to 64) and its pace, a share of the music's beats (1 at full energy). The breath, the turn and the packets' drift run on it; the kick stays on uShow
uniform vec4 uHear; // what the music does (music.ts, Feel): the bass (the gem's size, the seams' width), the highs (the seams' sparkle), how alive the picture is (1; low in a breakdown), the energy: how strong the kicks and the packets are (0 calm, no thump; 1 the full show)
uniform float uGemTurn; // how far the beats have turned the centre shape past the slow clock, in beats' worth of its turning
uniform float uBeat; // the light of a hit (beatLight.ts): far under the energy, which the shape and the packets take in full
uniform float uLag;        // seconds of delay for every room unit a ray has come
uniform vec4 uAxis[${Dt}];     // the lines through opposite faces' centres, in the room's frame, and how far out their faces are
float gT;                  // the room's time at the point being asked about; set by atTime
float gGem;                // how far the ray's eye is from the room's centre (room units): the gem takes one time, its room's, not one a step
float gFoot;               // how wide a pixel is there, in room units; set by the renderer
uniform float uHue; // how far round the colour wheel things turn, per room unit away

#define HERO_SIZE ${d(Wt)}  // the gem's radius, room units
#define WEB_LIFT 1.5   // how much brighter the rods are far off than near, at most
#define FAR_DETAIL 6.   // the gem's inner detail is drawn only this near (room units)
// how far round the palette (there and back = 2) a room unit is: of depth for the rods (K_DEPTH) and, a little less, for the far
// shapes (from the third unit out, so the near ones keep their clean stop), and along a rod (K_ALONG)
#define GEM_DEPTH (K_DEPTH * .733)
// the gem's light a ray distance t away (room units), a room being 2.8: as the screen shows it, one room off about .72, two
// .52, three .37, four .27 of the near one's (measured on stills of spaces 3, 4 and 7). The screen's value is this light to
// the power 1/2.2 and more, hence .3 a unit and not .116. Past four rooms it falls slowly (.012 a unit) so the farthest shape is still plainly there
float gemLight(float t) { return exp(-uGemDecay * min(t, 12.7) - .012 * max(t - 12.7, 0.)); }
// the web's light a ray distance t away, lifted beyond the first rooms so the rods read through the shapes in front of them
float webGain(float t) { return 1. + WEB_LIFT * smoothstep(2.8, 11., t); }
// how much of the gem a pixel can show: a gem smaller than three pixels gives way to the web, smoothly
float gemCover(float pixelsAcross) { return smoothstep(1., 3., pixelsAcross); }
#define TAU 6.28318531
mat2 turn2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

// a frame across axis u: e1, e2 and u right-handed
mat2x3 acrossOf(vec3 u) {
  vec3 e1 = normalize(cross(u, abs(u.y) < .9 ? vec3(0, 1, 0) : vec3(1, 0, 0)));
  return mat2x3(e1, cross(u, e1));
}
// the centre shape's turned faces (slice.ts), once a room: see the hero below
uniform float uApart; // 0 whole, 1 as far apart as it goes: stepShow.ts (the tension; falls back in a beat on the drop)
vec4 gF[16]; // the turned faces: direction (unit) and how far out, in the shape's radius
float gSliceT = 1e9; // the time gU was worked out for: once a room, not once a step
float gBreath;       // the shape's size at that time, a share of HERO_SIZE
float sliceMorph(float b) {
  float m = mod(b, ${d(P)});
  return smoothstep(8., 16., m) - smoothstep(40., 48., m);
}
void turnSlice(float T) {
  gSliceT = T;
  float b = uSlow.x + (T - uTime) * uShow.y * uSlow.y / 60.;
  float k = clamp(sliceMorph(b) + K_FORM, 0., 1.);
  vec2 reach = vec2(1. + ${d(D-1)} * smoothstep(.5, 1., k), ${d(D)} - ${d(D-1)} * smoothstep(0., .5, k));
  float turned = b + uGemTurn; // each beat has turned it on a notch: a hit of shape, which lights nothing
  float xw = TAU * ${d(B.xw)} * turned / ${d(P)}, yw = TAU * ${d(B.yw)} * turned / ${d(P)} + .5;
  mat2 A = turn2(xw), B = turn2(yw), C = turn2(${d(ee.zw)}), D = turn2(${d(ee.xz)});
  // the turn is linear: the four axes turned (their first three parts are all a face needs), and each face is one or the
  // sum of two of them
  vec4 c0 = vec4(1, 0, 0, 0), c1 = vec4(0, 1, 0, 0), c2 = vec4(0, 0, 1, 0), c3 = vec4(0, 0, 0, 1);
  c0.xw = A * c0.xw; c1.xw = A * c1.xw; c2.xw = A * c2.xw; c3.xw = A * c3.xw;
  c0.yw = B * c0.yw; c1.yw = B * c1.yw; c2.yw = B * c2.yw; c3.yw = B * c3.yw;
  c0.zw = C * c0.zw; c1.zw = C * c1.zw; c2.zw = C * c2.zw; c3.zw = C * c3.zw;
  c0.xz = D * c0.xz; c1.xz = D * c1.xz; c2.xz = D * c2.xz; c3.xz = D * c3.xz;
  // sixteen lines written out (faceLines): a loop over the tables indexes axis[] and gF[] by a variable, and a card keeps such
  // arrays in slow local memory; with the indices fixed they stay in registers. The same sums, so the same picture
  float longest = 0.;
  vec3 m;
  float l;
${$t()}
  // the radius is scaled by the longest turned normal, so the nearest face is at r whichever way the solid is turned
  for (int i = 0; i < 16; i++) {
    // (the size knob goes in here, once a room: HERO_SIZE stays a constant for the march, which costs .3 ms less a frame)
    gF[i].w = min(gF[i].w * longest, 12.) * (K_SIZE / HERO_SIZE);
  }
  gBreath = 1. + ${d(Ut)} * sin(TAU * ${d(B.breathe)} * b / ${d(P)});
}
void atTime(float T) {
  gT = T;
  // the hero turns once a phrase, as this room sees the beat
  if (T != gSliceT) turnSlice(T);
}

// ---- Things met whole, a room at a time ----
// Marching past thin things takes many small steps. Instead, as the ray enters each room, work out where it
// passes each one once: how far along it comes closest, and how close. That's exact in every geometry, and gives
// the hit, a soft edge and the glow around it in one go. What it meets waits in a queue, nearest first, and is drawn when the march gets that far, so
// it still sits in front of or behind the gem as it should.
vec3 shifted(vec3 c, float away);

#define QUEUE 4
const vec3 FOG = vec3(0); // black: the only light in the air is the light near the ray
float qT[QUEUE]; // where, as ray distance
vec3 qC[QUEUE];  // the light it sends, already times how much it covers
float qA[QUEUE]; // how much light from behind it stops
int qN = 0;
// each thing's distance, weighed by how much of the pixel it takes; t is the renderer's ray distance
float gDepth = 0.;
void drawNow(vec3 c, float a, float t, inout vec3 sum, inout float clear) {
  sum += clear * c;
  gDepth += clear * a * t;
  clear *= 1. - a;
}
// the nearest QUEUE wait; anything further than all of them is drawn now, a little out of order
void meet(float t, vec3 c, float a, inout vec3 sum, inout float clear) {
  if (qN == QUEUE) {
    if (t >= qT[QUEUE - 1]) { drawNow(c, a, t, sum, clear); return; }
    drawNow(qC[QUEUE - 1], qA[QUEUE - 1], qT[QUEUE - 1], sum, clear);
    qN--;
  }
  int at = qN;
  for (int i = QUEUE - 1; i > 0; i--)
    if (i <= qN && qT[i - 1] > t) { qT[i] = qT[i - 1]; qC[i] = qC[i - 1]; qA[i] = qA[i - 1]; at = i - 1; }
  qT[at] = t; qC[at] = c; qA[at] = a;
  qN++;
}
// draw what the march has reached
void reach(float t, inout vec3 sum, inout float clear) {
  for (int n = 0; n < QUEUE; n++) {
    if (qN == 0 || qT[0] > t) break;
    drawNow(qC[0], qA[0], qT[0], sum, clear);
    for (int i = 0; i < QUEUE - 1; i++) { qT[i] = qT[i + 1]; qC[i] = qC[i + 1]; qA[i] = qA[i + 1]; }
    qN--;
  }
}
${Ft}

${Ze}${We}
// what the scene writes, once the ray is done: its light and, as the picture can hold them (post.ts), either that
// light as it is with the ray's distance in alpha, or tone mapped. unit: the renderer's ray distance to a room unit.
vec4 sceneOut(vec3 colour, float clear, float unit) {
#if HDR
  float dist = min(gDepth / unit + clear * ${d(te)}, ${d(te)});
  return vec4(warmDark(max(colour, 0.)), dist);
#else
  return vec4(toneOf(warmDark(max(colour, 0.))), 1);
#endif
}

// the colour turned round the wheel (about grey) by uHue for every room unit away: far copies drift through hues
vec3 shifted(vec3 c, float away) {
  float a = TAU * uHue * away;
  vec3 k = vec3(.57735);
  return c * cos(a) + cross(k, c) * sin(a) + k * dot(k, c) * (1. - cos(a));
}
`,ve=[Q,ue],Kt=32,Zt=.3,Qt=.4,ae=(e,t,a)=>ce(Math.imul(e,977)+Math.imul(a,31)+Math.imul(t,7919))()*2-1;function Yt(e,t,a){const o=Math.floor(a),s=a-o,n=s*s*(3-2*s);return ae(e,t,o)*(1-n)+ae(e,t,o+1)*n}function jt(e,t){const a=M(t);return!e.named.includes(t)&&Math.abs(e.knobs[a].set-Pe(g[a],g[a].init))<1e-6}function Vt(e,t){for(const[a,o]of ve.entries()){const s=[o.id,...o.targets.map(n=>n.knob)].every(n=>jt(e,n));e.ownBlend[a]=Qe(e.ownBlend[a],s,t);for(const n of o.targets){const r=M(n.knob),i=e.ownBlend[a]*(n.knob==="apart"?Math.min(1,2*e.level):1),l=Yt(e.colors,r,(e.drift+e.ahead)/Kt+r*.618),h=.5+(o===Q?Qt*(l+1)/2:Zt*l);Oe({...o,targets:[n]},h,(f,u)=>{e.own[r]=i*(u-g[r].init)})}}}const Xt=.35,z=96,oe=320,xe=(e,t)=>t.part==="weight"?e[t.layer].weight:e[t.layer].shape[t.part];function Jt(e){const t=ce(e),a=[];for(const{id:o}of v)for(const s of["weight",0,1,2]){const n=b.map(h=>xe(h.look,{layer:o,part:s})),[r,i]=[Math.min(...n),Math.max(...n)],l={layer:o,part:s,lo:r,hi:i,periods:[z+t()*(oe-z),z+t()*(oe-z)],phases:[t(),t()]};i>r&&a.push(l)}return a}const se=new Map,ea=e=>{let t=se.get(e);return t||se.set(e,t=Jt(e)),t};function ta(e,t,a,o=1){const s=(Math.sin(2*Math.PI*(a/t.periods[0]+t.phases[0]))+Math.sin(2*Math.PI*(a/t.periods[1]+t.phases[1])))/2;return Math.min(t.hi,Math.max(t.lo,e+Xt*o*(t.hi-t.lo)*s))}function aa(e,t,a,o=1,s=1){if(o<=0)return e;const n={};for(const{id:r}of v)n[r]={...e[r],shape:[...e[r].shape]};for(const r of ea(t.seed)){const i=ta(xe(e,r),r,a*t.speed,s);r.part==="weight"?n[r.layer].weight=i:n[r.layer].shape[r.part]=i}return o>=1?n:de(e,n,o)}const Ee=e=>Number(e.get("k.wander")??0);function oa(e){const t=Ee(e);return{speed:Number.isFinite(t)&&t>0?t:1,seed:Number(e.get("k.wanderseed")??1)}}const ne=e=>Ee(e)>0;function Ae(e){const t=e.map(([s,n,r])=>[Math.max(j,s),s<j?Math.max(n,ze):n,r]),a=s=>!(s[2]>=15&&s[2]<=110);let o=0;return t.forEach((s,n)=>{(a(s)&&!a(t[o])||a(s)===a(t[o])&&s[1]>t[o][1])&&(o=n)}),1-o/(t.length-1)}function sa(e){const t=Math.round((1-Ae(e))*(e.length-1)),a=s=>180-Math.abs(180-Math.abs(s[2]-e[t][2]));let o=t;return e.forEach((s,n)=>{a(s)>a(e[o])&&(o=n)}),1-o/(e.length-1)}const Le=1-2/15,Se=1-13/15,na=e=>({...e,spread:.68+.2*e.spread,groups:3});function ra(e){const t=He(e),a=[];return t.forEach((o,s)=>{s&&Math.abs(Ce(o[2]-t[s-1][2]))<1?a.at(-1).push(o):a.push([o])}),a.length===3?a.map(o=>o[o.length>>1]):[2,7,13].map(o=>t[o])}const ia=[{name:"STEPS (flat)",live:"#define STEPS 220",deep:"#define STEPS 440",in:"flat",what:"ray steps a pixel, flat spaces"},{name:"STEPS (curved)",live:"#define STEPS 200",deep:"#define STEPS 400",in:"curved",what:"ray steps a pixel, curved spaces"},{name:"WALLS_END",live:"const float WALLS_END = 6., WALLS_FADE = 2.;",deep:"const float WALLS_END = 14., WALLS_FADE = 2.;",in:"curved",what:"walls a ray crosses before the neon light is gone (the live fade over the last two walls is kept)"},{name:"FAR_DETAIL",live:"#define FAR_DETAIL 6.",deep:"#define FAR_DETAIL 1000.",in:"both",what:"room units out to which the gem is drawn whole, with its inner detail, not as a slab"},{name:"reach",live:"the space's own (2 to 9 rooms)",deep:"twice that",what:"rooms away a ray looks (frame.ts, REACH_SCALE)"},{name:"laps",live:"1 (neon) or 2",deep:"4",what:"passes of the sphere a ray makes (state.ts, LAPS)"}],Ja=2,ha=4;function eo(e,t){return ia.filter(a=>a.in===t||a.in==="both").reduce((a,o)=>a.replace(o.live,o.deep),e)}const $=e=>ft.find(t=>t.id===e),re={fanBeat:2,streak:.28},ie=[{key:"1",name:"Poincaré dodecahedral space (the Poincaré homology sphere) · spherical, 120 rooms",plain:"Poincaré space, a 12-sided room",space:$("poincare"),fog:.3,reach:6},{key:"2",name:"Seifert–Weber space · hyperbolic, a 3/10 turn",plain:"Seifert–Weber space, a 12-sided room",space:$("seifert-weber"),fog:.18,reach:4},{key:"3",name:"Rhombic dodecahedral space · flat",plain:"Rhombic space, a diamond-walled room",flat:gt,reach:9,gemDecay:.15,webFog:.5},{key:"4",name:"Third-turn space · flat, a hexagonal prism, floor to ceiling with a third turn",plain:"Third-turn space, a six-sided room",flat:kt,reach:2,...re},{key:"5",name:"Half-turn space · flat, a cube, floor to ceiling with a half turn",plain:"Half-turn space, a cube room",flat:yt,reach:2,...re},{key:"6",name:"Mirrored dodecahedron · hyperbolic, every wall a mirror",plain:"Mirrored dodecahedron",space:$("mirrored"),fog:.22,reach:4},{key:"7",name:"Truncated octahedral space · flat",plain:"Truncated octahedral space, 14 sides",flat:pt,reach:3}],to=[0,1/256,1/128,1/64,1/27],ao=[0,1/48,1/24,1/12,1/6];function la(){return{pos:[.9,.35,-.9],yaw:-.5,pitch:-.12}}function ca(e){return{...Be(e,g),choice:ie.find(t=>t.key===e.get("space"))??ie[1],cam:la(),frame:pe,own:g.map(()=>0),ownBlend:ve.map(()=>1),named:[...e.keys()].filter(t=>t.startsWith("k.")).map(t=>t.slice(2)),rodSteady:e.get("k.rodsteady")!=="0",roll:0,switchTo:null,apart:0,gemPrev:Le,rodPrev:Se,facesPrev:[],faceTurns:[],neonLeft:0,fanFrom:null,fanSince:-1/0,elapsed:0,laps:e.has("deep")?ha:Math.min(2,Math.max(1,Number(e.get("laps")??1)||2)),deep:e.has("deep"),lookWander:oa(e),lookWanderOn:ne(e),lookWanderBlend:ne(e)?1:0,clock:0,walker:null,walkFor:"",walk:null,pending:null}}let c;function oo(e){if(c=ca(e),c.fading.push(()=>{c.gemPrev=ma(),c.rodPrev=ua(),c.facesPrev=ga(),c.faceTurns=[]}),De(c),e.has("neon")){const t=c.knobs[M("neon")];t.set=t.now=je(e.get("neon"))/b.length}c.gemPrev=_e(),c.rodPrev=Te(),Vt(c,1/0),fa()}function fa(){const e=c.choice.space;if(!e)return;let t=mt(pe,-.5,-.12);t=J(t,"forward",-e.inradius*.85,e.k),t=J(t,"up",e.inradius*.2,e.k),c.frame=we(t,e.k)}const so=e=>fe(g[M(e)],F(e)+c.own[M(e)]),no=()=>et(c.knobs).map((e,t)=>c.own[t]?fe(g[t],e+c.own[t]):e),ro=()=>F("lag"),io=()=>F("hueShift"),da=()=>{const e=F("neon")%b.length,t=Math.floor(e);return de(b[t].look,b[(t+1)%b.length].look,e-t)},ho=()=>{const e=Ke(c.level);return aa(da(),c.lookWander,c.drift+c.ahead,Math.max(c.lookWanderBlend,e.wanderBlend),e.wanderReach)},Te=()=>C.given?sa(C.given.stops):Se,_e=()=>C.given?Ae(C.given.stops):Le,ua=()=>c.rodPrev+(Te()-c.rodPrev)*c.palFade,ma=()=>c.gemPrev+(_e()-c.gemPrev)*c.palFade,he=()=>ra($e(na)),ga=()=>c.palFade<1&&c.facesPrev.length?Ie(c.facesPrev,he(),c.palFade,c.faceTurns):he(),le=new Map,lo=e=>le.get(e)??le.set(e,Bt(e)).get(e);export{Pa as $,eo as A,Q as B,ie as C,ue as D,Sa as E,Aa as F,St as G,ke as H,to as I,ao as J,g as K,Je as L,Dt as M,la as N,me as O,La as P,ro as Q,Za as R,_ as S,M as T,Ya as U,qa as V,Ga as W,so as X,Da as Y,Na as Z,Ka as _,_a as a,lo as a0,ja as a1,Ea as a2,Wa as a3,Ba as a4,va as a5,Fa as a6,$a as a7,ua as a8,ma as a9,Ua as aa,ga as ab,no as ac,io as ad,Qa as ae,Ja as af,xa as ag,ho as ah,v as ai,ot as aj,R as ak,ge as al,ee as am,Gt as an,Rt as ao,Ot as ap,B as aq,P as ar,D as as,Ut as at,ka as au,b as av,Vt as aw,Wt as ax,da as ay,za as b,Ra as c,k as d,T as e,at as f,E as g,dt as h,Ia as i,At as j,Y as k,Ta as l,J as m,c as n,mt as o,Oa as p,Ha as q,fa as r,Ma as s,we as t,X as u,Xa as v,d as w,oo as x,Ca as y,Va as z};
