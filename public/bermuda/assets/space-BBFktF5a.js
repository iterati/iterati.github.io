import{g as Oa,h as Ta,j as Fa,k as za,l as Ba,n as Na,P as ve}from"./look-BpGerFkD.js";import{n as _,o as _o,p as gt,g as m,q as Oo,l as Pa,e as Ia,t as To,m as At,u as Ht,b as Mt,r as we,v as io,c as _e,d as Ct}from"./page-BS-zbweb.js";import{b as Ha,s as Ca,o as A,m as I,a as qa,c as Da}from"./look-D5GN-ayG.js";import{l as ae,c as vt,a as U,s as z,d as M,H as Jt,b as He,e as nt,t as Ce,h as Ga,f as qe,g as Dt,i as De,j as Ge,m as st,O as he,k as kt,S as Lt,u as ye,n as l,o as Fo,p as zo,q as Ua,y as Ka,r as Bo,C as St,M as Y,v as No,R as Po,w as Wa,G as Xa,x as $a,z as ja,A as Va,L as Io,B as Ho,D as Co,E as qo,F as be,K as se,P as Ya,I as Za,J as Qa,N as Ja,Q as Do,T as Go,U as Gt,V as ts,W as es,X as wt,Y as os,Z as as,_ as co,$ as ss,a0 as lo,a1 as fo,a2 as ho,a3 as ns,a4 as rs,a5 as is,a6 as cs,a7 as ls,a8 as fs,a9 as hs,aa as uo,ab as us,ac as ms,ad as ds,ae as mo,af as ps,ag as gs,ah as Uo,ai as vs,aj as ws,ak as ys,al as bs,am as po,an as xs,ao as As,ap as Ms,aq as Oe,ar as xt,as as xe,at as Ss,au as Es,av as go,aw as Rs,ax as ks,ay as Ls}from"./state-DGHOnJBu.js";import{j as _s,B as te,m as Os,d as ne,q as Ts,k as ct,u as Fs,l as zs,W as Bs,v as Ns,w as Ps,D as Is}from"./warm-CV365GAT.js";import{b as Hs,l as Cs,p as qs,c as Ae,g as Ds,h as Gs,u as Us,f as Ks,j as Ws,s as Xs,d as $s,r as js,i as Vs,o as Ys}from"./step-C_foR-6l.js";import{g as Zs}from"./glide-DtrXDqXu.js";import"./midi-BuTv5n4Z.js";import"./post-DYhDbgbL.js";function Ue(t){const{yaw:e,pitch:o}=t,a=[Math.sin(e)*Math.cos(o),Math.sin(o),Math.cos(e)*Math.cos(o)],s=[Math.cos(e),0,-Math.sin(e)],n=[a[1]*s[2]-a[2]*s[1],a[2]*s[0]-a[0]*s[2],a[0]*s[1]-a[1]*s[0]];return{right:s,up:n,forward:a}}const Ko=t=>t.hand??1,Wo=.5;let Ke=Wo;const Qs=t=>{Ke=Wo*Math.max(1,t)},Xo=()=>Ke,vo=.15,We=.3,Te=.12,$o=8,wo=2,j=32,Xe=64,Yt=80*Math.PI/180,Js=.005,P=t=>z(t,1/(ae(t)||1)),Et=(t,e)=>P(U(t,e,-M(t,e)));function Wt(t,e,o){const a=Math.min(1,Math.max(-1,M(t,e))),s=Math.acos(a);return s<1e-6?P(U(z(t,1-o),e,o)):P(U(z(t,Math.sin((1-o)*s)/Math.sin(s)),e,Math.sin(o*s)/Math.sin(s)))}const jo=(t,e)=>Math.acos(Math.min(1,Math.max(-1,M(P(t),P(e))))),Z=t=>{const e=Math.min(1,Math.max(0,t));return e*e*(3-2*e)};function Q(t,e=0){let o=(Math.imul(t|0,2654435761)^Math.imul((e|0)+2135587861,2246822507))>>>0;return o=Math.imul(o^o>>>15,739982445)>>>0,o=Math.imul(o^o>>>12,695872825)>>>0,((o^o>>>15)>>>0)/4294967296}const yo=t=>P(vt(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0]));function $e(t,e,o){const a=ae(t.pos),s=P(t.pos),n=Et(t.up,s);return{arrive:t,r:a,a:s,m:vt(n,s),n,omega:e,seed:o,corr:0,hold:1,shrink:0,since:-1/0}}const Vo=2,Yo=(t,e)=>Z(e/t.hold)*Z((e-t.since)/Vo);function Zo(t,e){const o=Math.floor(Math.max(0,e));let a=0;for(let s=0;s<o;s++)a+=t.omega*(.4+.8*Q(t.seed,s));return a+t.omega*(.4+.8*Q(t.seed,o))*Z(e-o)+t.corr*Yo(t,e)}const tn=4;function _t(t,e){const o=Zo(t,e),a=U(z(t.a,Math.cos(o)),t.m,Math.sin(o)),s=Z(e/tn),n=Wt(t.arrive.look,z(a,-1),s);return{pos:z(a,t.r*(1-t.shrink*Yo(t,e))),look:n,up:Et(Wt(t.arrive.up,t.n,s),n),hand:t.arrive.hand}}const je=(t,e)=>{const o=1-e,[a,s,n,r]=[o*o*o,3*o*o*e,3*o*e*e,e*e*e];return[a*t[0][0]+s*t[1][0]+n*t[2][0]+r*t[3][0],a*t[0][1]+s*t[1][1]+n*t[2][1]+r*t[3][1],a*t[0][2]+s*t[1][2]+n*t[2][2]+r*t[3][2]]},en=(t,e)=>{const o=1-e,a=[3*o*o,6*o*e,3*e*e];return P([0,1,2].map(s=>a[0]*(t[1][s]-t[0][s])+a[1]*(t[2][s]-t[1][s])+a[2]*(t[3][s]-t[2][s])))},on=t=>1-(1-Math.min(1,Math.max(0,t)))**2,Qo=(t,e)=>t.dash?on(e):Z(e),Me=.4,an=.2;function Jo(t,e){const o=t.dash?t.from.look:Wt(t.from.look,z(P(je(t.pts,Z(Math.min(e,Me)))),-1),Z(e/an));return Wt(o,en(t.pts,Qo(t,e)),t.dash?Z(e):Z((e-Me)/(1-Me)))}function Fe(t,e){const o=Jo(t,e);return{pos:je(t.pts,Qo(t,e)),look:o,up:Et(Wt(t.from.up,t.upEnd,Z(e)),o),hand:t.from.hand}}const Ve=(t,e)=>e+t.beats*t.cross;function sn(t,e){for(let a=1;a<=64;a++){if(!t.through(Fe(e,a/64).pos,e.face))continue;let s=(a-1)/64,n=a/64;for(let r=0;r<30;r++){const c=(s+n)/2;t.through(Fe(e,c).pos,e.face)?n=c:s=c}return n}return 1}function nn([t,e,o,a],s=24){let n=1/0,r=0,c=0,f=0;for(let h=0;h<=s;h++){const i=h/s,u=1-i,w=u*u*u,g=3*u*u*i,p=3*u*i*i,d=i*i*i,v=w*t[0]+g*e[0]+p*o[0]+d*a[0],b=w*t[1]+g*e[1]+p*o[1]+d*a[1],y=w*t[2]+g*e[2]+p*o[2]+d*a[2],x=v*v+b*b+y*y;x<n&&(n=x,r=v,c=b,f=y)}return Math.hypot(r,c,f)-Ke}function rn(t,e,o,a,s=60){let n=1/0;for(let r=0;r<=s;r++){const c=t.gaps(je(e.pts,r/s));if(c.shape<o||c.rods<a)return null;n=Math.min(n,c.shape)}return n}function cn(t,e,o,a,s=30){const n=f=>f*s*o/(60*e);let r=0,c=t(0);for(let f=1;f<=s&&n(r)<=a;f++){const h=t(f/s);r=Math.max(r,jo(c,h)),c=h}return n(r)}function Ye(t,e){return{pass:vo+(We-vo)*(.1+.8*Q(t+11,e)),side:Q(t+5,e)<.5?-1:1}}function pt(t){let e=t.next();for(;!e.done;)e=t.next();return e.value}const ln=300,fn=8e3,hn=.25;function*Ze(t,e,o,a){const s=t.faces[o],n=s.dir;if(a.dash&&!a.tempos&&jo(e.look,n)*a.bpm/(60*wo)>Yt*(1+1e-6))return null;const r=yo(n),c=vt(n,r),f=Et(e.up,n),h=[...Array(8).keys()].sort((i,u)=>Q(a.seed,i*7+1)-Q(a.seed,u*7+1));for(const i of a.via?[a.via[0]]:h)for(const u of a.via?[a.via[1]]:[.3,.2,.42,.55]){const w=i/8*2*Math.PI,g=U(z(r,Math.cos(w)),c,Math.sin(w)),p=P(U(z(n,s.half),g,u)),d=t.hit(o,p);if(yield 10,d===null)continue;const v=z(p,d+Js);if(!t.through(v,o))continue;const b=U(v,e.pos,-1),y=z(U(v,e.pos),.5),x=ae(Et(y,P(b)))>.001?Et(y,P(b)):yo(P(b)),S=a.pass;let R=null,E=z(x,a.side);const k=F=>[e.pos,U(U(e.pos,b,1/3),E,F),U(v,n,-ae(b)/3),v],H=F=>{const J=k(F),C={pos:v,look:n,up:f,hand:e.hand};return{face:o,from:e,pts:J,upEnd:f,end:C,arrive:t.glue(o,C),pass:0,beats:a.dash?wo:$o,dash:!!a.dash,via:[i,u],cross:1}},K=F=>nn(k(F))-S;for(const F of[1,-1]){E=z(x,a.side*F);let J=0,C=K(0);Math.abs(C)<.02&&(R=0);for(let tt=.1;R===null&&tt<=2.5;tt+=.15){const yt=K(tt);if(C*yt<=0){let lt=J,ot=tt;for(let ft=0;ft<14;ft++){const at=(lt+ot)/2;K(at)*C>0?lt=at:ot=at}R=(lt+ot)/2}[J,C]=[tt,yt]}if(R!==null)break}if(R===null)continue;const O=H(R),q=cn(F=>Jo(O,F),O.beats,a.bpm,a.tempos?1/0:Yt);yield 30;const W=a.bpm*Yt/q;if(q>Yt){a.tempos&&(a.tempos.over=Math.max(a.tempos.over,W));continue}const D=rn(t,O,S-.06,Te+.04);if(yield 60,D===null)continue;O.pass=D,O.cross=sn(t,O),yield 30;const T=$e(O.arrive,0,0);let B=!0;for(let F=0;F<=40&&B;F++){const J=-1.3+F/40*4,C=t.gaps(z(U(z(T.a,Math.cos(J)),T.m,Math.sin(J)),T.r));(C.rods<Te+.04||C.shape<We)&&(B=!1),yield 1}if(B)return a.tempos&&(a.tempos.upTo=Math.min(a.tempos.upTo,W)),O}return null}const ta=t=>.03+.03*t;function un(t,e,o){const a=$e(o,ta(0),e),s={env:t,seed:e,room:0,orbit:a,at:0,since:0,leg:null,legAt:0,faces:[],back:-1,prefer:-1,pending:null,pendingDash:!1,lastMoveAt:-1/0,pose:_t(a,0),job:null,ahead:[],moves:[]};return s.job=ea(s,126,j-$o,j,0),s}function bo(t,e){for(;t.job&&e>0;){const o=t.job.next();o.done?t.job=null:e-=o.value}}function*ea(t,e,o,a,s){if(t.ahead=[],yield*mn(t,e,o,s),o<1)return;const n=(Math.floor(s/j)+1)*j,r=n/16,c=_t(t.orbit,a);for(const f of n%Xe===0?[!1,!0]:[!1]){const h={over:0,upTo:1/0},i=(yield*rt(t,c,e,r,f,!1,h))??(yield*rt(t,c,e,r,f,!0,h));i&&t.ahead.push({face:i.face,via:i.via,block:r,dash:f,until:a,tempos:h})}}function*rt(t,e,o,a,s,n=!1,r){const c=t.env.faces.length,f=[...Array(c).keys()].filter(g=>n||g!==t.back);f.sort((g,p)=>Q(t.seed,t.room*97+g)-Q(t.seed,t.room*97+p));const i=(t.faces.length>=2&&t.faces[0]===t.faces[1]&&!n?f.filter(g=>g!==t.faces[0]):f).sort((g,p)=>+(p===t.prefer)-+(g===t.prefer)),{pass:u,side:w}=Ye(t.seed,a);for(const g of i){const p=yield*Ze(t.env,e,g,{pass:u,side:w,bpm:o,seed:t.seed+t.room,dash:s,tempos:r});if(p)return p}return null}function*mn(t,e,o,a){if(t.prefer=-1,o<1)return;const s=t.at,n={...t.orbit},r=Zo(n,o),c=t.faces.length>=2&&t.faces[0]===t.faces[1],f=[...Array(t.env.faces.length).keys()].filter(p=>p!==t.back&&!(c&&p===t.faces[0])).sort((p,d)=>Q(t.seed+3,t.room*97+p)-Q(t.seed+3,t.room*97+d)),h=(Math.floor(a/j)+1)*j,{pass:i,side:u}=Ye(t.seed,h/16),w=h%Xe===0,g=()=>{for(let p=0;p<=24;p++){const d=t.env.gaps(_t(n,(o+1)*p/24).pos);if(d.rods<Te+.04||d.shape<We)return!1}return!0};for(const[p,d]of[[.03,0],[.05,0],[.05,.12],[.05,.25]]){n.shrink=d;for(const v of f){const b=z(t.env.faces[v].dir,-1),y=M(b,n.a),x=M(b,n.m);if(Math.hypot(y,x)<.35)continue;let S=Math.atan2(x,y)-r;if(S-=2*Math.PI*Math.round(S/(2*Math.PI)),Math.abs(S)>p*o)continue;n.corr=S,n.hold=o;const R=g();if(yield 25,!!R&&(yield*Ze(t.env,_t(n,o),v,{pass:i,side:u,bpm:e,seed:t.seed+t.room,dash:w}))){t.prefer=v;const E=t.at>s?Math.min(t.at-t.since,o-Vo):-1/0;Object.assign(t.orbit,{corr:n.corr,hold:n.hold,shrink:n.shrink,since:E});return}}}}function dn(t,e,o,a,s,n,r){t.at+=Math.max(0,e);const c=Math.floor(o/16),f=Math.floor(o/j),h=s?o%Xe:o-f*j,i=!s&&a!==null&&f>Math.floor(a/j)&&t.at-t.lastMoveAt>j/2,u=s||i;u&&(t.job&&(bo(t,1/0),t.orbit.since=-1/0),t.pending=t.at-Math.max(0,h),t.pendingDash=t.pendingDash||s);const w=u||Math.floor(t.at*2)!==Math.floor((t.at-e)*2);if(t.pending!==null&&w&&(s||t.leg===null)){if(t.leg===null)pn(t,u?Math.max(0,h):0,t.at-t.pending,f,r,c,t.pendingDash,u)&&(t.pending=null);else{t.prefer=t.leg.face;const g=pt(rt(t,t.pose,r,c,!0))??pt(rt(t,t.pose,r,c,!0,!0));g&&(t.leg=g,t.legAt=t.at-Math.max(0,h),t.moves.push({at:t.legAt,grid:-1,late:t.at-t.pending,dash:!0,cross:Ve(g,t.legAt)})),t.pending=null}t.pending===null&&(t.pendingDash=!1)}if(t.leg&&t.at-t.legAt>=t.leg.beats){const g=t.leg;t.faces.unshift(g.face),t.back=t.env.faces[g.face].partner,t.orbit=$e(g.arrive,ta(n),t.seed+31*t.room),t.since=t.legAt+g.beats,t.room++,t.leg=null;const p=j-g.beats;t.job=ea(t,r,p,p,o)}return bo(t,Math.max(ln,fn*e)),t.pose=t.leg?Fe(t.leg,(t.at-t.legAt)/t.leg.beats):_t(t.orbit,t.at-t.since),t.pose}function pn(t,e,o,a,s,n,r,c){const f=_t(t.orbit,t.at-t.since),h=t.ahead.find(w=>w.dash===r&&w.block===n&&s>w.tempos.over&&s<=w.tempos.upTo&&Math.abs(t.at-t.since-w.until)<hn);let u=(h?pt(Ze(t.env,f,h.face,{...Ye(t.seed,n),bpm:s,seed:t.seed+t.room,dash:r,via:h.via})):null)??pt(rt(t,f,s,n,r))??pt(rt(t,f,s,n,r,!0));return!u&&r&&c&&(r=!1,u=pt(rt(t,f,s,n,!1))??pt(rt(t,f,s,n,!1,!0))),u?(t.leg=u,t.legAt=t.at-e,t.lastMoveAt=t.at,t.moves.push({at:t.legAt,grid:a,late:Math.max(0,o),dash:r,cross:Ve(u,t.legAt)}),!0):!1}const Se=(t,e)=>[M(t[0],e),M(t[1],e),M(t[2],e)];function gn(t){const e=De(t),o=(a,s)=>t.faces.every((n,r)=>r===s||n.dist-M(n.normal,a)>=0);return{faces:t.faces.map((a,s)=>({dir:a.normal,half:a.dist,partner:s^1})),through:(a,s)=>t.faces[s].dist-M(t.faces[s].normal,a)<0&&o(a,s),hit:(a,s)=>{const n=M(t.faces[a].normal,s);return n>.05?t.faces[a].dist/n:null},gaps:a=>{let s=1/0,n=1/0;for(let r=0;r<e.length;r++){const c=e[r],f=a[0]-c.a[0],h=a[1]-c.a[1],i=a[2]-c.a[2],u=Math.min(c.len,Math.max(0,f*c.w[0]+h*c.w[1]+i*c.w[2])),w=f-c.w[0]*u,g=h-c.w[1]*u,p=i-c.w[2]*u;if(w*w+g*g+p*p>n)continue;const d=Math.hypot(w,g,p);d<s&&(s=d,n=d*d*(1+1e-9))}return{shape:Math.hypot(a[0],a[1],a[2])-Xo(),rods:s}},glue:(a,s)=>{const n=t.faces[a],r=Ge(n);return{pos:Se(r,vn(s.pos,n.normal,-2*n.dist)),look:Se(r,s.look),up:Se(r,s.up),hand:s.hand}}}}const vn=(t,e,o)=>[t[0]+e[0]*o,t[1]+e[1]*o,t[2]+e[2]*o];function oa(t){const e=P(vt(Math.abs(t[1])<.9?[0,1,0]:[1,0,0],t));return[e,vt(t,e)]}function wn(t,e,o){const a=Math.hypot(...t),s=P(t),[n,r]=oa(s);return{f:st({right:[...n,0],up:[...r,0],forward:[...s,0],pos:he},"forward",a*o,e),dir:s,b1:n,b2:r}}const Ee=(t,e)=>{const[o,a,s]=[M(e,t.dir),M(e,t.b1),M(e,t.b2)];return[0,1,2,3].map(n=>o*t.f.forward[n]+a*t.f.right[n]+s*t.f.up[n])};function aa(t,e,o,a,s,n=1){const r=wn(t,a,s),c=Ee(r,e),f=Ee(r,o),h=Ee(r,z(vt(o,e),n));return{pos:r.f.pos,right:h,up:f,forward:c}}function yn(t,e,o){const a=t.pos[3],s=e===1?Math.acos(Math.min(1,a)):Math.acosh(Math.max(1,a)),n=P([t.pos[0],t.pos[1],t.pos[2]]),[r,c]=oa(n),f=[n[0]*Ut(s,e),n[1]*Ut(s,e),n[2]*Ut(s,e),-e*ze(s,e)],h=g=>{const p=Dt(g,f,e);return[0,1,2].map(d=>p*n[d]+M(g.slice(0,3),r)*r[d]+M(g.slice(0,3),c)*c[d])},i=h(t.forward),u=h(t.up),w=M(h(t.right),vt(u,i))<0?-1:1;return{pos:z(n,s/o),look:i,up:u,hand:w}}const Ut=kt,ze=Lt;function bn(t){const e=t.k,o=t.inradius/Jt,a=He(t),s=r=>{const c=Math.hypot(r[0],r[1],r[2]),f=1/(c||1),h=ze(c*o,e);return[r[0]*f*h,r[1]*f*h,r[2]*f*h,Ut(c*o,e)]},n=r=>P([-t.faces[r].normal[0],-t.faces[r].normal[1],-t.faces[r].normal[2]]);return{faces:t.faces.map((r,c)=>({dir:n(c),half:Jt,partner:r.partner})),through:(r,c)=>{const f=s(r);return t.faces.every((h,i)=>i===c?Dt(f,h.normal,e)<0:Dt(f,h.normal,e)>=0)},hit:(r,c)=>{const f=t.faces[r].normal,h=w=>Dt(s(z(c,w)),f,e);let i=0,u=6*Jt;if(h(u)>=0)return null;for(let w=0;w<40;w++){const g=(i+u)/2;h(g)>=0?i=g:u=g}return i},gaps:r=>{let c=s(r);Math.hypot(r[0],r[1],r[2])*o>t.inradius-1e-6&&(c=nt(Ga(t,c),c));const[f,h,i,u]=c;let w=1/0,g=NaN;for(let p=0;p<a.length;p++){const d=a[p],v=f*d.a[0]+h*d.a[1]+i*d.a[2]+e*u*d.a[3],b=f*d.u[0]+h*d.u[1]+i*d.u[2]+e*u*d.u[3];if(e===-1){if(v*v-b*b>g*g*(1+1e-9))continue}else if(g>0&&v*v+b*b<g*g-1e-9)continue;const y=e===1?Math.atan2(b,v):Math.atanh(Math.max(-.999999,Math.min(.999999,b/-v))),x=Math.min(d.hi,Math.max(d.lo,y)),S=Ut(x,e),R=ze(x,e),E=f*(S*d.a[0]+R*d.u[0])+h*(S*d.a[1]+R*d.u[1])+i*(S*d.a[2]+R*d.u[2])+e*u*(S*d.a[3]+R*d.u[3]),k=(e===1?Math.acos(Math.min(1,Math.max(-1,E))):Math.acosh(Math.max(1,-E)))/o;k<w&&(w=k,g=e===1?E:-E)}return{shape:qe(he,c,e)/o-Xo(),rods:w}},glue:(r,c)=>{const f=aa(c.pos,c.look,c.up,e,o,Ko(c)),h=t.faces[r].glue,i={pos:nt(h,f.pos),right:nt(h,f.right),up:nt(h,f.up),forward:nt(h,f.forward)};return yn(Ce(i,e),e,o)}}}const xn=.6,An=t=>{const e=Math.min(1,Math.max(0,(t-.3)/.65));return e*e*(3-2*e)},Mn=(t,e,o)=>Math.max(An(e),t-Math.max(0,o)/xn);function Qe(t){const e=ye(t[0]),o=t.slice(1).map(ye).filter(r=>Math.abs(M(r,e))<.999).sort((r,c)=>Math.abs(M(c,e))-Math.abs(M(r,e)))[0],a=M(o,e),s=ye([o[0]-a*e[0],o[1]-a*e[1],o[2]-a*e[2]]);return{right:[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],up:s,ahead:e}}const Sn=(t,e,o)=>t<o&&o<=e;function En(t,e){l.choice.space?l.frame=Fo(l.frame,t,e):(l.cam.yaw+=t,l.cam.pitch=Math.max(-1.5,Math.min(1.5,l.cam.pitch+e)))}function Rn(t,e){const o=l.cam;re()?Ln():l.roll=0;const a=l.fly&&_.size===0&&!re();a&&!_o.dragging&&(o.yaw+=Math.sin(e*.11)*.12*t,o.pitch+=(Math.sin(e*.07)*.35-o.pitch)*.2*t);const{right:s,forward:n}=Ue(o),r=1.4*t,c=(i,u)=>i.forEach((w,g)=>o.pos[g]+=w*u);(_.has("w")||_.has("arrowup"))&&c(n,r),(_.has("s")||_.has("arrowdown"))&&c(n,-r),(_.has("d")||_.has("arrowright"))&&c(s,r),(_.has("a")||_.has("arrowleft"))&&c(s,-r),_.has("space")&&c([0,1,0],r),_.has("shift")&&c([0,1,0],-r),a&&c(n,.45*t);const f=Ua(l.choice.flat,o.pos);o.pos=f.pos;const h=Ka(f.turn);o.yaw+=h}const re=()=>l.fly&&!l.hands,xo=()=>{const t=l.choice.key;if(l.walker&&l.walkFor===t)return l.walker;const e=l.choice,o=e.space?bn(e.space):gn(e.flat),a=o.faces[0],s={pos:[-a.dir[0]*1.45,-a.dir[1]*1.45+.3,-a.dir[2]*1.45],look:a.dir,up:[0,1,0]};return l.walkFor=t,l.walker=un(o,1+Math.floor(Oa.next()*1e6),s),l.walker};function kn(t){const e=l.walk;return l.roll=0,zo(t,Ce(aa(e.pos,e.look,e.up,t.k,t.inradius/Jt,Ko(e)),t.k))}function Ln(){const t=l.walk;l.cam.pos=[...t.pos],l.cam.yaw=Math.atan2(t.look[0],t.look[2]),l.cam.pitch=Math.asin(t.look[1]);const{right:e,up:o}=Ue(l.cam);l.roll=Math.atan2(-M(t.up,e),M(t.up,o))}const _n=.75,On=1,Tn=.6;function sa(t){const e=h=>h.c[2]/(Math.hypot(...h.c)||1),o=h=>h.c.map(i=>i/(Math.hypot(...h.c)||1)*h.dist),a=h=>h.reduce((i,u)=>e(u)-.05*u.dist>e(i)-.05*i.dist?u:i),s=l.fanFrom,n=h=>Math.hypot(...o(h).map((i,u)=>i-s[u]));let r=s&&t.reduce((h,i)=>n(i)<n(h)?i:h);r&&n(r)>On&&(r=null);let c=r&&e(r)>_n?r:a(t);r&&c!==r&&e(c)<e(r)+.1&&(c=r),s&&c!==r&&(l.fanSince=l.elapsed),l.fanFrom=o(c);const f=Math.min(1,Math.max(0,(l.elapsed-l.fanSince)/Tn));return{...c,shown:f*f*(3-2*f)}}function Fn(t,e,o,a){const s=Qe(a.axes),n=[o.right,o.up,e.forward],r=(h,i)=>Dt(h,i,t.k),c=2*t.inradius,f=h=>{const i=Math.hypot(...h)?c:0,u=[...h.map(p=>p*Lt(i,t.k)),kt(i,t.k)],w=[...h.map(p=>p*kt(i,t.k)),-t.k*Lt(i,t.k)],g=p=>[...p,0].map((d,v)=>d+M(p,h)*(w[v]-(h[v]??0)));return{c:n.map(p=>r(u,p)),m:[s.right,s.up,s.ahead].flatMap(p=>n.map(d=>r(g(p),d))),dist:qe(u,e.pos,t.k)/(t.inradius/Math.SQRT2)}};return sa([[0,0,0],...a.axes.flatMap(h=>[h,h.map(i=>-i)])].map(f))}function zn(t,e,o,a){const s=Qe(o.axes),n=[e.right,e.up,t.forward],r=f=>{const h=f.map((i,u)=>i-a[u]);return{c:n.map(i=>M(h,i)),m:[s.right,s.up,s.ahead].flatMap(i=>n.map(u=>M(i,u))),dist:Math.hypot(...h)}},c=o.axes.flatMap((f,h)=>[1,-1].map(i=>f.map(u=>u*i*2*o.halves[h])));return sa([[0,0,0],...c].map(r))}const na=(t,e)=>{const o=Math.cos(l.roll),a=Math.sin(l.roll);return{right:t.map((s,n)=>s*o+e[n]*a),up:e.map((s,n)=>s*o-t[n]*a)}};let Re=null;function Bn(t,e,o){if(re()){l.frame=kn(t);return}l.roll=0;let a=l.frame;const s=t.inradius/Math.SQRT2;l.fly&&_.size===0&&!_o.dragging&&(a=Fo(a,Math.sin(o*.11)*.12*e,Math.sin(o*.07)*.06*e));const n=1.4*s*e;(_.has("w")||_.has("arrowup"))&&(a=st(a,"forward",n,t.k)),(_.has("s")||_.has("arrowdown"))&&(a=st(a,"forward",-n,t.k)),(_.has("d")||_.has("arrowright"))&&(a=st(a,"right",n,t.k)),(_.has("a")||_.has("arrowleft"))&&(a=st(a,"right",-n,t.k)),_.has("space")&&(a=st(a,"up",n,t.k)),_.has("shift")&&(a=st(a,"up",-n,t.k)),l.fly&&_.size===0&&(a=st(a,"forward",.45*s*e,t.k)),!(a===l.frame&&a===Re)&&(Re=zo(t,Ce(a,t.k)),l.frame=Re)}function Je(t){const e=l.pending;if(!e||!t.view(e))return;l.pending=null;const o=l.choice.space;l.choice=e,e.space&&e.space!==o&&Bo()}function Nn(t){l.switchTo??=St[_s(St.indexOf(l.choice),St.length)],t.view(l.switchTo)}function Pn(t){if(!l.switchTo||!t.view(l.switchTo))return!1;const e=l.choice.key;return l.pending=l.switchTo,l.switchTo=null,Je(t),console.log(`drive: switch ${e}->${l.choice.key} at beat ${l.beats.toFixed(2)}`),!0}const ra=`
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
`,Rt=12,In=`#version 300 es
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
uniform vec4 uNormal[${Rt}];
uniform mat4 uGlue[${Rt}];
const int MAX_LINES = ${Y}; // a pillar an axis
uniform vec4 uLineA[MAX_LINES]; // a point on it
uniform vec4 uLineU[MAX_LINES]; // the unit direction along it there
uniform vec4 uLineR[MAX_LINES]; // from lo to hi along it (from a), and its axis
uniform vec3 uLineMap0[MAX_LINES], uLineMap1[MAX_LINES]; // its ends in the room's map, in room units
uniform int uLines;
out vec4 outColour;
${No}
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
#define REACH ${Po.toFixed(2)} // the gem lies within this many uSizes of O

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
    for (int f = 0; f < ${Rt}; f++) {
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
    ball = ${Wa(Xa)} + hit;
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
${ra}
`;$a(gt);const ee=14,Hn=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uJitter;    // where in the pixel the ray goes, -.5 to .5 (the offline renderer's antialiasing; live 0)
uniform vec3 uPos;
uniform mat3 uView;    // right, up, forward
uniform float uTime;
out vec4 outColour;
${No}
#define REACH ${Po.toFixed(2)} // the gem lies within this of the room's centre
#define STEPS 220
uniform float uReach;  // how far the ray looks: the room's own reach in rooms away (state.ts, CHOICES), in room units
uniform float uHalf;   // half a room across: the view dims into the dark over the last half room
#define FAR_NEON uReach
#define GEM_SKIP .85 // a room whose centre a ray passes by farther than this holds none of the gem (its reach, with the bass)

float footOf(float t) { return max(2. / (K_LENS * uRes.y) * t, 1e-5); }

// The room's faces: each is n·x = d (n outward), and its opposite is face ^ 1. What crosses a face comes back in
// through its opposite, moved by −2d·n and turned by the face's glue (in the turn spaces, the floor and ceiling's).
const int MAX_FACES = ${ee};
uniform vec4 uFace[MAX_FACES]; // n, d
uniform mat3 uTurn[MAX_FACES]; // the turn a face's glue gives what crosses it
uniform float uTurned;         // 1 when any face's glue turns

// ---- the room's lines, met whole ----
const int MAX_SEGS = ${Y}; // a pillar an axis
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
${ra}
`,Ot=new Map,Cn={flat:Hn,curved:In};function ie(t){let e=Ot.get(t);if(!e){const o=ja(Cn[t],Oo);e=Object.assign(Cs(l.deep?Va(o,t):o),{fragment:t}),Ot.set(t,e)}return e}const ia=()=>l.choice.space?"curved":"flat";Hs(-1);const ce=new Set,oe={texture:m.createTexture(),frame:m.createFramebuffer()};{m.bindTexture(m.TEXTURE_2D,oe.texture);const[t,e]=Oo?[m.RGBA16F,m.HALF_FLOAT]:[m.RGBA8,m.UNSIGNED_BYTE];m.texImage2D(m.TEXTURE_2D,0,t,4,4,0,m.RGBA,e,null),m.bindFramebuffer(m.FRAMEBUFFER,oe.frame),m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,oe.texture,0),m.bindFramebuffer(m.FRAMEBUFFER,null)}const Be=t=>t.ready()&&ce.has(t),qn=t=>Be(ie(t.space?"curved":"flat"));function Dn(t){for(const e of[t,...Ot.values()])if(!(ce.has(e)||!e.ready())){m.bindFramebuffer(m.FRAMEBUFFER,oe.frame),m.viewport(0,0,4,4),m.useProgram(e.program),m.drawArrays(m.TRIANGLES,0,3),ce.add(e),Ws();return}}let qt=null,ca=1/0;const Gn=Ks();let la=0;const Un=(t,e)=>la=Gn(e,ca);let fa=!1;function Kn(){fa=!0;const e=ia()==="flat"?"curved":"flat";ie(e)}const ue=document.createElement("div"),Wn="position:fixed;right:14px;bottom:12px;font:12px sans-serif;color:#8cf;opacity:.8;pointer-events:none";ue.style.cssText=Wn;ue.textContent="building the lights…";document.body.append(ue);function Xn(t){const e=ia(),o=ie(e),a=Ae?["flat","curved"].map(f=>ie(f)):[];Dn(o);let s=null;if(Be(o)&&a.every(Be)){if(qt===null){const f=(1-l.beats%1)%1*(6e4/te);ca=t+f}qt=s=o,!fa&&!Ds&&Gs&&Kn()}const n=!s&&qt!==null,r=Ae&&qt===null,c=Ae&&!s&&(Us.length>0||[...Ot.values()].some(f=>!f.ready()));return ue.style.display=r||(n||c)&&!gt.has("clean")?"block":"none",s}const $n=()=>({revealed:la===1,shown:[...Ot.entries()].find(([,t])=>t===qt)?.[0]??null,programs:[...Ot.entries()].map(([t,e])=>[t,qs.get(e)?.(),ce.has(e)])}),Ao=[Io.id,Ho.id,Co.id,...Object.values(qo).flat()];function Mo(t,e){const o=Ne.get(t);Ne.set(t,e.find(a=>a>o+1e-6)??e[0]),le.showKnobs()}const ha={view:qn},{controls:Ne,page:le,restore:jn}=Pa({name:"manifolds",knobs:se,state:()=>l.knobs,panel:Ya,folded:Ia("more",qo),macros:[Io,Ho,Co],namedBy:{neon:["neon"]},atOnce:{address:gt,ids:[...Ao,...be]},saved:{address:gt,ids:[...Ao,...be,"exposure"]},colorMore:be,key:t=>{const e=St.find(o=>o.key===t);if(e)l.switchTo=null,l.pending=e,Je(ha);else if(t==="t")Mo("lag",Za);else if(t==="u")Mo("hueShift",Qa);else if(t==="g")l.lookWanderOn=!l.lookWanderOn;else return!1;return!0},look:En,help:()=>({title:`Manifolds · <span title="${l.choice.name}">${l.choice.plain}</span>`,first:"1 to 7 change the room",after:" · T echo delay · U echo color",wander:`look wander ${l.lookWanderOn?"off":"on"}`})}),So=gt.get("spaces")?.split(",");function Vn(t){l.choice=St.find(e=>e.key===t),l.cam=Ja(),Bo(),l.knobs=Os(se,Ta(se),gt),Object.assign(l,{fly:!1,wander:!1,clock:0,hands:!1}),le.buildKnobs(),le.show()}const Yn=Ha(St.filter(t=>!So||So.includes(t.key)).map(t=>({key:t.key,name:t.name})),Vn),ua=()=>l.choice.reach*(l.deep?ps:1),ma=t=>(t%Gt+Gt)%Gt,Zn=10,Qn=t=>{const e=Math.min(1,t%16/2);return Math.floor(t/16)+e*e*(3-2*e)},V=(t,e)=>t.concat(new Array(e-t.length).fill(0));function Jn(t,e){const o=gs(Uo(),t,e);for(const a of["halo","web"])o[4*vs.findIndex(s=>s.id===a)]*=ct(a);return o}const tr=t=>{const e=wt("apart");return e+(1-e)*Math.min(1,t)};function da(t,e){const o=Qe(t.axes),a=Mt()?Math.min(1,we()):0,s=Ht(),n=At.feel,r=Fs(l.level),c=qa(l),f=Mt()?ho(n,s,l.show.tension):ho({bass:.4+.6*l.show.kick,mid:.5+.5*c.build,high:.5+.5*c.spark,alive:1},l.level,l.show.tension),h=ns*l.level*rs(l.show.beat%1*60/l.show.bpm);return{uGemDecay:A("float",(l.choice.gemDecay??.3)*ct("lost")),uWebFog:A("float",(l.choice.webFog??1)*ct("fog")),uRodSteady:A("float",l.rodSteady?1:0),uJitter:A("vec2",...e),uLag:A("float",Do()*Gt/mo),uHue:A("float",(ds()+r.hueDepth)/mo),uKnob:I("float",ms()),uRig:A("mat3",...o.right,...o.up,...o.ahead),uPal:I("vec3",Na(zs(),r.spread)),uPalPhase:A("float",(l.drift+Zn*Qn(l.drift))/Ba+uo*l.travel+h),uHues:I("vec3",Fa(za(us()),l.warm)),uGemPos:A("float",hs()+.5*uo*l.travel),uRodPos:A("float",fs()),uShow:A("vec3",l.show.beat,l.show.bpm,l.show.tension),uSlow:A("vec2",l.drift%ne,To()),uBeat:A("float",ls(io())),uGemTurn:A("float",cs*l.travel%ne),uApart:A("float",tr(l.apart+Math.max(.45*c.shape,.35*c.surge))),uHear:A("vec4",Math.max(Math.min(1,n.bass*we())*s,c.wide,c.surge),Math.max(Math.min(1,n.high*we())*s,c.spark),1-(1-n.alive)*a,io()),uNeon:I("vec4",Jn(f,is(At.sections.mood.density,s))),uAxis:I("vec4",Array.from({length:Y},(i,u)=>t.axes[u]?[...t.axes[u],t.halves[u]]:[0,0,0,0]).flat())}}const Eo=new Map;function er(t){let e=Eo.get(t);if(!e){const o=De(t).filter(a=>a.axis>=0);e={a:V(o.flatMap(a=>[...a.a,a.axis]),4*Y),b:V(o.flatMap(a=>[...a.w,a.len]),4*Y),n:o.length},Eo.set(t,e)}return e}function or(t,e){const o=Ue(l.cam),a=na(o.right,o.up),s=zn(o,a,lo(l.choice.flat),l.cam.pos),n=l.choice.flat,r=Math.min(...n.faces.map(f=>f.dist)),c=er(n);return{uniforms:{uRes:A("vec2",t.width,t.height),uPos:A("vec3",...l.cam.pos),uView:A("mat3",...a.right,...a.up,...o.forward),uTime:A("float",ma(l.clock)),uReach:A("float",(ua()+.5)*2*r),uHalf:A("float",r),uFaces:A("int",Math.min(n.faces.length,ee)),uFace:I("vec4",V(n.faces.flatMap(f=>[...f.normal,f.dist]),4*ee)),uSegA:I("vec4",c.a),uSegB:I("vec4",c.b),uSegs:A("int",c.n),uTurn:I("mat3",V(n.faces.flatMap(f=>{const h=Ge(f);return[0,1,2].flatMap(i=>[h[0][i],h[1][i],h[2][i]])}),9*ee)),uTurned:A("float",n.faces.some(f=>f.screw)?1:0),...da(lo(n),e)},hero:s}}function ar(t,e,o){const a=l.frame,s=na(a.right,a.up),n=Fn(t,a,s,fo),r=t.k>0?l.laps:1,c=2*t.inradius,f=sr(t);return{uniforms:{uRes:A("vec2",e.width,e.height),uCam:A("mat4",...s.right,...s.up,...a.forward,...a.pos),uTime:A("float",ma(l.clock)),uK:A("float",t.k),uSize:A("float",t.inradius/Math.SQRT2),uFog:A("float",(l.choice.fog??.25)*ct("fog")/r),uFar:A("float",Math.min(t.k>0?ss(t)/2*r:9,(ua()+.5)*c)),uHalf:A("float",t.inradius),uFaces:A("int",Math.min(t.faces.length,Rt)),uNormal:I("vec4",V(t.faces.flatMap(h=>h.normal),4*Rt)),uGlue:I("mat4",V(t.faces.flatMap(h=>h.glue),16*Rt)),uLineA:I("vec4",f.a),uLineU:I("vec4",f.u),uLineR:I("vec4",f.r),uLineMap0:I("vec3",f.map0),uLineMap1:I("vec3",f.map1),uLines:A("int",f.n),...da(fo,o)},hero:n}}const Ro=new Map;function sr(t){let e=Ro.get(t);if(!e){const o=He(t).filter(n=>n.axis>=0),a=t.inradius/Math.SQRT2,s=(n,r)=>{const c=[0,1,2,3].map(i=>kt(r,t.k)*n.a[i]+Lt(r,t.k)*n.u[i]),f=qe(c,he,t.k)/a,h=Math.hypot(c[0],c[1],c[2]);return h>1e-12?[c[0],c[1],c[2]].map(i=>i/h*f):[0,0,0]};e={a:V(o.flatMap(n=>n.a),4*Y),u:V(o.flatMap(n=>n.u),4*Y),r:V(o.flatMap(n=>[n.lo,n.hi,n.axis,0]),4*Y),map0:V(o.flatMap(n=>s(n,n.lo)),3*Y),map1:V(o.flatMap(n=>s(n,n.hi)),3*Y),n:o.length},Ro.set(t,e)}return e}function pa(t,e,o=[0,0]){return t.choice.space?ar(t.choice.space,e,o):or(e,o)}function nr(t,e){const{look:o,extra:a,m:s}=Ca(t);return{look:{...o,bloom:o.bloom*ct("glare")},extra:{...a,kick:a.kick*co(t.level),drop:a.drop*co(t.level),flash:0,streak:os(t.level,t.choice.streak)*(1+as*At.feel.high*Ht()),fanBeat:t.choice.fanBeat??a.fanBeat,hero:e&&{...e,lens:wt("lens")},show:[t.drift%ne-(Do()-se[Go("lag")].init)*Gt*t.show.bpm*To()/60+At.sweep*Ht(),Math.min(1,t.show.tension+.7*At.feel.mid*Ht()+.7*s.surge),Ts(t.drift%ne),ct("lasers")*(e?.shown??1)*(1+ts*At.feel.mid*Ht()+es*s.surge)]}}}const it=3.5,ga=.08,Pe=.018,va=.85,wa=.32,rr=`#version 300 es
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
}`.replaceAll("NEAR_AT",ga.toFixed(3)).replaceAll("WIDEST_AT",Pe.toFixed(3)).replaceAll("HALO_AT",it.toFixed(1)),ir=`#version 300 es
precision highp float;
uniform vec3 uPal[${ve}];${Bs}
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
  float x = abs(fract((uAt - rooms * .15 - vAlong * uAlongHue) * .5) * 2. - 1.) * float(${ve-1});
  int i = min(int(x), ${ve-2});
  vec3 hue = mix(uPal[i], uPal[i + 1], x - float(i));
  float v = abs(vAcross);
  // as the real rods look: a glass body with a bright seam down its middle, in a soft glow
  float body = 1. - smoothstep(.7 / HALO_AT, 1.2 / HALO_AT, v);
  float seam = 1. - smoothstep(.15 / HALO_AT, .6 / HALO_AT, v);
  float glow = (1. - v) * (1. - v);
  float packet = uPacket.y * exp(-24. * (vAlong - uPacket.x) * (vAlong - uPacket.x));
  vec3 c = hue * (.5 * body + .3 * glow + packet * (body + glow)) + mix(hue, vec3(1), .5) * .6 * seam;
  c = min(c * exp(-${wa} * rooms) * vThin * ${va}, 1.) * uShow;
  c = warmDark(c);
  outColour = vec4(c, max(c.r, max(c.g, c.b)));
}`.replaceAll("HALO_AT",it.toFixed(1)),fe=3,ya=1,cr=.009,to=9;function lr(t,e){const o=Math.hypot(...e),a=o*t.inradius/Math.SQRT2,s=o>1e-9?Lt(a,t.k)/o:0;return[e[0]*s,e[1]*s,e[2]*s,kt(a,t.k)]}function fr(t){const e=He(t).filter(f=>f.axis>=0),o=t.faces.map(f=>ws(f.glue,t.k)),a=t.inradius/Math.SQRT2,s=[],n=[],r=new Set;let c=[ys];for(let f=0;f<=fe;f++){const h=[];for(const i of c){const u=nt(i,he),w=u.map(g=>g.toFixed(3)).join();if(!r.has(w)){r.add(w),f<=ya&&n.push({place:g=>nt(i,lr(t,g)),near:f});for(const g of e)for(const p of[g.lo,g.hi]){const d=g.a.map((v,b)=>kt(p,t.k)*v+Lt(p,t.k)*g.u[b]);s.push(...u,...nt(i,d),Math.abs(p)/a)}f<fe&&h.push(...o.map(g=>bs(i,g)))}}c=h}return{bars:s,rooms:n}}function hr(t){const e=De(t).filter(i=>i.axis>=0),o=(i,u)=>[M(i[0],u),M(i[1],u),M(i[2],u)],a=i=>[0,1,2].map(u=>[i[0][u],i[1][u],i[2][u]]),s=(i,u)=>o(i.turn,u).map((w,g)=>w+i.at[g]),n=t.faces.map(i=>({turn:a(Ge(i)),at:i.normal.map(u=>2*i.dist*u)})),r=[],c=[],f=new Set;let h=[{turn:[[1,0,0],[0,1,0],[0,0,1]],at:[0,0,0]}];for(let i=0;i<=fe;i++){const u=[];for(const w of h){const g=w.at.map(p=>p.toFixed(3)).join();if(!f.has(g)){f.add(g),i<=ya&&c.push({place:p=>[...s(w,p),1],near:i});for(const p of e)for(const d of[0,p.len])r.push(...w.at,1,...s(w,p.a.map((v,b)=>v+d*p.w[b])),1,Math.abs(d-p.len/2));i<fe&&u.push(...n.map(p=>({turn:a(a(p.turn).map(d=>o(w.turn,d))),at:s(w,p.at)})))}}h=u}return{bars:r,rooms:c}}function ur(t,e,o,a){const s=(t%xt+xt)%xt,n=(d,v,b)=>{const y=Math.min(1,Math.max(0,(b-d)/(v-d)));return y*y*(3-2*y)},r=Math.min(1,Math.max(0,n(8,16,s)-n(40,48,s)+wt("form"))),c=[1+(xe-1)*n(.5,1,r),xe-(xe-1)*n(0,.5,r)],f=[0,1,2,3].map(d=>[0,1,2,3].map(v=>+(d===v))),h=[[0,3,2*Math.PI*Oe.xw*e/xt],[1,3,2*Math.PI*Oe.yw*e/xt+.5],[2,3,po.zw],[0,2,po.xz]];for(const[d,v,b]of h)for(const y of f){const[x,S]=[y[d],y[v]];y[d]=Math.cos(b)*x-Math.sin(b)*S,y[v]=Math.sin(b)*x+Math.cos(b)*S}const i=xs.map(d=>[0,1,2].map(v=>d.reduce((b,y,x)=>b+y*f[x][v],0))),u=i.map(d=>Math.max(Math.hypot(...d),.001)),w=Math.max(...u),g=i.flatMap((d,v)=>{const b=d.map(x=>x/u[v]),y=(Math.min((v<12?c[0]:c[1])/u[v]*w,12)+.5*a)*o;return[1,-1].map(x=>({normal:b.map(S=>S*x),out:y}))}),p=[];for(let d=0;d<g.length;d++)for(let v=d+1;v<g.length;v++){const[b,y]=[g[d],g[v]],x=M(b.normal,y.normal);if(1-x*x<1e-6)continue;const[S,R]=[(b.out-y.out*x)/(1-x*x),(y.out-b.out*x)/(1-x*x)],E=b.normal.map((T,B)=>S*T+R*y.normal[B]),[k,H]=[b.normal,y.normal],K=[k[1]*H[2]-k[2]*H[1],k[2]*H[0]-k[0]*H[2],k[0]*H[1]-k[1]*H[0]],O=Math.hypot(...K),q=K.map(T=>T/O);let[W,D]=[-9,9];for(let T=0;T<g.length&&W<D;T++){if(T===d||T===v)continue;const B=M(g[T].normal,q),F=g[T].out-M(g[T].normal,E);Math.abs(B)<1e-9?F<-1e-9&&(D=W):B>0?D=Math.min(D,F/B):W=Math.max(W,F/B)}D-W>.001&&p.push([E.map((T,B)=>T+W*q[B]),E.map((T,B)=>T+D*q[B])])}return p}function mr(){const t=m.createProgram();for(const[o,a]of[[m.VERTEX_SHADER,rr],[m.FRAGMENT_SHADER,ir]]){const s=m.createShader(o);m.shaderSource(s,a),m.compileShader(s),m.attachShader(t,s),m.deleteShader(s)}m.linkProgram(t);const e=()=>{const o=m.createVertexArray(),a=m.createBuffer();m.bindVertexArray(o),m.bindBuffer(m.ARRAY_BUFFER,a);for(const[s,n,r]of[[0,4,0],[1,4,16],[2,1,32]])m.enableVertexAttribArray(s),m.vertexAttribPointer(s,n,m.FLOAT,!1,4*to,r),m.vertexAttribDivisor(s,1);return m.bindVertexArray(null),{array:o,buffer:a}};return{program:t,rods:e(),gems:e(),of:null}}let It=mr(),Zt=null;function Ie(){Zt?.of!==l.choice&&(Zt={of:l.choice,...l.choice.space?fr(l.choice.space):hr(l.choice.flat)});const{uniforms:t}=pa(l,Ct),e=p=>t[p].value,o=l.choice.space?.k??0,a=l.choice.space?l.choice.space.inradius/Math.SQRT2:1,s=new Float32Array(16);if(l.choice.space){const p=e("uCam");for(let d=0;d<4;d++)for(let v=0;v<4;v++)s[v*4+d]=p[d*4+v]*(v===3?o:1)*(d===3?o:1)}else{const p=e("uView"),d=e("uPos");for(let v=0;v<3;v++){for(let b=0;b<3;b++)s[b*4+v]=p[v*3+b];s[12+v]=-(p[v*3]*d[0]+p[v*3+1]*d[1]+p[v*3+2]*d[2])}s[15]=1}const[n,r]=e("uShow"),[c,f]=e("uSlow"),[h,,i,u]=e("uHear"),w=p=>{const d=1+Ss*Math.sin(2*Math.PI*Oe.breathe*p/xt);return wt("size")*(d+Math.max(As*l.show.kick*Math.sqrt(u)*i,Ms*h))},g=[];for(const p of Zt.rooms){const d=p.place([0,0,0]),v=[0,1,2].map(S=>d.reduce((R,E,k)=>R+s[k*4+S]*E,0)),b=Math.hypot(...v),y=(o>0?Math.asin(Math.min(1,b)):o<0?Math.asinh(b):b)/a,x=c-e("uLag")[0]*y*r*f/60;for(const[S,R]of ur(x,x+e("uGemTurn")[0],w(x),e("uApart")[0]))g.push(...p.place(S),...p.place(R),Math.hypot(R[0]-S[0],R[1]-S[1],R[2]-S[2]))}return{eye:s,k:o,unit:a,pal:e("uPal"),rods:{bars:Zt.bars,radius:wt("thick")*a,at:e("uPalPhase")[0]+e("uRodPos")[0],alongHue:.5,packet:[n%1*2.5,2*u*i]},gems:{bars:g,radius:cr*a,at:e("uGemPos")[0],alongHue:0,packet:[0,0]}}}function dr(t){if(!It)return;const{program:e,rods:o,gems:a}=It;if(t>=1){m.deleteProgram(e);for(const{array:u,buffer:w}of[o,a])m.deleteVertexArray(u),m.deleteBuffer(w);It=null;return}if(!m.getProgramParameter(e,m.LINK_STATUS))return;const{eye:s,k:n,unit:r,pal:c,rods:f,gems:h}=Ie();It.of!==l.choice&&(m.bindBuffer(m.ARRAY_BUFFER,o.buffer),m.bufferData(m.ARRAY_BUFFER,new Float32Array(f.bars),m.STATIC_DRAW),It.of=l.choice),m.bindBuffer(m.ARRAY_BUFFER,a.buffer),m.bufferData(m.ARRAY_BUFFER,new Float32Array(h.bars),m.STREAM_DRAW),m.bindFramebuffer(m.FRAMEBUFFER,null),m.viewport(0,0,m.drawingBufferWidth,m.drawingBufferHeight),m.useProgram(e);const i=u=>m.getUniformLocation(e,u);m.uniformMatrix4fv(i("uEye"),!1,s),m.uniform2f(i("uRes"),m.drawingBufferWidth,m.drawingBufferHeight),m.uniform1f(i("uK"),n),m.uniform1f(i("uUnit"),r),m.uniform1f(i("uLens"),wt("lens")),m.uniform3fv(i("uPal"),c),m.uniform1f(i("uShow"),1-t),m.enable(m.BLEND),m.blendFunc(m.ONE,m.ONE);for(const[u,w]of[[o,f],[a,h]])m.uniform1f(i("uRadius"),w.radius),m.uniform1f(i("uAt"),w.at),m.uniform1f(i("uAlongHue"),w.alongHue),m.uniform2f(i("uPacket"),w.packet[0],w.packet[1]),m.bindVertexArray(u.array),m.drawArraysInstanced(m.TRIANGLES,0,6,w.bars.length/to);m.disable(m.BLEND),m.bindVertexArray(null)}const Tt=[.107,.27,.6],ba=32,pr=100,gr=.2,vr=400,wr=.75,Kt=(t,e,o)=>{const a=Math.min(1,Math.max(0,(o-t)/(e-t)));return a*a*(3-2*a)},xa=Tt.map((t,e)=>{const o=(t+(Tt[e-1]??0))/2;return{body:1-Kt(.7/it,1.2/it,o),seam:1-Kt(.15/it,.6/it,o),glow:(1-o)*(1-o)}}),yr=8,Aa=.3,ke=t=>xa.reduce((e,o,a)=>e+o[t]*(Tt[a]-(Tt[a-1]??0)),0)/Aa,br={body:ke("body"),seam:ke("seam"),glow:ke("glow")};function xr(t,e,o,a,s,n){const{eye:r,k:c,unit:f,pal:h}=o,{bars:i,radius:u,alongHue:w}=a,[g,p]=a.packet,d=ga*f,v=.8*n,b=Math.max(1,n/1080)/(.8*n),y=[0,0,0,0],x=[0,0,0,0],S=h.length/3-1,R=[0,0,0],E=[0,0,0];for(let k=0;k<i.length;k+=to){for(let L=0;L<4;L++)y[L]=r[L]*i[k]+r[4+L]*i[k+1]+r[8+L]*i[k+2]+r[12+L]*i[k+3],x[L]=r[L]*i[k+4]+r[4+L]*i[k+5]+r[8+L]*i[k+6]+r[12+L]*i[k+7];const H=y[2]-d,K=x[2]-d;if(H<0&&K<0)continue;const O=H<0?H/(H-K):0,q=K<0?H/(H-K):1,W=y[0]+(x[0]-y[0])*O,D=y[2]+(x[2]-y[2])*O,T=y[0]+(x[0]-y[0])*q,B=y[2]+(x[2]-y[2])*q,F=y[1]+(x[1]-y[1])*O,J=y[1]+(x[1]-y[1])*q,[C,tt,yt,lt]=[v*W/D,v*F/D,v*T/B,v*J/B],ot=Pe*it*v;if(Math.min(C,yt)>s/2+ot||Math.max(C,yt)<-s/2-ot||Math.min(tt,lt)>n/2+ot||Math.max(tt,lt)<-n/2-ot)continue;let ft=y[1]*x[2]-y[2]*x[1],at=y[2]*x[0]-y[0]*x[2],Xt=y[0]*x[1]-y[1]*x[0];const $t=Math.hypot(ft,at,Xt);if($t<=1e-6)continue;[ft,at,Xt]=[ft/$t,at/$t,Xt/$t];const eo=i[k+8];let et=Math.min(8,Math.ceil(Math.hypot(yt-C,lt-tt)/pr));p>0&&et>1&&(et=Math.max(et,Math.ceil(eo/gr))),et=Math.max(1,et);const me=L=>{const ht=y[0]+(x[0]-y[0])*L,G=y[1]+(x[1]-y[1])*L,ut=y[2]+(x[2]-y[2])*L,mt=y[3]+(x[3]-y[3])*L,oo=c===0?1:Math.sqrt(Math.abs(mt*mt+c*(ht*ht+G*G+ut*ut))),Ft=Math.max(ut,d),zt=u*oo,Bt=Math.min(Math.max(zt,b*Ft),Pe*Ft);return{x:ht,y:G,z:ut,w:mt,half:Bt*it,thin:Math.sqrt(Math.min(1,zt/Bt))}};let de=me(O);for(let L=1;L<=et;L++){const ht=me(O+(q-O)*L/et),G=me(O+(q-O)*(L-.5)/et),ut=(O+(q-O)*(L-.5)/et)*eo,mt=Math.hypot(G.x,G.y,G.z),Ft=(c>0?Math.atan2(mt,G.w):c<0?Math.atanh(Math.min(mt/G.w,.9999)):mt)/(2.8*f),zt=(a.at-Ft*.15-ut*w)*.5,Bt=Math.abs((zt-Math.floor(zt))*2-1)*S,jt=Math.min(Math.floor(Bt),S-1);for(let X=0;X<3;X++)R[X]=h[3*jt+X]+(h[3*jt+3+X]-h[3*jt+X])*(Bt-jt);const Sa=Math.exp(-wa*Ft)*G.thin*va,Ea=p*Math.exp(-24*(ut-g)**2),Nt=G.half*v/Math.max(G.z,d)<yr;let pe=[0,0,0];for(let X=Nt?0:Tt.length-1;X>=0;X--){const{body:ao,seam:Ra,glow:so}=Nt?br:xa[X],ka=Nt?Aa:Tt[X];for(let N=0;N<3;N++){const Pt=R[N]*(.5*ao+.3*so+Ea*(ao+so))+(R[N]+1)*.3*Ra;E[N]=Math.min(Pt*Sa,1)}const no=Math.max(E[1],1e-6),La=Kt(.7,.95,E[0]/no)*(1-Kt(.3,.8,E[2]/no)),_a=1-Kt(.04,.45,Math.max(E[0],E[1]));E[1]+=(Math.min(E[1],.4*E[0])-E[1])*La*_a;let bt=0;for(let N=0;N<3;N++)bt=bt*256+Math.max(0,Math.round((E[N]-pe[N])*ba));if(pe=pe.map((N,Pt)=>Math.max(N,E[Pt])),!bt)continue;let Vt=Nt?e.get(bt):[];Vt||e.set(bt,Vt=[]);for(const[N,Pt]of[[de,-1],[de,1],[ht,1],[ht,-1]]){const ge=Pt*N.half*ka,ro=N.z+Xt*ge;Vt.push(s/2+v*(N.x+ft*ge)/ro,n/2-v*(N.y+at*ge)/ro)}Nt||Ma(t,bt,Vt)}de=ht}}}function Ma(t,e,o){t.fillStyle=`rgb(${[e>>16,e>>8&255,e&255].map(a=>a*255/ba).join()})`,t.beginPath();for(let a=0;a<o.length;a+=8){t.moveTo(o[a],o[a+1]);for(let s=2;s<8;s+=2)t.lineTo(o[a+s],o[a+s+1]);t.closePath()}t.fill()}function Qt(t,e,o){const a=new Map;t.globalCompositeOperation="lighter",xr(t,a,e,o,t.canvas.width,t.canvas.height);for(const[s,n]of a)Ma(t,s,n)}function ko(t){const e=wr*Math.min(window.devicePixelRatio,2),[o,a]=[Math.round(_e.clientWidth*e),Math.round(_e.clientHeight*e)];(t.width!==o||t.height!==a)&&Object.assign(t,{width:o,height:a});const s=t.getContext("2d",{alpha:!1,willReadFrequently:!0});return s.globalCompositeOperation="source-over",s.fillStyle="#000",s.fillRect(0,0,o,a),s}let $=null,Le=0,dt=null;function Ar(t){if(!t&&!$)return;t?Le=0:Le||=performance.now();const e=t?1:1-(performance.now()-Le)/vr;if(e<=0){$.remove(),$=null;return}if(!$){$=document.createElement("canvas"),$.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none",dt=Ie(),Qt(ko($),dt,dt.rods);return}if($.style.opacity=String(e),dt){Qt($.getContext("2d"),dt,dt.gems),dt=null,_e.after($);return}const o=ko($),a=Ie();Qt(o,a,a.rods),Qt(o,a,a.gems)}function Mr(t,e,o,a){const{music:s}=e;Je(e.ready);const n=a/1e3;t.lookWanderBlend=Zs(t.lookWanderBlend,t.lookWanderOn,o);const{change:r,pace:c,passed:f,lastBeats:h,lastDrift:i}=Xs(t,e,o,a,1),u=t.level;t.clock+=o*(Mt()?s.clock.bpm/te:ct("speed")*Ns(u)),t.apart=Mn(t.apart,t.show.tension,f),t.elapsed+=o,r&&(r.preset&&(t.neonLeft=1),Nn(e.ready));const w=Math.min(t.neonLeft,Math.max(0,t.drift-(i??t.drift))/Es);t.neonLeft-=w;const g=t.knobs[Go("neon")];if(w&&(g.set=(g.set+w/go.length)%1,g.now=(g.now+w/go.length)%1),Rs(t,o),re()){Qs(wt("size")/ks);const v=e.heldBeat||e.fed&&s.input===null?Math.min(1,Math.max(0,f))*(Mt()?c:1):o*(Mt()?s.clock.bpm:te*ct("speed"))*c/60,b=xo(),y=Ps(h,t.beats)&&u>=Is,x=b.at;t.walk=dn(b,v,t.beats,h,y,t.show.tension,(Mt()?s.clock.bpm:te)*c),b.leg&&Sn(x,b.at,Ve(b.leg,b.legAt))&&Pn(e.ready)&&(t.walk=xo().pose)}const p=t.choice.space;return p?Bn(p,o,n):Rn(o,n),r!==null}let Lo=null;Object.assign(window,{setKnob:(t,e)=>Ne.set(t,e),spaceInfo:()=>({...$s(),look:Uo(),lookBase:Ls(),...$n()})});js({page:le,step:(t,e,o)=>Mr(l,{...t,ready:ha},e,o),drawScene:t=>{Vs();const e=Xn(t);if(e){m.bindFramebuffer(m.FRAMEBUFFER,Ct.frame),m.viewport(0,0,Ct.width,Ct.height);const o=pa(l,Ct,Ys.jitter);Lo=o.hero,Da(e,o.uniforms),m.drawArrays(m.TRIANGLES,0,3)}return e},frameLook:()=>nr(l,Lo),reveal:Un,over:dr,meanwhile:Ar,restart:()=>{l.walker=null,l.clock=0},bench:Yn});jn(gt);
