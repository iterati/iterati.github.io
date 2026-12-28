import"./context-D3XY06_d.js";import{S as As,E as Es,P as Ss,a as Ms,b as Rs,s as Ls,o as Ts,n as _s,A as kt,C as Os,D as na,e as qe,F as zs,G as _,H as ra,I as Fs,p as zt,g as m,J as ia,B as yt,K as Ps,L as Hs,M as Cs,q as At,N as ha,m as Oe,O as et,Q as Is,d as ze,r as Bt,T as Oo,l as Ns,i as jt,h as tt,U as qs,V as Bs,W as Ds}from"./params-Cgvv6VKP.js";import{b as Gs,s as Us,o as A,m as N,a as Ws,g as $s,c as Ks}from"./glide-D35RGKMu.js";import{v as Xs,P as Fe,L as zo,D as Vs,b as Qs,c as Ys,g as Zs,d as js,w as Js,e as en,f as tn,h as on}from"./pages-BXG0P7n4.js";import{T as an,b as sn,l as nn,p as rn,c as Dt,g as hn,h as ln,u as cn,f as fn,j as un,s as dn,d as mn,r as pn,i as gn,o as wn}from"./step-aQ78c7IY.js";import{W as la}from"./warm-pBMAIPAD.js";const fe=[As,Es,{id:"lag",name:"time shift",range:[0,1/27],init:1/128,curve:3,wander:0},{id:"hueShift",name:"hue shift",range:[0,1/6],init:0,curve:2,wander:0},{id:"thick",name:"rod thickness",range:[.006,.14],init:.02,curve:1.6},{id:"lasers",name:"laser fans",range:[0,6],init:1},{id:"glow",name:"haze",range:[0,6],init:.2,curve:2},{id:"reach",name:"how far it shows",range:[.6,.08],init:.4},...Ss,...Ms,{id:"along",name:"color along a rod",range:[0,2.5],init:.5,curve:2,wander:0},{id:"depth",name:"color with depth",range:[0,.7],init:.15,wander:0}],yn=["along","depth"],bn=["speed","energy",...Rs,"hueShift","lag","lasers","glow","thick","exposure"],vn=e=>fe.map((t,o)=>Xs(t,e[o].now)),xn=e=>fe.findIndex(t=>t.id===e),kn=`uniform float uKnob[${fe.length}];
${fe.map((e,t)=>`#define K_${e.id.replace(/[A-Z]/g,o=>"_"+o).toUpperCase()} uKnob[${t}]`).join(`
`)}
`,k=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Et=e=>Math.hypot(e[0],e[1],e[2]),K=(e,t,o=1)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o],P=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Me=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],at=e=>{const t=Math.hypot(...e);return e.map(o=>o/t)},Gt=(1+Math.sqrt(5))/2,$e=[0,0,0,1],ee=(e,t,o)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+o*e[3]*t[3],ue=(e,t)=>t===1?Math.cos(e):Math.cosh(e),te=(e,t)=>t===1?Math.sin(e):Math.sinh(e);function Ft(e,t,o){const a=ee(e,t,o);return o===1?Math.acos(Math.min(1,Math.max(-1,a))):Math.acosh(Math.max(1,-a))}const Be=(e,t,o=1)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o,e[3]+t[3]*o],De=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t],Ke=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function G(e,t){const o=[0,0,0,0];for(let a=0;a<4;a++)for(let s=0;s<4;s++)o[s]+=e[a*4+s]*t[a];return o}function ro(e,t){const o=new Array(16).fill(0);for(let a=0;a<4;a++)for(let s=0;s<4;s++)for(let n=0;n<4;n++)o[a*4+s]+=e[n*4+s]*t[a*4+n];return o}function ca(e,t){const o=new Array(16);for(let a=0;a<4;a++)for(let s=0;s<4;s++)o[a*4+s]=e[s*4+a]*(s===3?t:1)*(a===3?t:1);return o}function An(e,t){const[o,a,s]=e,n=Math.cos(t),r=Math.sin(t),i=1-n;return[i*o*o+n,i*o*a+s*r,i*o*s-a*r,0,i*o*a-s*r,i*a*a+n,i*a*s+o*r,0,i*o*s+a*r,i*a*s-o*r,i*s*s+n,0,0,0,0,1]}function En(e,t,o){const a=ue(t,o),s=te(t,o),n=Ke.slice();for(let r=0;r<3;r++){for(let i=0;i<3;i++)n[r*4+i]+=(a-1)*e[i]*e[r];n[r*4+3]=-o*s*e[r]}for(let r=0;r<3;r++)n[12+r]=s*e[r];return n[15]=a,n}function Sn(e,t){const o=Ke.slice(),a=[e[0],e[1],e[2],t*e[3]];for(let s=0;s<4;s++)for(let n=0;n<4;n++)o[s*4+n]-=2*e[n]*a[s];return o}const U=(()=>{const e=[];for(const o of[1,-1])for(const a of[Gt,-Gt])e.push([0,o,a],[o,a,0],[a,0,o]);const t=Math.hypot(1,Gt);return e.map(o=>o.map(a=>a/t))})();function Mn(e,t){const o=(1+Math.cos(e))/(1-1/Math.sqrt(5));return t===1?Math.acos(Math.sqrt(o)):Math.acosh(Math.sqrt(o))}function Rn(e,t,o){return o===1?[-Math.cos(t)*e[0],-Math.cos(t)*e[1],-Math.cos(t)*e[2],Math.sin(t)]:[-Math.cosh(t)*e[0],-Math.cosh(t)*e[1],-Math.cosh(t)*e[2],-Math.sinh(t)]}const Ln=1/Math.sqrt(5),bt=(e,t)=>Math.abs(k(U[e],U[t])-Ln)<1e-9;function Tn(e,t){const o=[];for(let a=0;a<12;a++)for(let s=a+1;s<12;s++)for(let n=s+1;n<12;n++){if(!bt(a,s)||!bt(s,n)||!bt(a,n))continue;const r=[0,1,2].map(u=>U[a][u]+U[s][u]+U[n][u]),i=Math.hypot(...r),l=r.map(u=>u/i),c=k(U[a],l),h=t===1?Math.atan(Math.tan(e)/c):Math.atanh(Math.tanh(e)/c);o.push({at:[te(h,t)*l[0],te(h,t)*l[1],te(h,t)*l[2],ue(h,t)],faces:[a,s,n]})}return o}function Ut(e,t,o,a,s){const n=Mn(a,o),r=U.map(c=>Rn(c,n,o)),i=U.map((c,h)=>{if(s==="mirror")return{normal:r[h],glue:Sn(r[h],o),partner:h};const u=ro(En(c,2*n,o),An(c,s)),y=U.findIndex(g=>k(c,g)<-.99);return{normal:r[h],glue:ca(u,o),partner:y}}),l=[];for(let c=0;c<12;c++)for(let h=c+1;h<12;h++)bt(c,h)&&l.push({faces:[c,h]});return{id:e,name:t,k:o,faces:i,edges:l,inradius:n,mirrored:s==="mirror"}}const _n=[Ut("poincare","Poincaré dodecahedral space",1,2*Math.PI/3,Math.PI/5),Ut("mirrored","Mirrored dodecahedron",-1,Math.PI/2,"mirror"),Ut("seifert-weber","Seifert–Weber space",-1,2*Math.PI/5,3*Math.PI/5)];function fa(e,t){let o=Ke,a=t;for(let s=0;s<32;s++){let n=-1,r=-1e-12;if(e.faces.forEach((i,l)=>{const c=ee(a,i.normal,e.k);c<r&&([r,n]=[c,l])}),n<0)break;o=ro(e.faces[n].glue,o),a=G(e.faces[n].glue,a)}return o}const ua={right:[1,0,0,0],up:[0,1,0,0],forward:[0,0,1,0],pos:$e},On=(e,t,o,a)=>{const s=ue(o,a),n=te(o,a);return{...e,pos:Be(De(e.pos,s),e[t],n),[t]:Be(De(e[t],s),e.pos,-a*n)}},oe=On;function io(e,t,o){const a=(l,c,h)=>[Be(De(l,Math.cos(h)),c,Math.sin(h)),Be(De(c,Math.cos(h)),l,-Math.sin(h))],[s,n]=a(e.forward,e.right,t),[r,i]=a(s,e.up,o);return{pos:e.pos,right:n,up:i,forward:r}}function ht(e,t){const o=l=>De(l,1/Math.sqrt(Math.abs(ee(l,l,t)))),a=o(e.pos),s=(l,c,h)=>Be(l,c,-ee(l,c,t)/h),n=o(s(e.forward,a,t)),r=o(s(s(e.right,a,t),n,1)),i=o(s(s(s(e.up,a,t),n,1),r,1));return{pos:a,forward:n,right:r,up:i}}function da(e,t){const o=fa(e,t.pos);return o===Ke?t:ht({pos:G(o,t.pos),right:G(o,t.right),up:G(o,t.up),forward:G(o,t.forward)},e.k)}Ke.map(e=>-e);const zn=e=>e.k<0?1/0:e.id==="projective"?Math.PI:2*Math.PI;function ho(e){const t=e.k,o=e.inradius,s=U.filter((i,l)=>U.findIndex(c=>i[0]+c[0]===0&&i[1]+c[1]===0&&i[2]+c[2]===0)>l).map((i,l)=>({a:$e,u:[...i,0],lo:-o,hi:o,axis:l}));if(e.id==="projective")return s;const n=Tn(o,t),r=[];return n.forEach((i,l)=>n.forEach((c,h)=>{if(h<=l||i.faces.filter(y=>c.faces.includes(y)).length<2)return;const u=Be(c.at,i.at,-ee(c.at,i.at,t)/t);r.push({a:i.at,u:De(u,1/Math.sqrt(ee(u,u,t))),lo:0,hi:Ft(i.at,c.at,t),axis:-1})})),[...s,...r]}const Re=(e,t,o=0)=>e.flatMap(a=>[a,a.map(s=>-s)]).map(a=>({normal:at(a),dist:t(at(a)),screw:o})),ne=[1,-1],Fn={id:"rhombic",faces:Re([[1,1,0],[1,-1,0],[0,1,1],[0,1,-1],[1,0,1],[1,0,-1]],()=>Math.SQRT2),corners:[...[0,1,2].flatMap(e=>ne.map(t=>[0,1,2].map(o=>o===e?2*t:0))),...ne.flatMap(e=>ne.flatMap(t=>ne.map(o=>[e,t,o])))],edge:Math.sqrt(3)},dt=Math.SQRT2/(Math.sqrt(3)/2),Pn={id:"truncated",faces:[...Re([[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1]],()=>Math.SQRT2),...Re([[1,0,0],[0,1,0],[0,0,1]],()=>dt)],corners:[0,1,2].flatMap(e=>[0,1,2].filter(t=>t!==e).flatMap(t=>ne.flatMap(o=>ne.map(a=>{const s=[0,0,0];return s[t]=o*dt/2,s[3-e-t]=a*dt,s})))),edge:dt/Math.SQRT2},ae=Math.SQRT2;function Hn(e,t){return{id:e,faces:[...Re([[1,0,0],[0,0,1]],()=>ae),...Re([[0,1,0]],()=>ae,t)],corners:ne.flatMap(o=>ne.flatMap(a=>ne.map(s=>[o*ae,a*ae,s*ae]))),edge:2*ae}}const Wt=ae/Math.cos(Math.PI/6);function Cn(e,t){return{id:e,faces:[...Re([0,1,2].map(o=>[Math.cos(o*Math.PI/3),0,Math.sin(o*Math.PI/3)]),()=>ae),...Re([[0,1,0]],()=>ae,t)],corners:ne.flatMap(o=>[0,1,2,3,4,5].map(a=>{const s=Math.PI/6+a*Math.PI/3;return[Wt*Math.cos(s),o*ae,Wt*Math.sin(s)]})),edge:Wt}}const In=Hn("half-turn",Math.PI),Nn=Cn("third-turn",2*Math.PI/3),ma=[[1,0,0],[0,1,0],[0,0,1]],qn=(e,t)=>[k(e[0],t),k(e[1],t),k(e[2],t)],Bn=(e,t)=>e.map(o=>[0,1,2].map(a=>o[0]*t[0][a]+o[1]*t[1][a]+o[2]*t[2][a]));function Dn(e,t){const o=Math.cos(t),a=Math.sin(t),[s,n,r]=e,i=1-o;return[[o+i*s*s,i*s*n-a*r,i*s*r+a*n],[i*s*n+a*r,o+i*n*n,i*n*r-a*s],[i*s*r-a*n,i*n*r+a*s,o+i*r*r]]}const Pt=e=>e.screw?Dn(e.normal,-e.screw):ma,Gn=(e,t)=>e.faces.map(o=>o.dist-k(o.normal,t));function Un(e,t){let o=t,a=ma;for(let s=0;s<32;s++){const n=Gn(e,o),r=n.indexOf(Math.min(...n));if(n[r]>=0)break;const i=e.faces[r],l=Pt(i);o=qn(l,o.map((c,h)=>c-2*i.dist*i.normal[h])),a=Bn(l,a)}return{pos:o,turn:a}}const Wn=e=>Math.atan2(e[0][2],e[0][0]);function lo(e){const t=(s,n)=>Math.abs(k(s.normal,n)-s.dist)<1e-9,o=e.faces.filter((s,n)=>n%2===0).map((s,n)=>({a:s.normal.map(r=>-r*s.dist),w:s.normal,len:2*s.dist,axis:n})),a=[];return e.corners.forEach((s,n)=>e.corners.forEach((r,i)=>{if(i<=n||e.faces.filter(c=>t(c,s)&&t(c,r)).length<2)return;const l=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2]);a.push({a:s,w:[(r[0]-s[0])/l,(r[1]-s[1])/l,(r[2]-s[2])/l],len:l,axis:-1})})),[...o,...a]}const Le=[{id:"core",driver:"high",shapes:["width of the white core, in seam widths","sharpness of its edge","unused"]},{id:"halo",driver:"bass",shapes:["width of the wide halo, in tube-glows","share of the glow that is wide","swell on the kick"]},{id:"reflect",driver:"mid",shapes:["width of the gloss, room units","how far the spill reaches, room units","the spill, as a share of the gloss"]},{id:"pulse",driver:"tension",shapes:["length of a packet, times its own","how fast its tail dies, times its own","how far the colour runs on down its tail"]},{id:"haze",driver:"calm",shapes:["how soft far lines grow, per room unit","the fog left over at full weight (1 = none lifted)","unused"]},{id:"web",driver:"tension",shapes:["the distance the far lines begin at, room units","the length they take to arrive","unused"]}],$n=Le.length,Xe=[{name:"wire",look:{core:{weight:1,range:.3,shape:[1.6,2,0]},halo:{weight:.3,range:.15,shape:[3,.3,.5]},reflect:{weight:.15,range:.1,shape:[.2,.15,.1]},pulse:{weight:1.6,range:.5,shape:[1,1,.3]},haze:{weight:0,range:0,shape:[.1,.5,0]},web:{weight:.6,range:.2,shape:[2.8,4,0]}}},{name:"glass",look:{core:{weight:.4,range:.2,shape:[1,1.5,0]},halo:{weight:1.5,range:.4,shape:[3.5,.5,.8]},reflect:{weight:.7,range:.4,shape:[.25,.25,.3]},pulse:{weight:.7,range:.3,shape:[1.4,.8,.15]},haze:{weight:.15,range:.1,shape:[.12,.6,0]},web:{weight:.8,range:.2,shape:[2.8,5,0]}}},{name:"haze",look:{core:{weight:.15,range:.1,shape:[.8,1,0]},halo:{weight:.8,range:.3,shape:[3.5,.45,.4]},reflect:{weight:.3,range:.2,shape:[.5,.45,.5]},pulse:{weight:.6,range:.3,shape:[1.8,.6,.1]},haze:{weight:1,range:.4,shape:[.12,.35,0]},web:{weight:1.3,range:.3,shape:[1.2,3,0]}}}],Fo=e=>Math.max(0,Xe.findIndex(t=>t.name===e)),Kn=4,Xn=4*Kn;function pa(e,t,o){const a=o*o*(3-2*o),s=(r,i)=>r+(i-r)*a,n={};for(const{id:r}of Le){const[i,l]=[e[r],t[r]];n[r]={weight:s(i.weight,l.weight),range:s(i.range,l.range),shape:i.shape.map((c,h)=>s(c,l.shape[h]))}}return n}const Vn=(e,t)=>Math.max(0,e.weight+e.range*(2*t-1)),Po=["web","reflect","haze"];function Qn(e,t){return Le.map(({id:o})=>{const a=Po.indexOf(o);if(a<0)return 1;const s=Math.min(1,Math.max(0,e*Po.length-a));return 1-t*(1-s)})}function Yn(e,t,o=Le.map(()=>1)){return Le.flatMap(({id:a,driver:s},n)=>[Vn(e[a],t[s])*o[n],...e[a].shape])}function Ho(e,t,o){const a=s=>.5+(s-.5)*t;return{bass:a(e.bass),mid:a(e.mid),high:a(e.high),tension:o,calm:a(1-e.alive)}}const ga=.8,S=e=>Number.isInteger(e)?`${e}.`:`${e}`,Zn=.12,pe=.1,St=.4,jn=.34,Jn=1,wa=.42,ya=.24,er=18,tr=.35,or=1,ar=.15,sr=1,nr=.5,rr=.35,ir=.2,Co=9,hr=2.4,lr=e=>Math.min(1,Math.max(0,2*e)),cr=(e,t=tr)=>1+(t-1)*lr(e);function fr(e){return e<0||e>=St?0:e<pe?e/pe:(1-(e-pe)/(St-pe))**2}const ur=e=>Zn*Math.sqrt(Math.min(1,Math.max(0,e))),Io=e=>jn/Math.sqrt(Math.min(1,Math.max(.25,e))),dr=`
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
uniform vec4 uNeon[${$n}];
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
  if (s < 0. || s >= ${S(St)}) return 0.;
  if (s < ${S(pe)}) return s / ${S(pe)};
  float left = 1. - (s - ${S(pe)}) / ${S(St-pe)};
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
float gemPulse(float gem) { return 1. + max(2. * flightNow() * uHear.z, ${S(Jn)} * gemKick(beatAt(gem))); }
// the palette: one of Tapestry's, its stops filled in OKLCh (palette.ts) and run there and back (so it has no seam).
// The palette fades into the next, colour into colour. Worked out once a frame, on the CPU (state.ts, paletteNow): at
// every call site it made the program a third slower to build.
vec3 paletteAt(float x) {
  float u = abs(fract(x * .5) * 2. - 1.) * float(${Fe-1});
  int i = min(int(u), ${Fe-2});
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
  float hot = ${S(ir)} * exp(-blur * 4.);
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
    c += amp * (${S(rr)} * head * mix(tail, vec3(1), hot) + body * tail);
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
#define RING_PITCH .05
#define FLUTES 8.
#define CORE_R .42  // the lit core's radius, in the rod's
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
  if (gRodEnd) {
    // the cut end, solid glass seen into: the core's disc, a ring in the glass round it, and the bright ground rim
    float core = fineLine(rho, 2. * CORE_R, px);
    return A * (.06 + .1 * rho) * calm
      + core * (lit * 1.5 + L_CORE.x * white * (1. + 2. * kick) * calm * (1. - .7 * rho / CORE_R))
      + (.35 * fineLine(abs(rho - .66), .07, px) + fineLine(abs(rho - .9), .14, px)) * mix(A, white, .45) * (.7 + 2. * kick) * calm;
  }
  // rings and flutes, each gone before it is finer than about four pixels
  float along = gRodWall;
  float alongPx = foot / max(gRodSlant * max(facing, .3), .08);
  float ringsSeen = 1. - smoothstep(.12, .3, alongPx / RING_PITCH);
  float ringAt = abs(fract(along / RING_PITCH) - .5) * RING_PITCH;
  float groove = fineLine(ringAt, .008, alongPx) * ringsSeen;
  float lip = fineLine(abs(ringAt - .0065), .0032, alongPx) * ringsSeen;
  float turnPx = px / max(facing, .3); // a pixel round the rod, radians
  float flutesSeen = 1. - smoothstep(.12, .3, turnPx * FLUTES / TAU);
  float flute = fineLine(abs(fract(round_ * FLUTES / TAU) - .5) * TAU / FLUTES, .13, turnPx) * flutesSeen;
  // the lit core inside, rounded, and between it and the skin dark glass that thickens to a tinted rim
  float core = fineLine(rho, 2. * CORE_R, px);
  float round2 = sqrt(max(1. - rho * rho / (CORE_R * CORE_R), 0.));
  vec3 c = A * (.008 + .3 * pow(rho, 5.) * (1. + kick)) * calm
    + core * (lit * (.7 + 1.4 * round2) + L_CORE.x * white * pow(round2, 5.) * (1.3 + 3. * kick) * calm);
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
float heroSize(float beat) { return HERO_SIZE * (gBreath + max(${S(wa)} * shapeKick(beat), ${S(ya)} * uHear.x)); }
// how far the plates are out, room units, and the thickness of one
// (.5, was .4: the plates go further out, and with the ripple below stay inside the shape's outer cut, GEM_EDGE, at the breath's top)
float apartOut(float size) { return uApart * .5 * size; }
// The plates do not leave together: each side's distance out ripples with its direction and the beat, a wave that runs
// through the shape once every four beats (the angle's 1.5708 a beat) and swells a plate by up to 30 % or draws it in by as much. The factors
// 2.9, 1.7, 2.3 only make neighbouring sides' phases differ by about a third of a turn, so the wave reads as a wave and not as noise.
float plateOut(float e, vec3 n, float beat) { return e * (1. + .3 * sin(dot(n, vec3(2.9, 1.7, 2.3)) * 2.1 - 1.5708 * beat)); }
#define PLATE_THICK .26
#define HERO_PLATE_GRIP .6 // how much of its distance the plates' value is held back to, so the march stays clear of what is left out
#define GROOVE_PITCH .055 // a face's units (the shape's radii): about a dozen lines from an edge to the face's middle, finer than the first try (.09), which read as fat stripes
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
  float out_ = length(q) - ${S(ga)};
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
// lamps, one of each hue group, circling inside the shape; the far faces, each a flat facet of dim light, lit by the lamps
// near it; and the far side's edges, where light passes. own: the near face's hue, which the far faces take too, so that the
// three hues stay in areas.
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
  vec3 P = q + rd * tf;
  float facet = max(dot(back, uRig * vec3(.48, .64, .6)), 0.);
  vec3 light = own * (.004 + .17 * facet * facet * facet);
  float turn = slowOf(beat) * TAU / 16.;
  for (int k = min(uFaces, 0); k < 3; k++) { // (rolled: fewer live registers in the ray loop)
    float a = turn + float(k) * TAU / 3.;
    vec3 lamp = size * .6 * vec3(cos(a), sin(a), .6 * sin(2. * a + float(k)));
    vec3 past = q + rd * clamp(dot(lamp - q, rd), 0., tf) - lamp, on = P - lamp;
    float u = dot(past, past) / (size * size), v = dot(on, on) / (size * size);
    // the lamp itself, soft, and its light on the far face
    light += uHues[k] * (.75 * exp(-u / .018) + .004 / (.03 + u) + .05 * facet / (.1 + v * v));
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
  // (the light inside flares on the kick)
  if (glass > 0. && dot(rd, rd) > .5) col += glass * (1. - fres) * (.75 + 1.3 * kick) * throughGlass(q, rd, size, beat, away, faceC, w * 3. / slant);
  // The grooves, faint (from the torus work: thin lines running with the shape of a band, as in its Hilbert band): nested outlines
  // inside each face, one every GROOVE_PITCH in the face's own radii from its edges, that flow slowly in towards the middle. They
  // fade as a line nears a pixel in pitch (so they never shimmer), within a few pixels of the edge and towards a
  // face's middle.
  if (!distant) {
    float px = max(gFoot / HERO_SIZE, 1e-4) / max(c, .25); // a pixel in the face's units (longer along a face seen at a slant: the lines fade there before they alias)
    float dist = abs(fract(f.gap / GROOVE_PITCH - .25 * slowOf(beat)) - .5) * GROOVE_PITCH; // from the middle of the nearest line
    float wd = max(.09 * GROOVE_PITCH, 1.2 * px); // a line's width: under a tenth of the pitch, at least a pixel
    float seen = (1. - smoothstep(.15 * GROOVE_PITCH, .35 * GROOVE_PITCH, px)) * smoothstep(.04, .12, f.gap) * (1. - smoothstep(.6, 1.1, f.gap)) * (1. - small);
    float groove = (1. - smoothstep(.5 * wd, wd, dist)) * seen;
    col += edgeC * groove * (.012 + .025 * lamp + .08 * fres + .15 * kick);
  }
  // no face burns out to white, and glass stays dark however much stands behind it: the light so far is held under a soft
  // shoulder (lower for glass), its hue kept. The glints, the mirrored rods and the edges go on over it
  float over = max(max(col.r, max(col.g, col.b)) - mix(.35, .12, glass), 0.);
  col /= 1. + over * mix(1., 2.2, glass);
  // glints: two small hard lights out in the room, caught where a face turns them to the eye
  if (!distant) col += mix(faceC, vec3(1), .5) * (pow(max(dot(r, uRig * vec3(.62, .62, -.48)), 0.), 500.) + pow(max(dot(r, uRig * vec3(-.8, -.3, -.52)), 0.), 500.)) * 1.4;
  float shine = .35 + .65 * fres;
  // (past two rooms the rods in the glass are a few pixels: left out, as they were never seen there)
  for (int i = min(uFaces, 0); i < 3; i++) {
    if (away > FAR_DETAIL) break;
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
      col += mix(A, vec3(1.), .35) * (L_CORE.x * spot * (.3 + 3. * kick) + L_PULSE.x * ring * 1.2 * kick);
    }
  }
  float edge = (1. - smoothstep(0., w / slant, f.gap * 1.1)) * slant * thin;
  col += edge * (edgeC * (mix(.08, .65, glass) + fres * 2. + 1.5 * kick));
  // apart: the glow from inside, seen through the gaps
  float inside = length(q);
  // (a glow that thins away from the middle, never a flat fill)
  float core = 1. - smoothstep(0., .3, inside / (uApart * size + 1e-4));
  col += mix(edgeC, vec3(1), .35) * (mix(.3, ${S(ar)}, min(1., 2. * uHear.w)) + 1.2 * kick) * uApart * core * core;
  return col;
}
vec2 contentsOf(vec3 q) { return heroOf(q); }
`,mr=e=>{const t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]},ba=[];for(let e=0;e<4;e++)for(let t=e+1;t<4;t++)for(const o of[1,-1]){const a=[0,0,0,0];a[e]=1,a[t]=o,ba.push(mr(a))}const pr=[0,1,2,3].map(e=>{const t=[0,0,0,0];return t[e]=1,t}),va=[...ba,...pr],Pe=5,se=64,He={xw:1,yw:2,breathe:2},Mt={zw:.9,xz:.4},xa=.08,ka=1.25,Aa=.32,Ce=Math.SQRT2,No=2*Ce,st=80,Z=7;function gr(e){const t=e.faces.filter((o,a)=>a%2===0);return{axes:t.map(o=>o.normal),halves:t.map(o=>o.dist)}}const qo={axes:U.filter((e,t)=>U.findIndex(o=>e[0]+o[0]===0&&e[1]+o[1]===0&&e[2]+o[2]===0)>t),halves:[0,1,2,3,4,5].map(()=>Ce)},wr=()=>{const e=[];for(const[t,o]of va.entries()){const a=o.flatMap((n,r)=>Math.abs(n)>1e-9?[r]:[]),s=a.length>1?`c${a[0]}.xyz * .70710678 ${o[a[1]]<0?"-":"+"} c${a[a.length-1]}.xyz * .70710678`:`c${a[0]}.xyz`;e.push(`  m = ${s}; l = max(length(m), 1e-3); gF[${t}] = vec4(m / l, (${t<12?"reach.x":"reach.y"}) / l); longest = max(longest, l);`)}return e.join(`
`)},yr=(e,t)=>e.replace(`#version 300 es
`,`#version 300 es
#define HDR ${t?1:0}
`),Bo=30,Ea=`
${kn}
uniform float uGemDecay; // the gem's light lost a room unit (the room's own: CHOICES, gemDecay; .3 unless it asks for less)
uniform float uWebFog;   // the flat web's fog scale (CHOICES, webFog; 1 unless the room asks for a thinner one)
uniform int uFaces; // how many faces the room has: also 0 for a loop's start, so the compiler cannot unroll it (the gem's taps)
uniform mat3 uRig;      // the rig's frame in the room's map: columns right, up, ahead (the axis the eye looks down)
uniform vec3 uPal[${Fe}]; // the palette now, worked out once a frame (state.ts, paletteNow; palette.ts)
uniform float uPalPhase;   // how far round the palette the picture has slowly drifted
uniform float uRodPos;     // where on the palette the rods start: the stop whose hue is furthest from the gem's (palette.ts, rodStop)
uniform float uGemPos;     // where on the palette the far shapes' faces are: its brightest, cleanest stop (palette.ts, gemStop)
uniform vec3 uHues[3];     // the near shapes' faces: one colour of each of three hue groups (palette.ts, faceStops)
uniform vec3 uShow; // beats into the phrase (0 to 64), beats a minute, tension (0 to 1): show.ts
uniform vec2 uSlow; // the slow clock (stepShow.ts, state.drift): its beat in the phrase (0 to 64) and its pace, a share of the music's beats (1 at full energy). The breath, the turn and the packets' drift run on it; the kick stays on uShow
uniform vec4 uHear; // what the music does (music.ts, Feel): the bass (the gem's size, the seams' width), the highs (the seams' sparkle), how alive the picture is (1; low in a breakdown), the energy: how strong the kicks and the packets are (0 calm, no thump; 1 the full show)
uniform float uGemTurn; // how far the beats have turned the centre shape past the slow clock, in beats' worth of its turning
uniform float uBeat; // the light of a hit (beatLight.ts): far under the energy, which the shape and the packets take in full
uniform float uHideHere; // 1: the room the eye is in is left empty, so only its copies show
uniform float uLag;        // seconds of delay for every room unit a ray has come
uniform vec4 uAxis[${Z}];     // the lines through opposite faces' centres, in the room's frame, and how far out their faces are
float gT;                  // the room's time at the point being asked about; set by atTime
float gGem;                // how far the ray's eye is from the room's centre (room units): the gem takes one time, its room's, not one a step
float gFoot;               // how wide a pixel is there, in room units; set by the renderer
uniform float uHue; // how far round the colour wheel things turn, per room unit away

#define HERO_SIZE ${S(Aa)}  // the gem's radius, room units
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
  float m = mod(b, ${S(se)});
  return smoothstep(8., 16., m) - smoothstep(40., 48., m);
}
void turnSlice(float T) {
  gSliceT = T;
  float b = uSlow.x + (T - uTime) * uShow.y * uSlow.y / 60.;
  float k = sliceMorph(b);
  vec2 reach = vec2(1. + ${S(Pe-1)} * smoothstep(.5, 1., k), ${S(Pe)} - ${S(Pe-1)} * smoothstep(0., .5, k));
  float turned = b + uGemTurn; // each beat has turned it on a notch: a hit of shape, which lights nothing
  float xw = TAU * ${S(He.xw)} * turned / ${S(se)}, yw = TAU * ${S(He.yw)} * turned / ${S(se)} + .5;
  mat2 A = turn2(xw), B = turn2(yw), C = turn2(${S(Mt.zw)}), D = turn2(${S(Mt.xz)});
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
${wr()}
  // the radius is scaled by the longest turned normal, so the nearest face is at r whichever way the solid is turned
  for (int i = 0; i < 16; i++) {
    gF[i].w = min(gF[i].w * longest, 12.);
  }
  gBreath = 1. + ${S(xa)} * sin(TAU * ${S(He.breathe)} * b / ${S(se)});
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
${dr}

${an}${la}
// what the scene writes, once the ray is done: its light and, as the picture can hold them (post.ts), either that
// light as it is with the ray's distance in alpha, or tone mapped. unit: the renderer's ray distance to a room unit.
vec4 sceneOut(vec3 colour, float clear, float unit) {
#if HDR
  float dist = min(gDepth / unit + clear * ${S(Bo)}, ${S(Bo)});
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
`;function co(e){const{yaw:t,pitch:o}=e,a=[Math.sin(t)*Math.cos(o),Math.sin(o),Math.cos(t)*Math.cos(o)],s=[Math.cos(t),0,-Math.sin(t)],n=[a[1]*s[2]-a[2]*s[1],a[2]*s[0]-a[0]*s[2],a[0]*s[1]-a[1]*s[0]];return{right:s,up:n,forward:a}}const br=.35,mt=96,Do=320,Sa=(e,t)=>t.part==="weight"?e[t.layer].weight:e[t.layer].shape[t.part];function vr(e){const t=Ls(e),o=[];for(const{id:a}of Le)for(const s of["weight",0,1,2]){const n=Xe.map(c=>Sa(c.look,{layer:a,part:s})),[r,i]=[Math.min(...n),Math.max(...n)],l={layer:a,part:s,lo:r,hi:i,periods:[mt+t()*(Do-mt),mt+t()*(Do-mt)],phases:[t(),t()]};i>r&&o.push(l)}return o}const Go=new Map,xr=e=>{let t=Go.get(e);return t||Go.set(e,t=vr(e)),t};function kr(e,t,o,a=1){const s=(Math.sin(2*Math.PI*(o/t.periods[0]+t.phases[0]))+Math.sin(2*Math.PI*(o/t.periods[1]+t.phases[1])))/2;return Math.min(t.hi,Math.max(t.lo,e+br*a*(t.hi-t.lo)*s))}function Ar(e,t,o,a=1,s=1){if(a<=0)return e;const n={};for(const{id:r}of Le)n[r]={...e[r],shape:[...e[r].shape]};for(const r of xr(t.seed)){const i=kr(Sa(e,r),r,o*t.speed,s);r.part==="weight"?n[r.layer].weight=i:n[r.layer].shape[r.part]=i}return a>=1?n:pa(e,n,a)}const Ma=e=>Number(e.get("k.wander")??0);function Er(e){const t=Ma(e);return{speed:Number.isFinite(t)&&t>0?t:1,seed:Number(e.get("k.wanderseed")??1)}}const Uo=e=>Ma(e)>0;function Ra(e){const t=e.map(([s,n,r])=>[Math.max(zo,s),s<zo?Math.max(n,Vs):n,r]),o=s=>!(s[2]>=15&&s[2]<=110);let a=0;return t.forEach((s,n)=>{(o(s)&&!o(t[a])||o(s)===o(t[a])&&s[1]>t[a][1])&&(a=n)}),1-a/(t.length-1)}function Sr(e){const t=Math.round((1-Ra(e))*(e.length-1)),o=s=>180-Math.abs(180-Math.abs(s[2]-e[t][2]));let a=t;return e.forEach((s,n)=>{o(s)>o(e[a])&&(a=n)}),1-a/(e.length-1)}const La=1-2/15,Ta=1-13/15,Mr=e=>({...e,spread:.68+.2*e.spread,groups:3});function Rr(e){const t=Qs(e),o=[];return t.forEach((a,s)=>{s&&Math.abs(Ys(a[2]-t[s-1][2]))<1?o.at(-1).push(a):o.push([a])}),o.length===3?o.map(a=>a[a.length>>1]):[2,7,13].map(a=>t[a])}const Lr=[{name:"STEPS (flat)",live:"#define STEPS 220",deep:"#define STEPS 440",in:"flat",what:"ray steps a pixel, flat spaces"},{name:"STEPS (curved)",live:"#define STEPS 200",deep:"#define STEPS 400",in:"curved",what:"ray steps a pixel, curved spaces"},{name:"WALLS_END",live:"const float WALLS_END = 6., WALLS_FADE = 2.;",deep:"const float WALLS_END = 14., WALLS_FADE = 2.;",in:"curved",what:"walls a ray crosses before the neon light is gone (the live fade over the last two walls is kept)"},{name:"FAR_DETAIL",live:"#define FAR_DETAIL 6.",deep:"#define FAR_DETAIL 1000.",in:"both",what:"room units out to which the gem is drawn whole, with its inner detail, not as a slab"},{name:"reach",live:"the space's own (2 to 9 rooms)",deep:"twice that",what:"rooms away a ray looks (frame.ts, REACH_SCALE)"},{name:"laps",live:"1 (neon) or 2",deep:"4",what:"passes of the sphere a ray makes (state.ts, LAPS)"}],Tr=2,_r=4;function Or(e,t){return Lr.filter(o=>o.in===t||o.in==="both").reduce((o,a)=>o.replace(a.live,a.deep),e)}const _a=e=>e.hand??1,fo=.5,Wo=.15,uo=.3,Jt=.12,Oa=8,$o=2,j=32,mo=64,pt=80*Math.PI/180,zr=.005,I=e=>P(e,1/(Et(e)||1)),Ie=(e,t)=>I(K(e,t,-k(e,t)));function it(e,t,o){const a=Math.min(1,Math.max(-1,k(e,t))),s=Math.acos(a);return s<1e-6?I(K(P(e,1-o),t,o)):I(K(P(e,Math.sin((1-o)*s)/Math.sin(s)),t,Math.sin(o*s)/Math.sin(s)))}const za=(e,t)=>Math.acos(Math.min(1,Math.max(-1,k(I(e),I(t))))),re=e=>{const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function ie(e,t=0){let o=(Math.imul(e|0,2654435761)^Math.imul((t|0)+2135587861,2246822507))>>>0;return o=Math.imul(o^o>>>15,739982445)>>>0,o=Math.imul(o^o>>>12,695872825)>>>0,((o^o>>>15)>>>0)/4294967296}const Ko=e=>I(Me(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));function po(e,t,o){const a=Et(e.pos),s=I(e.pos),n=Ie(e.up,s);return{arrive:e,r:a,a:s,m:Me(n,s),n,omega:t,seed:o,corr:0,hold:1,shrink:0,since:-1/0}}const Fa=2,Pa=(e,t)=>re(t/e.hold)*re((t-e.since)/Fa);function Ha(e,t){const o=Math.floor(Math.max(0,t));let a=0;for(let s=0;s<o;s++)a+=e.omega*(.4+.8*ie(e.seed,s));return a+e.omega*(.4+.8*ie(e.seed,o))*re(t-o)+e.corr*Pa(e,t)}const Fr=4;function Ge(e,t){const o=Ha(e,t),a=K(P(e.a,Math.cos(o)),e.m,Math.sin(o)),s=re(t/Fr),n=it(e.arrive.look,P(a,-1),s);return{pos:P(a,e.r*(1-e.shrink*Pa(e,t))),look:n,up:Ie(it(e.arrive.up,e.n,s),n),hand:e.arrive.hand}}const go=(e,t)=>{const o=1-t,[a,s,n,r]=[o*o*o,3*o*o*t,3*o*t*t,t*t*t];return[a*e[0][0]+s*e[1][0]+n*e[2][0]+r*e[3][0],a*e[0][1]+s*e[1][1]+n*e[2][1]+r*e[3][1],a*e[0][2]+s*e[1][2]+n*e[2][2]+r*e[3][2]]},Pr=(e,t)=>{const o=1-t,a=[3*o*o,6*o*t,3*t*t];return I([0,1,2].map(s=>a[0]*(e[1][s]-e[0][s])+a[1]*(e[2][s]-e[1][s])+a[2]*(e[3][s]-e[2][s])))},Hr=e=>1-(1-Math.min(1,Math.max(0,e)))**2,Ca=(e,t)=>e.dash?Hr(t):re(t),$t=.4,Cr=.2;function Ia(e,t){const o=e.dash?e.from.look:it(e.from.look,P(I(go(e.pts,re(Math.min(t,$t)))),-1),re(t/Cr));return it(o,Pr(e.pts,Ca(e,t)),e.dash?re(t):re((t-$t)/(1-$t)))}function eo(e,t){const o=Ia(e,t);return{pos:go(e.pts,Ca(e,t)),look:o,up:Ie(it(e.from.up,e.upEnd,re(t)),o),hand:e.from.hand}}const wo=(e,t)=>t+e.beats*e.cross;function Ir(e,t){for(let a=1;a<=64;a++){if(!e.through(eo(t,a/64).pos,t.face))continue;let s=(a-1)/64,n=a/64;for(let r=0;r<30;r++){const i=(s+n)/2;e.through(eo(t,i).pos,t.face)?n=i:s=i}return n}return 1}function Nr([e,t,o,a],s=24){let n=1/0,r=0,i=0,l=0;for(let c=0;c<=s;c++){const h=c/s,u=1-h,y=u*u*u,g=3*u*u*h,p=3*u*h*h,d=h*h*h,w=y*e[0]+g*t[0]+p*o[0]+d*a[0],v=y*e[1]+g*t[1]+p*o[1]+d*a[1],b=y*e[2]+g*t[2]+p*o[2]+d*a[2],x=w*w+v*v+b*b;x<n&&(n=x,r=w,i=v,l=b)}return Math.hypot(r,i,l)-fo}function qr(e,t,o,a,s=60){let n=1/0;for(let r=0;r<=s;r++){const i=e.gaps(go(t.pts,r/s));if(i.shape<o||i.rods<a)return null;n=Math.min(n,i.shape)}return n}function Br(e,t,o,a,s=30){const n=l=>l*s*o/(60*t);let r=0,i=e(0);for(let l=1;l<=s&&n(r)<=a;l++){const c=e(l/s);r=Math.max(r,za(i,c)),i=c}return n(r)}function yo(e,t){return{pass:Wo+(uo-Wo)*(.1+.8*ie(e+11,t)),side:ie(e+5,t)<.5?-1:1}}function Se(e){let t=e.next();for(;!t.done;)t=e.next();return t.value}const Dr=300,Gr=8e3,Ur=.25;function*bo(e,t,o,a){const s=e.faces[o],n=s.dir;if(a.dash&&!a.tempos&&za(t.look,n)*a.bpm/(60*$o)>pt*(1+1e-6))return null;const r=Ko(n),i=Me(n,r),l=Ie(t.up,n),c=[...Array(8).keys()].sort((h,u)=>ie(a.seed,h*7+1)-ie(a.seed,u*7+1));for(const h of a.via?[a.via[0]]:c)for(const u of a.via?[a.via[1]]:[.3,.2,.42,.55]){const y=h/8*2*Math.PI,g=K(P(r,Math.cos(y)),i,Math.sin(y)),p=I(K(P(n,s.half),g,u)),d=e.hit(o,p);if(yield 10,d===null)continue;const w=P(p,d+zr);if(!e.through(w,o))continue;const v=K(w,t.pos,-1),b=P(K(w,t.pos),.5),x=Et(Ie(b,I(v)))>.001?Ie(b,I(v)):Ko(I(v)),E=a.pass;let R=null,M=P(x,a.side);const L=F=>[t.pos,K(K(t.pos,v,1/3),M,F),K(w,n,-Et(v)/3),w],q=F=>{const he=L(F),B={pos:w,look:n,up:l,hand:t.hand};return{face:o,from:t,pts:he,upEnd:l,end:B,arrive:e.glue(o,B),pass:0,beats:a.dash?$o:Oa,dash:!!a.dash,via:[h,u],cross:1}},X=F=>Nr(L(F))-E;for(const F of[1,-1]){M=P(x,a.side*F);let he=0,B=X(0);Math.abs(B)<.02&&(R=0);for(let le=.1;R===null&&le<=2.5;le+=.15){const Te=X(le);if(B*Te<=0){let be=he,de=le;for(let ve=0;ve<14;ve++){const me=(be+de)/2;X(me)*B>0?be=me:de=me}R=(be+de)/2}[he,B]=[le,Te]}if(R!==null)break}if(R===null)continue;const O=q(R),D=Br(F=>Ia(O,F),O.beats,a.bpm,a.tempos?1/0:pt);yield 30;const V=a.bpm*pt/D;if(D>pt){a.tempos&&(a.tempos.over=Math.max(a.tempos.over,V));continue}const W=qr(e,O,E-.06,Jt+.04);if(yield 60,W===null)continue;O.pass=W,O.cross=Ir(e,O),yield 30;const z=po(O.arrive,0,0);let H=!0;for(let F=0;F<=40&&H;F++){const he=-1.3+F/40*4,B=e.gaps(P(K(P(z.a,Math.cos(he)),z.m,Math.sin(he)),z.r));(B.rods<Jt+.04||B.shape<uo)&&(H=!1),yield 1}if(H)return a.tempos&&(a.tempos.upTo=Math.min(a.tempos.upTo,V)),O}return null}const Na=e=>.03+.03*e;function Wr(e,t,o){const a=po(o,Na(0),t),s={env:e,seed:t,room:0,orbit:a,at:0,since:0,leg:null,legAt:0,faces:[],back:-1,prefer:-1,pending:null,pendingDash:!1,lastMoveAt:-1/0,pose:Ge(a,0),job:null,ahead:[],moves:[]};return s.job=qa(s,126,j-Oa,j,0),s}function Xo(e,t){for(;e.job&&t>0;){const o=e.job.next();o.done?e.job=null:t-=o.value}}function*qa(e,t,o,a,s){if(e.ahead=[],yield*$r(e,t,o,s),o<1)return;const n=(Math.floor(s/j)+1)*j,r=n/16,i=Ge(e.orbit,a);for(const l of n%mo===0?[!1,!0]:[!1]){const c={over:0,upTo:1/0},h=(yield*ge(e,i,t,r,l,!1,c))??(yield*ge(e,i,t,r,l,!0,c));h&&e.ahead.push({face:h.face,via:h.via,block:r,dash:l,until:a,tempos:c})}}function*ge(e,t,o,a,s,n=!1,r){const i=e.env.faces.length,l=[...Array(i).keys()].filter(g=>n||g!==e.back);l.sort((g,p)=>ie(e.seed,e.room*97+g)-ie(e.seed,e.room*97+p));const h=(e.faces.length>=2&&e.faces[0]===e.faces[1]&&!n?l.filter(g=>g!==e.faces[0]):l).sort((g,p)=>+(p===e.prefer)-+(g===e.prefer)),{pass:u,side:y}=yo(e.seed,a);for(const g of h){const p=yield*bo(e.env,t,g,{pass:u,side:y,bpm:o,seed:e.seed+e.room,dash:s,tempos:r});if(p)return p}return null}function*$r(e,t,o,a){if(e.prefer=-1,o<1)return;const s=e.at,n={...e.orbit},r=Ha(n,o),i=e.faces.length>=2&&e.faces[0]===e.faces[1],l=[...Array(e.env.faces.length).keys()].filter(p=>p!==e.back&&!(i&&p===e.faces[0])).sort((p,d)=>ie(e.seed+3,e.room*97+p)-ie(e.seed+3,e.room*97+d)),c=(Math.floor(a/j)+1)*j,{pass:h,side:u}=yo(e.seed,c/16),y=c%mo===0,g=()=>{for(let p=0;p<=24;p++){const d=e.env.gaps(Ge(n,(o+1)*p/24).pos);if(d.rods<Jt+.04||d.shape<uo)return!1}return!0};for(const[p,d]of[[.03,0],[.05,0],[.05,.12],[.05,.25]]){n.shrink=d;for(const w of l){const v=P(e.env.faces[w].dir,-1),b=k(v,n.a),x=k(v,n.m);if(Math.hypot(b,x)<.35)continue;let E=Math.atan2(x,b)-r;if(E-=2*Math.PI*Math.round(E/(2*Math.PI)),Math.abs(E)>p*o)continue;n.corr=E,n.hold=o;const R=g();if(yield 25,!!R&&(yield*bo(e.env,Ge(n,o),w,{pass:h,side:u,bpm:t,seed:e.seed+e.room,dash:y}))){e.prefer=w;const M=e.at>s?Math.min(e.at-e.since,o-Fa):-1/0;Object.assign(e.orbit,{corr:n.corr,hold:n.hold,shrink:n.shrink,since:M});return}}}}function Kr(e,t,o,a,s,n,r){e.at+=Math.max(0,t);const i=Math.floor(o/16),l=Math.floor(o/j),c=s?o%mo:o-l*j,h=!s&&a!==null&&l>Math.floor(a/j)&&e.at-e.lastMoveAt>j/2,u=s||h;u&&(e.job&&(Xo(e,1/0),e.orbit.since=-1/0),e.pending=e.at-Math.max(0,c),e.pendingDash=e.pendingDash||s);const y=u||Math.floor(e.at*2)!==Math.floor((e.at-t)*2);if(e.pending!==null&&y&&(s||e.leg===null)){if(e.leg===null)Xr(e,u?Math.max(0,c):0,e.at-e.pending,l,r,i,e.pendingDash,u)&&(e.pending=null);else{e.prefer=e.leg.face;const g=Se(ge(e,e.pose,r,i,!0))??Se(ge(e,e.pose,r,i,!0,!0));g&&(e.leg=g,e.legAt=e.at-Math.max(0,c),e.moves.push({at:e.legAt,grid:-1,late:e.at-e.pending,dash:!0,cross:wo(g,e.legAt)})),e.pending=null}e.pending===null&&(e.pendingDash=!1)}if(e.leg&&e.at-e.legAt>=e.leg.beats){const g=e.leg;e.faces.unshift(g.face),e.back=e.env.faces[g.face].partner,e.orbit=po(g.arrive,Na(n),e.seed+31*e.room),e.since=e.legAt+g.beats,e.room++,e.leg=null;const p=j-g.beats;e.job=qa(e,r,p,p,o)}return Xo(e,Math.max(Dr,Gr*t)),e.pose=e.leg?eo(e.leg,(e.at-e.legAt)/e.leg.beats):Ge(e.orbit,e.at-e.since),e.pose}function Xr(e,t,o,a,s,n,r,i){const l=Ge(e.orbit,e.at-e.since),c=e.ahead.find(y=>y.dash===r&&y.block===n&&s>y.tempos.over&&s<=y.tempos.upTo&&Math.abs(e.at-e.since-y.until)<Ur);let u=(c?Se(bo(e.env,l,c.face,{...yo(e.seed,n),bpm:s,seed:e.seed+e.room,dash:r,via:c.via})):null)??Se(ge(e,l,s,n,r))??Se(ge(e,l,s,n,r,!0));return!u&&r&&i&&(r=!1,u=Se(ge(e,l,s,n,!1))??Se(ge(e,l,s,n,!1,!0))),u?(e.leg=u,e.legAt=e.at-t,e.lastMoveAt=e.at,e.moves.push({at:e.legAt,grid:a,late:Math.max(0,o),dash:r,cross:wo(u,e.legAt)}),!0):!1}const Kt=e=>_n.find(t=>t.id===e),Vo={fanBeat:2,streak:.28},ye=[{key:"1",name:"Poincaré dodecahedral space (the Poincaré homology sphere) · spherical, 120 rooms",space:Kt("poincare"),fog:.3,reach:6},{key:"2",name:"Seifert–Weber space · hyperbolic, a 3/10 turn",space:Kt("seifert-weber"),fog:.18,reach:4},{key:"3",name:"Rhombic dodecahedral space · flat",flat:Fn,reach:9,gemDecay:.15,webFog:.5},{key:"4",name:"Third-turn space · flat, a hexagonal prism, floor to ceiling with a third turn",flat:Nn,reach:2,...Vo},{key:"5",name:"Half-turn space · flat, a cube, floor to ceiling with a half turn",flat:In,reach:2,...Vo},{key:"6",name:"Mirrored dodecahedron · hyperbolic, every wall a mirror",space:Kt("mirrored"),fog:.22,reach:4},{key:"7",name:"Truncated octahedral space · flat",flat:Pn,reach:3}],Vr=[0,1/256,1/128,1/64,1/27],Qr=[0,1/48,1/24,1/12,1/6];function Ba(){return{pos:[.9,.35,-.9],yaw:-.5,pitch:-.12}}function Yr(e){return{..._s(e,fe),choice:ye.find(t=>t.key===e.get("space"))??ye[1],cam:Ba(),frame:ua,rodSteady:e.get("k.rodsteady")!=="0",hideHere:e.get("away")!==null,roll:0,switchTo:null,apart:0,gemPrev:La,rodPrev:Ta,facesPrev:[],faceTurns:[],neon:{from:Xe[Fo(e.get("neon"))].look,to:Fo(e.get("neon")),k:1},fanFrom:null,fanSince:-1/0,elapsed:0,laps:e.has("deep")?_r:Math.min(2,Math.max(1,Number(e.get("laps")??1)||2)),deep:e.has("deep"),lookWander:Er(e),lookWanderOn:Uo(e),lookWanderBlend:Uo(e)?1:0,clock:0,walker:null,walkFor:"",walk:null,pending:null}}let f;function Zr(e){f=Yr(e),f.fading.push(()=>{f.gemPrev=Ka(),f.rodPrev=$a(),f.facesPrev=Xa(),f.faceTurns=[]}),Ts(f),f.gemPrev=Wa(),f.rodPrev=Ua(),vo()}function vo(){const e=f.choice.space;if(!e)return;let t=io(ua,-.5,-.12);t=oe(t,"forward",-e.inradius*.85,e.k),t=oe(t,"up",e.inradius*.2,e.k),f.frame=ht(t,e.k)}const Da=()=>qe("lag"),jr=()=>qe("hueShift"),xo=()=>pa(f.neon.from,Xe[f.neon.to].look,f.neon.k),Ga=()=>{const e=na(f.level);return Ar(xo(),f.lookWander,f.drift+f.ahead,Math.max(f.lookWanderBlend,e.wanderBlend),e.wanderReach)},Ua=()=>kt.given?Sr(kt.given.stops):Ta,Wa=()=>kt.given?Ra(kt.given.stops):La,$a=()=>f.rodPrev+(Ua()-f.rodPrev)*f.palFade,Ka=()=>f.gemPrev+(Wa()-f.gemPrev)*f.palFade,Qo=()=>Rr(Os(Mr)),Xa=()=>f.palFade<1&&f.facesPrev.length?Zs(f.facesPrev,Qo(),f.palFade,f.faceTurns):Qo();function Va(e){f.neon={from:xo(),to:e,k:0}}const Yo=new Map,Zo=e=>Yo.get(e)??Yo.set(e,gr(e)).get(e),Xt=(e,t)=>[k(e[0],t),k(e[1],t),k(e[2],t)];function Jr(e){const t=lo(e),o=(a,s)=>e.faces.every((n,r)=>r===s||n.dist-k(n.normal,a)>=0);return{faces:e.faces.map((a,s)=>({dir:a.normal,half:a.dist,partner:s^1})),through:(a,s)=>e.faces[s].dist-k(e.faces[s].normal,a)<0&&o(a,s),hit:(a,s)=>{const n=k(e.faces[a].normal,s);return n>.05?e.faces[a].dist/n:null},gaps:a=>{let s=1/0,n=1/0;for(let r=0;r<t.length;r++){const i=t[r],l=a[0]-i.a[0],c=a[1]-i.a[1],h=a[2]-i.a[2],u=Math.min(i.len,Math.max(0,l*i.w[0]+c*i.w[1]+h*i.w[2])),y=l-i.w[0]*u,g=c-i.w[1]*u,p=h-i.w[2]*u;if(y*y+g*g+p*p>n)continue;const d=Math.hypot(y,g,p);d<s&&(s=d,n=d*d*(1+1e-9))}return{shape:Math.hypot(a[0],a[1],a[2])-fo,rods:s}},glue:(a,s)=>{const n=e.faces[a],r=Pt(n);return{pos:Xt(r,ei(s.pos,n.normal,-2*n.dist)),look:Xt(r,s.look),up:Xt(r,s.up),hand:s.hand}}}}const ei=(e,t,o)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o];function Qa(e){const t=I(Me(Math.abs(e[1])<.9?[0,1,0]:[1,0,0],e));return[t,Me(e,t)]}function ti(e,t,o){const a=Math.hypot(...e),s=I(e),[n,r]=Qa(s);return{f:oe({right:[...n,0],up:[...r,0],forward:[...s,0],pos:$e},"forward",a*o,t),dir:s,b1:n,b2:r}}const Vt=(e,t)=>{const[o,a,s]=[k(t,e.dir),k(t,e.b1),k(t,e.b2)];return[0,1,2,3].map(n=>o*e.f.forward[n]+a*e.f.right[n]+s*e.f.up[n])};function Ya(e,t,o,a,s,n=1){const r=ti(e,a,s),i=Vt(r,t),l=Vt(r,o),c=Vt(r,P(Me(o,t),n));return{pos:r.f.pos,right:c,up:l,forward:i}}function oi(e,t,o){const a=e.pos[3],s=t===1?Math.acos(Math.min(1,a)):Math.acosh(Math.max(1,a)),n=I([e.pos[0],e.pos[1],e.pos[2]]),[r,i]=Qa(n),l=[n[0]*nt(s,t),n[1]*nt(s,t),n[2]*nt(s,t),-t*to(s,t)],c=g=>{const p=ee(g,l,t);return[0,1,2].map(d=>p*n[d]+k(g.slice(0,3),r)*r[d]+k(g.slice(0,3),i)*i[d])},h=c(e.forward),u=c(e.up),y=k(c(e.right),Me(u,h))<0?-1:1;return{pos:P(n,s/o),look:h,up:u,hand:y}}const nt=ue,to=te;function ai(e){const t=e.k,o=e.inradius/Ce,a=ho(e),s=r=>{const i=Math.hypot(r[0],r[1],r[2]),l=1/(i||1),c=to(i*o,t);return[r[0]*l*c,r[1]*l*c,r[2]*l*c,nt(i*o,t)]},n=r=>I([-e.faces[r].normal[0],-e.faces[r].normal[1],-e.faces[r].normal[2]]);return{faces:e.faces.map((r,i)=>({dir:n(i),half:Ce,partner:r.partner})),through:(r,i)=>{const l=s(r);return e.faces.every((c,h)=>h===i?ee(l,c.normal,t)<0:ee(l,c.normal,t)>=0)},hit:(r,i)=>{const l=e.faces[r].normal,c=y=>ee(s(P(i,y)),l,t);let h=0,u=6*Ce;if(c(u)>=0)return null;for(let y=0;y<40;y++){const g=(h+u)/2;c(g)>=0?h=g:u=g}return h},gaps:r=>{let i=s(r);Math.hypot(r[0],r[1],r[2])*o>e.inradius-1e-6&&(i=G(fa(e,i),i));const[l,c,h,u]=i;let y=1/0,g=NaN;for(let p=0;p<a.length;p++){const d=a[p],w=l*d.a[0]+c*d.a[1]+h*d.a[2]+t*u*d.a[3],v=l*d.u[0]+c*d.u[1]+h*d.u[2]+t*u*d.u[3];if(t===-1){if(w*w-v*v>g*g*(1+1e-9))continue}else if(g>0&&w*w+v*v<g*g-1e-9)continue;const b=t===1?Math.atan2(v,w):Math.atanh(Math.max(-.999999,Math.min(.999999,v/-w))),x=Math.min(d.hi,Math.max(d.lo,b)),E=nt(x,t),R=to(x,t),M=l*(E*d.a[0]+R*d.u[0])+c*(E*d.a[1]+R*d.u[1])+h*(E*d.a[2]+R*d.u[2])+t*u*(E*d.a[3]+R*d.u[3]),L=(t===1?Math.acos(Math.min(1,Math.max(-1,M))):Math.acosh(Math.max(1,-M)))/o;L<y&&(y=L,g=t===1?M:-M)}return{shape:Ft($e,i,t)/o-fo,rods:y}},glue:(r,i)=>{const l=Ya(i.pos,i.look,i.up,t,o,_a(i)),c=e.faces[r].glue,h={pos:G(c,l.pos),right:G(c,l.right),up:G(c,l.up),forward:G(c,l.forward)};return oi(ht(h,t),t,o)}}}const si=.6,ni=e=>{const t=Math.min(1,Math.max(0,(e-.3)/.65));return t*t*(3-2*t)},ri=(e,t,o)=>Math.max(ni(t),e-Math.max(0,o)/si);function ko(e){const t=at(e[0]),o=e.slice(1).map(at).filter(r=>Math.abs(k(r,t))<.999).sort((r,i)=>Math.abs(k(i,t))-Math.abs(k(r,t)))[0],a=k(o,t),s=at([o[0]-a*t[0],o[1]-a*t[1],o[2]-a*t[2]]);return{right:[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],up:s,ahead:t}}const ii=(e,t,o)=>e<o&&o<=t;function hi(e,t){f.choice.space?f.frame=io(f.frame,e,t):(f.cam.yaw+=e,f.cam.pitch=Math.max(-1.5,Math.min(1.5,f.cam.pitch+t)))}function li(e,t){const o=f.cam;Rt()?fi():f.roll=0;const a=f.fly&&_.size===0&&!Rt();a&&!ra.dragging&&(o.yaw+=Math.sin(t*.11)*.12*e,o.pitch+=(Math.sin(t*.07)*.35-o.pitch)*.2*e);const{right:s,forward:n}=co(o),r=1.4*e,i=(h,u)=>h.forEach((y,g)=>o.pos[g]+=y*u);(_.has("w")||_.has("arrowup"))&&i(n,r),(_.has("s")||_.has("arrowdown"))&&i(n,-r),(_.has("d")||_.has("arrowright"))&&i(s,r),(_.has("a")||_.has("arrowleft"))&&i(s,-r),_.has("space")&&i([0,1,0],r),_.has("shift")&&i([0,1,0],-r),a&&i(n,.45*e);const l=Un(f.choice.flat,o.pos);o.pos=l.pos;const c=Wn(l.turn);o.yaw+=c}const Rt=()=>f.fly&&!f.hands,jo=()=>{const e=f.choice.key;if(f.walker&&f.walkFor===e)return f.walker;const t=f.choice,o=t.space?ai(t.space):Jr(t.flat),a=o.faces[0],s={pos:[-a.dir[0]*1.45,-a.dir[1]*1.45+.3,-a.dir[2]*1.45],look:a.dir,up:[0,1,0]};return f.walkFor=e,f.walker=Wr(o,1+Math.floor(zs.next()*1e6),s),f.walker};function ci(e){const t=f.walk;return f.roll=0,da(e,ht(Ya(t.pos,t.look,t.up,e.k,e.inradius/Ce,_a(t)),e.k))}function fi(){const e=f.walk;f.cam.pos=[...e.pos],f.cam.yaw=Math.atan2(e.look[0],e.look[2]),f.cam.pitch=Math.asin(e.look[1]);const{right:t,up:o}=co(f.cam);f.roll=Math.atan2(-k(e.up,t),k(e.up,o))}const ui=.75,di=1,mi=.6;function Za(e){const t=c=>c.c[2]/(Math.hypot(...c.c)||1),o=c=>c.c.map(h=>h/(Math.hypot(...c.c)||1)*c.dist),a=c=>c.reduce((h,u)=>t(u)-.05*u.dist>t(h)-.05*h.dist?u:h),s=f.fanFrom,n=c=>Math.hypot(...o(c).map((h,u)=>h-s[u]));let r=s&&e.reduce((c,h)=>n(h)<n(c)?h:c);r&&n(r)>di&&(r=null);let i=r&&t(r)>ui?r:a(e);r&&i!==r&&t(i)<t(r)+.1&&(i=r),s&&i!==r&&(f.fanSince=f.elapsed),f.fanFrom=o(i);const l=Math.min(1,Math.max(0,(f.elapsed-f.fanSince)/mi));return{...i,shown:l*l*(3-2*l)}}function pi(e,t,o,a){const s=ko(a.axes),n=[o.right,o.up,t.forward],r=(c,h)=>ee(c,h,e.k),i=2*e.inradius,l=c=>{const h=Math.hypot(...c)?i:0,u=[...c.map(p=>p*te(h,e.k)),ue(h,e.k)],y=[...c.map(p=>p*ue(h,e.k)),-e.k*te(h,e.k)],g=p=>[...p,0].map((d,w)=>d+k(p,c)*(y[w]-(c[w]??0)));return{c:n.map(p=>r(u,p)),m:[s.right,s.up,s.ahead].flatMap(p=>n.map(d=>r(g(p),d))),dist:Ft(u,t.pos,e.k)/(e.inradius/Math.SQRT2)}};return Za([[0,0,0],...a.axes.flatMap(c=>[c,c.map(h=>-h)])].map(l))}function gi(e,t,o,a){const s=ko(o.axes),n=[t.right,t.up,e.forward],r=l=>{const c=l.map((h,u)=>h-a[u]);return{c:n.map(h=>k(c,h)),m:[s.right,s.up,s.ahead].flatMap(h=>n.map(u=>k(h,u))),dist:Math.hypot(...c)}},i=o.axes.flatMap((l,c)=>[1,-1].map(h=>l.map(u=>u*h*2*o.halves[c])));return Za([[0,0,0],...i].map(r))}const ja=(e,t)=>{const o=Math.cos(f.roll),a=Math.sin(f.roll);return{right:e.map((s,n)=>s*o+t[n]*a),up:t.map((s,n)=>s*o-e[n]*a)}};let Qt=null;function wi(e,t,o){if(Rt()){f.frame=ci(e);return}f.roll=0;let a=f.frame;const s=e.inradius/Math.SQRT2;f.fly&&_.size===0&&!ra.dragging&&(a=io(a,Math.sin(o*.11)*.12*t,Math.sin(o*.07)*.06*t));const n=1.4*s*t;(_.has("w")||_.has("arrowup"))&&(a=oe(a,"forward",n,e.k)),(_.has("s")||_.has("arrowdown"))&&(a=oe(a,"forward",-n,e.k)),(_.has("d")||_.has("arrowright"))&&(a=oe(a,"right",n,e.k)),(_.has("a")||_.has("arrowleft"))&&(a=oe(a,"right",-n,e.k)),_.has("space")&&(a=oe(a,"up",n,e.k)),_.has("shift")&&(a=oe(a,"up",-n,e.k)),f.fly&&_.size===0&&(a=oe(a,"forward",.45*s*t,e.k)),!(a===f.frame&&a===Qt)&&(Qt=da(e,ht(a,e.k)),f.frame=Qt)}function Ao(e){const t=f.pending;if(!t||!e.view(t))return;f.pending=null;const o=f.choice.space;f.choice=t,t.space&&t.space!==o&&vo()}function yi(e){f.switchTo??=ye[Fs(ye.indexOf(f.choice),ye.length)],e.view(f.switchTo)}function bi(e){if(!f.switchTo||!e.view(f.switchTo))return!1;const t=f.choice.key;return f.pending=f.switchTo,f.switchTo=null,Ao(e),console.log(`drive: switch ${t}->${f.choice.key} at beat ${f.beats.toFixed(2)}`),!0}const Ja=`
void main() {
  vec2 uv = ((gl_FragCoord.xy + uJitter) * 2. - uRes) / uRes.y;
  vec4 p, d;
  startRay(uv, p, d);
  vec3 glow = vec3(0);
  // what the ray has gathered so far, and how much light from further on still gets through
  vec3 sum = vec3(0);
  float clear = 1.;
  float t = 0., walls = 0.;
  float room = -1.;     // walls crossed when the ray came into this room
  for (int i = 0; i < STEPS; i++) {
    crossWalls(p, d, t, walls);
    if (uHideHere > 0. && walls < .5) {
      if (hideStep(p, d, t)) break;
      continue;
    }
    if (!beginStep(t, walls)) break;
    // what was met whole and is now reached
    reach(t, sum, clear);
    if (clear < .06) break;
    // a new room: meet what is in it whole (meetLines)
    if (walls != room) {
      room = walls;
      qN = 0;
      enterRoom(p, d, t, sum, clear, glow);
    }
    int skipped = skipRoom(p, d, t);
    if (skipped == 1) continue;
    if (skipped == 2) break;
    vec2 h = thingsAt(p, t);
    float light = lightAt(t, walls);
    float by;
    int touched = touch(p, d, t, h, hitDist(t), light, walls, sum, clear, glow, by);
    if (touched == 1) continue;
    if (touched == 2) break;
    by = clampStep(by, t);
    if (qN > 0) by = min(by, max(qT[0] - t, 0.) + QUEUE_SLACK); // stop where the next thing met whole is
    advance(p, d, by);
    t += by;
    if (t > RAY_END) break;
  }
  reach(1e9, sum, clear);
  vec3 colour = sum + clear * vec3(0) + glow;
  outColour = sceneOut(colour, clear, ROOM_SIZE);
}
`,Ne=12,vi=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uJitter;    // where in the pixel the ray goes, -.5 to .5 (the offline renderer's antialiasing; live 0)
uniform mat4 uCam;        // columns: right, up, forward, place
uniform float uTime;
uniform float uK;         // +1 spherical, −1 hyperbolic
uniform float uSize;      // how big the room's things are
uniform float uFog;       // how fast far rooms fade
uniform float uFar;       // how far a ray goes
uniform float uHalf;      // half a room across: the view dims into the dark over the last half room before uFar
uniform vec4 uNormal[${Ne}];
uniform mat4 uGlue[${Ne}];
const int MAX_LINES = ${Z}; // a pillar an axis
uniform vec4 uLineA[MAX_LINES]; // a point on it
uniform vec4 uLineU[MAX_LINES]; // the unit direction along it there
uniform vec4 uLineR[MAX_LINES]; // from lo to hi along it (from a), and its axis
uniform vec3 uLineMap0[MAX_LINES], uLineMap1[MAX_LINES]; // its ends in the room's map, in room units
uniform int uLines;
out vec4 outColour;
${Ea}
#define STEPS 200
#define PI 3.14159265

float form(vec4 a, vec4 b) { return dot(a.xyz, b.xyz) + uK * a.w * b.w; }
float Cos(float t) { return uK > 0. ? cos(t) : cosh(t); }
float Sin(float t) { return uK > 0. ? sin(t) : sinh(t); }
// how far p is from O
float fromO(vec4 p) { return uK > 0. ? acos(clamp(p.w, -1., 1.)) : acosh(max(p.w, 1.)); }

// the point's place in the room's own map: the direction from O and the true distance
vec3 mapOf(vec4 p) {
  float s = length(p.xyz);
  float d = uK > 0. ? atan(s, p.w) : asinh(s);
  return s > 1e-7 ? p.xyz * (d / s) : p.xyz;
}

// a ray from p heading d meets X's form as A·Cos s + B·Sin s: on the sphere R·cos(s − s*), on the hyperboloid
// −R·cosh(s − s*), with R the Cos of how close it comes
vec2 passOf(vec4 p, vec4 d, vec4 X) {
  float A = form(p, X), B = form(d, X);
  if (uK > 0.) return vec2(atan(B, A), acos(clamp(length(vec2(A, B)), -1., 1.))) / uSize;
  return vec2(atanh(clamp(-B / A, -.999999, .999999)), acosh(sqrt(max(A * A - B * B, 1.)))) / uSize;
}
float halfChord(float near, float r) {
  float c = Cos(r * uSize) / Cos(near * uSize);
  return (uK > 0. ? acos(clamp(c, -1., 1.)) : acosh(max(c, 1.))) / uSize;
}
float fadeOf(float t) { return exp(-t * uFog) * smoothstep(uFar, uFar - uHalf, t); }
float footOf(float t) { return max(1.25 / uRes.y * abs(Sin(t)) / uSize, 1e-5); }
vec3 chartOf(vec4 p) { return mapOf(p) / uSize; }
vec4 aheadOf(vec4 p, vec4 d, float s) { return Cos(s * uSize) * p + Sin(s * uSize) * d; }
// the room's things (contents.ts), in room units: the flat room's size, scaled down to this room
vec2 thingsOf(vec3 q) {
  vec2 h = contentsOf(q / uSize);
  // the gem is measured in the room's map, which is only nearly flat: step a little short
  return vec2(h.x * uSize * .85, h.y);
}
#define REACH ${ka.toFixed(2)} // the gem lies within this many uSizes of O

// ---- the room's lines, met whole ----
// how much of the neon shows at ray distance t: it fades sooner than the rest, since far off so many lines would
// only be a tangle
// Past the fifth wall or so the rooms are a web so fine that it only shimmers, and they were the dearest part of the
// frame (13 of 31 ms at 2560x1440, space 5): the light fades to nothing over the last two of WALLS_END walls crossed,
// and the ray stops there. Curved rooms only.
const float WALLS_END = 6., WALLS_FADE = 2.;
float gWallFade = 1.; // 1 up to WALLS_END - WALLS_FADE walls crossed, then down to 0 at WALLS_END
float neonFade(float t) { return fadeOf(t) * exp(-t * uFog * K_REACH / .3 * hazeFog()) * gWallFade * webGain(t / uSize) * webLayer(t / uSize); }
// A ray from p heading d, at s along it, is C(s)·p + S(s)·d. Against a line through a along u, form(x, a) and
// form(x, u) make up how far x is from it: g = form(x, a)² + k·form(x, u)² is cos² of the distance on the sphere,
// cosh² on the hyperboloid. Along the ray that's g(s) = m + X·Cos 2s + Y·Sin 2s: so where the ray comes closest,
// and where it meets a tube round the line, both come out in closed form.
struct Pass { float sc, h0, A; };
// h = sin² (sphere) or sinh² (hyperboloid) of the distance to the line, from the parts of p and d square to it: small
// numbers near the line, so the distance keeps its digits there (cos² near 1 lost them). Kept: where the ray comes
// closest (sc), h there (h0), and A: h grows from h0 by 2A sin² w (sinh² w) a distance w either side.
Pass passLine(vec4 p, vec4 d, vec4 a, vec4 u) {
  vec4 P = p - a * (uK * form(p, a)) - u * form(p, u);
  vec4 D = d - a * (uK * form(d, a)) - u * form(d, u);
  float p2 = form(P, P), Y = form(P, D), r2 = form(D, D), X = (p2 - uK * r2) * .5;
  float sc = uK > 0. ? .5 * atan(-Y, -X) : .5 * atanh(clamp(-Y / X, -.999999, .999999));
  vec4 x = Cos(sc) * P + Sin(sc) * D;
  return Pass(sc, max(form(x, x), 0.), uK > 0. ? length(vec2(X, Y)) : sqrt(max((X - Y) * (X + Y), 0.)));
}
float gAt(Pass g, float s) { float w = Sin(s - g.sc); return g.h0 + 2. * g.A * w * w; }
// the distance h stands for
float apartBy(float h) { return uK > 0. ? atan(sqrt(min(h, 1.)), sqrt(max(1. - h, 0.))) : asinh(sqrt(h)); }
// where along the ray it comes closest
float closestOf(Pass g) { return g.sc; }
// where it comes in to a tube of radius r round the line (only if it comes closer than r)
float intoTube(Pass g, float r) {
  float S = Sin(r), z = max(S * S - g.h0, 0.) / max(2. * g.A, 1e-12);
  if (uK > 0.) return g.sc - atan(sqrt(min(z, 1.)), sqrt(max(1. - z, 0.)));
  return g.sc - asinh(sqrt(z));
}
// how far along the line through a along u the point x is (it's nearest there)
float alongLine(vec4 x, vec4 a, vec4 u) {
  float al = form(x, a), be = form(x, u);
  return uK > 0. ? atan(be, al) : atanh(clamp(-be / al, -.999999, .999999));
}
// The pillars as the ray crosses this room from p heading d, len along (the space's units), coming in at ray
// distance t0. As in the flat renderer (shader.ts): a hit is met (queued) at the tube's surface, painted with its
// pattern; the glow is summed over the ray's stretch inside the room, here taking the distance as d² + a·(s − sc)²
// near the closest point (a from the distance a little way on), which is all glow needs.
// how near two segments in the room's map come (room units): the cheap first look, before any trigonometry
float segmentsApart(vec3 p0, vec3 p1, vec3 q0, vec3 q1) {
  vec3 u = p1 - p0, v = q1 - q0, w = p0 - q0;
  float a = dot(u, u), b = dot(u, v), c = dot(v, v), dd = dot(u, w), e = dot(v, w);
  float den = max(a * c - b * b, 1e-9);
  float s = clamp((b * e - c * dd) / den, 0., 1.);
  float t = clamp((b * s + e) / max(c, 1e-9), 0., 1.);
  s = clamp((b * t - dd) / max(a, 1e-9), 0., 1.);
  return length(w + u * s - v * t);
}
void meetLines(vec4 p, vec4 d, float len, float t0, inout vec3 sum, inout float clear, inout vec3 glow) {
  if (neonFade(t0) < .003) return; // the whole room is lost in the fog
  float B0 = rodBeat(t0 / uSize);
  // the ray's stretch through the room, in the room's map; there it bends a little
  vec3 m0 = chartOf(p), m1 = chartOf(aheadOf(p, d, len / uSize));
  float bend = .1 * len / uSize + .05, footR = footOf(t0 + len);
  // The gem at the room's centre hides what is in and behind it: a ray whose chord in the room's map comes within .3 of the
  // centre meets no rod past the place it goes in (a fraction of the ray's stretch). Left to the queue's order, a rod there
  // showed through the middle of the gem's face as a small white pie.
  vec3 chord = m1 - m0;
  float nearest = clamp(-dot(m0, chord) / max(dot(chord, chord), 1e-9), 0., 1.);
  float miss = length(m0 + chord * nearest);
  float goesIn = nearest - sqrt(max(.09 - miss * miss, 0.)) / max(length(chord), 1e-4); // 1 or more: the ray misses the gem
  if (miss >= .3) goesIn = 2.;
  float Rr = K_THICK, R = Rr * uSize;
  // Far off in hyperbolic space a pixel grows to many rooms wide; a pillar that thin beside it barely shows, so
  // it's only hit while it's at least a few percent of one
  for (int i = 0; i < MAX_LINES; i++) {
    if (i >= uLines) break;
    vec4 A = uLineA[i], U = uLineU[i], L = uLineR[i];
    // near enough to hit, or for its glow to show?
    // the haze reaches far (g² / (g² + d²)), so a rod is only left out where it is too far to show at all; its share
    // is faded to nothing before then, so no edge shows in the air
    float apart = segmentsApart(m0, m1, uLineMap0[i], uLineMap1[i]);
    if (apart > 1.3 + bend) continue;
    float window = 1. - smoothstep(.7, 1.3, apart);
    Pass g = passLine(p, d, A, U);
    float sc = closestOf(g);
    float dc = apartBy(gAt(g, sc));
    float scIn = clamp(sc, 0., len);
    float tc = t0 + scIn;
    float fade = neonFade(tc);
    if (fade < .003) continue;
    float foot = footOf(tc) * uSize;
    // the glow, in room units
    float gw = (Rr + .06) * HAZE_WIDE, dr = dc / uSize;
    float h = .05 * uSize, dh = apartBy(gAt(g, sc + h)) / uSize;
    float a = max((dh * dh - dr * dr) / (.0025), 1e-4), ra = sqrt(a);
    float k = sqrt(gw * gw + dr * dr);
    float gm = haloReach(gw, tc / uSize), km = sqrt(gm * gm + dr * dr);
    float most = clear * fade * K_GLOW * .05 * 3.1416 * gm * gm / (ra * km) * L_HALO.x * (1. + L_HAZE.x);
    if (most > .0005) {
      float rc = alongLine(aheadOf(p, d, scIn / uSize), A, U);
      float lenR = len / uSize, scR = sc / uSize;
      vec3 gc = seamLight(abs(clamp(rc, L.x, L.y) / uSize), B0, tc / uSize, 1.5 * k);
      float past = max(L.x - rc, rc - L.y) / uSize; // the pillar's haze ends with it
      glow += clear * fade * K_GLOW * .05 * haloOf(gw, dr, ra, scR, lenR, tc / uSize, kickAtBeat(B0)) * hazeLight(gc) * window * endGlow(past, gm) * (.15 + .85 * rodWhole(B0)); // (the haze goes with the rod)
    }
    // the hit
    // every lit line is at least 1.5 pixels wide, its light spread over that
    float Re = max(R, .75 * foot);
    if (dc >= Re + .5 * foot) continue;
    float s = dc < R ? intoTube(g, R) : sc;
    if (s < 0. || s >= len || s > goesIn * len) continue;
    vec4 x = Cos(s) * p + Sin(s) * d;
    float r = alongLine(x, A, U);
    if (r < L.x || r > L.y) continue;
    float edge;
    gRodEnd = false;
    if (rodCut(min(r - L.x, L.y - r) / uSize, .5 * (L.y - L.x) / uSize, rodBeat((t0 + s) / uSize), edge)) {
      // as in the flat renderer (shader.ts): the end of the kept rod, if the ray meets it before it leaves the tube
      float out_ = 2. * sc - s;
      vec4 far_ = Cos(out_) * p + Sin(out_) * d;
      float rate = (alongLine(far_, A, U) - r) / max(out_ - s, 1e-6);
      float way = rate * (r - L.x < L.y - r ? 1. : -1.);
      float on = rodEndOn(min(r - L.x, L.y - r) / uSize, sign(way), .5 * (L.y - L.x) / uSize, rodBeat((t0 + s) / uSize)) * uSize / max(abs(rate), 1e-4);
      if (dc >= R || rodNear(Rr, footOf(t0 + s)) <= 0. || on > out_ - s) continue;
      s += on;
      if (s >= len || s > goesIn * len) continue;
      x = Cos(s) * p + Sin(s) * d;
      r = alongLine(x, A, U);
      if (r < L.x || r > L.y) continue;
      gRodEnd = true;
    }
    float t = t0 + s;
    foot = footOf(t) * uSize;
    Re = max(R, .75 * foot);
    float cover = clamp((Re - dc) / foot + .5, 0., 1.) * sqrt(R / Re);
    if (cover * neonFade(t) < .01) continue; // too faint to show: a hit so thin and far off is not worth its colour
    float facing = sqrt(max(1. - dc * dc / (R * R), 0.));
    mat2x3 e = acrossOf(U.xyz);
    // the highlight's side: which side of the line the ray passes, taken where it comes closest
    vec4 closest = Cos(sc) * p + Sin(sc) * d;
    gRodSide = (dot(closest.xyz, normalize(cross(U.xyz, d.xyz))) >= 0. ? 1. : -1.) * dc / R;
    gRodSlant = ra;
    gRodWall = min(r - L.x, L.y - r) / uSize;
    if (gRodEnd) {
      // (how far off the axis the end is met)
      float off = apartBy(gAt(g, s));
      facing = sqrt(max(1. - off * off / (R * R), 0.));
      cover *= rodNear(Rr, foot / uSize);
      edge = 0.;
    }
    vec3 c = rodColour(r / uSize, atan(dot(x.xyz, e[1]), dot(x.xyz, e[0])), int(L.z), Rr, foot / uSize, rodBeat(t / uSize), t / uSize, facing, edge);
    meet(t, cover * mix(FOG, c, neonFade(t)), cover, sum, clear);
  }
}

// ---- the geometry the shared ray loop asks for (rayLoop.ts) ----
#define ROOM_SIZE uSize
#define RAY_END uFar
#define QUEUE_SLACK (.0002 * uSize)
float gExit = 1e5;        // how far along the ray it leaves the room, worked out exactly
bool gPast = false;       // getting past a far bit of the gem it has already drawn, thinner than a pixel
bool gBySkip = false;     // the ray passes this room's gem by: the room is crossed in one step

// how wide a pixel's ray has spread by t (the pixel's width an angle, times how far round)
float spreadAt(float t) {
  float pixel = 1.25 / uRes.y;
  return pixel * abs(Sin(t));
}
void startRay(vec2 uv, out vec4 p, out vec4 d) {
  p = uCam[3];
  d = uCam[0] * uv.x + uCam[1] * uv.y + uCam[2] * 1.6;
  d /= sqrt(form(d, d));
}
// Where the point is against each face: out through one, back in through its partner. And where the ray will
// leave the room, worked out exactly from where it meets each face's plane.
void crossWalls(inout vec4 p, inout vec4 d, float t, inout float walls) {
  float ratio;
  for (int n = 0; n < 4; n++) {
    int worst = -1;
    float least = 0.;
    ratio = 1e5;
    for (int f = 0; f < ${Ne}; f++) {
      if (f >= uFaces) break;
      float a = form(p, uNormal[f]);
      if (a < least) { least = a; worst = f; }
      // b > 0: heading out through this face, which it meets at tan t (or tanh t) = a / b
      float b = -form(d, uNormal[f]);
      if (b > 0.) ratio = min(ratio, max(a, 0.) / b);
    }
    if (worst < 0) break;
    p = uGlue[worst] * p;
    d = uGlue[worst] * d;
    walls += 1.;
  }
  gExit = uK > 0. ? atan(ratio) : ratio < 1. ? atanh(ratio) : 1e5;
}
bool hideStep(inout vec4 p, inout vec4 d, inout float t) {
  float by = min(gExit, uFar) + .0003 * uSize;
  float c = Cos(by), s = Sin(by);
  vec4 np = c * p + s * d;
  d = c * d - uK * s * p;
  p = np;
  t += by;
  return t > uFar;
}
bool beginStep(float t, float walls) {
  // once a far edge is thinner than the spread, draw it a pixel wide and faint in proportion, instead of hitting
  // and missing it from pixel to pixel
  gFoot = spreadAt(t) / uSize;
  if (uK != 0.) {
    gWallFade = 1. - smoothstep(WALLS_END - WALLS_FADE, WALLS_END, walls);
    if (gWallFade <= 0.) return false;
  }
  return true;
}
float hitDist(float t) { return max(.003 * uSize, min(spreadAt(t) * .5, .3 * uSize)); }
void enterRoom(vec4 p, vec4 d, float t, inout vec3 sum, inout float clear, inout vec3 glow) {
  gGem = fromO(Cos(t) * p - Sin(t) * d) / uSize;
  meetLines(p, d, gExit, t, sum, clear, glow);
  gBySkip = false;
  float hit = 0.;            // the farthest out touch() counts a hit in this room, room units (0: the eye's own room)
  float ball = 0.;           // the radius round the centre no hit is outside of
  vec2 pass = vec2(0);       // where the ray is closest to the centre, and how close
  // Another room's gem (the eye's own, at t 0, is marched as ever): marching beside it was most of its cost, so ask
  // once whether the ray can hit it at all. The shape is inside the ball of radius GEM_EDGE round the centre.
  if (t > 0.) {
    // the spread is widest a quarter turn out on the sphere, and on the hyperboloid grows all the way to the room's far side
    hit = hitDist(uK > 0. ? .5 * PI : t + min(gExit, uFar)) / (.85 * uSize);
    ball = ${S(ga)} + hit;
    pass = passOf(p, d, vec4(0, 0, 0, 1));
    gBySkip = pass.y >= ball;
  }
  if (!gBySkip) {
    // the room's time, for thingsAt and the test below. This is the program's only call of atTime: Direct3D inlines
    // turnSlice at every call, and a second one cost half a second of Chrome's compile
    atTime(uTime - uLag * gGem);
    // past .1 the march counts hits on the outer ball itself (heroOf's early return), which the faces do not bound.
    // In the room's map the ray bows away from the straight line between the two ends of its way through the ball, most
    // at the middle (its closest to the centre), so that bow is added to the slab test's margin.
    if (t > 0. && hit < .1) {
      float half_ = halfChord(pass.y, ball);
      vec3 a = chartOf(aheadOf(p, d, pass.x - half_)), b = chartOf(aheadOf(p, d, pass.x + half_));
      gBySkip = gemMissed(a, b, hit + length(chartOf(aheadOf(p, d, pass.x)) - .5 * (a + b)));
    }
  }
}
// the things, as they were when the light now arriving left them; only measured up close
vec2 thingsAt(vec4 p, float t) {
  if (gBySkip) return vec2(uFar, 0.); // nothing to hit: clampStep makes this the step to just out of the room
  float r = fromO(p);
  vec2 h = vec2(r - REACH * uSize, 0.);
  if (r <= (REACH + .05) * uSize) h = thingsOf(mapOf(p)); // (at the time enterRoom set)
  return h;
}
// the gem is not faded by the walls: it is solid in every room the ray reaches, and falls off by gemLight
float lightAt(float t, float walls) {
  return smoothstep(uFar, uFar - uHalf, t) * gemLight(t / uSize) * gemPulse(gGem);
}
int touch(inout vec4 p, inout vec4 d, inout float t, vec2 h, float hit, float fade, float walls, inout vec3 sum, inout float clear, inout vec3 glow, out float by) {
  // id 0 is no thing, only how far it's safe to step
  bool near = h.x < hit && h.y > .5;
  if (!near) gPast = false;
  by = h.x;
  if (near && gPast) by = max(abs(h.x), hit * .5);
  else if (near) {
    // the gem: opaque near, fading out with distance (so far gems are never crumbs or holes in the haze)
    // (a gem across fewer than three pixels gives way to the web)
    float cover = gemCover(2. * HERO_SIZE / max(gFoot, 1e-9));
    vec3 lit = vec3(.003);
    // the gem is shaded wherever it shows: its light is already in fade
    {
      vec3 q = mapOf(p);
      vec3 v = normalize(d.xyz - p.xyz * (d.w / p.w)); // the ray's heading, in the room's map
      lit = heroSurface(q / uSize, v, beatAt(gGem), t / uSize);
    }
    reach(t, sum, clear);
    glow *= mix(1., .75, cover);
    drawNow(cover * lit * fade, cover, t, sum, clear);
    if (clear < .06) return 2;
    gPast = true;
    by = max(abs(h.x), hit * .5);
  }
  return 0;
}
// step no further than just out of the room
float clampStep(float by, float t) { return max(min(by, gExit + .0003 * uSize), .0004 * uSize); }
void advance(inout vec4 p, inout vec4 d, float by) {
  float c = Cos(by), s = Sin(by);
  vec4 np = c * p + s * d;
  d = c * d - uK * s * p;
  p = np;
  // stay on the model, against rounding
  p /= sqrt(abs(form(p, p)));
  d -= form(d, p) * uK * p;
  d /= sqrt(form(d, d));
}
// no room is stepped over here: a room whose gem the ray misses is left by thingsAt's one step, through the loop's own
// advance (a second copy of the step here made Chrome's compile longer)
int skipRoom(inout vec4 p, inout vec4 d, inout float t) { return 0; }
${Ja}
`;Zr(zt);const vt=14,xi=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uJitter;    // where in the pixel the ray goes, -.5 to .5 (the offline renderer's antialiasing; live 0)
uniform vec3 uPos;
uniform mat3 uView;    // right, up, forward
uniform float uTime;
out vec4 outColour;
${Ea}
#define REACH ${ka.toFixed(2)} // the gem lies within this of the room's centre
#define STEPS 220
uniform float uReach;  // how far the ray looks: the room's own reach in rooms away (state.ts, CHOICES), in room units
uniform float uHalf;   // half a room across: the view dims into the dark over the last half room
#define FAR_NEON uReach
#define GEM_SKIP .85 // a room whose centre a ray passes by farther than this holds none of the gem (its reach, with the bass)

float footOf(float t) { return max(1.25 / uRes.y * t, 1e-5); }

// The room's faces: each is n·x = d (n outward), and its opposite is face ^ 1. What crosses a face comes back in
// through its opposite, moved by −2d·n and turned by the face's glue (in the turn spaces, the floor and ceiling's).
const int MAX_FACES = ${vt};
uniform vec4 uFace[MAX_FACES]; // n, d
uniform mat3 uTurn[MAX_FACES]; // the turn a face's glue gives what crosses it
uniform float uTurned;         // 1 when any face's glue turns

// ---- the room's lines, met whole ----
const int MAX_SEGS = ${Z}; // a pillar an axis
uniform vec4 uSegA[MAX_SEGS]; // where it starts, and its axis
uniform vec4 uSegB[MAX_SEGS]; // its direction, and its length
uniform int uSegs;
#define NEON_FOG (K_REACH * uWebFog) // the neon fades sooner than the rest: far off, so many lines would only be a tangle
float neonFade(float t) { return exp(-t * NEON_FOG * hazeFog()) * webGain(t) * webLayer(t); }
// The pillars as the ray crosses this room from q heading v, len room units, coming in at ray distance t0. For
// each: where the ray comes closest to its line, and how close, exactly (two straight lines). A hit is met (queued,
// contents.ts) at the tube's surface with a soft edge a pixel wide, painted with its pattern; the glow round it is
// summed in closed form over just the stretch of ray inside this room, so it runs on unbroken into the next. A
// pillar ends at the faces, where the next room's carries on.
void meetLines(vec3 q, vec3 v, float len, float t0, inout vec3 sum, inout float clear, inout vec3 glow) {
  if (clear * neonFade(t0) < .02) return; // the whole room is lost in the fog (as far as the ray went before the gem outlasted the web)
  float B0 = rodBeat(t0);
  float R = K_THICK;
  // The gem at the room's centre hides what is in and behind it: a ray that passes within .3 of the centre meets no rod past
  // the place it goes in. Left to the queue's order, a rod there showed through the middle of the gem's face as a small
  // white pie.
  float nearest = clamp(-dot(q, v), 0., len);
  float miss = length(q + v * nearest);
  float goesIn = miss < .3 ? nearest - sqrt(max(.09 - miss * miss, 0.)) : len + 1.;
  for (int i = 0; i < MAX_SEGS; i++) {
    if (i >= uSegs) break;
    vec4 A = uSegA[i], B = uSegB[i];
    vec3 w = B.xyz, m = q - A.xyz;
    float vw = dot(v, w), mw = dot(m, w);
    vec3 vp = v - w * vw, mp = m - w * mw;
    float a = dot(vp, vp);
    if (a < 1e-8) continue; // running straight down it: it's met as the ray leaves through the face
    float b = dot(mp, vp);
    float sc = -b / a;                                // where the ray comes closest to the line
    float d = abs(dot(mp, cross(vp, w))) / sqrt(a);  // how close (not |mp|² − b²/a: two near-equal numbers lost its digits near a rod)
    float rc = mw + vw * sc;                          // and where along the line
    float tc = t0 + clamp(sc, 0., len);
    float fade = neonFade(tc);
    if (fade < .003) continue;
    float foot = footOf(tc);
    // the glow: g²/(g² + dist²) summed along the ray inside the room, where dist² = d² + a·(s − sc)². Its most,
    // over the whole line, is π·g²/(√a·k); only worked out (and its colour) where that could show
    // (the halo layer's glow may be wider than the tight one, and the lit haze's softer far off: haloReach)
    float g = (R + .06) * HAZE_WIDE, k = sqrt(g * g + d * d), ra = sqrt(a);
    float gm = haloReach(g, tc), km = sqrt(gm * gm + d * d);
    float most = clear * fade * K_GLOW * .05 * 3.1416 * gm * gm / (ra * km) * L_HALO.x * (1. + L_HAZE.x);
    if (most > .0005) {
      vec3 gc = seamLight(abs(clamp(rc, 0., B.w) - .5 * B.w), B0, tc, 1.5 * k);
      float past = max(-rc, rc - B.w); // the pillar's haze ends with it
      glow += clear * fade * K_GLOW * .05 * haloOf(g, d, ra, sc, len, tc, kickAtBeat(B0)) * hazeLight(gc) * endGlow(past, gm) * (.15 + .85 * rodWhole(B0)); // (the haze goes with the rod)
    }
    // the hit
    // every lit line is at least 1.5 pixels wide, its light spread over that
    float Re = max(R, .75 * foot);
    if (d >= Re + .5 * foot) continue;
    float s = d < R ? sc - sqrt((R - d) * (R + d) / a) : sc;
    if (s < 0. || s >= len || s > goesIn) continue;
    float r = mw + vw * s;
    if (r < 0. || r > B.w) continue;
    float edge;
    gRodEnd = false;
    if (rodCut(min(r, B.w - r), .5 * B.w, rodBeat(t0 + s), edge)) {
      // on into the tube through the cut: the end of the kept rod, if the ray meets it before it leaves the far side
      float out_ = 2. * sc - s;
      float way = vw * (r < .5 * B.w ? 1. : -1.);
      float on = rodEndOn(min(r, B.w - r), sign(way), .5 * B.w, rodBeat(t0 + s)) / max(abs(vw), 1e-4);
      if (d >= R || rodNear(R, footOf(t0 + s)) <= 0. || on > out_ - s) continue;
      s += on;
      r = mw + vw * s;
      if (s >= len || s > goesIn || r < 0. || r > B.w) continue;
      gRodEnd = true;
    }
    float t = t0 + s;
    foot = footOf(t);
    Re = max(R, .75 * foot);
    float cover = clamp((Re - d) / foot + .5, 0., 1.) * sqrt(R / Re);
    float facing = sqrt(max(1. - d * d / (R * R), 0.));
    vec3 P = m + v * s - w * r; // from the axis out to the surface
    mat2x3 e = acrossOf(w);
    gRodSide = dot(m, normalize(cross(w, v))) / R;
    gRodSlant = ra;
    gRodWall = min(r, B.w - r);
    if (gRodEnd) {
      facing = sqrt(max(1. - dot(P, P) / (R * R), 0.)); // (from how far off the axis the end is met)
      cover *= rodNear(R, foot);
      edge = 0.;
    }
    vec3 c = rodColour(r - .5 * B.w, atan(dot(P, e[1]), dot(P, e[0])), int(A.w), R, foot, rodBeat(t), t, facing, edge);
    meet(t, cover * mix(FOG, c, neonFade(t)), cover, sum, clear);
  }
}

// how far along v from q the ray leaves the room, measured exactly, so a ray running along a wall leaves it in one
// step instead of creeping beside it until its steps run out
float exitOf(vec3 q, vec3 v) {
  float t = 1e5;
  for (int f = 0; f < uFaces; f++) {
    float speed = dot(uFace[f].xyz, v);
    if (speed > 0.) t = min(t, max(uFace[f].w - dot(uFace[f].xyz, q), 0.) / speed);
  }
  return t;
}
// ---- the geometry the shared ray loop asks for (rayLoop.ts) ----
#define ROOM_SIZE 1.
#define RAY_END uReach
#define QUEUE_SLACK .0005
float gExitT = -1.;       // the ray distance where it leaves the room it is in
bool gBySkip = false;     // neon: the ray passes this room's gem by: the room is crossed in one step
bool gForceHit = false;   // neon: a far gem, met whole at ray distance gHitS (the slab test), not marched
float gHitS = 0.;

void startRay(vec2 uv, out vec4 p, out vec4 d) {
  p = vec4(uPos, 1.); // always in the room: brought back in whenever it crosses a face
  d = vec4(normalize(uView * vec3(uv, 1.6)), 0.);
}
// out through a face: back in through its opposite (only looked for once the ray has reached the way out)
void crossWalls(inout vec4 p, inout vec4 d, float t, inout float walls) {
  for (int n = 0; n < 3; n++) {
    if (t < gExitT) break;
    int worst = -1;
    float most = 0.;
    for (int f = 0; f < uFaces; f++) {
      float out_ = dot(uFace[f].xyz, p.xyz) - uFace[f].w;
      if (out_ > most) { most = out_; worst = f; }
    }
    if (worst < 0) break;
    p.xyz -= 2. * uFace[worst].w * uFace[worst].xyz;
    if (uTurned > 0.) {
      p.xyz = uTurn[worst] * p.xyz;
      d.xyz = uTurn[worst] * d.xyz;
    }
    walls += 1.;
  }
}
bool hideStep(inout vec4 p, inout vec4 d, inout float t) {
  float by = exitOf(p.xyz, d.xyz) + .002;
  p += d * by;
  t += by;
  return false;
}
bool beginStep(float t, float walls) {
  gFoot = 1.25 / uRes.y * t; // a pixel's width there
  return true;
}
void enterRoom(vec4 p, vec4 d, float t, inout vec3 sum, inout float clear, inout vec3 glow) {
  vec3 q = p.xyz, v = d.xyz;
  float len = exitOf(q, v);
  gExitT = t + len;
  gGem = length(q - v * t);
  meetLines(q, v, len, t, sum, clear, glow);
  gBySkip = length(q + v * clamp(-dot(q, v), 0., len)) > GEM_SKIP;
  if (!gBySkip) {
    // the room's time, for thingsAt and the test below. This is the program's only call of atTime: Direct3D inlines
    // turnSlice at every call, and a second one lengthens Chrome's compile
    atTime(uTime - uLag * gGem);
    if (t > FAR_DETAIL) {
      gHitS = gemHit(q, v, len);
      gBySkip = gHitS < 0.;
      gForceHit = !gBySkip;
    }
  }
}
int skipRoom(inout vec4 p, inout vec4 d, inout float t) {
  if (gForceHit) { // on to the gem's surface
    p += d * gHitS;
    t += gHitS;
    gBySkip = false;
  }
  if (gBySkip) {
    float by = gExitT - t + .002;
    if (qN > 0) by = min(by, max(qT[0] - t, 0.) + .0005); // stop where the next thing met whole is
    p += d * by;
    t += by;
    return t > FAR_NEON ? 2 : 1;
  }
  return 0;
}
// the gem, as it was when the light now arriving left it; only measured up close
vec2 thingsAt(vec4 p, float t) {
  vec3 q = p.xyz;
  float rq = length(q);
  vec2 h = vec2(rq - REACH, 0.);
  if (gForceHit) {
    h = vec2(0., 31.);
  } else if (rq <= REACH + .05) {
    h = contentsOf(q); // (at the time enterRoom set)
  }
  return h;
}
float lightAt(float t, float walls) {
  return gemLight(t) * gemPulse(gGem);
}
float hitDist(float t) { return max(.003, .0008 * (1. + t)); }
int touch(inout vec4 p, inout vec4 d, inout float t, vec2 h, float hit, float far, float walls, inout vec3 sum, inout float clear, inout vec3 glow, out float by) {
  by = h.x;
  // id 0 is no thing, only how far it's safe to step
  if (h.x < hit && h.y > .5) {
    vec3 q = p.xyz, v = d.xyz;
    // the gem's surface: solid, so the ray ends here
    vec3 colour = vec3(.003);
    // the gem is shaded wherever it shows: its light is already in far
    {
      colour = heroSurface(q, v, beatAt(gGem), t);
    }
    reach(t, sum, clear);
    // the gem: opaque near, fading out with distance (so far gems are never crumbs or holes in the haze)
    // (a gem across fewer than three pixels gives way to the web)
    float seen = gemCover(2. * HERO_SIZE / max(gFoot, 1e-9)) * (1. - smoothstep(FAR_NEON - uHalf, FAR_NEON, t));
    glow *= mix(1., .75, seen);
    drawNow(seen * colour * far, seen, t, sum, clear);
    if (seen < 1.) {
      // on through the gem
      p += d * .45;
      t += .45;
      gBySkip = gForceHit; // (a far gem was met whole: the rest of its room is empty)
      gForceHit = false;
      return 1;
    }
    return 2;
  }
  return 0;
}
float clampStep(float by, float t) { return max(min(by, gExitT - t + .002), .001); }
void advance(inout vec4 p, inout vec4 d, float by) { p += d * by; }
${Ja}
`,Ue=new Map,ki={flat:xi,curved:vi};function Lt(e){let t=Ue.get(e);if(!t){const o=yr(ki[e],ia);t=Object.assign(nn(f.deep?Or(o,e):o),{fragment:e}),Ue.set(e,t)}return t}const es=()=>f.choice.space?"curved":"flat";sn(-1);const Tt=new Set,xt={texture:m.createTexture(),frame:m.createFramebuffer()};{m.bindTexture(m.TEXTURE_2D,xt.texture);const[e,t]=ia?[m.RGBA16F,m.HALF_FLOAT]:[m.RGBA8,m.UNSIGNED_BYTE];m.texImage2D(m.TEXTURE_2D,0,e,4,4,0,m.RGBA,t,null),m.bindFramebuffer(m.FRAMEBUFFER,xt.frame),m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,xt.texture,0),m.bindFramebuffer(m.FRAMEBUFFER,null)}const oo=e=>e.ready()&&Tt.has(e),Ai=e=>oo(Lt(e.space?"curved":"flat"));function Ei(e){for(const t of[e,...Ue.values()])if(!(Tt.has(t)||!t.ready())){m.bindFramebuffer(m.FRAMEBUFFER,xt.frame),m.viewport(0,0,4,4),m.useProgram(t.program),m.drawArrays(m.TRIANGLES,0,3),Tt.add(t),un();return}}let ot=null,ts=1/0;const Si=fn();let os=0;const Mi=(e,t)=>os=Si(t,ts);let as=!1;function Ri(){as=!0;const t=es()==="flat"?"curved":"flat";Lt(t)}const Ht=document.createElement("div"),Li="position:fixed;right:14px;bottom:12px;font:12px sans-serif;color:#8cf;opacity:.8;pointer-events:none";Ht.style.cssText=Li;Ht.textContent="building the lights…";document.body.append(Ht);function Ti(e){const t=es(),o=Lt(t),a=Dt?["flat","curved"].map(l=>Lt(l)):[];Ei(o);let s=null;if(oo(o)&&a.every(oo)){if(ot===null){const l=(1-f.beats%1)%1*(6e4/yt);ts=e+l}ot=s=o,!as&&!hn&&ln&&Ri()}const n=!s&&ot!==null,r=Dt&&ot===null,i=Dt&&!s&&(cn.length>0||[...Ue.values()].some(l=>!l.ready()));return Ht.style.display=r||(n||i)&&!zt.has("clean")?"block":"none",s}const _i=()=>({revealed:os===1,shown:[...Ue.entries()].find(([,e])=>e===ot)?.[0]??null,programs:[...Ue.entries()].map(([e,t])=>[e,rn.get(t)?.(),Tt.has(t)])});function Oi(e,t){return Ps(fe,e,[...bn,"neon"],[{id:"neon",name:"neon look",choices:Xe.map(o=>o.name),...t}])}const ao=Oi(()=>f.knobs,{get:()=>f.neon.to,set:Va});function Jo(e,t){const o=ao.get(e);ao.set(e,t.find(a=>a>o+1e-6)??t[0]),_t.showKnobs()}const ss={view:Ai},_t=Hs({controls:ao,colorMore:yn,key:e=>{const t=ye.find(o=>o.key===e);if(t)f.switchTo=null,f.pending=t,Ao(ss);else if(e==="t")Jo("lag",Vr);else if(e==="u")Jo("hueShift",Qr);else if(e==="g")f.lookWanderOn=!f.lookWanderOn;else return!1;return!0},look:hi,help:()=>({title:`Manifolds · ${f.choice.name}`,first:"1 to 7 change the room",after:" · T time shift · U hue shift",wander:`look wander ${f.lookWanderOn?"off":"on"}`})}),ea=zt.get("spaces")?.split(",");function zi(e){f.choice=ye.find(t=>t.key===e),f.cam=Ba(),vo(),f.knobs=Cs(fe,js(fe),zt),Object.assign(f,{fly:!1,hideHere:!1,wander:!1,clock:0,hands:!1}),_t.buildKnobs(),_t.show()}const Fi=Gs(ye.filter(e=>!ea||ea.includes(e.key)).map(e=>({key:e.key,name:e.name})),zi),ns=()=>f.choice.reach*(f.deep?Tr:1),rs=e=>(e%st+st)%st,Pi=10,Hi=e=>{const t=Math.min(1,e%16/2);return Math.floor(e/16)+t*t*(3-2*t)},J=(e,t)=>e.concat(new Array(t-e.length).fill(0));function is(e,t){const o=ko(e.axes),a=ze()?Math.min(1,Bt()):0,s=et(),n=Oe.feel,r=na(f.level),i=Ws(f),l=ze()?Ho(n,s,f.show.tension):Ho({bass:.4+.6*f.show.kick,mid:.5+.5*i.build,high:.5+.5*i.spark,alive:1},f.level,f.show.tension),c=hr*f.level*fr(f.show.beat%1*60/f.show.bpm);return{uGemDecay:A("float",f.choice.gemDecay??.3),uWebFog:A("float",f.choice.webFog??1),uHideHere:A("float",f.hideHere?1:0),uRodSteady:A("float",f.rodSteady?1:0),uJitter:A("vec2",...t),uLag:A("float",Da()*st/No),uHue:A("float",(jr()+r.hueDepth)/No),uKnob:N("float",Array.from(vn(f.knobs))),uRig:A("mat3",...o.right,...o.up,...o.ahead),uPal:N("vec3",on(Ns(),r.spread)),uPalPhase:A("float",(f.drift+Pi*Hi(f.drift))/tn+Co*f.travel+c),uHues:N("vec3",Js(en(Xa()),f.warm)),uGemPos:A("float",Ka()+.5*Co*f.travel),uRodPos:A("float",$a()),uShow:A("vec3",f.show.beat,f.show.bpm,f.show.tension),uSlow:A("vec2",f.drift%At,ha()),uBeat:A("float",ur(Oo())),uGemTurn:A("float",er*f.travel%At),uApart:A("float",Math.min(1,f.apart+Math.max(.45*i.shape,.35*i.surge))),uHear:A("vec4",Math.max(Math.min(1,n.bass*Bt())*s,i.wide,i.surge),Math.max(Math.min(1,n.high*Bt())*s,i.spark),1-(1-n.alive)*a,Oo()),uNeon:N("vec4",Array.from(Yn(Ga(),l,Qn(Oe.sections.mood.density,s)))),uAxis:N("vec4",Array.from({length:Z},(h,u)=>e.axes[u]?[...e.axes[u],e.halves[u]]:[0,0,0,0]).flat())}}const ta=new Map;function Ci(e){let t=ta.get(e);if(!t){const o=lo(e).filter(a=>a.axis>=0);t={a:J(o.flatMap(a=>[...a.a,a.axis]),4*Z),b:J(o.flatMap(a=>[...a.w,a.len]),4*Z),n:o.length},ta.set(e,t)}return t}function Ii(e,t){const o=co(f.cam),a=ja(o.right,o.up),s=gi(o,a,Zo(f.choice.flat),f.cam.pos),n=f.choice.flat,r=Math.min(...n.faces.map(l=>l.dist)),i=Ci(n);return{uniforms:{uRes:A("vec2",e.width,e.height),uPos:A("vec3",...f.cam.pos),uView:A("mat3",...a.right,...a.up,...o.forward),uTime:A("float",rs(f.clock)),uReach:A("float",(ns()+.5)*2*r),uHalf:A("float",r),uFaces:A("int",Math.min(n.faces.length,vt)),uFace:N("vec4",J(n.faces.flatMap(l=>[...l.normal,l.dist]),4*vt)),uSegA:N("vec4",i.a),uSegB:N("vec4",i.b),uSegs:A("int",i.n),uTurn:N("mat3",J(n.faces.flatMap(l=>{const c=Pt(l);return[0,1,2].flatMap(h=>[c[0][h],c[1][h],c[2][h]])}),9*vt)),uTurned:A("float",n.faces.some(l=>l.screw)?1:0),...is(Zo(n),t)},hero:s}}function Ni(e,t,o){const a=f.frame,s=ja(a.right,a.up),n=pi(e,a,s,qo),r=e.k>0?f.laps:1,i=2*e.inradius,l=qi(e);return{uniforms:{uRes:A("vec2",t.width,t.height),uCam:A("mat4",...s.right,...s.up,...a.forward,...a.pos),uTime:A("float",rs(f.clock)),uK:A("float",e.k),uSize:A("float",e.inradius/Math.SQRT2),uFog:A("float",(f.choice.fog??.25)/r),uFar:A("float",Math.min(e.k>0?zn(e)/2*r:9,(ns()+.5)*i)),uHalf:A("float",e.inradius),uFaces:A("int",Math.min(e.faces.length,Ne)),uNormal:N("vec4",J(e.faces.flatMap(c=>c.normal),4*Ne)),uGlue:N("mat4",J(e.faces.flatMap(c=>c.glue),16*Ne)),uLineA:N("vec4",l.a),uLineU:N("vec4",l.u),uLineR:N("vec4",l.r),uLineMap0:N("vec3",l.map0),uLineMap1:N("vec3",l.map1),uLines:A("int",l.n),...is(qo,o)},hero:n}}const oa=new Map;function qi(e){let t=oa.get(e);if(!t){const o=ho(e).filter(n=>n.axis>=0),a=e.inradius/Math.SQRT2,s=(n,r)=>{const i=[0,1,2,3].map(h=>ue(r,e.k)*n.a[h]+te(r,e.k)*n.u[h]),l=Ft(i,$e,e.k)/a,c=Math.hypot(i[0],i[1],i[2]);return c>1e-12?[i[0],i[1],i[2]].map(h=>h/c*l):[0,0,0]};t={a:J(o.flatMap(n=>n.a),4*Z),u:J(o.flatMap(n=>n.u),4*Z),r:J(o.flatMap(n=>[n.lo,n.hi,n.axis,0]),4*Z),map0:J(o.flatMap(n=>s(n,n.lo)),3*Z),map1:J(o.flatMap(n=>s(n,n.hi)),3*Z),n:o.length},oa.set(e,t)}return t}function hs(e,t,o=[0,0]){return e.choice.space?Ni(e.choice.space,t,o):Ii(t,o)}function Bi(e,t){const{look:o,extra:a,m:s}=Us(e);return{look:o,extra:{...a,kick:a.kick*Io(e.level),drop:a.drop*Io(e.level),flash:0,streak:cr(e.level,e.choice.streak)*(1+or*Oe.feel.high*et()),fanBeat:e.choice.fanBeat??a.fanBeat,hero:t,show:[e.drift%At-(Da()-fe[xn("lag")].init)*st*e.show.bpm*ha()/60+Oe.sweep*et(),Math.min(1,e.show.tension+.7*Oe.feel.mid*et()+.7*s.surge),Is(e.drift%At),qe("lasers")*(t?.shown??1)*(1+sr*Oe.feel.mid*et()+nr*s.surge)]}}}const we=3.5,ls=.08,so=.018,cs=.85,fs=.32,Di=`#version 300 es
uniform mat4 uEye;       // a point of the room's map to the eye's right, up, forward, and its cosine of the distance
uniform vec2 uRes;
uniform float uRadius;   // the bar's radius, in the space's units
uniform float uUnit;     // a room unit, in the space's units
uniform float uK;        // the space's curvature: 1, -1, or 0 flat
layout(location = 0) in vec4 aFrom;
layout(location = 1) in vec4 aTo;
layout(location = 2) in float aLength; // in room units
out vec4 vEye;           // the middle of the bar here, as the eye has it
out float vAcross;       // -1 to 1 across the glow
out float vAlong;        // room units from the bar's start
out float vThin;         // the light left to a bar too far to be drawn as thin as it is
void main() {
  float end = gl_VertexID == 1 || gl_VertexID == 2 || gl_VertexID == 4 ? 1. : 0.;
  float side = gl_VertexID == 2 || gl_VertexID == 4 || gl_VertexID == 5 ? 1. : -1.;
  vec4 a = uEye * aFrom, b = uEye * aTo;
  // cut at a plane just ahead of the eye, here and not by the card, so the width is worked out from points in front
  float near = NEAR_AT * uUnit;
  float da = a.z - near, db = b.z - near;
  float from = da < 0. ? (db > 0. ? da / (da - db) : 1.) : 0.;
  float to = db < 0. ? (da > 0. ? da / (da - db) : 0.) : 1.;
  float at = mix(from, to, end);
  vec4 c = mix(a, b, at);
  // across the bar as seen: square to the plane through the eye and the line (none for a bar seen end on)
  vec3 n = cross(a.xyz, b.xyz);
  float seen = length(n);
  n = seen > 1e-6 ? n / seen : vec3(0);
  float stretch = sqrt(max(abs(c.w * c.w + uK * dot(c.xyz, c.xyz)), 0.)); // a point between two is short of the space
  if (uK == 0.) stretch = 1.;
  float depth = max(c.z, near);
  float real = uRadius * stretch;
  // two pixels wide at the least, on a screen 1080 high or more
  float least = max(1., uRes.y / 1080.) * 2. * depth / (1.6 * uRes.y);
  float core = min(max(real, least), WIDEST_AT * depth);
  vThin = sqrt(min(1., real / core));
  vec3 p = c.xyz + n * side * core * HALO_AT;
  // the focal length of the room programs' startRay. A bar wholly behind the eye has no length left, and p.z < 0 drops it
  gl_Position = vec4(1.6 * p.x * uRes.y / uRes.x, 1.6 * p.y, 0., p.z);
  vEye = c;
  vAcross = side;
  vAlong = at * aLength;
}`.replaceAll("NEAR_AT",ls.toFixed(3)).replaceAll("WIDEST_AT",so.toFixed(3)).replaceAll("HALO_AT",we.toFixed(1)),Gi=`#version 300 es
precision highp float;
uniform vec3 uPal[${Fe}];${la}
uniform float uAt;       // where on the palette the bar's start is
uniform float uAlongHue; // and how far round it a room unit along is
uniform float uK;
uniform float uUnit;
uniform float uShow;     // how much of the bars shows: 1 until the real picture comes in
uniform vec2 uPacket;    // the beat's packet: room units out from the rod's start, and its light
in vec4 vEye;
in float vAcross;
in float vAlong;
in float vThin;
out vec4 outColour;
void main() {
  float r = length(vEye.xyz);
  float far = uK > 0. ? atan(r, vEye.w) : uK < 0. ? atanh(min(r / vEye.w, .9999)) : r;
  float rooms = far / (2.8 * uUnit);
  float x = abs(fract((uAt - rooms * .15 - vAlong * uAlongHue) * .5) * 2. - 1.) * float(${Fe-1});
  int i = min(int(x), ${Fe-2});
  vec3 hue = mix(uPal[i], uPal[i + 1], x - float(i));
  float v = abs(vAcross);
  // as the real rods look: a glass body with a bright seam down its middle, in a soft glow
  float body = 1. - smoothstep(.7 / HALO_AT, 1.2 / HALO_AT, v);
  float seam = 1. - smoothstep(.15 / HALO_AT, .6 / HALO_AT, v);
  float glow = (1. - v) * (1. - v);
  float packet = uPacket.y * exp(-24. * (vAlong - uPacket.x) * (vAlong - uPacket.x));
  vec3 c = hue * (.5 * body + .3 * glow + packet * (body + glow)) + mix(hue, vec3(1), .5) * .6 * seam;
  c = min(c * exp(-${fs} * rooms) * vThin * ${cs}, 1.) * uShow;
  c = warmDark(c);
  outColour = vec4(c, max(c.r, max(c.g, c.b)));
}`.replaceAll("HALO_AT",we.toFixed(1)),Ot=3,us=1,Ui=.009,Eo=9;function Wi(e,t){const o=Math.hypot(...t),a=o*e.inradius/Math.SQRT2,s=o>1e-9?te(a,e.k)/o:0;return[t[0]*s,t[1]*s,t[2]*s,ue(a,e.k)]}function $i(e){const t=ho(e).filter(l=>l.axis>=0),o=e.faces.map(l=>ca(l.glue,e.k)),a=e.inradius/Math.SQRT2,s=[],n=[],r=new Set;let i=[Ke];for(let l=0;l<=Ot;l++){const c=[];for(const h of i){const u=G(h,$e),y=u.map(g=>g.toFixed(3)).join();if(!r.has(y)){r.add(y),l<=us&&n.push({place:g=>G(h,Wi(e,g)),near:l});for(const g of t)for(const p of[g.lo,g.hi]){const d=g.a.map((w,v)=>ue(p,e.k)*w+te(p,e.k)*g.u[v]);s.push(...u,...G(h,d),Math.abs(p)/a)}l<Ot&&c.push(...o.map(g=>ro(h,g)))}}i=c}return{bars:s,rooms:n}}function Ki(e){const t=lo(e).filter(h=>h.axis>=0),o=(h,u)=>[k(h[0],u),k(h[1],u),k(h[2],u)],a=h=>[0,1,2].map(u=>[h[0][u],h[1][u],h[2][u]]),s=(h,u)=>o(h.turn,u).map((y,g)=>y+h.at[g]),n=e.faces.map(h=>({turn:a(Pt(h)),at:h.normal.map(u=>2*h.dist*u)})),r=[],i=[],l=new Set;let c=[{turn:[[1,0,0],[0,1,0],[0,0,1]],at:[0,0,0]}];for(let h=0;h<=Ot;h++){const u=[];for(const y of c){const g=y.at.map(p=>p.toFixed(3)).join();if(!l.has(g)){l.add(g),h<=us&&i.push({place:p=>[...s(y,p),1],near:h});for(const p of t)for(const d of[0,p.len])r.push(...y.at,1,...s(y,p.a.map((w,v)=>w+d*p.w[v])),1,Math.abs(d-p.len/2));h<Ot&&u.push(...n.map(p=>({turn:a(a(p.turn).map(d=>o(y.turn,d))),at:s(y,p.at)})))}}c=u}return{bars:r,rooms:i}}function Xi(e,t,o,a){const s=(e%se+se)%se,n=(d,w,v)=>{const b=Math.min(1,Math.max(0,(v-d)/(w-d)));return b*b*(3-2*b)},r=n(8,16,s)-n(40,48,s),i=[1+(Pe-1)*n(.5,1,r),Pe-(Pe-1)*n(0,.5,r)],l=[0,1,2,3].map(d=>[0,1,2,3].map(w=>+(d===w))),c=[[0,3,2*Math.PI*He.xw*t/se],[1,3,2*Math.PI*He.yw*t/se+.5],[2,3,Mt.zw],[0,2,Mt.xz]];for(const[d,w,v]of c)for(const b of l){const[x,E]=[b[d],b[w]];b[d]=Math.cos(v)*x-Math.sin(v)*E,b[w]=Math.sin(v)*x+Math.cos(v)*E}const h=va.map(d=>[0,1,2].map(w=>d.reduce((v,b,x)=>v+b*l[x][w],0))),u=h.map(d=>Math.max(Math.hypot(...d),.001)),y=Math.max(...u),g=h.flatMap((d,w)=>{const v=d.map(x=>x/u[w]),b=(Math.min((w<12?i[0]:i[1])/u[w]*y,12)+.5*a)*o;return[1,-1].map(x=>({normal:v.map(E=>E*x),out:b}))}),p=[];for(let d=0;d<g.length;d++)for(let w=d+1;w<g.length;w++){const[v,b]=[g[d],g[w]],x=k(v.normal,b.normal);if(1-x*x<1e-6)continue;const[E,R]=[(v.out-b.out*x)/(1-x*x),(b.out-v.out*x)/(1-x*x)],M=v.normal.map((z,H)=>E*z+R*b.normal[H]),[L,q]=[v.normal,b.normal],X=[L[1]*q[2]-L[2]*q[1],L[2]*q[0]-L[0]*q[2],L[0]*q[1]-L[1]*q[0]],O=Math.hypot(...X),D=X.map(z=>z/O);let[V,W]=[-9,9];for(let z=0;z<g.length&&V<W;z++){if(z===d||z===w)continue;const H=k(g[z].normal,D),F=g[z].out-k(g[z].normal,M);Math.abs(H)<1e-9?F<-1e-9&&(W=V):H>0?W=Math.min(W,F/H):V=Math.max(V,F/H)}W-V>.001&&p.push([M.map((z,H)=>z+V*D[H]),M.map((z,H)=>z+W*D[H])])}return p}function Vi(){const e=m.createProgram();for(const[o,a]of[[m.VERTEX_SHADER,Di],[m.FRAGMENT_SHADER,Gi]]){const s=m.createShader(o);m.shaderSource(s,a),m.compileShader(s),m.attachShader(e,s),m.deleteShader(s)}m.linkProgram(e);const t=()=>{const o=m.createVertexArray(),a=m.createBuffer();m.bindVertexArray(o),m.bindBuffer(m.ARRAY_BUFFER,a);for(const[s,n,r]of[[0,4,0],[1,4,16],[2,1,32]])m.enableVertexAttribArray(s),m.vertexAttribPointer(s,n,m.FLOAT,!1,4*Eo,r),m.vertexAttribDivisor(s,1);return m.bindVertexArray(null),{array:o,buffer:a}};return{program:e,rods:t(),gems:t(),of:null}}let Je=Vi(),gt=null;function no(){gt?.of!==f.choice&&(gt={of:f.choice,...f.choice.space?$i(f.choice.space):Ki(f.choice.flat)});const{uniforms:e}=hs(f,tt),t=p=>e[p].value,o=f.choice.space?.k??0,a=f.choice.space?f.choice.space.inradius/Math.SQRT2:1,s=new Float32Array(16);if(f.choice.space){const p=t("uCam");for(let d=0;d<4;d++)for(let w=0;w<4;w++)s[w*4+d]=p[d*4+w]*(w===3?o:1)*(d===3?o:1)}else{const p=t("uView"),d=t("uPos");for(let w=0;w<3;w++){for(let v=0;v<3;v++)s[v*4+w]=p[w*3+v];s[12+w]=-(p[w*3]*d[0]+p[w*3+1]*d[1]+p[w*3+2]*d[2])}s[15]=1}const[n,r]=t("uShow"),[i,l]=t("uSlow"),[c,,h,u]=t("uHear"),y=p=>{const d=1+xa*Math.sin(2*Math.PI*He.breathe*p/se);return Aa*(d+Math.max(wa*f.show.kick*Math.sqrt(u)*h,ya*c))},g=[];for(const p of gt.rooms){if(p.near===0&&t("uHideHere")[0])continue;const d=p.place([0,0,0]),w=[0,1,2].map(E=>d.reduce((R,M,L)=>R+s[L*4+E]*M,0)),v=Math.hypot(...w),b=(o>0?Math.asin(Math.min(1,v)):o<0?Math.asinh(v):v)/a,x=i-t("uLag")[0]*b*r*l/60;for(const[E,R]of Xi(x,x+t("uGemTurn")[0],y(x),t("uApart")[0]))g.push(...p.place(E),...p.place(R),Math.hypot(R[0]-E[0],R[1]-E[1],R[2]-E[2]))}return{eye:s,k:o,unit:a,pal:t("uPal"),rods:{bars:gt.bars,radius:qe("thick")*a,at:t("uPalPhase")[0]+t("uRodPos")[0],alongHue:.5,packet:[n%1*2.5,2*u*h]},gems:{bars:g,radius:Ui*a,at:t("uGemPos")[0],alongHue:0,packet:[0,0]}}}function Qi(e){if(!Je)return;const{program:t,rods:o,gems:a}=Je;if(e>=1){m.deleteProgram(t);for(const{array:u,buffer:y}of[o,a])m.deleteVertexArray(u),m.deleteBuffer(y);Je=null;return}if(!m.getProgramParameter(t,m.LINK_STATUS))return;const{eye:s,k:n,unit:r,pal:i,rods:l,gems:c}=no();Je.of!==f.choice&&(m.bindBuffer(m.ARRAY_BUFFER,o.buffer),m.bufferData(m.ARRAY_BUFFER,new Float32Array(l.bars),m.STATIC_DRAW),Je.of=f.choice),m.bindBuffer(m.ARRAY_BUFFER,a.buffer),m.bufferData(m.ARRAY_BUFFER,new Float32Array(c.bars),m.STREAM_DRAW),m.bindFramebuffer(m.FRAMEBUFFER,null),m.viewport(0,0,m.drawingBufferWidth,m.drawingBufferHeight),m.useProgram(t);const h=u=>m.getUniformLocation(t,u);m.uniformMatrix4fv(h("uEye"),!1,s),m.uniform2f(h("uRes"),m.drawingBufferWidth,m.drawingBufferHeight),m.uniform1f(h("uK"),n),m.uniform1f(h("uUnit"),r),m.uniform3fv(h("uPal"),i),m.uniform1f(h("uShow"),1-e),m.enable(m.BLEND),m.blendFunc(m.ONE,m.ONE);for(const[u,y]of[[o,l],[a,c]])m.uniform1f(h("uRadius"),y.radius),m.uniform1f(h("uAt"),y.at),m.uniform1f(h("uAlongHue"),y.alongHue),m.uniform2f(h("uPacket"),y.packet[0],y.packet[1]),m.bindVertexArray(u.array),m.drawArraysInstanced(m.TRIANGLES,0,6,y.bars.length/Eo);m.disable(m.BLEND),m.bindVertexArray(null)}const We=[.107,.27,.6],ds=32,Yi=100,Zi=.2,ji=400,Ji=.75,rt=(e,t,o)=>{const a=Math.min(1,Math.max(0,(o-e)/(t-e)));return a*a*(3-2*a)},ms=We.map((e,t)=>{const o=(e+(We[t-1]??0))/2;return{body:1-rt(.7/we,1.2/we,o),seam:1-rt(.15/we,.6/we,o),glow:(1-o)*(1-o)}}),eh=8,ps=.3,Yt=e=>ms.reduce((t,o,a)=>t+o[e]*(We[a]-(We[a-1]??0)),0)/ps,th={body:Yt("body"),seam:Yt("seam"),glow:Yt("glow")};function oh(e,t,o,a,s,n){const{eye:r,k:i,unit:l,pal:c}=o,{bars:h,radius:u,alongHue:y}=a,[g,p]=a.packet,d=ls*l,w=.8*n,v=Math.max(1,n/1080)/(.8*n),b=[0,0,0,0],x=[0,0,0,0],E=c.length/3-1,R=[0,0,0],M=[0,0,0];for(let L=0;L<h.length;L+=Eo){for(let T=0;T<4;T++)b[T]=r[T]*h[L]+r[4+T]*h[L+1]+r[8+T]*h[L+2]+r[12+T]*h[L+3],x[T]=r[T]*h[L+4]+r[4+T]*h[L+5]+r[8+T]*h[L+6]+r[12+T]*h[L+7];const q=b[2]-d,X=x[2]-d;if(q<0&&X<0)continue;const O=q<0?q/(q-X):0,D=X<0?q/(q-X):1,V=b[0]+(x[0]-b[0])*O,W=b[2]+(x[2]-b[2])*O,z=b[0]+(x[0]-b[0])*D,H=b[2]+(x[2]-b[2])*D,F=b[1]+(x[1]-b[1])*O,he=b[1]+(x[1]-b[1])*D,[B,le,Te,be]=[w*V/W,w*F/W,w*z/H,w*he/H],de=so*we*w;if(Math.min(B,Te)>s/2+de||Math.max(B,Te)<-s/2-de||Math.min(le,be)>n/2+de||Math.max(le,be)<-n/2-de)continue;let ve=b[1]*x[2]-b[2]*x[1],me=b[2]*x[0]-b[0]*x[2],lt=b[0]*x[1]-b[1]*x[0];const ct=Math.hypot(ve,me,lt);if(ct<=1e-6)continue;[ve,me,lt]=[ve/ct,me/ct,lt/ct];const So=h[L+8];let ce=Math.min(8,Math.ceil(Math.hypot(Te-B,be-le)/Yi));p>0&&ce>1&&(ce=Math.max(ce,Math.ceil(So/Zi))),ce=Math.max(1,ce);const Ct=T=>{const xe=b[0]+(x[0]-b[0])*T,$=b[1]+(x[1]-b[1])*T,ke=b[2]+(x[2]-b[2])*T,Ae=b[3]+(x[3]-b[3])*T,Mo=i===0?1:Math.sqrt(Math.abs(Ae*Ae+i*(xe*xe+$*$+ke*ke))),Ve=Math.max(ke,d),Qe=u*Mo,Ye=Math.min(Math.max(Qe,v*Ve),so*Ve);return{x:xe,y:$,z:ke,w:Ae,half:Ye*we,thin:Math.sqrt(Math.min(1,Qe/Ye))}};let It=Ct(O);for(let T=1;T<=ce;T++){const xe=Ct(O+(D-O)*T/ce),$=Ct(O+(D-O)*(T-.5)/ce),ke=(O+(D-O)*(T-.5)/ce)*So,Ae=Math.hypot($.x,$.y,$.z),Ve=(i>0?Math.atan2(Ae,$.w):i<0?Math.atanh(Math.min(Ae/$.w,.9999)):Ae)/(2.8*l),Qe=(a.at-Ve*.15-ke*y)*.5,Ye=Math.abs((Qe-Math.floor(Qe))*2-1)*E,ft=Math.min(Math.floor(Ye),E-1);for(let Q=0;Q<3;Q++)R[Q]=c[3*ft+Q]+(c[3*ft+3+Q]-c[3*ft+Q])*(Ye-ft);const ws=Math.exp(-fs*Ve)*$.thin*cs,ys=p*Math.exp(-24*(ke-g)**2),Ze=$.half*w/Math.max($.z,d)<eh;let Nt=[0,0,0];for(let Q=Ze?0:We.length-1;Q>=0;Q--){const{body:Ro,seam:bs,glow:Lo}=Ze?th:ms[Q],vs=Ze?ps:We[Q];for(let C=0;C<3;C++){const je=R[C]*(.5*Ro+.3*Lo+ys*(Ro+Lo))+(R[C]+1)*.3*bs;M[C]=Math.min(je*ws,1)}const To=Math.max(M[1],1e-6),xs=rt(.7,.95,M[0]/To)*(1-rt(.3,.8,M[2]/To)),ks=1-rt(.04,.45,Math.max(M[0],M[1]));M[1]+=(Math.min(M[1],.4*M[0])-M[1])*xs*ks;let _e=0;for(let C=0;C<3;C++)_e=_e*256+Math.max(0,Math.round((M[C]-Nt[C])*ds));if(Nt=Nt.map((C,je)=>Math.max(C,M[je])),!_e)continue;let ut=Ze?t.get(_e):[];ut||t.set(_e,ut=[]);for(const[C,je]of[[It,-1],[It,1],[xe,1],[xe,-1]]){const qt=je*C.half*vs,_o=C.z+lt*qt;ut.push(s/2+w*(C.x+ve*qt)/_o,n/2-w*(C.y+me*qt)/_o)}Ze||gs(e,_e,ut)}It=xe}}}function gs(e,t,o){e.fillStyle=`rgb(${[t>>16,t>>8&255,t&255].map(a=>a*255/ds).join()})`,e.beginPath();for(let a=0;a<o.length;a+=8){e.moveTo(o[a],o[a+1]);for(let s=2;s<8;s+=2)e.lineTo(o[a+s],o[a+s+1]);e.closePath()}e.fill()}function wt(e,t,o){const a=new Map;e.globalCompositeOperation="lighter",oh(e,a,t,o,e.canvas.width,e.canvas.height);for(const[s,n]of a)gs(e,s,n)}function aa(e){const t=Ji*Math.min(window.devicePixelRatio,2),[o,a]=[Math.round(jt.clientWidth*t),Math.round(jt.clientHeight*t)];(e.width!==o||e.height!==a)&&Object.assign(e,{width:o,height:a});const s=e.getContext("2d",{alpha:!1,willReadFrequently:!0});return s.globalCompositeOperation="source-over",s.fillStyle="#000",s.fillRect(0,0,o,a),s}let Y=null,Zt=0,Ee=null;function ah(e){if(!e&&!Y)return;e?Zt=0:Zt||=performance.now();const t=e?1:1-(performance.now()-Zt)/ji;if(t<=0){Y.remove(),Y=null;return}if(!Y){Y=document.createElement("canvas"),Y.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none",Ee=no(),wt(aa(Y),Ee,Ee.rods);return}if(Y.style.opacity=String(t),Ee){wt(Y.getContext("2d"),Ee,Ee.gems),Ee=null,jt.after(Y);return}const o=aa(Y),a=no();wt(o,a,a.rods),wt(o,a,a.gems)}function sh(e,t,o,a){const{music:s}=t;Ao(t.ready);const n=a/1e3;e.lookWanderBlend=$s(e.lookWanderBlend,e.lookWanderOn,o);const{change:r,pace:i,passed:l,lastBeats:c,lastDrift:h}=dn(e,t,o,a,1),u=e.level;if(e.clock+=o*(ze()?s.clock.bpm/yt:qe("speed")*qs(u)),e.apart=ri(e.apart,e.show.tension,l),e.elapsed+=o,r&&(r.preset&&Va((e.neon.to+1)%Xe.length),yi(t.ready)),e.neon.k=Math.min(1,e.neon.k+Math.max(0,e.drift-(h??e.drift))/Xn),Rt()){const p=t.heldBeat||t.fed&&s.input===null?Math.min(1,Math.max(0,l))*(ze()?i:1):o*(ze()?s.clock.bpm:yt*qe("speed"))*i/60,d=jo(),w=Bs(c,e.beats)&&u>=Ds,v=d.at;e.walk=Kr(d,p,e.beats,c,w,e.show.tension,(ze()?s.clock.bpm:yt)*i),d.leg&&ii(v,d.at,wo(d.leg,d.legAt))&&bi(t.ready)&&(e.walk=jo().pose)}const y=e.choice.space;return y?wi(y,o,n):li(o,n),r!==null}let sa=null;Object.assign(window,{spaceInfo:()=>({...mn(),look:Ga(),lookBase:xo(),..._i()})});pn({page:_t,step:(e,t,o)=>sh(f,{...e,ready:ss},t,o),drawScene:e=>{gn();const t=Ti(e);if(t){m.bindFramebuffer(m.FRAMEBUFFER,tt.frame),m.viewport(0,0,tt.width,tt.height);const o=hs(f,tt,wn.jitter);sa=o.hero,Ks(t,o.uniforms),m.drawArrays(m.TRIANGLES,0,3)}return t},frameLook:()=>Bi(f,sa),reveal:Mi,over:Qi,meanwhile:ah,restart:()=>{f.walker=null,f.clock=0},bench:Fi});
