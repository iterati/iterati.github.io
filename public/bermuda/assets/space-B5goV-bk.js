import"./modulepreload-polyfill-B5Qt9EMX.js";const g=[{id:"speed",scene:"all",name:"speed",min:0,max:3,init:1,power:1.5},{id:"lag",scene:"all",name:"time shift (share of the cycle a room)",min:0,max:.5,init:1/128,power:3,wander:0},{id:"hueShift",scene:"all",name:"hue shift (turn a room)",min:0,max:1/6,init:1/24,power:2,wander:0},{id:"foldA",scene:"fractal",name:"fold one",min:-1.2,max:1.2,init:.3},{id:"foldB",scene:"fractal",name:"fold two",min:-1.2,max:1.2,init:0},{id:"foldDrift",scene:"fractal",name:"folds drifting",min:0,max:2,init:1},{id:"pushX",scene:"fractal",name:"push one",min:.3,max:1.6,init:1},{id:"pushY",scene:"fractal",name:"push two",min:0,max:1.2,init:.55},{id:"pushZ",scene:"fractal",name:"push three",min:0,max:1.2,init:.3},{id:"grow",scene:"fractal",name:"growth (lacy ↔ dense)",min:3.2,max:1.5,init:2},{id:"puff",scene:"fractal",name:"puff",min:.8,max:2.4,init:1.6},{id:"zoom",scene:"fractal",name:"size",min:2.6,max:1.3,init:1.7},{id:"fractalHue",scene:"fractal",name:"colour",min:0,max:1,init:0},{id:"fractalBand",scene:"fractal",name:"colour range",min:0,max:.6,init:.12},{id:"mirrorX",scene:"fractal",name:"mirror x",min:0,max:1,init:1},{id:"mirrorY",scene:"fractal",name:"mirror y",min:0,max:1,init:1},{id:"mirrorZ",scene:"fractal",name:"mirror z",min:0,max:1,init:1},{id:"sort",scene:"fractal",name:"sort (all ways alike)",min:0,max:1,init:1},{id:"block",scene:"fractal",name:"blocks",min:0,max:1,init:0},{id:"beams",scene:"fractal",name:"beams",min:0,max:1,init:0},{id:"architecture",scene:"fractal",name:"architecture (folds ↔ building)",min:0,max:1,init:0,endsStay:!0},{id:"windows",scene:"fractal",name:"windows",min:.4,max:1.5,init:1},{id:"holesSide",scene:"fractal",name:"holes through the sides",min:0,max:1,init:1},{id:"holesUp",scene:"fractal",name:"shafts down",min:0,max:1,init:1},{id:"storey",scene:"fractal",name:"storeys",min:1,max:3,init:1},{id:"setback",scene:"fractal",name:"setbacks",min:0,max:1,init:0},{id:"levels",scene:"fractal",name:"levels",min:1,max:4,init:3},{id:"shift",scene:"fractal",name:"shift each level",min:0,max:1,init:0},{id:"twist",scene:"fractal",name:"turn each level",min:-1,max:1,init:0},{id:"pulses",scene:"neon",name:"pulses a room",min:0,max:6,init:2},{id:"pulseSharp",scene:"neon",name:"pulse sharpness",min:1,max:12,init:3},{id:"thick",scene:"neon",name:"thickness",min:.006,max:.14,init:.045,power:1.6},{id:"glow",scene:"neon",name:"glow",min:0,max:3,init:1},{id:"shapes",scene:"neon",name:"shapes",min:0,max:1.6,init:1},{id:"neonHue",scene:"neon",name:"colour",min:0,max:1,init:0},{id:"neonRun",scene:"neon",name:"colours down a pillar",min:0,max:3,init:1},{id:"reach",scene:"neon",name:"how far it shows",min:.6,max:.08,init:.3},{id:"pattern",scene:"neon",name:"pattern (bands · tiles · folds)",min:0,max:2,init:1},{id:"detail",scene:"neon",name:"pattern detail",min:0,max:4,init:2},{id:"cells",scene:"neon",name:"pattern cells round",min:1,max:8,init:3},{id:"flow",scene:"neon",name:"pattern flow (rooms a cycle)",min:-4,max:4,init:1}],Ge=[{name:"coral",scene:"fractal",values:{mirrorX:1,mirrorY:1,mirrorZ:1,sort:1,block:0,beams:0,grow:2,puff:1.6,pushX:1,pushY:.55,pushZ:.3,foldA:.3,foldB:0,zoom:1.7,architecture:0}},{name:"citadel",scene:"fractal",values:{mirrorX:1,mirrorY:1,mirrorZ:1,sort:1,block:1,beams:0,grow:2.3,puff:1.1,pushX:1,pushY:.4,pushZ:.15,foldA:.08,foldB:.04,zoom:1.6,architecture:0}},{name:"sponge",scene:"fractal",values:{mirrorX:1,mirrorY:1,mirrorZ:1,sort:1,block:.35,beams:.9,grow:3,puff:1.2,pushX:1.2,pushY:1.2,pushZ:.6,foldA:0,foldB:0,zoom:1.5,architecture:0}},{name:"spires",scene:"fractal",values:{mirrorX:1,mirrorY:0,mirrorZ:.4,sort:.3,block:.7,beams:.2,grow:2.2,puff:1.2,pushX:1,pushY:1.1,pushZ:.2,foldA:.7,foldB:.25,zoom:1.8,architecture:0}},{name:"menger",scene:"fractal",values:{architecture:1,windows:1,holesSide:1,holesUp:1,storey:1,setback:0,levels:3,shift:0,twist:0}},{name:"tower",scene:"fractal",values:{architecture:1,windows:.9,holesSide:1,holesUp:0,storey:2.2,setback:.6,levels:3,shift:0,twist:0}},{name:"ziggurat",scene:"fractal",values:{architecture:1,windows:.7,holesSide:1,holesUp:.3,storey:1.4,setback:1,levels:3,shift:0,twist:0}},{name:"arcology",scene:"fractal",values:{architecture:1,windows:1.2,holesSide:1,holesUp:1,storey:1,setback:.3,levels:3.5,shift:.35,twist:.25}},{name:"hive",scene:"fractal",values:{architecture:1,windows:1.35,holesSide:.8,holesUp:1,storey:1.6,setback:0,levels:4,shift:.8,twist:-.6}}],te=(e,t)=>e.min+(e.max-e.min)*Math.min(1,Math.max(0,t))**(e.power??1),U=(e,t)=>Math.min(1,Math.max(0,(t-e.min)/(e.max-e.min)))**(1/(e.power??1)),Be=()=>g.map((e,t)=>{const a=U(e,e.init);return{set:a,now:a,rate:.021+.013*(t*.618034%1),phase:t*2.399}}),gt=.18;function vt(e,t,a,o){const n=1-Math.exp(-3*t);for(const[r,i]of e.entries()){const l=g[r],h=Math.min(gt*(l.wander??1),l.endsStay?Math.min(i.set,1-i.set):1/0),f=o?Math.min(1,Math.max(0,i.set+h*Math.sin(a*i.rate*2*Math.PI+i.phase))):i.set;i.now+=(f-i.now)*n}}const xt=e=>g.map((t,a)=>te(t,e[a].now)),he=e=>g.findIndex(t=>t.id===e),yt=`uniform float uKnob[${g.length}];
${g.map((e,t)=>`#define K_${e.id.replace(/[A-Z]/g,a=>"_"+a).toUpperCase()} uKnob[${t}]`).join(`
`)}
`,ne=(1+Math.sqrt(5))/2,pe=[0,0,0,1],R=(e,t,a)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+a*e[3]*t[3],ae=(e,t)=>t===1?Math.cos(e):Math.cosh(e),L=(e,t)=>t===1?Math.sin(e):Math.sinh(e);function We(e,t,a){const o=R(e,t,a);return a===1?Math.acos(Math.min(1,Math.max(-1,o))):Math.acosh(Math.max(1,-o))}const q=(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a,e[3]+t[3]*a],P=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t],H=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function C(e,t){const a=[0,0,0,0];for(let o=0;o<4;o++)for(let n=0;n<4;n++)a[n]+=e[o*4+n]*t[o];return a}function Qe(e,t){const a=new Array(16).fill(0);for(let o=0;o<4;o++)for(let n=0;n<4;n++)for(let r=0;r<4;r++)a[o*4+n]+=e[r*4+n]*t[o*4+r];return a}function bt(e,t){const a=new Array(16);for(let o=0;o<4;o++)for(let n=0;n<4;n++)a[o*4+n]=e[n*4+o]*(n===3?t:1)*(o===3?t:1);return a}function Et(e,t){const[a,o,n]=e,r=Math.cos(t),i=Math.sin(t),l=1-r;return[l*a*a+r,l*a*o+n*i,l*a*n-o*i,0,l*a*o-n*i,l*o*o+r,l*o*n+a*i,0,l*a*n+o*i,l*o*n-a*i,l*n*n+r,0,0,0,0,1]}function St(e,t,a){const o=ae(t,a),n=L(t,a),r=H.slice();for(let i=0;i<3;i++){for(let l=0;l<3;l++)r[i*4+l]+=(o-1)*e[l]*e[i];r[i*4+3]=-a*n*e[i]}for(let i=0;i<3;i++)r[12+i]=n*e[i];return r[15]=o,r}function Tt(e,t){const a=H.slice(),o=[e[0],e[1],e[2],t*e[3]];for(let n=0;n<4;n++)for(let r=0;r<4;r++)a[n*4+r]-=2*e[r]*o[n];return a}const x=(()=>{const e=[];for(const a of[1,-1])for(const o of[ne,-ne])e.push([0,a,o],[a,o,0],[o,0,a]);const t=Math.hypot(1,ne);return e.map(a=>a.map(o=>o/t))})();function At(e,t){const a=(1+Math.cos(e))/(1-1/Math.sqrt(5));return t===1?Math.acos(Math.sqrt(a)):Math.acosh(Math.sqrt(a))}function Mt(e,t,a){return a===1?[-Math.cos(t)*e[0],-Math.cos(t)*e[1],-Math.cos(t)*e[2],Math.sin(t)]:[-Math.cosh(t)*e[0],-Math.cosh(t)*e[1],-Math.cosh(t)*e[2],-Math.sinh(t)]}const we=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],_t=1/Math.sqrt(5),j=(e,t)=>Math.abs(we(x[e],x[t])-_t)<1e-9;function Rt(e,t){const a=[];for(let o=0;o<12;o++)for(let n=o+1;n<12;n++)for(let r=n+1;r<12;r++){if(!j(o,n)||!j(n,r)||!j(o,r))continue;const i=[0,1,2].map(w=>x[o][w]+x[n][w]+x[r][w]),l=Math.hypot(...i),h=i.map(w=>w/l),f=we(x[o],h),u=t===1?Math.atan(Math.tan(e)/f):Math.atanh(Math.tanh(e)/f);a.push({at:[L(u,t)*h[0],L(u,t)*h[1],L(u,t)*h[2],ae(u,t)],faces:[o,n,r]})}return a}function re(e,t,a,o,n){const r=At(o,a),i=x.map(f=>Mt(f,r,a)),l=x.map((f,u)=>{if(n==="mirror")return{normal:i[u],glue:Tt(i[u],a),partner:u};const w=Qe(St(f,2*r,a),Et(f,n)),oe=x.findIndex(wt=>we(f,wt)<-.99);return{normal:i[u],glue:bt(w,a),partner:oe}}),h=[];for(let f=0;f<12;f++)for(let u=f+1;u<12;u++)j(f,u)&&h.push({faces:[f,u],cos:R(i[f],i[u],a)});return{id:e,name:t,k:a,faces:l,edges:h,inradius:r,mirrored:n==="mirror",screw:n==="mirror"?0:n}}const Ot=[re("poincare","Poincaré dodecahedral space",1,2*Math.PI/3,Math.PI/5),re("mirrored","Mirrored dodecahedron",-1,Math.PI/2,"mirror"),re("seifert-weber","Seifert–Weber space",-1,2*Math.PI/5,3*Math.PI/5)];function kt(e,t){let a=H,o=t;for(let n=0;n<32;n++){let r=-1,i=-1e-12;if(e.faces.forEach((l,h)=>{const f=R(o,l.normal,e.k);f<i&&([i,r]=[f,h])}),r<0)break;a=Qe(e.faces[r].glue,a),o=C(e.faces[r].glue,o)}return a}const Ye={right:[1,0,0,0],up:[0,1,0,0],forward:[0,0,1,0],pos:pe},Ft=(e,t,a,o)=>{const n=ae(a,o),r=L(a,o);return{...e,pos:q(P(e.pos,n),e[t],r),[t]:q(P(e[t],n),e.pos,-o*r)}},T=Ft;function ge(e,t,a){const o=(h,f,u)=>[q(P(h,Math.cos(u)),f,Math.sin(u)),q(P(f,Math.cos(u)),h,-Math.sin(u))],[n,r]=o(e.forward,e.right,t),[i,l]=o(n,e.up,a);return{pos:e.pos,right:r,up:l,forward:i}}function ve(e,t){const a=h=>P(h,1/Math.sqrt(Math.abs(R(h,h,t)))),o=a(e.pos),n=(h,f,u)=>q(h,f,-R(h,f,t)/u),r=a(n(e.forward,o,t)),i=a(n(n(e.right,o,t),r,1)),l=a(n(n(n(e.up,o,t),r,1),i,1));return{pos:o,forward:r,right:i,up:l}}function Lt(e,t){const a=kt(e,t.pos);return a===H?t:ve({pos:C(a,t.pos),right:C(a,t.right),up:C(a,t.up),forward:C(a,t.forward)},e.k)}H.map(e=>-e);function qt(e){const t=e.k,a=e.inradius,n=x.filter((l,h)=>x.findIndex(f=>l[0]+f[0]===0&&l[1]+f[1]===0&&l[2]+f[2]===0)>h).map((l,h)=>({a:pe,u:[...l,0],lo:-a,hi:a,axis:h}));if(e.id==="projective")return n;const r=Rt(a,t),i=[];return r.forEach((l,h)=>r.forEach((f,u)=>{if(u<=h||l.faces.filter(oe=>f.faces.includes(oe)).length<2)return;const w=q(f.at,l.at,-R(f.at,l.at,t)/t);i.push({a:l.at,u:P(w,1/Math.sqrt(R(w,w,t))),lo:0,hi:We(l.at,f.at,t),axis:-1})})),[...n,...i]}const Me=e=>{const t=Math.hypot(...e);return e.map(a=>a/t)},K=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],O=(e,t,a=0)=>e.flatMap(o=>[o,o.map(n=>-n)]).map(o=>({normal:Me(o),dist:t(Me(o)),screw:a})),E=[1,-1],je={id:"rhombic",faces:O([[1,1,0],[1,-1,0],[0,1,1],[0,1,-1],[1,0,1],[1,0,-1]],()=>Math.SQRT2),corners:[...[0,1,2].flatMap(e=>E.map(t=>[0,1,2].map(a=>a===e?2*t:0))),...E.flatMap(e=>E.flatMap(t=>E.map(a=>[e,t,a])))],edge:Math.sqrt(3)},G=Math.SQRT2/(Math.sqrt(3)/2),Pt={id:"truncated",faces:[...O([[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1]],()=>Math.SQRT2),...O([[1,0,0],[0,1,0],[0,0,1]],()=>G)],corners:[0,1,2].flatMap(e=>[0,1,2].filter(t=>t!==e).flatMap(t=>E.flatMap(a=>E.map(o=>{const n=[0,0,0];return n[t]=a*G/2,n[3-e-t]=o*G,n})))),edge:G/Math.SQRT2},b=Math.SQRT2;function Ze(e,t){return{id:e,faces:[...O([[1,0,0],[0,0,1]],()=>b),...O([[0,1,0]],()=>b,t)],corners:E.flatMap(a=>E.flatMap(o=>E.map(n=>[a*b,o*b,n*b]))),edge:2*b}}const se=b/Math.cos(Math.PI/6);function Ve(e,t){return{id:e,faces:[...O([0,1,2].map(a=>[Math.cos(a*Math.PI/3),0,Math.sin(a*Math.PI/3)]),()=>b),...O([[0,1,0]],()=>b,t)],corners:E.flatMap(a=>[0,1,2,3,4,5].map(o=>{const n=Math.PI/6+o*Math.PI/3;return[se*Math.cos(n),a*b,se*Math.sin(n)]})),edge:se}}const zt=Ze("half-turn",Math.PI),It=Ze("quarter-turn",Math.PI/2),Nt=Ve("third-turn",2*Math.PI/3),Ct=Ve("sixth-turn",Math.PI/3),Je=[[1,0,0],[0,1,0],[0,0,1]],Kt=(e,t)=>[K(e[0],t),K(e[1],t),K(e[2],t)],Ut=(e,t)=>e.map(a=>[0,1,2].map(o=>a[0]*t[0][o]+a[1]*t[1][o]+a[2]*t[2][o]));function Ht(e,t){const a=Math.cos(t),o=Math.sin(t),[n,r,i]=e,l=1-a;return[[a+l*n*n,l*n*r-o*i,l*n*i+o*r],[l*n*r+o*i,a+l*r*r,l*r*i-o*n],[l*n*i-o*r,l*r*i+o*n,a+l*i*i]]}const et=e=>e.screw?Ht(e.normal,-e.screw):Je,$t=(e,t)=>e.faces.map(a=>a.dist-K(a.normal,t));function Xt(e,t){let a=t,o=Je;for(let n=0;n<32;n++){const r=$t(e,a),i=r.indexOf(Math.min(...r));if(r[i]>=0)break;const l=e.faces[i],h=et(l);a=Kt(h,a.map((f,u)=>f-2*l.dist*l.normal[u])),o=Ut(h,o)}return{pos:a,turn:o}}const Dt=e=>Math.atan2(e[0][2],e[0][0]),tt=44;function Gt(e){const t=(n,r)=>Math.abs(K(n.normal,r)-n.dist)<1e-9,a=e.faces.filter((n,r)=>r%2===0).map((n,r)=>({a:n.normal.map(i=>-i*n.dist),w:n.normal,len:2*n.dist,axis:r})),o=[];return e.corners.forEach((n,r)=>e.corners.forEach((i,l)=>{if(l<=r||e.faces.filter(f=>t(f,n)&&t(f,i)).length<2)return;const h=Math.hypot(i[0]-n[0],i[1]-n[1],i[2]-n[2]);o.push({a:n,w:[(i[0]-n[0])/h,(i[1]-n[1])/h,(i[2]-n[2])/h],len:h,axis:-1})})),[...a,...o]}const S=[{id:"neon",name:"neon: pillars from room to room with light streaming down them, shapes turning and changing at the centre"},{id:"fractal",name:"fractal: folds of itself, or a building carved like a Menger sponge, slowly changing"}],at=1.25,ot=Math.SQRT2,_e=2*ot,M=80,Re=7,Oe=.8,Bt=e=>{const t=Math.hypot(...e);return e.map(a=>a/t)};function nt(e){const t=e.faces.filter((a,o)=>o%2===0);return{axes:t.map(a=>a.normal),halves:t.map(a=>a.dist),screws:t.map(a=>a.screw),mirrored:!1}}nt(je);function Wt(e){return{axes:x.filter((t,a)=>x.findIndex(o=>t[0]+o[0]===0&&t[1]+o[1]===0&&t[2]+o[2]===0)>a),halves:[0,1,2,3,4,5].map(()=>ot),screws:[0,1,2,3,4,5].map(()=>e.screw),mirrored:e.mirrored}}const B=(1+Math.sqrt(5))/2,W=e=>[e,[e[1],e[2],e[0]],[e[2],e[0],e[1]]],A=e=>{const t=[];for(const a of e)for(const o of[1,-1])for(const n of[1,-1])for(const r of[1,-1]){const i=[a[0]*o,a[1]*n,a[2]*r];t.some(l=>l.every((h,f)=>Math.abs(h-i[f])<1e-9))||t.push(i)}return t},Qt=[{vertices:A(W([1,0,0])),normal:[1,1,1]},{vertices:[...A([[1,1,1]]),...A(W([2,0,0]))],normal:[1,1,0]},{vertices:A(W([0,1,B])),normal:[1,1,1]},{vertices:[...A([[1,1,1]]),...A(W([0,1/B,B]))],normal:[0,1,B]},{vertices:A([[1,1,1]]),normal:[1,0,0]}],k=Qt.map(({vertices:e,normal:t})=>{const a=Bt(t),o=Math.max(...e.map(h=>h[0]*a[0]+h[1]*a[1]+h[2]*a[2])),n=e.map(h=>h.map(f=>f/o)),r=(h,f)=>Math.hypot(h[0]-f[0],h[1]-f[1],h[2]-f[2]);let i=1/0;n.forEach((h,f)=>n.forEach((u,w)=>w>f&&(i=Math.min(i,r(h,u)))));const l=[];return n.forEach((h,f)=>n.forEach((u,w)=>w>f&&r(h,u)<i*1.001&&l.push([h,u]))),l}),I=e=>Number.isInteger(e)?`${e}.`:`${e}`,ke=e=>S.findIndex(t=>t.id===e),rt=`
${yt}
uniform int uScene;
#define NEON ${ke("neon")}
#define FRACTAL ${ke("fractal")}
uniform float uFlow, uFlowRate; // the neon patterns' clock, seconds at their flow (rooms a cycle), and its rate now
uniform float uHideHere; // 1: the room the eye is in is left empty, so only its copies show
uniform float uLag;        // seconds of delay for every room unit a ray has come
uniform vec4 uAxis[${Re}];     // the lines through opposite faces' centres, in the room's frame, and how far out their faces are
uniform float uScrew[${Re}]; // how far each axis's glue turns what goes one room along it
uniform float uMirror;     // 1: every wall a mirror
float gT;                  // the scene's time at the point being asked about; set by atTime
float gFoot;               // how wide a pixel is there, in room units; set by the renderer
float gAway;               // how far the ray has come, in room units; set by the renderer
uniform float uHue; // how far round the colour wheel things turn, per room unit away
uniform float uLevel; // the drawn picture's pixels per screen pixel (it's stretched to the screen)

// the geometry, from the renderer: a point of the room (room units) as a point of the space; how far apart two
// points are, as a number that grows with the distance, and that number as the distance in room units; and
// the point along axis u, out by w across it (screwOf: slide along u, then out)
vec4 liftOf(vec3 q);
float gapOf(vec4 a, vec4 b);
float apartOf(float gap);
vec4 screwOf(vec3 u, float along, vec3 w);

#define PERIOD ${I(M)}
#define TAU 6.28318531
#define BEAT (TAU / PERIOD) // once a cycle, in radians a second
mat2 turn2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

// a frame across axis u: e1, e2 and u right-handed
mat2x3 acrossOf(vec3 u) {
  vec3 e1 = normalize(cross(u, abs(u.y) < .9 ? vec3(0, 1, 0) : vec3(1, 0, 0)));
  return mat2x3(e1, cross(u, e1));
}
mat2 gFoldA, gFoldB;
void atTime(float T) {
  gT = T;
  if (uScene == FRACTAL) {
    gFoldA = turn2(K_FOLD_A + .25 * K_FOLD_DRIFT * sin(T * BEAT * 2.));
    gFoldB = turn2(K_FOLD_B + .2 * K_FOLD_DRIFT * sin(T * BEAT + 1.));
  }
}

// ---- Things met whole, a room at a time ----
// Marching past thin things takes many small steps. Instead, as the ray enters each room, work out where it
// passes each one once: how far along it comes closest, and how close. That's exact in every geometry, and gives
// the hit, a soft edge and the glow around it in one go. What it meets waits in a queue, nearest first, and is drawn when the march gets that far, so
// it still sits in front of or behind the fractal as it should.
vec2 passOf(vec4 p, vec4 d, vec4 X); // from p heading d: how far along the ray it comes closest to X, and how close
float halfChord(float near, float r); // half the length of the ray inside a ball of radius r it passes near from
float fadeOf(float t);                // how much of a thing at ray distance t shows through the fog
float footOf(float t);                // a pixel's width at ray distance t, in room units
vec3 chartOf(vec4 p);                 // a point of the space in the room's map, in room units
vec4 aheadOf(vec4 p, vec4 d, float s);
vec2 aroundOf(vec4 p, vec3 u); // how far along axis u p is, and how far out from it, in room units // s room units along the ray from p heading d

vec3 paintOf(float id);
vec3 shifted(vec3 c, float away);

#define QUEUE 4
const vec3 FOG = vec3(.015, .02, .04);
float qT[QUEUE]; // where, as ray distance
vec3 qC[QUEUE];  // the light it sends, already times how much it covers
float qA[QUEUE]; // how much light from behind it stops
int qN = 0;
void drawNow(vec3 c, float a, inout vec3 sum, inout float clear) {
  sum += clear * c;
  clear *= 1. - a;
}
// the nearest QUEUE wait; anything further than all of them is drawn now, a little out of order
void meet(float t, vec3 c, float a, inout vec3 sum, inout float clear) {
  if (qN == QUEUE) {
    if (t >= qT[QUEUE - 1]) { drawNow(c, a, sum, clear); return; }
    drawNow(qC[QUEUE - 1], qA[QUEUE - 1], sum, clear);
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
    drawNow(qC[0], qA[0], sum, clear);
    for (int i = 0; i < QUEUE - 1; i++) { qT[i] = qT[i + 1]; qC[i] = qC[i + 1]; qA[i] = qA[i + 1]; }
    qN--;
  }
}
// The fractal: a fold machine, seven times over. Each fold runs through stages, each weighted from off (0) to on
// (1) by a knob, so the classic fractals are points in one space and it morphs smoothly between them:
//   mirrors, one an axis (all three on: the same every way; some off: it leans, and grows spires one way)
//   the sort (an octahedral fold: all three axes alike)
//   the turns (drifting with time, so it slowly changes)
//   then grown by K_GROW and pushed out.
// What's left is measured against a ball, a block or beams (the Menger sponge's), mixed by the knobs: balls make
// coral, blocks make citadels, beams make lattices. It's kept inside FRACTAL_EDGE of the centre, a ball there.
vec2 foldsOf(vec3 q) {
  // each fold grows (by K_GROW) and pushes, so unshrunk it reaches at most |push| / (grow − 1) out: shrink it
  // by at least enough to keep that inside FRACTAL_EDGE, or it would be cut off flat there
  vec3 push = vec3(K_PUSH_X, K_PUSH_Y, K_PUSH_Z);
  float zoom = max(K_ZOOM, length(push) / (K_GROW - 1.) / ${I(Oe*.9)});
  vec3 p = q * zoom;
  vec3 mirror = vec3(K_MIRROR_X, K_MIRROR_Y, K_MIRROR_Z);
  float s = 1., trap = 1e5;
  for (int i = 0; i < 7; i++) {
    p = mix(p, abs(p), mirror);
    // a stage that's off is skipped (the same for every pixel, so it costs nothing to ask)
    if (K_SORT > 0.) {
      vec3 sorted = p;
      if (sorted.x < sorted.y) sorted.xy = sorted.yx;
      if (sorted.x < sorted.z) sorted.xz = sorted.zx;
      if (sorted.y < sorted.z) sorted.yz = sorted.zy;
      p = mix(p, sorted, K_SORT);
    }
    p.xy = gFoldA * p.xy;
    p.yz = gFoldB * p.yz;
    p = p * K_GROW - push;
    s *= K_GROW;
    trap = min(trap, dot(p, p));
  }
  // what it's built of: a ball, a block, beams
  vec3 a = abs(p);
  float ball = length(p) - K_PUFF;
  float block = max(a.x, max(a.y, a.z)) - K_PUFF * .75;
  float beams = min(max(a.x, a.y), min(max(a.y, a.z), max(a.x, a.z))) - K_PUFF * .3;
  float d = mix(mix(ball, block, K_BLOCK), beams, K_BEAMS);
  // the folds stretch distances unevenly when they're only part on: then step a little short (by how far the
  // furthest from whole is, 4w(1 − w))
  vec4 w4 = vec4(mirror, K_SORT);
  vec4 part = 4. * w4 * (1. - w4);
  d = (1. - .2 * max(max(part.x, part.y), max(part.z, part.w))) * d / s / zoom;
  d = max(d, length(q) - ${I(Oe)});
  // its shade, from how close the folds came: smooth, with no wrap round the wheel to flicker from pixel to pixel
  return vec2(d, 30. + clamp(sqrt(trap) * .25, 0., .99));
}

// The building: a Menger sponge, loosened. A block (or tiers of blocks, stepped in as they rise) has tunnels
// carved through it, three to a cell, each cell split in three again for the next level. Each part of that rule
// is a knob: which ways the tunnels run (through the sides: windows; down: shafts), how wide they are, how
// squashed they are up and down (storeys), how many levels (the last opening by the knob's fraction), and each
// level shifted and turned against the last, drifting with the folds' drift, which is where it turns alien.
// It's a handful of plain sums a level, cheaper than the folds. Half its width is .45, so its corners stay
// inside FRACTAL_EDGE.
vec2 archOf(vec3 q) {
  float h = .45;
  vec3 p = q / h;
  // the tiers: setback 0 is one plain block; up to 1, four, each narrower and taller than the one before
  float d = 1e5;
  for (int k = 0; k < 4; k++) {
    float fk = float(k);
    float half_ = 1. - K_SETBACK * fk * .22;
    float top = mix(1., -1. + .5 * (fk + 1.), K_SETBACK);
    vec3 b = abs(p - vec3(0, (top - 1.) * .5, 0)) - vec3(half_, (top + 1.) * .5, half_);
    d = min(d, length(max(b, 0.)) + min(max(b.x, max(b.y, b.z)), 0.));
  }
  // the carving, in a frame squashed up and down by the storeys (so its distances are divided by them)
  vec3 c = vec3(p.x, p.y * K_STOREY, p.z);
  mat2 twist = turn2(K_TWIST * .5);
  float s = 1., won = 0.;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    if (fi >= K_LEVELS) break;
    float open = clamp(K_LEVELS - fi, 0., 1.); // the last level's tunnels open by the knob's fraction
    if (i > 0) c.xz = twist * c.xz;
    vec3 off = K_SHIFT * (vec3(.31, .17, .53) * (fi + 1.) + .2 * K_FOLD_DRIFT * sin(gT * BEAT * vec3(1, 2, 1) + fi * vec3(1.3, .7, 2.1)));
    vec3 a = mod(c * s + off, 2.) - 1.;
    s *= 3.;
    vec3 r = abs(1. - 3. * abs(a));
    // a tunnel along each axis, where the other two are both far enough out; side ones off take the windows
    // away, the ones down take the shafts away
    float side = (1. - K_HOLES_SIDE) * 3., up = (1. - K_HOLES_UP) * 3.;
    float tunnel = max(max(min(r.y, r.z) - side, min(r.x, r.y) - side), min(r.z, r.x) - up);
    float cut = (tunnel - mix(2.05, 2. - K_WINDOWS, open)) / (s * K_STOREY);
    if (cut > d) { d = cut; won = fi + 1.; }
  }
  // its shade: how high, and how deep the carving that made this surface went
  return vec2(d * h, 30. + clamp(.45 * (p.y + 1.) * .5 + .12 * won, 0., .99));
}
// the fractal: the folds, the building, or (between) both, mixed; only what shows is worked out
vec2 fractalOf(vec3 q) {
  if (K_ARCHITECTURE <= 0.) return foldsOf(q);
  if (K_ARCHITECTURE >= 1.) return archOf(q);
  vec2 a = foldsOf(q), b = archOf(q);
  return mix(a, b, K_ARCHITECTURE);
}


// ---- Neon ----
// Pillars: one down each axis, through the centre and out through the middle of a face. The glue carries the
// middle of a face to the middle of its partner, axis onto axis, so each pillar runs on from room to room without
// a break: a hallway without end in every direction an axis points. Pulses of light stream down them, a whole
// number to a room, so they too run on through the walls. The renderers meet the pillars whole (meetLines); the shapes at the centre are met whole here (meetShapes).
float neonFade(float t); // how much of the neon shows at ray distance t (the renderer's units): it fades sooner
vec3 rainbow(float h) { return clamp(abs(fract(h + vec3(0, 2. / 3., 1. / 3.)) * 6. - 3.) - 1., 0., 1.); }
// the neon's colour at a hue: lit through, a little whiter in the core
vec3 neonColour(float h) {
  vec3 c = rainbow(fract(h));
  return c * c * 2.2 + .1;
}
mat3 spin(vec3 a, float t) {
  float c = cos(t), s = sin(t);
  return mat3(c) + (1. - c) * outerProduct(a, a) + s * mat3(0, a.z, -a.y, -a.z, 0, a.x, a.y, -a.x, 0);
}
#define SHAPE_THIN .012 // the shapes' lines, room units
// the five solids' edges, each scaled so its faces are 1 from its centre (contents.ts, SHAPE_EDGES)
const vec3 SHAPE_A[${k.flat().length}] = vec3[](${k.flat().map(([e])=>`vec3(${e.map(I).join(", ")})`).join(", ")});
const vec3 SHAPE_B[${k.flat().length}] = vec3[](${k.flat().map(([,e])=>`vec3(${e.map(I).join(", ")})`).join(", ")});
const int SHAPE_AT[6] = int[](${[0,...k.map((e,t)=>k.slice(0,t+1).flat().length)].join(", ")});
// At the centre, two shapes one inside the other, turning opposite ways; every sixteen seconds each shrinks away
// and comes back as the next. They lie within .56·K_SHAPES of the centre, small enough that the room's map is
// near enough flat there: so the ray's stretch through that ball is taken as straight in the map, and each edge
// is met as two straight lines meet, as the flat pillars are (shader.ts, meetLines). The ray comes in to the room
// at ray distance t0 (the renderer's units, unit of them to a room unit) and crosses len room units of it.
void meetShapes(vec4 p, vec4 d, float len, float t0, float unit, inout vec3 sum, inout float clear, inout vec3 glow) {
  if (K_SHAPES < .01) return;
  float ballR = .56 * K_SHAPES;
  vec2 c = passOf(p, d, liftOf(vec3(0)));
  if (c.y >= ballR) return;
  float h = halfChord(c.y, ballR);
  float s0 = max(c.x - h, 0.), s1 = min(c.x + h, len);
  if (s1 <= s0) return;
  vec3 m0 = chartOf(aheadOf(p, d, s0)), m1 = chartOf(aheadOf(p, d, s1));
  float L = length(m1 - m0);
  if (L < 1e-6) return;
  vec3 v = (m1 - m0) / L;
  float scale = (s1 - s0) / L; // room units along the ray for each along the straight stretch
  float T = uTime - uLag * (t0 / unit + s0);
  float at = T / PERIOD * 5.;
  int slot = int(floor(at));
  float f = fract(at), grow = smoothstep(0., .2, f) * smoothstep(1., .8, f);
  if (grow < .01) return;
  float hue0 = T / PERIOD * 2. + K_NEON_HUE;
  for (int k = 0; k < 2; k++) {
    int shape = (slot + 2 * k) % 5;
    mat3 M = k == 0 ? spin(normalize(vec3(1, 2, 3)), BEAT * 3. * T) : spin(normalize(vec3(-2, 1, 1)), -BEAT * 5. * T);
    float r = (k == 0 ? .28 : .16) * grow * K_SHAPES;
    vec3 col = neonColour(hue0 + float(k) * .5);
    for (int e = SHAPE_AT[shape]; e < SHAPE_AT[shape + 1]; e++) {
      vec3 a = M * SHAPE_A[e] * r, b = M * SHAPE_B[e] * r;
      float segL = length(b - a);
      vec3 w = (b - a) / segL, m = m0 - a;
      float vw = dot(v, w), mw = dot(m, w);
      vec3 vp = v - w * vw, mp = m - w * mw;
      float aa = dot(vp, vp);
      if (aa < 1e-8) continue;
      float bb = dot(mp, vp), sc = -bb / aa;
      float dd = sqrt(max(dot(mp, mp) - bb * bb / aa, 0.));
      float tc = t0 + (s0 + clamp(sc, 0., L) * scale) * unit;
      float fade = neonFade(tc);
      if (fade < .02) continue;
      // the glow, a little: the edges lie close together
      float g = SHAPE_THIN + .03, kk = sqrt(g * g + dd * dd), ra = sqrt(aa);
      float rc = mw + vw * sc;
      float sumG = g * g * (atan(ra * (L - sc) / kk) + atan(ra * sc / kk)) / (ra * kk);
      sumG *= smoothstep(-4. * g, 0., rc) * smoothstep(segL + 4. * g, segL, rc);
      glow += clear * fade * K_GLOW * .1 * sumG * col;
      // the hit
      float foot = footOf(tc);
      if (dd >= SHAPE_THIN + .5 * foot) continue;
      float s = dd < SHAPE_THIN ? sc - sqrt((SHAPE_THIN * SHAPE_THIN - dd * dd) / aa) : sc;
      if (s < 0. || s >= L) continue;
      float r_ = mw + vw * s;
      if (r_ < 0. || r_ > segL) continue;
      float t = t0 + (s0 + s * scale) * unit;
      foot = footOf(t);
      float cover = clamp((SHAPE_THIN - dd) / foot + .5, 0., 1.) * min(1., 2. * SHAPE_THIN / foot);
      fade = neonFade(t);
      meet(t, cover * mix(FOG, shifted(col, t / unit), fade), cover, sum, clear);
    }
  }
}

// ---- The neon's patterns ----
// A pillar's surface as uv: x along it (a room is 1, from its centre), y round it (a turn is 1), turned with the
// screw so a copy's surface lines up with the next room's. Every pattern repeats a whole number of times in each,
// so it meets itself through every wall. Each returns (how lit, 0 to 1; a shift of hue). px is a pixel's size in
// cells: detail finer than a pixel fades to its average, so far pillars are calm, not noise.
float hash2(vec2 c) { return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453); }
// rings along the pillar, as before
vec2 bandsOf(vec2 g, float px) {
  float f = .5 + .5 * cos(TAU * g.x);
  return vec2(mix(f * f, .4, smoothstep(.2, .6, px)), g.x * .02);
}
// a Truchet tree: cells of quarter-circle arcs, some split in four, and some of those again (detail: how deep).
// Which cells split is fixed; each splits over its own short stretch of the detail knob, the split tiles fading in
// over the whole ones, so turning it (or letting it wander) never pops. The flow moves them along.
vec2 truchetTile(vec2 g, vec2 cells, float px, float level) {
  vec2 c = mod(floor(g), cells);
  vec2 f = fract(g) - .5;
  if (hash2(c + 7.3 + level) > .5) f.x = -f.x;
  float d = min(abs(length(f - .5) - .5), abs(length(f + .5) - .5));
  float w = .13, aa = max(px, .02);
  float lit = 1. - smoothstep(w - aa, w + aa, d);
  return vec2(mix(lit, .35, smoothstep(.15, .5, px)), level * .13 + hash2(c) * .06);
}
vec2 truchetOf(vec2 g, vec2 cells, float px) {
  vec2 m = truchetTile(g, cells, px, 0.), last = m;
  float shown = 1.; // how much of the level reached so far shows
  for (int i = 0; i < 4; i++) {
    float h = hash2(mod(floor(g), cells) + float(i) * 31.7);
    if (h >= .55) break; // this cell stays whole
    // its own point on the knob, somewhere in [i, i + .7], and from there .3 to grow in; too fine to see, it doesn't
    shown *= clamp((K_DETAIL - float(i) - h / .55 * .7) / .3, 0., 1.) * smoothstep(.15, .08, px);
    if (shown <= 0.) break;
    g *= 2.; cells *= 2.; px *= 2.;
    vec2 next = truchetTile(g, cells, px, float(i + 1));
    m += shown * (next - last);
    last = next;
  }
  return m;
}
// a Kali fold: each cell folded into itself again and again (detail: how many times), the fold's centre drifting
// once and twice a cycle; lit where the fold's orbit comes close to the axes
vec2 kaliOf(vec2 g, float px, float T) {
  vec2 p = abs(fract(g) * 2. - 1.); // a triangle wave: whole cells, mirrored, so no seams
  vec2 c = vec2(.62 + .16 * sin(T * BEAT * 2.), .52 + .16 * cos(T * BEAT));
  float trap = 1e5, acc = 0., n = K_DETAIL + 2.;
  for (int i = 0; i < 7; i++) {
    if (float(i) >= n) break;
    p = abs(p) / max(dot(p, p), .02) - c;
    // the last fold counts by the knob's fraction, so turning it never pops
    float w = clamp(n - float(i), 0., 1.);
    trap = mix(trap, min(trap, min(abs(p.x), abs(p.y))), w);
    acc += length(p) * w;
  }
  float lit = exp(-trap * 9.);
  return vec2(mix(lit, .3, smoothstep(.08, .3, px)), acc * .03);
}
vec2 patternOf(int k, vec2 uv, vec2 cells, float px, float T) {
  vec2 g = uv * cells;
  if (k == 0) return bandsOf(g, px);
  if (k == 1) return truchetOf(g, cells, px);
  return kaliOf(g, px, T);
}
// the pattern (k, and k + 1 by kf) at cells, and at one more cell along by af
vec2 patternsOf(float k, float kf, vec2 uv, vec2 cells, float af, float px, float T) {
  vec2 m = patternOf(int(k), uv, cells, px, T);
  if (kf > .001) m = mix(m, patternOf(int(k) + 1, uv, cells, px, T), kf);
  if (af > .001) {
    vec2 more = cells + vec2(1, 0);
    vec2 m2 = patternOf(int(k), uv, more, px, T);
    if (kf > .001) m2 = mix(m2, patternOf(int(k) + 1, uv, more, px, T), kf);
    m = mix(m, m2, af);
  }
  return m;
}
// A pillar's colour where the ray meets it: along (room units from the centre, half_ to the face), round (radians),
// its axis, its radius, a pixel's size there, the time there and the flow's clock there.
vec3 pillarColour(float along, float round_, int axis, float R, float foot, float T, float F) {
  float half_ = uAxis[axis].w;
  vec2 uv = vec2(along / (2. * half_) + F / PERIOD, (round_ - uScrew[axis] * along / (2. * half_)) / TAU);
  // cells round, and as many along a room as keeps them about square (two neighbouring counts mixed, so a turn
  // of the knob never jumps)
  float n = floor(K_CELLS), nf = fract(K_CELLS);
  float aspect = 2. * half_ / (TAU * R);
  float px = foot / (TAU * R) * n;
  float k = floor(K_PATTERN), kf = fract(K_PATTERN);
  // the count along follows the thickness, so it too is two neighbouring counts mixed: as the thickness wanders,
  // cells never pop in or out. Round, the count is the cells knob's own (n, and n + 1 by its fraction).
  float al = max(1., n * aspect), al2 = max(1., (n + 1.) * aspect);
  vec2 m = patternsOf(k, kf, uv, vec2(floor(al), n), fract(al), px, T);
  if (nf > .001) m = mix(m, patternsOf(k, kf, uv, vec2(floor(al2), n + 1.), fract(al2), px * (n + 1.) / n, T), nf);
  // the colour runs down the pillar as before, a whole number of times a room; pulses stream along it
  float a = along / (2. * half_);
  float h0 = float(axis) * .17 + T / PERIOD + K_NEON_HUE;
  vec3 c = mix(rainbow(fract(floor(K_NEON_RUN) * a + h0 + m.y)), rainbow(fract(ceil(K_NEON_RUN) * a + h0 + m.y)), fract(K_NEON_RUN));
  float pn = floor(K_PULSES), go = T / PERIOD * 24.;
  float wave = mix(.5 + .5 * cos(TAU * (pn * a - go)), .5 + .5 * cos(TAU * ((pn + 1.) * a - go)), fract(K_PULSES));
  float bright = .35 + 1.4 * pow(wave, K_PULSE_SHARP);
  return (c * c * 2.2 + .1) * bright * (.12 + 1.1 * m.x);
}
// a pillar's colour without its pattern or pulses, for its glow
vec3 pillarHue(float along, int axis, float T) {
  float a = along / (2. * uAxis[axis].w);
  vec3 c = rainbow(fract(K_NEON_RUN * a + float(axis) * .17 + T / PERIOD + K_NEON_HUE));
  return c * c * 2.2 + .1;
}
// only the fractal is marched; the neon is all met whole
vec2 contentsOf(vec3 q) { return fractalOf(q); }

vec3 hue(float x) { return .55 + .45 * cos(6.2832 * x + vec3(0, 2.1, 4.2)); }
vec3 paintOf(float id) {
  return mix(hue(K_FRACTAL_HUE + K_FRACTAL_BAND * fract(id) + uTime / PERIOD), vec3(.95, .9, .8), .3);    // the fractal: a narrow band, drifting
}
// the colour turned round the wheel (about grey) by uHue for every room unit away: far copies drift through hues
vec3 shifted(vec3 c, float away) {
  float a = TAU * uHue * away;
  vec3 k = vec3(.57735);
  return c * cos(a) + cross(k, c) * sin(a) + k * dot(k, c) * (1. - cos(a));
}
// a thing's colour where the ray is now
vec3 tinted(float id) { return shifted(paintOf(id), gAway); }
`,Z=12,Yt=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform mat4 uCam;        // columns: right, up, forward, place
uniform float uTime;
uniform float uK;         // +1 spherical, −1 hyperbolic
uniform float uSize;      // how big the room's things are
uniform float uFog;       // how fast far rooms fade
uniform float uFar;       // how far a ray goes
uniform int uFaces;
uniform vec4 uNormal[${Z}];
uniform mat4 uGlue[${Z}];
const int MAX_LINES = ${tt};
uniform vec4 uLineA[MAX_LINES]; // a point on it
uniform vec4 uLineU[MAX_LINES]; // the unit direction along it there
uniform vec4 uLineR[MAX_LINES]; // from lo to hi along it (from a), and its axis (a pillar) or −1 (an edge)
uniform vec3 uLineMap0[MAX_LINES], uLineMap1[MAX_LINES]; // its ends in the room's map, in room units
uniform int uLines;
out vec4 outColour;
${rt}
#define STEPS 200
#define PI 3.14159265

float form(vec4 a, vec4 b) { return dot(a.xyz, b.xyz) + uK * a.w * b.w; }
float Cos(float t) { return uK > 0. ? cos(t) : cosh(t); }
float Sin(float t) { return uK > 0. ? sin(t) : sinh(t); }
float arcSin(float s) { return uK > 0. ? asin(clamp(s, -1., 1.)) : asinh(s); }
// how far p is from O
float fromO(vec4 p) { return uK > 0. ? acos(clamp(p.w, -1., 1.)) : acosh(max(p.w, 1.)); }

// the point's place in the room's own map: the direction from O and the true distance
vec3 mapOf(vec4 p) {
  float s = length(p.xyz);
  float d = uK > 0. ? atan(s, p.w) : asinh(s);
  return s > 1e-7 ? p.xyz * (d / s) : p.xyz;
}

// the geometry contents.ts asks for, in room units: a point of the room's map as a point of the space; the
// squared chord between two points (4 S²(d/2), which grows with their distance d) and that distance itself;
// and the point a slide of \`along\` down axis u and then w out across it reaches
vec4 liftOf(vec3 q) {
  float l = length(q), s = l * uSize;
  return l > 1e-7 ? vec4(q / l * Sin(s), Cos(s)) : vec4(q * uSize, 1.);
}
float gapOf(vec4 a, vec4 b) { vec4 d = a - b; return max(form(d, d), 0.); }
// the chord is within a percent of the distance at the sizes of things here: on the sphere a little short, which is
// safe; on the hyperboloid a little long, so trimmed
float apartOf(float gap) { return sqrt(gap) / uSize * (uK > 0. ? 1. : .985); }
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
float fadeOf(float t) { return exp(-t * uFog) * (uK > 0. ? smoothstep(uFar, .7 * uFar, t) : 1.); }
float footOf(float t) { return max(1.25 / uRes.y * abs(Sin(t)) / uSize, 1e-5); }
vec3 chartOf(vec4 p) { return mapOf(p) / uSize; }
vec4 aheadOf(vec4 p, vec4 d, float s) { return Cos(s * uSize) * p + Sin(s * uSize) * d; }
vec2 aroundOf(vec4 p, vec3 u) {
  float A = dot(p.xyz, u), out_ = arcSin(length(p.xyz - u * A));
  float a = uK > 0. ? atan(A, p.w) : atanh(clamp(A / p.w, -.999999, .999999));
  return vec2(a, out_) / uSize;
}
vec4 screwOf(vec3 u, float along, vec3 w) {
  float l = length(w), h = l * uSize, a = along * uSize;
  vec3 out_ = l > 1e-7 ? w / l * Sin(h) : vec3(0);
  return vec4(out_ + u * Sin(a) * Cos(h), Cos(a) * Cos(h));
}

// the room's things (contents.ts), in room units: the flat room's size, scaled down to this room
vec2 thingsOf(vec3 q) {
  vec2 h = contentsOf(q / uSize);
  // the fractal is measured in the room's map, which is only nearly flat: step a little short
  return vec2(h.x * uSize * .85, h.y);
}
#define REACH ${at.toFixed(2)} // the fractal lies within this many uSizes of O
vec3 normalOf(vec3 q) {
  vec2 e = vec2(.0008 * uSize, 0);
  return normalize(vec3(
    thingsOf(q + e.xyy).x - thingsOf(q - e.xyy).x,
    thingsOf(q + e.yxy).x - thingsOf(q - e.yxy).x,
    thingsOf(q + e.yyx).x - thingsOf(q - e.yyx).x));
}
vec3 colourOf(float id, float walls) {
  vec3 shift = .5 + .5 * cos(walls * .55 + vec3(0, 2.1, 4.2)); // each room further away a little further round
  if (abs(id - 4.) < .5) return mix(vec3(.35, .8, 1.), shift, .45); // the edges
  return tinted(id);
}

// the light a surface sends back towards the eye, in the room's frame
vec3 litOf(vec3 base, vec3 n, vec3 v) {
  vec3 light = normalize(vec3(.5, .8, -.35));
  float diffuse = max(dot(n, light), 0.);
  float spec = pow(max(dot(reflect(v, n), light), 0.), 32.);
  float rim = pow(1. - max(dot(n, -v), 0.), 3.);
  return base * (.18 + .8 * diffuse) + spec * .6 + rim * base * .5;
}

// ---- the room's lines, met whole ----
// how much of the neon shows at ray distance t: it fades sooner than the rest, since far off so many lines would
// only be a tangle
float neonFade(float t) { return fadeOf(t) * exp(-t * uFog * K_REACH / .3); }
// A ray from p heading d, at s along it, is C(s)·p + S(s)·d. Against a line through a along u, form(x, a) and
// form(x, u) make up how far x is from it: g = form(x, a)² + k·form(x, u)² is cos² of the distance on the sphere,
// cosh² on the hyperboloid. Along the ray that's g(s) = m + X·Cos 2s + Y·Sin 2s: so where the ray comes closest,
// and where it meets a tube round the line, both come out in closed form.
struct Pass { float m, X, Y; };
Pass passLine(vec4 p, vec4 d, vec4 a, vec4 u) {
  float a1 = form(p, a), a2 = form(d, a), b1 = form(p, u), b2 = form(d, u);
  float P = a1 * a1 + uK * b1 * b1, Q = a1 * a2 + uK * b1 * b2, R = a2 * a2 + uK * b2 * b2;
  return Pass((P + uK * R) * .5, (P - uK * R) * .5, Q);
}
float gAt(Pass g, float s) { return g.m + g.X * Cos(2. * s) + g.Y * Sin(2. * s); }
// the distance g stands for
float apartBy(float g) { return uK > 0. ? acos(sqrt(clamp(g, 0., 1.))) : acosh(sqrt(max(g, 1.))); }
// where along the ray it comes closest
float closestOf(Pass g) { return uK > 0. ? .5 * atan(g.Y, g.X) : .5 * atanh(clamp(-g.Y / g.X, -.999999, .999999)); }
// where it comes in to a tube of radius r round the line (only if it comes closer than r)
float intoTube(Pass g, float r) {
  float c = Cos(r);
  c *= c;
  if (uK > 0.) return .5 * (atan(g.Y, g.X) - acos(clamp((c - g.m) / length(vec2(g.X, g.Y)), -1., 1.)));
  float e = c - g.m, bg = g.X * g.X - g.Y * g.Y;
  return .5 * log(max((e - sqrt(max(e * e - bg, 0.))) / (g.X + g.Y), 1e-9));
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
  if (uScene != NEON || neonFade(t0) < .02) return; // not neon, or the whole room is lost in the fog
  float T0 = uTime - uLag * t0 / uSize, F0 = uFlow - uLag * t0 / uSize * uFlowRate;
  // the ray's stretch through the room, in the room's map; there it bends a little
  vec3 m0 = chartOf(p), m1 = chartOf(aheadOf(p, d, len / uSize));
  float bend = .1 * len / uSize + .05, footR = footOf(t0 + len);
  float Rr = K_THICK, R = Rr * uSize;
  // Far off in hyperbolic space a pixel grows to many rooms wide; a pillar that thin beside it barely shows, so
  // it's only hit while it's at least a few percent of one
  bool visible = 2. * Rr > .03 * footR;
  for (int i = 0; i < MAX_LINES; i++) {
    if (i >= uLines) break;
    vec4 A = uLineA[i], U = uLineU[i], L = uLineR[i];
    // near enough to hit, or for its glow to show?
    if (segmentsApart(m0, m1, uLineMap0[i], uLineMap1[i]) > max(Rr + (visible ? footR : 0.), 6. * (Rr + .03)) + bend) continue;
    Pass g = passLine(p, d, A, U);
    float sc = closestOf(g);
    float dc = apartBy(gAt(g, sc));
    float scIn = clamp(sc, 0., len);
    float tc = t0 + scIn;
    float fade = neonFade(tc);
    if (fade < .02) continue;
    float foot = footOf(tc) * uSize;
    // the glow, in room units
    float gw = Rr + .03, dr = dc / uSize;
    float h = .05 * uSize, dh = apartBy(gAt(g, sc + h)) / uSize;
    float a = max((dh * dh - dr * dr) / (.0025), 1e-4), ra = sqrt(a);
    float k = sqrt(gw * gw + dr * dr);
    float most = clear * fade * K_GLOW * .3 * 3.1416 * gw * gw / (ra * k);
    if (most > .004) {
      float rc = alongLine(aheadOf(p, d, scIn / uSize), A, U);
      float lenR = len / uSize, scR = sc / uSize;
      float sumG = gw * gw * (atan(ra * (lenR - scR) / k) + atan(ra * scR / k)) / (ra * k);
      vec3 gc = pillarHue(clamp(rc, L.x, L.y) / uSize, int(L.z), T0);
      glow += clear * fade * K_GLOW * .3 * sumG * shifted(gc, tc / uSize);
    }
    // the hit
    if (!visible || dc >= R + .5 * foot) continue;
    float s = dc < R ? intoTube(g, R) : sc;
    if (s < 0. || s >= len) continue;
    vec4 x = Cos(s) * p + Sin(s) * d;
    float r = alongLine(x, A, U);
    if (r < L.x || r > L.y) continue;
    float t = t0 + s;
    foot = footOf(t) * uSize;
    float cover = clamp((R - dc) / foot + .5, 0., 1.) * min(1., 2. * R / foot);
    float facing = sqrt(max(1. - dc * dc / (R * R), 0.));
    mat2x3 e = acrossOf(U.xyz);
    vec3 c = pillarColour(r / uSize, atan(dot(x.xyz, e[1]), dot(x.xyz, e[0])), int(L.z), Rr, foot / uSize, T0, F0);
    c = shifted(c, t / uSize) * (.6 + .5 * facing);
    meet(t, cover * mix(FOG, c, neonFade(t)), cover, sum, clear);
  }
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - uRes) / uRes.y;
  vec4 p = uCam[3];
  vec4 d = uCam[0] * uv.x + uCam[1] * uv.y + uCam[2] * 1.6;
  d /= sqrt(form(d, d));
  vec3 fog = vec3(.015, .02, .04);
  vec3 glow = vec3(0);
  // what the ray has gathered so far, and how much light from further on still gets through
  vec3 sum = vec3(0);
  float clear = 1.;
  float t = 0., walls = 0.;
  float room = -1.;     // walls crossed when the ray came into this room
  bool past = false;    // getting past a far bit of the fractal it has already drawn, thinner than a pixel
  float far = uFar;
  float pixel = 1.25 / uRes.y; // a pixel's width, as an angle
  for (int i = 0; i < STEPS; i++) {
    // Where the point is against each face: out through one, back in through its partner. And where the ray will
    // leave the room, worked out exactly from where it meets each face's plane.
    float ratio;
    for (int n = 0; n < 4; n++) {
      int worst = -1;
      float least = 0.;
      ratio = 1e5;
      for (int f = 0; f < ${Z}; f++) {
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
    float exit = uK > 0. ? atan(ratio) : ratio < 1. ? atanh(ratio) : 1e5;
    // the room the eye is in, left empty: straight on out of it
    if (uHideHere > 0. && walls < .5) {
      float by = min(exit, far) + .0003 * uSize;
      float c = Cos(by), s = Sin(by);
      vec4 np = c * p + s * d;
      d = c * d - uK * s * p;
      p = np;
      t += by;
      if (t > far) break;
      continue;
    }
    // the things, as they were when the light now arriving left them; only measured up close
    // how wide a pixel's ray has spread by t: once a far edge is thinner than that, draw it a pixel wide and
    // faint in proportion, instead of hitting and missing it from pixel to pixel
    float foot = pixel * abs(Sin(t));
    gFoot = foot / uSize;
    gAway = t / uSize;
    // what was met whole and is now reached
    reach(t, sum, clear);
    if (clear < .06) break;
    // a new room: meet what's in it whole (meetLines; in neon, meetShapes too)
    if (walls != room) {
      room = walls;
      qN = 0;
      meetLines(p, d, exit, t, sum, clear, glow);
      if (uScene == NEON) meetShapes(p, d, exit / uSize, t, uSize, sum, clear, glow);
    }
    float r = fromO(p);
    vec2 h = vec2(uScene == FRACTAL ? r - REACH * uSize : 1e5, 0.);
    if (uScene == FRACTAL && r <= (REACH + .05) * uSize) {
      atTime(uTime - uLag * t / uSize);
      h = thingsOf(mapOf(p));
    }

    float fade = exp(-t * uFog);
    if (uK > 0.) fade *= smoothstep(far, .7 * far, t);
    // neon: everything in it was met whole as the ray came in; stop once it has faded
    if (uScene == NEON) {
      fade *= exp(-t * uFog * K_REACH / .3);
      if (clear * fade < .02) break;
    }
    float hit = max(.003 * uSize, min(foot * .5, .3 * uSize));
    // id 0 is no thing, only how far it's safe to step
    bool near = h.x < hit && h.y > .5;
    if (!near) past = false;
    float by = h.x;
    if (near && past) by = max(abs(h.x), hit * .5);
    else if (near) {
      vec3 base = colourOf(h.y, walls);
      // a far fractal thinner than a pixel covers only part of it, and the ray goes on past
      float cover = min(1., .06 * uSize / foot);
      vec3 lit = base * .6;
      // shade it properly only where it will show; faint far surfaces aren't worth six more measurements
      if (clear * fade > .12) {
        vec3 q = mapOf(p);
        vec3 n = normalOf(q);
        vec3 v = normalize(d.xyz - p.xyz * (d.w / p.w)); // the ray's heading, in the room's map
        lit = litOf(base, n, v);
      }
      reach(t, sum, clear);
      sum += clear * cover * mix(fog, lit, fade);
      clear *= 1. - cover;
      if (clear < .06) break;
      past = true;
      by = max(abs(h.x), hit * .5);
    }
    // step no further than just out of the room
    by = max(min(by, exit + .0003 * uSize), .0004 * uSize);
    if (qN > 0) by = min(by, max(qT[0] - t, 0.) + .0002 * uSize); // stop where the next thing met whole is
    float c = Cos(by), s = Sin(by);
    vec4 np = c * p + s * d;
    d = c * d - uK * s * p;
    p = np;
    t += by;
    // stay on the model, against rounding
    p /= sqrt(abs(form(p, p)));
    d -= form(d, p) * uK * p;
    d /= sqrt(form(d, d));
    if (t > far) break;
  }
  reach(1e9, sum, clear);
  vec3 colour = sum + clear * fog + glow;
  colour = colour / (1. + colour);
  colour = pow(colour, vec3(1. / 2.2));
  outColour = vec4(colour, 1);
}
`;function st(e){const{yaw:t,pitch:a}=e,o=[Math.sin(t)*Math.cos(a),Math.sin(a),Math.cos(t)*Math.cos(a)],n=[Math.cos(t),0,-Math.sin(t)],r=[o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]];return{right:n,up:r,forward:o}}function jt(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2"),a=[];let o=null;return{available:t!==null,begin(){!t||a.length>4||(o=e.createQuery(),e.beginQuery(t.TIME_ELAPSED_EXT,o))},end(){!t||!o||(e.endQuery(t.TIME_ELAPSED_EXT),a.push(o),o=null)},done(){if(!t)return[];const n=[],r=e.getParameter(t.GPU_DISJOINT_EXT);for(;a.length&&e.getQueryParameter(a[0],e.QUERY_RESULT_AVAILABLE);){const i=a.shift();r||n.push(e.getQueryParameter(i,e.QUERY_RESULT)/1e9),e.deleteQuery(i)}return n}}}const ue={width:1920,height:1080},Fe=2.5,Le=4,Zt=(e,t)=>e.flatMap(a=>Array.from({length:t},(o,n)=>({space:a,scene:n})));function Vt(e){if(!e.length)return NaN;const t=[...e].sort((o,n)=>o-n),a=t.length>>1;return t.length%2?t[a]:(t[a-1]+t[a])/2}const Jt=e=>({run:0,since:e,gpu:[],frames:0,results:[]});function ea(e,t,a,o,n){if(e.run>=t.length)return;const r=a-e.since;if(r<Fe||(e.frames++,e.gpu.push(...o),r<Fe+Le))return;const i=t[e.run];return e.results.push({...i,...n(i),gpuMs:Vt(e.gpu)*1e3,frames:e.gpu.length,fps:e.frames/Le}),e.run++,e.since=a,e.gpu=[],e.frames=0,e.run>=t.length?"done":"start"}const it=.2,ta=9/1e3,aa=25/1e3,ct=30,oa=1/50,na=.5,lt=3,ra=2e6,ft=e=>({level:e,sum:0,frames:0,since:0,dropped:-lt}),sa=(e,t)=>Math.max(it,Math.min(t,Math.sqrt(ra/e)));function qe(e,t,a,o,n){const r={...e,sum:e.sum+t,frames:e.frames+1};if(r.level>o&&(r.level=o),a-e.since<na)return r;const i=r.sum/r.frames;if(r.sum=0,r.frames=0,r.since=a,i<=0)return r;const l=r.level*Math.sqrt(n/i);return i>n*1.15?(r.level=Math.max(it,Math.max(l,r.level*Math.SQRT1_2)),r.dropped=a):i<n*.8&&a-e.dropped>lt&&(r.level=Math.min(o,l,r.level*1.1)),r}const ht=14,ia=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec3 uPos;
uniform mat3 uView;    // right, up, forward
uniform float uTime;
out vec4 outColour;
${rt}
#define REACH ${at.toFixed(2)} // the fractal lies within this of the room's centre
#define PI 3.14159265359
#define STEPS 220
#define FAR 30.

// the geometry contents.ts asks for: in flat space a point is itself, and distances are plain
vec4 liftOf(vec3 q) { return vec4(q, 1.); }
float gapOf(vec4 a, vec4 b) { vec3 d = a.xyz - b.xyz; return dot(d, d); }
float apartOf(float gap) { return sqrt(gap); }
vec4 screwOf(vec3 u, float along, vec3 w) { return vec4(u * along + w, 1.); }
vec2 passOf(vec4 p, vec4 d, vec4 X) {
  vec3 w = X.xyz - p.xyz;
  float s = dot(w, d.xyz);
  return vec2(s, length(w - d.xyz * s));
}
float halfChord(float near, float r) { return sqrt(max(r * r - near * near, 0.)); }
float fadeOf(float t) { return exp(-t * .13); }
float footOf(float t) { return max(1.25 / uRes.y * t, 1e-5); }
vec3 chartOf(vec4 p) { return p.xyz; }
vec4 aheadOf(vec4 p, vec4 d, float s) { return p + d * s; }
vec2 aroundOf(vec4 p, vec3 u) { float a = dot(p.xyz, u); return vec2(a, length(p.xyz - u * a)); }

// The room's faces: each is n·x = d (n outward), and its opposite is face ^ 1. What crosses a face comes back in
// through its opposite, moved by −2d·n and turned by the face's glue (in the turn spaces, the floor and ceiling's).
const int MAX_FACES = ${ht};
uniform vec4 uFace[MAX_FACES]; // n, d
uniform mat3 uTurn[MAX_FACES]; // the turn a face's glue gives what crosses it
uniform float uTurned;         // 1 when any face's glue turns
uniform int uFaces;

// ---- the room's lines, met whole ----
const int MAX_SEGS = ${tt};
uniform vec4 uSegA[MAX_SEGS]; // where it starts, and its axis (a pillar) or −1 (an edge)
uniform vec4 uSegB[MAX_SEGS]; // its direction, and its length
uniform int uSegs;
#define NEON_FOG K_REACH // the neon fades sooner than the rest: far off, so many lines would only be a tangle
float neonFade(float t) { return exp(-t * NEON_FOG); }
// The pillars as the ray crosses this room from q heading v, len room units, coming in at ray distance t0. For
// each: where the ray comes closest to its line, and how close, exactly (two straight lines). A hit is met (queued,
// contents.ts) at the tube's surface with a soft edge a pixel wide, painted with its pattern; the glow round it is
// summed in closed form over just the stretch of ray inside this room, so it runs on unbroken into the next. A
// pillar ends at the faces, where the next room's carries on.
void meetLines(vec3 q, vec3 v, float len, float t0, inout vec3 sum, inout float clear, inout vec3 glow) {
  if (uScene != NEON) return;
  float T0 = uTime - uLag * t0, F0 = uFlow - uLag * t0 * uFlowRate;
  float R = K_THICK;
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
    float d = sqrt(max(dot(mp, mp) - b * b / a, 0.)); // how close
    float rc = mw + vw * sc;                          // and where along the line
    float tc = t0 + clamp(sc, 0., len);
    float fade = neonFade(tc);
    if (fade < .02) continue;
    float foot = footOf(tc);
    // the glow: g²/(g² + dist²) summed along the ray inside the room, where dist² = d² + a·(s − sc)². Its most,
    // over the whole line, is π·g²/(√a·k); only worked out (and its colour) where that could show
    float g = R + .03, k = sqrt(g * g + d * d), ra = sqrt(a);
    float most = clear * fade * K_GLOW * .3 * 3.1416 * g * g / (ra * k);
    if (most > .004) {
      float sumG = g * g * (atan(ra * (len - sc) / k) + atan(ra * sc / k)) / (ra * k);
      vec3 gc = pillarHue(clamp(rc, 0., B.w) - .5 * B.w, int(A.w), T0);
      glow += clear * fade * K_GLOW * .3 * sumG * shifted(gc, tc);
    }
    // the hit
    if (d >= R + .5 * foot) continue;
    float s = d < R ? sc - sqrt((R * R - d * d) / a) : sc;
    if (s < 0. || s >= len) continue;
    float r = mw + vw * s;
    if (r < 0. || r > B.w) continue;
    float t = t0 + s;
    foot = footOf(t);
    float cover = clamp((R - d) / foot + .5, 0., 1.) * min(1., 2. * R / foot);
    float facing = sqrt(max(1. - d * d / (R * R), 0.));
    vec3 P = m + v * s - w * r; // from the axis out to the surface
    mat2x3 e = acrossOf(w);
    vec3 c = pillarColour(r - .5 * B.w, atan(dot(P, e[1]), dot(P, e[0])), int(A.w), R, foot, T0, F0);
    c = shifted(c, t) * (.6 + .5 * facing);
    meet(t, cover * mix(FOG, c, neonFade(t)), cover, sum, clear);
  }
}

// the room's things (contents.ts)
vec2 roomOf(vec3 q) { return contentsOf(q); }
vec3 normalOf(vec3 q) {
  vec2 e = vec2(.0015, 0);
  return normalize(vec3(
    roomOf(q + e.xyy).x - roomOf(q - e.xyy).x,
    roomOf(q + e.yxy).x - roomOf(q - e.yxy).x,
    roomOf(q + e.yyx).x - roomOf(q - e.yyx).x));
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
void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - uRes) / uRes.y;
  vec3 v = normalize(uView * vec3(uv, 1.6));
  vec3 q = uPos; // the ray's point, always in the room: brought back in whenever it crosses a face
  vec3 fog = vec3(.015, .02, .04);
  vec3 glow = vec3(0);
  // what the ray has gathered so far, and how much light from further on still gets through
  vec3 sum = vec3(0);
  float clear = 1.;
  float t = 0., walls = 0.;
  float room = -1.;     // walls crossed when the ray came into this room
  float exitT = -1.;    // and the ray distance where it leaves it
  for (int i = 0; i < STEPS; i++) {
    // out through a face: back in through its opposite (only looked for once the ray has reached the way out)
    for (int n = 0; n < 3; n++) {
      if (t < exitT) break;
      int worst = -1;
      float most = 0.;
      for (int f = 0; f < uFaces; f++) {
        float out_ = dot(uFace[f].xyz, q) - uFace[f].w;
        if (out_ > most) { most = out_; worst = f; }
      }
      if (worst < 0) break;
      q -= 2. * uFace[worst].w * uFace[worst].xyz;
      if (uTurned > 0.) {
        q = uTurn[worst] * q;
        v = uTurn[worst] * v;
      }
      walls += 1.;
    }
    // the room the eye is in, left empty: straight on out of it
    if (uHideHere > 0. && walls < .5) {
      float by = exitOf(q, v) + .002;
      q += v * by;
      t += by;
      continue;
    }
    gFoot = 1.25 / uRes.y * t; // a pixel's width there
    gAway = t;
    // what was met whole and is now reached
    reach(t, sum, clear);
    if (clear < .06) break;
    // a new room: meet what's in it whole (meetLines; in neon, meetShapes too)
    if (walls != room) {
      room = walls;
      float len = exitOf(q, v);
      exitT = t + len;
      qN = 0;
      meetLines(q, v, len, t, sum, clear, glow);
      if (uScene == NEON) meetShapes(vec4(q, 1.), vec4(v, 0.), len, t, 1., sum, clear, glow);
    }
    // the fractal, as it was when the light now arriving left it; only measured up close
    float rq = length(q);
    vec2 h = vec2(uScene == FRACTAL ? rq - REACH : 1e5, 0.);
    if (uScene == FRACTAL && rq <= REACH + .05) {
      atTime(uTime - uLag * t);
      h = contentsOf(q);
    }
    // neon: everything in it was met whole as the ray came in; stop once it has faded
    if (uScene == NEON && clear * neonFade(t) < .02) break;
    float far = exp(-t * .13);
    float hit = max(.003, .0008 * (1. + t));
    // id 0 is no thing, only how far it's safe to step
    if (h.x < hit && h.y > .5) {
      // the fractal's surface: solid, so the ray ends here
      vec3 base = tinted(h.y);
      vec3 colour = base * .6;
      // shade it properly only where it will show; faint far surfaces aren't worth six more measurements
      if (clear * far > .12) {
        vec3 n = normalOf(q);
        vec3 light = normalize(vec3(.5, .8, -.35));
        float diffuse = max(dot(n, light), 0.);
        float spec = pow(max(dot(reflect(v, n), light), 0.), 32.);
        float rim = pow(1. - max(dot(n, -v), 0.), 3.);
        colour = base * (.18 + .8 * diffuse) + spec * .6 + rim * base * .5;
      }
      reach(t, sum, clear);
      sum += clear * mix(fog, colour, far);
      clear = 0.;
      break;
    }
    float by = h.x;
    by = max(min(by, exitT - t + .002), .001);
    if (qN > 0) by = min(by, max(qT[0] - t, 0.) + .0005); // stop where the next thing met whole is
    q += v * by;
    t += by;
    if (t > FAR) break;
  }
  reach(1e9, sum, clear);
  vec3 colour = sum + clear * fog + glow;
  colour = colour / (1. + colour);        // soft roll-off
  colour = pow(colour, vec3(1. / 2.2));
  outColour = vec4(colour, 1);
}
`,ca=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`,la=`#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform vec2 uFrom; // the drawn picture's size
uniform vec2 uTo;   // the screen's
out vec4 outColour;
void main() {
  vec2 at = gl_FragCoord.xy / uTo * uFrom;
  vec2 c1 = floor(at - .5) + .5, f = at - c1;
  vec2 w0 = f * (-.5 + f * (1. - .5 * f));
  vec2 w1 = 1. + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (.5 + f * (2. - 1.5 * f));
  vec2 w3 = f * f * (-.5 + .5 * f);
  vec2 w12 = w1 + w2;
  vec2 c0 = (c1 - 1.) / uFrom, c3 = (c1 + 2.) / uFrom, c12 = (c1 + w2 / w12) / uFrom;
  vec3 c = texture(uImage, vec2(c12.x, c0.y)).rgb * (w12.x * w0.y)
         + texture(uImage, vec2(c0.x, c12.y)).rgb * (w0.x * w12.y)
         + texture(uImage, c12).rgb * (w12.x * w12.y)
         + texture(uImage, vec2(c3.x, c12.y)).rgb * (w3.x * w12.y)
         + texture(uImage, vec2(c12.x, c3.y)).rgb * (w12.x * w3.y);
  float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  outColour = vec4(max(c / w, 0.), 1);
}
`,d=document.querySelector("#space"),F=document.querySelector("#panel"),V=document.querySelector("#knobs"),s=d.getContext("webgl2",{antialias:!1});if(!s)throw new Error("WebGL2 is not available");const Pe=(e,t)=>{const a=s.createShader(e);if(s.shaderSource(a,t),s.compileShader(a),!s.getShaderParameter(a,s.COMPILE_STATUS))throw new Error(s.getShaderInfoLog(a)??"shader failed");return a};function xe(e){const t=s.createProgram();if(s.attachShader(t,Pe(s.VERTEX_SHADER,ca)),s.attachShader(t,Pe(s.FRAGMENT_SHADER,e)),s.linkProgram(t),!s.getProgramParameter(t,s.LINK_STATUS))throw new Error(s.getProgramInfoLog(t)??"link failed");return{program:t,u:a=>s.getUniformLocation(t,a)}}{const e=new URLSearchParams(location.search),t=e.get("bench");t!==null&&addEventListener("error",a=>{const o={label:`${e.get("label")??""}-error`,error:String(a.error?.message??a.message)};fetch(`http://localhost:${t}/`,{method:"POST",body:JSON.stringify(o)})})}const fa=xe(ia),ha=xe(Yt),Q=xe(la),p={texture:s.createTexture(),frame:s.createFramebuffer(),width:0,height:0};function ze(e,t){e===p.width&&t===p.height||(Object.assign(p,{width:e,height:t}),s.bindTexture(s.TEXTURE_2D,p.texture),s.texImage2D(s.TEXTURE_2D,0,s.RGBA8,e,t,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.bindFramebuffer(s.FRAMEBUFFER,p.frame),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,p.texture,0),s.bindFramebuffer(s.FRAMEBUFFER,null))}const ie=e=>Ot.find(t=>t.id===e),z=[{key:"1",name:"Rhombic dodecahedral space · flat",flat:je},{key:"2",name:"Truncated octahedral space · flat",flat:Pt},{key:"3",name:"Poincaré dodecahedral space (the Poincaré homology sphere) · spherical, 120 rooms",space:ie("poincare"),fog:.3},{key:"4",name:"Mirrored dodecahedron · hyperbolic, every wall a mirror",space:ie("mirrored"),fog:.22},{key:"5",name:"Seifert–Weber space · hyperbolic, a 3/10 turn",space:ie("seifert-weber"),fog:.18},{key:"6",name:"Half-turn space · flat, a cube, floor to ceiling with a half turn",flat:zt},{key:"7",name:"Quarter-turn space · flat, a cube, floor to ceiling with a quarter turn",flat:It},{key:"8",name:"Third-turn space · flat, a hexagonal prism, floor to ceiling with a third turn",flat:Nt},{key:"9",name:"Sixth-turn space · flat, a hexagonal prism, floor to ceiling with a sixth turn",flat:Ct}],ua=[0,1/256,1/128,1/64,1/32,1/16,1/8,1/4,1/2],ma=[0,1/48,1/24,1/12,1/6],Ie=e=>e?`1/${Math.round(1/e)}`:"off",ye=e=>(e%M+M)%M,v=new URLSearchParams(location.search),be=v.get("bench");function ut(){return{pos:[.9,.35,-.9],yaw:-.5,pitch:-.12}}const c={choice:z.find(e=>e.key===v.get("space"))??z[0],scene:Math.max(0,S.findIndex(e=>e.id===v.get("contents"))),cam:ut(),frame:Ye,hideHere:v.get("away")!==null,fly:v.get("drift")!==null,scale:1,sharp:null,laps:Math.min(2,Math.max(1,Number(v.get("laps")??2)||2)),knobs:mt(Be()),wander:v.get("wander")!==null,clock:0,flow:0,stats:v.get("stats")!==null,shown:!0};function mt(e){for(const[t,a]of v){const o=t.startsWith("k.")?g.findIndex(n=>n.id===t.slice(2)):-1;o>=0&&Number.isFinite(Number(a))&&(e[o].set=e[o].now=U(g[o],Number(a)))}return e}function Ee(){const e=c.choice.space;if(!e)return;let t=ge(Ye,-.5,-.12);t=T(t,"forward",-e.inradius*.85,e.k),t=T(t,"up",e.inradius*.2,e.k),c.frame=ve(t,e.k)}Ee();const ce=()=>Math.min(window.devicePixelRatio,2),Se=()=>{c.sharp??=ft(sa(d.clientWidth*d.clientHeight*ce()**2,c.scale)),d.width=Math.round(d.clientWidth*ce()),d.height=Math.round(d.clientHeight*ce());const e=Math.min(1,c.sharp.level);be!==null?ze(ue.width,ue.height):ze(Math.max(1,Math.round(d.width*e)),Math.max(1,Math.round(d.height*e)))};new ResizeObserver(Se).observe(d);const _=e=>te(g[he(e)],c.knobs[he(e)].now),J=()=>_("lag"),me=()=>_("hueShift");let da=0;function Ne(e,t){const a=he(e),o=te(g[a],c.knobs[a].set),n=t.find(r=>r>o+1e-6)??t[0];c.knobs[a].set=U(g[a],n),$()}const dt=()=>g.map((e,t)=>({k:e,i:t})).filter(({k:e})=>e.scene==="all"||e.scene===S[c.scene].id);let ee="";function pa(){const e=Ge.filter(a=>a.scene===S[c.scene].id);if(!e.length)return;const t=e[(e.findIndex(a=>a.name===ee)+1)%e.length];ee=t.name;for(const[a,o]of Object.entries(t.values)){const n=g.findIndex(r=>r.id===a);c.knobs[n].set=U(g[n],o)}$()}function wa(){for(const{k:e,i:t}of dt())c.knobs[t].set=U(e,e.init);$()}const de=new Map;function Te(){V.replaceChildren(),de.clear();const e=document.createElement("b");e.textContent="knobs",V.append(e);for(const{k:t,i:a}of dt()){const o=document.createElement("label"),n=document.createElement("span");n.textContent=t.name;const r=document.createElement("input");Object.assign(r,{type:"range",min:"0",max:"1",step:"0.001"}),r.value=String(c.knobs[a].set),r.addEventListener("input",()=>c.knobs[a].set=Number(r.value)),r.addEventListener("change",()=>r.blur());const i=document.createElement("i");o.append(n,r,i),V.append(o),de.set(a,{input:r,value:i})}$()}function $(){V.hidden=!c.shown;for(const[e,{input:t,value:a}]of de){document.activeElement!==t&&(t.value=String(c.knobs[e].set));const o=te(g[e],c.knobs[e].now);a.textContent=Math.abs(o)<.1&&o!==0?o.toFixed(3):o.toFixed(2)}}const m=new Set;addEventListener("keydown",e=>{const t=e.key.toLowerCase(),a=z.find(o=>o.key===t);if(a){const o=c.choice.space;c.choice=a,a.space&&a.space!==o&&Ee()}else t==="c"?(c.scene=(c.scene+1)%S.length,Te()):t==="l"?c.laps=c.laps===1?2:1:t==="t"?Ne("lag",ua):t==="u"?Ne("hueShift",ma):t==="v"?c.wander=!c.wander:t==="r"?wa():t==="g"?pa():t==="o"?c.hideHere=!c.hideHere:t==="f"?c.fly=!c.fly:t==="h"?c.shown=!c.shown:t==="p"?c.stats=!c.stats:t==="["||t==="]"?(c.scale=Math.min(1,Math.max(.25,c.scale+(t==="]"?.25:-.25))),c.sharp=ft(c.scale),Se()):t==="enter"?document.fullscreenElement?document.exitFullscreen():document.body.requestFullscreen():m.add(t===" "?"space":t);D()});addEventListener("keyup",e=>m.delete(e.key===" "?"space":e.key.toLowerCase()));addEventListener("blur",()=>m.clear());function ga(e,t){c.choice.space?c.frame=ge(c.frame,e,t):(c.cam.yaw+=e,c.cam.pitch=Math.max(-1.5,Math.min(1.5,c.cam.pitch+t)))}let X=!1;d.addEventListener("pointerdown",e=>{X=!0,d.setPointerCapture(e.pointerId)});d.addEventListener("pointerup",()=>X=!1);d.addEventListener("pointermove",e=>{X&&ga(e.movementX*.004,-e.movementY*.004)});function D(){F.hidden=!c.shown,F.innerHTML=`<b>${c.choice.name}</b><br>
    1 rhombic dodecahedral · 2 truncated octahedral · 3 Poincaré · 4 mirrored dodecahedron · 5 Seifert–Weber<br>
    6 half turn · 7 quarter turn · 8 third turn · 9 sixth turn<br>
    C what's inside: ${S[c.scene].name}${Ge.some(e=>e.scene===S[c.scene].id)?` · G next preset${ee?` (now ${ee})`:""}`:""}<br>
    T time shift: ${J()>1e-4?`${Ie(J())} of the ${M} s cycle a room (${(J()*M).toFixed(2)} s)`:"off"} · U hue shift: ${me()>1e-4?`${Ie(me())} turn a room`:"off"}${c.choice.space?.k===1?` · L passes round the sphere: ${c.laps}`:""}<br>
    drag to look · W A S D to move · space / shift up and down · F ${c.fly?"stop drifting":"drift"}<br>
    O ${c.hideHere?"fill the room you’re in":"empty the room you’re in"} · [ ] sharpness (${c.scale}${va()}) · P speed · Enter full screen · H hide this<br>
    knobs, right: V ${c.wander?"hold them still":"let them wander"} · R reset this scene's${xa()}`}function va(){const e=c.sharp?.level??c.scale;return e<c.scale-.005?`, now ${e.toFixed(2)}`:""}const y={frames:0,gpu:0,gpuFrames:0,since:0,text:""};function xa(){return c.stats?`<br>${y.text}`:""}function ya(e,t){y.frames++;for(const n of t)y.gpu+=n,y.gpuFrames++;if(e-y.since<.5)return;const a=y.frames/(e-y.since),o=y.gpuFrames?`${(y.gpu/y.gpuFrames*1e3).toFixed(1)} ms`:"not known here";y.text=`${a.toFixed(0)} frames a second · GPU ${o} a frame · drawing ${p.width}×${p.height}, shown at ${d.width}×${d.height}`,Object.assign(y,{frames:0,gpu:0,gpuFrames:0,since:e}),c.stats&&D()}D();function ba(e,t){const a=c.cam;c.fly&&m.size===0&&!X&&(a.yaw+=Math.sin(t*.11)*.12*e,a.pitch+=(Math.sin(t*.07)*.35-a.pitch)*.2*e);const{right:o,forward:n}=st(a),r=1.4*e,i=(h,f)=>h.forEach((u,w)=>a.pos[w]+=u*f);(m.has("w")||m.has("arrowup"))&&i(n,r),(m.has("s")||m.has("arrowdown"))&&i(n,-r),(m.has("d")||m.has("arrowright"))&&i(o,r),(m.has("a")||m.has("arrowleft"))&&i(o,-r),m.has("space")&&i([0,1,0],r),m.has("shift")&&i([0,1,0],-r),c.fly&&m.size===0&&i(n,.45*e);const l=Xt(c.choice.flat,a.pos);a.pos=l.pos,a.yaw+=Dt(l.turn)}function Ea(e,t,a){let o=c.frame;const n=e.inradius/Math.SQRT2;c.fly&&m.size===0&&!X&&(o=ge(o,Math.sin(a*.11)*.12*t,Math.sin(a*.07)*.06*t));const r=1.4*n*t;(m.has("w")||m.has("arrowup"))&&(o=T(o,"forward",r,e.k)),(m.has("s")||m.has("arrowdown"))&&(o=T(o,"forward",-r,e.k)),(m.has("d")||m.has("arrowright"))&&(o=T(o,"right",r,e.k)),(m.has("a")||m.has("arrowleft"))&&(o=T(o,"right",-r,e.k)),m.has("space")&&(o=T(o,"up",r,e.k)),m.has("shift")&&(o=T(o,"up",-r,e.k)),c.fly&&m.size===0&&(o=T(o,"forward",.45*n*t,e.k)),c.frame=Lt(e,ve(o,e.k))}function pt(e,t){s.uniform1i(e("uScene"),c.scene),s.uniform1f(e("uHideHere"),c.hideHere?1:0),s.uniform1f(e("uLevel"),p.width/d.width),s.uniform1f(e("uLag"),J()*M/_e),s.uniform1f(e("uHue"),me()/_e),s.uniform1fv(e("uKnob"),xt(c.knobs)),s.uniform1f(e("uFlow"),ye(c.flow)),s.uniform1f(e("uFlowRate"),_("speed")*_("flow")),s.uniform4fv(e("uAxis"),t.axes.flatMap((a,o)=>[...a,t.halves[o]])),s.uniform1fv(e("uScrew"),t.screws),s.uniform1f(e("uMirror"),t.mirrored?1:0)}const Ce=new Map,Sa=e=>Ce.get(e)??Ce.set(e,nt(e)).get(e),Ke=new Map;function Ta(e){let t=Ke.get(e);if(!t){const a=Gt(e).filter(o=>o.axis>=0);t={a:a.flatMap(o=>[...o.a,o.axis]),b:a.flatMap(o=>[...o.w,o.len]),n:a.length},Ke.set(e,t)}return t}const Ue=new Map,Aa=e=>Ue.get(e)??Ue.set(e,Wt(e)).get(e);function Ma(){const{program:e,u:t}=fa;s.useProgram(e);const a=st(c.cam);s.uniform2f(t("uRes"),p.width,p.height),s.uniform3fv(t("uPos"),c.cam.pos),s.uniformMatrix3fv(t("uView"),!1,[...a.right,...a.up,...a.forward]),s.uniform1f(t("uTime"),ye(c.clock));const o=c.choice.flat;s.uniform1i(t("uFaces"),Math.min(o.faces.length,ht)),s.uniform4fv(t("uFace"),o.faces.flatMap(r=>[...r.normal,r.dist]));const n=Ta(o);s.uniform4fv(t("uSegA"),n.a),s.uniform4fv(t("uSegB"),n.b),s.uniform1i(t("uSegs"),n.n),s.uniformMatrix3fv(t("uTurn"),!1,o.faces.flatMap(r=>{const i=et(r);return[0,1,2].flatMap(l=>[i[0][l],i[1][l],i[2][l]])})),s.uniform1f(t("uTurned"),o.faces.some(r=>r.screw)?1:0),pt(t,Sa(o))}function _a(e){const{program:t,u:a}=ha;s.useProgram(t);const o=c.frame;s.uniform2f(a("uRes"),p.width,p.height),s.uniformMatrix4fv(a("uCam"),!1,[...o.right,...o.up,...o.forward,...o.pos]),s.uniform1f(a("uTime"),ye(c.clock)),s.uniform1f(a("uK"),e.k),s.uniform1f(a("uSize"),e.inradius/Math.SQRT2);const n=e.k>0?c.laps:1;s.uniform1f(a("uFog"),(c.choice.fog??.25)/n),s.uniform1f(a("uFar"),e.k>0?Math.PI*n:9),s.uniform1i(a("uFaces"),Math.min(e.faces.length,Z)),s.uniform4fv(a("uNormal"),e.faces.flatMap(i=>i.normal)),s.uniformMatrix4fv(a("uGlue"),!1,e.faces.flatMap(i=>i.glue));const r=Ra(e);s.uniform4fv(a("uLineA"),r.a),s.uniform4fv(a("uLineU"),r.u),s.uniform4fv(a("uLineR"),r.r),s.uniform3fv(a("uLineMap0"),r.map0),s.uniform3fv(a("uLineMap1"),r.map1),s.uniform1i(a("uLines"),r.n),pt(a,Aa(e))}const He=new Map;function Ra(e){let t=He.get(e);if(!t){const a=qt(e).filter(r=>r.axis>=0),o=e.inradius/Math.SQRT2,n=(r,i)=>{const l=[0,1,2,3].map(u=>ae(i,e.k)*r.a[u]+L(i,e.k)*r.u[u]),h=We(l,pe,e.k)/o,f=Math.hypot(l[0],l[1],l[2]);return f>1e-12?[l[0],l[1],l[2]].map(u=>u/f*h):[0,0,0]};t={a:a.flatMap(r=>r.a),u:a.flatMap(r=>r.u),r:a.flatMap(r=>[r.lo,r.hi,r.axis,0]),map0:a.flatMap(r=>n(r,r.lo)),map1:a.flatMap(r=>n(r,r.hi)),n:a.length},He.set(e,t)}return t}const Y=jt(s);let le=performance.now();const $e=v.get("scenes")?.split(","),Xe=v.get("spaces")?.split(","),fe=Zt(z.map(e=>e.key),S.length).filter(e=>(!$e||$e.includes(S[e.scene].id))&&(!Xe||Xe.includes(e.space)));let N=null;function De(e){c.choice=z.find(t=>t.key===e.space),c.scene=e.scene,c.cam=ut(),Ee(),c.knobs=mt(Be()),Object.assign(c,{fly:!1,hideHere:!1,wander:!1,clock:0,flow:0}),Te(),D()}function Oa(e,t){if(!N){N=Jt(e),De(fe[0]);return}const a=ea(N,fe,e,t,o=>({name:z.find(n=>n.key===o.space).name,sceneId:S[o.scene].id}));a==="start"&&De(fe[N.run]),a==="done"&&ka(N)}async function ka(e){const t=s.getExtension("WEBGL_debug_renderer_info"),a=String(s.getParameter(t?t.UNMASKED_RENDERER_WEBGL:s.RENDERER)),o={label:v.get("label")??"",renderer:a,size:ue,at:new Date().toISOString(),results:e.results};F.hidden=!1,F.innerHTML=`<b>bench done</b> · ${a}<br>${e.results.map(n=>`${n.space} ${n.sceneId}: ${n.gpuMs.toFixed(1)} ms`).join(" · ")}`;try{await fetch(`http://localhost:${be}/`,{method:"POST",body:JSON.stringify(o)}),F.innerHTML+="<br>sent"}catch(n){F.innerHTML+=`<br>not sent: ${String(n)}`}}const Ae=v.get("wall")!==null,Fa=Ae?aa:ta,La=Ae?1/ct:oa;requestAnimationFrame(function e(t){if(Ae&&t-le<1e3/ct-4){requestAnimationFrame(e);return}const a=Math.min(.1,(t-le)/1e3);le=t;const o=t/1e3;vt(c.knobs,a,o,c.wander),c.clock+=a*_("speed"),c.flow+=a*_("speed")*_("flow"),(c.wander||++da%10===0)&&$();const n=Y.done();if(ya(o,n),be!==null)Oa(o,n);else if(c.sharp){const i=c.sharp.level;if(Y.available)for(const l of n)c.sharp=qe(c.sharp,l,o,c.scale,Fa);else c.sharp=qe(c.sharp,a,o,c.scale,La);c.sharp.level!==i&&(Se(),D())}const r=c.choice.space;r?Ea(r,a,o):ba(a,o),Y.begin(),s.bindFramebuffer(s.FRAMEBUFFER,p.frame),s.viewport(0,0,p.width,p.height),r?_a(r):Ma(),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,d.width,d.height),s.useProgram(Q.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,p.texture),s.uniform1i(Q.u("uImage"),0),s.uniform2f(Q.u("uFrom"),p.width,p.height),s.uniform2f(Q.u("uTo"),d.width,d.height),s.drawArrays(s.TRIANGLES,0,3),Y.end(),requestAnimationFrame(e)});Te();
