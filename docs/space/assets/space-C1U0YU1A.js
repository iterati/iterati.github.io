import{d as aa,J as Mn,C as On,z as go,B as Fn,K as Oa,q as Rn,A as Fa}from"./colour-Co-Np5x3.js";const S=[{id:"speed",scene:"all",name:"speed",min:0,max:3,init:1,power:1.5},{id:"lag",scene:"all",name:"time shift",min:0,max:1/27,init:1/128,power:3,wander:0},{id:"hueShift",scene:"all",name:"hue shift",min:0,max:1/6,init:0,power:2,wander:0},{id:"foldA",scene:"fractal",name:"fold one",min:-1.2,max:1.2,init:.3},{id:"foldB",scene:"fractal",name:"fold two",min:-1.2,max:1.2,init:0},{id:"foldDrift",scene:"fractal",name:"folds drifting",min:0,max:2,init:1},{id:"rCube",scene:"fractal",name:"cube cuts",min:.8,max:1.8,init:1},{id:"rOcta",scene:"fractal",name:"octahedron cuts",min:.8,max:1.8,init:1.22},{id:"rDodeca",scene:"fractal",name:"dodecahedron cuts",min:.8,max:1.8,init:1.8},{id:"rIcosa",scene:"fractal",name:"icosahedron cuts",min:.8,max:1.8,init:1.8},{id:"round",scene:"fractal",name:"round the edges",min:0,max:1,init:.08},{id:"ball",scene:"fractal",name:"polyhedron ↔ ball",min:0,max:1,init:0,endsStay:!0},{id:"super",scene:"fractal",name:"ball (star ↔ sphere ↔ box)",min:.75,max:8,init:2,power:2},{id:"stretchX",scene:"fractal",name:"stretch x",min:.5,max:1.8,init:1},{id:"stretchY",scene:"fractal",name:"stretch y",min:.5,max:1.8,init:1},{id:"stretchZ",scene:"fractal",name:"stretch z",min:.5,max:1.8,init:1},{id:"solidTwist",scene:"fractal",name:"twist",min:-1.5,max:1.5,init:0},{id:"ngon",scene:"fractal",name:"cuts ↔ n-gon",min:0,max:1,init:0,endsStay:!0},{id:"sides",scene:"fractal",name:"n-gon sides",min:3,max:10,init:6},{id:"point",scene:"fractal",name:"prism ↔ bipyramid",min:0,max:1,init:.5},{id:"size",scene:"fractal",name:"size",min:.16,max:.45,init:.36},{id:"small",scene:"fractal",name:"small solid (share of the big)",min:0,max:.6,init:.36},{id:"orbit",scene:"fractal",name:"its orbit",min:.4,max:.7,init:.6},{id:"folds",scene:"fractal",name:"folds (shapes of shapes)",min:0,max:2,init:0,endsStay:!0},{id:"spread",scene:"fractal",name:"folds apart",min:.5,max:1.8,init:1.1},{id:"fractalHue",scene:"fractal",name:"colour",min:0,max:1,init:0},{id:"fractalFog",scene:"fractal",name:"how far it shows (far ↔ near)",min:.06,max:.5,init:.18,power:1.5},{id:"fractalBand",scene:"fractal",name:"colour range",min:0,max:.6,init:.12},{id:"roughness",scene:"fractal",name:"gloss (mirror ↔ satin)",min:.03,max:1,init:.25,power:1.5},{id:"metal",scene:"fractal",name:"metal",min:0,max:1,init:.3},{id:"studio",scene:"fractal",name:"studio lights",min:0,max:2,init:1},{id:"litGlow",scene:"fractal",name:"pattern glow",min:0,max:6,init:1.6},{id:"facePattern",scene:"fractal",name:"face pattern (bands · tiles · folds · panels · windows)",min:0,max:4,init:3},{id:"faceCells",scene:"fractal",name:"pattern cells",min:1,max:8,init:3},{id:"architecture",scene:"fractal",name:"architecture (solids ↔ building)",min:0,max:1,init:0,endsStay:!0},{id:"windows",scene:"fractal",name:"windows",min:.4,max:1.5,init:1},{id:"holesSide",scene:"fractal",name:"holes through the sides",min:0,max:1,init:1},{id:"holesUp",scene:"fractal",name:"shafts down",min:0,max:1,init:1},{id:"storey",scene:"fractal",name:"storeys",min:1,max:3,init:1},{id:"setback",scene:"fractal",name:"setbacks",min:0,max:1,init:0},{id:"levels",scene:"fractal",name:"levels",min:1,max:4,init:3},{id:"shift",scene:"fractal",name:"shift each level",min:0,max:1,init:0},{id:"twist",scene:"fractal",name:"turn each level",min:-1,max:1,init:0},{id:"open",scene:"sponge",name:"openness (Menger ↔ lattice)",min:1/3,max:.16,init:.24},{id:"spongeLevels",scene:"sponge",name:"levels",min:1,max:5,init:4},{id:"spongeFog",scene:"sponge",name:"depth (far ↔ near)",min:.04,max:.6,init:.2,power:1.5},{id:"spongeHue",scene:"sponge",name:"colour",min:0,max:1,init:.55},{id:"spongeBand",scene:"sponge",name:"colour range, level to level",min:0,max:.4,init:.1},{id:"thick",scene:"neon",name:"rod thickness",min:.006,max:.14,init:.02,power:1.6},{id:"lasers",scene:"neon",name:"laser fans",min:0,max:6,init:1},{id:"glow",scene:"neon",name:"haze",min:0,max:3,init:.2},{id:"reach",scene:"neon",name:"how far it shows",min:.6,max:.08,init:.4},{id:"detail",scene:"neon",name:"pattern detail",min:0,max:4,init:2},{id:"exposure",scene:"all",name:"brightness",min:.25,max:4,init:1.4,power:2,wander:0},{id:"bloom",scene:"all",name:"bloom",min:0,max:1.5,init:.5,endsStay:!0},{id:"bloomThreshold",scene:"all",name:"bloom threshold",min:0,max:3,init:.8},{id:"contrast",scene:"all",name:"contrast",min:.7,max:1.5,init:1.15},{id:"saturation",scene:"all",name:"saturation",min:0,max:1.8,init:1.25},{id:"shadowHue",scene:"all",name:"shadow tint hue",min:0,max:1,init:.62},{id:"shadowTint",scene:"all",name:"shadow tint",min:0,max:.1,init:.008,endsStay:!0},{id:"highlightHue",scene:"all",name:"highlight tint hue",min:0,max:1,init:.08},{id:"highlightTint",scene:"all",name:"highlight tint",min:0,max:.15,init:.02,endsStay:!0},{id:"aberration",scene:"all",name:"chromatic aberration",min:0,max:.012,init:.0015,endsStay:!0},{id:"vignette",scene:"all",name:"vignette",min:0,max:.8,init:.25,endsStay:!0},{id:"grain",scene:"all",name:"grain",min:0,max:.12,init:.02,endsStay:!0}],_n=["speed","palette","hueShift","lag","lasers","glow","thick","exposure"],Ln={architecture:0,rCube:1.8,rOcta:1.8,rDodeca:1.8,rIcosa:1.8,round:.08,ball:0,super:2,stretchX:1,stretchY:1,stretchZ:1,solidTwist:0,ngon:0,sides:6,point:.5,size:.36,small:.36,orbit:.6,folds:0,spread:1.1,roughness:.25,metal:.3,studio:1,litGlow:1.6,facePattern:3,faceCells:3},ae=(e,t)=>({name:e,scene:"fractal",values:{...Ln,...t}});ae("gem",{rCube:1.05,rOcta:1.1,rIcosa:1.18,round:.02,stretchY:.8,metal:.5,roughness:.1,facePattern:3,faceCells:2}),ae("pill",{ball:1,super:2.4,stretchX:.5,stretchZ:.5,size:.45,small:.3,facePattern:0,faceCells:4,roughness:.12}),ae("crystal",{ngon:1,sides:6,point:.75,stretchX:.65,stretchZ:.65,size:.45,round:0,facePattern:2,faceCells:2,metal:.1,litGlow:3}),ae("dice",{rCube:1,rOcta:1.45,round:.45,size:.32,facePattern:4,faceCells:2,litGlow:1.2,roughness:.4,metal:.1}),ae("star",{ball:1,super:.75,size:.45,solidTwist:.5,facePattern:1,faceCells:3,metal:.8}),ae("orb",{ball:.75,rDodeca:1,super:2,small:.5,facePattern:0,faceCells:5,litGlow:.8,roughness:.06,metal:.5}),ae("cluster",{rDodeca:1,rIcosa:1.1,folds:2,size:.34,small:.2,foldA:.3,foldB:.2,facePattern:4,faceCells:3});const je=(e,t)=>({name:e,scene:"all",values:t}),Nn=[je("clean",{exposure:1.4,bloom:.3,bloomThreshold:1.2,contrast:1.1,saturation:1.15,shadowTint:0,highlightTint:0,aberration:0,vignette:0,grain:0}),je("film",{exposure:1.4,bloom:.45,bloomThreshold:.9,contrast:1.2,saturation:1,shadowHue:.52,shadowTint:.025,highlightHue:.09,highlightTint:.05,aberration:.003,vignette:.45,grain:.045}),je("rig",{exposure:1.3,bloom:.9,bloomThreshold:1.6,contrast:1.05,saturation:1.1,shadowHue:.62,shadowTint:0,highlightHue:.08,highlightTint:0,aberration:0,vignette:.3,grain:.012}),je("neon club",{exposure:1.3,bloom:.9,bloomThreshold:.5,contrast:1.3,saturation:1.5,shadowHue:.75,shadowTint:.025,highlightHue:.52,highlightTint:.04,aberration:.004,vignette:.35,grain:.015})],dt=(e,t)=>e.min+(e.max-e.min)*Math.min(1,Math.max(0,t))**(e.power??1),Be=(e,t)=>Math.min(1,Math.max(0,(t-e.min)/(e.max-e.min)))**(1/(e.power??1)),wo=()=>S.map((e,t)=>{const a=Be(e,e.init);return{set:a,now:a,rate:.021+.013*(t*.618034%1),phase:t*2.399}}),zn=3,Cn=.18;function Pn(e,t,a,o){for(const[s,n]of e.entries()){const i=S[s],r=1-Math.exp(-(i.glide??zn)*t),l=Math.min(Cn*(i.wander??1),i.endsStay?Math.min(n.set,1-n.set):1/0),h=o?Math.min(1,Math.max(0,n.set+l*Math.sin(a*n.rate*2*Math.PI+n.phase))):n.set;n.now+=(h-n.now)*r}}const In=e=>S.map((t,a)=>dt(t,e[a].now)),K=e=>S.findIndex(t=>t.id===e),qn=`uniform float uKnob[${S.length}];
${S.map((e,t)=>`#define K_${e.id.replace(/[A-Z]/g,a=>"_"+a).toUpperCase()} uKnob[${t}]`).join(`
`)}
`,W=Object.keys(On),ze=16,ee=6,Dn=128,it=.6,vo=.12;function bo(e){const t=aa(e,ee).map(a=>a.lch.map(o=>o.value));return Array.from({length:ze},(a,o)=>{const s=o/(ze-1)*(ee-1),n=Math.min(ee-2,Math.floor(s)),i=s-n,[r,l]=[t[n],t[n+1]],h=((l[2]-r[2])%360+540)%360-180,u=r[0]+(l[0]-r[0])*i,m=Math.max(it,u),d=r[1]+(l[1]-r[1])*i;return Mn([m,u<it?Math.max(d,vo):d,(r[2]+h*i+360)%360])}).flat()}function oa(e){const t=aa(e,ee).map(s=>{const[n,i,r]=s.lch.map(l=>l.value);return[Math.max(it,n),n<it?Math.max(i,vo):i,r]}),a=s=>!(s[2]>=15&&s[2]<=110);let o=0;return t.forEach((s,n)=>{(a(s)&&!a(t[o])||a(s)===a(t[o])&&s[1]>t[o][1])&&(o=n)}),1-o/(ee-1)}function xo(e){const t=aa(e,ee).map(n=>n.lch.map(i=>i.value)),a=Math.round((1-oa(e))*(ee-1)),o=n=>180-Math.abs(180-Math.abs(n[2]-t[a][2]));let s=a;return t.forEach((n,i)=>{o(n)>o(t[s])&&(s=i)}),1-s/(ee-1)}const kt=(1+Math.sqrt(5))/2,Me=[0,0,0,1],F=(e,t,a)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+a*e[3]*t[3],Ue=(e,t)=>t===1?Math.cos(e):Math.cosh(e),ne=(e,t)=>t===1?Math.sin(e):Math.sinh(e);function Pe(e,t,a){const o=F(e,t,a);return a===1?Math.acos(Math.min(1,Math.max(-1,o))):Math.acosh(Math.max(1,-o))}const be=(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a,e[3]+t[3]*a],xe=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t],$e=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function G(e,t){const a=[0,0,0,0];for(let o=0;o<4;o++)for(let s=0;s<4;s++)a[s]+=e[o*4+s]*t[o];return a}function yo(e,t){const a=new Array(16).fill(0);for(let o=0;o<4;o++)for(let s=0;s<4;s++)for(let n=0;n<4;n++)a[o*4+s]+=e[n*4+s]*t[o*4+n];return a}function Hn(e,t){const a=new Array(16);for(let o=0;o<4;o++)for(let s=0;s<4;s++)a[o*4+s]=e[s*4+o]*(s===3?t:1)*(o===3?t:1);return a}function Kn(e,t){const[a,o,s]=e,n=Math.cos(t),i=Math.sin(t),r=1-n;return[r*a*a+n,r*a*o+s*i,r*a*s-o*i,0,r*a*o-s*i,r*o*o+n,r*o*s+a*i,0,r*a*s+o*i,r*o*s-a*i,r*s*s+n,0,0,0,0,1]}function Bn(e,t,a){const o=Ue(t,a),s=ne(t,a),n=$e.slice();for(let i=0;i<3;i++){for(let r=0;r<3;r++)n[i*4+r]+=(o-1)*e[r]*e[i];n[i*4+3]=-a*s*e[i]}for(let i=0;i<3;i++)n[12+i]=s*e[i];return n[15]=o,n}function Un(e,t){const a=$e.slice(),o=[e[0],e[1],e[2],t*e[3]];for(let s=0;s<4;s++)for(let n=0;n<4;n++)a[s*4+n]-=2*e[n]*o[s];return a}const _=(()=>{const e=[];for(const a of[1,-1])for(const o of[kt,-kt])e.push([0,a,o],[a,o,0],[o,0,a]);const t=Math.hypot(1,kt);return e.map(a=>a.map(o=>o/t))})();function $n(e,t){const a=(1+Math.cos(e))/(1-1/Math.sqrt(5));return t===1?Math.acos(Math.sqrt(a)):Math.acosh(Math.sqrt(a))}function Gn(e,t,a){return a===1?[-Math.cos(t)*e[0],-Math.cos(t)*e[1],-Math.cos(t)*e[2],Math.sin(t)]:[-Math.cosh(t)*e[0],-Math.cosh(t)*e[1],-Math.cosh(t)*e[2],-Math.sinh(t)]}const na=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Xn=1/Math.sqrt(5),et=(e,t)=>Math.abs(na(_[e],_[t])-Xn)<1e-9;function Wn(e,t){const a=[];for(let o=0;o<12;o++)for(let s=o+1;s<12;s++)for(let n=s+1;n<12;n++){if(!et(o,s)||!et(s,n)||!et(o,n))continue;const i=[0,1,2].map(m=>_[o][m]+_[s][m]+_[n][m]),r=Math.hypot(...i),l=i.map(m=>m/r),h=na(_[o],l),u=t===1?Math.atan(Math.tan(e)/h):Math.atanh(Math.tanh(e)/h);a.push({at:[ne(u,t)*l[0],ne(u,t)*l[1],ne(u,t)*l[2],Ue(u,t)],faces:[o,s,n]})}return a}function St(e,t,a,o,s){const n=$n(o,a),i=_.map(h=>Gn(h,n,a)),r=_.map((h,u)=>{if(s==="mirror")return{normal:i[u],glue:Un(i[u],a),partner:u};const m=yo(Bn(h,2*n,a),Kn(h,s)),d=_.findIndex(p=>na(h,p)<-.99);return{normal:i[u],glue:Hn(m,a),partner:d}}),l=[];for(let h=0;h<12;h++)for(let u=h+1;u<12;u++)et(h,u)&&l.push({faces:[h,u],cos:F(i[h],i[u],a)});return{id:e,name:t,k:a,faces:r,edges:l,inradius:n,mirrored:s==="mirror",screw:s==="mirror"?0:s}}const jn=[St("poincare","Poincaré dodecahedral space",1,2*Math.PI/3,Math.PI/5),St("mirrored","Mirrored dodecahedron",-1,Math.PI/2,"mirror"),St("seifert-weber","Seifert–Weber space",-1,2*Math.PI/5,3*Math.PI/5)];function Eo(e,t){let a=$e,o=t;for(let s=0;s<32;s++){let n=-1,i=-1e-12;if(e.faces.forEach((r,l)=>{const h=F(o,r.normal,e.k);h<i&&([i,n]=[h,l])}),n<0)break;a=yo(e.faces[n].glue,a),o=G(e.faces[n].glue,o)}return a}const sa={right:[1,0,0,0],up:[0,1,0,0],forward:[0,0,1,0],pos:Me},Qn=(e,t,a,o)=>{const s=Ue(a,o),n=ne(a,o);return{...e,pos:be(xe(e.pos,s),e[t],n),[t]:be(xe(e[t],s),e.pos,-o*n)}},H=Qn;function ia(e,t,a){const o=(l,h,u)=>[be(xe(l,Math.cos(u)),h,Math.sin(u)),be(xe(h,Math.cos(u)),l,-Math.sin(u))],[s,n]=o(e.forward,e.right,t),[i,r]=o(s,e.up,a);return{pos:e.pos,right:n,up:r,forward:i}}function Ge(e,t){const a=l=>xe(l,1/Math.sqrt(Math.abs(F(l,l,t)))),o=a(e.pos),s=(l,h,u)=>be(l,h,-F(l,h,t)/u),n=a(s(e.forward,o,t)),i=a(s(s(e.right,o,t),n,1)),r=a(s(s(s(e.up,o,t),n,1),i,1));return{pos:o,forward:n,right:i,up:r}}function ko(e,t){const a=Eo(e,t.pos);return a===$e?t:Ge({pos:G(a,t.pos),right:G(a,t.right),up:G(a,t.up),forward:G(a,t.forward)},e.k)}$e.map(e=>-e);const Yn=e=>e.k<0?1/0:e.id==="projective"?Math.PI:2*Math.PI;function So(e){const t=e.k,a=e.inradius,s=_.filter((r,l)=>_.findIndex(h=>r[0]+h[0]===0&&r[1]+h[1]===0&&r[2]+h[2]===0)>l).map((r,l)=>({a:Me,u:[...r,0],lo:-a,hi:a,axis:l}));if(e.id==="projective")return s;const n=Wn(a,t),i=[];return n.forEach((r,l)=>n.forEach((h,u)=>{if(u<=l||r.faces.filter(d=>h.faces.includes(d)).length<2)return;const m=be(h.at,r.at,-F(h.at,r.at,t)/t);i.push({a:r.at,u:xe(m,1/Math.sqrt(F(m,m,t))),lo:0,hi:Pe(r.at,h.at,t),axis:-1})})),[...s,...i]}const Ra=e=>{const t=Math.hypot(...e);return e.map(a=>a/t)},Ce=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ie=(e,t,a=0)=>e.flatMap(o=>[o,o.map(s=>-s)]).map(o=>({normal:Ra(o),dist:t(Ra(o)),screw:a})),X=[1,-1],To={id:"rhombic",faces:ie([[1,1,0],[1,-1,0],[0,1,1],[0,1,-1],[1,0,1],[1,0,-1]],()=>Math.SQRT2),corners:[...[0,1,2].flatMap(e=>X.map(t=>[0,1,2].map(a=>a===e?2*t:0))),...X.flatMap(e=>X.flatMap(t=>X.map(a=>[e,t,a])))],edge:Math.sqrt(3)},Qe=Math.SQRT2/(Math.sqrt(3)/2),Vn={id:"truncated",faces:[...ie([[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1]],()=>Math.SQRT2),...ie([[1,0,0],[0,1,0],[0,0,1]],()=>Qe)],corners:[0,1,2].flatMap(e=>[0,1,2].filter(t=>t!==e).flatMap(t=>X.flatMap(a=>X.map(o=>{const s=[0,0,0];return s[t]=a*Qe/2,s[3-e-t]=o*Qe,s})))),edge:Qe/Math.SQRT2},B=Math.SQRT2;function Zn(e,t){return{id:e,faces:[...ie([[1,0,0],[0,0,1]],()=>B),...ie([[0,1,0]],()=>B,t)],corners:X.flatMap(a=>X.flatMap(o=>X.map(s=>[a*B,o*B,s*B]))),edge:2*B}}const Tt=B/Math.cos(Math.PI/6);function Jn(e,t){return{id:e,faces:[...ie([0,1,2].map(a=>[Math.cos(a*Math.PI/3),0,Math.sin(a*Math.PI/3)]),()=>B),...ie([[0,1,0]],()=>B,t)],corners:X.flatMap(a=>[0,1,2,3,4,5].map(o=>{const s=Math.PI/6+o*Math.PI/3;return[Tt*Math.cos(s),a*B,Tt*Math.sin(s)]})),edge:Tt}}const es=Zn("half-turn",Math.PI),ts=Jn("third-turn",2*Math.PI/3),Ao=[[1,0,0],[0,1,0],[0,0,1]],as=(e,t)=>[Ce(e[0],t),Ce(e[1],t),Ce(e[2],t)],os=(e,t)=>e.map(a=>[0,1,2].map(o=>a[0]*t[0][o]+a[1]*t[1][o]+a[2]*t[2][o]));function ns(e,t){const a=Math.cos(t),o=Math.sin(t),[s,n,i]=e,r=1-a;return[[a+r*s*s,r*s*n-o*i,r*s*i+o*n],[r*s*n+o*i,a+r*n*n,r*n*i-o*s],[r*s*i-o*n,r*n*i+o*s,a+r*i*i]]}const ra=e=>e.screw?ns(e.normal,-e.screw):Ao,ss=(e,t)=>e.faces.map(a=>a.dist-Ce(a.normal,t));function is(e,t){let a=t,o=Ao;for(let s=0;s<32;s++){const n=ss(e,a),i=n.indexOf(Math.min(...n));if(n[i]>=0)break;const r=e.faces[i],l=ra(r);a=as(l,a.map((h,u)=>h-2*r.dist*r.normal[u])),o=os(l,o)}return{pos:a,turn:o}}const rs=e=>Math.atan2(e[0][2],e[0][0]),Mo=44;function Oo(e){const t=(s,n)=>Math.abs(Ce(s.normal,n)-s.dist)<1e-9,a=e.faces.filter((s,n)=>n%2===0).map((s,n)=>({a:s.normal.map(i=>-i*s.dist),w:s.normal,len:2*s.dist,axis:n})),o=[];return e.corners.forEach((s,n)=>e.corners.forEach((i,r)=>{if(r<=n||e.faces.filter(h=>t(h,s)&&t(h,i)).length<2)return;const l=Math.hypot(i[0]-s[0],i[1]-s[1],i[2]-s[2]);o.push({a:s,w:[(i[0]-s[0])/l,(i[1]-s[1])/l,(i[2]-s[2])/l],len:l,axis:-1})})),[...a,...o]}const cs=`
vec3 toneOf(vec3 c) {
  c = max(c, 0.); // the hue shift can take a channel a little below nought
  return pow(c / (1. + c), vec3(1. / 2.2));
}
`,qt=5;function ls(e,t){return Array.from({length:qt},(a,o)=>({width:Math.max(1,e>>o+1),height:Math.max(1,t>>o+1)}))}function _a(e,t){const a=[0,.3333333333333333,.6666666666666666].map(s=>Math.cos(2*Math.PI*(e-s))),o=.2126*a[0]+.7152*a[1]+.0722*a[2];return[(a[0]-o)*t,(a[1]-o)*t,(a[2]-o)*t]}const ca=`#version 300 es
precision highp float;
precision highp int;
`,hs=`${ca}
uniform sampler2D uImage;
uniform vec2 uTo;        // the size drawn into
uniform float uFirst;    // 1: the first step, from the scene's picture
uniform float uThreshold;
out vec4 outColour;
vec3 tap(vec2 uv, vec2 by) { return clamp(texture(uImage, uv + by / vec2(textureSize(uImage, 0))).rgb, 0., 64.); }
vec4 box(vec3 a, vec3 b, vec3 c, vec3 d, float weight) {
  vec3 m = (a + b + c + d) * .25;
  weight /= 1. + uFirst * max(m.r, max(m.g, m.b));
  return vec4(m * weight, weight);
}
void main() {
  vec2 uv = gl_FragCoord.xy / uTo;
  vec3 a = tap(uv, vec2(-2, 2)), b = tap(uv, vec2(0, 2)), c = tap(uv, vec2(2, 2));
  vec3 d = tap(uv, vec2(-2, 0)), e = tap(uv, vec2(0, 0)), f = tap(uv, vec2(2, 0));
  vec3 g = tap(uv, vec2(-2, -2)), h = tap(uv, vec2(0, -2)), i = tap(uv, vec2(2, -2));
  vec3 j = tap(uv, vec2(-1, 1)), k = tap(uv, vec2(1, 1)), l = tap(uv, vec2(-1, -1)), m = tap(uv, vec2(1, -1));
  vec4 sum = box(j, k, l, m, .5) + box(a, b, d, e, .125) + box(b, c, e, f, .125)
           + box(d, e, g, h, .125) + box(e, f, h, i, .125);
  vec3 col = sum.rgb / sum.a;
  if (uFirst > .5) {
    // a soft threshold: nothing below it less the knee, all of the excess above it plus the knee, a curve between
    float bright = max(col.r, max(col.g, col.b));
    float knee = .5 * uThreshold + 1e-4;
    float soft = clamp(bright - uThreshold + knee, 0., 2. * knee);
    col *= max(soft * soft / (4. * knee), bright - uThreshold) / max(bright, 1e-4);
  }
  outColour = vec4(col, 1);
}
`,fs=`${ca}
uniform sampler2D uImage;
uniform vec2 uTo;
out vec4 outColour;
vec3 tap(vec2 uv, vec2 by) { return texture(uImage, uv + by / vec2(textureSize(uImage, 0))).rgb; }
void main() {
  vec2 uv = gl_FragCoord.xy / uTo;
  vec3 c = tap(uv, vec2(0)) * 4.
         + (tap(uv, vec2(-1, 0)) + tap(uv, vec2(1, 0)) + tap(uv, vec2(0, -1)) + tap(uv, vec2(0, 1))) * 2.
         + tap(uv, vec2(-1, -1)) + tap(uv, vec2(1, -1)) + tap(uv, vec2(-1, 1)) + tap(uv, vec2(1, 1));
  outColour = vec4(c / 16., 1);
}
`,us=`
vec3 agx(vec3 c) {
  const mat3 inset = mat3(.842479062253094, .0423282422610123, .0423756549057051,
                          .0784335999999992, .878468636469772, .0784336,
                          .0792237451477643, .0791661274605434, .879142973793104);
  const mat3 outset = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438,
                           -.0980208811401368, 1.15190312639708, -.0980434501171241,
                           -.0990297440797205, -.0989611768448433, 1.15107367264116);
  const float lo = -12.47393, hi = 4.026069; // the stops it covers
  c = inset * max(c, 0.);
  c = (clamp(log2(max(c, 1e-10)), lo, hi) - lo) / (hi - lo);
  vec3 c2 = c * c, c4 = c2 * c2;
  c = 15.5 * c4 * c2 - 40.14 * c4 * c + 31.96 * c4 - 6.868 * c2 * c + .4298 * c2 + .1191 * c - .00232;
  return clamp(outset * c, 0., 1.);
}
`,ms=e=>`${ca}#define HDR ${e?1:0}
uniform sampler2D uImage;
uniform vec2 uFrom; // the drawn picture's size
uniform vec2 uTo;   // the screen's
#if HDR
uniform sampler2D uBloom;
uniform float uStrength, uExposure;
${e?us:""}
#endif
uniform float uContrast, uSaturation, uAberration, uVignette, uGrain;
uniform vec3 uShadow, uHighlight; // the tints (tintOf)
uniform uint uFrame;
uniform float uReveal; // how much of the drawn scene shows: 1 all of it
uniform float uKick;   // the show's kick (show.ts): exposure breathes with it
uniform float uStreak; // how strong the lens streak is: 0 off
uniform float uBlack;  // the black point: how much of the darkest is cut to true black
uniform float uFlash;  // the drop's white flash: one frame (clock.ts keeps them under three a second)
uniform float uDrop;   // the drop (show.ts): the streak is wide and strong
uniform float uHueKeep; // 1: tone map the brightness only, so colour stays the colour it is, white only in the core
uniform vec3 uTint;    // the palette's first hue; a kick washes the middle of the picture with it
uniform vec3 uHeroC;   // the gem the beams come from, in the eye's axes (right, up, forward); uHeroD 0: none
uniform mat3 uHeroM;   // where the rig's axes (right, up, ahead) point in them
uniform float uHeroD;  // how far off it is (room units)
uniform vec4 uFan;     // the beat in the phrase, the tension, the gem's turn (radians), how strong the fans are
out vec4 outColour;
vec3 tap(vec2 uv) {
  vec3 c = max(texture(uImage, uv).rgb, 0.);
#if HDR
  c /= 1. + c;
#endif
  return c;
}
float lumaOf(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
// the picture stretched to the screen's pixel px
vec3 upscaled(vec2 px) {
  vec2 at = px / uTo * uFrom;
  vec2 c1 = floor(at - .5) + .5, f = at - c1;
  vec2 w0 = f * (-.5 + f * (1. - .5 * f));
  vec2 w1 = 1. + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (.5 + f * (2. - 1.5 * f));
  vec2 w3 = f * f * (-.5 + .5 * f);
  vec2 w12 = w1 + w2;
  vec2 c0 = (c1 - 1.) / uFrom, c3 = (c1 + 2.) / uFrom, c12 = (c1 + w2 / w12) / uFrom;
  vec3 c = tap(vec2(c12.x, c0.y)) * (w12.x * w0.y)
         + tap(vec2(c0.x, c12.y)) * (w0.x * w12.y)
         + tap(c12) * (w12.x * w12.y)
         + tap(vec2(c3.x, c12.y)) * (w3.x * w12.y)
         + tap(vec2(c12.x, c3.y)) * (w12.x * w3.y);
  float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  c = max(c / w, 0.);
  // edge smoothing (a small FXAA): where the drawn picture's brightness steps sharply, blur along the edge, not across
  // it, so a staircase of drawn texels melts into a line and the edge itself stays sharp
  float lE = lumaOf(tap(at / uFrom + vec2(1, 0) / uFrom)), lW = lumaOf(tap(at / uFrom - vec2(1, 0) / uFrom));
  float lN = lumaOf(tap(at / uFrom + vec2(0, 1) / uFrom)), lS = lumaOf(tap(at / uFrom - vec2(0, 1) / uFrom));
  float lC = lumaOf(c);
  float range = max(max(lE, lW), max(lN, max(lS, lC))) - min(min(lE, lW), min(lN, min(lS, lC)));
  if (range > .05) {
    vec2 g = vec2(lE - lW, lN - lS);
    vec2 t = normalize(vec2(-g.y, g.x) + 1e-5) / uFrom;
    vec3 along = (tap(at / uFrom + t * .75) + tap(at / uFrom - t * .75) + tap(at / uFrom + t * 1.75) + tap(at / uFrom - t * 1.75)) * .25;
    c = mix(c, along, .8 * smoothstep(.05, .2, range));
  }
#if HDR
  c = min(c, .999);
  c /= 1. - c;
#endif
  return c;
}
// the lens streak: a thin horizontal flare from the brightest points only (the light over 3, as the scene drew it),
// 24 taps either way, the further the fainter. On the picture itself, so it holds only what is really bright.
#if HDR
uniform float uBreathe;
// Light shafts: whatever glows throws rays to the edge of the screen. The bright part of the picture, smeared outward
// from the gem's place on the screen (a radial blur: each pixel takes 28 samples on its way in to the gem, the nearer
// the weightier), by the kick and the tension.
vec3 shaftsOf(vec2 px) {
  if (uHeroD <= 0. || uFan.w <= 0.) return vec3(0);
  vec2 home = (1.6 * uHeroC.xy / max(uHeroC.z, .2) * uTo.y + uTo) / (2. * uTo); // the gem's place, 0 to 1
  vec2 uv = px / uTo;
  vec3 sum = vec3(0);
  for (int i = 0; i < 28; i++) {
    float s = (float(i) + .5) / 28.;
    vec3 c = min(texture(uImage, mix(uv, home, .8 * s)).rgb, 6.);
    sum += max(c - .3, 0.) * exp(-s * 2.5);
  }
  return sum * (.25 + 2. * uKick + 1.2 * uFan.y) * uFan.w * .03;
}
// The laser fans: lines in the screen's own space from the gem's centre, their directions the gem's own (3D directions
// turning with it, seen by the eye), 2, 4 or 6 fans (more as the tension builds) of 5, 7 or 9 beams, in mirrored pairs,
// a plane that snaps a little round on every beat. Additive, the first hue, white at the root, soft across, past the
// edge of the picture, at least 1.5 pixels wide, dimmed where the gem or something nearer covers them (the picture's
// distance in alpha).
vec3 fansOf(vec2 px) {
  float on = smoothstep(.1, .5, uHeroC.z / length(uHeroC)) * uFan.w;
  if (uHeroD <= 0. || on <= 0.) return vec3(0);
  vec2 uv = (px * 2. - uTo) / uTo.y;
  vec2 r = uv - 1.6 * uHeroC.xy / uHeroC.z;
  float seen = smoothstep(uHeroD - .14, uHeroD - .03, texture(uImage, px / uTo).a);
  float pxw = 2. / uTo.y;
  float beat = uFan.x, f = fract(beat);
  float sweep = floor(beat) + smoothstep(0., .3, f);
  float shine = (.03 + 3. * uKick) * (floor(mod(beat, 4.)) < .5 ? 1.6 : 1.) * (1. + 2. * uDrop) * on * seen;
  int fans = 2 + 2 * int(uFan.y * 2.99);
  float ct = cos(uFan.z), st = sin(uFan.z);
  vec3 sum = vec3(0);
  for (int fi = 0; fi < 6; fi++) {
    if (fi >= fans) break;
    int pair = fi / 2;
    float fp = float(pair), sg = (fi & 1) == 0 ? 1. : -1.;
    float ph = sg * (sweep * 3.14159 * 3. / 64. * (1. + .5 * fp) + fp * 1.1 + .8);
    vec3 N = normalize(vec3(sg * .3 * sin(fp * 2. + 1.), .3 * cos(fp * 3. + .5), 1.));
    vec3 E1 = normalize(cross(N, vec3(0, 1, 0)));
    vec3 E2 = cross(N, E1);
    int count = 5 + 2 * pair;
    for (int k = 0; k < 9; k++) {
      if (k >= count) break;
      float a = ph + (float(k) - .5 * float(count - 1)) * .26;
      vec3 l = normalize(cos(a) * E1 + sin(a) * E2);
      l.xy = vec2(ct * l.x - st * l.y, st * l.x + ct * l.y);
      vec3 p = uHeroM * l;
      vec2 dir = p.xy * uHeroC.z - uHeroC.xy * p.z;
      float dl = length(dir);
      if (dl < 1e-4) continue;
      dir /= dl;
      float t = dot(r, dir);
      if (t < 0.) continue;
      float across = abs(r.x * dir.y - r.y * dir.x);
      float z = across / (1.1 * pxw * max(1., 1. + 2. * (uFan.w - 1.))); // the fans' knob past its start widens the beams too
      float line = exp(-z * z);
      vec3 col = mix(uTint, vec3(1), .85 * exp(-t * 4.));
      sum += col * line * exp(-t * .3);
    }
  }
  return sum * shine;
}
float random(uvec3 v);
vec3 streakOf(vec2 uv) {
  if (uStreak <= 0.) return vec3(0);
  vec3 sum = vec3(0);
  float reach = 9. * (1. + 2. * uDrop) * uFrom.y / uTo.y; // texels between taps, so the streak is as long on the screen however small the picture
  // the taps sit a different fraction of a step along at every pixel, so a thin bright line is a faint grain, never evenly spaced stripes
  uvec3 seed = uvec3(uv * uTo, uFrame + 7u);
  float jitter = random(seed) - .5;
  for (int i = -12; i <= 12; i++) {
    vec3 s = texture(uImage, uv + vec2((float(i) + jitter) * reach / uFrom.x, 0)).rgb;
    float top = max(s.r, max(s.g, s.b));
    sum += s / max(top, 1e-3) * max(top - 3., 0.) * exp(-abs(float(i)) * .22);
  }
  return sum * uStreak * (1. + 2. * uDrop) * .05;
}
#endif
// the colour at px: upscale and bloom, exposure, tone map, grade
vec3 graded(vec2 px) {
  vec3 c = upscaled(px) * uReveal;
#if HDR
  c += uStrength * texture(uBloom, px / uTo).rgb * uReveal;
  c += fansOf(px);
  c *= uExposure * (1. + uBreathe * uKick);
  if (uHueKeep > .5) {
    // the brightest channel through AgX, the others in its ratio: saturated light stays saturated as it brightens, and
    // only where it is very bright does it go white
    float m = max(c.r, max(c.g, c.b));
    float tm = agx(vec3(max(m, 1e-5))).g;
    c = mix(c / max(m, 1e-5) * tm, vec3(tm), smoothstep(.8, 1., tm) * .9);
  } else c = agx(c);
#endif
  // the black point cuts the brightest channel and takes the others down with it, so a dim colour stays its hue
  float top = max(c.r, max(c.g, c.b));
  c = clamp(c * max(top - uBlack, 0.) / (max(top, 1e-5) * (1. - uBlack)), 0., 1.);
  c = clamp((c - .5) * uContrast + .5, 0., 1.);
  c = mix(vec3(lumaOf(c)), c, uSaturation);
  float l = clamp(lumaOf(c), 0., 1.);
  return clamp(c + uShadow * (1. - l) * (1. - l) + uHighlight * l * l, 0., 1.);
}
// an even random number, 0 to 1, for this pixel, this frame
float random(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z;
  return float(v.x >> 8u) / 16777216.;
}
void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 d = (px - .5 * uTo) / (.5 * length(uTo)); // from the centre: 1 at a corner
  float r = length(d);
  vec3 c = graded(px);
#if HDR
  c += streakOf(px / uTo) * uReveal;
#endif
  // chromatic aberration: red is taken from further in and blue from further out, more towards the corners
  if (uAberration > 0.) {
    vec2 by = d * r * r * uAberration * .5 * length(uTo);
    c.r = graded(px - by).r;
    c.b = graded(px + by).b;
  }
  c *= 1. - uVignette * smoothstep(.3, 1.1, r);
  c = mix(c, vec3(1), uFlash);
  // the kick: the middle of the picture washed with the palette's hue, over a tenth of a second and then down with the envelope
  c += uTint * (.26 * (1. + 1.5 * uDrop) * uKick * uKick * exp(-r * r * 9.));
  // grain (less in the highlights), then a step of dither against banding; both triangular, both new each frame
  uvec3 seed = uvec3(px, uFrame);
  float grain = random(seed) + random(seed + 17u) - 1.;
  float dither = random(seed + 31u) + random(seed + 47u) - 1.;
  c += grain * uGrain * (1. - .7 * lumaOf(c)) + dither / 255.;
  outColour = vec4(c, 1);
}
`,Fo=["exposure","bloom","bloomThreshold","contrast","saturation","shadowHue","shadowTint","highlightHue","highlightTint","aberration","vignette","grain"],ds=4096;function ps(e,t,a,o=null){const s=t(ms(a)),n=a?t(hs):null,i=a?t(fs):null,r=a?Array.from({length:qt},()=>({texture:e.createTexture(),frame:e.createFramebuffer(),width:0,height:0})):[];let l=0;function h(d,p){ls(d,p).forEach((g,y)=>{const v=r[y];v.width===g.width&&v.height===g.height||(Object.assign(v,g),e.bindTexture(e.TEXTURE_2D,v.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,g.width,g.height,0,e.RGBA,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,v.frame),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,v.texture,0))})}function u(d,p,g){e.bindFramebuffer(e.FRAMEBUFFER,g.frame),e.viewport(0,0,g.width,g.height),e.bindTexture(e.TEXTURE_2D,p),e.uniform2f(d.u("uTo"),g.width,g.height),e.drawArrays(e.TRIANGLES,0,3)}function m(d,p){e.useProgram(n.program),e.uniform1i(n.u("uImage"),0),e.uniform1f(n.u("uThreshold"),p),r.forEach((g,y)=>{e.uniform1f(n.u("uFirst"),y===0?1:0),u(n,y===0?d:r[y-1].texture,g)}),e.useProgram(i.program),e.uniform1i(i.u("uImage"),0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let g=r.length-1;g>0;g--)u(i,r[g].texture,r[g-1]);e.disable(e.BLEND)}return function(p,g,y,v){if(!(s.ready()&&(!a||n.ready()&&i.ready())))return!1;const R=a&&y.bloom>0;e.activeTexture(e.TEXTURE0),R&&p.width>0&&(h(p.width,p.height),m(p.texture,y.bloomThreshold)),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,g.width,g.height);const{program:We,u:b}=s;return e.useProgram(We),e.bindTexture(e.TEXTURE_2D,p.texture),e.uniform1i(b("uImage"),0),e.uniform2f(b("uFrom"),p.width,p.height),e.uniform2f(b("uTo"),g.width,g.height),a&&(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,r[0].texture),e.activeTexture(e.TEXTURE0),e.uniform1i(b("uBloom"),1),e.uniform1f(b("uStrength"),R?y.bloom/qt:0),e.uniform1f(b("uExposure"),y.exposure)),e.uniform1f(b("uContrast"),y.contrast),e.uniform1f(b("uSaturation"),y.saturation),e.uniform3fv(b("uShadow"),_a(y.shadowHue,y.shadowTint)),e.uniform3fv(b("uHighlight"),_a(y.highlightHue,y.highlightTint)),e.uniform1f(b("uAberration"),y.aberration),e.uniform1f(b("uVignette"),y.vignette),e.uniform1f(b("uGrain"),y.grain),e.uniform1f(b("uKick"),v.kick),e.uniform1f(b("uReveal"),v.reveal),e.uniform1f(b("uBreathe"),v.breathe),e.uniform1f(b("uStreak"),v.streak),e.uniform1f(b("uBlack"),v.black),e.uniform1f(b("uDrop"),v.drop),e.uniform1f(b("uFlash"),v.flash),e.uniform1f(b("uHueKeep"),v.hueKeep),e.uniform3fv(b("uTint"),v.tint),e.uniform3fv(b("uHeroC"),v.hero?v.hero.c:[0,0,1]),e.uniformMatrix3fv(b("uHeroM"),!1,v.hero?v.hero.m:[1,0,0,0,1,0,0,0,1]),e.uniform1f(b("uHeroD"),v.hero?v.hero.dist:0),e.uniform4fv(b("uFan"),v.show),l=o??(l+1)%ds,e.uniform1ui(b("uFrame"),l),e.drawArrays(e.TRIANGLES,0,3),!0}}const gs=e=>{const t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]},Ro=[];for(let e=0;e<4;e++)for(let t=e+1;t<4;t++)for(const a of[1,-1]){const o=[0,0,0,0];o[e]=1,o[t]=a,Ro.push(gs(o))}const ws=[0,1,2,3].map(e=>{const t=[0,0,0,0];return t[e]=1,t}),vs=[...Ro,...ws],At=5,Ye=64,Mt={xw:1,yw:2,breathe:2},La={zw:.9,xz:.4},bs=.08,q=[{id:"neon",name:"the rig: black chrome rods with seams of light, a beat running out through the walls, a gem at the centre, fans of laser light"},{id:"fractal",name:"solids: a cut, stretched, folded solid and a small one circling it, or a carved building"},{id:"sponge",name:"sponge: the whole space a Menger sponge, opened up, flown through down its tunnels"}],_o=1.25,ge=Math.SQRT2,Dt=2*ge,we=80,Na=7,za=.8,xs=[1,.7,.45],Lo=e=>{const t=Math.hypot(...e);return e.map(a=>a/t)},ys={rhombic:{cell:2,exact:!0},truncated:{cell:2*Math.SQRT2/Math.sqrt(3),exact:!0},"half-turn":{cell:2*Math.SQRT2,exact:!0},"third-turn":{cell:2*Math.SQRT2,exact:!1}};function No(e){const t=e.faces.filter((a,o)=>o%2===0);return{axes:t.map(a=>a.normal),halves:t.map(a=>a.dist),screws:t.map(a=>a.screw),mirrored:!1,...ys[e.id]}}No(To);function Es(e){return{axes:_.filter((t,a)=>_.findIndex(o=>t[0]+o[0]===0&&t[1]+o[1]===0&&t[2]+o[2]===0)>a),halves:[0,1,2,3,4,5].map(()=>ge),screws:[0,1,2,3,4,5].map(()=>e.screw),mirrored:e.mirrored,cell:Dt,exact:!1}}const le=(1+Math.sqrt(5))/2,zo=e=>[e,[e[1],e[2],e[0]],[e[2],e[0],e[1]]],Ca=e=>e.flatMap(zo).map(Lo),U={cube:zo([1,0,0]),octa:[[1,1,1],[-1,1,1],[1,-1,1],[1,1,-1]].map(Lo),dodeca:Ca([[0,1,le],[0,-1,le]]),icosa:Ca([[0,le*le,1],[0,-le*le,1]])},ks=[...U.cube,...U.octa,...U.dodeca,...U.icosa],T=e=>Number.isInteger(e)?`${e}.`:`${e}`,Ss=()=>{const e=[],t=[];for(const a of vs){const o=a.flatMap((s,n)=>Math.abs(s)>1e-9?[n]:[]);e.push(`ivec2(${o[0]}, ${o[o.length-1]})`),t.push(o.length>1?`vec2(.70710678, ${a[o[1]]<0?"-":""}.70710678)`:"vec2(1, 0)")}return`const ivec2 FACE_AXES[16] = ivec2[16](${e.join(", ")});
const vec2 FACE_MIX[16] = vec2[16](${t.join(", ")});`},Ht=e=>`vec3(${e.map(T).join(", ")})`,he=e=>`abs(p * mat${e.length}${e.length===3?"":"x3"}(${e.map(Ht).join(", ")}))`,Ot=e=>q.findIndex(t=>t.id===e),Ts=(e,t,a,o=!1,s="")=>e.replace(`#version 300 es
`,`#version 300 es
#define SCENE ${t}
#define HDR ${a?1:0}
${o?`#define LITE 1
`:""}${s==="city"?`#define CITY 1
`:""}${s==="shapes"?`#define SHAPES 1
`:""}`),Pa=30,Co=`
${qn}
uniform int uFaces; // how many faces the room has: also 0 for a loop's start, so the compiler cannot unroll it (the solids' taps)
// the scene is fixed when the program is built (SCENE, defined first: sceneFragment), one program a scene, so each
// holds only its own scene's code: all three in one took Direct3D (Chrome's default on Windows) most of a minute
// to compile
const int uScene = SCENE;
#define NEON ${Ot("neon")}
#define FRACTAL ${Ot("fractal")}
#define SPONGE ${Ot("sponge")}
uniform float uSpongeCell; // the sponge repeats every this many room units (Furnishing.cell)
uniform mat3 uRig;      // the rig's frame in the room's map: columns right, up, ahead (the axis the eye looks down)
uniform vec3 uPal[${ze}]; // the palette now, worked out once a frame (main.ts, paletteNow; palette.ts)
uniform float uPalPhase;   // how far round the palette the picture has slowly drifted
uniform float uRodPos;     // where on the palette the rods start: the stop whose hue is furthest from the gem's (palette.ts, rodStop)
uniform float uGemPos;     // where on the palette the gem's faces are: its brightest, cleanest stop (palette.ts, gemStop)
uniform vec3 uShow; // beats into the phrase (0 to 64), beats a minute, tension (0 to 1): show.ts
uniform vec3 uHear; // what the music does (music.ts, Feel): the bass (the gem's size, the seams' width), the highs (the seams' sparkle), how alive the picture is (1; low in a breakdown)
uniform float uHideHere; // 1: the room the eye is in is left empty, so only its copies show
uniform float uLag;        // seconds of delay for every room unit a ray has come
uniform vec4 uAxis[${Na}];     // the lines through opposite faces' centres, in the room's frame, and how far out their faces are
uniform float uScrew[${Na}]; // how far each axis's glue turns what goes one room along it
uniform float uMirror;     // 1: every wall a mirror
float gT;                  // the scene's time at the point being asked about; set by atTime
float gGem;                // how far the ray's eye is from the room's centre (room units): the gem takes one time, its room's, not one a step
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

#define PERIOD ${T(we)}
#define HERO_SIZE .32  // the gem's radius, room units
#define WEB_LIFT 1.5   // how much brighter the rods are far off than near, at most
#define FAR_DETAIL 6.   // the gem's inner detail is drawn only this near (room units)
#define PAL_DEPTH .15  // how far round the palette (there and back = 2) every room unit away is, for the rods
#define GEM_DEPTH .11  // and for the shapes, from the third unit out (the near shape keeps its clean stop): a room (2.8) is about a third round
#define PAL_ALONG .5   // and every room unit along a rod
// the gem's light a ray distance t away (room units), a room being 2.8: as the screen shows it, one room off about .72, two
// .52, three .37, four .27 of the near one's (measured on stills of spaces 3, 4 and 7). The screen's value is this light to
// the power 1/2.2 and more, hence .3 a unit and not .116. Past four rooms it falls slowly (.012 a unit) so the farthest shape is still plainly there
float gemLight(float t) { return exp(-.3 * min(t, 12.7) - .012 * max(t - 12.7, 0.)); }
// the web's light a ray distance t away, lifted beyond the first rooms so the rods read through the shapes in front of them
float webGain(float t) { return 1. + WEB_LIFT * smoothstep(2.8, 11., t); }
// how much of the gem a pixel can show: a gem smaller than three pixels gives way to the web, smoothly
float gemCover(float pixelsAcross) { return smoothstep(1., 3., pixelsAcross); }
#define TAU 6.28318531
#define BEAT (TAU / PERIOD) // once a cycle, in radians a second
mat2 turn2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

// a frame across axis u: e1, e2 and u right-handed
mat2x3 acrossOf(vec3 u) {
  vec3 e1 = normalize(cross(u, abs(u.y) < .9 ? vec3(0, 1, 0) : vec3(1, 0, 0)));
  return mat2x3(e1, cross(u, e1));
}
mat3 spin(vec3 a, float t) {
  float c = cos(t), s = sin(t);
  return mat3(c) + (1. - c) * outerProduct(a, a) + s * mat3(0, a.z, -a.y, -a.z, 0, a.x, a.y, -a.x, 0);
}
// the centre shape's turned faces (slice.ts), once a room: see the hero below
uniform float uApart; // 0 whole, 1 as far apart as it goes: main.ts (the tension; falls back in a beat on the drop)
vec4 gF[16]; // the turned faces: direction (unit) and how far out, in the shape's radius
float gSliceT = 1e9; // the time gU was worked out for: once a room, not once a step
float gBreath;       // the shape's size at that time, a share of HERO_SIZE
float sliceMorph(float b) {
  float m = mod(b, ${T(Ye)});
  return smoothstep(8., 16., m) - smoothstep(40., 48., m);
}
${Ss()}
void turnSlice(float T) {
  gSliceT = T;
  float b = uShow.x + (T - uTime) * uShow.y / 60.;
  float k = sliceMorph(b);
  vec2 reach = vec2(1. + ${T(At-1)} * smoothstep(.5, 1., k), ${T(At)} - ${T(At-1)} * smoothstep(0., .5, k));
  float xw = TAU * ${T(Mt.xw)} * b / ${T(Ye)}, yw = TAU * ${T(Mt.yw)} * b / ${T(Ye)} + .5;
  float longest = 0.;
  mat2 A = turn2(xw), B = turn2(yw), C = turn2(${T(La.zw)}), D = turn2(${T(La.xz)});
  // the turn is linear: the four axes turned (their first three parts are all a face needs), and each face is one or the
  // sum of two of them
  vec4 c0 = vec4(1, 0, 0, 0), c1 = vec4(0, 1, 0, 0), c2 = vec4(0, 0, 1, 0), c3 = vec4(0, 0, 0, 1);
  c0.xw = A * c0.xw; c1.xw = A * c1.xw; c2.xw = A * c2.xw; c3.xw = A * c3.xw;
  c0.yw = B * c0.yw; c1.yw = B * c1.yw; c2.yw = B * c2.yw; c3.yw = B * c3.yw;
  c0.zw = C * c0.zw; c1.zw = C * c1.zw; c2.zw = C * c2.zw; c3.zw = C * c3.zw;
  c0.xz = D * c0.xz; c1.xz = D * c1.xz; c2.xz = D * c2.xz; c3.xz = D * c3.xz;
  // filled one by one: a phone's driver (Mali, Pixel 9a) refuses the array constructor vec4[4](...) with "no precision"
  vec4 axis[4];
  axis[0] = c0; axis[1] = c1; axis[2] = c2; axis[3] = c3;
  // (a loop, not sixteen lines: the program links quicker)
  for (int i = min(uFaces, 0); i < 16; i++) {
    vec3 m = axis[FACE_AXES[i].x].xyz * FACE_MIX[i].x + axis[FACE_AXES[i].y].xyz * FACE_MIX[i].y;
    float l = max(length(m), 1e-3);
    gF[i].xyz = m / l;
    gF[i].w = (i < 12 ? reach.x : reach.y) / l;
    longest = max(longest, l);
  }
  // the radius is scaled by the longest turned normal, so the nearest face is at r whichever way the solid is turned
  for (int i = 0; i < 16; i++) {
    gF[i].w = min(gF[i].w * longest, 12.);
  }
  gBreath = 1. + ${T(bs)} * sin(TAU * ${T(Mt.breathe)} * b / ${T(Ye)});
}
mat2 gFoldA, gFoldB;
mat3 gBig, gSmall; // the two solids' turns
vec3 gOrbit;       // where the small one is
void atTime(float T) {
  gT = T;
  if (uScene == FRACTAL) {
    gFoldA = turn2(K_FOLD_A + .25 * K_FOLD_DRIFT * sin(T * BEAT * 2.));
    gFoldB = turn2(K_FOLD_B + .2 * K_FOLD_DRIFT * sin(T * BEAT + 1.));
    gBig = spin(normalize(vec3(1, 3, 2)), T * BEAT * 2.);
    gSmall = spin(normalize(vec3(-2, 1, 1)), -T * BEAT * 7.);
    float a = T * BEAT * 5.;
    gOrbit = K_ORBIT * vec3(cos(a), .45 * sin(2. * a), sin(a));
  }
  // the hero turns once a phrase, as this room sees the beat
  if (uScene == NEON && T != gSliceT) turnSlice(T);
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
// ---- The solids ----
// Everything here measures in the solid's own size (1 is its radius), and errs short.
// The 19 planes: the furthest one out is the polyhedron, and a p-norm of them all rounds its edges and corners
// (the lower the exponent, the rounder). Returns (distance, which family's face it's nearest, for the shade).
// how round the solids' edges are: the knob's, and in the rig the gem's own, nearly sharp
float roundOf() { return uScene == NEON ? .012 : K_ROUND; }
vec2 cutOf(vec3 p, vec4 radius) {
  vec3 C = ${he(U.cube)} / radius.x;
  vec4 O = ${he(U.octa)} / radius.y;
  vec3 D = ${he(U.dodeca.slice(0,3))} / radius.z, E = ${he(U.dodeca.slice(3))} / radius.z;
  vec3 I = ${he(U.icosa.slice(0,3))} / radius.w, J = ${he(U.icosa.slice(3))} / radius.w;
  vec3 DE = max(D, E), IJ = max(I, J);
  float c = max(C.x, max(C.y, C.z)), o = max(max(O.x, O.y), max(O.z, O.w));
  float d = max(DE.x, max(DE.y, DE.z)), i = max(IJ.x, max(IJ.y, IJ.z));
  float m = max(max(c, o), max(d, i)), n = m;
  float shade = m == c ? 0. : m == o ? .1 : m == d ? .2 : .3;
  if (roundOf() > 0.) {
    float e = mix(60., 7., sqrt(roundOf())), k = 1. / max(m, 1e-4);
    vec3 e3 = vec3(e), one = vec3(1);
    float sum = dot(pow(C * k, e3), one) + dot(pow(O * k, vec4(e)), vec4(1)) + dot(pow(D * k, e3), one) +
                dot(pow(E * k, e3), one) + dot(pow(I * k, e3), one) + dot(pow(J * k, e3), one);
    n = m * pow(sum, 1. / e);
  }
  return vec2((n - 1.) * .8, shade); // .8: the least a radius is
}
#ifdef SHAPES
// a prism, or (by K_POINT) a bipyramid, on a polygon whose count of sides glides: between two counts, both mixed.
// The polygon's inradius is 1: how far out its sides p is, for n sides and for n + 1 at once (one atan, one cos)
float ngonOf(vec3 p) {
  float n = floor(K_SIDES), f = K_SIDES - n;
  vec2 s = TAU / vec2(n, n + 1.), a = mod(atan(p.z, p.x + 1e-7) + .5 * s, s) - .5 * s;
  vec2 both = length(p.xz) * cos(a);
  float r = mix(both.x, both.y, f);
  float prism = max(r - .85, abs(p.y) - .85);
  float point = (r * 1.5 + abs(p.y) * .95 - .95 * 1.5) / length(vec2(.95, 1.5));
  return mix(prism, point, K_POINT);
}
// the superellipsoid: exponent 2 is a sphere, under 1 a pinched star, high a cube. Divided by its slope, which
// grows past 1 near the planes through the middle when the exponent is under 2
float superOf(vec3 p) {
  float e = K_SUPER;
  vec3 a = max(abs(p), 1e-4);
  float m = max(a.x, max(a.y, a.z));
  float n = m * pow(dot(pow(a / m, vec3(e)), vec3(1)), 1. / e);
  float slope = length(pow(a / n, vec3(e - 1.)));
  return (n - 1.1) / clamp(slope, 1., 4.);
}
#endif
// one solid of the size given: the cut polyhedron (and, in the SHAPES program, the n-gon and the superellipsoid, mixed
// by their knobs), stretched along each axis and twisted about y. Only what shows is worked out
vec3 gLocP;  // where solidOf last measured, in the solid's own frame (twisted, stretched), and the radii it cut with:
vec4 gLocR;  // what faceOf needs to texture the surface
vec3 gWinP;  // the same for the solid whose surface is nearest
vec4 gWinR;
vec2 solidOf(vec3 p, float size, vec4 radius) {
  vec3 stretch = vec3(K_STRETCH_X, K_STRETCH_Y, K_STRETCH_Z);
  stretch /= max(stretch.x, max(stretch.y, stretch.z)); // the longest way stays the size
  float slope = 1.;
  p /= size;
  if (K_SOLID_TWIST != 0.) {
    p.xz = turn2(K_SOLID_TWIST * p.y) * p.xz;
    slope = sqrt(1. + K_SOLID_TWIST * K_SOLID_TWIST * dot(p.xz, p.xz));
  }
  p /= stretch;
  gLocP = p; gLocR = radius;
#ifdef SHAPES
  vec2 h = vec2(0., .15);
  if (K_BALL < 1.) {
    if (K_NGON < 1.) h = cutOf(p, radius);
    if (K_NGON > 0.) h.x = mix(h.x, ngonOf(p), K_NGON);
  }
  if (K_BALL > 0.) h.x = mix(h.x, superOf(p), K_BALL);
#else
  vec2 h = cutOf(p, radius);
#endif
  h.x *= size * min(stretch.x, min(stretch.y, stretch.z)) / slope;
  return h;
}
// The big solid, folded 0 to 2 times into shapes made of shapes (each fold mirrors, turns by the fold knobs,
// halves and pushes apart; a part fold is part way there), and the small one circling it, its cuts the duals
// (cube for octahedron, dodecahedron for icosahedron).
#ifndef CITY
vec2 solidsOf(vec3 q) {
  // well outside the ball they are all cut off by, that is near enough the answer
  float out_ = length(q) - ${T(za)};
  if (out_ > .1) return vec2(out_, 30.);
  float size = K_SIZE;
  vec3 p = q * gBig;
  float s = 1., part = 0.;
  for (int i = 0; i < 2; i++) {
    float w = clamp(K_FOLDS - float(i), 0., 1.);
    if (w <= 0.) break;
    mat2 A = mat2(1. - w) + gFoldA * w, B = mat2(1. - w) + gFoldB * w;
    p = mix(p, abs(p), w);
    p.xy = A * p.xy;
    p.yz = B * p.yz;
    p = p * (1. + w) - w * ${Ht(xs)} * K_SPREAD * size;
    s *= 1. + w;
    part = max(part, 4. * w * (1. - w));
  }
  vec4 radius = vec4(K_R_CUBE, K_R_OCTA, K_R_DODECA, K_R_ICOSA);
  float little = size * K_SMALL;
  vec2 h = vec2(1e5, 0.);
  // one loop for both solids, its count known only as it runs: Direct3D then holds solidOf once, not twice
  // (the whole program took over 20 s to build with it copied out)
  int count = little > .005 ? 2 : 1;
  for (int k = 0; k < count; k++) {
    bool big = k == 0;
    vec3 at = big ? p : (q - gOrbit) * gSmall;
    // the small one is only measured where it could be the nearer
    if (!big && length(at) - 2.5 * little >= h.x) break;
    vec2 m = solidOf(at, big ? size : little, big ? radius : radius.yxwz);
    if (big) { h = vec2(m.x * (1. - .25 * part) / s, m.y); gWinP = gLocP; gWinR = gLocR; }
    else if (m.x < h.x) { h = vec2(m.x, m.y + .5); gWinP = gLocP; gWinR = gLocR; }
  }
  h.x = max(h.x, out_);
  return vec2(h.x, 30. + h.y);
}
#endif

// The building: a Menger sponge, loosened. A block (or tiers of blocks, stepped in as they rise) has tunnels
// carved through it, three to a cell, each cell split in three again for the next level. Each part of that rule
// is a knob: which ways the tunnels run (through the sides: windows; down: shafts), how wide they are, how
// squashed they are up and down (storeys), how many levels (the last opening by the knob's fraction), and each
// level shifted and turned against the last, drifting with the folds' drift, which is where it turns alien.
// It's a handful of plain sums a level, cheaper than the folds. Half its width is .45, so its corners stay
// inside FRACTAL_EDGE. A program of its own (CITY): both together made the solids' program far dearer to build.
#ifdef CITY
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
// the scene: the building (CITY) or the solids; the architecture knob switches between the two programs (main.ts)
vec2 fractalOf(vec3 q) { return archOf(q); }
#else
vec2 fractalOf(vec3 q) { return solidsOf(q); }
#endif

// ---- The rig ----
// Pillars: one down each axis, through the centre and out through the middle of a face. The glue carries the
// middle of a face to the middle of its partner, axis onto axis, so each pillar runs on from room to room without
// a break. They are thin rods of black chrome with a seam of light down each side. Between beats the seam glows low;
// on a kick a packet of white-hot light leaves every room's centre and runs out along it, a tail behind it in the
// palette's first hue. A room further away is later (uLag seconds a room unit), and the packets travel at the speed
// that matches it (1 / uLag room units a second), so a packet runs on through the walls into the next rooms and the
// beat runs away to infinity. The renderers meet the rods whole (meetLines). The beams and shafts of light are drawn in the post layer.
float neonFade(float t); // how much of the neon shows at ray distance t (the renderer's units): it fades sooner
// how strong a kick that landed this many seconds ago is (show.ts, kickAfter)
float kickOf(float s) { return s < 0. || s >= .25 ? 0. : (1. - s / .25) * (1. - s / .25); }
// the beat as a room at distance t (room units) sees it: each room further off is uLag seconds a room unit later
float beatAt(float t) { return uShow.x - uLag * t * uShow.y / 60.; }
// the gem's kick: the kick, and a tail that dies away over a beat, so that with a time shift the wave of light is seen
// running out from shape to shape, each a little further down its tail than the one before
float gemKickTail(float b) { return .6 * pow(1. - fract(b), 4.) * uHear.z; }
// the last bar of the phrase is the flight: the rods stay lit and the gem glows, so the way through the wall is never dark
float flightNow() { return smoothstep(59.8, 60.5, uShow.x); }
float kickAtBeat(float b) { return max(kickOf(fract(b) * 60. / uShow.y), .5 * flightNow()) * uHear.z; }
float gemKick(float b) { return max(kickAtBeat(b), gemKickTail(b)); }
// a shape far off is dim, but its kick is not dimmed with it: the wave of light running out from shape to shape shows at every distance
float gemPulse(float gem) { return 1. + 4. * gemKick(beatAt(gem)); }
// the palette: one of Bermuda's, its stops filled in OKLCh (palette.ts) and run there and back (so it has no seam).
// The palette fades into the next, colour into colour. Worked out once a frame, on the CPU (main.ts, paletteNow): at
// every call site it made the program a third slower to build.
vec3 paletteAt(float x) {
  float u = abs(fract(x * .5) * 2. - 1.) * float(${ze-1});
  int i = min(int(u), ${ze-2});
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
  float beatS = 60. / uShow.y;
  float v = min(1. / max(uLag, 1e-4), 40.);
  float n = floor(beat), f = beat - n;
  vec3 tail = rigColour(away, x);
  float hot = .75 * exp(-blur * 4.);
  vec3 c = vec3(0);
  // the packet that has just left, the one before, and the next, coming in to the centre
  for (int k = -1; k <= 1; k++) {
    float p = v * (f * beatS + float(k) * beatS);
    float behind = (p >= 0. ? 1. : -1.) * (abs(p) - x);
    float amp = (mod(n - float(k), 4.) < .5 || flightNow() > .5 ? 1. : .5) * exp(-abs(p) * .16);
    float wide = .0016 + blur * blur;
    float head = exp(-behind * behind / wide) * 14. * .04 / sqrt(wide);
    float body = behind > 0. ? exp(-behind * 1.1) * 2.6 : 0.;
    c += amp * (head * mix(tail, vec3(1), hot) + body * tail);
  }
  return c;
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
// A rod's colour where the ray meets it: along (room units from the centre), round (radians), its axis, its radius,
// a pixel's size there, the beat there and the distance there. Black chrome: only a rim, a thin streak and the seams.
// A rod too far to be sharp spreads its light over the pixel, the packets' heads blurred to a wave running out along it.
vec3 rodColour(float along, float round_, int axis, float R, float foot, float beat, float away, float facing) {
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
  // the rod's own line shines more than the haze round it (its light is one thin line, the haze's spread wide)
  return c + seam * 3.5 * (seamLight(abs(along), beat, away, foot * 10.) + A * (.07 + .5 * uShow.z) * calm);
}
// ---- The solids' patterns ----
// A surface as uv, one cell a unit. Each returns (how lit, 0 to 1; a shift of hue). px is a pixel's size in
// cells: detail finer than a pixel fades to its average, so far surfaces are calm, not noise.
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
#if SCENE == FRACTAL
// panel lines: a grid of thin grooves, each panel faintly lit by its own hash
vec2 panelsOf(vec2 g, float px) {
  vec2 c = floor(g), f = abs(fract(g) - .5);
  float d = .5 - max(f.x, f.y), aa = max(px, .02);
  float line = 1. - smoothstep(.035 - aa, .035 + aa, d);
  float fill = .35 * step(.82, hash2(c));
  return vec2(mix(max(line, fill), .07, smoothstep(.1, .4, px)), hash2(c + 3.1) * .12);
}
// lit windows: a window in each cell, some of them lit, flickering on and off a whole number of times a cycle
vec2 windowsOf(vec2 g, float px, float T) {
  vec2 c = floor(g), f = abs(fract(g) - .5);
  float h = hash2(c), aa = max(px, .02);
  float frame = (1. - smoothstep(.3 - aa, .3 + aa, f.x)) * (1. - smoothstep(.36 - aa, .36 + aa, f.y));
  float on = smoothstep(.45, .6, h + .15 * sin(T * BEAT * (1. + floor(h * 4.)) + h * TAU));
  float lit = frame * (.03 + .97 * on);
  return vec2(mix(lit, .1, smoothstep(.1, .4, px)), hash2(c + 5.7) * .15);
}
#endif
vec2 patternOf(int k, vec2 uv, vec2 cells, float px, float T) {
  vec2 g = uv * cells;
  if (k == 0) return bandsOf(g, px);
  if (k == 1) return truchetOf(g, cells, px);
#if SCENE == FRACTAL
  if (k == 3) return panelsOf(g, px);
  if (k >= 4) return windowsOf(g, px, T);
#endif
  return kaliOf(g, px, T);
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
#if SCENE == FRACTAL || SCENE == NEON
// ---- The solids' surface: dark gloss with a glowing pattern ----
// faceOf: on a hit only, which of the 19 planes won, where the point is on that face, and a hash of the face
const vec3 PLANE[19] = vec3[](${ks.map(Ht).join(", ")});
float radiusOf(int i, vec4 r) { return i < 3 ? r.x : i < 7 ? r.y : i < 13 ? r.z : r.w; }
struct Face { vec2 uv; float id; float deep; float gap; }; // deep: 0 along an edge between two faces, 1 well inside one; gap: how far from an edge, in the solid's radii
vec3 gFaceN; // the winning face's outward normal, in the solid's own frame; set by faceOf
Face faceOf(vec3 p, vec4 radius) {
  float b1 = -1., b2 = -1.;
  int bi = 0;
  for (int i = 0; i < 19; i++) {
    float v = abs(dot(p, PLANE[i])) / radiusOf(i, radius);
    if (v > b1) { b2 = b1; b1 = v; bi = i; } else if (v > b2) b2 = v;
  }
  float sg = dot(p, PLANE[bi]) < 0. ? -1. : 1.;
  gFaceN = PLANE[bi] * sg;
  mat2x3 e = acrossOf(PLANE[bi] * sg);
  return Face(vec2(dot(p, e[0]), dot(p, e[1])), hash2(vec2(float(bi), sg)), smoothstep(0., .08, (b1 - b2) / max(b1, 1e-4)), b1 - b2);
}
#endif
#if SCENE == FRACTAL
// the studio, as the surface sees it along r: a dark floor, a sky tinted by the scene's hue with a bright line
// at the horizon, and three softboxes (a big key above, a tall strip at the side, a wide one low behind). Nothing is
// marched: it is a handful of sums. A rougher surface blurs the boxes and dims them.
float softbox(vec3 r, vec3 L, vec2 size, float blur) {
  float d = dot(r, L);
  if (d <= .05) return 0.;
  mat2x3 e = acrossOf(L);
  vec2 a = abs(vec2(dot(r, e[0]), dot(r, e[1]))) / d;
  vec2 s = 1. - smoothstep(max(size - blur, 0.), size + blur, a);
  return s.x * s.y;
}
vec3 studioOf(vec3 r, vec3 tint, float rough) {
  float blur = .015 + .6 * rough * rough, dim = 1. - .6 * rough;
  vec3 c = mix(tint * .01, tint * .07, smoothstep(-.3, .8, r.y));
  c += tint * .35 * dim * exp(-r.y * r.y / (.003 + .12 * rough));
  c += softbox(r, normalize(vec3(.5, .8, -.35)), vec2(.32, .2), blur) * vec3(1, .96, .9) * 5. * dim;
  c += softbox(r, normalize(vec3(-.9, .25, .3)), vec2(.06, .5), blur) * mix(vec3(1), tint, .5) * 4. * dim;
  c += softbox(r, normalize(vec3(.1, .35, .95)), vec2(.45, .05), blur) * tint * 3.5 * dim;
  return c;
}
// the kind of pattern: the knob's nearest (no blending between kinds: each blend was one more copy of every pattern)
int kindOf() { return int(K_FACE_PATTERN + .5); }
#ifndef CITY
// the pattern on the solid: on its winning face, or (round shapes, by how round, and near edges) projected three
// ways along the axes, weighted by which way the point faces. One loop of four taps, so the pattern is built once:
// the face, then the three projections
vec2 solidPattern(vec3 p, vec4 radius, float foot, out float faceId) {
  vec2 cells = vec2(K_FACE_CELLS * 2.);
  float px = foot * K_FACE_CELLS * 2.;
  Face f = faceOf(p, radius);
  faceId = f.id;
#ifdef SHAPES
  float tri = max(max(K_BALL, K_NGON), K_ROUND * (1. - f.deep));
#else
  float tri = K_ROUND * (1. - f.deep);
#endif
  vec3 a = vec3(0);
  if (tri > .01) {
    a = pow(abs(normalize(p)), vec3(4.));
    a /= a.x + a.y + a.z;
  }
  int kind = kindOf();
  vec2 m = vec2(0);
  for (int j = min(uFaces, 0); j < 4; j++) {
    float w = j == 0 ? (tri < .99 ? (tri > .01 ? 1. - tri : 1.) : 0.) : tri * a[j - 1];
    if (w <= 0.) continue;
    vec2 uv = j == 0 ? f.uv * .5 + f.id * 7. : j == 1 ? p.yz * .5 : j == 2 ? p.zx * .5 + 3. : p.xy * .5 + 6.;
    m += w * patternOf(kind, uv, cells, px, gT);
  }
  return m;
}
#else
// the building: its walls, windows by the axis the wall faces
vec2 buildingPattern(vec3 q, vec3 n, float foot) {
  vec3 a = abs(n), p = q / .45;
  vec2 uv = a.y > max(a.x, a.z) ? p.xz : a.x > a.z ? p.zy : p.xy;
  return patternOf(kindOf(), uv * .5, vec2(K_FACE_CELLS * 2.), foot * K_FACE_CELLS * 2. / .45, gT);
}
#endif
// What the ray sees where it meets the surface at q, facing n, looking along v (foot: a pixel's width there).
// Near-black, with a Fresnel sheen (metal tints it), the studio in the reflection and the pattern glowing, over 1
// so it blooms. Ambient occlusion from two taps along the normal: the distance should grow as fast going out as it
// did from the first to the surface, and where it grows slower the surface is hemmed in.
vec3 surfaceOf(float id, vec3 q, vec3 n, vec3 v, float foot) {
  // the three taps in one loop (from uFaces, so it is not unrolled: the program then holds fractalOf once); the
  // winning solid's frame is the first tap's
  float h1 = .025, h2 = .12;
  float dd[3];
  vec3 wp = vec3(0);
  vec4 wr = vec4(1);
  for (int i = min(uFaces, 0); i < 3; i++) {
    dd[i] = fractalOf(q + n * (i == 0 ? 0. : i == 1 ? h1 : h2)).x;
    if (i == 0) { wp = gWinP; wr = gWinR; }
  }
  float d0 = dd[0], d1 = dd[1], d2 = dd[2];
  float slope = max((d1 - d0) / h1, .05);
  float ao = 1. - .85 * clamp((d0 + slope * h2 - d2) / (slope * h2), 0., 1.);
  vec3 tint = paintOf(id);
  float faceId = 0.;
#ifdef CITY
  vec2 m = buildingPattern(q, n, foot);
#else
  vec2 m = solidPattern(wp, wr, foot / K_SIZE, faceId);
#endif
  vec3 L = normalize(vec3(.5, .8, -.35));
  float c = max(dot(n, -v), 0.);
  vec3 f0 = mix(vec3(.03), tint * .6, K_METAL * K_METAL);
  vec3 fresnel = f0 + (1. - f0) * pow(1. - c, 5.) * (1. - .7 * K_ROUGHNESS);
  vec3 sheen = studioOf(reflect(v, n), tint, K_ROUGHNESS) * K_STUDIO * fresnel * (1. - .7 * clamp(m.x, 0., 1.));
  vec3 body = tint * tint * .05 * (1. - K_METAL) * (.3 + .7 * max(dot(n, L), 0.));
  vec3 gc = paintOf(id + m.y + faceId * .1);
  vec3 glow = gc * gc * 1.8 * m.x * K_LIT_GLOW * (.7 + .3 * hash2(vec2(faceId, 1.)));
  return (body + sheen) * ao + glow * (.4 + .6 * ao);
}
#endif
#if SCENE == NEON
// ---- The hero ----
// The centre shape is the slice a four-dimensional solid leaves in our space as it turns (slice.ts: the 24-cell and the
// tesseract, 16 pairs of faces, one family pushed out of the way as it morphs from one to the other on a phrase), in black
// glass, pushed out a little on each kick. As the tension builds its faces move out along their normals as thick plates,
// with the light from inside in the gaps; on the drop they are back within a beat. Within REACH only.
float heroSize(float beat) { return HERO_SIZE * (gBreath + .12 * kickAtBeat(beat) + .3 * uHear.x); }
// how far the plates are out, room units, and the thickness of one
float apartOut(float size) { return uApart * .4 * size; }
#define PLATE_THICK .26
// the plate of the face with direction nw (distance dw out, inverse iw), moved out by e: its cone from the middle, cut to its thickness.
// The wall is the plane through the middle between this face and the next in reach, nk (inverse ik): the other walls are far from a
// point that is near these two, and the march is held back a little for what is left out
float plateOf(vec3 q, vec3 nw, float dw, float iw, vec3 nk, float ik, float e, float size) {
  vec3 qq = q - e * nw;
  float a = dot(nw, qq) - dw * size;
  return max(max(a, -a - PLATE_THICK * size), dot(nk * ik - nw * iw, qq) / (ik + iw));
}
vec2 heroOf(vec3 q) {
  float out_ = length(q) - ${T(za)};
  if (out_ > .1) return vec2(out_, 30.);
  float beat = uShow.x + (gT - uTime) * uShow.y / 60.;
  float size = heroSize(beat), e = apartOut(size);
  // the two faces the point is nearest in reach (in the way of the plates), and how far the whole shape with every face e
  // further out is (the plates are all inside it, and with e = 0 it is the shape): far from that, no plate is near
  float b1 = -1e5, b2 = -1e5, d = -1e5;
  vec3 n1 = vec3(1, 0, 0), n2 = vec3(0, 1, 0);
  vec2 f1 = vec2(1), f2 = vec2(1); // (how far out, inverse) of each
  for (int i = min(uFaces, 0); i < 16; i++) {
    float x = dot(gF[i].xyz, q), a = abs(x);
    d = max(d, a - gF[i].w * size - e);
    float r = (a - e) * (1. / gF[i].w); // (the side of the pair that is the nearer)
    vec3 n = x < 0. ? -gF[i].xyz : gF[i].xyz;
    vec2 f = vec2(gF[i].w, (1. / gF[i].w));
    if (r > b1) { b2 = b1; n2 = n1; f2 = f1; b1 = r; n1 = n; f1 = f; } else if (r > b2) { b2 = r; n2 = n; f2 = f; }
  }
  if (e > .002 && d < .1 * size) {
    float whole = d;
    // the two plates in one loop (one copy of plateOf in the program, not two: the program links quicker)
    float plates = 1e5;
    for (int k = min(uFaces, 0); k < 2; k++) {
      bool one = k == 0;
      plates = min(plates, plateOf(q, one ? n1 : n2, one ? f1.x : f2.x, one ? f1.y : f2.y, one ? n2 : n1, one ? f2.y : f1.y, e, size));
    }
    d = .6 * plates;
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
Plate plateAt(vec3 q, float size, float e) {
  float b1 = -1e5, b2 = -1e5;
  vec3 n1 = vec3(1, 0, 0), n2 = vec3(0, 1, 0);
  int h = 0;
  for (int i = min(uFaces, 0); i < 16; i++) {
    float x = dot(gF[i].xyz, q);
    float r = (abs(x) - e) * (1. / gF[i].w) / size;
    vec3 n = x < 0. ? -gF[i].xyz : gF[i].xyz;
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
  Plate f = plateAt(q, size, e);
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
  float rs = dot(r, normalize(uRig[1] + .6 * uRig[0]));
  float strip = exp(-pow((rs - .4) / .035, 2.)) * 3.5 + exp(-pow((rs - .4) / .3, 2.)) * .03;
  if (!distant) col += mix(rimC, vec3(1), .5) * strip * (.35 + .65 * fres) * (1. + 2. * kick);
  float shine = .1 + .9 * fres;
  // (past two rooms the rods in the glass and the inner gem are a few pixels: left out, as they were never seen there)
  for (int i = 0; i < 3; i++) {
    if (away > FAR_DETAIL) break;
    vec3 a = uAxis[i].xyz, w = cross(r, a);
    float den = dot(w, w), b = dot(r, a);
    if (den < 1e-4) continue;
    float s = (b * dot(a, q) - dot(r, q)) / (1. - b * b);
    if (s < 0.) continue;
    float x = (dot(a, q) - b * dot(r, q)) / (1. - b * b);
    col += smoothstep(.02, .3, den) * exp(-pow(dot(q, w) / sqrt(den) / .03, 2.)) * shine * 5. * seamLight(abs(x), beat, away, .15);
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
#elif SCENE == SPONGE
vec2 contentsOf(vec3 q) { return spongeOf(q); }
#else
vec2 contentsOf(vec3 q) { return fractalOf(q); }
#endif

${cs}
// what the scene writes, once the ray is done: its light and, as the picture can hold them (post.ts), either that
// light as it is with the ray's distance in alpha, or tone mapped. unit: the renderer's ray distance to a room unit.
vec4 sceneOut(vec3 colour, float clear, float unit) {
#if HDR
  float dist = min(gDepth / unit + clear * ${T(Pa)}, ${T(Pa)});
  return vec4(max(colour, 0.), dist);
#else
  return vec4(toneOf(colour), 1);
#endif
}

vec3 hue(float x) { return .55 + .45 * cos(6.2832 * x + vec3(0, 2.1, 4.2)); }
vec3 paintOf(float id) {
  // the sponge: each level its own colour, so the recursion reads as you look further in
  if (id >= 40.) return mix(hue(K_SPONGE_HUE + K_SPONGE_BAND * fract(id) * 5. + uTime / PERIOD), vec3(.95, .9, .8), .15);
  return mix(hue(K_FRACTAL_HUE + K_FRACTAL_BAND * fract(id) + uTime / PERIOD), vec3(.95, .9, .8), .3);    // the solids: a narrow band, drifting
}
// the colour turned round the wheel (about grey) by uHue for every room unit away: far copies drift through hues
vec3 shifted(vec3 c, float away) {
  float a = TAU * uHue * away;
  vec3 k = vec3(.57735);
  return c * cos(a) + cross(k, c) * sin(a) + k * dot(k, c) * (1. - cos(a));
}
// a thing's colour where the ray is now
vec3 tinted(float id) { return shifted(paintOf(id), gAway); }
`,tt=12,As=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform mat4 uCam;        // columns: right, up, forward, place
uniform float uTime;
uniform float uK;         // +1 spherical, −1 hyperbolic
uniform float uSize;      // how big the room's things are
uniform float uFog;       // how fast far rooms fade
uniform float uFar;       // how far a ray goes
uniform float uHalf;      // half a room across: the view dims into the dark over the last half room before uFar
uniform vec4 uNormal[${tt}];
uniform mat4 uGlue[${tt}];
const int MAX_LINES = ${Mo};
uniform vec4 uLineA[MAX_LINES]; // a point on it
uniform vec4 uLineU[MAX_LINES]; // the unit direction along it there
uniform vec4 uLineR[MAX_LINES]; // from lo to hi along it (from a), and its axis (a pillar) or −1 (an edge)
uniform vec3 uLineMap0[MAX_LINES], uLineMap1[MAX_LINES]; // its ends in the room's map, in room units
uniform int uLines;
out vec4 outColour;
${Co}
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
float fadeOf(float t) { return exp(-t * uFog) * smoothstep(uFar, uFar - uHalf, t); }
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
#define REACH ${_o.toFixed(2)} // the fractal lies within this many uSizes of O
// four measurements at a tetrahedron's corners: quicker to run, and on Direct3D much quicker to compile, than six
vec3 normalOf(vec3 q) {
  vec3 n = vec3(0);
  // a loop from a number only known as it runs (0), so Direct3D holds the whole shape once here, not four times
  for (int i = min(uFaces, 0); i < 4; i++) {
    vec3 e = vec3(((i + 3) >> 1) & 1, (i >> 1) & 1, i & 1) * 2. - 1.;
    n += e * thingsOf(q + e * (.0008 * uSize)).x;
  }
  return normalize(n);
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
// Past the fifth wall or so the rooms are a web so fine that it only shimmers, and they were the dearest part of the
// frame (13 of 31 ms at 2560x1440, space 5): the light fades to nothing over the last two of WALLS_END walls crossed,
// and the ray stops there. Curved rooms only.
const float WALLS_END = 6., WALLS_FADE = 2.;
float gWallFade = 1.; // 1 up to WALLS_END - WALLS_FADE walls crossed, then down to 0 at WALLS_END
float neonFade(float t) { return fadeOf(t) * exp(-t * uFog * K_REACH / .3) * gWallFade * webGain(t / uSize); }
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
  if (uScene != NEON || neonFade(t0) < .003) return; // not neon, or the whole room is lost in the fog
#ifdef LITE
  return; // the quick first picture has no rods
#endif
  float B0 = beatAt(t0 / uSize);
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
  if (uScene != NEON || miss >= .3) goesIn = 2.;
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
    float most = clear * fade * K_GLOW * .05 * 3.1416 * gw * gw / (ra * k);
    if (most > .0005) {
      float rc = alongLine(aheadOf(p, d, scIn / uSize), A, U);
      float lenR = len / uSize, scR = sc / uSize;
      float sumG = gw * gw * (atan(ra * (lenR - scR) / k) + atan(ra * scR / k)) / (ra * k);
      vec3 gc = seamLight(abs(clamp(rc, L.x, L.y) / uSize), B0, tc / uSize, 1.5 * k);
      glow += clear * fade * K_GLOW * .05 * sumG * gc * window;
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
    float t = t0 + s;
    foot = footOf(t) * uSize;
    Re = max(R, .75 * foot);
    float cover = clamp((Re - dc) / foot + .5, 0., 1.) * sqrt(R / Re);
    if (cover * neonFade(t) < .01) continue; // too faint to show: a hit so thin and far off is not worth its colour
    float facing = sqrt(max(1. - dc * dc / (R * R), 0.));
    mat2x3 e = acrossOf(U.xyz);
    vec3 c = rodColour(r / uSize, atan(dot(x.xyz, e[1]), dot(x.xyz, e[0])), int(L.z), Rr, foot / uSize, beatAt(t / uSize), t / uSize, facing);
    meet(t, cover * mix(FOG, c, neonFade(t)), cover, sum, clear);
  }
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - uRes) / uRes.y;
  vec4 p = uCam[3];
  vec4 d = uCam[0] * uv.x + uCam[1] * uv.y + uCam[2] * 1.6;
  d /= sqrt(form(d, d));
  vec3 fog = uScene == NEON ? vec3(0) : vec3(.015, .02, .04);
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
      for (int f = 0; f < ${tt}; f++) {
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
    if (uK != 0. && uScene == NEON) {
      gWallFade = 1. - smoothstep(WALLS_END - WALLS_FADE, WALLS_END, walls);
      if (gWallFade <= 0.) break;
    }
    // what was met whole and is now reached
    reach(t, sum, clear);
    if (clear < .06) break;
    // a new room: meet what is in it whole (meetLines)
    if (walls != room) {
      room = walls;
      qN = 0;
      gGem = fromO(Cos(t) * p - Sin(t) * d) / uSize;
      meetLines(p, d, exit, t, sum, clear, glow);
    }
    float r = fromO(p);
    vec2 h = vec2(uScene == FRACTAL || uScene == NEON ? r - REACH * uSize : 1e5, 0.);
    if (((uScene == FRACTAL || uScene == NEON) && r <= (REACH + .05) * uSize) || uScene == SPONGE) {
      atTime(uTime - uLag * (uScene == NEON ? gGem : t / uSize));
      h = thingsOf(mapOf(p));
    }

    // the fractal's fog is the space's own, thickened or thinned by its knob (.13 its old fog a room unit)
    float fade = gWallFade * exp(-t * (uScene == SPONGE ? K_SPONGE_FOG / uSize : uScene == FRACTAL ? uFog * K_FRACTAL_FOG / .13 : uFog));
    fade *= smoothstep(far, far - uHalf, t);
    // neon: everything in it was met whole as the ray came in; stop once it has faded
    // (the gem is not: it is solid in every room the ray reaches, and falls off by gemLight)
    float gem = smoothstep(far, far - uHalf, t) * gemLight(t / uSize) * gemPulse(gGem);
    if (uScene == NEON) {
      fade *= exp(-t * uFog * K_REACH / .3);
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
      // the gem: opaque near, fading out with distance (so far gems are never crumbs or holes in the haze)
      // (a gem across fewer than three pixels gives way to the web)
      if (uScene == NEON) cover = gemCover(2. * HERO_SIZE / max(gFoot, 1e-9));
      vec3 lit = uScene == NEON ? vec3(.003) : base * .6;
      // shade it properly only where it will show; faint far surfaces aren't worth six more measurements
      if (uScene == NEON || clear * fade > .12) { // (the gem is shaded wherever it shows: its light is already in gem)
        vec3 q = mapOf(p);
        vec3 n = uScene == NEON && t / uSize > FAR_DETAIL ? vec3(0) : normalOf(q); // (a far gem takes its facing from its face: heroSurface)
        vec3 v = normalize(d.xyz - p.xyz * (d.w / p.w)); // the ray's heading, in the room's map
        lit = litOf(base, n, v);
#if SCENE == FRACTAL
        lit = surfaceOf(h.y, q, n, v, gFoot);
#endif
#if SCENE == NEON && !defined(LITE)
        lit = heroSurface(q / uSize, n, v, beatAt(gGem), t / uSize);
#endif
      }
      reach(t, sum, clear);
      if (uScene == NEON) glow *= mix(1., .75, cover);
      drawNow(cover * mix(fog, lit, uScene == NEON ? gem : fade), cover, t, sum, clear);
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
  outColour = sceneOut(colour, clear, uSize);
}
`;function la(e){const{yaw:t,pitch:a}=e,o=[Math.sin(t)*Math.cos(a),Math.sin(a),Math.cos(t)*Math.cos(a)],s=[Math.cos(t),0,-Math.sin(t)],n=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]];return{right:s,up:n,forward:o}}function Ms(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2"),a=[];let o=null;return{available:t!==null,begin(){!t||a.length>4||(o=e.createQuery(),e.beginQuery(t.TIME_ELAPSED_EXT,o))},end(){!t||!o||(e.endQuery(t.TIME_ELAPSED_EXT),a.push(o),o=null)},done(){if(!t)return[];const s=[],n=e.getParameter(t.GPU_DISJOINT_EXT);for(;a.length&&e.getQueryParameter(a[0],e.QUERY_RESULT_AVAILABLE);){const i=a.shift();n||s.push(e.getQueryParameter(i,e.QUERY_RESULT)/1e9),e.deleteQuery(i)}return s}}}const Kt={width:1920,height:1080},Ia=2.5,qa=4,Os=(e,t)=>e.flatMap(a=>Array.from({length:t},(o,s)=>({space:a,scene:s})));function Fs(e){if(!e.length)return NaN;const t=[...e].sort((o,s)=>o-s),a=t.length>>1;return t.length%2?t[a]:(t[a-1]+t[a])/2}const Rs=e=>({run:0,since:e,gpu:[],frames:0,results:[]});function _s(e,t,a,o,s){if(e.run>=t.length)return;const n=a-e.since;if(n<Ia||(e.frames++,e.gpu.push(...o),n<Ia+qa))return;const i=t[e.run];return e.results.push({...i,...s(i),gpuMs:Fs(e.gpu)*1e3,frames:e.gpu.length,fps:e.frames/qa}),e.run++,e.since=a,e.gpu=[],e.frames=0,e.run>=t.length?"done":"start"}const ha=.2,Ls=14/1e3,Ns=25/1e3,Da=30,zs=[60,120,144],Ha=.05,Cs=1.5,Ft=60,Ps=.9,Is=.8,qs=.75,Ds=24,Po=.5,rt=3,Hs=2e6,Ks=e=>({level:e,sum:0,frames:0,since:0,dropped:-rt,missed:0,lateSum:0,best:1/0,rose:0,failed:1/0,failedAt:-1/0,fails:0,before:0,beforeMean:0,beforeMissed:0,waitUntil:-1/0,tick:0}),Ka=e=>zs.reduce((t,a)=>Math.abs(a-1/e)<Math.abs(t-1/e)?a:t),Bs=(e,t)=>Math.max(ha,Math.min(t,Math.sqrt(Hs/e)));function Us(e,t,a,o,s){const n={...e,sum:e.sum+t,frames:e.frames+1};if(n.level>o&&(n.level=o),a-e.since<Po)return n;const i=n.sum/n.frames;if(n.sum=0,n.frames=0,n.since=a,i<=0)return n;const r=n.level*Math.sqrt(s/i);return i>s*1.15?(n.level=Math.max(ha,Math.max(r,n.level*Math.SQRT1_2)),n.dropped=a):i<s*.8&&a-e.dropped>rt&&(n.level=Math.min(o,r,n.level*1.1)),n}function $s(e,t,a,o,s){const n={...e,sum:e.sum+t,frames:e.frames+1};if(n.level>o&&(n.level=o),t>Cs*(s>0?1/s:Math.max(1/Ka(e.best),e.tick))&&([n.missed,n.lateSum]=[n.missed+1,n.lateSum+t]),a-e.since<Po)return n;const r=n.sum/n.frames,l=n.frames,h=n.missed,u=n.lateSum;if(l<10)return n;n.sum=0,n.frames=0,n.missed=0,n.lateSum=0,n.since=a,s<=0&&(n.best=Math.min(n.best,r)),n.tick>0&&r<n.tick*Ps&&(n.tick=0);const m=s>0?1/s:Math.max(1/Ka(n.best),n.tick);a-n.failedAt>Ft*(n.fails>=2?2:1)&&(n.failed=1/0);const d=g=>{n.fails=a-n.failedAt<2*Ft?n.fails+1:1,n.failed=Math.min(n.failed,g),n.failedAt=a},p=h*2>l||l>h&&(r*l-u)/(l-h)>m*1.15;return h>0&&!p&&h*5<=l&&a<n.waitUntil?(n.rose=0,n.before=0):h>0||p?(n.rose>0?(d(n.level),n.level=n.rose,n.before=0):p&&s<=0&&n.before>0&&r<=1/Ds&&n.level**2<=n.before**2*(.5+1e-9)&&r>=n.beforeMean*(1-Ha)?(n.tick=r,n.failed=1/0,n.level=n.before,n.before=0):!p&&n.before>0&&h*5<=l&&h>=n.beforeMissed*qs?(n.level=n.before,n.before=0,n.waitUntil=a+Ft):(!p&&n.before===0&&n.level<o&&d(n.level),(!p||n.before===0||r<n.beforeMean*(1-Ha))&&([n.before,n.beforeMean,n.beforeMissed]=[n.level,r,h]),n.level=Math.max(ha,Math.min(n.level*(p?.9:Is),Math.max(n.level*Math.sqrt(m/r),n.level*Math.SQRT1_2)))),n.rose=0,n.dropped=a):a-e.dropped>rt&&a>=n.waitUntil&&n.level<o&&n.level*1.1*1.1<=n.failed?(n.rose=n.level,n.level=Math.min(o,n.level*1.1),n.before=0):(n.rose=0,a-e.dropped>rt&&(n.before=0)),n}const Io=14,Gs=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec3 uPos;
uniform mat3 uView;    // right, up, forward
uniform float uTime;
out vec4 outColour;
${Co}
#define REACH ${_o.toFixed(2)} // the fractal lies within this of the room's centre
#define PI 3.14159265359
#define STEPS 220
uniform float uReach;  // how far the ray looks: the room's own reach in rooms away (main.ts, CHOICES), in room units
uniform float uHalf;   // half a room across: the view dims into the dark over the last half room
#define FAR uReach
#define FAR_NEON uReach
#define GEM_SKIP .85 // a room whose centre a ray passes by farther than this holds none of the gem (its reach, with the bass)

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
const int MAX_FACES = ${Io};
uniform vec4 uFace[MAX_FACES]; // n, d
uniform mat3 uTurn[MAX_FACES]; // the turn a face's glue gives what crosses it
uniform float uTurned;         // 1 when any face's glue turns

// ---- the room's lines, met whole ----
const int MAX_SEGS = ${Mo};
uniform vec4 uSegA[MAX_SEGS]; // where it starts, and its axis (a pillar) or −1 (an edge)
uniform vec4 uSegB[MAX_SEGS]; // its direction, and its length
uniform int uSegs;
#define NEON_FOG K_REACH // the neon fades sooner than the rest: far off, so many lines would only be a tangle
float neonFade(float t) { return exp(-t * NEON_FOG) * webGain(t); }
// The pillars as the ray crosses this room from q heading v, len room units, coming in at ray distance t0. For
// each: where the ray comes closest to its line, and how close, exactly (two straight lines). A hit is met (queued,
// contents.ts) at the tube's surface with a soft edge a pixel wide, painted with its pattern; the glow round it is
// summed in closed form over just the stretch of ray inside this room, so it runs on unbroken into the next. A
// pillar ends at the faces, where the next room's carries on.
void meetLines(vec3 q, vec3 v, float len, float t0, inout vec3 sum, inout float clear, inout vec3 glow) {
  if (uScene != NEON || clear * neonFade(t0) < .02) return; // not neon, or the whole room is lost in the fog (as far as the ray went before the gem outlasted the web)
#ifdef LITE
  return; // the quick first picture has no rods
#endif
  float B0 = beatAt(t0);
  float R = K_THICK;
  // The gem at the room's centre hides what is in and behind it: a ray that passes within .3 of the centre meets no rod past
  // the place it goes in. Left to the queue's order, a rod there showed through the middle of the gem's face as a small
  // white pie.
  float nearest = clamp(-dot(q, v), 0., len);
  float miss = length(q + v * nearest);
  float goesIn = uScene == NEON && miss < .3 ? nearest - sqrt(max(.09 - miss * miss, 0.)) : len + 1.;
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
    if (fade < .003) continue;
    float foot = footOf(tc);
    // the glow: g²/(g² + dist²) summed along the ray inside the room, where dist² = d² + a·(s − sc)². Its most,
    // over the whole line, is π·g²/(√a·k); only worked out (and its colour) where that could show
    float g = R + .06, k = sqrt(g * g + d * d), ra = sqrt(a);
    float most = clear * fade * K_GLOW * .05 * 3.1416 * g * g / (ra * k);
    if (most > .0005) {
      float sumG = g * g * (atan(ra * (len - sc) / k) + atan(ra * sc / k)) / (ra * k);
      vec3 gc = seamLight(abs(clamp(rc, 0., B.w) - .5 * B.w), B0, tc, 1.5 * k);
      glow += clear * fade * K_GLOW * .05 * sumG * gc;
    }
    // the hit
    // every lit line is at least 1.5 pixels wide, its light spread over that
    float Re = max(R, .75 * foot);
    if (d >= Re + .5 * foot) continue;
    float s = d < R ? sc - sqrt((R * R - d * d) / a) : sc;
    if (s < 0. || s >= len || s > goesIn) continue;
    float r = mw + vw * s;
    if (r < 0. || r > B.w) continue;
    float t = t0 + s;
    foot = footOf(t);
    Re = max(R, .75 * foot);
    float cover = clamp((Re - d) / foot + .5, 0., 1.) * sqrt(R / Re);
    float facing = sqrt(max(1. - d * d / (R * R), 0.));
    vec3 P = m + v * s - w * r; // from the axis out to the surface
    mat2x3 e = acrossOf(w);
    vec3 c = rodColour(r - .5 * B.w, atan(dot(P, e[1]), dot(P, e[0])), int(A.w), R, foot, beatAt(t), t, facing);
    meet(t, cover * mix(FOG, c, neonFade(t)), cover, sum, clear);
  }
}

// the room's things (contents.ts)
vec2 roomOf(vec3 q) { return contentsOf(q); }
// the surface's facing, from four measurements at a tetrahedron's corners (each one is the whole shape, so fewer is
// quicker to run and, on Direct3D, much quicker to compile)
vec3 normalOf(vec3 q) {
  vec3 n = vec3(0);
  // a loop from a number only known as it runs (0), so Direct3D holds the whole shape once here, not four times
  for (int i = min(uFaces, 0); i < 4; i++) {
    vec3 e = vec3(((i + 3) >> 1) & 1, (i >> 1) & 1, i & 1) * 2. - 1.;
    n += e * roomOf(q + e * .0015).x;
  }
  return normalize(n);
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
  vec3 fog = uScene == NEON ? vec3(0) : vec3(.015, .02, .04);
  vec3 glow = vec3(0);
  // what the ray has gathered so far, and how much light from further on still gets through
  vec3 sum = vec3(0);
  float clear = 1.;
  float t = 0., walls = 0.;
  float room = -1.;     // walls crossed when the ray came into this room
  float exitT = -1.;    // and the ray distance where it leaves it
  bool bySkip = false;  // neon: the ray passes this room's gem by: the room is crossed in one step
  bool forceHit = false; // neon: a far gem, met whole at ray distance hitT (the slab test), not marched
  float hitS = 0.;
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
    // a new room: meet what is in it whole (meetLines)
    if (walls != room) {
      room = walls;
      float len = exitOf(q, v);
      exitT = t + len;
      gGem = length(q - v * t);
      qN = 0;
      meetLines(q, v, len, t, sum, clear, glow);
      bySkip = uScene == NEON && length(q + v * clamp(-dot(q, v), 0., len)) > GEM_SKIP;
#if SCENE == NEON && !defined(LITE)
      if (!bySkip && t > FAR_DETAIL) {
        atTime(uTime - uLag * gGem);
        hitS = gemHit(q, v, len);
        bySkip = hitS < 0.;
        forceHit = !bySkip;
      }
#endif
    }
    if (forceHit) { // on to the gem's surface
      q += v * hitS;
      t += hitS;
      bySkip = false;
    }
    if (bySkip) {
      float by = exitT - t + .002;
      if (qN > 0) by = min(by, max(qT[0] - t, 0.) + .0005); // stop where the next thing met whole is
      q += v * by;
      t += by;
      if (t > FAR_NEON) break;
      continue;
    }
    // the fractal, as it was when the light now arriving left it; only measured up close. The sponge is
    // everywhere
    float rq = length(q);
    vec2 h = vec2(uScene == FRACTAL || uScene == NEON ? rq - REACH : 1e5, 0.);
    if (forceHit) {
      h = vec2(0., 31.);
    } else if (((uScene == FRACTAL || uScene == NEON) && rq <= REACH + .05) || uScene == SPONGE) {
      atTime(uTime - uLag * (uScene == NEON ? gGem : t));
      h = contentsOf(q);
    }
    // neon: everything in it was met whole as the ray came in; stop once it has faded
    float far = uScene == NEON ? gemLight(t) * gemPulse(gGem) : exp(-t * (uScene == SPONGE ? K_SPONGE_FOG : K_FRACTAL_FOG));
    // too faint to show from here on: stop, rather than march on through copy after copy
    if (uScene != NEON && clear * far < .03) break;
    float hit = max(.003, .0008 * (1. + t));
    // id 0 is no thing, only how far it's safe to step
    if (h.x < hit && h.y > .5) {
      // the fractal's surface: solid, so the ray ends here
      vec3 base = tinted(h.y);
      vec3 colour = uScene == NEON ? vec3(.003) : base * .6;
      // shade it properly only where it will show; faint far surfaces aren't worth six more measurements
      if (uScene == NEON || clear * far > .12) { // (the gem is shaded wherever it shows: its light is already in far)
        vec3 n = uScene == NEON && t > FAR_DETAIL ? vec3(0) : normalOf(q); // (a far gem takes its facing from its face: heroSurface)
        vec3 light = normalize(vec3(.5, .8, -.35));
        float diffuse = max(dot(n, light), 0.);
        float spec = pow(max(dot(reflect(v, n), light), 0.), 32.);
        float rim = pow(1. - max(dot(n, -v), 0.), 3.);
        colour = base * (.18 + .8 * diffuse) + spec * .6 + rim * base * .5;
#if SCENE == FRACTAL
        colour = surfaceOf(h.y, q, n, v, gFoot);
#endif
#if SCENE == NEON && !defined(LITE)
        colour = heroSurface(q, n, v, beatAt(gGem), t);
#endif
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
      // the gem: opaque near, fading out with distance (so far gems are never crumbs or holes in the haze)
      // (a gem across fewer than three pixels gives way to the web)
      float seen = uScene == NEON ? gemCover(2. * HERO_SIZE / max(gFoot, 1e-9)) * (1. - smoothstep(FAR_NEON - uHalf, FAR_NEON, t)) : 1.;
      if (uScene == NEON) glow *= mix(1., .75, seen);
      drawNow(seen * mix(fog, colour, far), seen, t, sum, clear);
      if (seen < 1.) {
        // on through the gem
        q += v * .45;
        t += .45;
        bySkip = forceHit; // (a far gem was met whole: the rest of its room is empty)
        forceHit = false;
        continue;
      }
      break;
    }
    float by = h.x;
    by = max(min(by, exitT - t + .002), .001);
    if (qN > 0) by = min(by, max(qT[0] - t, 0.) + .0005); // stop where the next thing met whole is
    q += v * by;
    t += by;
    if (t > (uScene == NEON ? FAR_NEON : FAR)) break;
  }
  reach(1e9, sum, clear);
  vec3 colour = sum + clear * fog + glow;
  outColour = sceneOut(colour, clear, 1.);
}
`,Xs=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`,Z=126,Bt=4,Ws=16,Q=Bt*Ws,Ba=.25,Ua=e=>e<0||e>=Ba?0:(1-e/Ba)**2;function qo(e,t=Z){const a=(e%Q+Q)%Q,o=a%1,s=a/Q;return{bpm:t,beat:a,beatPhase:o,barPhase:a%Bt/Bt,phrasePhase:s,kick:Ua(o*60/t),tension:s**2.5,drop:a<1?Ua(o*60/t):0}}const js=.6,Qs=e=>{const t=Math.min(1,Math.max(0,(e-.3)/.65));return t*t*(3-2*t)},Ys=(e,t,a)=>Math.max(Qs(t),e-Math.max(0,a)/js),$a=(e,t)=>e!==null&&Math.floor(t/Q)>Math.floor(e/Q),Vs=e=>2*Math.PI*e/Q;function fa(e){const t=(l,h)=>l[0]*h[0]+l[1]*h[1]+l[2]*h[2],a=l=>{const h=Math.hypot(...l);return[l[0]/h,l[1]/h,l[2]/h]},o=a(e[0]),s=e.slice(1).map(a).filter(l=>Math.abs(t(l,o))<.999).sort((l,h)=>Math.abs(t(h,o))-Math.abs(t(l,o)))[0],n=t(s,o),i=a([s[0]-n*o[0],s[1]-n*o[1],s[2]-n*o[2]]);return{right:[i[1]*o[2]-i[2]*o[1],i[2]*o[0]-i[0]*o[2],i[0]*o[1]-i[1]*o[0]],up:i,ahead:o}}const Ga=1/32,Zs=.34,Js=1.5,Xa=4,ei=6,ti=()=>({time:0,beats:0,bpm:Z,locked:!1,afterBreak:!0,lastFlash:-1/0,kicked:!1,flash:!1,dropped:!1});function ai(e,t,a){e.time+=t;const o=e.beats;a.bpm!==void 0&&isFinite(a.bpm)&&((!e.locked||Math.abs(a.bpm-e.bpm)>Xa)&&(e.afterBreak=!0),(!e.locked||Math.abs(a.bpm-e.bpm)>Xa)&&(e.bpm+=(a.bpm-e.bpm)*(e.locked?1-Math.exp(-t/Js):1)),e.locked=!0),e.beats+=t*e.bpm/60,e.kicked=e.flash=e.dropped=!1,a.breakdown&&(e.afterBreak=!0);const s=.5*t*e.bpm/60;if(a.onset)if(e.afterBreak||!e.locked)a.drop?(e.dropped=!0,e.flash=e.time-e.lastFlash>=Zs,e.beats=(Math.floor(e.beats/Q)+1)*Q+s):e.beats=Math.round(e.beats-s)+s,e.kicked=!0,e.lastFlash=e.time,e.afterBreak=!1;else{const n=Math.round(e.beats-s)-(e.beats-s);e.beats+=Math.max(-Ga,Math.min(Ga,.3*n)),e.bpm+=ei*n}!a.breakdown&&!e.kicked&&Math.floor(e.beats)>Math.floor(o)&&(e.kicked=!0,e.lastFlash=e.time)}const oi=.12,Wa=1.5,ni=8,si=()=>({ear:go(),clock:ti(),feel:{bass:0,mid:0,high:0,tension:0,alive:1},sweep:0,kind:null,token:0,input:null,asked:0,error:"",lastSound:0});function Do(e,t,a,o){const s=Fn(e.ear,t,a,o);ai(e.clock,o,s);const n=e.feel,i=(m,d,p)=>d+(m-d)*Math.exp(-o/p),r=s.breakdown,l=Math.min(e.ear.time-e.ear.lastOnset,Oa),h=Math.max(0,(l-Wa)/(Oa-Wa));n.alive=i(n.alive,1-(1-oi)*h,h>0?.6:.05),n.bass=r?i(n.bass,0,.3):s.bass,n.mid=r?i(n.mid,0,.3):s.mid,n.high=r?i(n.high,0,.3):s.high;const u=ni*4*60/e.clock.bpm;n.tension=i(n.tension,r?0:Math.min(1,s.level*1.6),u/2),e.sweep+=o*2*n.mid}const ua=Rn,ii={computer:"this computer",file:"file"},ja={computer:"the music playing on this computer, no mic: in the box, pick Entire screen, click the screen, and switch on 'Also share system audio' at the bottom",file:"play a music file here, and listen to it"},Ho="this computer's sound: open in Chrome or Edge",ri=3e3,ci=1e4,li=(e,t)=>{const a=t;return a?.name==="NotAllowedError"?e==="computer"?"the browser's share box was closed or refused: click this computer again, pick Entire screen and press Share":"the browser would not play the file: click the page once, then choose it again":a?.message||String(t)};function Ko(e,t,a,o,s,n){e.input?.stop(),e.input=null;const i=++e.token;e.kind=t,e.error="",e.asked=o,s(t,a,()=>{i===e.token&&(e.input?.stop(),e.input=null,e.kind=null,e.error="it stopped: the sound it was hearing ended (sharing was stopped, or the file ended)",n())}).then(l=>{if(i!==e.token)return l.stop();e.input=l,e.lastSound=performance.now(),e.ear=go()},l=>{i===e.token&&(e.kind=null,e.error=li(t,l))}).finally(n)}function Bo(e){e.token++,e.input?.stop(),e.input=null,e.kind=null,e.error=""}function hi(e,t,a,o){e.kind!==null?Bo(e):Ko(e,ua?"computer":"file",void 0,t,a,o),o()}function fi(e,t){return e.error?e.error:e.kind&&!e.input&&t-e.asked>ci?e.kind==="computer"?"still waiting for the share box: pick Entire screen, click the screen, and switch on 'Also share system audio', then Share":"still waiting: the file box may be open, or the browser holds the sound back until you click this page":e.input&&t-e.lastSound>ri?e.kind==="computer"?"nothing is heard from this computer: share again and switch on 'Also share system audio' (pick Entire screen), and play something":"nothing is heard from the file: it is silent, or the browser holds its sound back until you click this page":""}const ui=e=>e.type.startsWith("audio/")||/\.(mp3|wav|flac|ogg|oga|m4a|aac|opus|weba)$/i.test(e.name);let Ve=null;function mi(){return new Promise(e=>{Ve||(Ve=Object.assign(document.createElement("input"),{type:"file",accept:"audio/*",hidden:!0}),document.body.append(Ve));const t=Ve;t.value="",t.onchange=()=>e(t.files?.[0]??null),t.oncancel=()=>setTimeout(()=>e(t.files?.[0]??null),400),t.click()})}const Uo=async(e,t,a)=>{if(e==="computer")return Fa({kind:"computer"},a);const o=t??await mi();if(!o)throw new Error("no file was chosen");if(!ui(o))throw new Error(`${o.name} is not a music file`);return Fa({kind:"file",file:o},a)};function di(e,t){if(!e.input)return;e.input.analyser.getByteFrequencyData(e.input.bins);let a=0;for(const o of e.input.bins)a=Math.max(a,o);a>2&&(e.lastSound=performance.now()),Do(e,e.input.bins,e.input.binHz,t)}const ma=.5,ct=.15,lt=.3,Ut=.12,me=2,pi=80*Math.PI/180,gi=.005,z=(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a],Ie=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],qe=e=>Math.hypot(e[0],e[1],e[2]),O=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],da=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],M=e=>O(e,1/(qe(e)||1)),ve=(e,t)=>M(z(e,t,-Ie(e,t)));function ht(e,t,a){const o=Math.min(1,Math.max(-1,Ie(e,t))),s=Math.acos(o);return s<1e-6?M(z(O(e,1-a),t,a)):M(z(O(e,Math.sin((1-a)*s)/Math.sin(s)),t,Math.sin(a*s)/Math.sin(s)))}const wi=(e,t)=>Math.acos(Math.min(1,Math.max(-1,Ie(M(e),M(t))))),ye=e=>{const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function P(e,t=0){let a=(Math.imul(e|0,2654435761)^Math.imul((t|0)+2135587861,2246822507))>>>0;return a=Math.imul(a^a>>>15,739982445)>>>0,a=Math.imul(a^a>>>12,695872825)>>>0,((a^a>>>15)>>>0)/4294967296}const Qa=e=>M(da(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));function pa(e,t,a){const o=qe(e.pos),s=M(e.pos),n=ve(e.up,s);return{arrive:e,r:o,a:s,m:da(n,s),n,omega:t,seed:a,corr:0,hold:1,shrink:0}}function $o(e,t){const a=Math.floor(Math.max(0,t));let o=0;for(let s=0;s<a;s++)o+=e.omega*(.4+.8*P(e.seed,s));return o+e.omega*(.4+.8*P(e.seed,a))*ye(t-a)+e.corr*ye(t/e.hold)}const vi=4;function Ee(e,t){const a=$o(e,t),o=z(O(e.a,Math.cos(a)),e.m,Math.sin(a)),s=ye(t/vi),n=ht(e.arrive.look,O(o,-1),s);return{pos:O(o,e.r*(1-e.shrink*ye(t/e.hold))),look:n,up:ve(ht(e.arrive.up,e.n,s),n)}}const ga=(e,t)=>{const a=1-t,o=[a*a*a,3*a*a*t,3*a*t*t,t*t*t];return[0,1,2].map(s=>o[0]*e[0][s]+o[1]*e[1][s]+o[2]*e[2][s]+o[3]*e[3][s])},bi=(e,t)=>{const a=1-t,o=[3*a*a,6*a*t,3*t*t];return M([0,1,2].map(s=>o[0]*(e[1][s]-e[0][s])+o[1]*(e[2][s]-e[1][s])+o[2]*(e[3][s]-e[2][s])))},xi=e=>1-(1-Math.min(1,Math.max(0,e)))**2;function Go(e,t){const a=xi(t),o=ht(e.from.look,bi(e.pts,a),ye(t));return{pos:ga(e.pts,a),look:o,up:ve(ht(e.from.up,e.upEnd,ye(t)),o)}}function yi(e,t=24){let a=1/0;for(let o=0;o<=t;o++)a=Math.min(a,qe(ga(e.pts,o/t))-ma);return a}function Ei(e,t,a=60){let o=1/0,s=1/0;for(let n=0;n<=a;n++){const i=e.gaps(ga(t.pts,n/a));o=Math.min(o,i.shape),s=Math.min(s,i.rods)}return{shape:o,rods:s}}function ki(e,t,a,o=30){let s=0,n=e(0);for(let i=1;i<=o;i++){const r=e(i/o);s=Math.max(s,wi(n.look,r.look)),n=r}return s*o*a/(60*t)}function Xo(e,t,a,o){const s=e.faces[a],n=s.dir,i=Qa(n),r=da(n,i),l=ve(t.up,n),h=[...Array(8).keys()].sort((u,m)=>P(o.seed,u*7+1)-P(o.seed,m*7+1));for(const u of h)for(const m of[.3,.2,.42,.55]){const d=u/8*2*Math.PI,p=z(O(i,Math.cos(d)),r,Math.sin(d)),g=M(z(O(n,s.half),p,m)),y=e.hit(a,g);if(y===null)continue;const v=O(g,y+gi);if(!e.through(v,a))continue;const R=z(v,t.pos,-1),We=O(z(v,t.pos),.5),b=qe(ve(We,M(R)))>.001?ve(We,M(R)):Qa(M(R)),ka=o.pass;let ce=null,Sa=O(b,o.side);const Ta=D=>{const te=qe(R)/3,j=[t.pos,z(z(t.pos,R,1/3),Sa,D),z(v,n,-te),v],V={pos:v,look:n,up:l};return{face:a,from:t,pts:j,upEnd:l,end:V,arrive:e.glue(a,V),pass:0}},gt=D=>yi(Ta(D))-ka;for(const D of[1,-1]){Sa=O(b,o.side*D);let te=0,j=gt(0);Math.abs(j)<.02&&(ce=0);for(let V=.1;ce===null&&V<=2.5;V+=.15){const Aa=gt(V);if(j*Aa<=0){let xt=te,yt=V;for(let Ma=0;Ma<14;Ma++){const Et=(xt+yt)/2;gt(Et)*j>0?xt=Et:yt=Et}ce=(xt+yt)/2}[te,j]=[V,Aa]}if(ce!==null)break}if(ce===null)continue;const Fe=Ta(ce);if(ki(D=>Go(Fe,D),me,o.bpm)>pi)continue;const wt=Ei(e,Fe);if(wt.shape<ka-.06||wt.rods<Ut+.04)continue;Fe.pass=wt.shape;const vt=pa(Fe.arrive,0,0);let bt=!0;for(let D=0;D<=40&&bt;D++){const te=-1.3+D/40*4,j=e.gaps(O(z(O(vt.a,Math.cos(te)),vt.m,Math.sin(te)),vt.r));(j.rods<Ut+.04||j.shape<lt)&&(bt=!1)}if(bt)return Fe}return null}const Wo=e=>.06+.06*e;function Si(e,t,a){const o=pa(a,Wo(0),t),s={env:e,seed:t,room:0,orbit:o,at:0,since:0,leg:null,legAt:0,chain:0,faces:[],back:-1,prefer:-1,pending:null,lastMoveAt:-1/0,pose:Ee(o,0),moves:[]};return jo(s,126,$t(0)-me),s.pose=Ee(s.orbit,0),s}const $t=e=>e<.5?8:4;function ft(e,t,a,o,s=!1){const n=e.env.faces.length,i=[...Array(n).keys()].filter(m=>s||m!==e.back);i.sort((m,d)=>P(e.seed,e.room*97+m)-P(e.seed,e.room*97+d));const l=(e.faces.length>=2&&e.faces[0]===e.faces[1]&&!s?i.filter(m=>m!==e.faces[0]):i).sort((m,d)=>+(d===e.prefer)-+(m===e.prefer)),h=ct+(lt-ct)*(.1+.8*P(e.seed+11,o)),u=P(e.seed+5,o)<.5?-1:1;for(const m of l){const d=Xo(e.env,t,m,{pass:h,side:u,bpm:a,seed:e.seed+e.room});if(d)return d}return null}function jo(e,t,a){if(e.prefer=-1,a<1)return;const o=e.orbit,s=$o(o,a),n=e.faces.length>=2&&e.faces[0]===e.faces[1],i=[...Array(e.env.faces.length).keys()].filter(m=>m!==e.back&&!(n&&m===e.faces[0])).sort((m,d)=>P(e.seed+3,e.room*97+m)-P(e.seed+3,e.room*97+d)),r=Math.floor(e.at/16),l=ct+(lt-ct)*(.1+.8*P(e.seed+11,r)),h=P(e.seed+5,r)<.5?-1:1,u=()=>{for(let m=0;m<=24;m++){const d=e.env.gaps(Ee(o,(a+1)*m/24).pos);if(d.rods<Ut+.04||d.shape<lt)return!1}return!0};for(const[m,d]of[[.1,0],[.2,0],[.2,.12],[.2,.25]]){o.shrink=d;for(const p of i){const g=O(e.env.faces[p].dir,-1),y=Ie(g,o.a),v=Ie(g,o.m);if(Math.hypot(y,v)<.35)continue;let R=Math.atan2(v,y)-s;if(R-=2*Math.PI*Math.round(R/(2*Math.PI)),!(Math.abs(R)>m*a)&&(o.corr=R,o.hold=a,!!u()&&Xo(e.env,Ee(o,a),p,{pass:l,side:h,bpm:t,seed:e.seed+e.room}))){e.prefer=p;return}}}o.corr=0,o.shrink=0}function Ti(e,t,a,o,s,n,i){e.at+=Math.max(0,t);const r=$t(n),l=Math.floor(a/16),h=Math.floor(a/r),u=s?a%64:a-h*r,m=o!==null&&h>Math.floor(o/r)&&e.at-e.lastMoveAt>r/2;s&&(e.chain=1);const d=s||m;d&&(e.pending=e.at-Math.max(0,u));const p=d||Math.floor(e.at*8)!==Math.floor((e.at-t)*8);if(e.pending!==null&&p&&(s||e.leg===null))if(e.leg===null)Ya(e,d?Math.max(0,u):0,e.at-e.pending,h,i,l)&&(e.pending=null);else{e.prefer=e.leg.face;const g=ft(e,e.pose,i,l)??ft(e,e.pose,i,l,!0);g&&(e.leg=g,e.legAt=e.at-(d?Math.max(0,u):0),e.moves.push({at:e.legAt,grid:-1,late:e.at-e.pending}),e.pending=null)}return e.leg&&e.at-e.legAt>=me&&(e.faces.unshift(e.leg.face),e.back=e.env.faces[e.leg.face].partner,e.orbit=pa(e.leg.arrive,Wo(n),e.seed+31*e.room),e.since=e.legAt+me,e.room++,e.leg=null,jo(e,i,e.chain>0&&!s?0:$t(n)-me),e.chain>0&&!s&&(e.chain--,Ya(e,0,0,h,i,l)?e.legAt=e.since:e.pending=e.since)),e.pose=e.leg?Go(e.leg,(e.at-e.legAt)/me):Ee(e.orbit,e.at-e.since),e.pose}function Ya(e,t,a,o,s,n){const i=Ee(e.orbit,e.at-e.since),r=ft(e,i,s,n)??ft(e,i,s,n,!0);return r?(e.leg=r,e.legAt=e.at-t,e.lastMoveAt=e.at,e.moves.push({at:e.legAt,grid:o,late:Math.max(0,a)}),!0):!1}const I=(e,t)=>e.reduce((a,o,s)=>a+o*t[s],0),Rt=(e,t)=>[I(e[0],t),I(e[1],t),I(e[2],t)];function Ai(e){const t=Oo(e),a=(o,s)=>e.faces.every((n,i)=>i===s||n.dist-I(n.normal,o)>=0);return{faces:e.faces.map((o,s)=>({dir:o.normal,half:o.dist,partner:s^1})),through:(o,s)=>e.faces[s].dist-I(e.faces[s].normal,o)<0&&a(o,s),hit:(o,s)=>{const n=I(e.faces[o].normal,s);return n>.05?e.faces[o].dist/n:null},gaps:o=>{let s=1/0;for(const n of t){const i=[o[0]-n.a[0],o[1]-n.a[1],o[2]-n.a[2]],r=Math.min(n.len,Math.max(0,I(i,n.w)));s=Math.min(s,Math.hypot(i[0]-n.w[0]*r,i[1]-n.w[1]*r,i[2]-n.w[2]*r))}return{shape:Math.hypot(...o)-ma,rods:s}},glue:(o,s)=>{const n=e.faces[o],i=ra(n);return{pos:Rt(i,Mi(s.pos,n.normal,-2*n.dist)),look:Rt(i,s.look),up:Rt(i,s.up)}}}}const Mi=(e,t,a)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a],Gt=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function Qo(e){const t=M(Gt(Math.abs(e[1])<.9?[0,1,0]:[1,0,0],e));return[t,Gt(e,t)]}function Yo(e,t,a){const o=Math.hypot(...e),s=M(e),[n,i]=Qo(s);return{f:H({right:[...n,0],up:[...i,0],forward:[...s,0],pos:Me},"forward",o*a,t),dir:s,b1:n,b2:i}}const _t=(e,t)=>{const[a,o,s]=[I(t,e.dir),I(t,e.b1),I(t,e.b2)];return[0,1,2,3].map(n=>a*e.f.forward[n]+o*e.f.right[n]+s*e.f.up[n])};function Vo(e,t,a,o,s){const n=Yo(e,o,s),i=_t(n,t),r=_t(n,a),l=_t(n,Gt(a,t));return{pos:n.f.pos,right:l,up:r,forward:i}}function Oi(e,t,a){const o=e.pos[3],s=t===1?Math.acos(Math.min(1,o)):Math.acosh(Math.max(1,o)),n=M([e.pos[0],e.pos[1],e.pos[2]]),[i,r]=Qo(n),l=[n[0]*at(s,t),n[1]*at(s,t),n[2]*at(s,t),-t*Zo(s,t)],h=u=>{const m=F(u,l,t);return[0,1,2].map(d=>m*n[d]+I(u.slice(0,3),i)*i[d]+I(u.slice(0,3),r)*r[d])};return{pos:Jo(n,s/a),look:h(e.forward),up:h(e.up)}}const at=Ue,Zo=ne,Jo=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function Fi(e){const t=e.k,a=e.inradius/ge,o=So(e),s=r=>Yo(r,t,a).f.pos,n=(r,l)=>{const h=F(r,l.a,t),u=F(r,l.u,t),m=t===1?Math.atan2(u,h):Math.atanh(Math.max(-.999999,Math.min(.999999,u/-h))),d=Math.min(l.hi,Math.max(l.lo,m)),p=[0,1,2,3].map(g=>at(d,t)*l.a[g]+Zo(d,t)*l.u[g]);return Pe(r,p,t)/a},i=r=>M([-e.faces[r].normal[0],-e.faces[r].normal[1],-e.faces[r].normal[2]]);return{faces:e.faces.map((r,l)=>({dir:i(l),half:ge,partner:r.partner})),through:(r,l)=>{const h=s(r);return e.faces.every((u,m)=>m===l?F(h,u.normal,t)<0:F(h,u.normal,t)>=0)},hit:(r,l)=>{const h=e.faces[r].normal,u=p=>F(s(Jo(l,p)),h,t);let m=0,d=6*ge;if(u(d)>=0)return null;for(let p=0;p<40;p++){const g=(m+d)/2;u(g)>=0?m=g:d=g}return m},gaps:r=>{const l=s(r),h=Eo(e,l),u=G(h,l);let m=1/0;for(const d of o)m=Math.min(m,n(u,d));return{shape:Pe(Me,u,t)/a-ma,rods:m}},glue:(r,l)=>{const h=Vo(l.pos,l.look,l.up,t,a),u=e.faces[r].glue,m={pos:G(u,h.pos),right:G(u,h.right),up:G(u,h.up),forward:G(u,h.forward)};return Oi(Ge(m,t),t,a)}}}const Xt=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]],Wt=e=>e.findIndex(t=>Math.abs(t)>.5),Ri=e=>{let t=Xt[0];for(const a of Xt)a[0]*e[0]+a[1]*e[1]+a[2]*e[2]>t[0]*e[0]+t[1]*e[1]+t[2]*e[2]&&(t=a);return t};function _i(e,t){if(t<.5)return e;const a=Xt.filter(n=>Wt(n)!==Wt(e)),o=a.map(n=>n[1]!==0?.5:1);let s=(t-.5)/.5*o.reduce((n,i)=>n+i,0);for(const[n,i]of o.entries())if((s-=i)<=0)return a[n];return a[a.length-1]}function Li(e,t,a,o,s,n){const i=Wt(t),r=t[i],l=1-Math.exp(-1.5*s),h=e.map((d,p)=>p===i?d:d+(a*Math.round(d/a)-d)*l),u=h[i]*r;let m=a*Math.ceil(u/a+1e-6)-u;return m<1e-6&&(m=a),o<m?(h[i]+=r*o,{pos:h,dir:t,crossed:!1}):(h[i]+=r*m,{pos:h,dir:_i(t,n()),crossed:!0})}const Va=9e4,Lt=4e3;function en(e,t){const a=e.message.trim()||"no log",o=a.length>Lt?`${a.slice(0,Lt)}
… (${a.length-Lt} more characters)`:a;return`Space couldn't build its lights on this device (${t}).

${o}`}const Ni="position:fixed;left:8px;right:8px;top:48px;max-height:70vh;overflow:auto;margin:0;padding:12px;z-index:10;font:12px/1.4 monospace;white-space:pre-wrap;word-break:break-word;color:#fdd;background:#300c;border:1px solid #c66;border-radius:6px;user-select:text";function tn(e,t,a){a.texts.has(t)||(a.texts.add(t),a.box||(a.box=e.createElement("pre"),a.box.style.cssText=Ni,e.body.append(a.box)),a.box.textContent=[...a.texts].join(`

`))}const k=document.querySelector("#space"),de=document.querySelector("#panel"),Ne=document.querySelector("#knobs"),f=k.getContext("webgl2",{antialias:!1});if(!f)throw new Error("WebGL2 is not available");const ke=f.getExtension("KHR_parallel_shader_compile"),zi=ke?ke.COMPLETION_STATUS_KHR:0,ut=new URLSearchParams(location.search).has("bench"),pe=[];let De=0;const an={texts:new Set},on=()=>{const e=f.getExtension("WEBGL_debug_renderer_info");return String(f.getParameter(e?e.UNMASKED_RENDERER_WEBGL:f.RENDERER))},Ci=e=>{tn(document,en(e,on()),an),setTimeout(()=>{throw e})};function nn(e,t=0){const a=f.createProgram(),o=[f.VERTEX_SHADER,f.FRAGMENT_SHADER].map(h=>f.createShader(h));let s="waiting",n=0;const i=()=>{[Xs,e].forEach((h,u)=>{f.shaderSource(o[u],h),f.compileShader(o[u]),f.attachShader(a,o[u])}),f.linkProgram(a),s="building",n=performance.now(),De++};ke||ut?i():pe.push({order:t,issue:i});const r=()=>{De++,f.getProgramParameter(a,f.LINK_STATUS)?s="ready":(s="failed",Ci(new Error(`${f.getProgramInfoLog(a)??"link failed"}
${o.map(h=>f.getShaderInfoLog(h)).join(`
`)}`)))},l={program:a,order:t,u:h=>f.getUniformLocation(a,h),ready:()=>(s==="building"&&(!ke||ut||f.getProgramParameter(a,zi))&&r(),s==="building"&&performance.now()-n>Va&&tn(document,en(new Error(`a shader has been building for over ${Va/1e3} s and the driver has not said it is done`),on()),an),s==="ready")};return sn.set(l,()=>s),l}const sn=new Map;let Za=0;const ot=!ke&&!ut,Pi=()=>{const e=pe.reduce((t,a)=>a.order<t.order?a:t,pe[0]);e&&(ot&&++Za<4||(Za=0,pe.splice(pe.indexOf(e),1)[0].issue()))};{const e=new URLSearchParams(location.search),t=e.get("bench");t!==null&&addEventListener("error",a=>{const o={label:`${e.get("label")??""}-error`,error:String(a.error?.message??a.message)};fetch(`http://localhost:${t}/`,{method:"POST",body:JSON.stringify(o)})})}const pt=f.getExtension("EXT_color_buffer_float")!==null&&!new URLSearchParams(location.search).has("ldr"),He=new Map,jt={lite:0,sponge:1,neon:2,fractal:4},Ii={flat:Gs,curved:As};function ue(e,t,a=!1,o=""){const s=`${e} ${t}${a?" lite":""}${o?` ${o}`:""}`;let n=He.get(s);if(!n){const i=a?jt.lite:jt[q[t].id]??3;n=Object.assign(nn(Ts(Ii[e],t,pt,a,o),i),{fragment:s}),He.set(s,n)}return n}const rn=()=>c.choice.space?"curved":"flat",qi=q.findIndex(e=>e.id==="neon"),Ja=new URLSearchParams(location.search).get("frame"),Qt=new URLSearchParams(location.search).get("level"),Di=ps(f,e=>nn(e,-1),pt,Ja===null?null:Number(Ja)),A={texture:f.createTexture(),frame:f.createFramebuffer(),width:0,height:0};function eo(e,t){if(e===A.width&&t===A.height)return;Object.assign(A,{width:e,height:t}),f.bindTexture(f.TEXTURE_2D,A.texture);const[a,o]=pt?[f.RGBA16F,f.HALF_FLOAT]:[f.RGBA8,f.UNSIGNED_BYTE];f.texImage2D(f.TEXTURE_2D,0,a,e,t,0,f.RGBA,o,null),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.bindFramebuffer(f.FRAMEBUFFER,A.frame),f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,A.texture,0),f.bindFramebuffer(f.FRAMEBUFFER,null)}const Nt=e=>jn.find(t=>t.id===e),Se=[{key:"1",name:"Poincaré dodecahedral space (the Poincaré homology sphere) · spherical, 120 rooms",space:Nt("poincare"),fog:.3,reach:6},{key:"2",name:"Seifert–Weber space · hyperbolic, a 3/10 turn",space:Nt("seifert-weber"),fog:.18,reach:4},{key:"3",name:"Rhombic dodecahedral space · flat",flat:To,reach:9},{key:"4",name:"Third-turn space · flat, a hexagonal prism, floor to ceiling with a third turn",flat:ts,reach:2},{key:"5",name:"Half-turn space · flat, a cube, floor to ceiling with a half turn",flat:es,reach:2},{key:"6",name:"Mirrored dodecahedron · hyperbolic, every wall a mirror",space:Nt("mirrored"),fog:.22,reach:4},{key:"7",name:"Truncated octahedral space · flat",flat:Vn,reach:3}],Hi=[0,1/256,1/128,1/64,1/27],Ki=[0,1/48,1/24,1/12,1/6],cn=e=>(e%we+we)%we,E=new URLSearchParams(location.search),wa=E.get("bench");function ln(){return{pos:[.9,.35,-.9],yaw:-.5,pitch:-.12}}const c={choice:Se.find(e=>e.key===E.get("space"))??Se[1],scene:Math.max(0,q.findIndex(e=>e.id===E.get("contents"))),cam:ln(),frame:sa,hideHere:E.get("away")!==null,fly:E.get("still")===null,hands:!1,roll:0,beats:Number(E.get("beat")??0),show:qo(Number(E.get("beat")??0)),apart:0,gemPrev:oa(W[0]),rodPrev:xo(W[0]),palPrev:bo(W[0]),palFade:1,rigA:0,scale:1,sharp:null,laps:Math.min(2,Math.max(1,Number(E.get("laps")??((E.get("contents")??"neon")==="neon"?1:2))||2)),knobs:hn(wo()),wander:E.get("wander")!==null,clock:0,walker:null,walkFor:"",walk:null,stats:E.get("stats")!==null,shown:E.get("clean")===null};function hn(e){for(const[t,a]of E){const o=t.startsWith("k.")?S.findIndex(s=>s.id===t.slice(2)):-1;o>=0&&Number.isFinite(Number(a))&&(e[o].set=e[o].now=Be(S[o],Number(a)))}return e}function va(){const e=c.choice.space;if(!e)return;let t=ia(sa,-.5,-.12);t=H(t,"forward",-e.inradius*.85,e.k),t=H(t,"up",e.inradius*.2,e.k),c.frame=Ge(t,e.k)}va();q[c.scene].id==="sponge"&&(c.cam.pos=[0,0,0],c.frame=sa);const zt=()=>Math.min(window.devicePixelRatio,2),fn=()=>{c.sharp??=Ks(Qt===null?Bs(k.clientWidth*k.clientHeight*zt()**2,c.scale):Number(Qt)),k.width=Math.round(k.clientWidth*zt()),k.height=Math.round(k.clientHeight*zt());const e=Math.min(1,c.sharp.level);wa!==null?eo(Kt.width,Kt.height):eo(Math.max(1,Math.round(k.width*e)),Math.max(1,Math.round(k.height*e)))};new ResizeObserver(fn).observe(k);const C=e=>dt(S[K(e)],c.knobs[K(e)].now),un=()=>C("lag"),Bi=()=>C("hueShift");let Ui=0;function to(e,t){const a=K(e),o=dt(S[a],c.knobs[a].set),s=t.find(n=>n>o+1e-6)??t[0];c.knobs[a].set=Be(S[a],s),ba()}let re=Math.max(0,W.indexOf(E.get("palette")??"")),Re=null;const $i=10,Gi=e=>{const t=Math.min(1,e%16/2);return Math.floor(e/16)+t*t*(3-2*t)},mn=()=>dn((re+1)%W.length);function dn(e){c.palPrev=xa(),c.gemPrev=yn(),c.rodPrev=xn(),re=e,se.value=String(e),c.palFade=0}const Xe=()=>q[c.scene].id==="neon";function Xi(e,t=!1){const a=e?Nn.find(o=>o.name==="rig").values:Object.fromEntries(Fo.map(o=>[o,S[K(o)].init]));for(const[o,s]of Object.entries(a)){const n=K(o);E.has(`k.${o}`)||(c.knobs[n].set=Be(S[n],s),t&&(c.knobs[n].now=c.knobs[n].set))}}const Wi=()=>Xe()?_n.map(e=>e==="palette"?null:{k:S[K(e)],i:K(e)}):S.map((e,t)=>({k:e,i:t})).filter(({k:e})=>e.scene==="all"||e.scene===q[c.scene].id),Yt=new Map;function pn(){Ne.replaceChildren(),Yt.clear();const e=document.createElement("b");e.textContent="knobs",Ne.append(e);for(const t of Wi()){if(t===null){Ne.append(ji());continue}const{k:a,i:o}=t,s=document.createElement("label"),n=document.createElement("span");n.textContent=a.name;const i=document.createElement("input");Object.assign(i,{type:"range",min:"0",max:"1",step:"0.001"}),i.value=String(c.knobs[o].set),i.addEventListener("input",()=>c.knobs[o].set=Number(i.value)),i.addEventListener("change",()=>i.blur());const r=document.createElement("i");s.append(n,i,r),Ne.append(s),Yt.set(o,{input:i,value:r,name:n})}ba()}const se=document.createElement("select");se.append(...W.map((e,t)=>Object.assign(document.createElement("option"),{value:String(t),textContent:e})));se.addEventListener("change",()=>{dn(Number(se.value)),se.blur()});function ji(){const e=document.createElement("label"),t=document.createElement("span");return t.textContent="palette",se.value=String(re),e.append(t,se),e}function ba(){Ne.hidden=!c.shown;for(const[e,{input:t,value:a,name:o}]of Yt){S[e].id==="speed"&&(o.textContent=N()?"music":S[e].name),document.activeElement!==t&&(t.value=String(c.knobs[e].set));const s=dt(S[e],c.knobs[e].now);a.textContent=Math.abs(s)<.1&&s!==0?s.toFixed(3):s.toFixed(2)}}const w=si(),Qi=Number(E.get("lead")??0)||0;let gn=!1,Vt=!1;const N=()=>w.input!==null||gn,J=()=>Math.min(2,Math.sqrt(C("speed"))),nt=document.querySelector("#listen");let ao="",Zt=[];function Te(e=!1){nt.hidden=!c.shown;const t=fi(w,performance.now()),a=`${ua?`<button data-act="computer" title="${ja.computer}">🖥 this computer</button>`:`<span class="dim">${Ho}</span>`} <button data-act="file" title="${ja.file}">📁 file</button>`,s=`${w.input?`<span title="${w.input.label}">♪ ${w.input.label}</span> <button data-act="stop">stop</button>`:w.kind?`asking for ${ii[w.kind]}… <button data-act="stop">stop</button> · ${a}`:a}<div class="meter" title="level, bass, mids, highs and the kick">${["lvl","bass","mid","high","kick"].map(n=>`<span><i></i><b>${n}</b></span>`).join("")}</div><div class="note">${t}</div>`;s===ao&&!e||(ao=s,nt.innerHTML=s,Zt=[...nt.querySelectorAll(".meter i")])}const Yi=()=>{const e=w.ear.heard;return w.input?[e.level,e.bass,e.mid,e.high,e.kick]:[0,0,0,0,0]};function wn(e,t){Ko(w,e,t,performance.now(),Uo,()=>(Te(),Y())),Te(),Y()}nt.addEventListener("click",e=>{const t=e.target.closest("button")?.dataset.act;t==="stop"?Bo(w):(t==="computer"||t==="file")&&wn(t),e.target.closest("button")?.blur(),Te(),Y()});addEventListener("dragover",e=>e.preventDefault());addEventListener("drop",e=>{e.preventDefault();const t=e.dataTransfer?.files[0];t&&wn("file",t)});const vn=[];let oo=!1,no=!1;function bn(){const e=o=>vn.push([performance.now(),o,window.__audio?.currentTime??-1]),t=w.ear.heard;t.onset&&e("k"),w.clock.kicked&&e("b"),t.breakdown&&!oo&&e("B"),w.clock.dropped&&e("D"),w.clock.flash&&e("F"),oo=t.breakdown;const a=w.feel.alive<.5;a!==no&&e(a?"d":"u"),no=a,w.clock.flash&&(Vt=!0)}Object.assign(window,{musicTrace:()=>vn});Object.assign(window,{feedMusic:(e,t,a)=>{gn=!0,Do(w,Uint8Array.from(e),t,a),bn()}});const x=new Set;addEventListener("keydown",e=>{const t=e.key.toLowerCase(),a=Se.find(o=>o.key===t);if(a){const o=c.choice.space;c.choice=a,a.space&&a.space!==o&&va()}else t==="t"?to("lag",Hi):t==="u"?to("hueShift",Ki):t==="f"?(c.fly=!c.fly,c.hands=!1):t==="n"?mn():t==="i"?(hi(w,performance.now(),Uo,()=>(Te(),Y())),Te()):t==="h"?c.shown=!c.shown:t==="enter"?document.fullscreenElement?document.exitFullscreen():document.body.requestFullscreen():(x.add(t===" "?"space":t),c.hands=!0);Y()});addEventListener("keyup",e=>x.delete(e.key===" "?"space":e.key.toLowerCase()));addEventListener("blur",()=>x.clear());function Vi(e,t){c.choice.space?c.frame=ia(c.frame,e,t):(c.cam.yaw+=e,c.cam.pitch=Math.max(-1.5,Math.min(1.5,c.cam.pitch+t)))}let Oe=!1;k.addEventListener("pointerdown",e=>{Oe=!0,c.hands=!0,k.setPointerCapture(e.pointerId)});k.addEventListener("pointerup",()=>Oe=!1);k.addEventListener("pointermove",e=>{Oe&&Vi(e.movementX*.004,-e.movementY*.004)});function Y(){de.hidden=!c.shown,de.innerHTML=`<b>${c.choice.name}</b><br>
    1 to 7 change the room · I listen to this computer or the file box, and stop · N next palette${Xe()?` (${W[re]})`:""} · T time shift · U hue shift<br>
    ${ua?"this computer's sound: in the box, pick Entire screen, click the screen, and switch on 'Also share system audio' at the bottom<br>":`${Ho}<br>`}
    drag to look · W A S D move · F ${c.fly?"stop drifting":"drift"} · H hide this · Enter full screen${Zi()}`}const L={frames:0,gpu:0,gpuFrames:0,since:0,text:""};function Zi(){return c.stats?`<br>${L.text}`:""}function Ji(e,t){L.frames++;for(const s of t)L.gpu+=s,L.gpuFrames++;if(e-L.since<.5)return;const a=L.frames/(e-L.since),o=L.gpuFrames?`${(L.gpu/L.gpuFrames*1e3).toFixed(1)} ms`:"not known here";L.text=`${a.toFixed(0)} frames a second · GPU ${o} a frame · drawing ${A.width}×${A.height}, shown at ${k.width}×${k.height}`,Object.assign(L,{frames:0,gpu:0,gpuFrames:0,since:e}),c.stats&&Y()}Y();let $=[0,0,1];const er=()=>q[c.scene].id==="sponge";function tr(e,t){const a=c.cam,o=Jt(c.choice.flat).cell,s=Li(a.pos,$,o,.5*C("speed")*e,e,Math.random);if(a.pos=s.pos,$=s.dir,!Oe){const i=($[1]===0?Math.atan2($[0],$[2]):a.yaw)+Math.sin(t*.13)*.45,r=Math.atan2(Math.sin(i-a.yaw),Math.cos(i-a.yaw)),l=1-Math.exp(-1.2*e);a.yaw+=r*l,a.pitch+=($[1]*1.25+Math.sin(t*.09)*.25-a.pitch)*l}}function ar(e,t){const a=c.cam;Ae()?sr():c.roll=0;const o=c.fly&&x.size===0&&er(),s=c.fly&&x.size===0&&!Ae();o?tr(e,t):s&&!Oe&&(a.yaw+=Math.sin(t*.11)*.12*e,a.pitch+=(Math.sin(t*.07)*.35-a.pitch)*.2*e);const{right:n,forward:i}=la(a),r=1.4*e,l=(m,d)=>m.forEach((p,g)=>a.pos[g]+=p*d);(x.has("w")||x.has("arrowup"))&&l(i,r),(x.has("s")||x.has("arrowdown"))&&l(i,-r),(x.has("d")||x.has("arrowright"))&&l(n,r),(x.has("a")||x.has("arrowleft"))&&l(n,-r),x.has("space")&&l([0,1,0],r),x.has("shift")&&l([0,1,0],-r),s&&!o&&l(i,.45*e);const h=is(c.choice.flat,a.pos);a.pos=h.pos;const u=rs(h.turn);if(a.yaw+=u,u&&$[1]===0){const m=Math.atan2($[0],$[2])+u;$=Ri([Math.sin(m),0,Math.cos(m)])}}const Ae=()=>c.fly&&!c.hands&&Xe(),or=()=>{const e=`${c.choice.key}/${c.scene}`;if(c.walker&&c.walkFor===e)return c.walker;const t=c.choice,a=t.space?Fi(t.space):Ai(t.flat),o=a.faces[0],s={pos:[-o.dir[0]*1.45,-o.dir[1]*1.45+.3,-o.dir[2]*1.45],look:o.dir,up:[0,1,0]};return c.walkFor=e,c.walker=Si(a,1+Math.floor(Math.random()*1e6),s),c.walker};function nr(e){const t=c.walk;return c.rigA=-1,c.roll=0,ko(e,Ge(Vo(t.pos,t.look,t.up,e.k,e.inradius/ge),e.k))}function sr(){const e=c.walk;c.rigA=-1,c.cam.pos=[...e.pos],c.cam.yaw=Math.atan2(e.look[0],e.look[2]),c.cam.pitch=Math.asin(e.look[1]);const{right:t,up:a}=la(c.cam),o=(s,n)=>s[0]*n[0]+s[1]*n[1]+s[2]*n[2];c.roll=Math.atan2(-o(e.up,t),o(e.up,a))}const xa=()=>{const e=bo(W[re]);return c.palPrev.map((t,a)=>t+(e[a]-t)*c.palFade)},xn=()=>c.rodPrev+(xo(W[re])-c.rodPrev)*c.palFade,yn=()=>c.gemPrev+(oa(W[re])-c.gemPrev)*c.palFade,ir=()=>xa().slice(0,3);let ya=null;function rr(e,t,a,o){const s=fa(o.axes),n={right:[...s.right,0],up:[...s.up,0],forward:[...s.ahead,0],pos:Me},i=Ae()&&c.rigA>=0&&c.rigA<e.inradius?H(n,"forward",2*e.inradius,e.k):n,r=(h,u)=>F(h,u,e.k),l=[a.right,a.up,t.forward];ya={c:l.map(h=>r(i.pos,h)),m:[i.right,i.up,i.forward].flatMap(h=>l.map(u=>r(h,u))),dist:Pe(i.pos,t.pos,e.k)/(e.inradius/Math.SQRT2)}}function cr(e,t,a,o){const s=fa(a.axes),n=Ae()&&c.rigA>=0?s.ahead.map(h=>h*2*a.halves[0]):[0,0,0],i=(h,u)=>h[0]*u[0]+h[1]*u[1]+h[2]*u[2],r=[t.right,t.up,e.forward],l=n.map((h,u)=>h-o[u]);ya={c:r.map(h=>i(l,h)),m:[s.right,s.up,s.ahead].flatMap(h=>r.map(u=>i(h,u))),dist:Math.hypot(...l)}}const En=(e,t)=>{const a=Math.cos(c.roll),o=Math.sin(c.roll);return{right:e.map((s,n)=>s*a+t[n]*o),up:t.map((s,n)=>s*a-e[n]*o)}};function lr(e,t,a){if(Ae()){c.frame=nr(e);return}c.roll=0;let o=c.frame;const s=e.inradius/Math.SQRT2;c.fly&&x.size===0&&!Oe&&(o=ia(o,Math.sin(a*.11)*.12*t,Math.sin(a*.07)*.06*t));const n=1.4*s*t;(x.has("w")||x.has("arrowup"))&&(o=H(o,"forward",n,e.k)),(x.has("s")||x.has("arrowdown"))&&(o=H(o,"forward",-n,e.k)),(x.has("d")||x.has("arrowright"))&&(o=H(o,"right",n,e.k)),(x.has("a")||x.has("arrowleft"))&&(o=H(o,"right",-n,e.k)),x.has("space")&&(o=H(o,"up",n,e.k)),x.has("shift")&&(o=H(o,"up",-n,e.k)),c.fly&&x.size===0&&(o=H(o,"forward",.45*s*t,e.k)),c.frame=ko(e,Ge(o,e.k))}function kn(e,t){f.uniform1f(e("uHideHere"),c.hideHere?1:0),f.uniform1f(e("uLevel"),A.width/k.width),f.uniform1f(e("uLag"),un()*we/Dt),f.uniform1f(e("uHue"),Bi()/Dt),f.uniform1fv(e("uKnob"),In(c.knobs));const a=fa(t.axes);f.uniformMatrix3fv(e("uRig"),!1,[...a.right,...a.up,...a.ahead]);const o=xa();f.uniform3fv(e("uPal"),o),f.uniform1f(e("uPalPhase"),(c.beats+$i*Gi(c.beats))/Dn),f.uniform1f(e("uGemPos"),yn()),f.uniform1f(e("uRodPos"),xn()),f.uniform3f(e("uShow"),c.show.beat,c.show.bpm,c.show.tension),f.uniform1f(e("uApart"),c.apart);const s=N()?Math.min(1,J()):0,n=w.feel;f.uniform3f(e("uHear"),Math.min(1,n.bass*J())*s,Math.min(1,n.high*J())*s,1-(1-n.alive)*s),f.uniform4fv(e("uAxis"),t.axes.flatMap((i,r)=>[...i,t.halves[r]])),f.uniform1fv(e("uScrew"),t.screws),f.uniform1f(e("uMirror"),t.mirrored?1:0),f.uniform1f(e("uSpongeCell"),t.cell)}const so=new Map,Jt=e=>so.get(e)??so.set(e,No(e)).get(e),io=new Map;function hr(e){let t=io.get(e);if(!t){const a=Oo(e).filter(o=>o.axis>=0);t={a:a.flatMap(o=>[...o.a,o.axis]),b:a.flatMap(o=>[...o.w,o.len]),n:a.length},io.set(e,t)}return t}const ro=new Map,co=e=>ro.get(e)??ro.set(e,Es(e)).get(e);function fr({program:e,u:t}){f.useProgram(e);const a=la(c.cam);f.uniform2f(t("uRes"),A.width,A.height),f.uniform3fv(t("uPos"),c.cam.pos);const o=En(a.right,a.up);f.uniformMatrix3fv(t("uView"),!1,[...o.right,...o.up,...a.forward]),cr(a,o,Jt(c.choice.flat),c.cam.pos),f.uniform1f(t("uTime"),cn(c.clock));const s=c.choice.flat,n=Math.min(...s.faces.map(r=>r.dist));f.uniform1f(t("uReach"),(c.choice.reach+.5)*2*n),f.uniform1f(t("uHalf"),n),f.uniform1i(t("uFaces"),Math.min(s.faces.length,Io)),f.uniform4fv(t("uFace"),s.faces.flatMap(r=>[...r.normal,r.dist]));const i=hr(s);f.uniform4fv(t("uSegA"),i.a),f.uniform4fv(t("uSegB"),i.b),f.uniform1i(t("uSegs"),i.n),f.uniformMatrix3fv(t("uTurn"),!1,s.faces.flatMap(r=>{const l=ra(r);return[0,1,2].flatMap(h=>[l[0][h],l[1][h],l[2][h]])})),f.uniform1f(t("uTurned"),s.faces.some(r=>r.screw)?1:0),kn(t,Jt(s))}function ur(e,{program:t,u:a}){f.useProgram(t);const o=c.frame;f.uniform2f(a("uRes"),A.width,A.height);const s=En(o.right,o.up);f.uniformMatrix4fv(a("uCam"),!1,[...s.right,...s.up,...o.forward,...o.pos]),rr(e,o,s,co(e)),f.uniform1f(a("uTime"),cn(c.clock)),f.uniform1f(a("uK"),e.k),f.uniform1f(a("uSize"),e.inradius/Math.SQRT2);const n=e.k>0?c.laps:1;f.uniform1f(a("uFog"),(c.choice.fog??.25)/n);const i=2*e.inradius;f.uniform1f(a("uFar"),Math.min(e.k>0?Yn(e)/2*n:9,(c.choice.reach+.5)*i)),f.uniform1f(a("uHalf"),e.inradius),f.uniform1i(a("uFaces"),Math.min(e.faces.length,tt)),f.uniform4fv(a("uNormal"),e.faces.flatMap(l=>l.normal)),f.uniformMatrix4fv(a("uGlue"),!1,e.faces.flatMap(l=>l.glue));const r=mr(e);f.uniform4fv(a("uLineA"),r.a),f.uniform4fv(a("uLineU"),r.u),f.uniform4fv(a("uLineR"),r.r),f.uniform3fv(a("uLineMap0"),r.map0),f.uniform3fv(a("uLineMap1"),r.map1),f.uniform1i(a("uLines"),r.n),kn(a,co(e))}const lo=new Map;function mr(e){let t=lo.get(e);if(!t){const a=So(e).filter(n=>n.axis>=0),o=e.inradius/Math.SQRT2,s=(n,i)=>{const r=[0,1,2,3].map(u=>Ue(i,e.k)*n.a[u]+ne(i,e.k)*n.u[u]),l=Pe(r,Me,e.k)/o,h=Math.hypot(r[0],r[1],r[2]);return h>1e-12?[r[0],r[1],r[2]].map(u=>u/h*l):[0,0,0]};t={a:a.flatMap(n=>n.a),u:a.flatMap(n=>n.u),r:a.flatMap(n=>[n.lo,n.hi,n.axis,0]),map0:a.flatMap(n=>s(n,n.lo)),map1:a.flatMap(n=>s(n,n.hi)),n:a.length},lo.set(e,t)}return t}const Ze=Ms(f);let Ct=performance.now();const ho=E.get("scenes")?.split(","),fo=E.get("spaces")?.split(","),Pt=Os(Se.map(e=>e.key),q.length).filter(e=>(!ho||ho.includes(q[e.scene].id))&&(!fo||fo.includes(e.space)));let _e=null;function uo(e){c.choice=Se.find(t=>t.key===e.space),c.scene=e.scene,c.cam=ln(),va(),c.knobs=hn(wo()),Object.assign(c,{fly:!1,hideHere:!1,wander:!1,clock:0,hands:!1}),pn(),Y()}function dr(e,t){if(!_e){_e=Rs(e),uo(Pt[0]);return}const a=_s(_e,Pt,e,t,o=>({name:Se.find(s=>s.key===o.space).name,sceneId:q[o.scene].id}));a==="start"&&uo(Pt[_e.run]),a==="done"&&pr(_e)}async function pr(e){const t=f.getExtension("WEBGL_debug_renderer_info"),a=String(f.getParameter(t?t.UNMASKED_RENDERER_WEBGL:f.RENDERER)),o={label:E.get("label")??"",renderer:a,size:Kt,at:new Date().toISOString(),results:e.results};de.hidden=!1,de.innerHTML=`<b>bench done</b> · ${a}<br>${e.results.map(s=>`${s.space} ${s.sceneId}: ${s.gpuMs.toFixed(1)} ms`).join(" · ")}`;try{await fetch(`http://localhost:${wa}/`,{method:"POST",body:JSON.stringify(o)}),de.innerHTML+="<br>sent"}catch(s){de.innerHTML+=`<br>not sent: ${String(s)}`}}Object.assign(window,{setKnob:(e,t)=>c.knobs[K(e)].set=Be(S[K(e)],t)});Object.assign(window,{setBeats:e=>c.beats=e});const ea=E.get("wall")!==null,gr=ea?Ns:Ls,mt=new Set,st={texture:f.createTexture(),frame:f.createFramebuffer()};{f.bindTexture(f.TEXTURE_2D,st.texture);const[e,t]=pt?[f.RGBA16F,f.HALF_FLOAT]:[f.RGBA8,f.UNSIGNED_BYTE];f.texImage2D(f.TEXTURE_2D,0,e,4,4,0,f.RGBA,t,null),f.bindFramebuffer(f.FRAMEBUFFER,st.frame),f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,st.texture,0),f.bindFramebuffer(f.FRAMEBUFFER,null)}const Je=e=>e.ready()&&mt.has(e);function wr(e){for(const t of[e,...He.values()])if(!(mt.has(t)||!t.ready())){f.bindFramebuffer(f.FRAMEBUFFER,st.frame),f.viewport(0,0,4,4),f.useProgram(t.program),f.drawArrays(f.TRIANGLES,0,3),mt.add(t),De++;return}}let Le=null,Sn=1/0,ta=!1;const Ea=500;let oe=-1/0;const vr=e=>{const t=(e-oe)/Ea;return t>=1&&(oe=-1/0),t>=1?1:Math.abs(2*t-1)},br=(e,t)=>{const a=oe===-1/0?1:vr(t);if(ta||e&&e.order===jt.lite)return a;const o=Math.min(1,Math.max(0,(t-Sn)/Ea));return o>=1&&(ta=!0),Math.min(o,a)};let Tn=!1;function xr(){Tn=!0;const t=rn()==="flat"?"curved":"flat";ue(t,c.scene)}const Ke=document.createElement("div"),An="position:fixed;right:14px;bottom:12px;font:12px sans-serif;color:#8cf;opacity:.8;pointer-events:none",yr="position:fixed;inset:0;display:grid;place-items:center;font:20px sans-serif;color:#8cf;background:#04050a;pointer-events:none";Ke.style.cssText=An;Ke.textContent="building the lights…";document.body.append(Ke);let fe="",mo=-1;const Er=()=>C("architecture")>.5?"city":C("ball")>.001||C("ngon")>.001?"shapes":"",kr=()=>["architecture","ball","ngon"].flatMap(e=>c.knobs[K(e)].set>.05?[e==="architecture"?"city":"shapes"]:[]);function Sr(e){const t=rn(),a=q[c.scene].id==="fractal",o=a?Er():"";if(mo!==c.scene&&(mo=c.scene,fe=o,oe=-1/0),a)for(const u of kr())ue(t,c.scene,!1,u);if(a&&o!==fe){const u=ue(t,c.scene,!1,o);Je(u)&&(Je(ue(t,c.scene,!1,fe))?(oe===-1/0&&(oe=e),e-oe>=Ea/2&&(fe=o)):fe=o)}const s=ue(t,c.scene,!1,a?fe:""),n=Le===null&&!ot?ue(t,qi,!0):null;wr(s);let i=null;if(Je(s)){if(Le===null){const u=(1-c.beats%1)%1*(6e4/Z);Sn=e+u}Le=i=s,!Tn&&!ut&&ke&&xr()}else n&&Je(n)&&(i=n);const r=!i&&Le!==null,l=ot&&Le===null,h=ot&&!i&&(pe.length>0||[...He.values()].some(u=>!u.ready()));return Ke.style.cssText=l?yr:An,Ke.style.display=l||(r||h)&&!E.has("clean")?"block":"none",i}Object.assign(window,{spaceInfo:()=>({canvas:[k.width,k.height],picture:[A.width,A.height],sharp:c.sharp?.level??null,contextLost:f.isContextLost(),revealed:ta,programs:[...He.entries()].map(([e,t])=>[e,sn.get(t)?.(),mt.has(t)])})});let po=0,It=0;requestAnimationFrame(function e(t){if(ea&&t-Ct<1e3/Da-4){requestAnimationFrame(e);return}const a=Math.min(.1,(t-Ct)/1e3);Ct=t;const o=t/1e3;if(Pn(c.knobs,a,o,c.wander),w.input&&(di(w,a),bn()),Te(),Yi().forEach((u,m)=>Zt[m]&&(Zt[m].style.transform=`scaleY(${Math.max(.04,u)})`)),c.clock+=a*(N()?w.clock.bpm/Z:C("speed")),N()?c.beats=w.clock.beats+Qi*w.clock.bpm/60:E.has("beat")||(c.beats+=a*Z*C("speed")/60),c.show=qo(c.beats,N()?w.clock.bpm:Z),N()){const u=Math.min(1,J());c.show.tension=Math.min(1,c.show.tension*(1-u)+w.feel.tension*u),c.show.kick*=1-(1-w.feel.alive)*u,c.show.drop*=1-(1-w.feel.alive)*u}const s=Re===null?0:c.beats-Re,n=Re;c.apart=Ys(c.apart,c.show.tension,s),$a(Re,c.beats)&&mn(),c.palFade=Math.min(1,c.palFade+Math.max(0,s)/4),Re=c.beats,(c.wander||++Ui%10===0)&&ba();const i=Ze.done();if(De!==po&&([po,It]=[De,2]),Ji(o,i),wa!==null)dr(o,i);else if(c.sharp&&Qt===null){const u=c.sharp.level;if(Ze.available)for(const m of i)c.sharp=Us(c.sharp,m,o,c.scale,gr);else It>0?It--:c.sharp=$s(c.sharp,a,o,c.scale,ea?Da:0);c.sharp.level!==u&&(fn(),Y())}if(Ae()){const u=a*(N()?w.clock.bpm:Z*C("speed"))/60,m=or();c.walk=Ti(m,u,c.beats,n,$a(n,c.beats),c.show.tension,N()?w.clock.bpm:Z)}const r=c.choice.space;r?lr(r,a,o):ar(a,o),Pi();const l=Sr(t);Ze.begin(),l&&(f.bindFramebuffer(f.FRAMEBUFFER,A.frame),f.viewport(0,0,A.width,A.height),r?ur(r,l):fr(l),f.drawArrays(f.TRIANGLES,0,3));const h=Xe();Di(A,k,Object.fromEntries(Fo.map(u=>[u,C(u)])),{reveal:br(l,t),kick:h?c.show.kick:0,drop:h?c.show.drop:0,flash:h&&Vt?1:0,breathe:h?.04:0,streak:h?1+(N()?2.5*w.feel.high*Math.min(1,J()):0):0,black:h?.1:0,hueKeep:h?1:0,tint:ir(),hero:h?ya:null,show:[c.show.beat-(un()-S[K("lag")].init)*we*c.show.bpm/60+(N()?w.sweep*Math.min(1,J()):0),Math.min(1,c.show.tension+(N()?.7*w.feel.mid*Math.min(1,J()):0)),Vs(c.show.beat),C("lasers")*(N()?1+2*w.feel.mid*Math.min(1,J()):1)]}),Ze.end(),Vt=!1,requestAnimationFrame(e)});Xi(Xe(),!0);pn();
