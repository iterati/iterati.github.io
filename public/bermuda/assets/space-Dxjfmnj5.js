import"./modulepreload-polyfill-B5Qt9EMX.js";const v=[{id:"speed",scene:"all",name:"speed",min:0,max:3,init:1,power:1.5},{id:"lag",scene:"all",name:"time shift (share of the cycle a room)",min:0,max:.5,init:1/128,power:3},{id:"hueShift",scene:"all",name:"hue shift (turn a room)",min:0,max:1/6,init:1/24,power:2},{id:"foldA",scene:"fractal",name:"fold one",min:-1.2,max:1.2,init:.3},{id:"foldB",scene:"fractal",name:"fold two",min:-1.2,max:1.2,init:0},{id:"foldDrift",scene:"fractal",name:"folds drifting",min:0,max:2,init:1},{id:"pushX",scene:"fractal",name:"push one",min:.3,max:1.6,init:1},{id:"pushY",scene:"fractal",name:"push two",min:0,max:1.2,init:.55},{id:"pushZ",scene:"fractal",name:"push three",min:0,max:1.2,init:.3},{id:"grow",scene:"fractal",name:"growth (lacy ↔ dense)",min:3.2,max:1.5,init:2},{id:"puff",scene:"fractal",name:"puff",min:.8,max:2.4,init:1.6},{id:"zoom",scene:"fractal",name:"size",min:2.6,max:1.3,init:1.7},{id:"fractalHue",scene:"fractal",name:"colour",min:0,max:1,init:0},{id:"fractalBand",scene:"fractal",name:"colour range",min:0,max:.6,init:.12},{id:"mirrorX",scene:"fractal",name:"mirror x",min:0,max:1,init:1},{id:"mirrorY",scene:"fractal",name:"mirror y",min:0,max:1,init:1},{id:"mirrorZ",scene:"fractal",name:"mirror z",min:0,max:1,init:1},{id:"sort",scene:"fractal",name:"sort (all ways alike)",min:0,max:1,init:1},{id:"boxFold",scene:"fractal",name:"box fold",min:0,max:1,init:0},{id:"ballFold",scene:"fractal",name:"ball fold",min:0,max:1,init:0},{id:"block",scene:"fractal",name:"blocks",min:0,max:1,init:0},{id:"beams",scene:"fractal",name:"beams",min:0,max:1,init:0},{id:"sparks",scene:"swarm",name:"sparks",min:.25,max:4,init:4},{id:"sparkSize",scene:"swarm",name:"size",min:.4,max:3,init:1},{id:"spread",scene:"swarm",name:"spread",min:.15,max:1,init:1},{id:"twirl",scene:"swarm",name:"twirl",min:-2,max:2,init:1},{id:"sparkHue",scene:"swarm",name:"colour",min:0,max:1,init:0},{id:"sparkRange",scene:"swarm",name:"colour range",min:0,max:1,init:1},{id:"pulses",scene:"neon",name:"pulses a room",min:0,max:6,init:2},{id:"pulseSharp",scene:"neon",name:"pulse sharpness",min:1,max:12,init:3},{id:"thick",scene:"neon",name:"thickness",min:.006,max:.14,init:.045,power:1.6},{id:"glow",scene:"neon",name:"glow",min:0,max:3,init:1},{id:"shapes",scene:"neon",name:"shapes",min:0,max:1.6,init:1},{id:"neonHue",scene:"neon",name:"colour",min:0,max:1,init:0},{id:"neonRun",scene:"neon",name:"colours down a pillar",min:0,max:3,init:1},{id:"reach",scene:"neon",name:"how far it shows",min:.6,max:.08,init:.3},{id:"pattern",scene:"neon",name:"pattern (bands · tiles · folds)",min:0,max:2,init:1},{id:"detail",scene:"neon",name:"pattern detail",min:0,max:4,init:2},{id:"cells",scene:"neon",name:"pattern cells round",min:1,max:8,init:3},{id:"flow",scene:"neon",name:"pattern flow (rooms a cycle)",min:-4,max:4,init:1},{id:"edges",scene:"all",name:"edges",min:0,max:1.5,init:0},{id:"edgeThick",scene:"all",name:"edge thickness",min:.004,max:.06,init:.014,power:1.6}],at=[{name:"coral",scene:"fractal",values:{mirrorX:1,mirrorY:1,mirrorZ:1,sort:1,boxFold:0,ballFold:0,block:0,beams:0,grow:2,puff:1.6,pushX:1,pushY:.55,pushZ:.3,foldA:.3,foldB:0,zoom:1.7}},{name:"citadel",scene:"fractal",values:{mirrorX:1,mirrorY:1,mirrorZ:1,sort:1,boxFold:0,ballFold:0,block:1,beams:0,grow:2.3,puff:1.1,pushX:1,pushY:.4,pushZ:.15,foldA:.08,foldB:.04,zoom:1.6}},{name:"sponge",scene:"fractal",values:{mirrorX:1,mirrorY:1,mirrorZ:1,sort:1,boxFold:0,ballFold:0,block:.35,beams:.9,grow:3,puff:1.2,pushX:1.2,pushY:1.2,pushZ:.6,foldA:0,foldB:0,zoom:1.5}},{name:"box and ball",scene:"fractal",values:{mirrorX:0,mirrorY:0,mirrorZ:0,sort:0,boxFold:1,ballFold:1,block:.6,beams:0,grow:2.1,puff:1.3,pushX:.9,pushY:.5,pushZ:.7,foldA:.5,foldB:-.4,zoom:2.2}},{name:"spires",scene:"fractal",values:{mirrorX:1,mirrorY:0,mirrorZ:.4,sort:.3,boxFold:.3,ballFold:0,block:.7,beams:.2,grow:2.2,puff:1.2,pushX:1,pushY:1.1,pushZ:.2,foldA:.7,foldB:.25,zoom:1.8}}],ue=(e,t)=>e.min+(e.max-e.min)*Math.min(1,Math.max(0,t))**(e.power??1),L=(e,t)=>Math.min(1,Math.max(0,(t-e.min)/(e.max-e.min)))**(1/(e.power??1)),ot=()=>v.map((e,t)=>{const a=L(e,e.init);return{set:a,now:a,rate:.021+.013*(t*.618034%1),phase:t*2.399}}),Ft=.18;function zt(e,t,a,o){const n=1-Math.exp(-3*t);for(const r of e){const i=o?Math.min(1,Math.max(0,r.set+Ft*Math.sin(a*r.rate*2*Math.PI+r.phase))):r.set;r.now+=(i-r.now)*n}}const qt=e=>v.map((t,a)=>ue(t,e[a].now)),W=e=>v.findIndex(t=>t.id===e),Ct=`uniform float uKnob[${v.length}];
${v.map((e,t)=>`#define K_${e.id.replace(/[A-Z]/g,a=>"_"+a).toUpperCase()} uKnob[${t}]`).join(`
`)}
`,pe=(1+Math.sqrt(5))/2,Y=[0,0,0,1],F=(e,t,a)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+a*e[3]*t[3],me=(e,t)=>t===1?Math.cos(e):Math.cosh(e),P=(e,t)=>t===1?Math.sin(e):Math.sinh(e);function X(e,t,a){const o=F(e,t,a);return a===1?Math.acos(Math.min(1,Math.max(-1,o))):Math.acosh(Math.max(1,-o))}const N=(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a,e[3]+t[3]*a],B=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t],Q=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function H(e,t){const a=[0,0,0,0];for(let o=0;o<4;o++)for(let n=0;n<4;n++)a[n]+=e[o*4+n]*t[o];return a}function nt(e,t){const a=new Array(16).fill(0);for(let o=0;o<4;o++)for(let n=0;n<4;n++)for(let r=0;r<4;r++)a[o*4+n]+=e[r*4+n]*t[o*4+r];return a}function Pt(e,t){const a=new Array(16);for(let o=0;o<4;o++)for(let n=0;n<4;n++)a[o*4+n]=e[n*4+o]*(n===3?t:1)*(o===3?t:1);return a}function Nt(e,t){const[a,o,n]=e,r=Math.cos(t),i=Math.sin(t),c=1-r;return[c*a*a+r,c*a*o+n*i,c*a*n-o*i,0,c*a*o-n*i,c*o*o+r,c*o*n+a*i,0,c*a*n+o*i,c*o*n-a*i,c*n*n+r,0,0,0,0,1]}function Bt(e,t,a){const o=me(t,a),n=P(t,a),r=Q.slice();for(let i=0;i<3;i++){for(let c=0;c<3;c++)r[i*4+c]+=(o-1)*e[c]*e[i];r[i*4+3]=-a*n*e[i]}for(let i=0;i<3;i++)r[12+i]=n*e[i];return r[15]=o,r}function Kt(e,t){const a=Q.slice(),o=[e[0],e[1],e[2],t*e[3]];for(let n=0;n<4;n++)for(let r=0;r<4;r++)a[n*4+r]-=2*e[r]*o[n];return a}const y=(()=>{const e=[];for(const a of[1,-1])for(const o of[pe,-pe])e.push([0,a,o],[a,o,0],[o,0,a]);const t=Math.hypot(1,pe);return e.map(a=>a.map(o=>o/t))})();function It(e,t){const a=(1+Math.cos(e))/(1-1/Math.sqrt(5));return t===1?Math.acos(Math.sqrt(a)):Math.acosh(Math.sqrt(a))}function Ut(e,t,a){return a===1?[-Math.cos(t)*e[0],-Math.cos(t)*e[1],-Math.cos(t)*e[2],Math.sin(t)]:[-Math.cosh(t)*e[0],-Math.cosh(t)*e[1],-Math.cosh(t)*e[2],-Math.sinh(t)]}const _e=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ht=1/Math.sqrt(5),ne=(e,t)=>Math.abs(_e(y[e],y[t])-Ht)<1e-9;function rt(e,t){const a=[];for(let o=0;o<12;o++)for(let n=o+1;n<12;n++)for(let r=n+1;r<12;r++){if(!ne(o,n)||!ne(n,r)||!ne(o,r))continue;const i=[0,1,2].map(g=>y[o][g]+y[n][g]+y[r][g]),c=Math.hypot(...i),h=i.map(g=>g/c),f=_e(y[o],h),u=t===1?Math.atan(Math.tan(e)/f):Math.atanh(Math.tanh(e)/f);a.push({at:[P(u,t)*h[0],P(u,t)*h[1],P(u,t)*h[2],me(u,t)],faces:[o,n,r]})}return a}function ge(e,t,a,o,n){const r=It(o,a),i=y.map(f=>Ut(f,r,a)),c=y.map((f,u)=>{if(n==="mirror")return{normal:i[u],glue:Kt(i[u],a),partner:u};const g=nt(Bt(f,2*r,a),Nt(f,n)),de=y.findIndex(Lt=>_e(f,Lt)<-.99);return{normal:i[u],glue:Pt(g,a),partner:de}}),h=[];for(let f=0;f<12;f++)for(let u=f+1;u<12;u++)ne(f,u)&&h.push({faces:[f,u],cos:F(i[f],i[u],a)});return{id:e,name:t,k:a,faces:c,edges:h,inradius:r,mirrored:n==="mirror",screw:n==="mirror"?0:n}}const $t=[ge("poincare","Poincaré dodecahedral space",1,2*Math.PI/3,Math.PI/5),ge("mirrored","Mirrored dodecahedron",-1,Math.PI/2,"mirror"),ge("seifert-weber","Seifert–Weber space",-1,2*Math.PI/5,3*Math.PI/5)];function Xt(e,t){let a=Q,o=t;for(let n=0;n<32;n++){let r=-1,i=-1e-12;if(e.faces.forEach((c,h)=>{const f=F(o,c.normal,e.k);f<i&&([i,r]=[f,h])}),r<0)break;a=nt(e.faces[r].glue,a),o=H(e.faces[r].glue,o)}return a}const st={right:[1,0,0,0],up:[0,1,0,0],forward:[0,0,1,0],pos:Y},Gt=(e,t,a,o)=>{const n=me(a,o),r=P(a,o);return{...e,pos:N(B(e.pos,n),e[t],r),[t]:N(B(e[t],n),e.pos,-o*r)}},_=Gt;function ke(e,t,a){const o=(h,f,u)=>[N(B(h,Math.cos(u)),f,Math.sin(u)),N(B(f,Math.cos(u)),h,-Math.sin(u))],[n,r]=o(e.forward,e.right,t),[i,c]=o(n,e.up,a);return{pos:e.pos,right:r,up:c,forward:i}}function Me(e,t){const a=h=>B(h,1/Math.sqrt(Math.abs(F(h,h,t)))),o=a(e.pos),n=(h,f,u)=>N(h,f,-F(h,f,t)/u),r=a(n(e.forward,o,t)),i=a(n(n(e.right,o,t),r,1)),c=a(n(n(n(e.up,o,t),r,1),i,1));return{pos:o,forward:r,right:i,up:c}}function Dt(e,t){const a=Xt(e,t.pos);return a===Q?t:Me({pos:H(a,t.pos),right:H(a,t.right),up:H(a,t.up),forward:H(a,t.forward)},e.k)}Q.map(e=>-e);function Wt(e){const t=e.k,a=e.inradius,n=y.filter((c,h)=>y.findIndex(f=>c[0]+f[0]===0&&c[1]+f[1]===0&&c[2]+f[2]===0)>h).map((c,h)=>({a:Y,u:[...c,0],lo:-a,hi:a,axis:h}));if(e.id==="projective")return n;const r=rt(a,t),i=[];return r.forEach((c,h)=>r.forEach((f,u)=>{if(u<=h||c.faces.filter(de=>f.faces.includes(de)).length<2)return;const g=N(f.at,c.at,-F(f.at,c.at,t)/t);i.push({a:c.at,u:B(g,1/Math.sqrt(F(g,g,t))),lo:0,hi:X(c.at,f.at,t),axis:-1})})),[...n,...i]}const Pe=e=>{const t=Math.hypot(...e);return e.map(a=>a/t)},G=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],z=(e,t,a=0)=>e.flatMap(o=>[o,o.map(n=>-n)]).map(o=>({normal:Pe(o),dist:t(Pe(o)),screw:a})),O=[1,-1],it={id:"rhombic",faces:z([[1,1,0],[1,-1,0],[0,1,1],[0,1,-1],[1,0,1],[1,0,-1]],()=>Math.SQRT2),corners:[...[0,1,2].flatMap(e=>O.map(t=>[0,1,2].map(a=>a===e?2*t:0))),...O.flatMap(e=>O.flatMap(t=>O.map(a=>[e,t,a])))],edge:Math.sqrt(3)},V=Math.SQRT2/(Math.sqrt(3)/2),Yt={id:"truncated",faces:[...z([[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1]],()=>Math.SQRT2),...z([[1,0,0],[0,1,0],[0,0,1]],()=>V)],corners:[0,1,2].flatMap(e=>[0,1,2].filter(t=>t!==e).flatMap(t=>O.flatMap(a=>O.map(o=>{const n=[0,0,0];return n[t]=a*V/2,n[3-e-t]=o*V,n})))),edge:V/Math.SQRT2},A=Math.SQRT2;function lt(e,t){return{id:e,faces:[...z([[1,0,0],[0,0,1]],()=>A),...z([[0,1,0]],()=>A,t)],corners:O.flatMap(a=>O.flatMap(o=>O.map(n=>[a*A,o*A,n*A]))),edge:2*A}}const we=A/Math.cos(Math.PI/6);function ct(e,t){return{id:e,faces:[...z([0,1,2].map(a=>[Math.cos(a*Math.PI/3),0,Math.sin(a*Math.PI/3)]),()=>A),...z([[0,1,0]],()=>A,t)],corners:O.flatMap(a=>[0,1,2,3,4,5].map(o=>{const n=Math.PI/6+o*Math.PI/3;return[we*Math.cos(n),a*A,we*Math.sin(n)]})),edge:we}}const Qt=lt("half-turn",Math.PI),jt=lt("quarter-turn",Math.PI/2),Zt=ct("third-turn",2*Math.PI/3),Vt=ct("sixth-turn",Math.PI/3),ft=[[1,0,0],[0,1,0],[0,0,1]],Jt=(e,t)=>[G(e[0],t),G(e[1],t),G(e[2],t)],ea=(e,t)=>e.map(a=>[0,1,2].map(o=>a[0]*t[0][o]+a[1]*t[1][o]+a[2]*t[2][o]));function ta(e,t){const a=Math.cos(t),o=Math.sin(t),[n,r,i]=e,c=1-a;return[[a+c*n*n,c*n*r-o*i,c*n*i+o*r],[c*n*r+o*i,a+c*r*r,c*r*i-o*n],[c*n*i-o*r,c*r*i+o*n,a+c*i*i]]}const ht=e=>e.screw?ta(e.normal,-e.screw):ft,aa=(e,t)=>e.faces.map(a=>a.dist-G(a.normal,t));function oa(e,t){let a=t,o=ft;for(let n=0;n<32;n++){const r=aa(e,a),i=r.indexOf(Math.min(...r));if(r[i]>=0)break;const c=e.faces[i],h=ht(c);a=Jt(h,a.map((f,u)=>f-2*c.dist*c.normal[u])),o=ea(h,o)}return{pos:a,turn:o}}const na=e=>Math.atan2(e[0][2],e[0][0]),ut=44;function ra(e){const t=(n,r)=>Math.abs(G(n.normal,r)-n.dist)<1e-9,a=e.faces.filter((n,r)=>r%2===0).map((n,r)=>({a:n.normal.map(i=>-i*n.dist),w:n.normal,len:2*n.dist,axis:r})),o=[];return e.corners.forEach((n,r)=>e.corners.forEach((i,c)=>{if(c<=r||e.faces.filter(f=>t(f,n)&&t(f,i)).length<2)return;const h=Math.hypot(i[0]-n[0],i[1]-n[1],i[2]-n[2]);o.push({a:n,w:[(i[0]-n[0])/h,(i[1]-n[1])/h,(i[2]-n[2])/h],len:h,axis:-1})})),[...a,...o]}const S=[{id:"lava",name:"lava: gel that streams through the walls, and breathes in the corners"},{id:"swarm",name:"swarm: sparks streaming through the walls, turned by each wall as they pass"},{id:"fractal",name:"fractal: folds of itself, slowly changing"},{id:"neon",name:"neon: pillars from room to room with light streaming down them, the edges lit, shapes turning and changing at the centre"}],mt=1.25,dt=Math.SQRT2,le=2*dt,w=(e,t)=>{const a=Math.sin(e*12.9898+t*78.233)*43758.5453;return a-Math.floor(a)},R=80,ce=4,Ee=.04,pt=.6,sa=.15,D=7,J=Array.from({length:D*ce},(e,t)=>({axis:Math.floor(t/ce),offset:.08+(pt-.08)*w(t,1),turn:2*Math.PI*w(t,2),at:le*w(t,3),laps:(w(t,4)<.5?-1:1)*2*(2+Math.floor(4*w(t,5))),turns:Math.floor(11*w(t,6))-5,size:Ee*(.55+.45*w(t,7)),tint:w(t,8)})),ia=.25,$=.3,gt=2,M=Array.from({length:D*gt},(e,t)=>({axis:t>>1,offset:t&1?.12+.13*w(t,11):.04*w(t,11),turn:2*Math.PI*w(t,12),at:le*w(t,13),laps:(w(t,14)<.5?-1:1)*2*(1+Math.floor(2*w(t,15))),turns:Math.floor(5*w(t,16))-2,size:.17+.08*w(t,17),tint:w(t,18)})),Se=Math.max(...M.map(e=>e.size)),wt=.2,Ne=24,Be=.3,Ke=.8,la=e=>{const t=Math.hypot(...e);return e.map(a=>a/t)};function vt(e){const t=e.faces.filter((o,n)=>n%2===0),a=(o,n,r)=>Math.min(...e.faces.map(i=>[i.dist,Math.abs(o[0]*i.normal[0]+o[1]*i.normal[1]+o[2]*i.normal[2])]).filter(([,i])=>i<.99).map(([i,c])=>(i-n*c-r)/Math.sqrt(1-c*c)));return{axes:t.map(o=>o.normal),halves:t.map(o=>o.dist),widths:t.map(o=>Math.min(1,a(o.normal,o.dist,sa+.02)/pt,a(o.normal,o.dist,Se+$/4+.01)/ia)),screws:t.map(o=>o.screw),mirrored:!1,corners:e.corners.map(o=>[...o,1]),cornersAt:e.corners,cornerSize:wt*e.edge,cornerFrom:Math.min(...e.corners.map(o=>Math.hypot(...o)))}}vt(it);function ca(e){const t=e.inradius/Math.SQRT2,a=e.id==="projective"?[]:rt(e.inradius,e.k).map(n=>n.at);let o=1/0;for(const n of a)for(const r of a)n!==r&&(o=Math.min(o,X(n,r,e.k)));return{axes:y.filter((n,r)=>y.findIndex(i=>n[0]+i[0]===0&&n[1]+i[1]===0&&n[2]+i[2]===0)>r),halves:[0,1,2,3,4,5].map(()=>dt),widths:[0,1,2,3,4,5].map(()=>1),screws:[0,1,2,3,4,5].map(()=>e.screw),mirrored:e.mirrored,corners:a,cornerSize:a.length?wt*o/t:0,cornerFrom:a.length?Math.min(...a.map(n=>X(n,Y,e.k)))/t:1e5,cornersAt:a.map(n=>{const r=X(n,Y,e.k)/t,i=Math.hypot(n[0],n[1],n[2]);return[n[0],n[1],n[2]].map(c=>c/i*r)})}}const ee=(1+Math.sqrt(5))/2,te=e=>[e,[e[1],e[2],e[0]],[e[2],e[0],e[1]]],k=e=>{const t=[];for(const a of e)for(const o of[1,-1])for(const n of[1,-1])for(const r of[1,-1]){const i=[a[0]*o,a[1]*n,a[2]*r];t.some(c=>c.every((h,f)=>Math.abs(h-i[f])<1e-9))||t.push(i)}return t},fa=[{vertices:k(te([1,0,0])),normal:[1,1,1]},{vertices:[...k([[1,1,1]]),...k(te([2,0,0]))],normal:[1,1,0]},{vertices:k(te([0,1,ee])),normal:[1,1,1]},{vertices:[...k([[1,1,1]]),...k(te([0,1/ee,ee]))],normal:[0,1,ee]},{vertices:k([[1,1,1]]),normal:[1,0,0]}],q=fa.map(({vertices:e,normal:t})=>{const a=la(t),o=Math.max(...e.map(h=>h[0]*a[0]+h[1]*a[1]+h[2]*a[2])),n=e.map(h=>h.map(f=>f/o)),r=(h,f)=>Math.hypot(h[0]-f[0],h[1]-f[1],h[2]-f[2]);let i=1/0;n.forEach((h,f)=>n.forEach((u,g)=>g>f&&(i=Math.min(i,r(h,u)))));const c=[];return n.forEach((h,f)=>n.forEach((u,g)=>g>f&&r(h,u)<i*1.001&&c.push([h,u]))),c}),x=e=>Number.isInteger(e)?`${e}.`:`${e}`,xt=e=>e.map(t=>`vec4(${t.map(x).join(", ")})`).join(", "),Ie=e=>xt(e.map(t=>[t.offset,t.turn,t.at,t.laps])),Ue=e=>xt(e.map(t=>[t.turns,t.size,t.tint,t.axis])),bt=`
${Ct}
uniform int uScene;
uniform float uTwirl; // the swarm's twirl clock, seconds: turned by its knob, so a turn of the knob never jumps
uniform float uFlow, uFlowRate; // the neon patterns' clock, seconds at their flow (rooms a cycle), and its rate now
uniform float uHideHere; // 1: the room the eye is in is left empty, so only its copies show
uniform float uLag;        // seconds of delay for every room unit a ray has come
uniform float uWidth[${D}]; // how far out each axis's travellers may go, as a share of their offsets
uniform vec4 uAxis[${D}];     // the lines through opposite faces' centres, in the room's frame, and how far out their faces are
uniform float uScrew[${D}]; // how far each axis's glue turns what goes one room along it
uniform float uMirror;     // 1: every wall a mirror
uniform vec4 uCorner[${Ne}];  // the room's corners, as points of the space
uniform vec3 uCornerAt[${Ne}]; // and in the room's map, in room units
uniform int uCorners;
uniform float uCornerSize; // the corner gel's size, in room units
uniform int uTravellers;    // how many travellers the scene has (MOTES or BLOBS); a uniform, so the loops stay loops
uniform float uCornerFrom; // how far the nearest corner is from the centre, in room units
float gT;                  // the scene's time at the point being asked about; set by atTime
float gFoot;               // how wide a pixel is there, in room units; set by the renderer
float gAway;               // how far the ray has come, in room units; set by the renderer
uniform float uHue;
uniform float uLevel; // the drawn picture's pixels per screen pixel (it's stretched to the screen)        // how far round the colour wheel things turn, per room unit away

// the geometry, from the renderer: a point of the room (room units) as a point of the space; how far apart two
// points are, as a number that grows with the distance, and that number as the distance in room units; and
// the point along axis u, out by w across it (screwOf: slide along u, then out)
vec4 liftOf(vec3 q);
float gapOf(vec4 a, vec4 b);
float apartOf(float gap);
vec4 screwOf(vec3 u, float along, vec3 w);

#define PERIOD ${x(R)}
#define TAU 6.28318531
#define BEAT (TAU / PERIOD) // once a cycle, in radians a second
const vec4 MOTE_A[${J.length}] = vec4[](${Ie(J)});
const vec4 MOTE_B[${J.length}] = vec4[](${Ue(J)});
const vec4 BLOB_A[${M.length}] = vec4[](${Ie(M)});
const vec4 BLOB_B[${M.length}] = vec4[](${Ue(M)});

// a soft minimum, so blobs melt together where they meet; their heats mix where they melt
void melt(inout float d, inout float heat, float e, float eHeat, float k) {
  float h = clamp(.5 + .5 * (e - d) / k, 0., 1.);
  d = mix(e, d, h) - k * h * (1. - h);
  heat = mix(eHeat, heat, h);
}
mat2 turn2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

// how far q is from axis u (in the room's map: only good enough to skip an axis's travellers)
float offAxis(vec3 q, vec3 u) { return length(q - u * dot(q, u)); }

// Where along its axis a traveller is in this room, and how far round: (along, turn) for its own copy and, while
// it's within reach of a wall, for the copy the wall's glue carries in from the far side (along is 1e5 when
// there's none). contents.ts, copiesOf, does the same. Cheap: no trigonometry, so far travellers can be skipped
// before they're placed.
vec4 alongOf(float at, float turn, float reach, float half_, float screw) {
  float lap = 2. * half_;
  float a, a1 = 1e5, t1 = turn;
  if (uMirror > .5) {
    float b = mod(at + half_, 2. * lap);
    a = b < lap ? b - half_ : 2. * lap - half_ - b;
    if (a > half_ - reach) a1 = lap - a;
    else if (a < reach - half_) a1 = -lap - a;
  } else {
    float j = floor(at / lap + .5);
    a = at - j * lap;
    turn -= j * screw;
    t1 = turn;
    if (a > half_ - reach) { a1 = a - lap; t1 = turn - screw; }
    else if (a < reach - half_) { a1 = a + lap; t1 = turn + screw; }
  }
  return vec4(a, turn, a1, t1);
}
// a frame across axis u: e1, e2 and u right-handed (contents.ts, across)
mat2x3 acrossOf(vec3 u) {
  vec3 e1 = normalize(cross(u, abs(u.y) < .9 ? vec3(0, 1, 0) : vec3(1, 0, 0)));
  return mat2x3(e1, cross(u, e1));
}
// the traveller's place, \`along\` its axis and \`offset\` out at \`turn\`
vec4 placeOf(vec3 u, mat2x3 e, float along, float turn, float offset) {
  return screwOf(u, along, e * (offset * vec2(cos(turn), sin(turn))));
}
// where a traveller is along its axis and round it at time T, brought into the room (travellerAt, then alongOf)
vec4 travellerAt(vec4 A, vec4 B, float T, float W, float reach, float half_) {
  // the screw goes with the slide, so that's on the slide's clock; its own turning (B.x turns a cycle) on W's
  float screw = uScrew[int(B.w)];
  return alongOf(A.z + A.w * 2. * half_ / PERIOD * T, A.y + (TAU * B.x * W + A.w * screw * T) / PERIOD, reach, half_, screw);
}

mat2 gFoldA, gFoldB;
void atTime(float T) {
  gT = T;
  if (uScene == 2) {
    gFoldA = turn2(K_FOLD_A + .25 * K_FOLD_DRIFT * sin(T * BEAT * 2.));
    gFoldB = turn2(K_FOLD_B + .2 * K_FOLD_DRIFT * sin(T * BEAT + 1.));
  }
}

// ---- Things met whole, a room at a time ----
// Marching past sparks, or through far rooms full of gel, takes many small steps. Instead, as the ray enters each
// room, work out where it passes each spark (or far blob) once: how far along it comes closest, and how close.
// That's exact in every geometry (passOf, from the renderer), and gives the hit, a soft edge and the glow around
// it in one go. What it meets waits in a queue, nearest first, and is drawn when the march gets that far, so
// it still sits in front of or behind the room's edges as it should.
vec2 passOf(vec4 p, vec4 d, vec4 X); // from p heading d: how far along the ray it comes closest to X, and how close
float halfChord(float near, float r); // half the length of the ray inside a ball of radius r it passes near from
float fadeOf(float t);                // how much of a thing at ray distance t shows through the fog
float footOf(float t);                // a pixel's width at ray distance t, in room units
vec3 chartOf(vec4 p);                 // a point of the space in the room's map, in room units
vec4 aheadOf(vec4 p, vec4 d, float s);
vec2 aroundOf(vec4 p, vec3 u); // how far along axis u p is, and how far out from it, in room units // s room units along the ray from p heading d

vec3 hue(float x);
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
// a shining thing's own light, by how squarely its surface faces you
vec3 glowing(vec3 base, float facing) {
  return base * (.6 + 1.1 * facing * facing) + vec3(1., .85, .6) * pow(facing, 8.) * .5 + base * pow(1. - facing, 2.) * .7;
}

// One spark's copy at X, seen along a ray that entered the room at ray distance t0 (unit: the renderer's units per
// room unit) and crosses len room units of it.
void spark(vec4 p, vec4 d, float len, float t0, float unit, vec4 X, float size, vec3 base, inout vec3 sum, inout float clear, inout vec3 glow) {
  vec2 m = passOf(p, d, X);
  if (m.x < -.3 || m.x > len + .3) return;
  float t = t0 + max(m.x, 0.) * unit;
  float fade = fadeOf(t), foot = footOf(t);
  // smaller than half a screen pixel across: not drawn at all
  if (2. * size < .5 * foot * uLevel || m.y >= size + foot * .5) return;
  base = shifted(base, t / unit);
  float s = m.x - halfChord(m.y, min(m.y + .001, size));
  if (s < 0. || s >= len) return;
  // a soft edge a pixel wide; smaller than a drawn pixel, faint in proportion
  float cover = clamp((size - m.y) / foot + .5, 0., 1.) * min(1., 2. * size / foot);
  float facing = sqrt(max(1. - m.y * m.y / (size * size), 0.));
  meet(t0 + s * unit, cover * mix(FOG, glowing(base, facing), fade), cover, sum, clear);
}
// One gel ball's copy (a far blob, or the corners' gel): see-through, glowing inside, with a sheen at its rim.
void gelBall(vec4 p, vec4 d, float len, float t0, float unit, vec4 X, float size, vec3 base, float gel, float sheen, inout vec3 sum, inout float clear) {
  vec2 m = passOf(p, d, X);
  if (m.y >= size) return;
  float half_ = halfChord(m.y, size), s = m.x - half_;
  if (s < 0. || s >= len) return;
  float t = t0 + s * unit;
  float fade = fadeOf(t);
  base = shifted(base, t / unit);
  float facing = sqrt(max(1. - m.y * m.y / (size * size), 0.));
  float rim = pow(1. - facing, 3.);
  float skin = mix(sheen, 1., rim * .6);           // the surface stops more at a glancing angle
  float k = 1. - exp(-gel * 2. * half_);            // the gel inside
  vec3 lit = base * (.45 + .55 * facing) + rim * base * .5 + vec3(.6) * pow(facing, 24.) * .4;
  vec3 c = skin * lit + (1. - skin) * k * base * .7;
  float a = 1. - (1. - skin) * (1. - k);
  meet(t, mix(FOG * a, c, fade), a, sum, clear);
}

// Everything met whole in this room: the sparks, or (far off) the lava. Most of each axis's travellers are nowhere
// near the ray, and a cheap look rules them out before any are placed: is the ray anywhere near the axis's
// cylinder, and does it pass the stretch of the axis the traveller is at? Both are worked out in the room's map from
// where the ray comes in and goes out, which in a curved room is a little bent, hence the margin.
void meetRoom(vec4 p, vec4 d, float len, float t0, float unit, inout vec3 sum, inout float clear, inout vec3 glow) {
  qN = 0;
  if (fadeOf(t0) < .12) return; // lost in the fog
  float T0 = uTime - uLag * t0 / unit;
  float foot = footOf(t0 + len * unit);
  vec3 q0 = chartOf(p), q1 = chartOf(aheadOf(p, d, len));
  float bend = unit == 1. ? 0. : .1 * len + .05;
  bool sparks = uScene == 1;
  // how far from a traveller's centre the ray must come for it to matter: a spark's or a blob's size
  float reach_ = (sparks ? ${x(Ee)} * K_SPARK_SIZE + foot : ${x(Se)}) + bend;
  float W0 = uTwirl - uLag * t0 / unit;
  for (int i = 0; i < uTravellers; i++) {
    vec4 A = sparks ? MOTE_A[i] : BLOB_A[i % ${M.length}], B = sparks ? MOTE_B[i] : BLOB_B[i % ${M.length}];
    vec4 ax = uAxis[int(B.w)];
    vec3 u = ax.xyz;
    A.x *= uWidth[int(B.w)];
    if (sparks) {
      // the sparks knob: how many to an axis, the last of them growing in as it's turned up; and their size and
      // spread from the axis (only ever narrower than the room allows)
      B.y *= K_SPARK_SIZE * clamp(K_SPARKS - float(i % ${ce}), 0., 1.);
      if (B.y < 1e-4) continue;
      A.x *= K_SPREAD;
    }
    float a0 = dot(q0, u), a1 = dot(q1, u);
    // how close the ray comes to the axis
    vec3 r0 = q0 - u * a0, rr = q1 - u * a1 - r0;
    if (length(r0 + rr * clamp(-dot(r0, rr) / max(dot(rr, rr), 1e-9), 0., 1.)) > A.x + reach_) continue;
    // and whether it passes the stretch of the axis the traveller's copies are at
    vec4 c = travellerAt(A, B, T0, sparks ? W0 : T0, sparks ? B.y + foot : B.y, ax.w);
    float lo = min(a0, a1) - reach_ - A.x, hi = max(a0, a1) + reach_ + A.x;
    mat2x3 e = acrossOf(u);
    vec3 base = sparks ? hue(fract(K_SPARK_HUE + K_SPARK_RANGE * B.z + T0 / PERIOD)) : paintOf(8. + B.z * .99);
    for (int n = 0; n < 2; n++) {
      float a = n == 0 ? c.x : c.z;
      if (a < lo || a > hi) continue;
      vec4 X = placeOf(u, e, a, n == 0 ? c.y : c.w, A.x);
      if (sparks) spark(p, d, len, t0, unit, X, B.y, base, sum, clear, glow);
      else gelBall(p, d, len, t0, unit, X, B.y, base, 2.2, .3, sum, clear);
    }
  }
  if (!sparks) {
    float size = uCornerSize * (1. + ${x(Be)} * sin(T0 * BEAT * 6.));
    vec3 base = paintOf(10. + fract(.5 + .5 * sin(T0 * BEAT * 4.)) * .99);
    vec3 run = q1 - q0;
    for (int c = 0; c < uCorners; c++) {
      // only the corners the ray comes near
      vec3 w = uCornerAt[c] - q0;
      if (length(w - run * clamp(dot(w, run) / max(dot(run, run), 1e-9), 0., 1.)) > size + bend) continue;
      gelBall(p, d, len, t0, unit, uCorner[c], size, base, 1.5, .22, sum, clear);
    }
  }
}
// The lava in the room the eye is in: marched, so its blobs melt together. As the ray comes into the room, the blob
// copies and corners it passes anywhere near are found once (gatherLava) and kept; every point the march then
// measures is a few plain distances. A blob the ray never comes near can't be hit, so leaving it out is safe.
#define NEARBY 6
vec4 nX[NEARBY];   // the blob copies near the ray
vec2 nB[NEARBY];   // and their size and heat
int nN = 0;
vec4 cX[4];        // the corners near the ray
int cN = 0;
// where along the ray (ray distance) it is inside each one's bounding ball, a little bigger than the thing even
// where it melts into another: outside all of them there's nothing to hit, and the march jumps to the next
vec2 iv[NEARBY + 4];
int iN = 0;
void bound(vec2 m, float r, float t0, float unit) {
  if (m.y >= r || iN == NEARBY + 4) return;
  float h = halfChord(m.y, r);
  for (int k = 0; k < NEARBY + 4; k++) if (k == iN) iv[k] = vec2(t0 + (m.x - h) * unit, t0 + (m.x + h) * unit);
  iN++;
}
// how far the march can jump from ray distance t: 0 inside a bounding ball
float lavaGap(float t) {
  float next = 1e5;
  for (int k = 0; k < NEARBY + 4; k++) {
    if (k >= iN) break;
    if (t >= iv[k].x && t <= iv[k].y) return 0.;
    if (iv[k].x > t) next = min(next, iv[k].x - t);
  }
  return next;
}
float gCornerSize, gCornerTint;
void gatherLava(vec4 p, vec4 d, float len, float t0, float unit) {
  nN = 0;
  cN = 0;
  iN = 0;
  float T0 = uTime - uLag * t0 / unit;
  float far = ${x(Se+$)};
  // first the cheap look meetRoom takes, in the room's map, then the exact pass for what's left
  vec3 q0 = chartOf(p), q1 = chartOf(aheadOf(p, d, len));
  float bend = unit == 1. ? 0. : .1 * len + .05;
  float reach_ = far + bend;
  for (int i = 0; i < uTravellers; i++) {
    vec4 A = BLOB_A[i], B = BLOB_B[i];
    vec4 ax = uAxis[int(B.w)];
    vec3 u = ax.xyz;
    A.x *= uWidth[int(B.w)];
    float a0 = dot(q0, u), a1 = dot(q1, u);
    vec3 r0 = q0 - u * a0, rr = q1 - u * a1 - r0;
    if (length(r0 + rr * clamp(-dot(r0, rr) / max(dot(rr, rr), 1e-9), 0., 1.)) > A.x + reach_) continue;
    vec4 c = travellerAt(A, B, T0, T0, B.y + ${x($*.25)}, ax.w);
    float lo = min(a0, a1) - reach_ - A.x, hi = max(a0, a1) + reach_ + A.x;
    mat2x3 e = acrossOf(u);
    for (int n = 0; n < 2; n++) {
      float a = n == 0 ? c.x : c.z;
      if (a < lo || a > hi || nN == NEARBY) continue;
      vec4 X = placeOf(u, e, a, n == 0 ? c.y : c.w, A.x);
      vec2 m = passOf(p, d, X);
      if (m.y > far || m.x < -far || m.x > len + far) continue;
      for (int k = 0; k < NEARBY; k++) if (k == nN) { nX[k] = X; nB[k] = vec2(B.y, B.z); }
      nN++;
      bound(m, B.y + ${x($*.25+.03)}, t0, unit);
    }
  }
  gCornerSize = uCornerSize * (1. + ${x(Be)} * sin(T0 * BEAT * 6.));
  gCornerTint = fract(.5 + .5 * sin(T0 * BEAT * 4.)) * .99;
  vec3 run = q1 - q0;
  for (int i = 0; i < uCorners; i++) {
    if (cN == 4) break;
    float r = gCornerSize + .05;
    vec3 w = uCornerAt[i] - q0;
    if (length(w - run * clamp(dot(w, run) / max(dot(run, run), 1e-9), 0., 1.)) > r + bend) continue;
    vec2 m = passOf(p, d, uCorner[i]);
    if (m.y > r || m.x < -r || m.x > len + r) continue;
    for (int k = 0; k < 4; k++) if (k == cN) cX[k] = uCorner[i];
    cN++;
    bound(m, gCornerSize + .03, t0, unit);
  }
}
vec2 lavaOf(vec3 q) {
  vec4 p = liftOf(q);
  float d = 1e5, heat = .5;
  for (int k = 0; k < NEARBY; k++) {
    if (k >= nN) break;
    melt(d, heat, apartOf(gapOf(p, nX[k])) - nB[k].x, nB[k].y, ${x($)});
  }
  vec2 h = vec2(d, 8. + clamp(heat, 0., .99));
  float near = 1e5;
  for (int k = 0; k < 4; k++) {
    if (k >= cN) break;
    near = min(near, gapOf(p, cX[k]));
  }
  float corner = apartOf(near) - gCornerSize;
  if (corner < h.x) h = vec2(corner, 10. + gCornerTint);
  return h;
}

// lava in the room the eye is in is marched, so its blobs melt together; anywhere further it's met whole, which
// costs a fraction as much
#define NEAR_LAVA .001

// The fractal: a fold machine, seven times over. Each fold runs through stages, each weighted from off (0) to on
// (1) by a knob, so the classic fractals are points in one space and it morphs smoothly between them:
//   mirrors, one an axis (all three on: the same every way; some off: it leans, and grows spires one way)
//   the sort (an octahedral fold: all three axes alike)
//   the turns (drifting with time, so it slowly changes)
//   a box fold and a ball fold (the Mandelbox's)
//   then grown by K_GROW and pushed out.
// What's left is measured against a ball, a block or beams (the Menger sponge's), mixed by the knobs: balls make
// coral, blocks make citadels, beams make lattices. It's kept inside FRACTAL_EDGE of the centre, a ball there.
vec2 fractalOf(vec3 q) {
  // each fold grows (by K_GROW) and pushes, so unshrunk it reaches at most |push| / (grow − 1) out: shrink it
  // by at least enough to keep that inside FRACTAL_EDGE, or it would be cut off flat there
  vec3 push = vec3(K_PUSH_X, K_PUSH_Y, K_PUSH_Z);
  float zoom = max(K_ZOOM, length(push) / (K_GROW - 1.) / ${x(Ke*.9)});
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
    // the box fold: what's beyond ±1 on an axis is folded back in
    if (K_BOX_FOLD > 0.) p = mix(p, clamp(p, -1., 1.) * 2. - p, K_BOX_FOLD);
    // the ball fold: close in, turned inside out about a ball (and grown, which the distance must follow)
    if (K_BALL_FOLD > 0.) {
      float r2 = dot(p, p), k = r2 < .25 ? 4. : r2 < 1. ? 1. / r2 : 1.;
      k = mix(1., k, K_BALL_FOLD);
      p *= k;
      s *= k;
    }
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
  vec4 w4 = vec4(mirror, K_SORT), w2 = vec2(K_BOX_FOLD, K_BALL_FOLD).xyxy;
  vec4 part = max(4. * w4 * (1. - w4), 4. * w2 * (1. - w2));
  d = (1. - .2 * max(max(part.x, part.y), max(part.z, part.w))) * d / s / zoom;
  d = max(d, length(q) - ${x(Ke)});
  // its shade, from how close the folds came: smooth, with no wrap round the wheel to flicker from pixel to pixel
  return vec2(d, 30. + clamp(sqrt(trap) * .25, 0., .99));
}


// ---- Neon ----
// Pillars: one down each axis, through the centre and out through the middle of a face. The glue carries the
// middle of a face to the middle of its partner, axis onto axis, so each pillar runs on from room to room without
// a break: a hallway without end in every direction an axis points. Pulses of light stream down them, a whole
// number to a room, so they too run on through the walls. The renderers meet the pillars and the room's edges
// whole (meetLines); the shapes at the centre are met whole here (meetShapes).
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
const vec3 SHAPE_A[${q.flat().length}] = vec3[](${q.flat().map(([e])=>`vec3(${e.map(x).join(", ")})`).join(", ")});
const vec3 SHAPE_B[${q.flat().length}] = vec3[](${q.flat().map(([,e])=>`vec3(${e.map(x).join(", ")})`).join(", ")});
const int SHAPE_AT[6] = int[](${[0,...q.map((e,t)=>q.slice(0,t+1).flat().length)].join(", ")});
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
// a Truchet tree: cells of quarter-circle arcs, some split in four, and some of those again (detail: how deep;
// the last level grows in cell by cell). The splits and the tiles' turns are fixed; the flow moves them along.
vec2 truchetOf(vec2 g, vec2 cells, float px) {
  float level = 0.;
  for (int i = 0; i < 4; i++) {
    float p = .55 * clamp(K_DETAIL - float(i), 0., 1.);
    if (p <= 0.) break;
    if (hash2(mod(floor(g), cells) + float(i) * 31.7) >= p || px > .15) break;
    g *= 2.; cells *= 2.; px *= 2.; level += 1.;
  }
  vec2 c = mod(floor(g), cells);
  vec2 f = fract(g) - .5;
  if (hash2(c + 7.3 + level) > .5) f.x = -f.x;
  float d = min(abs(length(f - .5) - .5), abs(length(f + .5) - .5));
  float w = .13, aa = max(px, .02);
  float lit = 1. - smoothstep(w - aa, w + aa, d);
  return vec2(mix(lit, .35, smoothstep(.15, .5, px)), level * .13 + hash2(c) * .06);
}
// a Kali fold: each cell folded into itself again and again (detail: how many times), the fold's centre drifting
// once and twice a cycle; lit where the fold's orbit comes close to the axes
vec2 kaliOf(vec2 g, float px, float T) {
  vec2 p = abs(fract(g) * 2. - 1.); // a triangle wave: whole cells, mirrored, so no seams
  vec2 c = vec2(.62 + .16 * sin(T * BEAT * 2.), .52 + .16 * cos(T * BEAT));
  float trap = 1e5, acc = 0.;
  for (int i = 0; i < 7; i++) {
    if (float(i) >= K_DETAIL + 2.) break;
    p = abs(p) / max(dot(p, p), .02) - c;
    trap = min(trap, min(abs(p.x), abs(p.y)));
    acc += length(p);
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
  vec2 cells = vec2(max(1., floor(n * aspect + .5)), n);
  vec2 m = patternOf(int(k), uv, cells, px, T);
  if (kf > .001) m = mix(m, patternOf(int(k) + 1, uv, cells, px, T), kf);
  if (nf > .001) {
    vec2 cells2 = vec2(max(1., floor((n + 1.) * aspect + .5)), n + 1.);
    vec2 m2 = patternOf(int(k), uv, cells2, px * (n + 1.) / n, T);
    if (kf > .001) m2 = mix(m2, patternOf(int(k) + 1, uv, cells2, px * (n + 1.) / n, T), kf);
    m = mix(m, m2, nf);
  }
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
// An edge's colour: each room around an edge sees it from its own side, so only the distance from its middle (x,
// 0 there and 1 at the corners) is shared by all of them. Pulses run out from the middle, or in.
vec3 edgeColour(float x, float T) {
  float go = T / PERIOD * 8.;
  float wave = .5 + .5 * cos(TAU * (2. * x - go));
  float h = T / PERIOD + K_NEON_HUE + .5 + .15 * x;
  if (uScene != 3) return paintOf(4.) * (.7 + .6 * wave);
  return (rainbow(fract(h)) * rainbow(fract(h)) * 2.2 + .1) * (.35 + 1.2 * pow(wave, K_PULSE_SHARP));
}

vec2 contentsOf(vec3 q) {
  if (uScene == 1) return vec2(1e5, 0.); // the sparks are met whole (meetRoom)
  if (uScene == 2) return fractalOf(q);
  return lavaOf(q);
}

vec3 hue(float x) { return .55 + .45 * cos(6.2832 * x + vec3(0, 2.1, 4.2)); }
vec3 paintOf(float id) {
  if (id < 4.5) return vec3(.35, .8, 1.); // the edges
  if (id < 9.) return mix(vec3(.85, .1, .35), vec3(1., .78, .2), fract(id)); // lava, by its heat
  if (id < 11.) return mix(vec3(.2, .35, 1.), vec3(.55, .2, .95), fract(id)); // the corners' gel
  if (id < 21.) return hue(fract(id));                                         // sparks
  if (id >= 40.) return hue(fract(id));                                        // neon
  return mix(hue(K_FRACTAL_HUE + K_FRACTAL_BAND * fract(id) + uTime / PERIOD), vec3(.95, .9, .8), .3);    // the fractal: a narrow band, drifting
}
// how much a thing shines by itself rather than by the light: sparks fully
float shineOf(float id) { return id > 19.5 && id < 21. ? 1. : 0.; }
// how much light a thing's surface stops: the gels are see-through
float solidOf(float id) { return id > 7.5 && id < 11. ? (id < 9. ? .3 : .22) : 1.; }
// about how thick a thing is, in room units: once it's thinner than a pixel, it shows faint in proportion
float sizeOf(float id) { return id < 9. ? .2 : id < 11. ? .3 : id < 21. ? ${x(Ee)} : .06; }
// how thick the gel is inside: how much it glows and dims what's behind it, per room unit
float gelOf(float id) { return id < 9. ? 2.2 : id < 11. ? 1.5 : .9; }
// the colour turned round the wheel (about grey) by uHue for every room unit away: far copies drift through hues
vec3 shifted(vec3 c, float away) {
  float a = TAU * uHue * away;
  vec3 k = vec3(.57735);
  return c * cos(a) + cross(k, c) * sin(a) + k * dot(k, c) * (1. - cos(a));
}
// a thing's colour where the ray is now (the edges keep their own)
vec3 tinted(float id) { return id < 5. ? paintOf(id) : shifted(paintOf(id), gAway); }
vec3 shining(vec3 base, vec3 n, vec3 v) { return glowing(base, max(dot(n, -v), 0.)); }
`,re=12,ha=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform mat4 uCam;        // columns: right, up, forward, place
uniform float uTime;
uniform float uK;         // +1 spherical, −1 hyperbolic
uniform float uSize;      // how big the room's things are
uniform float uFog;       // how fast far rooms fade
uniform float uFar;       // how far a ray goes
uniform int uFaces;
uniform vec4 uNormal[${re}];
uniform mat4 uGlue[${re}];
const int MAX_LINES = ${ut};
uniform vec4 uLineA[MAX_LINES]; // a point on it
uniform vec4 uLineU[MAX_LINES]; // the unit direction along it there
uniform vec4 uLineR[MAX_LINES]; // from lo to hi along it (from a), and its axis (a pillar) or −1 (an edge)
uniform vec3 uLineMap0[MAX_LINES], uLineMap1[MAX_LINES]; // its ends in the room's map, in room units
uniform int uLines;
out vec4 outColour;
${bt}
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
  // the fractal is measured in the room's map, which is only nearly flat; the rest by true distances
  return vec2(h.x * uSize * (uScene == 2 ? .85 : 1.), h.y);
}
#define REACH ${mt.toFixed(2)} // the fractal lies within this many uSizes of O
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
vec3 litOf(vec3 base, float id, vec3 n, vec3 v) {
  vec3 light = normalize(vec3(.5, .8, -.35));
  float diffuse = max(dot(n, light), 0.);
  float spec = pow(max(dot(reflect(v, n), light), 0.), 32.);
  float rim = pow(1. - max(dot(n, -v), 0.), 3.);
  vec3 c = base * (.18 + .8 * diffuse) + spec * .6 + rim * base * .5;
  return mix(c, shining(base, n, v), shineOf(id));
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
// The pillars and edges as the ray crosses this room from p heading d, len along (the space's units), coming in
// at ray distance t0. As in the flat renderer (shader.ts): a hit is met (queued) at the tube's surface, painted
// with its pattern; the glow is summed over the ray's stretch inside the room, here taking the distance as
// d² + a·(s − sc)² near the closest point (a from the distance a little way on), which is all glow needs.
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
  bool neon = uScene == 3;
  if (!neon && K_EDGES < .01) return;
  if ((neon ? neonFade(t0) : fadeOf(t0)) < .02) return; // the whole room is lost in the fog
  float T0 = uTime - uLag * t0 / uSize, F0 = uFlow - uLag * t0 / uSize * uFlowRate;
  // the ray's stretch through the room, in the room's map; there it bends a little, and so do the edges
  vec3 m0 = chartOf(p), m1 = chartOf(aheadOf(p, d, len / uSize));
  float bend = .1 * len / uSize + .05, footR = footOf(t0 + len);
  for (int i = 0; i < MAX_LINES; i++) {
    if (i >= uLines) break;
    vec4 A = uLineA[i], U = uLineU[i], L = uLineR[i];
    bool pillar = L.z > -.5;
    if (pillar ? !neon : K_EDGES < .01) continue;
    float Rr = pillar ? K_THICK : K_EDGE_THICK;
    // near enough to hit, or for its glow to show? Far off in hyperbolic space a pixel grows to many rooms wide;
    // a line that thin beside it barely shows, so it's only looked for while it's at least a few percent of one
    bool visible = 2. * Rr > .03 * footR;
    if (segmentsApart(m0, m1, uLineMap0[i], uLineMap1[i]) > max(Rr + (visible ? footR : 0.), 6. * (Rr + .03)) + bend) continue;
    float R = Rr * uSize;
    Pass g = passLine(p, d, A, U);
    float sc = closestOf(g);
    float dc = apartBy(gAt(g, sc));
    float scIn = clamp(sc, 0., len);
    float tc = t0 + scIn;
    float fade = neon ? neonFade(tc) : fadeOf(tc);
    if (fade < .02) continue;
    float level = pillar ? 1. : K_EDGES;
    float foot = footOf(tc) * uSize;
    // the glow, in room units
    float gw = R / uSize + .03, dr = dc / uSize;
    float h = .05 * uSize, dh = apartBy(gAt(g, sc + h)) / uSize;
    float a = max((dh * dh - dr * dr) / (.0025), 1e-4), ra = sqrt(a);
    float k = sqrt(gw * gw + dr * dr);
    float most = clear * fade * level * K_GLOW * .3 * 3.1416 * gw * gw / (ra * k);
    float rc = alongLine(aheadOf(p, d, scIn / uSize), A, U);
    if (most > .004) {
      float lenR = len / uSize, scR = sc / uSize;
      float sumG = gw * gw * (atan(ra * (lenR - scR) / k) + atan(ra * scR / k)) / (ra * k);
      if (!pillar) sumG *= smoothstep(L.x - 4. * gw * uSize, L.x, rc) * smoothstep(L.y + 4. * gw * uSize, L.y, rc);
      float at = clamp(rc, L.x, L.y);
      vec3 gc = pillar ? pillarHue(at / uSize, int(L.z), T0) : edgeColour(abs(2. * (at - L.x) / (L.y - L.x) - 1.), T0);
      glow += clear * fade * level * K_GLOW * .3 * sumG * shifted(gc, tc / uSize);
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
    vec3 c;
    if (pillar) {
      mat2x3 e = acrossOf(U.xyz);
      c = pillarColour(r / uSize, atan(dot(x.xyz, e[1]), dot(x.xyz, e[0])), int(L.z), R / uSize, foot / uSize, T0, F0);
    } else c = edgeColour(abs(2. * (r - L.x) / (L.y - L.x) - 1.), T0) * K_EDGES;
    c = shifted(c, t / uSize) * (.6 + .5 * facing);
    fade = neon ? neonFade(t) : fadeOf(t);
    meet(t, cover * mix(FOG, c, fade), cover, sum, clear);
  }
  // the corners, where the edges meet
  if (K_EDGES > .01) {
    vec3 base = edgeColour(1., T0) * K_EDGES;
    vec3 run = m1 - m0;
    float ball = K_EDGE_THICK * 1.2;
    if (2. * ball > .03 * footR) for (int c = 0; c < uCorners; c++) {
      vec3 w = uCornerAt[c] - m0;
      if (length(w - run * clamp(dot(w, run) / max(dot(run, run), 1e-9), 0., 1.)) > ball + footR + bend) continue;
      spark(p, d, len / uSize, t0, uSize, uCorner[c], ball, base, sum, clear, glow);
    }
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
  bool inside = false; // passing through a thing it has already counted
  float t = 0., walls = 0.;
  float room = -1.;     // walls crossed when the ray came into this room
  bool marching = true; // lava in this room is marched (near), not met whole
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
      for (int f = 0; f < ${re}; f++) {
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
    bool lit = uScene == 3;
    // the things, as they were when the light now arriving left them; only measured up close
    // how wide a pixel's ray has spread by t: once a far edge is thinner than that, draw it a pixel wide and
    // faint in proportion, instead of hitting and missing it from pixel to pixel
    float foot = pixel * abs(Sin(t));
    gFoot = foot / uSize;
    gAway = t / uSize;
    // what was met whole and is now reached
    reach(t, sum, clear);
    if (clear < .06) break;
    // a new room: meet its sparks, or its far lava, whole (contents.ts, meetRoom)
    if (walls != room) {
      room = walls;
      marching = t < NEAR_LAVA * uSize;
      if (uScene == 1 || (uScene == 0 && !marching)) meetRoom(p, d, exit / uSize, t, uSize, sum, clear, glow);
      else qN = 0;
      if (uScene == 0 && marching) gatherLava(p, d, exit / uSize, t, uSize);
      meetLines(p, d, exit, t, sum, clear, glow);
      if (uScene == 3) meetShapes(p, d, exit / uSize, t, uSize, sum, clear, glow);
    }
    float r = fromO(p);
    vec2 h = vec2(uScene == 2 ? r - REACH * uSize : 1e5, 0.);
    // the lava in this room: only measured inside the bounding balls the ray passes through (gatherLava)
    float jump = uScene == 0 && marching ? lavaGap(t) : 0.;
    if (jump > 0.) h = vec2(jump + .0003 * uSize, 0.);
    else if (uScene == 2 ? r <= (REACH + .05) * uSize : uScene == 0 && marching) {
      atTime(uTime - uLag * t / uSize);
      h = thingsOf(mapOf(p));
    }

    float fade = exp(-t * uFog);
    if (uK > 0.) fade *= smoothstep(far, .7 * far, t);
    // neon: everything in it was met whole as the ray came in (meetLines, meetShapes); stop once it has faded
    if (lit) {
      fade *= exp(-t * uFog * K_REACH / .3);
      if (clear * fade < .02) break;
    }
    float hit = max(.003 * uSize, min(foot * .5, .3 * uSize));
    // id 0 is no thing, only how far it's safe to step
    bool near = h.x < hit && h.y > .5;
    if (inside && !near) inside = false;
    float by;
    if (inside) {
      // through a thing: inside the gel, it glows and dims what's behind, crossed in strides; near a thing
      // thinner than a pixel, just get past it
      by = max(abs(h.x), hit * .5);
      if (h.x < 0.) {
        by = max(by, .08 * uSize);
        float k = 1. - exp(-gelOf(h.y) * by / uSize);
        sum += clear * k * mix(fog, colourOf(h.y, walls) * .7, fade);
        clear *= 1. - k;
        if (clear < .06) break;
      }
    } else if (near) {
      vec3 base = colourOf(h.y, walls);
      // a far thing thinner than a pixel covers only part of it
      float cover = min(1., sizeOf(h.y) * uSize / foot);
      float solid = solidOf(h.y) * cover;
      vec3 lit = base * .6;
      // shade it properly only where it will show; faint far surfaces aren't worth six more measurements
      if (clear * fade > .12) {
        vec3 q = mapOf(p);
        vec3 n = normalOf(q);
        vec3 v = normalize(d.xyz - p.xyz * (d.w / p.w)); // the ray's heading, in the room's map
        lit = litOf(base, h.y, n, v);
        // a gel's surface stops more of the light at a glancing angle
        solid = mix(solidOf(h.y), 1., pow(1. - max(dot(n, -v), 0.), 3.) * .6) * cover;
      }
      sum += clear * solid * mix(fog, lit, fade);
      clear *= 1. - solid;
      if (clear < .06) break;
      inside = true;
      by = max(abs(h.x), hit * .5);
    } else
      by = h.x;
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
`;function yt(e){const{yaw:t,pitch:a}=e,o=[Math.sin(t)*Math.cos(a),Math.sin(a),Math.cos(t)*Math.cos(a)],n=[Math.cos(t),0,-Math.sin(t)],r=[o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]];return{right:n,up:r,forward:o}}function ua(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2"),a=[];let o=null;return{available:t!==null,begin(){!t||a.length>4||(o=e.createQuery(),e.beginQuery(t.TIME_ELAPSED_EXT,o))},end(){!t||!o||(e.endQuery(t.TIME_ELAPSED_EXT),a.push(o),o=null)},done(){if(!t)return[];const n=[],r=e.getParameter(t.GPU_DISJOINT_EXT);for(;a.length&&e.getQueryParameter(a[0],e.QUERY_RESULT_AVAILABLE);){const i=a.shift();r||n.push(e.getQueryParameter(i,e.QUERY_RESULT)/1e9),e.deleteQuery(i)}return n}}}const Ae={width:1920,height:1080},He=2.5,$e=4,ma=(e,t)=>e.flatMap(a=>Array.from({length:t},(o,n)=>({space:a,scene:n})));function da(e){if(!e.length)return NaN;const t=[...e].sort((o,n)=>o-n),a=t.length>>1;return t.length%2?t[a]:(t[a-1]+t[a])/2}const pa=e=>({run:0,since:e,gpu:[],frames:0,results:[]});function ga(e,t,a,o,n){if(e.run>=t.length)return;const r=a-e.since;if(r<He||(e.frames++,e.gpu.push(...o),r<He+$e))return;const i=t[e.run];return e.results.push({...i,...n(i),gpuMs:da(e.gpu)*1e3,frames:e.gpu.length,fps:e.frames/$e}),e.run++,e.since=a,e.gpu=[],e.frames=0,e.run>=t.length?"done":"start"}const Et=.2,wa=9/1e3,va=25/1e3,St=30,xa=1/50,ba=.5,At=3,ya=2e6,Tt=e=>({level:e,sum:0,frames:0,since:0,dropped:-At}),Ea=(e,t)=>Math.max(Et,Math.min(t,Math.sqrt(ya/e)));function Xe(e,t,a,o,n){const r={...e,sum:e.sum+t,frames:e.frames+1};if(r.level>o&&(r.level=o),a-e.since<ba)return r;const i=r.sum/r.frames;if(r.sum=0,r.frames=0,r.since=a,i<=0)return r;const c=r.level*Math.sqrt(n/i);return i>n*1.15?(r.level=Math.max(Et,Math.max(c,r.level*Math.SQRT1_2)),r.dropped=a):i<n*.8&&a-e.dropped>At&&(r.level=Math.min(o,c,r.level*1.1)),r}const Ot=14,Sa=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec3 uPos;
uniform mat3 uView;    // right, up, forward
uniform float uTime;
out vec4 outColour;
${bt}
#define REACH ${mt.toFixed(2)} // the fractal lies within this of the room's centre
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
const int MAX_FACES = ${Ot};
uniform vec4 uFace[MAX_FACES]; // n, d
uniform mat3 uTurn[MAX_FACES]; // the turn a face's glue gives what crosses it
uniform float uTurned;         // 1 when any face's glue turns
uniform int uFaces;

// ---- the room's lines, met whole ----
const int MAX_SEGS = ${ut};
uniform vec4 uSegA[MAX_SEGS]; // where it starts, and its axis (a pillar) or −1 (an edge)
uniform vec4 uSegB[MAX_SEGS]; // its direction, and its length
uniform int uSegs;
#define NEON_FOG K_REACH // the neon fades sooner than the rest: far off, so many lines would only be a tangle
float neonFade(float t) { return exp(-t * NEON_FOG); }
// The pillars and edges as the ray crosses this room from q heading v, len room units, coming in at ray distance
// t0. For each: where the ray comes closest to its line, and how close, exactly (two straight lines). A hit is met
// (queued, contents.ts) at the tube's surface with a soft edge a pixel wide, painted with its pattern; the glow
// round it is summed in closed form over just the stretch of ray inside this room, so it runs on unbroken into
// the next. A pillar ends at the faces, where the next room's carries on; an edge's ends are the corners, each
// filled by a ball.
void meetLines(vec3 q, vec3 v, float len, float t0, inout vec3 sum, inout float clear, inout vec3 glow) {
  bool neon = uScene == 3;
  if (!neon && K_EDGES < .01) return;
  float T0 = uTime - uLag * t0, F0 = uFlow - uLag * t0 * uFlowRate;
  for (int i = 0; i < MAX_SEGS; i++) {
    if (i >= uSegs) break;
    vec4 A = uSegA[i], B = uSegB[i];
    bool pillar = A.w > -.5;
    if (pillar ? !neon : K_EDGES < .01) continue;
    float R = pillar ? K_THICK : K_EDGE_THICK;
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
    float fade = neon ? exp(-tc * NEON_FOG) : fadeOf(tc);
    if (fade < .02) continue;
    float level = pillar ? 1. : K_EDGES;
    float foot = footOf(tc);
    bool hits = d < R + .5 * foot;
    // the glow: g²/(g² + dist²) summed along the ray inside the room, where dist² = d² + a·(s − sc)². Its most,
    // over the whole line, is π·g²/(√a·k); only worked out (and its colour) where that could show
    float g = R + .03, k = sqrt(g * g + d * d), ra = sqrt(a);
    float most = clear * fade * level * K_GLOW * .3 * 3.1416 * g * g / (ra * k);
    if (most > .004) {
      float sumG = g * g * (atan(ra * (len - sc) / k) + atan(ra * sc / k)) / (ra * k);
      if (!pillar) sumG *= smoothstep(-4. * g, 0., rc) * smoothstep(B.w + 4. * g, B.w, rc);
      float along = clamp(rc, 0., B.w);
      vec3 gc = pillar ? pillarHue(along - .5 * B.w, int(A.w), T0) : edgeColour(abs(2. * along / B.w - 1.), T0);
      glow += clear * fade * level * K_GLOW * .3 * sumG * shifted(gc, tc);
    }
    // the hit
    if (!hits) continue;
    float s = d < R ? sc - sqrt((R * R - d * d) / a) : sc;
    if (s < 0. || s >= len) continue;
    float r = mw + vw * s;
    if (r < 0. || r > B.w) continue;
    float t = t0 + s;
    foot = footOf(t);
    float cover = clamp((R - d) / foot + .5, 0., 1.) * min(1., 2. * R / foot);
    float facing = sqrt(max(1. - d * d / (R * R), 0.));
    vec3 c;
    if (pillar) {
      vec3 P = m + v * s - w * r; // from the axis out to the surface
      mat2x3 e = acrossOf(w);
      c = pillarColour(r - .5 * B.w, atan(dot(P, e[1]), dot(P, e[0])), int(A.w), R, foot, T0, F0);
    } else c = edgeColour(abs(2. * r / B.w - 1.), T0) * K_EDGES;
    c = shifted(c, t) * (.6 + .5 * facing);
    fade = neon ? exp(-t * NEON_FOG) : fadeOf(t);
    meet(t, cover * mix(FOG, c, fade), cover, sum, clear);
  }
  // the corners, where the edges meet
  if (K_EDGES > .01) {
    vec3 base = edgeColour(1., T0) * K_EDGES;
    for (int c = 0; c < uCorners; c++)
      spark(vec4(q, 1.), vec4(v, 0.), len, t0, 1., vec4(uCornerAt[c], 1.), K_EDGE_THICK * 1.2, base, sum, clear, glow);
  }
}

// the room's things (contents.ts); the edges are drawn by the march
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
  bool inside = false; // passing through a thing it has already counted
  float t = 0., walls = 0.;
  float room = -1.;     // walls crossed when the ray came into this room
  float exitT = -1.;    // and the ray distance where it leaves it
  bool marching = true; // lava in this room is marched (near), not met whole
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
    // a new room: meet its sparks, or its far lava, whole (contents.ts, meetRoom)
    if (walls != room) {
      room = walls;
      float len = exitOf(q, v);
      exitT = t + len;
      marching = t < NEAR_LAVA;
      if (uScene == 1 || (uScene == 0 && !marching)) meetRoom(vec4(q, 1.), vec4(v, 0.), len, t, 1., sum, clear, glow);
      else qN = 0;
      if (uScene == 0 && marching) gatherLava(vec4(q, 1.), vec4(v, 0.), len, t, 1.);
      meetLines(q, v, len, t, sum, clear, glow);
      if (uScene == 3) meetShapes(vec4(q, 1.), vec4(v, 0.), len, t, 1., sum, clear, glow);
    }
    // the things as they were when the light now arriving left them; the fractal only up close
    float rq = length(q);
    vec2 h = vec2(uScene == 2 ? rq - REACH : 1e5, 0.);
    // the lava in this room: only measured inside the bounding balls the ray passes through (gatherLava)
    float jump = uScene == 0 && marching ? lavaGap(t) : 0.;
    if (jump > 0.) h = vec2(jump + .001, 0.);
    else if (uScene == 2 ? rq <= REACH + .05 : uScene == 0 && marching) {
      atTime(uTime - uLag * t);
      h = contentsOf(q);
    }
    // neon: everything in it was met whole as the ray came in (meetLines, meetShapes); stop once it has faded
    bool lit = uScene == 3;
    if (lit && clear * neonFade(t) < .02) break;
    float far = exp(-t * .13);
    float hit = max(.003, .0008 * (1. + t));
    // id 0 is no thing, only how far it's safe to step
    bool near = h.x < hit && h.y > .5;
    if (inside && !near) inside = false;
    float by;
    if (inside) {
      // through a thing: inside the gel, it glows and dims what's behind, crossed in strides
      by = max(abs(h.x), hit);
      if (h.x < 0.) {
        by = max(by, .08);
        float k = 1. - exp(-gelOf(h.y) * by);
        sum += clear * k * mix(fog, tinted(h.y) * .7, far);
        clear *= 1. - k;
        if (clear < .06) break;
      }
    } else if (near) {
      vec3 base = tinted(h.y);
      bool edge = abs(h.y - 4.) < .5;
      float solid = edge ? 1. : solidOf(h.y);
      vec3 colour = edge ? base * 1.4 : base * .6;
      // shade it properly only where it will show; faint far surfaces aren't worth six more measurements
      if (!edge && clear * far > .12) {
        vec3 n = normalOf(q);
        vec3 light = normalize(vec3(.5, .8, -.35));
        float diffuse = max(dot(n, light), 0.);
        float spec = pow(max(dot(reflect(v, n), light), 0.), 32.);
        float rim = pow(1. - max(dot(n, -v), 0.), 3.);
        colour = base * (.18 + .8 * diffuse) + spec * .6 + rim * base * .5;
        colour = mix(colour, shining(base, n, v), shineOf(h.y));
        // a gel's surface stops more of the light at a glancing angle
        solid = mix(solid, 1., rim * .6);
      }
      sum += clear * solid * mix(fog, colour, far);
      clear *= 1. - solid;
      if (clear < .06) break;
      inside = true;
      by = max(abs(h.x), hit);
    } else
      by = h.x;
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
`,Aa=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`,Ta=`#version 300 es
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
`,d=document.querySelector("#space"),C=document.querySelector("#panel"),se=document.querySelector("#knobs"),s=d.getContext("webgl2",{antialias:!1});if(!s)throw new Error("WebGL2 is not available");const Ge=(e,t)=>{const a=s.createShader(e);if(s.shaderSource(a,t),s.compileShader(a),!s.getShaderParameter(a,s.COMPILE_STATUS))throw new Error(s.getShaderInfoLog(a)??"shader failed");return a};function Re(e){const t=s.createProgram();if(s.attachShader(t,Ge(s.VERTEX_SHADER,Aa)),s.attachShader(t,Ge(s.FRAGMENT_SHADER,e)),s.linkProgram(t),!s.getProgramParameter(t,s.LINK_STATUS))throw new Error(s.getProgramInfoLog(t)??"link failed");return{program:t,u:a=>s.getUniformLocation(t,a)}}{const e=new URLSearchParams(location.search),t=e.get("bench");t!==null&&addEventListener("error",a=>{const o={label:`${e.get("label")??""}-error`,error:String(a.error?.message??a.message)};fetch(`http://localhost:${t}/`,{method:"POST",body:JSON.stringify(o)})})}const Oa=Re(Sa),_a=Re(ha),ae=Re(Ta),p={texture:s.createTexture(),frame:s.createFramebuffer(),width:0,height:0};function De(e,t){e===p.width&&t===p.height||(Object.assign(p,{width:e,height:t}),s.bindTexture(s.TEXTURE_2D,p.texture),s.texImage2D(s.TEXTURE_2D,0,s.RGBA8,e,t,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.bindFramebuffer(s.FRAMEBUFFER,p.frame),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,p.texture,0),s.bindFramebuffer(s.FRAMEBUFFER,null))}const ve=e=>$t.find(t=>t.id===e),K=[{key:"1",name:"Rhombic dodecahedral space · flat",flat:it},{key:"2",name:"Truncated octahedral space · flat",flat:Yt},{key:"3",name:"Poincaré dodecahedral space (the Poincaré homology sphere) · spherical, 120 rooms",space:ve("poincare"),fog:.3},{key:"4",name:"Mirrored dodecahedron · hyperbolic, every wall a mirror",space:ve("mirrored"),fog:.22},{key:"5",name:"Seifert–Weber space · hyperbolic, a 3/10 turn",space:ve("seifert-weber"),fog:.18},{key:"6",name:"Half-turn space · flat, a cube, floor to ceiling with a half turn",flat:Qt},{key:"7",name:"Quarter-turn space · flat, a cube, floor to ceiling with a quarter turn",flat:jt},{key:"8",name:"Third-turn space · flat, a hexagonal prism, floor to ceiling with a third turn",flat:Zt},{key:"9",name:"Sixth-turn space · flat, a hexagonal prism, floor to ceiling with a sixth turn",flat:Vt}],ka=[0,1/256,1/128,1/64,1/32,1/16,1/8,1/4,1/2],Ma=[0,1/48,1/24,1/12,1/6],We=e=>e?`1/${Math.round(1/e)}`:"off",fe=e=>(e%R+R)%R,b=new URLSearchParams(location.search),Le=b.get("bench");function _t(){return{pos:[.9,.35,-.9],yaw:-.5,pitch:-.12}}const l={choice:K.find(e=>e.key===b.get("space"))??K[0],scene:Math.max(0,S.findIndex(e=>e.id===b.get("contents"))),cam:_t(),frame:st,hideHere:b.get("away")!==null,fly:b.get("drift")!==null,scale:1,sharp:null,laps:Math.min(2,Math.max(1,Number(b.get("laps")??2)||2)),knobs:kt(ot()),wander:b.get("wander")!==null,clock:0,twirl:0,flow:0,stats:b.get("stats")!==null,shown:!0};function kt(e){if(b.get("edges")!==null){const t=W("edges");e[t].set=e[t].now=L(v[t],1)}for(const[t,a]of b){const o=t.startsWith("k.")?v.findIndex(n=>n.id===t.slice(2)):-1;o>=0&&Number.isFinite(Number(a))&&(e[o].set=e[o].now=L(v[o],Number(a)))}return e}function Fe(){const e=l.choice.space;if(!e)return;let t=ke(st,-.5,-.12);t=_(t,"forward",-e.inradius*.85,e.k),t=_(t,"up",e.inradius*.2,e.k),l.frame=Me(t,e.k)}Fe();const xe=()=>Math.min(window.devicePixelRatio,2),ze=()=>{l.sharp??=Tt(Ea(d.clientWidth*d.clientHeight*xe()**2,l.scale)),d.width=Math.round(d.clientWidth*xe()),d.height=Math.round(d.clientHeight*xe());const e=Math.min(1,l.sharp.level);Le!==null?De(Ae.width,Ae.height):De(Math.max(1,Math.round(d.width*e)),Math.max(1,Math.round(d.height*e)))};new ResizeObserver(ze).observe(d);const T=e=>ue(v[W(e)],l.knobs[W(e)].now),ie=()=>T("lag"),Te=()=>T("hueShift");let Ra=0;function Ye(e,t){const a=W(e),o=ue(v[a],l.knobs[a].set),n=t.find(r=>r>o+1e-6)??t[0];l.knobs[a].set=L(v[a],n),I()}const Mt=()=>v.map((e,t)=>({k:e,i:t})).filter(({k:e})=>e.scene==="all"||e.scene===S[l.scene].id);let he="";function La(){const e=at.filter(a=>a.scene===S[l.scene].id);if(!e.length)return;const t=e[(e.findIndex(a=>a.name===he)+1)%e.length];he=t.name;for(const[a,o]of Object.entries(t.values)){const n=v.findIndex(r=>r.id===a);l.knobs[n].set=L(v[n],o)}I()}function Fa(){for(const{k:e,i:t}of Mt())l.knobs[t].set=L(e,e.init);I()}const Oe=new Map;function qe(){se.replaceChildren(),Oe.clear();const e=document.createElement("b");e.textContent=S[l.scene].id==="lava"?"knobs (none of its own for lava)":"knobs",se.append(e);for(const{k:t,i:a}of Mt()){const o=document.createElement("label"),n=document.createElement("span");n.textContent=t.name;const r=document.createElement("input");Object.assign(r,{type:"range",min:"0",max:"1",step:"0.001"}),r.value=String(l.knobs[a].set),r.addEventListener("input",()=>l.knobs[a].set=Number(r.value)),r.addEventListener("change",()=>r.blur());const i=document.createElement("i");o.append(n,r,i),se.append(o),Oe.set(a,{input:r,value:i})}I()}function I(){se.hidden=!l.shown;for(const[e,{input:t,value:a}]of Oe){document.activeElement!==t&&(t.value=String(l.knobs[e].set));const o=ue(v[e],l.knobs[e].now);a.textContent=Math.abs(o)<.1&&o!==0?o.toFixed(3):o.toFixed(2)}}const m=new Set;addEventListener("keydown",e=>{const t=e.key.toLowerCase(),a=K.find(o=>o.key===t);if(a){const o=l.choice.space;l.choice=a,a.space&&a.space!==o&&Fe()}else if(t==="c")l.scene=(l.scene+1)%S.length,qe();else if(t==="l")l.laps=l.laps===1?2:1;else if(t==="t")Ye("lag",ka);else if(t==="u")Ye("hueShift",Ma);else if(t==="v")l.wander=!l.wander;else if(t==="r")Fa();else if(t==="g")La();else if(t==="e"){const o=W("edges");l.knobs[o].set=l.knobs[o].set>.01?0:L(v[o],1),I()}else t==="o"?l.hideHere=!l.hideHere:t==="f"?l.fly=!l.fly:t==="h"?l.shown=!l.shown:t==="p"?l.stats=!l.stats:t==="["||t==="]"?(l.scale=Math.min(1,Math.max(.25,l.scale+(t==="]"?.25:-.25))),l.sharp=Tt(l.scale),ze()):t==="enter"?document.fullscreenElement?document.exitFullscreen():document.body.requestFullscreen():m.add(t===" "?"space":t);Z()});addEventListener("keyup",e=>m.delete(e.key===" "?"space":e.key.toLowerCase()));addEventListener("blur",()=>m.clear());function za(e,t){l.choice.space?l.frame=ke(l.frame,e,t):(l.cam.yaw+=e,l.cam.pitch=Math.max(-1.5,Math.min(1.5,l.cam.pitch+t)))}let j=!1;d.addEventListener("pointerdown",e=>{j=!0,d.setPointerCapture(e.pointerId)});d.addEventListener("pointerup",()=>j=!1);d.addEventListener("pointermove",e=>{j&&za(e.movementX*.004,-e.movementY*.004)});function Z(){C.hidden=!l.shown,C.innerHTML=`<b>${l.choice.name}</b><br>
    1 rhombic dodecahedral · 2 truncated octahedral · 3 Poincaré · 4 mirrored dodecahedron · 5 Seifert–Weber<br>
    6 half turn · 7 quarter turn · 8 third turn · 9 sixth turn<br>
    C what's inside: ${S[l.scene].name}${at.some(e=>e.scene===S[l.scene].id)?` · G next preset${he?` (now ${he})`:""}`:""}<br>
    T time shift: ${ie()>1e-4?`${We(ie())} of the ${R} s cycle a room (${(ie()*R).toFixed(2)} s)`:"off"} · U hue shift: ${Te()>1e-4?`${We(Te())} turn a room`:"off"}${l.choice.space?.k===1?` · L passes round the sphere: ${l.laps}`:""}<br>
    drag to look · W A S D to move · space / shift up and down · F ${l.fly?"stop drifting":"drift"}<br>
    E edges ${T("edges")>.01?"off":"on"} · O ${l.hideHere?"fill the room you’re in":"empty the room you’re in"} · [ ] sharpness (${l.scale}${qa()}) · P speed · Enter full screen · H hide this<br>
    knobs, right: V ${l.wander?"hold them still":"let them wander"} · R reset this scene's${Ca()}`}function qa(){const e=l.sharp?.level??l.scale;return e<l.scale-.005?`, now ${e.toFixed(2)}`:""}const E={frames:0,gpu:0,gpuFrames:0,since:0,text:""};function Ca(){return l.stats?`<br>${E.text}`:""}function Pa(e,t){E.frames++;for(const n of t)E.gpu+=n,E.gpuFrames++;if(e-E.since<.5)return;const a=E.frames/(e-E.since),o=E.gpuFrames?`${(E.gpu/E.gpuFrames*1e3).toFixed(1)} ms`:"not known here";E.text=`${a.toFixed(0)} frames a second · GPU ${o} a frame · drawing ${p.width}×${p.height}, shown at ${d.width}×${d.height}`,Object.assign(E,{frames:0,gpu:0,gpuFrames:0,since:e}),l.stats&&Z()}Z();function Na(e,t){const a=l.cam;l.fly&&m.size===0&&!j&&(a.yaw+=Math.sin(t*.11)*.12*e,a.pitch+=(Math.sin(t*.07)*.35-a.pitch)*.2*e);const{right:o,forward:n}=yt(a),r=1.4*e,i=(h,f)=>h.forEach((u,g)=>a.pos[g]+=u*f);(m.has("w")||m.has("arrowup"))&&i(n,r),(m.has("s")||m.has("arrowdown"))&&i(n,-r),(m.has("d")||m.has("arrowright"))&&i(o,r),(m.has("a")||m.has("arrowleft"))&&i(o,-r),m.has("space")&&i([0,1,0],r),m.has("shift")&&i([0,1,0],-r),l.fly&&m.size===0&&i(n,.45*e);const c=oa(l.choice.flat,a.pos);a.pos=c.pos,a.yaw+=na(c.turn)}function Ba(e,t,a){let o=l.frame;const n=e.inradius/Math.SQRT2;l.fly&&m.size===0&&!j&&(o=ke(o,Math.sin(a*.11)*.12*t,Math.sin(a*.07)*.06*t));const r=1.4*n*t;(m.has("w")||m.has("arrowup"))&&(o=_(o,"forward",r,e.k)),(m.has("s")||m.has("arrowdown"))&&(o=_(o,"forward",-r,e.k)),(m.has("d")||m.has("arrowright"))&&(o=_(o,"right",r,e.k)),(m.has("a")||m.has("arrowleft"))&&(o=_(o,"right",-r,e.k)),m.has("space")&&(o=_(o,"up",r,e.k)),m.has("shift")&&(o=_(o,"up",-r,e.k)),l.fly&&m.size===0&&(o=_(o,"forward",.45*n*t,e.k)),l.frame=Dt(e,Me(o,e.k))}function Rt(e,t){s.uniform1i(e("uScene"),l.scene),s.uniform1f(e("uHideHere"),l.hideHere?1:0),s.uniform1f(e("uLevel"),p.width/d.width),s.uniform1f(e("uLag"),ie()*R/le),s.uniform1f(e("uHue"),Te()/le),s.uniform1fv(e("uKnob"),qt(l.knobs)),s.uniform1f(e("uTwirl"),fe(l.twirl)),s.uniform1f(e("uFlow"),fe(l.flow)),s.uniform1f(e("uFlowRate"),T("speed")*T("flow"));const a=S[l.scene].id,o=a==="swarm"?ce:a==="neon"?1:gt;s.uniform1i(e("uTravellers"),t.axes.length*o),s.uniform1fv(e("uWidth"),t.widths),s.uniform4fv(e("uAxis"),t.axes.flatMap((n,r)=>[...n,t.halves[r]])),s.uniform1fv(e("uScrew"),t.screws),s.uniform1f(e("uMirror"),t.mirrored?1:0),s.uniform4fv(e("uCorner"),t.corners.flat()),s.uniform1i(e("uCorners"),t.corners.length),s.uniform3fv(e("uCornerAt"),t.cornersAt.flat()),s.uniform1f(e("uCornerSize"),t.cornerSize),s.uniform1f(e("uCornerFrom"),t.cornerFrom)}const Qe=new Map,Ka=e=>Qe.get(e)??Qe.set(e,vt(e)).get(e),je=new Map;function Ia(e){let t=je.get(e);if(!t){const a=ra(e);t={a:a.flatMap(o=>[...o.a,o.axis]),b:a.flatMap(o=>[...o.w,o.len]),n:a.length},je.set(e,t)}return t}const Ze=new Map,Ua=e=>Ze.get(e)??Ze.set(e,ca(e)).get(e);function Ha(){const{program:e,u:t}=Oa;s.useProgram(e);const a=yt(l.cam);s.uniform2f(t("uRes"),p.width,p.height),s.uniform3fv(t("uPos"),l.cam.pos),s.uniformMatrix3fv(t("uView"),!1,[...a.right,...a.up,...a.forward]),s.uniform1f(t("uTime"),fe(l.clock));const o=l.choice.flat;s.uniform1i(t("uFaces"),Math.min(o.faces.length,Ot)),s.uniform4fv(t("uFace"),o.faces.flatMap(r=>[...r.normal,r.dist]));const n=Ia(o);s.uniform4fv(t("uSegA"),n.a),s.uniform4fv(t("uSegB"),n.b),s.uniform1i(t("uSegs"),n.n),s.uniformMatrix3fv(t("uTurn"),!1,o.faces.flatMap(r=>{const i=ht(r);return[0,1,2].flatMap(c=>[i[0][c],i[1][c],i[2][c]])})),s.uniform1f(t("uTurned"),o.faces.some(r=>r.screw)?1:0),Rt(t,Ka(o))}function $a(e){const{program:t,u:a}=_a;s.useProgram(t);const o=l.frame;s.uniform2f(a("uRes"),p.width,p.height),s.uniformMatrix4fv(a("uCam"),!1,[...o.right,...o.up,...o.forward,...o.pos]),s.uniform1f(a("uTime"),fe(l.clock)),s.uniform1f(a("uK"),e.k),s.uniform1f(a("uSize"),e.inradius/Math.SQRT2);const n=e.k>0?l.laps:1;s.uniform1f(a("uFog"),(l.choice.fog??.25)/n),s.uniform1f(a("uFar"),e.k>0?Math.PI*n:9),s.uniform1i(a("uFaces"),Math.min(e.faces.length,re)),s.uniform4fv(a("uNormal"),e.faces.flatMap(i=>i.normal)),s.uniformMatrix4fv(a("uGlue"),!1,e.faces.flatMap(i=>i.glue));const r=Xa(e);s.uniform4fv(a("uLineA"),r.a),s.uniform4fv(a("uLineU"),r.u),s.uniform4fv(a("uLineR"),r.r),s.uniform3fv(a("uLineMap0"),r.map0),s.uniform3fv(a("uLineMap1"),r.map1),s.uniform1i(a("uLines"),r.n),Rt(a,Ua(e))}const Ve=new Map;function Xa(e){let t=Ve.get(e);if(!t){const a=Wt(e),o=e.inradius/Math.SQRT2,n=(r,i)=>{const c=[0,1,2,3].map(u=>me(i,e.k)*r.a[u]+P(i,e.k)*r.u[u]),h=X(c,Y,e.k)/o,f=Math.hypot(c[0],c[1],c[2]);return f>1e-12?[c[0],c[1],c[2]].map(u=>u/f*h):[0,0,0]};t={a:a.flatMap(r=>r.a),u:a.flatMap(r=>r.u),r:a.flatMap(r=>[r.lo,r.hi,r.axis,0]),map0:a.flatMap(r=>n(r,r.lo)),map1:a.flatMap(r=>n(r,r.hi)),n:a.length},Ve.set(e,t)}return t}const oe=ua(s);let be=performance.now();const Je=b.get("scenes")?.split(","),et=b.get("spaces")?.split(","),ye=ma(K.map(e=>e.key),S.length).filter(e=>(!Je||Je.includes(S[e.scene].id))&&(!et||et.includes(e.space)));let U=null;function tt(e){l.choice=K.find(t=>t.key===e.space),l.scene=e.scene,l.cam=_t(),Fe(),l.knobs=kt(ot()),Object.assign(l,{fly:!1,hideHere:!1,wander:!1,clock:0,twirl:0,flow:0}),qe(),Z()}function Ga(e,t){if(!U){U=pa(e),tt(ye[0]);return}const a=ga(U,ye,e,t,o=>({name:K.find(n=>n.key===o.space).name,sceneId:S[o.scene].id}));a==="start"&&tt(ye[U.run]),a==="done"&&Da(U)}async function Da(e){const t=s.getExtension("WEBGL_debug_renderer_info"),a=String(s.getParameter(t?t.UNMASKED_RENDERER_WEBGL:s.RENDERER)),o={label:b.get("label")??"",renderer:a,size:Ae,at:new Date().toISOString(),results:e.results};C.hidden=!1,C.innerHTML=`<b>bench done</b> · ${a}<br>${e.results.map(n=>`${n.space} ${n.sceneId}: ${n.gpuMs.toFixed(1)} ms`).join(" · ")}`;try{await fetch(`http://localhost:${Le}/`,{method:"POST",body:JSON.stringify(o)}),C.innerHTML+="<br>sent"}catch(n){C.innerHTML+=`<br>not sent: ${String(n)}`}}const Ce=b.get("wall")!==null,Wa=Ce?va:wa,Ya=Ce?1/St:xa;requestAnimationFrame(function e(t){if(Ce&&t-be<1e3/St-4){requestAnimationFrame(e);return}const a=Math.min(.1,(t-be)/1e3);be=t;const o=t/1e3;zt(l.knobs,a,o,l.wander),l.clock+=a*T("speed"),l.twirl+=a*T("speed")*T("twirl"),l.flow+=a*T("speed")*T("flow"),(l.wander||++Ra%10===0)&&I();const n=oe.done();if(Pa(o,n),Le!==null)Ga(o,n);else if(l.sharp){const i=l.sharp.level;if(oe.available)for(const c of n)l.sharp=Xe(l.sharp,c,o,l.scale,Wa);else l.sharp=Xe(l.sharp,a,o,l.scale,Ya);l.sharp.level!==i&&(ze(),Z())}const r=l.choice.space;r?Ba(r,a,o):Na(a,o),oe.begin(),s.bindFramebuffer(s.FRAMEBUFFER,p.frame),s.viewport(0,0,p.width,p.height),r?$a(r):Ha(),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,d.width,d.height),s.useProgram(ae.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,p.texture),s.uniform1i(ae.u("uImage"),0),s.uniform2f(ae.u("uFrom"),p.width,p.height),s.uniform2f(ae.u("uTo"),d.width,d.height),s.drawArrays(s.TRIANGLES,0,3),oe.end(),requestAnimationFrame(e)});qe();
