import"./modulepreload-polyfill-B5Qt9EMX.js";import{S as oo,E as so,P as no,T as ro,s as io,n as ho,c as ha,a as la,o as lo,k as Ae,b as co,h as x,p as ca,d as fo,e as We,g as v,f as fa,i as uo,l as mo,j as _e,m as go,q as po,u as wo,r as yo,t as vo,v as bo,w as xo,x as ko,y as Ao,z as So,A as da,B as oe,C as we,D as w,F as L,G as se,H as Ve,I as Eo,J as Lo,K as Mo,L as Ro,M as To,N as _o,O as Oo,Q as zo,R as Fo,U as Oe,V as Po,W as qo}from"./step-BznGwDk_.js";import{v as Co,p as Io}from"./midi-DunEP7Ly.js";import{P as lt,S as ye,L as Nt,D as Ho,a as Se,B as Ce,b as ct,t as No,d as Bo,e as Do,h as Go,i as Uo}from"./palette-BDWCTPfe.js";import{s as ua}from"./colour-D4sqyH2x.js";const K=[oo,so,{id:"lag",name:"time shift",range:[0,1/27],init:1/128,curve:3,wander:0},{id:"hueShift",name:"hue shift",range:[0,1/6],init:0,curve:2,wander:0},{id:"thick",name:"rod thickness",range:[.006,.14],init:.02,curve:1.6},{id:"lasers",name:"laser fans",range:[0,6],init:1},{id:"glow",name:"haze",range:[0,3],init:.2},{id:"reach",name:"how far it shows",range:[.6,.08],init:.4},...no],Wo=["speed","energy","palette","hueShift","lag","lasers","glow","thick","exposure"],$o=e=>K.map((t,a)=>Co(t,e[a].now)),Ko=e=>K.findIndex(t=>t.id===e),Xo=`uniform float uKnob[${K.length}];
${K.map((e,t)=>`#define K_${e.id.replace(/[A-Z]/g,a=>"_"+a).toUpperCase()} uKnob[${t}]`).join(`
`)}
`,y=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],De=e=>Math.hypot(e[0],e[1],e[2]),O=(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a],A=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],J=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ve=e=>{const t=Math.hypot(...e);return e.map(a=>a/t)},Je=(1+Math.sqrt(5))/2,ue=[0,0,0,1],H=(e,t,a)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+a*e[3]*t[3],Me=(e,t)=>t===1?Math.cos(e):Math.cosh(e),V=(e,t)=>t===1?Math.sin(e):Math.sinh(e);function $e(e,t,a){const o=H(e,t,a);return a===1?Math.acos(Math.min(1,Math.max(-1,o))):Math.acosh(Math.max(1,-o))}const he=(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a,e[3]+t[3]*a],le=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t],Re=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function D(e,t){const a=[0,0,0,0];for(let o=0;o<4;o++)for(let s=0;s<4;s++)a[s]+=e[o*4+s]*t[o];return a}function ma(e,t){const a=new Array(16).fill(0);for(let o=0;o<4;o++)for(let s=0;s<4;s++)for(let n=0;n<4;n++)a[o*4+s]+=e[n*4+s]*t[o*4+n];return a}function Qo(e,t){const a=new Array(16);for(let o=0;o<4;o++)for(let s=0;s<4;s++)a[o*4+s]=e[s*4+o]*(s===3?t:1)*(o===3?t:1);return a}function Yo(e,t){const[a,o,s]=e,n=Math.cos(t),r=Math.sin(t),i=1-n;return[i*a*a+n,i*a*o+s*r,i*a*s-o*r,0,i*a*o-s*r,i*o*o+n,i*o*s+a*r,0,i*a*s+o*r,i*o*s-a*r,i*s*s+n,0,0,0,0,1]}function Zo(e,t,a){const o=Me(t,a),s=V(t,a),n=Re.slice();for(let r=0;r<3;r++){for(let i=0;i<3;i++)n[r*4+i]+=(o-1)*e[i]*e[r];n[r*4+3]=-a*s*e[r]}for(let r=0;r<3;r++)n[12+r]=s*e[r];return n[15]=o,n}function jo(e,t){const a=Re.slice(),o=[e[0],e[1],e[2],t*e[3]];for(let s=0;s<4;s++)for(let n=0;n<4;n++)a[s*4+n]-=2*e[n]*o[s];return a}const T=(()=>{const e=[];for(const a of[1,-1])for(const o of[Je,-Je])e.push([0,a,o],[a,o,0],[o,0,a]);const t=Math.hypot(1,Je);return e.map(a=>a.map(o=>o/t))})();function Vo(e,t){const a=(1+Math.cos(e))/(1-1/Math.sqrt(5));return t===1?Math.acos(Math.sqrt(a)):Math.acosh(Math.sqrt(a))}function Jo(e,t,a){return a===1?[-Math.cos(t)*e[0],-Math.cos(t)*e[1],-Math.cos(t)*e[2],Math.sin(t)]:[-Math.cosh(t)*e[0],-Math.cosh(t)*e[1],-Math.cosh(t)*e[2],-Math.sinh(t)]}const es=1/Math.sqrt(5),Ie=(e,t)=>Math.abs(y(T[e],T[t])-es)<1e-9;function ts(e,t){const a=[];for(let o=0;o<12;o++)for(let s=o+1;s<12;s++)for(let n=s+1;n<12;n++){if(!Ie(o,s)||!Ie(s,n)||!Ie(o,n))continue;const r=[0,1,2].map(d=>T[o][d]+T[s][d]+T[n][d]),i=Math.hypot(...r),h=r.map(d=>d/i),c=y(T[o],h),f=t===1?Math.atan(Math.tan(e)/c):Math.atanh(Math.tanh(e)/c);a.push({at:[V(f,t)*h[0],V(f,t)*h[1],V(f,t)*h[2],Me(f,t)],faces:[o,s,n]})}return a}function et(e,t,a,o,s){const n=Vo(o,a),r=T.map(c=>Jo(c,n,a)),i=T.map((c,f)=>{if(s==="mirror")return{normal:r[f],glue:jo(r[f],a),partner:f};const d=ma(Zo(c,2*n,a),Yo(c,s)),g=T.findIndex(u=>y(c,u)<-.99);return{normal:r[f],glue:Qo(d,a),partner:g}}),h=[];for(let c=0;c<12;c++)for(let f=c+1;f<12;f++)Ie(c,f)&&h.push({faces:[c,f]});return{id:e,name:t,k:a,faces:i,edges:h,inradius:n,mirrored:s==="mirror"}}const as=[et("poincare","Poincaré dodecahedral space",1,2*Math.PI/3,Math.PI/5),et("mirrored","Mirrored dodecahedron",-1,Math.PI/2,"mirror"),et("seifert-weber","Seifert–Weber space",-1,2*Math.PI/5,3*Math.PI/5)];function ga(e,t){let a=Re,o=t;for(let s=0;s<32;s++){let n=-1,r=-1e-12;if(e.faces.forEach((i,h)=>{const c=H(o,i.normal,e.k);c<r&&([r,n]=[c,h])}),n<0)break;a=ma(e.faces[n].glue,a),o=D(e.faces[n].glue,o)}return a}const pa={right:[1,0,0,0],up:[0,1,0,0],forward:[0,0,1,0],pos:ue},os=(e,t,a,o)=>{const s=Me(a,o),n=V(a,o);return{...e,pos:he(le(e.pos,s),e[t],n),[t]:he(le(e[t],s),e.pos,-o*n)}},P=os;function yt(e,t,a){const o=(h,c,f)=>[he(le(h,Math.cos(f)),c,Math.sin(f)),he(le(c,Math.cos(f)),h,-Math.sin(f))],[s,n]=o(e.forward,e.right,t),[r,i]=o(s,e.up,a);return{pos:e.pos,right:n,up:i,forward:r}}function Te(e,t){const a=h=>le(h,1/Math.sqrt(Math.abs(H(h,h,t)))),o=a(e.pos),s=(h,c,f)=>he(h,c,-H(h,c,t)/f),n=a(s(e.forward,o,t)),r=a(s(s(e.right,o,t),n,1)),i=a(s(s(s(e.up,o,t),n,1),r,1));return{pos:o,forward:n,right:r,up:i}}function wa(e,t){const a=ga(e,t.pos);return a===Re?t:Te({pos:D(a,t.pos),right:D(a,t.right),up:D(a,t.up),forward:D(a,t.forward)},e.k)}Re.map(e=>-e);const ss=e=>e.k<0?1/0:e.id==="projective"?Math.PI:2*Math.PI;function ya(e){const t=e.k,a=e.inradius,s=T.filter((i,h)=>T.findIndex(c=>i[0]+c[0]===0&&i[1]+c[1]===0&&i[2]+c[2]===0)>h).map((i,h)=>({a:ue,u:[...i,0],lo:-a,hi:a,axis:h}));if(e.id==="projective")return s;const n=ts(a,t),r=[];return n.forEach((i,h)=>n.forEach((c,f)=>{if(f<=h||i.faces.filter(g=>c.faces.includes(g)).length<2)return;const d=he(c.at,i.at,-H(c.at,i.at,t)/t);r.push({a:i.at,u:le(d,1/Math.sqrt(H(d,d,t))),lo:0,hi:$e(i.at,c.at,t),axis:-1})})),[...s,...r]}const ee=(e,t,a=0)=>e.flatMap(o=>[o,o.map(s=>-s)]).map(o=>({normal:ve(o),dist:t(ve(o)),screw:a})),G=[1,-1],ns={id:"rhombic",faces:ee([[1,1,0],[1,-1,0],[0,1,1],[0,1,-1],[1,0,1],[1,0,-1]],()=>Math.SQRT2),corners:[...[0,1,2].flatMap(e=>G.map(t=>[0,1,2].map(a=>a===e?2*t:0))),...G.flatMap(e=>G.flatMap(t=>G.map(a=>[e,t,a])))],edge:Math.sqrt(3)},ze=Math.SQRT2/(Math.sqrt(3)/2),rs={id:"truncated",faces:[...ee([[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1]],()=>Math.SQRT2),...ee([[1,0,0],[0,1,0],[0,0,1]],()=>ze)],corners:[0,1,2].flatMap(e=>[0,1,2].filter(t=>t!==e).flatMap(t=>G.flatMap(a=>G.map(o=>{const s=[0,0,0];return s[t]=a*ze/2,s[3-e-t]=o*ze,s})))),edge:ze/Math.SQRT2},B=Math.SQRT2;function is(e,t){return{id:e,faces:[...ee([[1,0,0],[0,0,1]],()=>B),...ee([[0,1,0]],()=>B,t)],corners:G.flatMap(a=>G.flatMap(o=>G.map(s=>[a*B,o*B,s*B]))),edge:2*B}}const tt=B/Math.cos(Math.PI/6);function hs(e,t){return{id:e,faces:[...ee([0,1,2].map(a=>[Math.cos(a*Math.PI/3),0,Math.sin(a*Math.PI/3)]),()=>B),...ee([[0,1,0]],()=>B,t)],corners:G.flatMap(a=>[0,1,2,3,4,5].map(o=>{const s=Math.PI/6+o*Math.PI/3;return[tt*Math.cos(s),a*B,tt*Math.sin(s)]})),edge:tt}}const ls=is("half-turn",Math.PI),cs=hs("third-turn",2*Math.PI/3),va=[[1,0,0],[0,1,0],[0,0,1]],fs=(e,t)=>[y(e[0],t),y(e[1],t),y(e[2],t)],ds=(e,t)=>e.map(a=>[0,1,2].map(o=>a[0]*t[0][o]+a[1]*t[1][o]+a[2]*t[2][o]));function us(e,t){const a=Math.cos(t),o=Math.sin(t),[s,n,r]=e,i=1-a;return[[a+i*s*s,i*s*n-o*r,i*s*r+o*n],[i*s*n+o*r,a+i*n*n,i*n*r-o*s],[i*s*r-o*n,i*n*r+o*s,a+i*r*r]]}const vt=e=>e.screw?us(e.normal,-e.screw):va,ms=(e,t)=>e.faces.map(a=>a.dist-y(a.normal,t));function gs(e,t){let a=t,o=va;for(let s=0;s<32;s++){const n=ms(e,a),r=n.indexOf(Math.min(...n));if(n[r]>=0)break;const i=e.faces[r],h=vt(i);a=fs(h,a.map((c,f)=>c-2*i.dist*i.normal[f])),o=ds(h,o)}return{pos:a,turn:o}}const ps=e=>Math.atan2(e[0][2],e[0][0]);function ba(e){const t=(s,n)=>Math.abs(y(s.normal,n)-s.dist)<1e-9,a=e.faces.filter((s,n)=>n%2===0).map((s,n)=>({a:s.normal.map(r=>-r*s.dist),w:s.normal,len:2*s.dist,axis:n})),o=[];return e.corners.forEach((s,n)=>e.corners.forEach((r,i)=>{if(i<=n||e.faces.filter(c=>t(c,s)&&t(c,r)).length<2)return;const h=Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2]);o.push({a:s,w:[(r[0]-s[0])/h,(r[1]-s[1])/h,(r[2]-s[2])/h],len:h,axis:-1})})),[...a,...o]}const te=[{id:"core",driver:"high",shapes:["width of the white core, in seam widths","sharpness of its edge","unused"]},{id:"halo",driver:"bass",shapes:["width of the wide halo, in tube-glows","share of the glow that is wide","swell on the kick"]},{id:"reflect",driver:"mid",shapes:["width of the gloss, room units","how far the spill reaches, room units","the spill, as a share of the gloss"]},{id:"pulse",driver:"tension",shapes:["length of a packet, times its own","how fast its tail dies, times its own","how far the colour runs on down its tail"]},{id:"haze",driver:"calm",shapes:["how soft far lines grow, per room unit","the fog left over at full weight (1 = none lifted)","unused"]},{id:"web",driver:"tension",shapes:["the distance the far lines begin at, room units","the length they take to arrive","unused"]}],ws=te.length,me=[{name:"wire",look:{core:{weight:1,range:.3,shape:[1.6,2,0]},halo:{weight:.3,range:.15,shape:[3,.3,.5]},reflect:{weight:.15,range:.1,shape:[.2,.15,.1]},pulse:{weight:1.6,range:.5,shape:[1,1,.3]},haze:{weight:0,range:0,shape:[.1,.5,0]},web:{weight:.6,range:.2,shape:[2.8,4,0]}}},{name:"glass",look:{core:{weight:.4,range:.2,shape:[1,1.5,0]},halo:{weight:1.5,range:.4,shape:[3.5,.5,.8]},reflect:{weight:.7,range:.4,shape:[.25,.25,.3]},pulse:{weight:.7,range:.3,shape:[1.4,.8,.15]},haze:{weight:.15,range:.1,shape:[.12,.6,0]},web:{weight:.8,range:.2,shape:[2.8,5,0]}}},{name:"haze",look:{core:{weight:.15,range:.1,shape:[.8,1,0]},halo:{weight:.8,range:.3,shape:[3.5,.45,.4]},reflect:{weight:.3,range:.2,shape:[.5,.45,.5]},pulse:{weight:.6,range:.3,shape:[1.8,.6,.1]},haze:{weight:1,range:.4,shape:[.12,.35,0]},web:{weight:1.3,range:.3,shape:[1.2,3,0]}}}],Bt=e=>Math.max(0,me.findIndex(t=>t.name===e)),ys=4,vs=4*ys;function xa(e,t,a){const o=a*a*(3-2*a),s=(r,i)=>r+(i-r)*o,n={};for(const{id:r}of te){const[i,h]=[e[r],t[r]];n[r]={weight:s(i.weight,h.weight),range:s(i.range,h.range),shape:i.shape.map((c,f)=>s(c,h.shape[f]))}}return n}const bs=(e,t)=>Math.max(0,e.weight+e.range*(2*t-1)),Dt=["web","reflect","haze"];function xs(e,t){return te.map(({id:a})=>{const o=Dt.indexOf(a);if(o<0)return 1;const s=Math.min(1,Math.max(0,e*Dt.length-o));return 1-t*(1-s)})}function ks(e,t,a=te.map(()=>1)){return te.flatMap(({id:o,driver:s},n)=>[bs(e[o],t[s])*a[n],...e[o].shape])}function Gt(e,t,a){const o=s=>.5+(s-.5)*t;return{bass:o(e.bass),mid:o(e.mid),high:o(e.high),tension:a,calm:o(1-e.alive)}}const ft=.8,S=e=>Number.isInteger(e)?`${e}.`:`${e}`,As=`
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
uniform vec4 uNeon[${ws}];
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
float kickOf(float s) { return s < 0. || s >= .25 ? 0. : (1. - s / .25) * (1. - s / .25); }
// the beat as a room at distance t (room units) sees it: each room further off is uLag seconds a room unit later
float beatAt(float t) { return uShow.x - uLag * t * uShow.y / 60.; }
// the same beat on the slow clock (uSlow): the music's beats at the pace the energy allows, for what drifts rather than thumps
float slowOf(float beat) { return uSlow.x + (beat - uShow.x) * uSlow.y; }
// the gem's kick: the kick, and a tail that dies away over a beat, so that with a time shift the wave of light is seen
// running out from shape to shape, each a little further down its tail than the one before
float gemKickTail(float b) { return .6 * pow(1. - fract(b), 4.) * uHear.z * uHear.w; }
// the last bar of the phrase is the flight: the rods stay lit and the gem glows, so the way through the wall is never dark
float flightNow() { return smoothstep(59.8, 60.5, uShow.x); }
// (the energy scales the kick, not the flight: that glow is a slow swell, and stays so the way through the wall is never dark)
float kickAtBeat(float b) { return max(kickOf(fract(b) * 60. / uShow.y) * uHear.w, .5 * flightNow()) * uHear.z; }
float gemKick(float b) { return max(kickAtBeat(b), gemKickTail(b)); }
// a shape far off is dim, but its kick is not dimmed with it: the wave of light running out from shape to shape shows at every distance
float gemPulse(float gem) { return 1. + 4. * gemKick(beatAt(gem)); }
// the palette: one of Tapestry's, its stops filled in OKLCh (palette.ts) and run there and back (so it has no seam).
// The palette fades into the next, colour into colour. Worked out once a frame, on the CPU (state.ts, paletteNow): at
// every call site it made the program a third slower to build.
vec3 paletteAt(float x) {
  float u = abs(fract(x * .5) * 2. - 1.) * float(${lt-1});
  int i = min(int(u), ${lt-2});
  return mix(uPal[i], uPal[i + 1], u - float(i));
}
// The palette runs through the picture three ways: out through the rooms (every room further off is further on),
// along each rod (x room units from the room's centre) and slowly through time.
vec3 rigColour(float away, float x) {
  // the rods start half way round from the shapes' clean stop, so web and shapes are different colours
  return shifted(paletteAt(uPalPhase + uRodPos - away * PAL_DEPTH - x * PAL_ALONG), away);
}
// the packets alone, x room units from the room's centre, on this beat, at this distance from the eye (blur: how much
// their heads are spread, for the haze round a rod and for rods too far to be sharp, where one point stands for a stretch)
vec3 packetLight(float x, float beat, float away, float blur) {
  float beatS = 60. / (uShow.y * uSlow.y);
  float v = min(1. / max(uLag, 1e-4), 40.);
  float slow = slowOf(beat); // the packets drift on the slow clock; the kick that sends them stays on the music's
  float n = floor(slow), f = slow - n;
  float hot = .75 * exp(-blur * 4.);
  vec3 c = vec3(0);
  // the packet that has just left, the one before, and the next, coming in to the centre
  // min(uFaces, 0) is 0 but not a constant, so the compiler keeps this loop rolled (as heroFacing does): fewer live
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
    c += amp * (head * mix(tail, vec3(1), hot) + body * tail);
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
float heroSize(float beat) { return HERO_SIZE * (gBreath + .12 * kickAtBeat(beat) + .3 * uHear.x); }
// how far the plates are out, room units, and the thickness of one
// (.5, was .4: the plates go further out, and with the ripple below stay inside the shape's outer cut, GEM_EDGE, at the breath's top)
float apartOut(float size) { return uApart * .5 * size; }
// The plates do not leave together: each side's distance out ripples with its direction and the beat, a wave that runs
// through the shape once every four beats (the angle's 1.5708 a beat) and swells a plate by up to 30 % or draws it in by as much. The factors
// 2.9, 1.7, 2.3 only make neighbouring sides' phases differ by about a third of a turn, so the wave reads as a wave and not as noise.
float plateOut(float e, vec3 n, float beat) { return e * (1. + .3 * sin(dot(n, vec3(2.9, 1.7, 2.3)) * 2.1 - 1.5708 * beat)); }
#define PLATE_THICK .26
#define HERO_PLATE_GRIP .6 // how much of its distance the plates' value is held back to, so the march stays clear of what is left out
float hash2(vec2 c) { return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453); }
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
  float out_ = length(q) - ${S(ft)};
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
// The facing of the plate of the face nw at q: the direction of whichever of its three planes (front, back, wall) is the farthest
// there, which is the one that sets plateOf's value (same arguments as plateOf)
vec3 plateFacing(vec3 q, vec3 nw, float dw, float iw, vec3 nk, float ik, float e, float size, out float m) {
  vec3 qq = q - e * nw;
  float front = dot(nw, qq) - dw * size, back = -front - PLATE_THICK * size, wall = dot(nk * ik - nw * iw, qq) / (ik + iw);
  m = max(front, max(back, wall));
  return wall > max(front, back) ? nk * ik - nw * iw : front >= back ? nw : -nw;
}
// The surface's facing at q, worked out from the gem's own planes: the same pieces heroOf marches, each giving the direction of
// the plane that sets the distance there. (Four measurements taken around the point instead reached across a sliver of a slanted
// face into the next plane: stripes, and then a speckle of dots, on the gem's corners.)
vec3 heroFacing(vec3 q) {
  float out_ = length(q) - ${S(ft)};
  vec3 radial = q / max(length(q), 1e-6);
  if (out_ > .1) return radial;
  float beat = uShow.x + (gT - uTime) * uShow.y / 60.;
  float size = heroSize(beat), e = apartOut(size);
  float b1 = -1e5, b2 = -1e5, d = -1e5;
  vec3 n1 = vec3(1, 0, 0), n2 = vec3(0, 1, 0), dg = n1; // (dg: the face the whole shape's distance is from)
  vec2 f1 = vec2(1), f2 = vec2(1);
  for (int i = min(uFaces, 0); i < 16; i++) {
    float x = dot(gF[i].xyz, q), a = abs(x);
    vec3 n = x < 0. ? -gF[i].xyz : gF[i].xyz;
    float ei = e > 0. ? plateOut(e, n, beat) : 0.;
    float side = a - gF[i].w * size - ei;
    if (side > d) {
      d = side;
      dg = n;
    }
    float r = (a - ei) * (1. / gF[i].w);
    vec2 f = vec2(gF[i].w, (1. / gF[i].w));
    if (r > b1) { b2 = b1; n2 = n1; f2 = f1; b1 = r; n1 = n; f1 = f; } else if (r > b2) { b2 = r; n2 = n; f2 = f; }
  }
  vec3 g = dg;
  float v = d;
  if (e > .002 && d < .1 * size) {
    float plates = 1e5;
    vec3 pg = n1;
    for (int k = min(uFaces, 0); k < 2; k++) {
      bool one = k == 0;
      float m;
      vec3 nw = one ? n1 : n2;
      vec3 kg = plateFacing(q, nw, one ? f1.x : f2.x, one ? f1.y : f2.y, one ? n2 : n1, one ? f2.y : f1.y, plateOut(e, nw, beat), size, m);
      if (m < plates) {
        plates = m;
        pg = kg;
      }
    }
    v = HERO_PLATE_GRIP * plates;
    g = pg;
    float core = length(q) - .25 * uApart * size;
    if (core < v) {
      v = core;
      g = radial;
    }
    if (d > v) {
      v = d;
      g = dg;
    }
  }
  return normalize(out_ > v ? radial : g);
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
// The shape's far side seen through the glass: the ray the glass bends (one refraction) runs on to where it leaves the whole
// shape, and the edges there, where it is near a second face, are lit: by the packets, and on the kick from within.
vec3 farEdges(vec3 q, vec3 rd, float size, float beat, float away, vec3 A, float w) {
  float tf = 1e5;
  for (int i = min(uFaces, 0); i < 16; i++) {
    float nd = dot(gF[i].xyz, rd), no = dot(gF[i].xyz, q), r = gF[i].w * size;
    if (abs(nd) < 1e-5) continue;
    tf = min(tf, ((nd > 0. ? r : -r) - no) / nd);
  }
  if (tf <= 0. || tf > 1e4) return vec3(0);
  vec3 P = q + rd * tf;
  float near1 = 1e5, near2 = 1e5, near3 = 1e5;
  for (int i = min(uFaces, 0); i < 16; i++) {
    float a = gF[i].w * size - abs(dot(gF[i].xyz, P));
    if (a < near1) { near3 = near2; near2 = near1; near1 = a; } else if (a < near2) { near3 = near2; near2 = a; } else if (a < near3) near3 = a;
  }
  // the ray goes in or misses by a pixel: at the outline the edge is lit for the pixels that go in and not for those that
  // miss, a line of dots. Its light dies away with the length of the ray's way through, so the outline fades instead
  float edge = (1. - smoothstep(0., w, near2)) * smoothstep(0., 4. * w, tf);
  // at a corner the edges pile up into one hot spot: the packets' heads are left out there
  return edge * (packetLight(length(P) * 2.2, beat, away, .1) * .5 * smoothstep(0., 4. * w, near3) + A * (.03 + 1.8 * kickAtBeat(beat)));
}
// which face a point of the surface is on: its pair, side and index, and how far from the face it is nearest to
// (gap, in the shape's own radii), the neighbour's direction for the bevel
struct Plate { float id; float gap; vec3 n; vec3 nb; };
Plate plateAt(vec3 q, float size, float e, float beat) {
  float b1 = -1e5, b2 = -1e5;
  vec3 n1 = vec3(1, 0, 0), n2 = vec3(0, 1, 0);
  int h = 0;
  for (int i = min(uFaces, 0); i < 16; i++) {
    float x = dot(gF[i].xyz, q);
    vec3 n = x < 0. ? -gF[i].xyz : gF[i].xyz;
    float r = (abs(x) - (e > 0. ? plateOut(e, n, beat) : 0.)) * (1. / gF[i].w) / size;
    if (r > b1) { b2 = b1; n2 = n1; b1 = r; n1 = n; h = x < 0. ? i + 16 : i; } else if (r > b2) { b2 = r; n2 = n; }
  }
  return Plate(hash2(vec2(float(h), 3.)), b1 - b2, n1, n2);
}
// What the ray sees where it meets the gem at q (room units) facing n, looking along v: black glass, each face a soft
// gradient from black to one long sharp strip of reflected light that slides as the gem turns, a lit rim (black glass
// in front of light is never a hole), the rods in the glass (the bounced ray's closest approach to each axis: nothing
// marched), the inner octahedron, thin edges (1.5 pixels, lit only where a packet passes or the rim turns to a light)
// and on the kick the whole lit from within in the first hue.
vec3 heroSurface(vec3 q, vec3 n, vec3 v, float beat, float away) {
  float size = heroSize(beat), e = apartOut(size);
  Plate f = plateAt(q, size, e, beat);
  // far off a shape is a few pixels of flat faces: its facing is its face's own (no four more measurements), and it has
  // no strip of reflected light and no packets in its edges
  bool distant = away > FAR_DETAIL;
  if (distant) n = f.n;
  vec3 A = rigColour(away, 0.);
  // the gem's own colours, three neighbouring stops of the palette: the faces at the clean bright one (uGemPos), the edges
  // the next on, the rim and the reflected strip the one before; each room further off a little further round
  float gp = uGemPos + max(away - 3., 0.) * GEM_DEPTH + uPalPhase * smoothstep(3., 8., away);
  vec3 faceC = shifted(paletteAt(gp), away), edgeC = shifted(paletteAt(gp + .3), away), rimC = shifted(paletteAt(gp - .3), away);
  // how small the gem looks: under about 40 pixels its edges thin out in proportion, and its faces carry the colour
  float small = 1. - smoothstep(25., 70., 2. * HERO_SIZE / max(gFoot, 1e-9));
  // the bevel: within a few pixels of an edge the face's normal leans towards its neighbour's, so the edge catches the light
  float bevel = distant ? 0. : (1. - smoothstep(0., max(.05, 3. * gFoot / HERO_SIZE), f.gap)) * smoothstep(.85, .97, dot(n, f.n));
  n = normalize(n + 1.1 * bevel * f.nb);
  float c = max(dot(n, -v), 0.);
  float fres = pow(1. - c, 5.);
  float kick = gemKick(beat);
  vec3 r = reflect(v, n);
  float lamp = max(dot(n, normalize(vec3(.5, .8, -.35))), 0.);
  // The body. A shape seen big is black glass: a dark shade of its clean stop, a gradient over each face (the lamp, and the
  // glass's own rim), lit by what is painted on it (strip, rods, inner gem, edges) and flaring from within on the kick. A
  // shape seen small is a small solid: its faces carry the colour.
  vec3 bodyC = mix(faceC, rimC, f.id * .15);
  float glassLevel = .03 + .11 * lamp + .07 * pow(1. - c, 2.);
  float glass = (1. - small) * (1. - smoothstep(3.6, 4.6, away)); // only the nearest shape is glass: the rest are small solids
  float solidLevel = .15 + .55 * lamp;
  vec3 col = bodyC * mix(solidLevel * (1. + 1.5 * kick), glassLevel * (1. + 1.5 * kick), glass) + rimC * fres * (.15 + 3. * kick);
  col += faceC * glass * kick * (.03 + .12 * lamp); // lit from within
  // The grooves (from the torus work: thin lines running with the shape of a band, as in its Hilbert band): nested outlines
  // inside each face, one every GROOVE_PITCH in the face's own radii from its edges, that flow slowly in towards the middle. They
  // break the flat face up: a thin lit inlay in the face's hue, which also cuts the reflected strip where it crosses them. They
  // fade as a line nears a pixel in pitch (so they never shimmer), within a few pixels of the edge (the bevel's) and towards a
  // face's middle, where the strip's gradient is left alone.
  float groove = 0.;
  if (!distant) {
    float px = max(gFoot / HERO_SIZE, 1e-4) / max(c, .25); // a pixel in the face's units (longer along a face seen at a slant: the lines fade there before they alias)
    float dist = abs(fract(f.gap / GROOVE_PITCH - .25 * slowOf(beat)) - .5) * GROOVE_PITCH; // from the middle of the nearest line
    float wd = max(.09 * GROOVE_PITCH, 1.2 * px); // a line's width: under a tenth of the pitch, at least a pixel
    float seen = (1. - smoothstep(.15 * GROOVE_PITCH, .35 * GROOVE_PITCH, px)) * smoothstep(.04, .12, f.gap) * (1. - smoothstep(.6, 1.1, f.gap)) * (1. - small);
    groove = (1. - smoothstep(.5 * wd, wd, dist)) * seen;
    col += mix(mix(edgeC, rimC, f.id), vec3(1), .25) * groove * (.12 + .5 * lamp + .6 * fres + 2.5 * kick);
  }
  float rs = dot(r, normalize(uRig[1] + .6 * uRig[0]));
  float strip = exp(-pow((rs - .4) / .035, 2.)) * 3.5 + exp(-pow((rs - .4) / .3, 2.)) * .03;
  if (!distant) col += mix(rimC, vec3(1), .5) * strip * (1. - .6 * groove) * (.35 + .65 * fres) * (1. + 2. * kick);
  float shine = .1 + .9 * fres;
  // (past two rooms the rods in the glass and the inner gem are a few pixels: left out, as they were never seen there)
  for (int i = 0; i < 3; i++) {
    if (away > FAR_DETAIL) break;
    vec3 a = uAxis[i].xyz, w = cross(r, a);
    float den = dot(w, w), b = dot(r, a);
    // the reflections layer's spill: the surface near a tube catches its light, softly
    col += A * L_REFL.x * L_REFL.w * exp(-length(q - a * dot(a, q)) / L_REFL.z) * (.15 + 1.5 * kick) * (.4 + .6 * glass);
    if (den < 1e-4) continue;
    float s = (b * dot(a, q) - dot(r, q)) / (1. - b * b);
    if (s < 0.) continue;
    float x = (dot(a, q) - b * dot(r, q)) / (1. - b * b);
    // the tube as the glass shows it: a thin sharp line and, wider, the glossy reflection of its colours
    float miss = abs(dot(q, w)) / sqrt(den);
    float gloss = L_REFL.x * (.2 + .8 * fres) * exp(-miss / L_REFL.y) * (.4 + .6 * glass);
    col += smoothstep(.02, .3, den) * (exp(-pow(miss / .03, 2.)) * shine * 5. + gloss) * seamLight(abs(x), beat, away, .15);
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
    for (int i = 0; i < uAxis.length(); i++) {
      if (uAxis[i].w <= 0.) continue; // an axis the room does not have
      float th = acos(min(abs(dot(qn, uAxis[i].xyz)), 1.));
      float spot = exp(-pow(th / .1, 2.));
      float ring = exp(-pow((th - spread) / ringW, 2.)) * ringLife;
      col += mix(A, vec3(1.), .35) * (L_CORE.x * spot * (.3 + 3. * kick) + L_PULSE.x * ring * 5. * kick);
    }
  }
  float thin = mix(1., .4, small); // the edges' width, and with it their light, under about 40 pixels
  float w = max(1.5 * gFoot / HERO_SIZE * thin, .0015);
  // seen at a slant a line's width shows thinner and the march's stopping point wanders across it, so it breaks into dots:
  // the width grows as the face turns away and the light drops by the same share (the line's coverage stays what it was)
  float slant = clamp(c, .25, 1.);
  vec3 rd = refract(v, n, 1. / 1.5);
  if (away < FAR_DETAIL && dot(rd, rd) > .5 && uApart < .02) col += farEdges(q, rd, size, beat, away, edgeC, w * 3. / slant) * (1. - fres) * slant;
  float edge = (1. - smoothstep(0., w / slant, f.gap * 1.1)) * slant * thin;
  col += edge * (distant ? vec3(0) : packetLight(length(q) * 1.8, beat, away, 0.) * 1.5) + edge * (edgeC * (mix(.08, .35, glass) + fres * 3. + 2. * kick));
  // apart: the light from inside, on the plates' faces that look at the middle, and the glow itself, seen through the gaps
  float inside = length(q);
  // (only along the plate's edges, where it catches the light: a whole face lit would be a flat fill)
  col += edgeC * uApart * (.08 + .5 * kick) * pow(max(dot(n, -q / max(inside, 1e-4)), 0.), 2.) * (1. - fres) * (1. - smoothstep(0., .3, f.gap));
  // (a glow that thins away from the middle, never a flat fill)
  float core = 1. - smoothstep(0., .3, inside / (uApart * size + 1e-4));
  col += mix(edgeC, vec3(1), .35) * (.3 + 1.2 * kick) * uApart * core * core;
  return col;
}
#ifdef LITE
vec2 contentsOf(vec3 q) { return vec2(1., 0.); } // the quick first picture has no gem
#else
vec2 contentsOf(vec3 q) { return heroOf(q); }
#endif
`,Ss=e=>{const t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]},ka=[];for(let e=0;e<4;e++)for(let t=e+1;t<4;t++)for(const a of[1,-1]){const o=[0,0,0,0];o[e]=1,o[t]=a,ka.push(Ss(o))}const Es=[0,1,2,3].map(e=>{const t=[0,0,0,0];return t[e]=1,t}),Ls=[...ka,...Es],at=5,Fe=64,ot={xw:1,yw:2,breathe:2},Ut={zw:.9,xz:.4},Ms=.08,Aa=1.25,ne=Math.SQRT2,Wt=2*ne,be=80,q=7;function Rs(e){const t=e.faces.filter((a,o)=>o%2===0);return{axes:t.map(a=>a.normal),halves:t.map(a=>a.dist)}}const $t={axes:T.filter((e,t)=>T.findIndex(a=>e[0]+a[0]===0&&e[1]+a[1]===0&&e[2]+a[2]===0)>t),halves:[0,1,2,3,4,5].map(()=>ne)},Ts=()=>{const e=[];for(const[t,a]of Ls.entries()){const o=a.flatMap((n,r)=>Math.abs(n)>1e-9?[r]:[]),s=o.length>1?`c${o[0]}.xyz * .70710678 ${a[o[1]]<0?"-":"+"} c${o[o.length-1]}.xyz * .70710678`:`c${o[0]}.xyz`;e.push(`  m = ${s}; l = max(length(m), 1e-3); gF[${t}] = vec4(m / l, (${t<12?"reach.x":"reach.y"}) / l); longest = max(longest, l);`)}return e.join(`
`)},_s=(e,t,a=!1)=>e.replace(`#version 300 es
`,`#version 300 es
#define HDR ${t?1:0}
${a?`#define LITE 1
`:""}`),Kt=30,Sa=`
${Xo}
uniform float uGemDecay; // the gem's light lost a room unit (the room's own: CHOICES, gemDecay; .3 unless it asks for less)
uniform float uWebFog;   // the flat web's fog scale (CHOICES, webFog; 1 unless the room asks for a thinner one)
uniform int uFaces; // how many faces the room has: also 0 for a loop's start, so the compiler cannot unroll it (the gem's taps)
uniform mat3 uRig;      // the rig's frame in the room's map: columns right, up, ahead (the axis the eye looks down)
uniform vec3 uPal[${lt}]; // the palette now, worked out once a frame (state.ts, paletteNow; palette.ts)
uniform float uPalPhase;   // how far round the palette the picture has slowly drifted
uniform float uRodPos;     // where on the palette the rods start: the stop whose hue is furthest from the gem's (palette.ts, rodStop)
uniform float uGemPos;     // where on the palette the gem's faces are: its brightest, cleanest stop (palette.ts, gemStop)
uniform vec3 uShow; // beats into the phrase (0 to 64), beats a minute, tension (0 to 1): show.ts
uniform vec2 uSlow; // the slow clock (stepShow.ts, state.drift): its beat in the phrase (0 to 64) and its pace, a share of the music's beats (1 at full energy). The breath, the turn and the packets' drift run on it; the kick stays on uShow
uniform vec4 uHear; // what the music does (music.ts, Feel): the bass (the gem's size, the seams' width), the highs (the seams' sparkle), how alive the picture is (1; low in a breakdown), the energy: how strong the kicks and the packets are (0 calm, no thump; 1 the full show)
uniform float uHideHere; // 1: the room the eye is in is left empty, so only its copies show
uniform float uLag;        // seconds of delay for every room unit a ray has come
uniform vec4 uAxis[${q}];     // the lines through opposite faces' centres, in the room's frame, and how far out their faces are
float gT;                  // the room's time at the point being asked about; set by atTime
float gGem;                // how far the ray's eye is from the room's centre (room units): the gem takes one time, its room's, not one a step
float gFoot;               // how wide a pixel is there, in room units; set by the renderer
uniform float uHue; // how far round the colour wheel things turn, per room unit away

#define HERO_SIZE .32  // the gem's radius, room units
#define WEB_LIFT 1.5   // how much brighter the rods are far off than near, at most
#define FAR_DETAIL 6.   // the gem's inner detail is drawn only this near (room units)
#define PAL_DEPTH .15  // how far round the palette (there and back = 2) every room unit away is, for the rods
#define GEM_DEPTH .11  // and for the shapes, from the third unit out (the near shape keeps its clean stop): a room (2.8) is about a third round
#define PAL_ALONG .5   // and every room unit along a rod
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
  float m = mod(b, ${S(Fe)});
  return smoothstep(8., 16., m) - smoothstep(40., 48., m);
}
void turnSlice(float T) {
  gSliceT = T;
  float b = uSlow.x + (T - uTime) * uShow.y * uSlow.y / 60.;
  float k = sliceMorph(b);
  vec2 reach = vec2(1. + ${S(at-1)} * smoothstep(.5, 1., k), ${S(at)} - ${S(at-1)} * smoothstep(0., .5, k));
  float xw = TAU * ${S(ot.xw)} * b / ${S(Fe)}, yw = TAU * ${S(ot.yw)} * b / ${S(Fe)} + .5;
  mat2 A = turn2(xw), B = turn2(yw), C = turn2(${S(Ut.zw)}), D = turn2(${S(Ut.xz)});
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
${Ts()}
  // the radius is scaled by the longest turned normal, so the nearest face is at r whichever way the solid is turned
  for (int i = 0; i < 16; i++) {
    gF[i].w = min(gF[i].w * longest, 12.);
  }
  gBreath = 1. + ${S(Ms)} * sin(TAU * ${S(ot.breathe)} * b / ${S(Fe)});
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
${As}

${ro}
// what the scene writes, once the ray is done: its light and, as the picture can hold them (post.ts), either that
// light as it is with the ray's distance in alpha, or tone mapped. unit: the renderer's ray distance to a room unit.
vec4 sceneOut(vec3 colour, float clear, float unit) {
#if HDR
  float dist = min(gDepth / unit + clear * ${S(Kt)}, ${S(Kt)});
  return vec4(max(colour, 0.), dist);
#else
  return vec4(toneOf(colour), 1);
#endif
}

// the colour turned round the wheel (about grey) by uHue for every room unit away: far copies drift through hues
vec3 shifted(vec3 c, float away) {
  float a = TAU * uHue * away;
  vec3 k = vec3(.57735);
  return c * cos(a) + cross(k, c) * sin(a) + k * dot(k, c) * (1. - cos(a));
}
`;function bt(e){const{yaw:t,pitch:a}=e,o=[Math.sin(t)*Math.cos(a),Math.sin(a),Math.cos(t)*Math.cos(a)],s=[Math.cos(t),0,-Math.sin(t)],n=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]];return{right:s,up:n,forward:o}}const Os=.35,Pe=96,Xt=320,Ea=(e,t)=>t.part==="weight"?e[t.layer].weight:e[t.layer].shape[t.part];function zs(e){const t=io(e),a=[];for(const{id:o}of te)for(const s of["weight",0,1,2]){const n=me.map(c=>Ea(c.look,{layer:o,part:s})),[r,i]=[Math.min(...n),Math.max(...n)],h={layer:o,part:s,lo:r,hi:i,periods:[Pe+t()*(Xt-Pe),Pe+t()*(Xt-Pe)],phases:[t(),t()]};i>r&&a.push(h)}return a}const Qt=new Map,Fs=e=>{let t=Qt.get(e);return t||Qt.set(e,t=zs(e)),t};function Ps(e,t,a,o=1){const s=(Math.sin(2*Math.PI*(a/t.periods[0]+t.phases[0]))+Math.sin(2*Math.PI*(a/t.periods[1]+t.phases[1])))/2;return Math.min(t.hi,Math.max(t.lo,e+Os*o*(t.hi-t.lo)*s))}function qs(e,t,a,o=1,s=1){if(o<=0)return e;const n={};for(const{id:r}of te)n[r]={...e[r],shape:[...e[r].shape]};for(const r of Fs(t.seed)){const i=Ps(Ea(e,r),r,a*t.speed,s);r.part==="weight"?n[r.layer].weight=i:n[r.layer].shape[r.part]=i}return o>=1?n:xa(e,n,o)}const La=e=>Number(e.get("k.wander")??0);function Cs(e){const t=La(e);return{speed:Number.isFinite(t)&&t>0?t:1,seed:Number(e.get("k.wanderseed")??1)}}const Yt=e=>La(e)>0;function xt(e){const t=ua(e,ye).map(s=>{const[n,r,i]=s.lch.map(h=>h.value);return[Math.max(Nt,n),n<Nt?Math.max(r,Ho):r,i]}),a=s=>!(s[2]>=15&&s[2]<=110);let o=0;return t.forEach((s,n)=>{(a(s)&&!a(t[o])||a(s)===a(t[o])&&s[1]>t[o][1])&&(o=n)}),1-o/(ye-1)}function Ma(e){const t=ua(e,ye).map(n=>n.lch.map(r=>r.value)),a=Math.round((1-xt(e))*(ye-1)),o=n=>180-Math.abs(180-Math.abs(n[2]-t[a][2]));let s=a;return t.forEach((n,r)=>{o(n)>o(t[s])&&(s=r)}),1-s/(ye-1)}const Is=[{name:"STEPS (flat)",live:"#define STEPS 220",deep:"#define STEPS 440",in:"flat",what:"ray steps a pixel, flat spaces"},{name:"STEPS (curved)",live:"#define STEPS 200",deep:"#define STEPS 400",in:"curved",what:"ray steps a pixel, curved spaces"},{name:"WALLS_END",live:"const float WALLS_END = 6., WALLS_FADE = 2.;",deep:"const float WALLS_END = 14., WALLS_FADE = 2.;",in:"curved",what:"walls a ray crosses before the neon light is gone (the live fade over the last two walls is kept)"},{name:"FAR_DETAIL",live:"#define FAR_DETAIL 6.",deep:"#define FAR_DETAIL 1000.",in:"both",what:"room units out to which the gem is drawn whole, with its inner detail, not as a slab"},{name:"reach",live:"the space's own (2 to 9 rooms)",deep:"twice that",what:"rooms away a ray looks (frame.ts, REACH_SCALE)"},{name:"laps",live:"1 (neon) or 2",deep:"4",what:"passes of the sphere a ray makes (state.ts, LAPS)"},{name:"lite programs",live:"the opening picture",deep:"none",what:"a frame is drawn only by the full program (the render waits for it)"}],Hs=2,Ns=4;function Bs(e,t){return Is.filter(a=>a.in===t||a.in==="both").reduce((a,o)=>a.replace(o.live,o.deep),e)}const Ra=e=>e.hand??1,kt=.5,Zt=.15,At=.3,dt=.12,Ta=8,jt=2,C=32,St=64,qe=80*Math.PI/180,Ds=.005,E=e=>A(e,1/(De(e)||1)),re=(e,t)=>E(O(e,t,-y(e,t)));function Ee(e,t,a){const o=Math.min(1,Math.max(-1,y(e,t))),s=Math.acos(o);return s<1e-6?E(O(A(e,1-a),t,a)):E(O(A(e,Math.sin((1-a)*s)/Math.sin(s)),t,Math.sin(a*s)/Math.sin(s)))}const _a=(e,t)=>Math.acos(Math.min(1,Math.max(-1,y(E(e),E(t))))),U=e=>{const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function W(e,t=0){let a=(Math.imul(e|0,2654435761)^Math.imul((t|0)+2135587861,2246822507))>>>0;return a=Math.imul(a^a>>>15,739982445)>>>0,a=Math.imul(a^a>>>12,695872825)>>>0,((a^a>>>15)>>>0)/4294967296}const Vt=e=>E(J(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));function Et(e,t,a){const o=De(e.pos),s=E(e.pos),n=re(e.up,s);return{arrive:e,r:o,a:s,m:J(n,s),n,omega:t,seed:a,corr:0,hold:1,shrink:0,since:-1/0}}const Oa=2,za=(e,t)=>U(t/e.hold)*U((t-e.since)/Oa);function Fa(e,t){const a=Math.floor(Math.max(0,t));let o=0;for(let s=0;s<a;s++)o+=e.omega*(.4+.8*W(e.seed,s));return o+e.omega*(.4+.8*W(e.seed,a))*U(t-a)+e.corr*za(e,t)}const Gs=4;function ce(e,t){const a=Fa(e,t),o=O(A(e.a,Math.cos(a)),e.m,Math.sin(a)),s=U(t/Gs),n=Ee(e.arrive.look,A(o,-1),s);return{pos:A(o,e.r*(1-e.shrink*za(e,t))),look:n,up:re(Ee(e.arrive.up,e.n,s),n),hand:e.arrive.hand}}const Lt=(e,t)=>{const a=1-t,[o,s,n,r]=[a*a*a,3*a*a*t,3*a*t*t,t*t*t];return[o*e[0][0]+s*e[1][0]+n*e[2][0]+r*e[3][0],o*e[0][1]+s*e[1][1]+n*e[2][1]+r*e[3][1],o*e[0][2]+s*e[1][2]+n*e[2][2]+r*e[3][2]]},Us=(e,t)=>{const a=1-t,o=[3*a*a,6*a*t,3*t*t];return E([0,1,2].map(s=>o[0]*(e[1][s]-e[0][s])+o[1]*(e[2][s]-e[1][s])+o[2]*(e[3][s]-e[2][s])))},Ws=e=>1-(1-Math.min(1,Math.max(0,e)))**2,Pa=(e,t)=>e.dash?Ws(t):U(t),st=.4,$s=.2;function qa(e,t){const a=e.dash?e.from.look:Ee(e.from.look,A(E(Lt(e.pts,U(Math.min(t,st)))),-1),U(t/$s));return Ee(a,Us(e.pts,Pa(e,t)),e.dash?U(t):U((t-st)/(1-st)))}function ut(e,t){const a=qa(e,t);return{pos:Lt(e.pts,Pa(e,t)),look:a,up:re(Ee(e.from.up,e.upEnd,U(t)),a),hand:e.from.hand}}const Mt=(e,t)=>t+e.beats*e.cross;function Ks(e,t){for(let o=1;o<=64;o++){if(!e.through(ut(t,o/64).pos,t.face))continue;let s=(o-1)/64,n=o/64;for(let r=0;r<30;r++){const i=(s+n)/2;e.through(ut(t,i).pos,t.face)?n=i:s=i}return n}return 1}function Xs([e,t,a,o],s=24){let n=1/0,r=0,i=0,h=0;for(let c=0;c<=s;c++){const f=c/s,d=1-f,g=d*d*d,u=3*d*d*f,p=3*d*f*f,m=f*f*f,b=g*e[0]+u*t[0]+p*a[0]+m*o[0],k=g*e[1]+u*t[1]+p*a[1]+m*o[1],z=g*e[2]+u*t[2]+p*a[2]+m*o[2],F=b*b+k*k+z*z;F<n&&(n=F,r=b,i=k,h=z)}return Math.hypot(r,i,h)-kt}function Qs(e,t,a,o,s=60){let n=1/0;for(let r=0;r<=s;r++){const i=e.gaps(Lt(t.pts,r/s));if(i.shape<a||i.rods<o)return null;n=Math.min(n,i.shape)}return n}function Ys(e,t,a,o,s=30){const n=h=>h*s*a/(60*t);let r=0,i=e(0);for(let h=1;h<=s&&n(r)<=o;h++){const c=e(h/s);r=Math.max(r,_a(i,c)),i=c}return n(r)}function Rt(e,t){return{pass:Zt+(At-Zt)*(.1+.8*W(e+11,t)),side:W(e+5,t)<.5?-1:1}}function j(e){let t=e.next();for(;!t.done;)t=e.next();return t.value}const Zs=300,js=8e3,Vs=.25;function*Tt(e,t,a,o){const s=e.faces[a],n=s.dir;if(o.dash&&!o.tempos&&_a(t.look,n)*o.bpm/(60*jt)>qe*(1+1e-6))return null;const r=Vt(n),i=J(n,r),h=re(t.up,n),c=[...Array(8).keys()].sort((f,d)=>W(o.seed,f*7+1)-W(o.seed,d*7+1));for(const f of o.via?[o.via[0]]:c)for(const d of o.via?[o.via[1]]:[.3,.2,.42,.55]){const g=f/8*2*Math.PI,u=O(A(r,Math.cos(g)),i,Math.sin(g)),p=E(O(A(n,s.half),u,d)),m=e.hit(a,p);if(yield 10,m===null)continue;const b=A(p,m+Ds);if(!e.through(b,a))continue;const k=O(b,t.pos,-1),z=A(O(b,t.pos),.5),F=De(re(z,E(k)))>.001?re(z,E(k)):Vt(E(k)),_=o.pass;let M=null,$=A(F,o.side);const ge=R=>[t.pos,O(O(t.pos,k,1/3),$,R),O(b,n,-De(k)/3),b],ao=R=>{const Z=ge(R),N={pos:b,look:n,up:h,hand:t.hand};return{face:a,from:t,pts:Z,upEnd:h,end:N,arrive:e.glue(a,N),pass:0,beats:o.dash?jt:Ta,dash:!!o.dash,via:[f,d],cross:1}},Ke=R=>Xs(ge(R))-_;for(const R of[1,-1]){$=A(F,o.side*R);let Z=0,N=Ke(0);Math.abs(N)<.02&&(M=0);for(let pe=.1;M===null&&pe<=2.5;pe+=.15){const It=Ke(pe);if(N*It<=0){let Ye=Z,Ze=pe;for(let Ht=0;Ht<14;Ht++){const je=(Ye+Ze)/2;Ke(je)*N>0?Ye=je:Ze=je}M=(Ye+Ze)/2}[Z,N]=[pe,It]}if(M!==null)break}if(M===null)continue;const X=ao(M),Pt=Ys(R=>qa(X,R),X.beats,o.bpm,o.tempos?1/0:qe);yield 30;const qt=o.bpm*qe/Pt;if(Pt>qe){o.tempos&&(o.tempos.over=Math.max(o.tempos.over,qt));continue}const Ct=Qs(e,X,_-.06,dt+.04);if(yield 60,Ct===null)continue;X.pass=Ct,X.cross=Ks(e,X),yield 30;const Xe=Et(X.arrive,0,0);let Qe=!0;for(let R=0;R<=40&&Qe;R++){const Z=-1.3+R/40*4,N=e.gaps(A(O(A(Xe.a,Math.cos(Z)),Xe.m,Math.sin(Z)),Xe.r));(N.rods<dt+.04||N.shape<At)&&(Qe=!1),yield 1}if(Qe)return o.tempos&&(o.tempos.upTo=Math.min(o.tempos.upTo,qt)),X}return null}const Ca=e=>.03+.03*e;function Js(e,t,a){const o=Et(a,Ca(0),t),s={env:e,seed:t,room:0,orbit:o,at:0,since:0,leg:null,legAt:0,faces:[],back:-1,prefer:-1,pending:null,pendingDash:!1,lastMoveAt:-1/0,pose:ce(o,0),job:null,ahead:[],moves:[]};return s.job=Ia(s,126,C-Ta,C,0),s}function Jt(e,t){for(;e.job&&t>0;){const a=e.job.next();a.done?e.job=null:t-=a.value}}function*Ia(e,t,a,o,s){if(e.ahead=[],yield*en(e,t,a,s),a<1)return;const n=(Math.floor(s/C)+1)*C,r=n/16,i=ce(e.orbit,o);for(const h of n%St===0?[!1,!0]:[!1]){const c={over:0,upTo:1/0},f=(yield*Q(e,i,t,r,h,!1,c))??(yield*Q(e,i,t,r,h,!0,c));f&&e.ahead.push({face:f.face,via:f.via,block:r,dash:h,until:o,tempos:c})}}function*Q(e,t,a,o,s,n=!1,r){const i=e.env.faces.length,h=[...Array(i).keys()].filter(u=>n||u!==e.back);h.sort((u,p)=>W(e.seed,e.room*97+u)-W(e.seed,e.room*97+p));const f=(e.faces.length>=2&&e.faces[0]===e.faces[1]&&!n?h.filter(u=>u!==e.faces[0]):h).sort((u,p)=>+(p===e.prefer)-+(u===e.prefer)),{pass:d,side:g}=Rt(e.seed,o);for(const u of f){const p=yield*Tt(e.env,t,u,{pass:d,side:g,bpm:a,seed:e.seed+e.room,dash:s,tempos:r});if(p)return p}return null}function*en(e,t,a,o){if(e.prefer=-1,a<1)return;const s=e.at,n={...e.orbit},r=Fa(n,a),i=e.faces.length>=2&&e.faces[0]===e.faces[1],h=[...Array(e.env.faces.length).keys()].filter(p=>p!==e.back&&!(i&&p===e.faces[0])).sort((p,m)=>W(e.seed+3,e.room*97+p)-W(e.seed+3,e.room*97+m)),c=(Math.floor(o/C)+1)*C,{pass:f,side:d}=Rt(e.seed,c/16),g=c%St===0,u=()=>{for(let p=0;p<=24;p++){const m=e.env.gaps(ce(n,(a+1)*p/24).pos);if(m.rods<dt+.04||m.shape<At)return!1}return!0};for(const[p,m]of[[.03,0],[.05,0],[.05,.12],[.05,.25]]){n.shrink=m;for(const b of h){const k=A(e.env.faces[b].dir,-1),z=y(k,n.a),F=y(k,n.m);if(Math.hypot(z,F)<.35)continue;let _=Math.atan2(F,z)-r;if(_-=2*Math.PI*Math.round(_/(2*Math.PI)),Math.abs(_)>p*a)continue;n.corr=_,n.hold=a;const M=u();if(yield 25,!!M&&(yield*Tt(e.env,ce(n,a),b,{pass:f,side:d,bpm:t,seed:e.seed+e.room,dash:g}))){e.prefer=b;const $=e.at>s?Math.min(e.at-e.since,a-Oa):-1/0;Object.assign(e.orbit,{corr:n.corr,hold:n.hold,shrink:n.shrink,since:$});return}}}}function tn(e,t,a,o,s,n,r){e.at+=Math.max(0,t);const i=Math.floor(a/16),h=Math.floor(a/C),c=s?a%St:a-h*C,f=!s&&o!==null&&h>Math.floor(o/C)&&e.at-e.lastMoveAt>C/2,d=s||f;d&&(e.job&&(Jt(e,1/0),e.orbit.since=-1/0),e.pending=e.at-Math.max(0,c),e.pendingDash=e.pendingDash||s);const g=d||Math.floor(e.at*2)!==Math.floor((e.at-t)*2);if(e.pending!==null&&g&&(s||e.leg===null)){if(e.leg===null)an(e,d?Math.max(0,c):0,e.at-e.pending,h,r,i,e.pendingDash,d)&&(e.pending=null);else{e.prefer=e.leg.face;const u=j(Q(e,e.pose,r,i,!0))??j(Q(e,e.pose,r,i,!0,!0));u&&(e.leg=u,e.legAt=e.at-Math.max(0,c),e.moves.push({at:e.legAt,grid:-1,late:e.at-e.pending,dash:!0,cross:Mt(u,e.legAt)})),e.pending=null}e.pending===null&&(e.pendingDash=!1)}if(e.leg&&e.at-e.legAt>=e.leg.beats){const u=e.leg;e.faces.unshift(u.face),e.back=e.env.faces[u.face].partner,e.orbit=Et(u.arrive,Ca(n),e.seed+31*e.room),e.since=e.legAt+u.beats,e.room++,e.leg=null;const p=C-u.beats;e.job=Ia(e,r,p,p,a)}return Jt(e,Math.max(Zs,js*t)),e.pose=e.leg?ut(e.leg,(e.at-e.legAt)/e.leg.beats):ce(e.orbit,e.at-e.since),e.pose}function an(e,t,a,o,s,n,r,i){const h=ce(e.orbit,e.at-e.since),c=e.ahead.find(g=>g.dash===r&&g.block===n&&s>g.tempos.over&&s<=g.tempos.upTo&&Math.abs(e.at-e.since-g.until)<Vs);let d=(c?j(Tt(e.env,h,c.face,{...Rt(e.seed,n),bpm:s,seed:e.seed+e.room,dash:r,via:c.via})):null)??j(Q(e,h,s,n,r))??j(Q(e,h,s,n,r,!0));return!d&&r&&i&&(r=!1,d=j(Q(e,h,s,n,!1))??j(Q(e,h,s,n,!1,!0))),d?(e.leg=d,e.legAt=e.at-t,e.lastMoveAt=e.at,e.moves.push({at:e.legAt,grid:o,late:Math.max(0,a),dash:r,cross:Mt(d,e.legAt)}),!0):!1}const nt=e=>as.find(t=>t.id===e),Y=[{key:"1",name:"Poincaré dodecahedral space (the Poincaré homology sphere) · spherical, 120 rooms",space:nt("poincare"),fog:.3,reach:6},{key:"2",name:"Seifert–Weber space · hyperbolic, a 3/10 turn",space:nt("seifert-weber"),fog:.18,reach:4},{key:"3",name:"Rhombic dodecahedral space · flat",flat:ns,reach:9,gemDecay:.15,webFog:.5},{key:"4",name:"Third-turn space · flat, a hexagonal prism, floor to ceiling with a third turn",flat:cs,reach:2},{key:"5",name:"Half-turn space · flat, a cube, floor to ceiling with a half turn",flat:ls,reach:2},{key:"6",name:"Mirrored dodecahedron · hyperbolic, every wall a mirror",space:nt("mirrored"),fog:.22,reach:4},{key:"7",name:"Truncated octahedral space · flat",flat:rs,reach:3}],on=[0,1/256,1/128,1/64,1/27],sn=[0,1/48,1/24,1/12,1/6];function Ha(){return{pos:[.9,.35,-.9],yaw:-.5,pitch:-.12}}function nn(e){return{...ho(e,K),choice:Y.find(t=>t.key===e.get("space"))??Y[1],cam:Ha(),frame:pa,rodSteady:e.get("k.rodsteady")!=="0",hideHere:e.get("away")!==null,roll:0,switchTo:null,apart:0,gemPrev:xt(Se[0]),rodPrev:Ma(Se[0]),neon:{from:me[Bt(e.get("neon"))].look,to:Bt(e.get("neon")),k:1},rigA:0,laps:e.has("deep")?Ns:Math.min(2,Math.max(1,Number(e.get("laps")??1)||2)),deep:e.has("deep"),lookWander:Cs(e),lookWanderOn:Yt(e),lookWanderBlend:Yt(e)?1:0,clock:0,walker:null,walkFor:"",walk:null,pending:null}}let l;function rn(e){l=nn(e),l.fading.push(()=>{l.gemPrev=Ga(),l.rodPrev=Da()}),lo(l),_t()}function _t(){const e=l.choice.space;if(!e)return;let t=yt(pa,-.5,-.12);t=P(t,"forward",-e.inradius*.85,e.k),t=P(t,"up",e.inradius*.2,e.k),l.frame=Te(t,e.k)}const Na=()=>Ae("lag"),hn=()=>Ae("hueShift"),Ot=()=>xa(l.neon.from,me[l.neon.to].look,l.neon.k),Ba=()=>{const e=la(l.level);return qs(Ot(),l.lookWander,l.drift+l.ahead,Math.max(l.lookWanderBlend,e.wanderBlend),e.wanderReach)},Da=()=>l.rodPrev+(Ma(Se[ha.paletteAt])-l.rodPrev)*l.palFade,Ga=()=>l.gemPrev+(xt(Se[ha.paletteAt])-l.gemPrev)*l.palFade;function Ua(e){l.neon={from:Ot(),to:e,k:0}}const ea=new Map,ta=e=>ea.get(e)??ea.set(e,Rs(e)).get(e),rt=(e,t)=>[y(e[0],t),y(e[1],t),y(e[2],t)];function ln(e){const t=ba(e),a=(o,s)=>e.faces.every((n,r)=>r===s||n.dist-y(n.normal,o)>=0);return{faces:e.faces.map((o,s)=>({dir:o.normal,half:o.dist,partner:s^1})),through:(o,s)=>e.faces[s].dist-y(e.faces[s].normal,o)<0&&a(o,s),hit:(o,s)=>{const n=y(e.faces[o].normal,s);return n>.05?e.faces[o].dist/n:null},gaps:o=>{let s=1/0,n=1/0;for(let r=0;r<t.length;r++){const i=t[r],h=o[0]-i.a[0],c=o[1]-i.a[1],f=o[2]-i.a[2],d=Math.min(i.len,Math.max(0,h*i.w[0]+c*i.w[1]+f*i.w[2])),g=h-i.w[0]*d,u=c-i.w[1]*d,p=f-i.w[2]*d;if(g*g+u*u+p*p>n)continue;const m=Math.hypot(g,u,p);m<s&&(s=m,n=m*m*(1+1e-9))}return{shape:Math.hypot(o[0],o[1],o[2])-kt,rods:s}},glue:(o,s)=>{const n=e.faces[o],r=vt(n);return{pos:rt(r,cn(s.pos,n.normal,-2*n.dist)),look:rt(r,s.look),up:rt(r,s.up),hand:s.hand}}}}const cn=(e,t,a)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a];function Wa(e){const t=E(J(Math.abs(e[1])<.9?[0,1,0]:[1,0,0],e));return[t,J(e,t)]}function fn(e,t,a){const o=Math.hypot(...e),s=E(e),[n,r]=Wa(s);return{f:P({right:[...n,0],up:[...r,0],forward:[...s,0],pos:ue},"forward",o*a,t),dir:s,b1:n,b2:r}}const it=(e,t)=>{const[a,o,s]=[y(t,e.dir),y(t,e.b1),y(t,e.b2)];return[0,1,2,3].map(n=>a*e.f.forward[n]+o*e.f.right[n]+s*e.f.up[n])};function $a(e,t,a,o,s,n=1){const r=fn(e,o,s),i=it(r,t),h=it(r,a),c=it(r,A(J(a,t),n));return{pos:r.f.pos,right:c,up:h,forward:i}}function dn(e,t,a){const o=e.pos[3],s=t===1?Math.acos(Math.min(1,o)):Math.acosh(Math.max(1,o)),n=E([e.pos[0],e.pos[1],e.pos[2]]),[r,i]=Wa(n),h=[n[0]*xe(s,t),n[1]*xe(s,t),n[2]*xe(s,t),-t*mt(s,t)],c=u=>{const p=H(u,h,t);return[0,1,2].map(m=>p*n[m]+y(u.slice(0,3),r)*r[m]+y(u.slice(0,3),i)*i[m])},f=c(e.forward),d=c(e.up),g=y(c(e.right),J(d,f))<0?-1:1;return{pos:A(n,s/a),look:f,up:d,hand:g}}const xe=Me,mt=V;function un(e){const t=e.k,a=e.inradius/ne,o=ya(e),s=r=>{const i=Math.hypot(r[0],r[1],r[2]),h=1/(i||1),c=mt(i*a,t);return[r[0]*h*c,r[1]*h*c,r[2]*h*c,xe(i*a,t)]},n=r=>E([-e.faces[r].normal[0],-e.faces[r].normal[1],-e.faces[r].normal[2]]);return{faces:e.faces.map((r,i)=>({dir:n(i),half:ne,partner:r.partner})),through:(r,i)=>{const h=s(r);return e.faces.every((c,f)=>f===i?H(h,c.normal,t)<0:H(h,c.normal,t)>=0)},hit:(r,i)=>{const h=e.faces[r].normal,c=g=>H(s(A(i,g)),h,t);let f=0,d=6*ne;if(c(d)>=0)return null;for(let g=0;g<40;g++){const u=(f+d)/2;c(u)>=0?f=u:d=u}return f},gaps:r=>{let i=s(r);Math.hypot(r[0],r[1],r[2])*a>e.inradius-1e-6&&(i=D(ga(e,i),i));const[h,c,f,d]=i;let g=1/0,u=NaN;for(let p=0;p<o.length;p++){const m=o[p],b=h*m.a[0]+c*m.a[1]+f*m.a[2]+t*d*m.a[3],k=h*m.u[0]+c*m.u[1]+f*m.u[2]+t*d*m.u[3];if(t===-1){if(b*b-k*k>u*u*(1+1e-9))continue}else if(u>0&&b*b+k*k<u*u-1e-9)continue;const z=t===1?Math.atan2(k,b):Math.atanh(Math.max(-.999999,Math.min(.999999,k/-b))),F=Math.min(m.hi,Math.max(m.lo,z)),_=xe(F,t),M=mt(F,t),$=h*(_*m.a[0]+M*m.u[0])+c*(_*m.a[1]+M*m.u[1])+f*(_*m.a[2]+M*m.u[2])+t*d*(_*m.a[3]+M*m.u[3]),ge=(t===1?Math.acos(Math.min(1,Math.max(-1,$))):Math.acosh(Math.max(1,-$)))/a;ge<g&&(g=ge,u=t===1?$:-$)}return{shape:$e(ue,i,t)/a-kt,rods:g}},glue:(r,i)=>{const h=$a(i.pos,i.look,i.up,t,a,Ra(i)),c=e.faces[r].glue,f={pos:D(c,h.pos),right:D(c,h.right),up:D(c,h.up),forward:D(c,h.forward)};return dn(Te(f,t),t,a)}}}const mn=.6,gn=e=>{const t=Math.min(1,Math.max(0,(e-.3)/.65));return t*t*(3-2*t)},pn=(e,t,a)=>Math.max(gn(t),e-Math.max(0,a)/mn);function zt(e){const t=ve(e[0]),a=e.slice(1).map(ve).filter(r=>Math.abs(y(r,t))<.999).sort((r,i)=>Math.abs(y(i,t))-Math.abs(y(r,t)))[0],o=y(a,t),s=ve([a[0]-o*t[0],a[1]-o*t[1],a[2]-o*t[2]]);return{right:[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],up:s,ahead:t}}const wn=(e,t,a)=>e<a&&a<=t;function yn(e,t){l.choice.space?l.frame=yt(l.frame,e,t):(l.cam.yaw+=e,l.cam.pitch=Math.max(-1.5,Math.min(1.5,l.cam.pitch+t)))}function vn(e,t){const a=l.cam;fe()?xn():l.roll=0;const o=l.fly&&x.size===0&&!fe();o&&!ca.dragging&&(a.yaw+=Math.sin(t*.11)*.12*e,a.pitch+=(Math.sin(t*.07)*.35-a.pitch)*.2*e);const{right:s,forward:n}=bt(a),r=1.4*e,i=(f,d)=>f.forEach((g,u)=>a.pos[u]+=g*d);(x.has("w")||x.has("arrowup"))&&i(n,r),(x.has("s")||x.has("arrowdown"))&&i(n,-r),(x.has("d")||x.has("arrowright"))&&i(s,r),(x.has("a")||x.has("arrowleft"))&&i(s,-r),x.has("space")&&i([0,1,0],r),x.has("shift")&&i([0,1,0],-r),o&&i(n,.45*e);const h=gs(l.choice.flat,a.pos);a.pos=h.pos;const c=ps(h.turn);a.yaw+=c}const fe=()=>l.fly&&!l.hands,aa=()=>{const e=l.choice.key;if(l.walker&&l.walkFor===e)return l.walker;const t=l.choice,a=t.space?un(t.space):ln(t.flat),o=a.faces[0],s={pos:[-o.dir[0]*1.45,-o.dir[1]*1.45+.3,-o.dir[2]*1.45],look:o.dir,up:[0,1,0]};return l.walkFor=e,l.walker=Js(a,1+Math.floor(co.next()*1e6),s),l.walker};function bn(e){const t=l.walk;return l.rigA=-1,l.roll=0,wa(e,Te($a(t.pos,t.look,t.up,e.k,e.inradius/ne,Ra(t)),e.k))}function xn(){const e=l.walk;l.rigA=-1,l.cam.pos=[...e.pos],l.cam.yaw=Math.atan2(e.look[0],e.look[2]),l.cam.pitch=Math.asin(e.look[1]);const{right:t,up:a}=bt(l.cam);l.roll=Math.atan2(-y(e.up,t),y(e.up,a))}function kn(e,t,a,o){const s=zt(o.axes),n={right:[...s.right,0],up:[...s.up,0],forward:[...s.ahead,0],pos:ue},r=fe()&&l.rigA>=0&&l.rigA<e.inradius?P(n,"forward",2*e.inradius,e.k):n,i=(c,f)=>H(c,f,e.k),h=[a.right,a.up,t.forward];return{c:h.map(c=>i(r.pos,c)),m:[r.right,r.up,r.forward].flatMap(c=>h.map(f=>i(c,f))),dist:$e(r.pos,t.pos,e.k)/(e.inradius/Math.SQRT2)}}function An(e,t,a,o){const s=zt(a.axes),n=fe()&&l.rigA>=0?s.ahead.map(h=>h*2*a.halves[0]):[0,0,0],r=[t.right,t.up,e.forward],i=n.map((h,c)=>h-o[c]);return{c:r.map(h=>y(i,h)),m:[s.right,s.up,s.ahead].flatMap(h=>r.map(c=>y(h,c))),dist:Math.hypot(...i)}}const Ka=(e,t)=>{const a=Math.cos(l.roll),o=Math.sin(l.roll);return{right:e.map((s,n)=>s*a+t[n]*o),up:t.map((s,n)=>s*a-e[n]*o)}};let ht=null;function Sn(e,t,a){if(fe()){l.frame=bn(e);return}l.roll=0;let o=l.frame;const s=e.inradius/Math.SQRT2;l.fly&&x.size===0&&!ca.dragging&&(o=yt(o,Math.sin(a*.11)*.12*t,Math.sin(a*.07)*.06*t));const n=1.4*s*t;(x.has("w")||x.has("arrowup"))&&(o=P(o,"forward",n,e.k)),(x.has("s")||x.has("arrowdown"))&&(o=P(o,"forward",-n,e.k)),(x.has("d")||x.has("arrowright"))&&(o=P(o,"right",n,e.k)),(x.has("a")||x.has("arrowleft"))&&(o=P(o,"right",-n,e.k)),x.has("space")&&(o=P(o,"up",n,e.k)),x.has("shift")&&(o=P(o,"up",-n,e.k)),l.fly&&x.size===0&&(o=P(o,"forward",.45*s*t,e.k)),!(o===l.frame&&o===ht)&&(ht=wa(e,Te(o,e.k)),l.frame=ht)}function Ft(e){const t=l.pending;if(!t||!e.view(t))return;l.pending=null;const a=l.choice.space;l.choice=t,t.space&&t.space!==a&&_t()}function En(e){l.switchTo??=Y[fo(Y.indexOf(l.choice),Y.length)],e.view(l.switchTo)}function Ln(e){if(!l.switchTo||!e.view(l.switchTo))return!1;const t=l.choice.key;return l.pending=l.switchTo,l.switchTo=null,Ft(e),console.log(`drive: switch ${t}->${l.choice.key} at beat ${l.beats.toFixed(2)}`),!0}const Xa=`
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
`,ie=12,Mn=`#version 300 es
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
uniform vec4 uNormal[${ie}];
uniform mat4 uGlue[${ie}];
const int MAX_LINES = ${q}; // a pillar an axis
uniform vec4 uLineA[MAX_LINES]; // a point on it
uniform vec4 uLineU[MAX_LINES]; // the unit direction along it there
uniform vec4 uLineR[MAX_LINES]; // from lo to hi along it (from a), and its axis
uniform vec3 uLineMap0[MAX_LINES], uLineMap1[MAX_LINES]; // its ends in the room's map, in room units
uniform int uLines;
out vec4 outColour;
${Sa}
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
#define REACH ${Aa.toFixed(2)} // the gem lies within this many uSizes of O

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
#ifdef LITE
  return; // the quick first picture has no rods
#endif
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
    float gw = Rr + .06, dr = dc / uSize;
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
      glow += clear * fade * K_GLOW * .05 * haloOf(gw, dr, ra, scR, lenR, tc / uSize, kickAtBeat(B0)) * gc * window * endGlow(past, gm) * (.15 + .85 * rodWhole(B0)); // (the haze goes with the rod)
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
    for (int f = 0; f < ${ie}; f++) {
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
#ifndef LITE
  // Another room's gem (the eye's own, at t 0, is marched as ever): marching beside it was most of its cost, so ask
  // once whether the ray can hit it at all. The shape is inside the ball of radius GEM_EDGE round the centre.
  if (t > 0.) {
    // the spread is widest a quarter turn out on the sphere, and on the hyperboloid grows all the way to the room's far side
    hit = hitDist(uK > 0. ? .5 * PI : t + min(gExit, uFar)) / (.85 * uSize);
    ball = ${S(ft)} + hit;
    pass = passOf(p, d, vec4(0, 0, 0, 1));
    gBySkip = pass.y >= ball;
  }
#endif
  if (!gBySkip) {
    // the room's time, for thingsAt and the test below. This is the program's only call of atTime: Direct3D inlines
    // turnSlice at every call, and a second one cost half a second of Chrome's compile
    atTime(uTime - uLag * gGem);
#ifndef LITE
    // past .1 the march counts hits on the outer ball itself (heroOf's early return), which the faces do not bound.
    // In the room's map the ray bows away from the straight line between the two ends of its way through the ball, most
    // at the middle (its closest to the centre), so that bow is added to the slab test's margin.
    if (t > 0. && hit < .1) {
      float half_ = halfChord(pass.y, ball);
      vec3 a = chartOf(aheadOf(p, d, pass.x - half_)), b = chartOf(aheadOf(p, d, pass.x + half_));
      gBySkip = gemMissed(a, b, hit + length(chartOf(aheadOf(p, d, pass.x)) - .5 * (a + b)));
    }
#endif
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
      vec3 n = t / uSize > FAR_DETAIL ? vec3(0) : heroFacing(q/uSize); // (a far gem takes its facing from its face: heroSurface)
      vec3 v = normalize(d.xyz - p.xyz * (d.w / p.w)); // the ray's heading, in the room's map
#ifndef LITE
      lit = heroSurface(q / uSize, n, v, beatAt(gGem), t / uSize);
#endif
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
${Xa}
`;rn(We);const He=14,Rn=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uJitter;    // where in the pixel the ray goes, -.5 to .5 (the offline renderer's antialiasing; live 0)
uniform vec3 uPos;
uniform mat3 uView;    // right, up, forward
uniform float uTime;
out vec4 outColour;
${Sa}
#define REACH ${Aa.toFixed(2)} // the gem lies within this of the room's centre
#define STEPS 220
uniform float uReach;  // how far the ray looks: the room's own reach in rooms away (state.ts, CHOICES), in room units
uniform float uHalf;   // half a room across: the view dims into the dark over the last half room
#define FAR_NEON uReach
#define GEM_SKIP .85 // a room whose centre a ray passes by farther than this holds none of the gem (its reach, with the bass)

float footOf(float t) { return max(1.25 / uRes.y * t, 1e-5); }

// The room's faces: each is n·x = d (n outward), and its opposite is face ^ 1. What crosses a face comes back in
// through its opposite, moved by −2d·n and turned by the face's glue (in the turn spaces, the floor and ceiling's).
const int MAX_FACES = ${He};
uniform vec4 uFace[MAX_FACES]; // n, d
uniform mat3 uTurn[MAX_FACES]; // the turn a face's glue gives what crosses it
uniform float uTurned;         // 1 when any face's glue turns

// ---- the room's lines, met whole ----
const int MAX_SEGS = ${q}; // a pillar an axis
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
#ifdef LITE
  return; // the quick first picture has no rods
#endif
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
    float g = R + .06, k = sqrt(g * g + d * d), ra = sqrt(a);
    float gm = haloReach(g, tc), km = sqrt(gm * gm + d * d);
    float most = clear * fade * K_GLOW * .05 * 3.1416 * gm * gm / (ra * km) * L_HALO.x * (1. + L_HAZE.x);
    if (most > .0005) {
      vec3 gc = seamLight(abs(clamp(rc, 0., B.w) - .5 * B.w), B0, tc, 1.5 * k);
      float past = max(-rc, rc - B.w); // the pillar's haze ends with it
      glow += clear * fade * K_GLOW * .05 * haloOf(g, d, ra, sc, len, tc, kickAtBeat(B0)) * gc * endGlow(past, gm) * (.15 + .85 * rodWhole(B0)); // (the haze goes with the rod)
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
#ifndef LITE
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
#endif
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
      vec3 n = t > FAR_DETAIL ? vec3(0) : heroFacing(q); // (a far gem takes its facing from its face: heroSurface)
#ifndef LITE
      colour = heroSurface(q, n, v, beatAt(gGem), t);
#endif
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
${Xa}
`,de=new Map,gt={lite:0,full:2},Tn={flat:Rn,curved:Mn};function ke(e,t=!1){const a=`${e}${t?" lite":""}`;let o=de.get(a);if(!o){const s=t?gt.lite:gt.full,n=_s(Tn[e],fa,t);o=Object.assign(mo(l.deep?Bs(n,e):n,s),{fragment:a}),de.set(a,o)}return o}const Qa=()=>l.choice.space?"curved":"flat",Ge=new Set,Ne={texture:v.createTexture(),frame:v.createFramebuffer()};{v.bindTexture(v.TEXTURE_2D,Ne.texture);const[e,t]=fa?[v.RGBA16F,v.HALF_FLOAT]:[v.RGBA8,v.UNSIGNED_BYTE];v.texImage2D(v.TEXTURE_2D,0,e,4,4,0,v.RGBA,t,null),v.bindFramebuffer(v.FRAMEBUFFER,Ne.frame),v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ne.texture,0),v.bindFramebuffer(v.FRAMEBUFFER,null)}const Be=e=>e.ready()&&Ge.has(e),_n=e=>Be(ke(e.space?"curved":"flat"));function On(e){for(const t of[e,...de.values()])if(!(Ge.has(t)||!t.ready())){v.bindFramebuffer(v.FRAMEBUFFER,Ne.frame),v.viewport(0,0,4,4),v.useProgram(t.program),v.drawArrays(v.TRIANGLES,0,3),Ge.add(t),yo();return}}let ae=null,Ya=1/0,pt=!1;const zn=500,Fn=(e,t)=>{if(pt||e&&e.order===gt.lite)return 1;const a=Math.min(1,Math.max(0,(t-Ya)/zn));return a>=1&&(pt=!0),a};let Za=!1;function Pn(){Za=!0;const t=Qa()==="flat"?"curved":"flat";ke(t)}const Le=document.createElement("div"),ja="position:fixed;right:14px;bottom:12px;font:12px sans-serif;color:#8cf;opacity:.8;pointer-events:none",qn="position:fixed;inset:0;display:grid;place-items:center;font:20px sans-serif;color:#8cf;background:#04050a;pointer-events:none";Le.style.cssText=ja;Le.textContent="building the lights…";document.body.append(Le);function Cn(e){const t=Qa(),a=ke(t),o=_e?["flat","curved"].map(c=>ke(c)):[],s=ae===null&&!_e?ke(t,!0):null;On(a);let n=null;if(Be(a)&&o.every(Be)){if(ae===null){const c=(1-l.beats%1)%1*(6e4/Ce);Ya=e+c}ae=n=a,!Za&&!go&&po&&Pn()}else s&&Be(s)&&(n=s);const r=!n&&ae!==null,i=_e&&ae===null,h=_e&&!n&&(wo.length>0||[...de.values()].some(c=>!c.ready()));return Le.style.cssText=i?qn:ja,Le.style.display=i||(r||h)&&!We.has("clean")?"block":"none",n}const In=()=>({revealed:pt,shown:[...de.entries()].find(([,e])=>e===ae)?.[0]??null,programs:[...de.entries()].map(([e,t])=>[e,uo.get(t)?.(),Ge.has(t)])});function Hn(e,t,a){return vo(K,e,[...Wo,"neon"],[{id:"palette",name:"palette",choices:Se,...t},{id:"neon",name:"neon look",choices:me.map(o=>o.name),...a}])}const wt=Hn(()=>l.knobs,{get:()=>l.paletteAt,set:xo},{get:()=>l.neon.to,set:Ua});function oa(e,t){const a=wt.get(e);wt.set(e,t.find(o=>o>a+1e-6)??t[0]),Ue.showKnobs()}const Va={view:_n},Ue=bo({controls:wt,key:e=>{const t=Y.find(a=>a.key===e);if(t)l.switchTo=null,l.pending=t,Ft(Va);else if(e==="t")oa("lag",on);else if(e==="u")oa("hueShift",sn);else if(e==="g")l.lookWanderOn=!l.lookWanderOn;else return!1;return!0},look:yn,help:()=>({title:l.choice.name,first:"1 to 7 change the room",after:" · T time shift · U hue shift",wander:`look wander ${l.lookWanderOn?"off":"on"}`})}),sa=We.get("spaces")?.split(",");function Nn(e){l.choice=Y.find(t=>t.key===e),l.cam=Ha(),_t(),l.knobs=Ao(K,Io(K),We),Object.assign(l,{fly:!1,hideHere:!1,wander:!1,clock:0,hands:!1}),Ue.buildKnobs(),Ue.show()}const Bn=ko(Y.filter(e=>!sa||sa.includes(e.key)).map(e=>({key:e.key,name:e.name})),Nn),Ja=()=>l.choice.reach*(l.deep?Hs:1),eo=e=>(e%be+be)%be,Dn=10,Gn=e=>{const t=Math.min(1,e%16/2);return Math.floor(e/16)+t*t*(3-2*t)},I=(e,t)=>e.concat(new Array(t-e.length).fill(0));function to(e,t){const a=zt(e.axes),o=se()?Math.min(1,Ve()):0,s=we(),n=oe.feel,r=la(l.level),i=Eo(l),h=se()?Gt(n,s,l.show.tension):Gt({bass:.4+.6*l.show.kick,mid:.5+.5*i.build,high:.5+.5*i.spark,alive:1},l.level,l.show.tension);return{uGemDecay:w("float",l.choice.gemDecay??.3),uWebFog:w("float",l.choice.webFog??1),uHideHere:w("float",l.hideHere?1:0),uRodSteady:w("float",l.rodSteady?1:0),uJitter:w("vec2",...t),uLag:w("float",Na()*be/Wt),uHue:w("float",(hn()+r.hueDepth)/Wt),uKnob:L("float",Array.from($o(l.knobs))),uRig:w("mat3",...a.right,...a.up,...a.ahead),uPal:L("vec3",Do(Mo(),r.spread)),uPalPhase:w("float",(l.drift+Dn*Gn(l.drift))/Bo+l.travel),uGemPos:w("float",Ga()+.5*l.travel),uRodPos:w("float",Da()),uShow:w("vec3",l.show.beat,l.show.bpm,l.show.tension),uSlow:w("vec2",l.drift%ct,da()),uApart:w("float",Math.min(1,l.apart+.45*i.shape+.35*i.surge)),uHear:w("vec4",Math.max(Math.min(1,n.bass*Ve())*s,i.wide,i.surge),Math.max(Math.min(1,n.high*Ve())*s,i.spark),1-(1-n.alive)*o,Lo()),uNeon:L("vec4",Array.from(ks(Ba(),h,xs(oe.sections.mood.density,s)))),uAxis:L("vec4",Array.from({length:q},(c,f)=>e.axes[f]?[...e.axes[f],e.halves[f]]:[0,0,0,0]).flat())}}const na=new Map;function Un(e){let t=na.get(e);if(!t){const a=ba(e).filter(o=>o.axis>=0);t={a:I(a.flatMap(o=>[...o.a,o.axis]),4*q),b:I(a.flatMap(o=>[...o.w,o.len]),4*q),n:a.length},na.set(e,t)}return t}function Wn(e,t){const a=bt(l.cam),o=Ka(a.right,a.up),s=An(a,o,ta(l.choice.flat),l.cam.pos),n=l.choice.flat,r=Math.min(...n.faces.map(h=>h.dist)),i=Un(n);return{uniforms:{uRes:w("vec2",e.width,e.height),uPos:w("vec3",...l.cam.pos),uView:w("mat3",...o.right,...o.up,...a.forward),uTime:w("float",eo(l.clock)),uReach:w("float",(Ja()+.5)*2*r),uHalf:w("float",r),uFaces:w("int",Math.min(n.faces.length,He)),uFace:L("vec4",I(n.faces.flatMap(h=>[...h.normal,h.dist]),4*He)),uSegA:L("vec4",i.a),uSegB:L("vec4",i.b),uSegs:w("int",i.n),uTurn:L("mat3",I(n.faces.flatMap(h=>{const c=vt(h);return[0,1,2].flatMap(f=>[c[0][f],c[1][f],c[2][f]])}),9*He)),uTurned:w("float",n.faces.some(h=>h.screw)?1:0),...to(ta(n),t)},hero:s}}function $n(e,t,a){const o=l.frame,s=Ka(o.right,o.up),n=kn(e,o,s,$t),r=e.k>0?l.laps:1,i=2*e.inradius,h=Kn(e);return{uniforms:{uRes:w("vec2",t.width,t.height),uCam:w("mat4",...s.right,...s.up,...o.forward,...o.pos),uTime:w("float",eo(l.clock)),uK:w("float",e.k),uSize:w("float",e.inradius/Math.SQRT2),uFog:w("float",(l.choice.fog??.25)/r),uFar:w("float",Math.min(e.k>0?ss(e)/2*r:9,(Ja()+.5)*i)),uHalf:w("float",e.inradius),uFaces:w("int",Math.min(e.faces.length,ie)),uNormal:L("vec4",I(e.faces.flatMap(c=>c.normal),4*ie)),uGlue:L("mat4",I(e.faces.flatMap(c=>c.glue),16*ie)),uLineA:L("vec4",h.a),uLineU:L("vec4",h.u),uLineR:L("vec4",h.r),uLineMap0:L("vec3",h.map0),uLineMap1:L("vec3",h.map1),uLines:w("int",h.n),...to($t,a)},hero:n}}const ra=new Map;function Kn(e){let t=ra.get(e);if(!t){const a=ya(e).filter(n=>n.axis>=0),o=e.inradius/Math.SQRT2,s=(n,r)=>{const i=[0,1,2,3].map(f=>Me(r,e.k)*n.a[f]+V(r,e.k)*n.u[f]),h=$e(i,ue,e.k)/o,c=Math.hypot(i[0],i[1],i[2]);return c>1e-12?[i[0],i[1],i[2]].map(f=>f/c*h):[0,0,0]};t={a:I(a.flatMap(n=>n.a),4*q),u:I(a.flatMap(n=>n.u),4*q),r:I(a.flatMap(n=>[n.lo,n.hi,n.axis,0]),4*q),map0:I(a.flatMap(n=>s(n,n.lo)),3*q),map1:I(a.flatMap(n=>s(n,n.hi)),3*q),n:a.length},ra.set(e,t)}return t}function Xn(e,t,a=[0,0]){return e.choice.space?$n(e.choice.space,t,a):Wn(t,a)}function Qn(e,t){const{look:a,extra:o,m:s}=So(e);return{look:a,extra:{...o,streak:1+2.5*oe.feel.high*we(),hero:t,show:[e.drift%ct-(Na()-K[Ko("lag")].init)*be*e.show.bpm*da()/60+oe.sweep*we(),Math.min(1,e.show.tension+.7*oe.feel.mid*we()+.7*s.surge),No(e.drift%ct),Ae("lasers")*(1+2*oe.feel.mid*we()+s.surge)]}}}function Yn(e,t,a,o){const{music:s}=t;Ft(t.ready);const n=o/1e3;e.lookWanderBlend=Ro(e.lookWanderBlend,e.lookWanderOn,a);const{change:r,pace:i,passed:h,lastBeats:c,lastDrift:f}=To(e,t,a,o,1),d=e.level;if(e.clock+=a*(se()?s.clock.bpm/Ce:Ae("speed")*_o(d)),e.apart=pn(e.apart,e.show.tension,h),r&&(r.preset&&Ua((e.neon.to+1)%me.length),En(t.ready)),e.neon.k=Math.min(1,e.neon.k+Math.max(0,e.drift-(f??e.drift))/vs),fe()){const p=t.heldBeat||t.fed&&s.input===null?Math.min(1,Math.max(0,h))*(se()?i:1):a*(se()?s.clock.bpm:Ce*Ae("speed"))*i/60,m=aa(),b=Go(c,e.beats)&&d>=Uo,k=m.at;e.walk=tn(m,p,e.beats,c,b,e.show.tension,(se()?s.clock.bpm:Ce)*i),m.leg&&wn(k,m.at,Mt(m.leg,m.legAt))&&Ln(t.ready)&&(e.walk=aa().pose)}const g=e.choice.space;return g?Sn(g,a,n):vn(a,n),r!==null}let ia=null;Object.assign(window,{spaceInfo:()=>({...Oo(),look:Ba(),lookBase:Ot(),...In()})});zo({page:Ue,step:(e,t,a)=>Yn(l,{...e,ready:Va},t,a),drawScene:e=>{Fo();const t=Cn(e);if(t){v.bindFramebuffer(v.FRAMEBUFFER,Oe.frame),v.viewport(0,0,Oe.width,Oe.height);const a=Xn(l,Oe,qo.jitter);ia=a.hero,Po(t,a.uniforms),v.drawArrays(v.TRIANGLES,0,3)}return t},frameLook:()=>Qn(l,ia),reveal:Fn,restart:()=>{l.walker=null,l.clock=0},bench:Bn});
