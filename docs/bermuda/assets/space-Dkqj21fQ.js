import"./context-D3XY06_d.js";import{S as Bs,E as Ds,P as Gs,a as Us,b as Ws,W as ma,s as ga,o as $s,n as Ks,G as Rt,H as Xs,k as Z,I as pa,J as Zs,K as T,L as wa,M as Vs,p as _e,g as d,N as ya,B as At,l as Ys,q as Qs,O as js,t as Lt,Q as ba,m as He,T as st,U as Js,e as Ce,r as $t,V as qo,j as en,f as no,h as nt,X as tn,Y as on,Z as an}from"./warm-CBJkJzQ2.js";import{g as va,b as sn,s as nn,o as A,m as N,a as rn,c as hn}from"./look-Bg5KRxX1.js";import{c as mo,d as Kt,v as ln,P as Ne,b as cn,s as fn,L as Bo,D as un,f as dn,g as mn,h as gn,i as xa,j as pn,k as wn,l as yn,n as bn,q as vn}from"./look-CLGEko2d.js";import{T as xn,b as kn,l as An,p as En,c as Xt,g as Sn,h as Mn,u as Rn,f as Ln,j as _n,s as Tn,d as On,r as zn,i as Fn,o as Pn}from"./step-CKJp8okU.js";const xe=[{id:"core",driver:"high",shapes:["width of the white core, in seam widths","sharpness of its edge","unused"]},{id:"halo",driver:"bass",shapes:["width of the wide halo, in tube-glows","share of the glow that is wide","swell on the kick"]},{id:"reflect",driver:"mid",shapes:["width of the gloss, room units","how far the spill reaches, room units","the spill, as a share of the gloss"]},{id:"pulse",driver:"tension",shapes:["length of a packet, times its own","how fast its tail dies, times its own","how far the colour runs on down its tail"]},{id:"haze",driver:"calm",shapes:["how soft far lines grow, per room unit","the fog left over at full weight (1 = none lifted)","unused"]},{id:"web",driver:"tension",shapes:["the distance the far lines begin at, room units","the length they take to arrive","unused"]}],In=xe.length,ie=[{name:"wire",look:{core:{weight:1,range:.3,shape:[1.6,2,0]},halo:{weight:.3,range:.15,shape:[3,.3,.5]},reflect:{weight:.15,range:.1,shape:[.2,.15,.1]},pulse:{weight:1.6,range:.5,shape:[1,1,.3]},haze:{weight:0,range:0,shape:[.1,.5,0]},web:{weight:.6,range:.2,shape:[2.8,4,0]}}},{name:"glass",look:{core:{weight:.4,range:.2,shape:[1,1.5,0]},halo:{weight:1.5,range:.4,shape:[3.5,.5,.8]},reflect:{weight:.7,range:.4,shape:[.25,.25,.3]},pulse:{weight:.7,range:.3,shape:[1.4,.8,.15]},haze:{weight:.15,range:.1,shape:[.12,.6,0]},web:{weight:.8,range:.2,shape:[2.8,5,0]}}},{name:"haze",look:{core:{weight:.15,range:.1,shape:[.8,1,0]},halo:{weight:.8,range:.3,shape:[3.5,.45,.4]},reflect:{weight:.3,range:.2,shape:[.5,.45,.5]},pulse:{weight:.6,range:.3,shape:[1.8,.6,.1]},haze:{weight:1,range:.4,shape:[.12,.35,0]},web:{weight:1.3,range:.3,shape:[1.2,3,0]}}}],Hn=e=>Math.max(0,ie.findIndex(t=>t.name===e)),Cn=4,Nn=4*Cn;function ka(e,t,o){const a=o*o*(3-2*o),s=(r,i)=>r+(i-r)*a,n={};for(const{id:r}of xe){const[i,l]=[e[r],t[r]];n[r]={weight:s(i.weight,l.weight),range:s(i.range,l.range),shape:i.shape.map((c,h)=>s(c,l.shape[h]))}}return n}const qn=(e,t)=>Math.max(0,e.weight+e.range*(2*t-1)),Do=["web","reflect","haze"];function Bn(e,t){return xe.map(({id:o})=>{const a=Do.indexOf(o);if(a<0)return 1;const s=Math.min(1,Math.max(0,e*Do.length-a));return 1-t*(1-s)})}function Dn(e,t,o=xe.map(()=>1)){return xe.flatMap(({id:a,driver:s},n)=>[qn(e[a],t[s])*o[n],...e[a].shape])}function Go(e,t,o){const a=s=>.5+(s-.5)*t;return{bass:a(e.bass),mid:a(e.mid),high:a(e.high),tension:o,calm:a(1-e.alive)}}function ot(e,t,o){return{id:e,name:t,range:[0,o],init:1,curve:Math.log2(o),wander:0}}const B=[Bs,Ds,{id:"lag",name:"echo delay",tip:"each room further off runs a little later",range:[0,1/27],init:1/128,curve:3,wander:0},{id:"hueShift",name:"echo color",tip:"each room further off is tinted a step further round the colors",range:[0,1/6],init:0,curve:2,wander:0},{id:"thick",name:"rod thickness",range:[.006,.14],init:.02,curve:1.6},{id:"lasers",name:"laser beams",range:[0,6],init:1},{id:"glow",name:"glow",tip:"light hanging in the air",range:[0,6],init:.2,curve:2},ot("fog","fog",4),...Gs,...Us,{id:"along",name:"color along a rod",range:[0,2.5],init:.5,curve:2,wander:0},{id:"depth",name:"color with depth",range:[0,.7],init:.15,wander:0},ot("halo","halo",5),ot("web","far web",4),ot("lost","shape light lost",4),ot("glare","bloom",2),{id:"neon",name:"line style",tip:"the lines as thin wire, as glass or softly glowing, and round to wire again",range:[0,ie.length],init:0,wander:0,wraps:!0},Kt("lightAll","Light"),{id:"core",name:"rod core",range:[.1,.85],init:.42,wander:0},{id:"rings",name:"ring spacing",range:[.015,.2],init:.05,curve:2,wander:0},{id:"grooves",name:"groove spacing",range:[.025,.14],init:.055,curve:1.6,wander:0},{id:"glint",name:"glint width",range:[.4,3.4],init:1,curve:2,wander:0},{id:"size",name:"solid size",range:[.2,.36],init:.32,wander:0},{id:"form",name:"solid form",range:[-1,1],init:0,wander:0},{id:"apart",name:"plates apart",range:[0,1],init:0,wander:0},{id:"lens",name:"lens",range:[1.1,2.4],init:1.6,wander:0},Kt("materialAll","Material"),Kt("shapeAll","Shape")],go=mo("lightAll","Light",[["halo",.25,1.6,1],["web",.3,1.5,1],["fog",2,.7,1],["lost",2.5,.6,1],["glow",0,1.2,.2],["lasers",0,3,1],["glare",.25,1.25,1]]),ut=mo("materialAll","Material",[["core",.75,.2,.42],["rings",.12,.025,.05],["grooves",.1,.04,.055],["glint",3,.45,1],["along",.2,1.2,.5]]),Ct=mo("shapeAll","Shape",[["thick",.02,.095,.02],["size",.22,.34,.32],["form",-1,1,0],["apart",0,.1,0],["lens",2,1.6,1.6]]),Zt=["depth"],Gn=["speed","energy",...Ws,"exposure","lightAll","materialAll","shapeAll"],Aa={Light:go.targets.map(e=>e.knob),Material:ut.targets.map(e=>e.knob),Shape:Ct.targets.map(e=>e.knob),"look and time":["neon","lag","hueShift"]},Un=e=>B.map((t,o)=>ln(t,e[o].now)),Te=e=>B.findIndex(t=>t.id===e),Wn=`uniform float uKnob[${B.length}];
${B.map((e,t)=>`#define K_${e.id.replace(/[A-Z]/g,o=>"_"+o).toUpperCase()} uKnob[${t}]`).join(`
`)}
`,k=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],_t=e=>Math.hypot(e[0],e[1],e[2]),X=(e,t,o=1)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o],P=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Oe=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],it=e=>{const t=Math.hypot(...e);return e.map(o=>o/t)},Vt=(1+Math.sqrt(5))/2,Ve=[0,0,0,1],oe=(e,t,o)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+o*e[3]*t[3],me=(e,t)=>t===1?Math.cos(e):Math.cosh(e),ae=(e,t)=>t===1?Math.sin(e):Math.sinh(e);function Nt(e,t,o){const a=oe(e,t,o);return o===1?Math.acos(Math.min(1,Math.max(-1,a))):Math.acosh(Math.max(1,-a))}const We=(e,t,o=1)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o,e[3]+t[3]*o],$e=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t],Ye=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function U(e,t){const o=[0,0,0,0];for(let a=0;a<4;a++)for(let s=0;s<4;s++)o[s]+=e[a*4+s]*t[a];return o}function po(e,t){const o=new Array(16).fill(0);for(let a=0;a<4;a++)for(let s=0;s<4;s++)for(let n=0;n<4;n++)o[a*4+s]+=e[n*4+s]*t[a*4+n];return o}function Ea(e,t){const o=new Array(16);for(let a=0;a<4;a++)for(let s=0;s<4;s++)o[a*4+s]=e[s*4+a]*(s===3?t:1)*(a===3?t:1);return o}function $n(e,t){const[o,a,s]=e,n=Math.cos(t),r=Math.sin(t),i=1-n;return[i*o*o+n,i*o*a+s*r,i*o*s-a*r,0,i*o*a-s*r,i*a*a+n,i*a*s+o*r,0,i*o*s+a*r,i*a*s-o*r,i*s*s+n,0,0,0,0,1]}function Kn(e,t,o){const a=me(t,o),s=ae(t,o),n=Ye.slice();for(let r=0;r<3;r++){for(let i=0;i<3;i++)n[r*4+i]+=(a-1)*e[i]*e[r];n[r*4+3]=-o*s*e[r]}for(let r=0;r<3;r++)n[12+r]=s*e[r];return n[15]=a,n}function Xn(e,t){const o=Ye.slice(),a=[e[0],e[1],e[2],t*e[3]];for(let s=0;s<4;s++)for(let n=0;n<4;n++)o[s*4+n]-=2*e[n]*a[s];return o}const W=(()=>{const e=[];for(const o of[1,-1])for(const a of[Vt,-Vt])e.push([0,o,a],[o,a,0],[a,0,o]);const t=Math.hypot(1,Vt);return e.map(o=>o.map(a=>a/t))})();function Zn(e,t){const o=(1+Math.cos(e))/(1-1/Math.sqrt(5));return t===1?Math.acos(Math.sqrt(o)):Math.acosh(Math.sqrt(o))}function Vn(e,t,o){return o===1?[-Math.cos(t)*e[0],-Math.cos(t)*e[1],-Math.cos(t)*e[2],Math.sin(t)]:[-Math.cosh(t)*e[0],-Math.cosh(t)*e[1],-Math.cosh(t)*e[2],-Math.sinh(t)]}const Yn=1/Math.sqrt(5),Et=(e,t)=>Math.abs(k(W[e],W[t])-Yn)<1e-9;function Qn(e,t){const o=[];for(let a=0;a<12;a++)for(let s=a+1;s<12;s++)for(let n=s+1;n<12;n++){if(!Et(a,s)||!Et(s,n)||!Et(a,n))continue;const r=[0,1,2].map(u=>W[a][u]+W[s][u]+W[n][u]),i=Math.hypot(...r),l=r.map(u=>u/i),c=k(W[a],l),h=t===1?Math.atan(Math.tan(e)/c):Math.atanh(Math.tanh(e)/c);o.push({at:[ae(h,t)*l[0],ae(h,t)*l[1],ae(h,t)*l[2],me(h,t)],faces:[a,s,n]})}return o}function Yt(e,t,o,a,s){const n=Zn(a,o),r=W.map(c=>Vn(c,n,o)),i=W.map((c,h)=>{if(s==="mirror")return{normal:r[h],glue:Xn(r[h],o),partner:h};const u=po(Kn(c,2*n,o),$n(c,s)),y=W.findIndex(p=>k(c,p)<-.99);return{normal:r[h],glue:Ea(u,o),partner:y}}),l=[];for(let c=0;c<12;c++)for(let h=c+1;h<12;h++)Et(c,h)&&l.push({faces:[c,h]});return{id:e,name:t,k:o,faces:i,edges:l,inradius:n,mirrored:s==="mirror"}}const jn=[Yt("poincare","Poincaré dodecahedral space",1,2*Math.PI/3,Math.PI/5),Yt("mirrored","Mirrored dodecahedron",-1,Math.PI/2,"mirror"),Yt("seifert-weber","Seifert–Weber space",-1,2*Math.PI/5,3*Math.PI/5)];function Sa(e,t){let o=Ye,a=t;for(let s=0;s<32;s++){let n=-1,r=-1e-12;if(e.faces.forEach((i,l)=>{const c=oe(a,i.normal,e.k);c<r&&([r,n]=[c,l])}),n<0)break;o=po(e.faces[n].glue,o),a=U(e.faces[n].glue,a)}return o}const Ma={right:[1,0,0,0],up:[0,1,0,0],forward:[0,0,1,0],pos:Ve},Jn=(e,t,o,a)=>{const s=me(o,a),n=ae(o,a);return{...e,pos:We($e(e.pos,s),e[t],n),[t]:We($e(e[t],s),e.pos,-a*n)}},se=Jn;function wo(e,t,o){const a=(l,c,h)=>[We($e(l,Math.cos(h)),c,Math.sin(h)),We($e(c,Math.cos(h)),l,-Math.sin(h))],[s,n]=a(e.forward,e.right,t),[r,i]=a(s,e.up,o);return{pos:e.pos,right:n,up:i,forward:r}}function dt(e,t){const o=l=>$e(l,1/Math.sqrt(Math.abs(oe(l,l,t)))),a=o(e.pos),s=(l,c,h)=>We(l,c,-oe(l,c,t)/h),n=o(s(e.forward,a,t)),r=o(s(s(e.right,a,t),n,1)),i=o(s(s(s(e.up,a,t),n,1),r,1));return{pos:a,forward:n,right:r,up:i}}function Ra(e,t){const o=Sa(e,t.pos);return o===Ye?t:dt({pos:U(o,t.pos),right:U(o,t.right),up:U(o,t.up),forward:U(o,t.forward)},e.k)}Ye.map(e=>-e);const er=e=>e.k<0?1/0:e.id==="projective"?Math.PI:2*Math.PI;function yo(e){const t=e.k,o=e.inradius,s=W.filter((i,l)=>W.findIndex(c=>i[0]+c[0]===0&&i[1]+c[1]===0&&i[2]+c[2]===0)>l).map((i,l)=>({a:Ve,u:[...i,0],lo:-o,hi:o,axis:l}));if(e.id==="projective")return s;const n=Qn(o,t),r=[];return n.forEach((i,l)=>n.forEach((c,h)=>{if(h<=l||i.faces.filter(y=>c.faces.includes(y)).length<2)return;const u=We(c.at,i.at,-oe(c.at,i.at,t)/t);r.push({a:i.at,u:$e(u,1/Math.sqrt(oe(u,u,t))),lo:0,hi:Nt(i.at,c.at,t),axis:-1})})),[...s,...r]}const ze=(e,t,o=0)=>e.flatMap(a=>[a,a.map(s=>-s)]).map(a=>({normal:it(a),dist:t(it(a)),screw:o})),he=[1,-1],tr={id:"rhombic",faces:ze([[1,1,0],[1,-1,0],[0,1,1],[0,1,-1],[1,0,1],[1,0,-1]],()=>Math.SQRT2),corners:[...[0,1,2].flatMap(e=>he.map(t=>[0,1,2].map(o=>o===e?2*t:0))),...he.flatMap(e=>he.flatMap(t=>he.map(o=>[e,t,o])))],edge:Math.sqrt(3)},yt=Math.SQRT2/(Math.sqrt(3)/2),or={id:"truncated",faces:[...ze([[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1]],()=>Math.SQRT2),...ze([[1,0,0],[0,1,0],[0,0,1]],()=>yt)],corners:[0,1,2].flatMap(e=>[0,1,2].filter(t=>t!==e).flatMap(t=>he.flatMap(o=>he.map(a=>{const s=[0,0,0];return s[t]=o*yt/2,s[3-e-t]=a*yt,s})))),edge:yt/Math.SQRT2},ne=Math.SQRT2;function ar(e,t){return{id:e,faces:[...ze([[1,0,0],[0,0,1]],()=>ne),...ze([[0,1,0]],()=>ne,t)],corners:he.flatMap(o=>he.flatMap(a=>he.map(s=>[o*ne,a*ne,s*ne]))),edge:2*ne}}const Qt=ne/Math.cos(Math.PI/6);function sr(e,t){return{id:e,faces:[...ze([0,1,2].map(o=>[Math.cos(o*Math.PI/3),0,Math.sin(o*Math.PI/3)]),()=>ne),...ze([[0,1,0]],()=>ne,t)],corners:he.flatMap(o=>[0,1,2,3,4,5].map(a=>{const s=Math.PI/6+a*Math.PI/3;return[Qt*Math.cos(s),o*ne,Qt*Math.sin(s)]})),edge:Qt}}const nr=ar("half-turn",Math.PI),rr=sr("third-turn",2*Math.PI/3),La=[[1,0,0],[0,1,0],[0,0,1]],ir=(e,t)=>[k(e[0],t),k(e[1],t),k(e[2],t)],hr=(e,t)=>e.map(o=>[0,1,2].map(a=>o[0]*t[0][a]+o[1]*t[1][a]+o[2]*t[2][a]));function lr(e,t){const o=Math.cos(t),a=Math.sin(t),[s,n,r]=e,i=1-o;return[[o+i*s*s,i*s*n-a*r,i*s*r+a*n],[i*s*n+a*r,o+i*n*n,i*n*r-a*s],[i*s*r-a*n,i*n*r+a*s,o+i*r*r]]}const qt=e=>e.screw?lr(e.normal,-e.screw):La,cr=(e,t)=>e.faces.map(o=>o.dist-k(o.normal,t));function fr(e,t){let o=t,a=La;for(let s=0;s<32;s++){const n=cr(e,o),r=n.indexOf(Math.min(...n));if(n[r]>=0)break;const i=e.faces[r],l=qt(i);o=ir(l,o.map((c,h)=>c-2*i.dist*i.normal[h])),a=hr(l,a)}return{pos:o,turn:a}}const ur=e=>Math.atan2(e[0][2],e[0][0]);function bo(e){const t=(s,n)=>Math.abs(k(s.normal,n)-s.dist)<1e-9,o=e.faces.filter((s,n)=>n%2===0).map((s,n)=>({a:s.normal.map(r=>-r*s.dist),w:s.normal,len:2*s.dist,axis:n})),a=[];return e.corners.forEach((s,n)=>e.corners.forEach((r,i)=>{if(i<=n||e.faces.filter(c=>t(c,s)&&t(c,r)).length<2)return;const l=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2]);a.push({a:s,w:[(r[0]-s[0])/l,(r[1]-s[1])/l,(r[2]-s[2])/l],len:l,axis:-1})})),[...o,...a]}const _a=.8,S=e=>Number.isInteger(e)?`${e}.`:`${e}`,dr=.12,we=.1,Tt=.4,mr=.34,gr=1,Ta=.42,Oa=.24,pr=18,wr=.35,yr=1,br=.15,vr=1,xr=.5,kr=.35,Ar=.2,Uo=9,Er=2.4,Sr=e=>Math.min(1,Math.max(0,2*e)),Mr=(e,t=wr)=>1+(t-1)*Sr(e);function Rr(e){return e<0||e>=Tt?0:e<we?e/we:(1-(e-we)/(Tt-we))**2}const Lr=e=>dr*Math.sqrt(Math.min(1,Math.max(0,e))),Wo=e=>mr/Math.sqrt(Math.min(1,Math.max(.25,e))),_r=`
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
uniform vec4 uNeon[${In}];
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
  if (s < 0. || s >= ${S(Tt)}) return 0.;
  if (s < ${S(we)}) return s / ${S(we)};
  float left = 1. - (s - ${S(we)}) / ${S(Tt-we)};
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
float gemPulse(float gem) { return 1. + max(2. * flightNow() * uHear.z, ${S(gr)} * gemKick(beatAt(gem))); }
// the palette: one of Tapestry's, its stops filled in OKLCh (palette.ts) and run there and back (so it has no seam).
// The palette fades into the next, colour into colour. Worked out once a frame, on the CPU (state.ts, paletteNow): at
// every call site it made the program a third slower to build.
vec3 paletteAt(float x) {
  float u = abs(fract(x * .5) * 2. - 1.) * float(${Ne-1});
  int i = min(int(u), ${Ne-2});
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
  float hot = ${S(Ar)} * exp(-blur * 4.);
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
    c += amp * (${S(kr)} * head * mix(tail, vec3(1), hot) + body * tail);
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
float heroSize(float beat) { return HERO_SIZE * (gBreath + max(${S(Ta)} * shapeKick(beat), ${S(Oa)} * uHear.x)); }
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
  float out_ = length(q) - ${S(_a)};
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
  col += mix(edgeC, vec3(1), .35) * (mix(.3, ${S(br)}, min(1., 2. * uHear.w)) + 1.2 * kick) * uApart * core * core;
  return col;
}
vec2 contentsOf(vec3 q) { return heroOf(q); }
`,Tr=e=>{const t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]},za=[];for(let e=0;e<4;e++)for(let t=e+1;t<4;t++)for(const o of[1,-1]){const a=[0,0,0,0];a[e]=1,a[t]=o,za.push(Tr(a))}const Or=[0,1,2,3].map(e=>{const t=[0,0,0,0];return t[e]=1,t}),Fa=[...za,...Or],qe=5,re=64,Be={xw:1,yw:2,breathe:2},Ot={zw:.9,xz:.4},Pa=.08,Ia=1.25,Ha=.32,De=Math.SQRT2,$o=2*De,ht=80,J=7;function zr(e){const t=e.faces.filter((o,a)=>a%2===0);return{axes:t.map(o=>o.normal),halves:t.map(o=>o.dist)}}const Ko={axes:W.filter((e,t)=>W.findIndex(o=>e[0]+o[0]===0&&e[1]+o[1]===0&&e[2]+o[2]===0)>t),halves:[0,1,2,3,4,5].map(()=>De)},Fr=()=>{const e=[];for(const[t,o]of Fa.entries()){const a=o.flatMap((n,r)=>Math.abs(n)>1e-9?[r]:[]),s=a.length>1?`c${a[0]}.xyz * .70710678 ${o[a[1]]<0?"-":"+"} c${a[a.length-1]}.xyz * .70710678`:`c${a[0]}.xyz`;e.push(`  m = ${s}; l = max(length(m), 1e-3); gF[${t}] = vec4(m / l, (${t<12?"reach.x":"reach.y"}) / l); longest = max(longest, l);`)}return e.join(`
`)},Pr=(e,t)=>e.replace(`#version 300 es
`,`#version 300 es
#define HDR ${t?1:0}
`),Xo=30,Ca=`
${Wn}
uniform float uGemDecay; // the gem's light lost a room unit (the room's own: CHOICES, gemDecay; .3 unless it asks for less)
uniform float uWebFog;   // the flat web's fog scale (CHOICES, webFog; 1 unless the room asks for a thinner one)
uniform int uFaces; // how many faces the room has: also 0 for a loop's start, so the compiler cannot unroll it (the gem's taps)
uniform mat3 uRig;      // the rig's frame in the room's map: columns right, up, ahead (the axis the eye looks down)
uniform vec3 uPal[${Ne}]; // the palette now, worked out once a frame (state.ts, paletteNow; palette.ts)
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
uniform vec4 uAxis[${J}];     // the lines through opposite faces' centres, in the room's frame, and how far out their faces are
float gT;                  // the room's time at the point being asked about; set by atTime
float gGem;                // how far the ray's eye is from the room's centre (room units): the gem takes one time, its room's, not one a step
float gFoot;               // how wide a pixel is there, in room units; set by the renderer
uniform float uHue; // how far round the colour wheel things turn, per room unit away

#define HERO_SIZE ${S(Ha)}  // the gem's radius, room units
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
  float m = mod(b, ${S(re)});
  return smoothstep(8., 16., m) - smoothstep(40., 48., m);
}
void turnSlice(float T) {
  gSliceT = T;
  float b = uSlow.x + (T - uTime) * uShow.y * uSlow.y / 60.;
  float k = clamp(sliceMorph(b) + K_FORM, 0., 1.);
  vec2 reach = vec2(1. + ${S(qe-1)} * smoothstep(.5, 1., k), ${S(qe)} - ${S(qe-1)} * smoothstep(0., .5, k));
  float turned = b + uGemTurn; // each beat has turned it on a notch: a hit of shape, which lights nothing
  float xw = TAU * ${S(Be.xw)} * turned / ${S(re)}, yw = TAU * ${S(Be.yw)} * turned / ${S(re)} + .5;
  mat2 A = turn2(xw), B = turn2(yw), C = turn2(${S(Ot.zw)}), D = turn2(${S(Ot.xz)});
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
${Fr()}
  // the radius is scaled by the longest turned normal, so the nearest face is at r whichever way the solid is turned
  for (int i = 0; i < 16; i++) {
    // (the size knob goes in here, once a room: HERO_SIZE stays a constant for the march, which costs .3 ms less a frame)
    gF[i].w = min(gF[i].w * longest, 12.) * (K_SIZE / HERO_SIZE);
  }
  gBreath = 1. + ${S(Pa)} * sin(TAU * ${S(Be.breathe)} * b / ${S(re)});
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
${_r}

${xn}${ma}
// what the scene writes, once the ray is done: its light and, as the picture can hold them (post.ts), either that
// light as it is with the ray's distance in alpha, or tone mapped. unit: the renderer's ray distance to a room unit.
vec4 sceneOut(vec3 colour, float clear, float unit) {
#if HDR
  float dist = min(gDepth / unit + clear * ${S(Xo)}, ${S(Xo)});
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
`;function vo(e){const{yaw:t,pitch:o}=e,a=[Math.sin(t)*Math.cos(o),Math.sin(o),Math.cos(t)*Math.cos(o)],s=[Math.cos(t),0,-Math.sin(t)],n=[a[1]*s[2]-a[2]*s[1],a[2]*s[0]-a[0]*s[2],a[0]*s[1]-a[1]*s[0]];return{right:s,up:n,forward:a}}const Na=[ut,Ct],Ir=32,Hr=.3,Cr=.4,Zo=(e,t,o)=>ga(Math.imul(e,977)+Math.imul(o,31)+Math.imul(t,7919))()*2-1;function Nr(e,t,o){const a=Math.floor(o),s=o-a,n=s*s*(3-2*s);return Zo(e,t,a)*(1-n)+Zo(e,t,a+1)*n}function qr(e,t){const o=Te(t);return!e.named.includes(t)&&Math.abs(e.knobs[o].set-fn(B[o],B[o].init))<1e-6}function qa(e,t){for(const[o,a]of Na.entries()){const s=[a.id,...a.targets.map(n=>n.knob)].every(n=>qr(e,n));e.ownBlend[o]=va(e.ownBlend[o],s,t);for(const n of a.targets){const r=Te(n.knob),i=e.ownBlend[o]*(n.knob==="apart"?Math.min(1,2*e.level):1),l=Nr(e.colors,r,(e.drift+e.ahead)/Ir+r*.618),c=.5+(a===ut?Cr*(l+1)/2:Hr*l);cn({...a,targets:[n]},c,(h,u)=>{e.own[r]=i*(u-B[r].init)})}}}const Br=.35,bt=96,Vo=320,Ba=(e,t)=>t.part==="weight"?e[t.layer].weight:e[t.layer].shape[t.part];function Dr(e){const t=ga(e),o=[];for(const{id:a}of xe)for(const s of["weight",0,1,2]){const n=ie.map(c=>Ba(c.look,{layer:a,part:s})),[r,i]=[Math.min(...n),Math.max(...n)],l={layer:a,part:s,lo:r,hi:i,periods:[bt+t()*(Vo-bt),bt+t()*(Vo-bt)],phases:[t(),t()]};i>r&&o.push(l)}return o}const Yo=new Map,Gr=e=>{let t=Yo.get(e);return t||Yo.set(e,t=Dr(e)),t};function Ur(e,t,o,a=1){const s=(Math.sin(2*Math.PI*(o/t.periods[0]+t.phases[0]))+Math.sin(2*Math.PI*(o/t.periods[1]+t.phases[1])))/2;return Math.min(t.hi,Math.max(t.lo,e+Br*a*(t.hi-t.lo)*s))}function Wr(e,t,o,a=1,s=1){if(a<=0)return e;const n={};for(const{id:r}of xe)n[r]={...e[r],shape:[...e[r].shape]};for(const r of Gr(t.seed)){const i=Ur(Ba(e,r),r,o*t.speed,s);r.part==="weight"?n[r.layer].weight=i:n[r.layer].shape[r.part]=i}return a>=1?n:ka(e,n,a)}const Da=e=>Number(e.get("k.wander")??0);function $r(e){const t=Da(e);return{speed:Number.isFinite(t)&&t>0?t:1,seed:Number(e.get("k.wanderseed")??1)}}const Qo=e=>Da(e)>0;function Ga(e){const t=e.map(([s,n,r])=>[Math.max(Bo,s),s<Bo?Math.max(n,un):n,r]),o=s=>!(s[2]>=15&&s[2]<=110);let a=0;return t.forEach((s,n)=>{(o(s)&&!o(t[a])||o(s)===o(t[a])&&s[1]>t[a][1])&&(a=n)}),1-a/(t.length-1)}function Kr(e){const t=Math.round((1-Ga(e))*(e.length-1)),o=s=>180-Math.abs(180-Math.abs(s[2]-e[t][2]));let a=t;return e.forEach((s,n)=>{o(s)>o(e[a])&&(a=n)}),1-a/(e.length-1)}const Ua=1-2/15,Wa=1-13/15,Xr=e=>({...e,spread:.68+.2*e.spread,groups:3});function Zr(e){const t=dn(e),o=[];return t.forEach((a,s)=>{s&&Math.abs(mn(a[2]-t[s-1][2]))<1?o.at(-1).push(a):o.push([a])}),o.length===3?o.map(a=>a[a.length>>1]):[2,7,13].map(a=>t[a])}const Vr=[{name:"STEPS (flat)",live:"#define STEPS 220",deep:"#define STEPS 440",in:"flat",what:"ray steps a pixel, flat spaces"},{name:"STEPS (curved)",live:"#define STEPS 200",deep:"#define STEPS 400",in:"curved",what:"ray steps a pixel, curved spaces"},{name:"WALLS_END",live:"const float WALLS_END = 6., WALLS_FADE = 2.;",deep:"const float WALLS_END = 14., WALLS_FADE = 2.;",in:"curved",what:"walls a ray crosses before the neon light is gone (the live fade over the last two walls is kept)"},{name:"FAR_DETAIL",live:"#define FAR_DETAIL 6.",deep:"#define FAR_DETAIL 1000.",in:"both",what:"room units out to which the gem is drawn whole, with its inner detail, not as a slab"},{name:"reach",live:"the space's own (2 to 9 rooms)",deep:"twice that",what:"rooms away a ray looks (frame.ts, REACH_SCALE)"},{name:"laps",live:"1 (neon) or 2",deep:"4",what:"passes of the sphere a ray makes (state.ts, LAPS)"}],Yr=2,Qr=4;function jr(e,t){return Vr.filter(o=>o.in===t||o.in==="both").reduce((o,a)=>o.replace(a.live,a.deep),e)}const $a=e=>e.hand??1,Ka=.5;let xo=Ka;const Jr=e=>{xo=Ka*Math.max(1,e)},Xa=()=>xo,jo=.15,ko=.3,ro=.12,Za=8,Jo=2,ee=32,Ao=64,vt=80*Math.PI/180,ei=.005,C=e=>P(e,1/(_t(e)||1)),Ge=(e,t)=>C(X(e,t,-k(e,t)));function ft(e,t,o){const a=Math.min(1,Math.max(-1,k(e,t))),s=Math.acos(a);return s<1e-6?C(X(P(e,1-o),t,o)):C(X(P(e,Math.sin((1-o)*s)/Math.sin(s)),t,Math.sin(o*s)/Math.sin(s)))}const Va=(e,t)=>Math.acos(Math.min(1,Math.max(-1,k(C(e),C(t))))),le=e=>{const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function ce(e,t=0){let o=(Math.imul(e|0,2654435761)^Math.imul((t|0)+2135587861,2246822507))>>>0;return o=Math.imul(o^o>>>15,739982445)>>>0,o=Math.imul(o^o>>>12,695872825)>>>0,((o^o>>>15)>>>0)/4294967296}const ea=e=>C(Oe(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));function Eo(e,t,o){const a=_t(e.pos),s=C(e.pos),n=Ge(e.up,s);return{arrive:e,r:a,a:s,m:Oe(n,s),n,omega:t,seed:o,corr:0,hold:1,shrink:0,since:-1/0}}const Ya=2,Qa=(e,t)=>le(t/e.hold)*le((t-e.since)/Ya);function ja(e,t){const o=Math.floor(Math.max(0,t));let a=0;for(let s=0;s<o;s++)a+=e.omega*(.4+.8*ce(e.seed,s));return a+e.omega*(.4+.8*ce(e.seed,o))*le(t-o)+e.corr*Qa(e,t)}const ti=4;function Ke(e,t){const o=ja(e,t),a=X(P(e.a,Math.cos(o)),e.m,Math.sin(o)),s=le(t/ti),n=ft(e.arrive.look,P(a,-1),s);return{pos:P(a,e.r*(1-e.shrink*Qa(e,t))),look:n,up:Ge(ft(e.arrive.up,e.n,s),n),hand:e.arrive.hand}}const So=(e,t)=>{const o=1-t,[a,s,n,r]=[o*o*o,3*o*o*t,3*o*t*t,t*t*t];return[a*e[0][0]+s*e[1][0]+n*e[2][0]+r*e[3][0],a*e[0][1]+s*e[1][1]+n*e[2][1]+r*e[3][1],a*e[0][2]+s*e[1][2]+n*e[2][2]+r*e[3][2]]},oi=(e,t)=>{const o=1-t,a=[3*o*o,6*o*t,3*t*t];return C([0,1,2].map(s=>a[0]*(e[1][s]-e[0][s])+a[1]*(e[2][s]-e[1][s])+a[2]*(e[3][s]-e[2][s])))},ai=e=>1-(1-Math.min(1,Math.max(0,e)))**2,Ja=(e,t)=>e.dash?ai(t):le(t),jt=.4,si=.2;function es(e,t){const o=e.dash?e.from.look:ft(e.from.look,P(C(So(e.pts,le(Math.min(t,jt)))),-1),le(t/si));return ft(o,oi(e.pts,Ja(e,t)),e.dash?le(t):le((t-jt)/(1-jt)))}function io(e,t){const o=es(e,t);return{pos:So(e.pts,Ja(e,t)),look:o,up:Ge(ft(e.from.up,e.upEnd,le(t)),o),hand:e.from.hand}}const Mo=(e,t)=>t+e.beats*e.cross;function ni(e,t){for(let a=1;a<=64;a++){if(!e.through(io(t,a/64).pos,t.face))continue;let s=(a-1)/64,n=a/64;for(let r=0;r<30;r++){const i=(s+n)/2;e.through(io(t,i).pos,t.face)?n=i:s=i}return n}return 1}function ri([e,t,o,a],s=24){let n=1/0,r=0,i=0,l=0;for(let c=0;c<=s;c++){const h=c/s,u=1-h,y=u*u*u,p=3*u*u*h,g=3*u*h*h,m=h*h*h,w=y*e[0]+p*t[0]+g*o[0]+m*a[0],v=y*e[1]+p*t[1]+g*o[1]+m*a[1],b=y*e[2]+p*t[2]+g*o[2]+m*a[2],x=w*w+v*v+b*b;x<n&&(n=x,r=w,i=v,l=b)}return Math.hypot(r,i,l)-xo}function ii(e,t,o,a,s=60){let n=1/0;for(let r=0;r<=s;r++){const i=e.gaps(So(t.pts,r/s));if(i.shape<o||i.rods<a)return null;n=Math.min(n,i.shape)}return n}function hi(e,t,o,a,s=30){const n=l=>l*s*o/(60*t);let r=0,i=e(0);for(let l=1;l<=s&&n(r)<=a;l++){const c=e(l/s);r=Math.max(r,Va(i,c)),i=c}return n(r)}function Ro(e,t){return{pass:jo+(ko-jo)*(.1+.8*ce(e+11,t)),side:ce(e+5,t)<.5?-1:1}}function Le(e){let t=e.next();for(;!t.done;)t=e.next();return t.value}const li=300,ci=8e3,fi=.25;function*Lo(e,t,o,a){const s=e.faces[o],n=s.dir;if(a.dash&&!a.tempos&&Va(t.look,n)*a.bpm/(60*Jo)>vt*(1+1e-6))return null;const r=ea(n),i=Oe(n,r),l=Ge(t.up,n),c=[...Array(8).keys()].sort((h,u)=>ce(a.seed,h*7+1)-ce(a.seed,u*7+1));for(const h of a.via?[a.via[0]]:c)for(const u of a.via?[a.via[1]]:[.3,.2,.42,.55]){const y=h/8*2*Math.PI,p=X(P(r,Math.cos(y)),i,Math.sin(y)),g=C(X(P(n,s.half),p,u)),m=e.hit(o,g);if(yield 10,m===null)continue;const w=P(g,m+ei);if(!e.through(w,o))continue;const v=X(w,t.pos,-1),b=P(X(w,t.pos),.5),x=_t(Ge(b,C(v)))>.001?Ge(b,C(v)):ea(C(v)),E=a.pass;let R=null,M=P(x,a.side);const L=F=>[t.pos,X(X(t.pos,v,1/3),M,F),X(w,n,-_t(v)/3),w],q=F=>{const fe=L(F),D={pos:w,look:n,up:l,hand:t.hand};return{face:o,from:t,pts:fe,upEnd:l,end:D,arrive:e.glue(o,D),pass:0,beats:a.dash?Jo:Za,dash:!!a.dash,via:[h,u],cross:1}},V=F=>ri(L(F))-E;for(const F of[1,-1]){M=P(x,a.side*F);let fe=0,D=V(0);Math.abs(D)<.02&&(R=0);for(let ue=.1;R===null&&ue<=2.5;ue+=.15){const Pe=V(ue);if(D*Pe<=0){let ke=fe,ge=ue;for(let Ae=0;Ae<14;Ae++){const pe=(ke+ge)/2;V(pe)*D>0?ke=pe:ge=pe}R=(ke+ge)/2}[fe,D]=[ue,Pe]}if(R!==null)break}if(R===null)continue;const O=q(R),G=hi(F=>es(O,F),O.beats,a.bpm,a.tempos?1/0:vt);yield 30;const Y=a.bpm*vt/G;if(G>vt){a.tempos&&(a.tempos.over=Math.max(a.tempos.over,Y));continue}const $=ii(e,O,E-.06,ro+.04);if(yield 60,$===null)continue;O.pass=$,O.cross=ni(e,O),yield 30;const z=Eo(O.arrive,0,0);let I=!0;for(let F=0;F<=40&&I;F++){const fe=-1.3+F/40*4,D=e.gaps(P(X(P(z.a,Math.cos(fe)),z.m,Math.sin(fe)),z.r));(D.rods<ro+.04||D.shape<ko)&&(I=!1),yield 1}if(I)return a.tempos&&(a.tempos.upTo=Math.min(a.tempos.upTo,Y)),O}return null}const ts=e=>.03+.03*e;function ui(e,t,o){const a=Eo(o,ts(0),t),s={env:e,seed:t,room:0,orbit:a,at:0,since:0,leg:null,legAt:0,faces:[],back:-1,prefer:-1,pending:null,pendingDash:!1,lastMoveAt:-1/0,pose:Ke(a,0),job:null,ahead:[],moves:[]};return s.job=os(s,126,ee-Za,ee,0),s}function ta(e,t){for(;e.job&&t>0;){const o=e.job.next();o.done?e.job=null:t-=o.value}}function*os(e,t,o,a,s){if(e.ahead=[],yield*di(e,t,o,s),o<1)return;const n=(Math.floor(s/ee)+1)*ee,r=n/16,i=Ke(e.orbit,a);for(const l of n%Ao===0?[!1,!0]:[!1]){const c={over:0,upTo:1/0},h=(yield*ye(e,i,t,r,l,!1,c))??(yield*ye(e,i,t,r,l,!0,c));h&&e.ahead.push({face:h.face,via:h.via,block:r,dash:l,until:a,tempos:c})}}function*ye(e,t,o,a,s,n=!1,r){const i=e.env.faces.length,l=[...Array(i).keys()].filter(p=>n||p!==e.back);l.sort((p,g)=>ce(e.seed,e.room*97+p)-ce(e.seed,e.room*97+g));const h=(e.faces.length>=2&&e.faces[0]===e.faces[1]&&!n?l.filter(p=>p!==e.faces[0]):l).sort((p,g)=>+(g===e.prefer)-+(p===e.prefer)),{pass:u,side:y}=Ro(e.seed,a);for(const p of h){const g=yield*Lo(e.env,t,p,{pass:u,side:y,bpm:o,seed:e.seed+e.room,dash:s,tempos:r});if(g)return g}return null}function*di(e,t,o,a){if(e.prefer=-1,o<1)return;const s=e.at,n={...e.orbit},r=ja(n,o),i=e.faces.length>=2&&e.faces[0]===e.faces[1],l=[...Array(e.env.faces.length).keys()].filter(g=>g!==e.back&&!(i&&g===e.faces[0])).sort((g,m)=>ce(e.seed+3,e.room*97+g)-ce(e.seed+3,e.room*97+m)),c=(Math.floor(a/ee)+1)*ee,{pass:h,side:u}=Ro(e.seed,c/16),y=c%Ao===0,p=()=>{for(let g=0;g<=24;g++){const m=e.env.gaps(Ke(n,(o+1)*g/24).pos);if(m.rods<ro+.04||m.shape<ko)return!1}return!0};for(const[g,m]of[[.03,0],[.05,0],[.05,.12],[.05,.25]]){n.shrink=m;for(const w of l){const v=P(e.env.faces[w].dir,-1),b=k(v,n.a),x=k(v,n.m);if(Math.hypot(b,x)<.35)continue;let E=Math.atan2(x,b)-r;if(E-=2*Math.PI*Math.round(E/(2*Math.PI)),Math.abs(E)>g*o)continue;n.corr=E,n.hold=o;const R=p();if(yield 25,!!R&&(yield*Lo(e.env,Ke(n,o),w,{pass:h,side:u,bpm:t,seed:e.seed+e.room,dash:y}))){e.prefer=w;const M=e.at>s?Math.min(e.at-e.since,o-Ya):-1/0;Object.assign(e.orbit,{corr:n.corr,hold:n.hold,shrink:n.shrink,since:M});return}}}}function mi(e,t,o,a,s,n,r){e.at+=Math.max(0,t);const i=Math.floor(o/16),l=Math.floor(o/ee),c=s?o%Ao:o-l*ee,h=!s&&a!==null&&l>Math.floor(a/ee)&&e.at-e.lastMoveAt>ee/2,u=s||h;u&&(e.job&&(ta(e,1/0),e.orbit.since=-1/0),e.pending=e.at-Math.max(0,c),e.pendingDash=e.pendingDash||s);const y=u||Math.floor(e.at*2)!==Math.floor((e.at-t)*2);if(e.pending!==null&&y&&(s||e.leg===null)){if(e.leg===null)gi(e,u?Math.max(0,c):0,e.at-e.pending,l,r,i,e.pendingDash,u)&&(e.pending=null);else{e.prefer=e.leg.face;const p=Le(ye(e,e.pose,r,i,!0))??Le(ye(e,e.pose,r,i,!0,!0));p&&(e.leg=p,e.legAt=e.at-Math.max(0,c),e.moves.push({at:e.legAt,grid:-1,late:e.at-e.pending,dash:!0,cross:Mo(p,e.legAt)})),e.pending=null}e.pending===null&&(e.pendingDash=!1)}if(e.leg&&e.at-e.legAt>=e.leg.beats){const p=e.leg;e.faces.unshift(p.face),e.back=e.env.faces[p.face].partner,e.orbit=Eo(p.arrive,ts(n),e.seed+31*e.room),e.since=e.legAt+p.beats,e.room++,e.leg=null;const g=ee-p.beats;e.job=os(e,r,g,g,o)}return ta(e,Math.max(li,ci*t)),e.pose=e.leg?io(e.leg,(e.at-e.legAt)/e.leg.beats):Ke(e.orbit,e.at-e.since),e.pose}function gi(e,t,o,a,s,n,r,i){const l=Ke(e.orbit,e.at-e.since),c=e.ahead.find(y=>y.dash===r&&y.block===n&&s>y.tempos.over&&s<=y.tempos.upTo&&Math.abs(e.at-e.since-y.until)<fi);let u=(c?Le(Lo(e.env,l,c.face,{...Ro(e.seed,n),bpm:s,seed:e.seed+e.room,dash:r,via:c.via})):null)??Le(ye(e,l,s,n,r))??Le(ye(e,l,s,n,r,!0));return!u&&r&&i&&(r=!1,u=Le(ye(e,l,s,n,!1))??Le(ye(e,l,s,n,!1,!0))),u?(e.leg=u,e.legAt=e.at-t,e.lastMoveAt=e.at,e.moves.push({at:e.legAt,grid:a,late:Math.max(0,o),dash:r,cross:Mo(u,e.legAt)}),!0):!1}const Jt=e=>jn.find(t=>t.id===e),oa={fanBeat:2,streak:.28},ve=[{key:"1",name:"Poincaré dodecahedral space (the Poincaré homology sphere) · spherical, 120 rooms",plain:"Poincaré space, a 12-sided room",space:Jt("poincare"),fog:.3,reach:6},{key:"2",name:"Seifert–Weber space · hyperbolic, a 3/10 turn",plain:"Seifert–Weber space, a 12-sided room",space:Jt("seifert-weber"),fog:.18,reach:4},{key:"3",name:"Rhombic dodecahedral space · flat",plain:"Rhombic space, a diamond-walled room",flat:tr,reach:9,gemDecay:.15,webFog:.5},{key:"4",name:"Third-turn space · flat, a hexagonal prism, floor to ceiling with a third turn",plain:"Third-turn space, a six-sided room",flat:rr,reach:2,...oa},{key:"5",name:"Half-turn space · flat, a cube, floor to ceiling with a half turn",plain:"Half-turn space, a cube room",flat:nr,reach:2,...oa},{key:"6",name:"Mirrored dodecahedron · hyperbolic, every wall a mirror",plain:"Mirrored dodecahedron",space:Jt("mirrored"),fog:.22,reach:4},{key:"7",name:"Truncated octahedral space · flat",plain:"Truncated octahedral space, 14 sides",flat:or,reach:3}],pi=[0,1/256,1/128,1/64,1/27],wi=[0,1/48,1/24,1/12,1/6];function as(){return{pos:[.9,.35,-.9],yaw:-.5,pitch:-.12}}function yi(e){return{...Ks(e,B),choice:ve.find(t=>t.key===e.get("space"))??ve[1],cam:as(),frame:Ma,own:B.map(()=>0),ownBlend:Na.map(()=>1),named:[...e.keys()].filter(t=>t.startsWith("k.")).map(t=>t.slice(2)),rodSteady:e.get("k.rodsteady")!=="0",roll:0,switchTo:null,apart:0,gemPrev:Ua,rodPrev:Wa,facesPrev:[],faceTurns:[],neonLeft:0,fanFrom:null,fanSince:-1/0,elapsed:0,laps:e.has("deep")?Qr:Math.min(2,Math.max(1,Number(e.get("laps")??1)||2)),deep:e.has("deep"),lookWander:$r(e),lookWanderOn:Qo(e),lookWanderBlend:Qo(e)?1:0,clock:0,walker:null,walkFor:"",walk:null,pending:null}}let f;function bi(e){if(f=yi(e),f.fading.push(()=>{f.gemPrev=cs(),f.rodPrev=ls(),f.facesPrev=fs(),f.faceTurns=[]}),$s(f),e.has("neon")){const t=f.knobs[Te("neon")];t.set=t.now=Hn(e.get("neon"))/ie.length}f.gemPrev=hs(),f.rodPrev=is(),qa(f,1/0),_o()}function _o(){const e=f.choice.space;if(!e)return;let t=wo(Ma,-.5,-.12);t=se(t,"forward",-e.inradius*.85,e.k),t=se(t,"up",e.inradius*.2,e.k),f.frame=dt(t,e.k)}const Fe=e=>xa(B[Te(e)],Z(e)+f.own[Te(e)]),vi=()=>Un(f.knobs).map((e,t)=>f.own[t]?xa(B[t],e+f.own[t]):e),ss=()=>Z("lag"),xi=()=>Z("hueShift"),ns=()=>{const e=Z("neon")%ie.length,t=Math.floor(e);return ka(ie[t].look,ie[(t+1)%ie.length].look,e-t)},rs=()=>{const e=pa(f.level);return Wr(ns(),f.lookWander,f.drift+f.ahead,Math.max(f.lookWanderBlend,e.wanderBlend),e.wanderReach)},is=()=>Rt.given?Kr(Rt.given.stops):Wa,hs=()=>Rt.given?Ga(Rt.given.stops):Ua,ls=()=>f.rodPrev+(is()-f.rodPrev)*f.palFade,cs=()=>f.gemPrev+(hs()-f.gemPrev)*f.palFade,aa=()=>Zr(Xs(Xr)),fs=()=>f.palFade<1&&f.facesPrev.length?gn(f.facesPrev,aa(),f.palFade,f.faceTurns):aa(),sa=new Map,na=e=>sa.get(e)??sa.set(e,zr(e)).get(e),eo=(e,t)=>[k(e[0],t),k(e[1],t),k(e[2],t)];function ki(e){const t=bo(e),o=(a,s)=>e.faces.every((n,r)=>r===s||n.dist-k(n.normal,a)>=0);return{faces:e.faces.map((a,s)=>({dir:a.normal,half:a.dist,partner:s^1})),through:(a,s)=>e.faces[s].dist-k(e.faces[s].normal,a)<0&&o(a,s),hit:(a,s)=>{const n=k(e.faces[a].normal,s);return n>.05?e.faces[a].dist/n:null},gaps:a=>{let s=1/0,n=1/0;for(let r=0;r<t.length;r++){const i=t[r],l=a[0]-i.a[0],c=a[1]-i.a[1],h=a[2]-i.a[2],u=Math.min(i.len,Math.max(0,l*i.w[0]+c*i.w[1]+h*i.w[2])),y=l-i.w[0]*u,p=c-i.w[1]*u,g=h-i.w[2]*u;if(y*y+p*p+g*g>n)continue;const m=Math.hypot(y,p,g);m<s&&(s=m,n=m*m*(1+1e-9))}return{shape:Math.hypot(a[0],a[1],a[2])-Xa(),rods:s}},glue:(a,s)=>{const n=e.faces[a],r=qt(n);return{pos:eo(r,Ai(s.pos,n.normal,-2*n.dist)),look:eo(r,s.look),up:eo(r,s.up),hand:s.hand}}}}const Ai=(e,t,o)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o];function us(e){const t=C(Oe(Math.abs(e[1])<.9?[0,1,0]:[1,0,0],e));return[t,Oe(e,t)]}function Ei(e,t,o){const a=Math.hypot(...e),s=C(e),[n,r]=us(s);return{f:se({right:[...n,0],up:[...r,0],forward:[...s,0],pos:Ve},"forward",a*o,t),dir:s,b1:n,b2:r}}const to=(e,t)=>{const[o,a,s]=[k(t,e.dir),k(t,e.b1),k(t,e.b2)];return[0,1,2,3].map(n=>o*e.f.forward[n]+a*e.f.right[n]+s*e.f.up[n])};function ds(e,t,o,a,s,n=1){const r=Ei(e,a,s),i=to(r,t),l=to(r,o),c=to(r,P(Oe(o,t),n));return{pos:r.f.pos,right:c,up:l,forward:i}}function Si(e,t,o){const a=e.pos[3],s=t===1?Math.acos(Math.min(1,a)):Math.acosh(Math.max(1,a)),n=C([e.pos[0],e.pos[1],e.pos[2]]),[r,i]=us(n),l=[n[0]*lt(s,t),n[1]*lt(s,t),n[2]*lt(s,t),-t*ho(s,t)],c=p=>{const g=oe(p,l,t);return[0,1,2].map(m=>g*n[m]+k(p.slice(0,3),r)*r[m]+k(p.slice(0,3),i)*i[m])},h=c(e.forward),u=c(e.up),y=k(c(e.right),Oe(u,h))<0?-1:1;return{pos:P(n,s/o),look:h,up:u,hand:y}}const lt=me,ho=ae;function Mi(e){const t=e.k,o=e.inradius/De,a=yo(e),s=r=>{const i=Math.hypot(r[0],r[1],r[2]),l=1/(i||1),c=ho(i*o,t);return[r[0]*l*c,r[1]*l*c,r[2]*l*c,lt(i*o,t)]},n=r=>C([-e.faces[r].normal[0],-e.faces[r].normal[1],-e.faces[r].normal[2]]);return{faces:e.faces.map((r,i)=>({dir:n(i),half:De,partner:r.partner})),through:(r,i)=>{const l=s(r);return e.faces.every((c,h)=>h===i?oe(l,c.normal,t)<0:oe(l,c.normal,t)>=0)},hit:(r,i)=>{const l=e.faces[r].normal,c=y=>oe(s(P(i,y)),l,t);let h=0,u=6*De;if(c(u)>=0)return null;for(let y=0;y<40;y++){const p=(h+u)/2;c(p)>=0?h=p:u=p}return h},gaps:r=>{let i=s(r);Math.hypot(r[0],r[1],r[2])*o>e.inradius-1e-6&&(i=U(Sa(e,i),i));const[l,c,h,u]=i;let y=1/0,p=NaN;for(let g=0;g<a.length;g++){const m=a[g],w=l*m.a[0]+c*m.a[1]+h*m.a[2]+t*u*m.a[3],v=l*m.u[0]+c*m.u[1]+h*m.u[2]+t*u*m.u[3];if(t===-1){if(w*w-v*v>p*p*(1+1e-9))continue}else if(p>0&&w*w+v*v<p*p-1e-9)continue;const b=t===1?Math.atan2(v,w):Math.atanh(Math.max(-.999999,Math.min(.999999,v/-w))),x=Math.min(m.hi,Math.max(m.lo,b)),E=lt(x,t),R=ho(x,t),M=l*(E*m.a[0]+R*m.u[0])+c*(E*m.a[1]+R*m.u[1])+h*(E*m.a[2]+R*m.u[2])+t*u*(E*m.a[3]+R*m.u[3]),L=(t===1?Math.acos(Math.min(1,Math.max(-1,M))):Math.acosh(Math.max(1,-M)))/o;L<y&&(y=L,p=t===1?M:-M)}return{shape:Nt(Ve,i,t)/o-Xa(),rods:y}},glue:(r,i)=>{const l=ds(i.pos,i.look,i.up,t,o,$a(i)),c=e.faces[r].glue,h={pos:U(c,l.pos),right:U(c,l.right),up:U(c,l.up),forward:U(c,l.forward)};return Si(dt(h,t),t,o)}}}const Ri=.6,Li=e=>{const t=Math.min(1,Math.max(0,(e-.3)/.65));return t*t*(3-2*t)},_i=(e,t,o)=>Math.max(Li(t),e-Math.max(0,o)/Ri);function To(e){const t=it(e[0]),o=e.slice(1).map(it).filter(r=>Math.abs(k(r,t))<.999).sort((r,i)=>Math.abs(k(i,t))-Math.abs(k(r,t)))[0],a=k(o,t),s=it([o[0]-a*t[0],o[1]-a*t[1],o[2]-a*t[2]]);return{right:[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],up:s,ahead:t}}const Ti=(e,t,o)=>e<o&&o<=t;function Oi(e,t){f.choice.space?f.frame=wo(f.frame,e,t):(f.cam.yaw+=e,f.cam.pitch=Math.max(-1.5,Math.min(1.5,f.cam.pitch+t)))}function zi(e,t){const o=f.cam;zt()?Pi():f.roll=0;const a=f.fly&&T.size===0&&!zt();a&&!wa.dragging&&(o.yaw+=Math.sin(t*.11)*.12*e,o.pitch+=(Math.sin(t*.07)*.35-o.pitch)*.2*e);const{right:s,forward:n}=vo(o),r=1.4*e,i=(h,u)=>h.forEach((y,p)=>o.pos[p]+=y*u);(T.has("w")||T.has("arrowup"))&&i(n,r),(T.has("s")||T.has("arrowdown"))&&i(n,-r),(T.has("d")||T.has("arrowright"))&&i(s,r),(T.has("a")||T.has("arrowleft"))&&i(s,-r),T.has("space")&&i([0,1,0],r),T.has("shift")&&i([0,1,0],-r),a&&i(n,.45*e);const l=fr(f.choice.flat,o.pos);o.pos=l.pos;const c=ur(l.turn);o.yaw+=c}const zt=()=>f.fly&&!f.hands,ra=()=>{const e=f.choice.key;if(f.walker&&f.walkFor===e)return f.walker;const t=f.choice,o=t.space?Mi(t.space):ki(t.flat),a=o.faces[0],s={pos:[-a.dir[0]*1.45,-a.dir[1]*1.45+.3,-a.dir[2]*1.45],look:a.dir,up:[0,1,0]};return f.walkFor=e,f.walker=ui(o,1+Math.floor(Zs.next()*1e6),s),f.walker};function Fi(e){const t=f.walk;return f.roll=0,Ra(e,dt(ds(t.pos,t.look,t.up,e.k,e.inradius/De,$a(t)),e.k))}function Pi(){const e=f.walk;f.cam.pos=[...e.pos],f.cam.yaw=Math.atan2(e.look[0],e.look[2]),f.cam.pitch=Math.asin(e.look[1]);const{right:t,up:o}=vo(f.cam);f.roll=Math.atan2(-k(e.up,t),k(e.up,o))}const Ii=.75,Hi=1,Ci=.6;function ms(e){const t=c=>c.c[2]/(Math.hypot(...c.c)||1),o=c=>c.c.map(h=>h/(Math.hypot(...c.c)||1)*c.dist),a=c=>c.reduce((h,u)=>t(u)-.05*u.dist>t(h)-.05*h.dist?u:h),s=f.fanFrom,n=c=>Math.hypot(...o(c).map((h,u)=>h-s[u]));let r=s&&e.reduce((c,h)=>n(h)<n(c)?h:c);r&&n(r)>Hi&&(r=null);let i=r&&t(r)>Ii?r:a(e);r&&i!==r&&t(i)<t(r)+.1&&(i=r),s&&i!==r&&(f.fanSince=f.elapsed),f.fanFrom=o(i);const l=Math.min(1,Math.max(0,(f.elapsed-f.fanSince)/Ci));return{...i,shown:l*l*(3-2*l)}}function Ni(e,t,o,a){const s=To(a.axes),n=[o.right,o.up,t.forward],r=(c,h)=>oe(c,h,e.k),i=2*e.inradius,l=c=>{const h=Math.hypot(...c)?i:0,u=[...c.map(g=>g*ae(h,e.k)),me(h,e.k)],y=[...c.map(g=>g*me(h,e.k)),-e.k*ae(h,e.k)],p=g=>[...g,0].map((m,w)=>m+k(g,c)*(y[w]-(c[w]??0)));return{c:n.map(g=>r(u,g)),m:[s.right,s.up,s.ahead].flatMap(g=>n.map(m=>r(p(g),m))),dist:Nt(u,t.pos,e.k)/(e.inradius/Math.SQRT2)}};return ms([[0,0,0],...a.axes.flatMap(c=>[c,c.map(h=>-h)])].map(l))}function qi(e,t,o,a){const s=To(o.axes),n=[t.right,t.up,e.forward],r=l=>{const c=l.map((h,u)=>h-a[u]);return{c:n.map(h=>k(c,h)),m:[s.right,s.up,s.ahead].flatMap(h=>n.map(u=>k(h,u))),dist:Math.hypot(...c)}},i=o.axes.flatMap((l,c)=>[1,-1].map(h=>l.map(u=>u*h*2*o.halves[c])));return ms([[0,0,0],...i].map(r))}const gs=(e,t)=>{const o=Math.cos(f.roll),a=Math.sin(f.roll);return{right:e.map((s,n)=>s*o+t[n]*a),up:t.map((s,n)=>s*o-e[n]*a)}};let oo=null;function Bi(e,t,o){if(zt()){f.frame=Fi(e);return}f.roll=0;let a=f.frame;const s=e.inradius/Math.SQRT2;f.fly&&T.size===0&&!wa.dragging&&(a=wo(a,Math.sin(o*.11)*.12*t,Math.sin(o*.07)*.06*t));const n=1.4*s*t;(T.has("w")||T.has("arrowup"))&&(a=se(a,"forward",n,e.k)),(T.has("s")||T.has("arrowdown"))&&(a=se(a,"forward",-n,e.k)),(T.has("d")||T.has("arrowright"))&&(a=se(a,"right",n,e.k)),(T.has("a")||T.has("arrowleft"))&&(a=se(a,"right",-n,e.k)),T.has("space")&&(a=se(a,"up",n,e.k)),T.has("shift")&&(a=se(a,"up",-n,e.k)),f.fly&&T.size===0&&(a=se(a,"forward",.45*s*t,e.k)),!(a===f.frame&&a===oo)&&(oo=Ra(e,dt(a,e.k)),f.frame=oo)}function Oo(e){const t=f.pending;if(!t||!e.view(t))return;f.pending=null;const o=f.choice.space;f.choice=t,t.space&&t.space!==o&&_o()}function Di(e){f.switchTo??=ve[Vs(ve.indexOf(f.choice),ve.length)],e.view(f.switchTo)}function Gi(e){if(!f.switchTo||!e.view(f.switchTo))return!1;const t=f.choice.key;return f.pending=f.switchTo,f.switchTo=null,Oo(e),console.log(`drive: switch ${t}->${f.choice.key} at beat ${f.beats.toFixed(2)}`),!0}const ps=`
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
`,Ue=12,Ui=`#version 300 es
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
uniform vec4 uNormal[${Ue}];
uniform mat4 uGlue[${Ue}];
const int MAX_LINES = ${J}; // a pillar an axis
uniform vec4 uLineA[MAX_LINES]; // a point on it
uniform vec4 uLineU[MAX_LINES]; // the unit direction along it there
uniform vec4 uLineR[MAX_LINES]; // from lo to hi along it (from a), and its axis
uniform vec3 uLineMap0[MAX_LINES], uLineMap1[MAX_LINES]; // its ends in the room's map, in room units
uniform int uLines;
out vec4 outColour;
${Ca}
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
float footOf(float t) { return max(2. / (K_LENS * uRes.y) * abs(Sin(t)) / uSize, 1e-5); }
vec3 chartOf(vec4 p) { return mapOf(p) / uSize; }
vec4 aheadOf(vec4 p, vec4 d, float s) { return Cos(s * uSize) * p + Sin(s * uSize) * d; }
// the room's things (contents.ts), in room units: the flat room's size, scaled down to this room
vec2 thingsOf(vec3 q) {
  vec2 h = contentsOf(q / uSize);
  // the gem is measured in the room's map, which is only nearly flat: step a little short
  return vec2(h.x * uSize * .85, h.y);
}
#define REACH ${Ia.toFixed(2)} // the gem lies within this many uSizes of O

// ---- the room's lines, met whole ----
// how much of the neon shows at ray distance t: it fades sooner than the rest, since far off so many lines would
// only be a tangle
// Past the fifth wall or so the rooms are a web so fine that it only shimmers, and they were the dearest part of the
// frame (13 of 31 ms at 2560x1440, space 5): the light fades to nothing over the last two of WALLS_END walls crossed,
// and the ray stops there. Curved rooms only.
const float WALLS_END = 6., WALLS_FADE = 2.;
float gWallFade = 1.; // 1 up to WALLS_END - WALLS_FADE walls crossed, then down to 0 at WALLS_END
float neonFade(float t) { return fadeOf(t) * exp(-t * uFog * .4 / .3 * hazeFog()) * gWallFade * webGain(t / uSize) * webLayer(t / uSize); }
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
  float pixel = 2. / (K_LENS * uRes.y);
  return pixel * abs(Sin(t));
}
void startRay(vec2 uv, out vec4 p, out vec4 d) {
  p = uCam[3];
  d = uCam[0] * uv.x + uCam[1] * uv.y + uCam[2] * K_LENS;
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
    for (int f = 0; f < ${Ue}; f++) {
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
    ball = ${S(_a)} + hit;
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
${ps}
`;bi(_e);const St=14,Wi=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uJitter;    // where in the pixel the ray goes, -.5 to .5 (the offline renderer's antialiasing; live 0)
uniform vec3 uPos;
uniform mat3 uView;    // right, up, forward
uniform float uTime;
out vec4 outColour;
${Ca}
#define REACH ${Ia.toFixed(2)} // the gem lies within this of the room's centre
#define STEPS 220
uniform float uReach;  // how far the ray looks: the room's own reach in rooms away (state.ts, CHOICES), in room units
uniform float uHalf;   // half a room across: the view dims into the dark over the last half room
#define FAR_NEON uReach
#define GEM_SKIP .85 // a room whose centre a ray passes by farther than this holds none of the gem (its reach, with the bass)

float footOf(float t) { return max(2. / (K_LENS * uRes.y) * t, 1e-5); }

// The room's faces: each is n·x = d (n outward), and its opposite is face ^ 1. What crosses a face comes back in
// through its opposite, moved by −2d·n and turned by the face's glue (in the turn spaces, the floor and ceiling's).
const int MAX_FACES = ${St};
uniform vec4 uFace[MAX_FACES]; // n, d
uniform mat3 uTurn[MAX_FACES]; // the turn a face's glue gives what crosses it
uniform float uTurned;         // 1 when any face's glue turns

// ---- the room's lines, met whole ----
const int MAX_SEGS = ${J}; // a pillar an axis
uniform vec4 uSegA[MAX_SEGS]; // where it starts, and its axis
uniform vec4 uSegB[MAX_SEGS]; // its direction, and its length
uniform int uSegs;
#define NEON_FOG (.4 * uWebFog) // the neon fades sooner than the rest: far off, so many lines would only be a tangle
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
  d = vec4(normalize(uView * vec3(uv, K_LENS)), 0.);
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
bool beginStep(float t, float walls) {
  gFoot = 2. / (K_LENS * uRes.y) * t; // a pixel's width there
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
${ps}
`,Xe=new Map,$i={flat:Wi,curved:Ui};function Ft(e){let t=Xe.get(e);if(!t){const o=Pr($i[e],ya);t=Object.assign(An(f.deep?jr(o,e):o),{fragment:e}),Xe.set(e,t)}return t}const ws=()=>f.choice.space?"curved":"flat";kn(-1);const Pt=new Set,Mt={texture:d.createTexture(),frame:d.createFramebuffer()};{d.bindTexture(d.TEXTURE_2D,Mt.texture);const[e,t]=ya?[d.RGBA16F,d.HALF_FLOAT]:[d.RGBA8,d.UNSIGNED_BYTE];d.texImage2D(d.TEXTURE_2D,0,e,4,4,0,d.RGBA,t,null),d.bindFramebuffer(d.FRAMEBUFFER,Mt.frame),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,Mt.texture,0),d.bindFramebuffer(d.FRAMEBUFFER,null)}const lo=e=>e.ready()&&Pt.has(e),Ki=e=>lo(Ft(e.space?"curved":"flat"));function Xi(e){for(const t of[e,...Xe.values()])if(!(Pt.has(t)||!t.ready())){d.bindFramebuffer(d.FRAMEBUFFER,Mt.frame),d.viewport(0,0,4,4),d.useProgram(t.program),d.drawArrays(d.TRIANGLES,0,3),Pt.add(t),_n();return}}let rt=null,ys=1/0;const Zi=Ln();let bs=0;const Vi=(e,t)=>bs=Zi(t,ys);let vs=!1;function Yi(){vs=!0;const t=ws()==="flat"?"curved":"flat";Ft(t)}const Bt=document.createElement("div"),Qi="position:fixed;right:14px;bottom:12px;font:12px sans-serif;color:#8cf;opacity:.8;pointer-events:none";Bt.style.cssText=Qi;Bt.textContent="building the lights…";document.body.append(Bt);function ji(e){const t=ws(),o=Ft(t),a=Xt?["flat","curved"].map(l=>Ft(l)):[];Xi(o);let s=null;if(lo(o)&&a.every(lo)){if(rt===null){const l=(1-f.beats%1)%1*(6e4/At);ys=e+l}rt=s=o,!vs&&!Sn&&Mn&&Yi()}const n=!s&&rt!==null,r=Xt&&rt===null,i=Xt&&!s&&(Rn.length>0||[...Xe.values()].some(l=>!l.ready()));return Bt.style.display=r||(n||i)&&!_e.has("clean")?"block":"none",s}const Ji=()=>({revealed:bs===1,shown:[...Xe.entries()].find(([,e])=>e===rt)?.[0]??null,programs:[...Xe.entries()].map(([e,t])=>[e,En.get(t)?.(),Pt.has(t)])}),ia=[go.id,ut.id,Ct.id,...Object.values(Aa).flat()];function ha(e,t){const o=co.get(e);co.set(e,t.find(a=>a>o+1e-6)??t[0]),It.showKnobs()}const xs={view:Ki},{controls:co,page:It,restore:eh}=Ys({name:"manifolds",knobs:B,state:()=>f.knobs,panel:Gn,folded:Qs("more",Aa),macros:[go,ut,Ct],namedBy:{neon:["neon"]},atOnce:{address:_e,ids:[...ia,...Zt]},saved:{address:_e,ids:[...ia,...Zt,"exposure"]},colorMore:Zt,key:e=>{const t=ve.find(o=>o.key===e);if(t)f.switchTo=null,f.pending=t,Oo(xs);else if(e==="t")ha("lag",pi);else if(e==="u")ha("hueShift",wi);else if(e==="g")f.lookWanderOn=!f.lookWanderOn;else return!1;return!0},look:Oi,help:()=>({title:`Manifolds · <span title="${f.choice.name}">${f.choice.plain}</span>`,first:"1 to 7 change the room",after:" · T echo delay · U echo color",wander:`look wander ${f.lookWanderOn?"off":"on"}`})}),la=_e.get("spaces")?.split(",");function th(e){f.choice=ve.find(t=>t.key===e),f.cam=as(),_o(),f.knobs=js(B,pn(B),_e),Object.assign(f,{fly:!1,wander:!1,clock:0,hands:!1}),It.buildKnobs(),It.show()}const oh=sn(ve.filter(e=>!la||la.includes(e.key)).map(e=>({key:e.key,name:e.name})),th),ks=()=>f.choice.reach*(f.deep?Yr:1),As=e=>(e%ht+ht)%ht,ah=10,sh=e=>{const t=Math.min(1,e%16/2);return Math.floor(e/16)+t*t*(3-2*t)},te=(e,t)=>e.concat(new Array(t-e.length).fill(0));function nh(e,t){const o=Dn(rs(),e,t);for(const a of["halo","web"])o[4*xe.findIndex(s=>s.id===a)]*=Z(a);return o}const rh=e=>{const t=Fe("apart");return t+(1-t)*Math.min(1,e)};function Es(e,t){const o=To(e.axes),a=Ce()?Math.min(1,$t()):0,s=st(),n=He.feel,r=pa(f.level),i=rn(f),l=Ce()?Go(n,s,f.show.tension):Go({bass:.4+.6*f.show.kick,mid:.5+.5*i.build,high:.5+.5*i.spark,alive:1},f.level,f.show.tension),c=Er*f.level*Rr(f.show.beat%1*60/f.show.bpm);return{uGemDecay:A("float",(f.choice.gemDecay??.3)*Z("lost")),uWebFog:A("float",(f.choice.webFog??1)*Z("fog")),uRodSteady:A("float",f.rodSteady?1:0),uJitter:A("vec2",...t),uLag:A("float",ss()*ht/$o),uHue:A("float",(xi()+r.hueDepth)/$o),uKnob:N("float",vi()),uRig:A("mat3",...o.right,...o.up,...o.ahead),uPal:N("vec3",vn(en(),r.spread)),uPalPhase:A("float",(f.drift+ah*sh(f.drift))/bn+Uo*f.travel+c),uHues:N("vec3",wn(yn(fs()),f.warm)),uGemPos:A("float",cs()+.5*Uo*f.travel),uRodPos:A("float",ls()),uShow:A("vec3",f.show.beat,f.show.bpm,f.show.tension),uSlow:A("vec2",f.drift%Lt,ba()),uBeat:A("float",Lr(qo())),uGemTurn:A("float",pr*f.travel%Lt),uApart:A("float",rh(f.apart+Math.max(.45*i.shape,.35*i.surge))),uHear:A("vec4",Math.max(Math.min(1,n.bass*$t())*s,i.wide,i.surge),Math.max(Math.min(1,n.high*$t())*s,i.spark),1-(1-n.alive)*a,qo()),uNeon:N("vec4",nh(l,Bn(He.sections.mood.density,s))),uAxis:N("vec4",Array.from({length:J},(h,u)=>e.axes[u]?[...e.axes[u],e.halves[u]]:[0,0,0,0]).flat())}}const ca=new Map;function ih(e){let t=ca.get(e);if(!t){const o=bo(e).filter(a=>a.axis>=0);t={a:te(o.flatMap(a=>[...a.a,a.axis]),4*J),b:te(o.flatMap(a=>[...a.w,a.len]),4*J),n:o.length},ca.set(e,t)}return t}function hh(e,t){const o=vo(f.cam),a=gs(o.right,o.up),s=qi(o,a,na(f.choice.flat),f.cam.pos),n=f.choice.flat,r=Math.min(...n.faces.map(l=>l.dist)),i=ih(n);return{uniforms:{uRes:A("vec2",e.width,e.height),uPos:A("vec3",...f.cam.pos),uView:A("mat3",...a.right,...a.up,...o.forward),uTime:A("float",As(f.clock)),uReach:A("float",(ks()+.5)*2*r),uHalf:A("float",r),uFaces:A("int",Math.min(n.faces.length,St)),uFace:N("vec4",te(n.faces.flatMap(l=>[...l.normal,l.dist]),4*St)),uSegA:N("vec4",i.a),uSegB:N("vec4",i.b),uSegs:A("int",i.n),uTurn:N("mat3",te(n.faces.flatMap(l=>{const c=qt(l);return[0,1,2].flatMap(h=>[c[0][h],c[1][h],c[2][h]])}),9*St)),uTurned:A("float",n.faces.some(l=>l.screw)?1:0),...Es(na(n),t)},hero:s}}function lh(e,t,o){const a=f.frame,s=gs(a.right,a.up),n=Ni(e,a,s,Ko),r=e.k>0?f.laps:1,i=2*e.inradius,l=ch(e);return{uniforms:{uRes:A("vec2",t.width,t.height),uCam:A("mat4",...s.right,...s.up,...a.forward,...a.pos),uTime:A("float",As(f.clock)),uK:A("float",e.k),uSize:A("float",e.inradius/Math.SQRT2),uFog:A("float",(f.choice.fog??.25)*Z("fog")/r),uFar:A("float",Math.min(e.k>0?er(e)/2*r:9,(ks()+.5)*i)),uHalf:A("float",e.inradius),uFaces:A("int",Math.min(e.faces.length,Ue)),uNormal:N("vec4",te(e.faces.flatMap(c=>c.normal),4*Ue)),uGlue:N("mat4",te(e.faces.flatMap(c=>c.glue),16*Ue)),uLineA:N("vec4",l.a),uLineU:N("vec4",l.u),uLineR:N("vec4",l.r),uLineMap0:N("vec3",l.map0),uLineMap1:N("vec3",l.map1),uLines:A("int",l.n),...Es(Ko,o)},hero:n}}const fa=new Map;function ch(e){let t=fa.get(e);if(!t){const o=yo(e).filter(n=>n.axis>=0),a=e.inradius/Math.SQRT2,s=(n,r)=>{const i=[0,1,2,3].map(h=>me(r,e.k)*n.a[h]+ae(r,e.k)*n.u[h]),l=Nt(i,Ve,e.k)/a,c=Math.hypot(i[0],i[1],i[2]);return c>1e-12?[i[0],i[1],i[2]].map(h=>h/c*l):[0,0,0]};t={a:te(o.flatMap(n=>n.a),4*J),u:te(o.flatMap(n=>n.u),4*J),r:te(o.flatMap(n=>[n.lo,n.hi,n.axis,0]),4*J),map0:te(o.flatMap(n=>s(n,n.lo)),3*J),map1:te(o.flatMap(n=>s(n,n.hi)),3*J),n:o.length},fa.set(e,t)}return t}function Ss(e,t,o=[0,0]){return e.choice.space?lh(e.choice.space,t,o):hh(t,o)}function fh(e,t){const{look:o,extra:a,m:s}=nn(e);return{look:{...o,bloom:o.bloom*Z("glare")},extra:{...a,kick:a.kick*Wo(e.level),drop:a.drop*Wo(e.level),flash:0,streak:Mr(e.level,e.choice.streak)*(1+yr*He.feel.high*st()),fanBeat:e.choice.fanBeat??a.fanBeat,hero:t&&{...t,lens:Fe("lens")},show:[e.drift%Lt-(ss()-B[Te("lag")].init)*ht*e.show.bpm*ba()/60+He.sweep*st(),Math.min(1,e.show.tension+.7*He.feel.mid*st()+.7*s.surge),Js(e.drift%Lt),Z("lasers")*(t?.shown??1)*(1+vr*He.feel.mid*st()+xr*s.surge)]}}}const be=3.5,Ms=.08,fo=.018,Rs=.85,Ls=.32,uh=`#version 300 es
uniform mat4 uEye;       // a point of the room's map to the eye's right, up, forward, and its cosine of the distance
uniform vec2 uRes;
uniform float uRadius;   // the bar's radius, in the space's units
uniform float uLens;     // the room programs' focal length (knobs.ts, lens)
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
  float least = max(1., uRes.y / 1080.) * 2. * depth / (uLens * uRes.y);
  float core = min(max(real, least), WIDEST_AT * depth);
  vThin = sqrt(min(1., real / core));
  vec3 p = c.xyz + n * side * core * HALO_AT;
  // the focal length of the room programs' startRay. A bar wholly behind the eye has no length left, and p.z < 0 drops it
  gl_Position = vec4(uLens * p.x * uRes.y / uRes.x, uLens * p.y, 0., p.z);
  vEye = c;
  vAcross = side;
  vAlong = at * aLength;
}`.replaceAll("NEAR_AT",Ms.toFixed(3)).replaceAll("WIDEST_AT",fo.toFixed(3)).replaceAll("HALO_AT",be.toFixed(1)),dh=`#version 300 es
precision highp float;
uniform vec3 uPal[${Ne}];${ma}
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
  float x = abs(fract((uAt - rooms * .15 - vAlong * uAlongHue) * .5) * 2. - 1.) * float(${Ne-1});
  int i = min(int(x), ${Ne-2});
  vec3 hue = mix(uPal[i], uPal[i + 1], x - float(i));
  float v = abs(vAcross);
  // as the real rods look: a glass body with a bright seam down its middle, in a soft glow
  float body = 1. - smoothstep(.7 / HALO_AT, 1.2 / HALO_AT, v);
  float seam = 1. - smoothstep(.15 / HALO_AT, .6 / HALO_AT, v);
  float glow = (1. - v) * (1. - v);
  float packet = uPacket.y * exp(-24. * (vAlong - uPacket.x) * (vAlong - uPacket.x));
  vec3 c = hue * (.5 * body + .3 * glow + packet * (body + glow)) + mix(hue, vec3(1), .5) * .6 * seam;
  c = min(c * exp(-${Ls} * rooms) * vThin * ${Rs}, 1.) * uShow;
  c = warmDark(c);
  outColour = vec4(c, max(c.r, max(c.g, c.b)));
}`.replaceAll("HALO_AT",be.toFixed(1)),Ht=3,_s=1,mh=.009,zo=9;function gh(e,t){const o=Math.hypot(...t),a=o*e.inradius/Math.SQRT2,s=o>1e-9?ae(a,e.k)/o:0;return[t[0]*s,t[1]*s,t[2]*s,me(a,e.k)]}function ph(e){const t=yo(e).filter(l=>l.axis>=0),o=e.faces.map(l=>Ea(l.glue,e.k)),a=e.inradius/Math.SQRT2,s=[],n=[],r=new Set;let i=[Ye];for(let l=0;l<=Ht;l++){const c=[];for(const h of i){const u=U(h,Ve),y=u.map(p=>p.toFixed(3)).join();if(!r.has(y)){r.add(y),l<=_s&&n.push({place:p=>U(h,gh(e,p)),near:l});for(const p of t)for(const g of[p.lo,p.hi]){const m=p.a.map((w,v)=>me(g,e.k)*w+ae(g,e.k)*p.u[v]);s.push(...u,...U(h,m),Math.abs(g)/a)}l<Ht&&c.push(...o.map(p=>po(h,p)))}}i=c}return{bars:s,rooms:n}}function wh(e){const t=bo(e).filter(h=>h.axis>=0),o=(h,u)=>[k(h[0],u),k(h[1],u),k(h[2],u)],a=h=>[0,1,2].map(u=>[h[0][u],h[1][u],h[2][u]]),s=(h,u)=>o(h.turn,u).map((y,p)=>y+h.at[p]),n=e.faces.map(h=>({turn:a(qt(h)),at:h.normal.map(u=>2*h.dist*u)})),r=[],i=[],l=new Set;let c=[{turn:[[1,0,0],[0,1,0],[0,0,1]],at:[0,0,0]}];for(let h=0;h<=Ht;h++){const u=[];for(const y of c){const p=y.at.map(g=>g.toFixed(3)).join();if(!l.has(p)){l.add(p),h<=_s&&i.push({place:g=>[...s(y,g),1],near:h});for(const g of t)for(const m of[0,g.len])r.push(...y.at,1,...s(y,g.a.map((w,v)=>w+m*g.w[v])),1,Math.abs(m-g.len/2));h<Ht&&u.push(...n.map(g=>({turn:a(a(g.turn).map(m=>o(y.turn,m))),at:s(y,g.at)})))}}c=u}return{bars:r,rooms:i}}function yh(e,t,o,a){const s=(e%re+re)%re,n=(m,w,v)=>{const b=Math.min(1,Math.max(0,(v-m)/(w-m)));return b*b*(3-2*b)},r=Math.min(1,Math.max(0,n(8,16,s)-n(40,48,s)+Fe("form"))),i=[1+(qe-1)*n(.5,1,r),qe-(qe-1)*n(0,.5,r)],l=[0,1,2,3].map(m=>[0,1,2,3].map(w=>+(m===w))),c=[[0,3,2*Math.PI*Be.xw*t/re],[1,3,2*Math.PI*Be.yw*t/re+.5],[2,3,Ot.zw],[0,2,Ot.xz]];for(const[m,w,v]of c)for(const b of l){const[x,E]=[b[m],b[w]];b[m]=Math.cos(v)*x-Math.sin(v)*E,b[w]=Math.sin(v)*x+Math.cos(v)*E}const h=Fa.map(m=>[0,1,2].map(w=>m.reduce((v,b,x)=>v+b*l[x][w],0))),u=h.map(m=>Math.max(Math.hypot(...m),.001)),y=Math.max(...u),p=h.flatMap((m,w)=>{const v=m.map(x=>x/u[w]),b=(Math.min((w<12?i[0]:i[1])/u[w]*y,12)+.5*a)*o;return[1,-1].map(x=>({normal:v.map(E=>E*x),out:b}))}),g=[];for(let m=0;m<p.length;m++)for(let w=m+1;w<p.length;w++){const[v,b]=[p[m],p[w]],x=k(v.normal,b.normal);if(1-x*x<1e-6)continue;const[E,R]=[(v.out-b.out*x)/(1-x*x),(b.out-v.out*x)/(1-x*x)],M=v.normal.map((z,I)=>E*z+R*b.normal[I]),[L,q]=[v.normal,b.normal],V=[L[1]*q[2]-L[2]*q[1],L[2]*q[0]-L[0]*q[2],L[0]*q[1]-L[1]*q[0]],O=Math.hypot(...V),G=V.map(z=>z/O);let[Y,$]=[-9,9];for(let z=0;z<p.length&&Y<$;z++){if(z===m||z===w)continue;const I=k(p[z].normal,G),F=p[z].out-k(p[z].normal,M);Math.abs(I)<1e-9?F<-1e-9&&($=Y):I>0?$=Math.min($,F/I):Y=Math.max(Y,F/I)}$-Y>.001&&g.push([M.map((z,I)=>z+Y*G[I]),M.map((z,I)=>z+$*G[I])])}return g}function bh(){const e=d.createProgram();for(const[o,a]of[[d.VERTEX_SHADER,uh],[d.FRAGMENT_SHADER,dh]]){const s=d.createShader(o);d.shaderSource(s,a),d.compileShader(s),d.attachShader(e,s),d.deleteShader(s)}d.linkProgram(e);const t=()=>{const o=d.createVertexArray(),a=d.createBuffer();d.bindVertexArray(o),d.bindBuffer(d.ARRAY_BUFFER,a);for(const[s,n,r]of[[0,4,0],[1,4,16],[2,1,32]])d.enableVertexAttribArray(s),d.vertexAttribPointer(s,n,d.FLOAT,!1,4*zo,r),d.vertexAttribDivisor(s,1);return d.bindVertexArray(null),{array:o,buffer:a}};return{program:e,rods:t(),gems:t(),of:null}}let at=bh(),xt=null;function uo(){xt?.of!==f.choice&&(xt={of:f.choice,...f.choice.space?ph(f.choice.space):wh(f.choice.flat)});const{uniforms:e}=Ss(f,nt),t=g=>e[g].value,o=f.choice.space?.k??0,a=f.choice.space?f.choice.space.inradius/Math.SQRT2:1,s=new Float32Array(16);if(f.choice.space){const g=t("uCam");for(let m=0;m<4;m++)for(let w=0;w<4;w++)s[w*4+m]=g[m*4+w]*(w===3?o:1)*(m===3?o:1)}else{const g=t("uView"),m=t("uPos");for(let w=0;w<3;w++){for(let v=0;v<3;v++)s[v*4+w]=g[w*3+v];s[12+w]=-(g[w*3]*m[0]+g[w*3+1]*m[1]+g[w*3+2]*m[2])}s[15]=1}const[n,r]=t("uShow"),[i,l]=t("uSlow"),[c,,h,u]=t("uHear"),y=g=>{const m=1+Pa*Math.sin(2*Math.PI*Be.breathe*g/re);return Fe("size")*(m+Math.max(Ta*f.show.kick*Math.sqrt(u)*h,Oa*c))},p=[];for(const g of xt.rooms){const m=g.place([0,0,0]),w=[0,1,2].map(E=>m.reduce((R,M,L)=>R+s[L*4+E]*M,0)),v=Math.hypot(...w),b=(o>0?Math.asin(Math.min(1,v)):o<0?Math.asinh(v):v)/a,x=i-t("uLag")[0]*b*r*l/60;for(const[E,R]of yh(x,x+t("uGemTurn")[0],y(x),t("uApart")[0]))p.push(...g.place(E),...g.place(R),Math.hypot(R[0]-E[0],R[1]-E[1],R[2]-E[2]))}return{eye:s,k:o,unit:a,pal:t("uPal"),rods:{bars:xt.bars,radius:Fe("thick")*a,at:t("uPalPhase")[0]+t("uRodPos")[0],alongHue:.5,packet:[n%1*2.5,2*u*h]},gems:{bars:p,radius:mh*a,at:t("uGemPos")[0],alongHue:0,packet:[0,0]}}}function vh(e){if(!at)return;const{program:t,rods:o,gems:a}=at;if(e>=1){d.deleteProgram(t);for(const{array:u,buffer:y}of[o,a])d.deleteVertexArray(u),d.deleteBuffer(y);at=null;return}if(!d.getProgramParameter(t,d.LINK_STATUS))return;const{eye:s,k:n,unit:r,pal:i,rods:l,gems:c}=uo();at.of!==f.choice&&(d.bindBuffer(d.ARRAY_BUFFER,o.buffer),d.bufferData(d.ARRAY_BUFFER,new Float32Array(l.bars),d.STATIC_DRAW),at.of=f.choice),d.bindBuffer(d.ARRAY_BUFFER,a.buffer),d.bufferData(d.ARRAY_BUFFER,new Float32Array(c.bars),d.STREAM_DRAW),d.bindFramebuffer(d.FRAMEBUFFER,null),d.viewport(0,0,d.drawingBufferWidth,d.drawingBufferHeight),d.useProgram(t);const h=u=>d.getUniformLocation(t,u);d.uniformMatrix4fv(h("uEye"),!1,s),d.uniform2f(h("uRes"),d.drawingBufferWidth,d.drawingBufferHeight),d.uniform1f(h("uK"),n),d.uniform1f(h("uUnit"),r),d.uniform1f(h("uLens"),Fe("lens")),d.uniform3fv(h("uPal"),i),d.uniform1f(h("uShow"),1-e),d.enable(d.BLEND),d.blendFunc(d.ONE,d.ONE);for(const[u,y]of[[o,l],[a,c]])d.uniform1f(h("uRadius"),y.radius),d.uniform1f(h("uAt"),y.at),d.uniform1f(h("uAlongHue"),y.alongHue),d.uniform2f(h("uPacket"),y.packet[0],y.packet[1]),d.bindVertexArray(u.array),d.drawArraysInstanced(d.TRIANGLES,0,6,y.bars.length/zo);d.disable(d.BLEND),d.bindVertexArray(null)}const Ze=[.107,.27,.6],Ts=32,xh=100,kh=.2,Ah=400,Eh=.75,ct=(e,t,o)=>{const a=Math.min(1,Math.max(0,(o-e)/(t-e)));return a*a*(3-2*a)},Os=Ze.map((e,t)=>{const o=(e+(Ze[t-1]??0))/2;return{body:1-ct(.7/be,1.2/be,o),seam:1-ct(.15/be,.6/be,o),glow:(1-o)*(1-o)}}),Sh=8,zs=.3,ao=e=>Os.reduce((t,o,a)=>t+o[e]*(Ze[a]-(Ze[a-1]??0)),0)/zs,Mh={body:ao("body"),seam:ao("seam"),glow:ao("glow")};function Rh(e,t,o,a,s,n){const{eye:r,k:i,unit:l,pal:c}=o,{bars:h,radius:u,alongHue:y}=a,[p,g]=a.packet,m=Ms*l,w=.8*n,v=Math.max(1,n/1080)/(.8*n),b=[0,0,0,0],x=[0,0,0,0],E=c.length/3-1,R=[0,0,0],M=[0,0,0];for(let L=0;L<h.length;L+=zo){for(let _=0;_<4;_++)b[_]=r[_]*h[L]+r[4+_]*h[L+1]+r[8+_]*h[L+2]+r[12+_]*h[L+3],x[_]=r[_]*h[L+4]+r[4+_]*h[L+5]+r[8+_]*h[L+6]+r[12+_]*h[L+7];const q=b[2]-m,V=x[2]-m;if(q<0&&V<0)continue;const O=q<0?q/(q-V):0,G=V<0?q/(q-V):1,Y=b[0]+(x[0]-b[0])*O,$=b[2]+(x[2]-b[2])*O,z=b[0]+(x[0]-b[0])*G,I=b[2]+(x[2]-b[2])*G,F=b[1]+(x[1]-b[1])*O,fe=b[1]+(x[1]-b[1])*G,[D,ue,Pe,ke]=[w*Y/$,w*F/$,w*z/I,w*fe/I],ge=fo*be*w;if(Math.min(D,Pe)>s/2+ge||Math.max(D,Pe)<-s/2-ge||Math.min(ue,ke)>n/2+ge||Math.max(ue,ke)<-n/2-ge)continue;let Ae=b[1]*x[2]-b[2]*x[1],pe=b[2]*x[0]-b[0]*x[2],mt=b[0]*x[1]-b[1]*x[0];const gt=Math.hypot(Ae,pe,mt);if(gt<=1e-6)continue;[Ae,pe,mt]=[Ae/gt,pe/gt,mt/gt];const Fo=h[L+8];let de=Math.min(8,Math.ceil(Math.hypot(Pe-D,ke-ue)/xh));g>0&&de>1&&(de=Math.max(de,Math.ceil(Fo/kh))),de=Math.max(1,de);const Dt=_=>{const Ee=b[0]+(x[0]-b[0])*_,K=b[1]+(x[1]-b[1])*_,Se=b[2]+(x[2]-b[2])*_,Me=b[3]+(x[3]-b[3])*_,Po=i===0?1:Math.sqrt(Math.abs(Me*Me+i*(Ee*Ee+K*K+Se*Se))),Qe=Math.max(Se,m),je=u*Po,Je=Math.min(Math.max(je,v*Qe),fo*Qe);return{x:Ee,y:K,z:Se,w:Me,half:Je*be,thin:Math.sqrt(Math.min(1,je/Je))}};let Gt=Dt(O);for(let _=1;_<=de;_++){const Ee=Dt(O+(G-O)*_/de),K=Dt(O+(G-O)*(_-.5)/de),Se=(O+(G-O)*(_-.5)/de)*Fo,Me=Math.hypot(K.x,K.y,K.z),Qe=(i>0?Math.atan2(Me,K.w):i<0?Math.atanh(Math.min(Me/K.w,.9999)):Me)/(2.8*l),je=(a.at-Qe*.15-Se*y)*.5,Je=Math.abs((je-Math.floor(je))*2-1)*E,pt=Math.min(Math.floor(Je),E-1);for(let Q=0;Q<3;Q++)R[Q]=c[3*pt+Q]+(c[3*pt+3+Q]-c[3*pt+Q])*(Je-pt);const Ps=Math.exp(-Ls*Qe)*K.thin*Rs,Is=g*Math.exp(-24*(Se-p)**2),et=K.half*w/Math.max(K.z,m)<Sh;let Ut=[0,0,0];for(let Q=et?0:Ze.length-1;Q>=0;Q--){const{body:Io,seam:Hs,glow:Ho}=et?Mh:Os[Q],Cs=et?zs:Ze[Q];for(let H=0;H<3;H++){const tt=R[H]*(.5*Io+.3*Ho+Is*(Io+Ho))+(R[H]+1)*.3*Hs;M[H]=Math.min(tt*Ps,1)}const Co=Math.max(M[1],1e-6),Ns=ct(.7,.95,M[0]/Co)*(1-ct(.3,.8,M[2]/Co)),qs=1-ct(.04,.45,Math.max(M[0],M[1]));M[1]+=(Math.min(M[1],.4*M[0])-M[1])*Ns*qs;let Ie=0;for(let H=0;H<3;H++)Ie=Ie*256+Math.max(0,Math.round((M[H]-Ut[H])*Ts));if(Ut=Ut.map((H,tt)=>Math.max(H,M[tt])),!Ie)continue;let wt=et?t.get(Ie):[];wt||t.set(Ie,wt=[]);for(const[H,tt]of[[Gt,-1],[Gt,1],[Ee,1],[Ee,-1]]){const Wt=tt*H.half*Cs,No=H.z+mt*Wt;wt.push(s/2+w*(H.x+Ae*Wt)/No,n/2-w*(H.y+pe*Wt)/No)}et||Fs(e,Ie,wt)}Gt=Ee}}}function Fs(e,t,o){e.fillStyle=`rgb(${[t>>16,t>>8&255,t&255].map(a=>a*255/Ts).join()})`,e.beginPath();for(let a=0;a<o.length;a+=8){e.moveTo(o[a],o[a+1]);for(let s=2;s<8;s+=2)e.lineTo(o[a+s],o[a+s+1]);e.closePath()}e.fill()}function kt(e,t,o){const a=new Map;e.globalCompositeOperation="lighter",Rh(e,a,t,o,e.canvas.width,e.canvas.height);for(const[s,n]of a)Fs(e,s,n)}function ua(e){const t=Eh*Math.min(window.devicePixelRatio,2),[o,a]=[Math.round(no.clientWidth*t),Math.round(no.clientHeight*t)];(e.width!==o||e.height!==a)&&Object.assign(e,{width:o,height:a});const s=e.getContext("2d",{alpha:!1,willReadFrequently:!0});return s.globalCompositeOperation="source-over",s.fillStyle="#000",s.fillRect(0,0,o,a),s}let j=null,so=0,Re=null;function Lh(e){if(!e&&!j)return;e?so=0:so||=performance.now();const t=e?1:1-(performance.now()-so)/Ah;if(t<=0){j.remove(),j=null;return}if(!j){j=document.createElement("canvas"),j.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none",Re=uo(),kt(ua(j),Re,Re.rods);return}if(j.style.opacity=String(t),Re){kt(j.getContext("2d"),Re,Re.gems),Re=null,no.after(j);return}const o=ua(j),a=uo();kt(o,a,a.rods),kt(o,a,a.gems)}function _h(e,t,o,a){const{music:s}=t;Oo(t.ready);const n=a/1e3;e.lookWanderBlend=va(e.lookWanderBlend,e.lookWanderOn,o);const{change:r,pace:i,passed:l,lastBeats:c,lastDrift:h}=Tn(e,t,o,a,1),u=e.level;e.clock+=o*(Ce()?s.clock.bpm/At:Z("speed")*tn(u)),e.apart=_i(e.apart,e.show.tension,l),e.elapsed+=o,r&&(r.preset&&(e.neonLeft=1),Di(t.ready));const y=Math.min(e.neonLeft,Math.max(0,e.drift-(h??e.drift))/Nn);e.neonLeft-=y;const p=e.knobs[Te("neon")];if(y&&(p.set=(p.set+y/ie.length)%1,p.now=(p.now+y/ie.length)%1),qa(e,o),zt()){Jr(Fe("size")/Ha);const w=t.heldBeat||t.fed&&s.input===null?Math.min(1,Math.max(0,l))*(Ce()?i:1):o*(Ce()?s.clock.bpm:At*Z("speed"))*i/60,v=ra(),b=on(c,e.beats)&&u>=an,x=v.at;e.walk=mi(v,w,e.beats,c,b,e.show.tension,(Ce()?s.clock.bpm:At)*i),v.leg&&Ti(x,v.at,Mo(v.leg,v.legAt))&&Gi(t.ready)&&(e.walk=ra().pose)}const g=e.choice.space;return g?Bi(g,o,n):zi(o,n),r!==null}let da=null;Object.assign(window,{setKnob:(e,t)=>co.set(e,t),spaceInfo:()=>({...On(),look:rs(),lookBase:ns(),...Ji()})});zn({page:It,step:(e,t,o)=>_h(f,{...e,ready:xs},t,o),drawScene:e=>{Fn();const t=ji(e);if(t){d.bindFramebuffer(d.FRAMEBUFFER,nt.frame),d.viewport(0,0,nt.width,nt.height);const o=Ss(f,nt,Pn.jitter);da=o.hero,hn(t,o.uniforms),d.drawArrays(d.TRIANGLES,0,3)}return t},frameLook:()=>fh(f,da),reveal:Vi,over:vh,meanwhile:Lh,restart:()=>{f.walker=null,f.clock=0},bench:oh});eh(_e);
