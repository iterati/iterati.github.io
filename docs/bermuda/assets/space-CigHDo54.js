import"./modulepreload-polyfill-B5Qt9EMX.js";const g=[{id:"speed",scene:"all",name:"speed",min:0,max:3,init:1,power:1.5},{id:"lag",scene:"all",name:"time shift (share of the cycle a room)",min:0,max:.5,init:1/128,power:3,wander:0},{id:"hueShift",scene:"all",name:"hue shift (turn a room)",min:0,max:1/6,init:1/24,power:2,wander:0},{id:"foldA",scene:"fractal",name:"fold one",min:-1.2,max:1.2,init:.3},{id:"foldB",scene:"fractal",name:"fold two",min:-1.2,max:1.2,init:0},{id:"foldDrift",scene:"fractal",name:"folds drifting",min:0,max:2,init:1},{id:"pushX",scene:"fractal",name:"push one",min:.3,max:1.6,init:1},{id:"pushY",scene:"fractal",name:"push two",min:0,max:1.2,init:.55},{id:"pushZ",scene:"fractal",name:"push three",min:0,max:1.2,init:.3},{id:"grow",scene:"fractal",name:"growth (lacy ↔ dense)",min:3.2,max:1.5,init:2},{id:"puff",scene:"fractal",name:"puff",min:.8,max:2.4,init:1.6},{id:"zoom",scene:"fractal",name:"size",min:2.6,max:1.3,init:1.7},{id:"fractalHue",scene:"fractal",name:"colour",min:0,max:1,init:0},{id:"fractalFog",scene:"fractal",name:"how far it shows (far ↔ near)",min:.06,max:.5,init:.18,power:1.5},{id:"fractalBand",scene:"fractal",name:"colour range",min:0,max:.6,init:.12},{id:"mirrorX",scene:"fractal",name:"mirror x",min:0,max:1,init:1},{id:"mirrorY",scene:"fractal",name:"mirror y",min:0,max:1,init:1},{id:"mirrorZ",scene:"fractal",name:"mirror z",min:0,max:1,init:1},{id:"sort",scene:"fractal",name:"sort (all ways alike)",min:0,max:1,init:1},{id:"block",scene:"fractal",name:"blocks",min:0,max:1,init:0},{id:"beams",scene:"fractal",name:"beams",min:0,max:1,init:0},{id:"architecture",scene:"fractal",name:"architecture (folds ↔ building)",min:0,max:1,init:0,endsStay:!0},{id:"windows",scene:"fractal",name:"windows",min:.4,max:1.5,init:1},{id:"holesSide",scene:"fractal",name:"holes through the sides",min:0,max:1,init:1},{id:"holesUp",scene:"fractal",name:"shafts down",min:0,max:1,init:1},{id:"storey",scene:"fractal",name:"storeys",min:1,max:3,init:1},{id:"setback",scene:"fractal",name:"setbacks",min:0,max:1,init:0},{id:"levels",scene:"fractal",name:"levels",min:1,max:4,init:3},{id:"shift",scene:"fractal",name:"shift each level",min:0,max:1,init:0},{id:"twist",scene:"fractal",name:"turn each level",min:-1,max:1,init:0},{id:"open",scene:"sponge",name:"openness (Menger ↔ lattice)",min:1/3,max:.16,init:.24},{id:"spongeLevels",scene:"sponge",name:"levels",min:1,max:5,init:4},{id:"spongeFog",scene:"sponge",name:"depth (far ↔ near)",min:.04,max:.6,init:.2,power:1.5},{id:"spongeHue",scene:"sponge",name:"colour",min:0,max:1,init:.55},{id:"spongeBand",scene:"sponge",name:"colour range, level to level",min:0,max:.4,init:.2},{id:"pulses",scene:"neon",name:"pulses a room",min:0,max:6,init:2},{id:"pulseSharp",scene:"neon",name:"pulse sharpness",min:1,max:12,init:3},{id:"thick",scene:"neon",name:"thickness",min:.006,max:.14,init:.045,power:1.6},{id:"glow",scene:"neon",name:"glow",min:0,max:3,init:1},{id:"shapes",scene:"neon",name:"shapes",min:0,max:1.6,init:1},{id:"neonHue",scene:"neon",name:"colour",min:0,max:1,init:0},{id:"neonRun",scene:"neon",name:"colours down a pillar",min:0,max:3,init:1},{id:"reach",scene:"neon",name:"how far it shows",min:.6,max:.08,init:.3},{id:"pattern",scene:"neon",name:"pattern (bands · tiles · folds)",min:0,max:2,init:1},{id:"detail",scene:"neon",name:"pattern detail",min:0,max:4,init:2},{id:"cells",scene:"neon",name:"pattern cells round",min:1,max:8,init:3},{id:"flow",scene:"neon",name:"pattern flow (rooms a cycle)",min:-4,max:4,init:1}],je=[{name:"coral",scene:"fractal",values:{mirrorX:1,mirrorY:1,mirrorZ:1,sort:1,block:0,beams:0,grow:2,puff:1.6,pushX:1,pushY:.55,pushZ:.3,foldA:.3,foldB:0,zoom:1.7,architecture:0}},{name:"citadel",scene:"fractal",values:{mirrorX:1,mirrorY:1,mirrorZ:1,sort:1,block:1,beams:0,grow:2.3,puff:1.1,pushX:1,pushY:.4,pushZ:.15,foldA:.08,foldB:.04,zoom:1.6,architecture:0}},{name:"sponge",scene:"fractal",values:{mirrorX:1,mirrorY:1,mirrorZ:1,sort:1,block:.35,beams:.9,grow:3,puff:1.2,pushX:1.2,pushY:1.2,pushZ:.6,foldA:0,foldB:0,zoom:1.5,architecture:0}},{name:"spires",scene:"fractal",values:{mirrorX:1,mirrorY:0,mirrorZ:.4,sort:.3,block:.7,beams:.2,grow:2.2,puff:1.2,pushX:1,pushY:1.1,pushZ:.2,foldA:.7,foldB:.25,zoom:1.8,architecture:0}},{name:"menger",scene:"fractal",values:{architecture:1,windows:1,holesSide:1,holesUp:1,storey:1,setback:0,levels:3,shift:0,twist:0}},{name:"tower",scene:"fractal",values:{architecture:1,windows:.9,holesSide:1,holesUp:0,storey:2.2,setback:.6,levels:3,shift:0,twist:0}},{name:"ziggurat",scene:"fractal",values:{architecture:1,windows:.7,holesSide:1,holesUp:.3,storey:1.4,setback:1,levels:3,shift:0,twist:0}},{name:"arcology",scene:"fractal",values:{architecture:1,windows:1.2,holesSide:1,holesUp:1,storey:1,setback:.3,levels:3.5,shift:.35,twist:.25}},{name:"hive",scene:"fractal",values:{architecture:1,windows:1.35,holesSide:.8,holesUp:1,storey:1.6,setback:0,levels:4,shift:.8,twist:-.6}}],ne=(e,t)=>e.min+(e.max-e.min)*Math.min(1,Math.max(0,t))**(e.power??1),D=(e,t)=>Math.min(1,Math.max(0,(t-e.min)/(e.max-e.min)))**(1/(e.power??1)),Ze=()=>g.map((e,t)=>{const a=D(e,e.init);return{set:a,now:a,rate:.021+.013*(t*.618034%1),phase:t*2.399}}),Tt=.18;function Mt(e,t,a,o){const n=1-Math.exp(-3*t);for(const[s,r]of e.entries()){const l=g[s],h=Math.min(Tt*(l.wander??1),l.endsStay?Math.min(r.set,1-r.set):1/0),f=o?Math.min(1,Math.max(0,r.set+h*Math.sin(a*r.rate*2*Math.PI+r.phase))):r.set;r.now+=(f-r.now)*n}}const At=e=>g.map((t,a)=>ne(t,e[a].now)),pe=e=>g.findIndex(t=>t.id===e),Ot=`uniform float uKnob[${g.length}];
${g.map((e,t)=>`#define K_${e.id.replace(/[A-Z]/g,a=>"_"+a).toUpperCase()} uKnob[${t}]`).join(`
`)}
`,ie=(1+Math.sqrt(5))/2,Ee=[0,0,0,1],R=(e,t,a)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+a*e[3]*t[3],se=(e,t)=>t===1?Math.cos(e):Math.cosh(e),z=(e,t)=>t===1?Math.sin(e):Math.sinh(e);function Ve(e,t,a){const o=R(e,t,a);return a===1?Math.acos(Math.min(1,Math.max(-1,o))):Math.acosh(Math.max(1,-o))}const P=(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a,e[3]+t[3]*a],N=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t],X=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function G(e,t){const a=[0,0,0,0];for(let o=0;o<4;o++)for(let n=0;n<4;n++)a[n]+=e[o*4+n]*t[o];return a}function Je(e,t){const a=new Array(16).fill(0);for(let o=0;o<4;o++)for(let n=0;n<4;n++)for(let s=0;s<4;s++)a[o*4+n]+=e[s*4+n]*t[o*4+s];return a}function kt(e,t){const a=new Array(16);for(let o=0;o<4;o++)for(let n=0;n<4;n++)a[o*4+n]=e[n*4+o]*(n===3?t:1)*(o===3?t:1);return a}function _t(e,t){const[a,o,n]=e,s=Math.cos(t),r=Math.sin(t),l=1-s;return[l*a*a+s,l*a*o+n*r,l*a*n-o*r,0,l*a*o-n*r,l*o*o+s,l*o*n+a*r,0,l*a*n+o*r,l*o*n-a*r,l*n*n+s,0,0,0,0,1]}function Rt(e,t,a){const o=se(t,a),n=z(t,a),s=X.slice();for(let r=0;r<3;r++){for(let l=0;l<3;l++)s[r*4+l]+=(o-1)*e[l]*e[r];s[r*4+3]=-a*n*e[r]}for(let r=0;r<3;r++)s[12+r]=n*e[r];return s[15]=o,s}function Ft(e,t){const a=X.slice(),o=[e[0],e[1],e[2],t*e[3]];for(let n=0;n<4;n++)for(let s=0;s<4;s++)a[n*4+s]-=2*e[s]*o[n];return a}const x=(()=>{const e=[];for(const a of[1,-1])for(const o of[ie,-ie])e.push([0,a,o],[a,o,0],[o,0,a]);const t=Math.hypot(1,ie);return e.map(a=>a.map(o=>o/t))})();function Lt(e,t){const a=(1+Math.cos(e))/(1-1/Math.sqrt(5));return t===1?Math.acos(Math.sqrt(a)):Math.acosh(Math.sqrt(a))}function qt(e,t,a){return a===1?[-Math.cos(t)*e[0],-Math.cos(t)*e[1],-Math.cos(t)*e[2],Math.sin(t)]:[-Math.cosh(t)*e[0],-Math.cosh(t)*e[1],-Math.cosh(t)*e[2],-Math.sinh(t)]}const Se=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],zt=1/Math.sqrt(5),J=(e,t)=>Math.abs(Se(x[e],x[t])-zt)<1e-9;function Pt(e,t){const a=[];for(let o=0;o<12;o++)for(let n=o+1;n<12;n++)for(let s=n+1;s<12;s++){if(!J(o,n)||!J(n,s)||!J(o,s))continue;const r=[0,1,2].map(d=>x[o][d]+x[n][d]+x[s][d]),l=Math.hypot(...r),h=r.map(d=>d/l),f=Se(x[o],h),u=t===1?Math.atan(Math.tan(e)/f):Math.atanh(Math.tanh(e)/f);a.push({at:[z(u,t)*h[0],z(u,t)*h[1],z(u,t)*h[2],se(u,t)],faces:[o,n,s]})}return a}function ce(e,t,a,o,n){const s=Lt(o,a),r=x.map(f=>qt(f,s,a)),l=x.map((f,u)=>{if(n==="mirror")return{normal:r[u],glue:Ft(r[u],a),partner:u};const d=Je(Rt(f,2*s,a),_t(f,n)),S=x.findIndex(K=>Se(f,K)<-.99);return{normal:r[u],glue:kt(d,a),partner:S}}),h=[];for(let f=0;f<12;f++)for(let u=f+1;u<12;u++)J(f,u)&&h.push({faces:[f,u],cos:R(r[f],r[u],a)});return{id:e,name:t,k:a,faces:l,edges:h,inradius:s,mirrored:n==="mirror",screw:n==="mirror"?0:n}}const Nt=[ce("poincare","Poincaré dodecahedral space",1,2*Math.PI/3,Math.PI/5),ce("mirrored","Mirrored dodecahedron",-1,Math.PI/2,"mirror"),ce("seifert-weber","Seifert–Weber space",-1,2*Math.PI/5,3*Math.PI/5)];function Ct(e,t){let a=X,o=t;for(let n=0;n<32;n++){let s=-1,r=-1e-12;if(e.faces.forEach((l,h)=>{const f=R(o,l.normal,e.k);f<r&&([r,s]=[f,h])}),s<0)break;a=Je(e.faces[s].glue,a),o=G(e.faces[s].glue,o)}return a}const re={right:[1,0,0,0],up:[0,1,0,0],forward:[0,0,1,0],pos:Ee},It=(e,t,a,o)=>{const n=se(a,o),s=z(a,o);return{...e,pos:P(N(e.pos,n),e[t],s),[t]:P(N(e[t],n),e.pos,-o*s)}},A=It;function Te(e,t,a){const o=(h,f,u)=>[P(N(h,Math.cos(u)),f,Math.sin(u)),P(N(f,Math.cos(u)),h,-Math.sin(u))],[n,s]=o(e.forward,e.right,t),[r,l]=o(n,e.up,a);return{pos:e.pos,right:s,up:l,forward:r}}function Me(e,t){const a=h=>N(h,1/Math.sqrt(Math.abs(R(h,h,t)))),o=a(e.pos),n=(h,f,u)=>P(h,f,-R(h,f,t)/u),s=a(n(e.forward,o,t)),r=a(n(n(e.right,o,t),s,1)),l=a(n(n(n(e.up,o,t),s,1),r,1));return{pos:o,forward:s,right:r,up:l}}function Kt(e,t){const a=Ct(e,t.pos);return a===X?t:Me({pos:G(a,t.pos),right:G(a,t.right),up:G(a,t.up),forward:G(a,t.forward)},e.k)}X.map(e=>-e);function Ut(e){const t=e.k,a=e.inradius,n=x.filter((l,h)=>x.findIndex(f=>l[0]+f[0]===0&&l[1]+f[1]===0&&l[2]+f[2]===0)>h).map((l,h)=>({a:Ee,u:[...l,0],lo:-a,hi:a,axis:h}));if(e.id==="projective")return n;const s=Pt(a,t),r=[];return s.forEach((l,h)=>s.forEach((f,u)=>{if(u<=h||l.faces.filter(S=>f.faces.includes(S)).length<2)return;const d=P(f.at,l.at,-R(f.at,l.at,t)/t);r.push({a:l.at,u:N(d,1/Math.sqrt(R(d,d,t))),lo:0,hi:Ve(l.at,f.at,t),axis:-1})})),[...n,...r]}const Le=e=>{const t=Math.hypot(...e);return e.map(a=>a/t)},$=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],F=(e,t,a=0)=>e.flatMap(o=>[o,o.map(n=>-n)]).map(o=>({normal:Le(o),dist:t(Le(o)),screw:a})),M=[1,-1],et={id:"rhombic",faces:F([[1,1,0],[1,-1,0],[0,1,1],[0,1,-1],[1,0,1],[1,0,-1]],()=>Math.SQRT2),corners:[...[0,1,2].flatMap(e=>M.map(t=>[0,1,2].map(a=>a===e?2*t:0))),...M.flatMap(e=>M.flatMap(t=>M.map(a=>[e,t,a])))],edge:Math.sqrt(3)},W=Math.SQRT2/(Math.sqrt(3)/2),Ht={id:"truncated",faces:[...F([[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1]],()=>Math.SQRT2),...F([[1,0,0],[0,1,0],[0,0,1]],()=>W)],corners:[0,1,2].flatMap(e=>[0,1,2].filter(t=>t!==e).flatMap(t=>M.flatMap(a=>M.map(o=>{const n=[0,0,0];return n[t]=a*W/2,n[3-e-t]=o*W,n})))),edge:W/Math.SQRT2},T=Math.SQRT2;function tt(e,t){return{id:e,faces:[...F([[1,0,0],[0,0,1]],()=>T),...F([[0,1,0]],()=>T,t)],corners:M.flatMap(a=>M.flatMap(o=>M.map(n=>[a*T,o*T,n*T]))),edge:2*T}}const le=T/Math.cos(Math.PI/6);function at(e,t){return{id:e,faces:[...F([0,1,2].map(a=>[Math.cos(a*Math.PI/3),0,Math.sin(a*Math.PI/3)]),()=>T),...F([[0,1,0]],()=>T,t)],corners:M.flatMap(a=>[0,1,2,3,4,5].map(o=>{const n=Math.PI/6+o*Math.PI/3;return[le*Math.cos(n),a*T,le*Math.sin(n)]})),edge:le}}const Gt=tt("half-turn",Math.PI),$t=tt("quarter-turn",Math.PI/2),Dt=at("third-turn",2*Math.PI/3),Xt=at("sixth-turn",Math.PI/3),ot=[[1,0,0],[0,1,0],[0,0,1]],Bt=(e,t)=>[$(e[0],t),$(e[1],t),$(e[2],t)],Qt=(e,t)=>e.map(a=>[0,1,2].map(o=>a[0]*t[0][o]+a[1]*t[1][o]+a[2]*t[2][o]));function Wt(e,t){const a=Math.cos(t),o=Math.sin(t),[n,s,r]=e,l=1-a;return[[a+l*n*n,l*n*s-o*r,l*n*r+o*s],[l*n*s+o*r,a+l*s*s,l*s*r-o*n],[l*n*r-o*s,l*s*r+o*n,a+l*r*r]]}const nt=e=>e.screw?Wt(e.normal,-e.screw):ot,Yt=(e,t)=>e.faces.map(a=>a.dist-$(a.normal,t));function jt(e,t){let a=t,o=ot;for(let n=0;n<32;n++){const s=Yt(e,a),r=s.indexOf(Math.min(...s));if(s[r]>=0)break;const l=e.faces[r],h=nt(l);a=Bt(h,a.map((f,u)=>f-2*l.dist*l.normal[u])),o=Qt(h,o)}return{pos:a,turn:o}}const Zt=e=>Math.atan2(e[0][2],e[0][0]),st=44;function Vt(e){const t=(n,s)=>Math.abs($(n.normal,s)-n.dist)<1e-9,a=e.faces.filter((n,s)=>s%2===0).map((n,s)=>({a:n.normal.map(r=>-r*n.dist),w:n.normal,len:2*n.dist,axis:s})),o=[];return e.corners.forEach((n,s)=>e.corners.forEach((r,l)=>{if(l<=s||e.faces.filter(f=>t(f,n)&&t(f,r)).length<2)return;const h=Math.hypot(r[0]-n[0],r[1]-n[1],r[2]-n[2]);o.push({a:n,w:[(r[0]-n[0])/h,(r[1]-n[1])/h,(r[2]-n[2])/h],len:h,axis:-1})})),[...a,...o]}const b=[{id:"neon",name:"neon: pillars from room to room with light streaming down them, shapes turning and changing at the centre"},{id:"fractal",name:"fractal: folds of itself, or a building carved like a Menger sponge, slowly changing"},{id:"sponge",name:"sponge: the whole space a Menger sponge, opened up, flown through down its tunnels"}],rt=1.25,it=Math.SQRT2,we=2*it,_=80,qe=7,ze=.8,Jt=e=>{const t=Math.hypot(...e);return e.map(a=>a/t)},ea={rhombic:{cell:2,exact:!0},truncated:{cell:2*Math.SQRT2/Math.sqrt(3),exact:!0},"half-turn":{cell:2*Math.SQRT2,exact:!0},"quarter-turn":{cell:2*Math.SQRT2,exact:!0},"third-turn":{cell:2*Math.SQRT2,exact:!1},"sixth-turn":{cell:2*Math.SQRT2,exact:!1}};function ct(e){const t=e.faces.filter((a,o)=>o%2===0);return{axes:t.map(a=>a.normal),halves:t.map(a=>a.dist),screws:t.map(a=>a.screw),mirrored:!1,...ea[e.id]}}ct(et);function ta(e){return{axes:x.filter((t,a)=>x.findIndex(o=>t[0]+o[0]===0&&t[1]+o[1]===0&&t[2]+o[2]===0)>a),halves:[0,1,2,3,4,5].map(()=>it),screws:[0,1,2,3,4,5].map(()=>e.screw),mirrored:e.mirrored,cell:we,exact:!1}}const Y=(1+Math.sqrt(5))/2,j=e=>[e,[e[1],e[2],e[0]],[e[2],e[0],e[1]]],k=e=>{const t=[];for(const a of e)for(const o of[1,-1])for(const n of[1,-1])for(const s of[1,-1]){const r=[a[0]*o,a[1]*n,a[2]*s];t.some(l=>l.every((h,f)=>Math.abs(h-r[f])<1e-9))||t.push(r)}return t},aa=[{vertices:k(j([1,0,0])),normal:[1,1,1]},{vertices:[...k([[1,1,1]]),...k(j([2,0,0]))],normal:[1,1,0]},{vertices:k(j([0,1,Y])),normal:[1,1,1]},{vertices:[...k([[1,1,1]]),...k(j([0,1/Y,Y]))],normal:[0,1,Y]},{vertices:k([[1,1,1]]),normal:[1,0,0]}],L=aa.map(({vertices:e,normal:t})=>{const a=Jt(t),o=Math.max(...e.map(h=>h[0]*a[0]+h[1]*a[1]+h[2]*a[2])),n=e.map(h=>h.map(f=>f/o)),s=(h,f)=>Math.hypot(h[0]-f[0],h[1]-f[1],h[2]-f[2]);let r=1/0;n.forEach((h,f)=>n.forEach((u,d)=>d>f&&(r=Math.min(r,s(h,u)))));const l=[];return n.forEach((h,f)=>n.forEach((u,d)=>d>f&&s(h,u)<r*1.001&&l.push([h,u]))),l}),U=e=>Number.isInteger(e)?`${e}.`:`${e}`,fe=e=>b.findIndex(t=>t.id===e),oa=(e,t)=>e.replace(`#version 300 es
`,`#version 300 es
#define SCENE ${t}
`),lt=`
${Ot}
// the scene is fixed when the program is built (SCENE, defined first: sceneFragment), one program a scene, so each
// holds only its own scene's code: all three in one took Direct3D (Chrome's default on Windows) most of a minute
// to compile
const int uScene = SCENE;
#define NEON ${fe("neon")}
#define FRACTAL ${fe("fractal")}
#define SPONGE ${fe("sponge")}
uniform float uSpongeCell; // the sponge repeats every this many room units (Furnishing.cell)
uniform float uFlow, uFlowRate; // the neon patterns' clock, seconds at their flow (rooms a cycle), and its rate now
uniform float uHideHere; // 1: the room the eye is in is left empty, so only its copies show
uniform float uLag;        // seconds of delay for every room unit a ray has come
uniform vec4 uAxis[${qe}];     // the lines through opposite faces' centres, in the room's frame, and how far out their faces are
uniform float uScrew[${qe}]; // how far each axis's glue turns what goes one room along it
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

#define PERIOD ${U(_)}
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
  float zoom = max(K_ZOOM, length(push) / (K_GROW - 1.) / ${U(ze*.9)});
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
  d = max(d, length(q) - ${U(ze)});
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
const vec3 SHAPE_A[${L.flat().length}] = vec3[](${L.flat().map(([e])=>`vec3(${e.map(U).join(", ")})`).join(", ")});
const vec3 SHAPE_B[${L.flat().length}] = vec3[](${L.flat().map(([,e])=>`vec3(${e.map(U).join(", ")})`).join(", ")});
const int SHAPE_AT[6] = int[](${[0,...L.map((e,t)=>L.slice(0,t+1).flat().length)].join(", ")});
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
// The sponge: a Menger sponge filling all of space, a cell every uSpongeCell, its centres on the room's centre
// and the lattice through it. Each level folds the point into one of the 20 smaller blocks the cell keeps (abs,
// then sorted so x ≥ y ≥ z): a corner, or the beam along z between two corners. The corners are K_OPEN across
// (as a share of the cell); at a third that's Menger's own sponge, every block a cube. Thinner, the beams between
// the corners stretch to keep them joined: the holes open wide, and every beam is still a sponge, its own holes
// drawn out into long windows. The lines through the cells' centres along x, y and z stay open at every level,
// which is where the walk flies. A level is left out once its blocks are thinner than a pixel (it would only
// shimmer), and the last comes in by the levels knob's fraction, so nothing pops.
float cubeOf(vec3 p) {
  vec3 b = abs(p) - 1.;
  return length(max(b, 0.)) + min(max(b.x, max(b.y, b.z)), 0.);
}
vec2 spongeOf(vec3 q) {
  float h = .5 * uSpongeCell;
  vec3 p = (mod(q + h, 2. * h) - h) / h;
  float c = K_OPEN, L = 1. - 2. * c; // a corner's half-size, and a beam's half-length, as shares of the block's
  float k = 1., n = K_SPONGE_LEVELS;
  // no finer than a pixel: the levels whose corners would be under two pixels across are left out
  n = min(n, log(max(gFoot, 1e-6) / (2. * h)) / log(c));
  float d = cubeOf(p);
  // which level carved the face it's near: each level's block lies inside the last, so the levels' distances only
  // grow; the coarsest that reaches (nearly) the most is the one whose face this is
  float won = 0., scale = 1.;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    if (fi >= n) break;
    p = abs(p);
    if (p.x < p.y) p.xy = p.yx;
    if (p.x < p.z) p.xz = p.zx;
    if (p.y < p.z) p.yz = p.zy;
    p.xy = (p.xy - (1. - c)) / c;
    // the corner, or the beam along z, whichever block it's nearer
    p.z = p.z > L ? (p.z - (1. - c)) / c : p.z / L;
    k /= c; // the beam is stretched along z, so 1/c is the most it's scaled by: the distance stays safe
    scale *= c;
    float di = mix(d, cubeOf(p) / k, clamp(n - fi, 0., 1.));
    if (di > d + .03 * scale) won = fi + 1.;
    d = max(d, di);
  }
  return vec2(d * h, 40. + clamp(won * .19, 0., .99));
}
// only the fractal and the sponge are marched; the neon is all met whole
#if SCENE == SPONGE
vec2 contentsOf(vec3 q) { return spongeOf(q); }
#elif SCENE == NEON
vec2 contentsOf(vec3 q) { return vec2(1e5, 0.); } // never asked: the neon is all met whole
#else
vec2 contentsOf(vec3 q) { return fractalOf(q); }
#endif

vec3 hue(float x) { return .55 + .45 * cos(6.2832 * x + vec3(0, 2.1, 4.2)); }
vec3 paintOf(float id) {
  // the sponge: each level its own colour, so the recursion reads as you look further in
  if (id >= 40.) return mix(hue(K_SPONGE_HUE + K_SPONGE_BAND * fract(id) * 5. + uTime / PERIOD), vec3(.95, .9, .8), .15);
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
`,ee=12,na=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform mat4 uCam;        // columns: right, up, forward, place
uniform float uTime;
uniform float uK;         // +1 spherical, −1 hyperbolic
uniform float uSize;      // how big the room's things are
uniform float uFog;       // how fast far rooms fade
uniform float uFar;       // how far a ray goes
uniform int uFaces;
uniform vec4 uNormal[${ee}];
uniform mat4 uGlue[${ee}];
const int MAX_LINES = ${st};
uniform vec4 uLineA[MAX_LINES]; // a point on it
uniform vec4 uLineU[MAX_LINES]; // the unit direction along it there
uniform vec4 uLineR[MAX_LINES]; // from lo to hi along it (from a), and its axis (a pillar) or −1 (an edge)
uniform vec3 uLineMap0[MAX_LINES], uLineMap1[MAX_LINES]; // its ends in the room's map, in room units
uniform int uLines;
out vec4 outColour;
${lt}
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
#define REACH ${rt.toFixed(2)} // the fractal lies within this many uSizes of O
// four measurements at a tetrahedron's corners: quicker to run, and on Direct3D much quicker to compile, than six
vec3 normalOf(vec3 q) {
  vec2 e = vec2(.0008 * uSize, -.0008 * uSize);
  return normalize(e.xyy * thingsOf(q + e.xyy).x + e.yyx * thingsOf(q + e.yyx).x +
                   e.yxy * thingsOf(q + e.yxy).x + e.xxx * thingsOf(q + e.xxx).x);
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
      for (int f = 0; f < ${ee}; f++) {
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
    if ((uScene == FRACTAL && r <= (REACH + .05) * uSize) || uScene == SPONGE) {
      atTime(uTime - uLag * t / uSize);
      h = thingsOf(mapOf(p));
    }

    // the fractal's fog is the space's own, thickened or thinned by its knob (.13 its old fog a room unit)
    float fade = exp(-t * (uScene == SPONGE ? K_SPONGE_FOG / uSize : uScene == FRACTAL ? uFog * K_FRACTAL_FOG / .13 : uFog));
    if (uK > 0.) fade *= smoothstep(far, .7 * far, t);
    // neon: everything in it was met whole as the ray came in; stop once it has faded
    if (uScene == NEON) {
      fade *= exp(-t * uFog * K_REACH / .3);
      if (clear * fade < .02) break;
    } else if (clear * fade < .03) break; // too faint to show from here on: stop marching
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
`;function ft(e){const{yaw:t,pitch:a}=e,o=[Math.sin(t)*Math.cos(a),Math.sin(a),Math.cos(t)*Math.cos(a)],n=[Math.cos(t),0,-Math.sin(t)],s=[o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]];return{right:n,up:s,forward:o}}function sa(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2"),a=[];let o=null;return{available:t!==null,begin(){!t||a.length>4||(o=e.createQuery(),e.beginQuery(t.TIME_ELAPSED_EXT,o))},end(){!t||!o||(e.endQuery(t.TIME_ELAPSED_EXT),a.push(o),o=null)},done(){if(!t)return[];const n=[],s=e.getParameter(t.GPU_DISJOINT_EXT);for(;a.length&&e.getQueryParameter(a[0],e.QUERY_RESULT_AVAILABLE);){const r=a.shift();s||n.push(e.getQueryParameter(r,e.QUERY_RESULT)/1e9),e.deleteQuery(r)}return n}}}const ge={width:1920,height:1080},Pe=2.5,Ne=4,ra=(e,t)=>e.flatMap(a=>Array.from({length:t},(o,n)=>({space:a,scene:n})));function ia(e){if(!e.length)return NaN;const t=[...e].sort((o,n)=>o-n),a=t.length>>1;return t.length%2?t[a]:(t[a-1]+t[a])/2}const ca=e=>({run:0,since:e,gpu:[],frames:0,results:[]});function la(e,t,a,o,n){if(e.run>=t.length)return;const s=a-e.since;if(s<Pe||(e.frames++,e.gpu.push(...o),s<Pe+Ne))return;const r=t[e.run];return e.results.push({...r,...n(r),gpuMs:ia(e.gpu)*1e3,frames:e.gpu.length,fps:e.frames/Ne}),e.run++,e.since=a,e.gpu=[],e.frames=0,e.run>=t.length?"done":"start"}const ht=.2,fa=9/1e3,ha=25/1e3,ut=30,ua=1/50,ma=.5,mt=3,da=2e6,dt=e=>({level:e,sum:0,frames:0,since:0,dropped:-mt}),pa=(e,t)=>Math.max(ht,Math.min(t,Math.sqrt(da/e)));function Ce(e,t,a,o,n){const s={...e,sum:e.sum+t,frames:e.frames+1};if(s.level>o&&(s.level=o),a-e.since<ma)return s;const r=s.sum/s.frames;if(s.sum=0,s.frames=0,s.since=a,r<=0)return s;const l=s.level*Math.sqrt(n/r);return r>n*1.15?(s.level=Math.max(ht,Math.max(l,s.level*Math.SQRT1_2)),s.dropped=a):r<n*.8&&a-e.dropped>mt&&(s.level=Math.min(o,l,s.level*1.1)),s}const pt=14,wa=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec3 uPos;
uniform mat3 uView;    // right, up, forward
uniform float uTime;
out vec4 outColour;
${lt}
#define REACH ${rt.toFixed(2)} // the fractal lies within this of the room's centre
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
const int MAX_FACES = ${pt};
uniform vec4 uFace[MAX_FACES]; // n, d
uniform mat3 uTurn[MAX_FACES]; // the turn a face's glue gives what crosses it
uniform float uTurned;         // 1 when any face's glue turns
uniform int uFaces;

// ---- the room's lines, met whole ----
const int MAX_SEGS = ${st};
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
// the surface's facing, from four measurements at a tetrahedron's corners (each one is the whole shape, so fewer is
// quicker to run and, on Direct3D, much quicker to compile)
vec3 normalOf(vec3 q) {
  vec2 e = vec2(.0015, -.0015);
  return normalize(e.xyy * roomOf(q + e.xyy).x + e.yyx * roomOf(q + e.yyx).x +
                   e.yxy * roomOf(q + e.yxy).x + e.xxx * roomOf(q + e.xxx).x);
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
    // the fractal, as it was when the light now arriving left it; only measured up close. The sponge is
    // everywhere
    float rq = length(q);
    vec2 h = vec2(uScene == FRACTAL ? rq - REACH : 1e5, 0.);
    if ((uScene == FRACTAL && rq <= REACH + .05) || uScene == SPONGE) {
      atTime(uTime - uLag * t);
      h = contentsOf(q);
    }
    // neon: everything in it was met whole as the ray came in; stop once it has faded
    if (uScene == NEON && clear * neonFade(t) < .02) break;
    float far = exp(-t * (uScene == SPONGE ? K_SPONGE_FOG : K_FRACTAL_FOG));
    // too faint to show from here on: stop, rather than march on through copy after copy
    if (uScene != NEON && clear * far < .03) break;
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
        // inside the sponge: a lamp at the eye as well, and darker in the corners, so the tunnels read as
        // tunnels going on in, level after level
#if SCENE == SPONGE
        {
          float lamp = max(dot(n, -v), 0.);
          float a1 = spongeOf(q + n * .1).x;
          float ao = clamp(.3 + 7. * a1, .15, 1.);
          float near = 1.6 / (1. + .35 * t * t); // the lamp fades with distance: near bright, far dim
          colour = (base * (.05 + .3 * diffuse + lamp * near) + spec * .3 * near) * ao;
        }
#endif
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
`,ga=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`,va=`#version 300 es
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
`,ve=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]],xe=e=>e.findIndex(t=>Math.abs(t)>.5),xa=e=>{let t=ve[0];for(const a of ve)a[0]*e[0]+a[1]*e[1]+a[2]*e[2]>t[0]*e[0]+t[1]*e[1]+t[2]*e[2]&&(t=a);return t};function ya(e,t){if(t<.5)return e;const a=ve.filter(s=>xe(s)!==xe(e)),o=a.map(s=>s[1]!==0?.5:1);let n=(t-.5)/.5*o.reduce((s,r)=>s+r,0);for(const[s,r]of o.entries())if((n-=r)<=0)return a[s];return a[a.length-1]}function ba(e,t,a,o,n,s){const r=xe(t),l=t[r],h=1-Math.exp(-1.5*n),f=e.map((S,K)=>K===r?S:S+(a*Math.round(S/a)-S)*h),u=f[r]*l;let d=a*Math.ceil(u/a+1e-6)-u;return d<1e-6&&(d=a),o<d?(f[r]+=l*o,{pos:f,dir:t,crossed:!1}):(f[r]+=l*d,{pos:f,dir:ya(t,s()),crossed:!0})}const p=document.querySelector("#space"),q=document.querySelector("#panel"),te=document.querySelector("#knobs"),i=p.getContext("webgl2",{antialias:!1});if(!i)throw new Error("WebGL2 is not available");const Ie=(e,t)=>{const a=i.createShader(e);if(i.shaderSource(a,t),i.compileShader(a),!i.getShaderParameter(a,i.COMPILE_STATUS))throw new Error(i.getShaderInfoLog(a)??"shader failed");return a};function wt(e){const t=i.createProgram();if(i.attachShader(t,Ie(i.VERTEX_SHADER,ga)),i.attachShader(t,Ie(i.FRAGMENT_SHADER,e)),i.linkProgram(t),!i.getProgramParameter(t,i.LINK_STATUS))throw new Error(i.getProgramInfoLog(t)??"link failed");return{program:t,u:a=>i.getUniformLocation(t,a)}}{const e=new URLSearchParams(location.search),t=e.get("bench");t!==null&&addEventListener("error",a=>{const o={label:`${e.get("label")??""}-error`,error:String(a.error?.message??a.message)};fetch(`http://localhost:${t}/`,{method:"POST",body:JSON.stringify(o)})})}const Ke=new Map,gt=(e,t)=>{const a=`${t} ${c.scene}`;return Ke.get(a)??Ke.set(a,wt(oa(e,c.scene))).get(a)},Z=wt(va),w={texture:i.createTexture(),frame:i.createFramebuffer(),width:0,height:0};function Ue(e,t){e===w.width&&t===w.height||(Object.assign(w,{width:e,height:t}),i.bindTexture(i.TEXTURE_2D,w.texture),i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,e,t,0,i.RGBA,i.UNSIGNED_BYTE,null),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.bindFramebuffer(i.FRAMEBUFFER,w.frame),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,w.texture,0),i.bindFramebuffer(i.FRAMEBUFFER,null))}const he=e=>Nt.find(t=>t.id===e),C=[{key:"1",name:"Rhombic dodecahedral space · flat",flat:et},{key:"2",name:"Truncated octahedral space · flat",flat:Ht},{key:"3",name:"Poincaré dodecahedral space (the Poincaré homology sphere) · spherical, 120 rooms",space:he("poincare"),fog:.3},{key:"4",name:"Mirrored dodecahedron · hyperbolic, every wall a mirror",space:he("mirrored"),fog:.22},{key:"5",name:"Seifert–Weber space · hyperbolic, a 3/10 turn",space:he("seifert-weber"),fog:.18},{key:"6",name:"Half-turn space · flat, a cube, floor to ceiling with a half turn",flat:Gt},{key:"7",name:"Quarter-turn space · flat, a cube, floor to ceiling with a quarter turn",flat:$t},{key:"8",name:"Third-turn space · flat, a hexagonal prism, floor to ceiling with a third turn",flat:Dt},{key:"9",name:"Sixth-turn space · flat, a hexagonal prism, floor to ceiling with a sixth turn",flat:Xt}],Ea=[0,1/256,1/128,1/64,1/32,1/16,1/8,1/4,1/2],Sa=[0,1/48,1/24,1/12,1/6],He=e=>e?`1/${Math.round(1/e)}`:"off",Ae=e=>(e%_+_)%_,v=new URLSearchParams(location.search),Oe=v.get("bench");function vt(){return{pos:[.9,.35,-.9],yaw:-.5,pitch:-.12}}const c={choice:C.find(e=>e.key===v.get("space"))??C[0],scene:Math.max(0,b.findIndex(e=>e.id===v.get("contents"))),cam:vt(),frame:re,hideHere:v.get("away")!==null,fly:v.get("drift")!==null,scale:1,sharp:null,laps:Math.min(2,Math.max(1,Number(v.get("laps")??2)||2)),knobs:xt(Ze()),wander:v.get("wander")!==null,clock:0,flow:0,stats:v.get("stats")!==null,shown:v.get("clean")===null};function xt(e){for(const[t,a]of v){const o=t.startsWith("k.")?g.findIndex(n=>n.id===t.slice(2)):-1;o>=0&&Number.isFinite(Number(a))&&(e[o].set=e[o].now=D(g[o],Number(a)))}return e}function ke(){const e=c.choice.space;if(!e)return;let t=Te(re,-.5,-.12);t=A(t,"forward",-e.inradius*.85,e.k),t=A(t,"up",e.inradius*.2,e.k),c.frame=Me(t,e.k)}ke();b[c.scene].id==="sponge"&&(c.cam.pos=[0,0,0],c.frame=re);const ue=()=>Math.min(window.devicePixelRatio,2),_e=()=>{c.sharp??=dt(pa(p.clientWidth*p.clientHeight*ue()**2,c.scale)),p.width=Math.round(p.clientWidth*ue()),p.height=Math.round(p.clientHeight*ue());const e=Math.min(1,c.sharp.level);Oe!==null?Ue(ge.width,ge.height):Ue(Math.max(1,Math.round(p.width*e)),Math.max(1,Math.round(p.height*e)))};new ResizeObserver(_e).observe(p);const O=e=>ne(g[pe(e)],c.knobs[pe(e)].now),ae=()=>O("lag"),ye=()=>O("hueShift");let Ta=0;function Ge(e,t){const a=pe(e),o=ne(g[a],c.knobs[a].set),n=t.find(s=>s>o+1e-6)??t[0];c.knobs[a].set=D(g[a],n),B()}const yt=()=>g.map((e,t)=>({k:e,i:t})).filter(({k:e})=>e.scene==="all"||e.scene===b[c.scene].id);let oe="";function Ma(){const e=je.filter(a=>a.scene===b[c.scene].id);if(!e.length)return;const t=e[(e.findIndex(a=>a.name===oe)+1)%e.length];oe=t.name;for(const[a,o]of Object.entries(t.values)){const n=g.findIndex(s=>s.id===a);c.knobs[n].set=D(g[n],o)}B()}function Aa(){for(const{k:e,i:t}of yt())c.knobs[t].set=D(e,e.init);B()}const be=new Map;function Re(){te.replaceChildren(),be.clear();const e=document.createElement("b");e.textContent="knobs",te.append(e);for(const{k:t,i:a}of yt()){const o=document.createElement("label"),n=document.createElement("span");n.textContent=t.name;const s=document.createElement("input");Object.assign(s,{type:"range",min:"0",max:"1",step:"0.001"}),s.value=String(c.knobs[a].set),s.addEventListener("input",()=>c.knobs[a].set=Number(s.value)),s.addEventListener("change",()=>s.blur());const r=document.createElement("i");o.append(n,s,r),te.append(o),be.set(a,{input:s,value:r})}B()}function B(){te.hidden=!c.shown;for(const[e,{input:t,value:a}]of be){document.activeElement!==t&&(t.value=String(c.knobs[e].set));const o=ne(g[e],c.knobs[e].now);a.textContent=Math.abs(o)<.1&&o!==0?o.toFixed(3):o.toFixed(2)}}const m=new Set;addEventListener("keydown",e=>{const t=e.key.toLowerCase(),a=C.find(o=>o.key===t);if(a){const o=c.choice.space;c.choice=a,a.space&&a.space!==o&&ke()}else t==="c"?(c.scene=(c.scene+1)%b.length,bt()&&(c.cam.pos=[0,0,0],E=[0,0,1],c.frame=re),Re()):t==="l"?c.laps=c.laps===1?2:1:t==="t"?Ge("lag",Ea):t==="u"?Ge("hueShift",Sa):t==="v"?c.wander=!c.wander:t==="r"?Aa():t==="g"?Ma():t==="o"?c.hideHere=!c.hideHere:t==="f"?c.fly=!c.fly:t==="h"?c.shown=!c.shown:t==="p"?c.stats=!c.stats:t==="["||t==="]"?(c.scale=Math.min(1,Math.max(.25,c.scale+(t==="]"?.25:-.25))),c.sharp=dt(c.scale),_e()):t==="enter"?document.fullscreenElement?document.exitFullscreen():document.body.requestFullscreen():m.add(t===" "?"space":t);Q()});addEventListener("keyup",e=>m.delete(e.key===" "?"space":e.key.toLowerCase()));addEventListener("blur",()=>m.clear());function Oa(e,t){c.choice.space?c.frame=Te(c.frame,e,t):(c.cam.yaw+=e,c.cam.pitch=Math.max(-1.5,Math.min(1.5,c.cam.pitch+t)))}let I=!1;p.addEventListener("pointerdown",e=>{I=!0,p.setPointerCapture(e.pointerId)});p.addEventListener("pointerup",()=>I=!1);p.addEventListener("pointermove",e=>{I&&Oa(e.movementX*.004,-e.movementY*.004)});function Q(){q.hidden=!c.shown,q.innerHTML=`<b>${c.choice.name}</b><br>
    1 rhombic dodecahedral · 2 truncated octahedral · 3 Poincaré · 4 mirrored dodecahedron · 5 Seifert–Weber<br>
    6 half turn · 7 quarter turn · 8 third turn · 9 sixth turn<br>
    C what's inside: ${b[c.scene].name}${je.some(e=>e.scene===b[c.scene].id)?` · G next preset${oe?` (now ${oe})`:""}`:""}<br>
    T time shift: ${ae()>1e-4?`${He(ae())} of the ${_} s cycle a room (${(ae()*_).toFixed(2)} s)`:"off"} · U hue shift: ${ye()>1e-4?`${He(ye())} turn a room`:"off"}${c.choice.space?.k===1?` · L passes round the sphere: ${c.laps}`:""}<br>
    drag to look · W A S D to move · space / shift up and down · F ${c.fly?"stop drifting":"drift"}<br>
    O ${c.hideHere?"fill the room you’re in":"empty the room you’re in"} · [ ] sharpness (${c.scale}${ka()}) · P speed · Enter full screen · H hide this<br>
    knobs, right: V ${c.wander?"hold them still":"let them wander"} · R reset this scene's${_a()}`}function ka(){const e=c.sharp?.level??c.scale;return e<c.scale-.005?`, now ${e.toFixed(2)}`:""}const y={frames:0,gpu:0,gpuFrames:0,since:0,text:""};function _a(){return c.stats?`<br>${y.text}`:""}function Ra(e,t){y.frames++;for(const n of t)y.gpu+=n,y.gpuFrames++;if(e-y.since<.5)return;const a=y.frames/(e-y.since),o=y.gpuFrames?`${(y.gpu/y.gpuFrames*1e3).toFixed(1)} ms`:"not known here";y.text=`${a.toFixed(0)} frames a second · GPU ${o} a frame · drawing ${w.width}×${w.height}, shown at ${p.width}×${p.height}`,Object.assign(y,{frames:0,gpu:0,gpuFrames:0,since:e}),c.stats&&Q()}Q();let E=[0,0,1];const bt=()=>b[c.scene].id==="sponge";function Fa(e,t){const a=c.cam,o=St(c.choice.flat).cell,n=ba(a.pos,E,o,.5*O("speed")*e,e,Math.random);if(a.pos=n.pos,E=n.dir,!I){const r=(E[1]===0?Math.atan2(E[0],E[2]):a.yaw)+Math.sin(t*.13)*.45,l=Math.atan2(Math.sin(r-a.yaw),Math.cos(r-a.yaw)),h=1-Math.exp(-1.2*e);a.yaw+=l*h,a.pitch+=(E[1]*1.25+Math.sin(t*.09)*.25-a.pitch)*h}}function La(e,t){const a=c.cam,o=c.fly&&m.size===0&&bt();o?Fa(e,t):c.fly&&m.size===0&&!I&&(a.yaw+=Math.sin(t*.11)*.12*e,a.pitch+=(Math.sin(t*.07)*.35-a.pitch)*.2*e);const{right:n,forward:s}=ft(a),r=1.4*e,l=(u,d)=>u.forEach((S,K)=>a.pos[K]+=S*d);(m.has("w")||m.has("arrowup"))&&l(s,r),(m.has("s")||m.has("arrowdown"))&&l(s,-r),(m.has("d")||m.has("arrowright"))&&l(n,r),(m.has("a")||m.has("arrowleft"))&&l(n,-r),m.has("space")&&l([0,1,0],r),m.has("shift")&&l([0,1,0],-r),c.fly&&m.size===0&&!o&&l(s,.45*e);const h=jt(c.choice.flat,a.pos);a.pos=h.pos;const f=Zt(h.turn);if(a.yaw+=f,f&&E[1]===0){const u=Math.atan2(E[0],E[2])+f;E=xa([Math.sin(u),0,Math.cos(u)])}}function qa(e,t,a){let o=c.frame;const n=e.inradius/Math.SQRT2;c.fly&&m.size===0&&!I&&(o=Te(o,Math.sin(a*.11)*.12*t,Math.sin(a*.07)*.06*t));const s=1.4*n*t;(m.has("w")||m.has("arrowup"))&&(o=A(o,"forward",s,e.k)),(m.has("s")||m.has("arrowdown"))&&(o=A(o,"forward",-s,e.k)),(m.has("d")||m.has("arrowright"))&&(o=A(o,"right",s,e.k)),(m.has("a")||m.has("arrowleft"))&&(o=A(o,"right",-s,e.k)),m.has("space")&&(o=A(o,"up",s,e.k)),m.has("shift")&&(o=A(o,"up",-s,e.k)),c.fly&&m.size===0&&(o=A(o,"forward",.45*n*t,e.k)),c.frame=Kt(e,Me(o,e.k))}function Et(e,t){i.uniform1f(e("uHideHere"),c.hideHere?1:0),i.uniform1f(e("uLevel"),w.width/p.width),i.uniform1f(e("uLag"),ae()*_/we),i.uniform1f(e("uHue"),ye()/we),i.uniform1fv(e("uKnob"),At(c.knobs)),i.uniform1f(e("uFlow"),Ae(c.flow)),i.uniform1f(e("uFlowRate"),O("speed")*O("flow")),i.uniform4fv(e("uAxis"),t.axes.flatMap((a,o)=>[...a,t.halves[o]])),i.uniform1fv(e("uScrew"),t.screws),i.uniform1f(e("uMirror"),t.mirrored?1:0),i.uniform1f(e("uSpongeCell"),t.cell)}const $e=new Map,St=e=>$e.get(e)??$e.set(e,ct(e)).get(e),De=new Map;function za(e){let t=De.get(e);if(!t){const a=Vt(e).filter(o=>o.axis>=0);t={a:a.flatMap(o=>[...o.a,o.axis]),b:a.flatMap(o=>[...o.w,o.len]),n:a.length},De.set(e,t)}return t}const Xe=new Map,Pa=e=>Xe.get(e)??Xe.set(e,ta(e)).get(e);function Na(){const{program:e,u:t}=gt(wa,"flat");i.useProgram(e);const a=ft(c.cam);i.uniform2f(t("uRes"),w.width,w.height),i.uniform3fv(t("uPos"),c.cam.pos),i.uniformMatrix3fv(t("uView"),!1,[...a.right,...a.up,...a.forward]),i.uniform1f(t("uTime"),Ae(c.clock));const o=c.choice.flat;i.uniform1i(t("uFaces"),Math.min(o.faces.length,pt)),i.uniform4fv(t("uFace"),o.faces.flatMap(s=>[...s.normal,s.dist]));const n=za(o);i.uniform4fv(t("uSegA"),n.a),i.uniform4fv(t("uSegB"),n.b),i.uniform1i(t("uSegs"),n.n),i.uniformMatrix3fv(t("uTurn"),!1,o.faces.flatMap(s=>{const r=nt(s);return[0,1,2].flatMap(l=>[r[0][l],r[1][l],r[2][l]])})),i.uniform1f(t("uTurned"),o.faces.some(s=>s.screw)?1:0),Et(t,St(o))}function Ca(e){const{program:t,u:a}=gt(na,"curved");i.useProgram(t);const o=c.frame;i.uniform2f(a("uRes"),w.width,w.height),i.uniformMatrix4fv(a("uCam"),!1,[...o.right,...o.up,...o.forward,...o.pos]),i.uniform1f(a("uTime"),Ae(c.clock)),i.uniform1f(a("uK"),e.k),i.uniform1f(a("uSize"),e.inradius/Math.SQRT2);const n=e.k>0?c.laps:1;i.uniform1f(a("uFog"),(c.choice.fog??.25)/n),i.uniform1f(a("uFar"),e.k>0?Math.PI*n:9),i.uniform1i(a("uFaces"),Math.min(e.faces.length,ee)),i.uniform4fv(a("uNormal"),e.faces.flatMap(r=>r.normal)),i.uniformMatrix4fv(a("uGlue"),!1,e.faces.flatMap(r=>r.glue));const s=Ia(e);i.uniform4fv(a("uLineA"),s.a),i.uniform4fv(a("uLineU"),s.u),i.uniform4fv(a("uLineR"),s.r),i.uniform3fv(a("uLineMap0"),s.map0),i.uniform3fv(a("uLineMap1"),s.map1),i.uniform1i(a("uLines"),s.n),Et(a,Pa(e))}const Be=new Map;function Ia(e){let t=Be.get(e);if(!t){const a=Ut(e).filter(s=>s.axis>=0),o=e.inradius/Math.SQRT2,n=(s,r)=>{const l=[0,1,2,3].map(u=>se(r,e.k)*s.a[u]+z(r,e.k)*s.u[u]),h=Ve(l,Ee,e.k)/o,f=Math.hypot(l[0],l[1],l[2]);return f>1e-12?[l[0],l[1],l[2]].map(u=>u/f*h):[0,0,0]};t={a:a.flatMap(s=>s.a),u:a.flatMap(s=>s.u),r:a.flatMap(s=>[s.lo,s.hi,s.axis,0]),map0:a.flatMap(s=>n(s,s.lo)),map1:a.flatMap(s=>n(s,s.hi)),n:a.length},Be.set(e,t)}return t}const V=sa(i);let me=performance.now();const Qe=v.get("scenes")?.split(","),We=v.get("spaces")?.split(","),de=ra(C.map(e=>e.key),b.length).filter(e=>(!Qe||Qe.includes(b[e.scene].id))&&(!We||We.includes(e.space)));let H=null;function Ye(e){c.choice=C.find(t=>t.key===e.space),c.scene=e.scene,c.cam=vt(),ke(),c.knobs=xt(Ze()),Object.assign(c,{fly:!1,hideHere:!1,wander:!1,clock:0,flow:0}),Re(),Q()}function Ka(e,t){if(!H){H=ca(e),Ye(de[0]);return}const a=la(H,de,e,t,o=>({name:C.find(n=>n.key===o.space).name,sceneId:b[o.scene].id}));a==="start"&&Ye(de[H.run]),a==="done"&&Ua(H)}async function Ua(e){const t=i.getExtension("WEBGL_debug_renderer_info"),a=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)),o={label:v.get("label")??"",renderer:a,size:ge,at:new Date().toISOString(),results:e.results};q.hidden=!1,q.innerHTML=`<b>bench done</b> · ${a}<br>${e.results.map(n=>`${n.space} ${n.sceneId}: ${n.gpuMs.toFixed(1)} ms`).join(" · ")}`;try{await fetch(`http://localhost:${Oe}/`,{method:"POST",body:JSON.stringify(o)}),q.innerHTML+="<br>sent"}catch(n){q.innerHTML+=`<br>not sent: ${String(n)}`}}const Fe=v.get("wall")!==null,Ha=Fe?ha:fa,Ga=Fe?1/ut:ua;requestAnimationFrame(function e(t){if(Fe&&t-me<1e3/ut-4){requestAnimationFrame(e);return}const a=Math.min(.1,(t-me)/1e3);me=t;const o=t/1e3;Mt(c.knobs,a,o,c.wander),c.clock+=a*O("speed"),c.flow+=a*O("speed")*O("flow"),(c.wander||++Ta%10===0)&&B();const n=V.done();if(Ra(o,n),Oe!==null)Ka(o,n);else if(c.sharp){const r=c.sharp.level;if(V.available)for(const l of n)c.sharp=Ce(c.sharp,l,o,c.scale,Ha);else c.sharp=Ce(c.sharp,a,o,c.scale,Ga);c.sharp.level!==r&&(_e(),Q())}const s=c.choice.space;s?qa(s,a,o):La(a,o),V.begin(),i.bindFramebuffer(i.FRAMEBUFFER,w.frame),i.viewport(0,0,w.width,w.height),s?Ca(s):Na(),i.drawArrays(i.TRIANGLES,0,3),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,p.width,p.height),i.useProgram(Z.program),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,w.texture),i.uniform1i(Z.u("uImage"),0),i.uniform2f(Z.u("uFrom"),w.width,w.height),i.uniform2f(Z.u("uTo"),p.width,p.height),i.drawArrays(i.TRIANGLES,0,3),V.end(),requestAnimationFrame(e)});Re();
