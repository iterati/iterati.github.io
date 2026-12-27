import{a as I,p as Ue,j as Pe,w as ot,C as Ce,n as at,f as it,H as me,k as de,l as st,m as ct,N as pe,o as ve,c as ut,s as be,q as lt,u as ft,T as ge,g as ht,r as mt,i as dt,v as pt,B as Ee,x as vt,y as bt}from"./palette-BDWCTPfe.js";import{p as gt,g as j,v as le,h as Et,d as wt,X as we,t as Tt,e as xt,b as Rt,H as Te,r as Ft,i as Mt}from"./midi-DunEP7Ly.js";const Ie={width:1920,height:1080},xe=2.5,Re=4;function yt(e){if(!e.length)return NaN;const n=[...e].sort((a,i)=>a-i),r=n.length>>1;return n.length%2?n[r]:(n[r-1]+n[r])/2}const St=e=>({run:0,since:e,gpu:[],frames:0,results:[]});function At(e,n,r,a){if(e.run>=n.length)return;const i=r-e.since;if(!(i<xe)&&(e.frames++,e.gpu.push(...a),!(i<xe+Re)))return e.results.push({...n[e.run],gpuMs:yt(e.gpu)*1e3,frames:e.gpu.length,fps:e.frames/Re}),e.run++,e.since=r,e.gpu=[],e.frames=0,e.run>=n.length?"done":"start"}const A=document.querySelector("canvas"),$=document.querySelector("#panel"),Q=document.querySelector("#knobs"),He=A.getContext("webgl2",{antialias:!1});if(!He)throw new Error("WebGL2 is not available");const o=He,D=new URLSearchParams(location.search),$e=o.getExtension("EXT_color_buffer_float")!==null&&!D.has("ldr"),_={texture:o.createTexture(),frame:o.createFramebuffer(),width:0,height:0};function Fe(e,n){if(e===_.width&&n===_.height)return;Object.assign(_,{width:e,height:n}),o.bindTexture(o.TEXTURE_2D,_.texture);const[r,a]=$e?[o.RGBA16F,o.HALF_FLOAT]:[o.RGBA8,o.UNSIGNED_BYTE];o.texImage2D(o.TEXTURE_2D,0,r,e,n,0,o.RGBA,a,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.bindFramebuffer(o.FRAMEBUFFER,_.frame),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,_.texture,0),o.bindFramebuffer(o.FRAMEBUFFER,null)}const J=D.get("bench");J!==null&&addEventListener("error",e=>{const n={label:`${D.get("label")??""}-error`,error:String(e.error?.message??e.message)};fetch(`http://localhost:${J}/`,{method:"POST",body:JSON.stringify(n)})});function In(e,n,r=()=>!0){if(J===null)return;let a=null;return{size:Ie,frame(i,t){if(!a){a=St(i),n(e[0].key);return}const s=e[a.run];if(s&&!r(s.key)){a.since=i;return}const l=At(a,e,i,t);l==="start"&&n(e[a.run].key),l==="done"&&kt(a)}}}async function kt(e){const n=o.getExtension("WEBGL_debug_renderer_info"),r=String(o.getParameter(n?n.UNMASKED_RENDERER_WEBGL:o.RENDERER)),a={label:D.get("label")??"",renderer:r,size:Ie,at:new Date().toISOString(),results:e.results};$.hidden=!1,$.innerHTML=`<b>bench done</b> · ${r}<br>${e.results.map(i=>`${i.key}: ${i.gpuMs.toFixed(1)} ms`).join(" · ")}`;try{await fetch(`http://localhost:${J}/`,{method:"POST",body:JSON.stringify(a)}),$.innerHTML+="<br>sent"}catch(i){$.innerHTML+=`<br>not sent: ${String(i)}`}}const _t=4,Dt=16,Lt=4*Dt,Ot=.05,Xe=16,Ge=()=>({since:0,changes:0,clockChanges:0,markT:0});function Nt(e,n,r,a){const i=r.filter(s=>s.t>e.markT);r.length&&(e.markT=Math.max(e.markT,r[r.length-1].t)),e.since+=Math.max(0,a);const t=e.changes>0&&e.since<Xe;return n&&i.length&&!t?(e.since=0,e.changes++,{kind:i.some(s=>s.kind==="track")?"track":"section",preset:!0}):e.since>=Lt?(e.since=0,e.changes++,{kind:"clock",preset:++e.clockChanges%_t===0}):null}const Hn=(e,n)=>(e+1)%n,fe=.2,Bt=14/1e3,Ut=25/1e3,Me=30,Pt=[60,120,144],ye=.05,Ct=1.5,te=60,It=.9,Ht=.8,$t=.75,Xt=24,We=.5,Z=3,Gt=2e6,Wt=e=>({level:e,sum:0,frames:0,since:0,dropped:-Z,missed:0,lateSum:0,best:1/0,rose:0,failed:1/0,failedAt:-1/0,fails:0,before:0,beforeMean:0,beforeMissed:0,waitUntil:-1/0,tick:0}),Se=e=>Pt.reduce((n,r)=>Math.abs(r-1/e)<Math.abs(n-1/e)?r:n),Kt=(e,n)=>Math.max(fe,Math.min(n,Math.sqrt(Gt/e)));function zt(e,n,r,a,i){const t={...e,sum:e.sum+n,frames:e.frames+1};if(t.level>a&&(t.level=a),r-e.since<We)return t;const s=t.sum/t.frames;if(t.sum=0,t.frames=0,t.since=r,s<=0)return t;const l=t.level*Math.sqrt(i/s);return s>i*1.15?(t.level=Math.max(fe,Math.max(l,t.level*Math.SQRT1_2)),t.dropped=r):s<i*.8&&r-e.dropped>Z&&(t.level=Math.min(a,l,t.level*1.1)),t}function jt(e,n,r,a,i){const t={...e,sum:e.sum+n,frames:e.frames+1};if(t.level>a&&(t.level=a),n>Ct*(i>0?1/i:Math.max(1/Se(e.best),e.tick))&&([t.missed,t.lateSum]=[t.missed+1,t.lateSum+n]),r-e.since<We)return t;const l=t.sum/t.frames,u=t.frames,m=t.missed,p=t.lateSum;if(u<10)return t;t.sum=0,t.frames=0,t.missed=0,t.lateSum=0,t.since=r,i<=0&&(t.best=Math.min(t.best,l)),t.tick>0&&l<t.tick*It&&(t.tick=0);const T=i>0?1/i:Math.max(1/Se(t.best),t.tick);r-t.failedAt>te*(t.fails>=2?2:1)&&(t.failed=1/0);const y=d=>{t.fails=r-t.failedAt<2*te?t.fails+1:1,t.failed=Math.min(t.failed,d),t.failedAt=r},v=m*2>u||u>m&&(l*u-p)/(u-m)>T*1.15;return m>0&&!v&&m*5<=u&&r<t.waitUntil?(t.rose=0,t.before=0):m>0||v?(t.rose>0?(y(t.level),t.level=t.rose,t.before=0):v&&i<=0&&t.before>0&&l<=1/Xt&&t.level**2<=t.before**2*(.5+1e-9)&&l>=t.beforeMean*(1-ye)?(t.tick=l,t.failed=1/0,t.level=t.before,t.before=0):!v&&t.before>0&&m*5<=u&&m>=t.beforeMissed*$t?(t.level=t.before,t.before=0,t.waitUntil=r+te):(!v&&t.before===0&&t.level<a&&y(t.level),(!v||t.before===0||l<t.beforeMean*(1-ye))&&([t.before,t.beforeMean,t.beforeMissed]=[t.level,l,m]),t.level=Math.max(fe,Math.min(t.level*(v?.9:Ht),Math.max(t.level*Math.sqrt(T/l),t.level*Math.SQRT1_2)))),t.rose=0,t.dropped=r):r-e.dropped>Z&&r>=t.waitUntil&&t.level<a&&t.level*1.1*1.1<=t.failed?(t.rose=t.level,t.level=Math.min(a,t.level*1.1),t.before=0):(t.rose=0,r-e.dropped>Z&&(t.before=0)),t}function qt(e,n,r){for(const[a,i]of r){const t=a.startsWith("k.")?e.findIndex(s=>s.id===a.slice(2)):-1;t>=0&&Number.isFinite(Number(i))&&(n[t].now=n[t].set=j(e[t],Number(i)))}return n}function $n(e,n){return{list:n,knobs:qt(n,gt(n),e),wander:e.get("wander")!==null,fly:e.get("still")===null,hands:!1,beats:Number(e.get("beat")??0),show:Pe(Number(e.get("beat")??0)),drift:0,level:0,travel:0,ahead:0,lastBeats:null,lastDrift:null,drive:Ge(),warm:0,seed:Number(e.get("k.wanderseed")??1),palPrev:Ue(I[0]),palFade:1,paletteAt:Math.max(0,I.indexOf(e.get("palette")??"")),fading:[],scale:1,sharp:null,stats:e.get("stats")!==null,lead:Number(e.get("lead")??0)||0,shown:e.get("clean")===null}}let h;function Xn(e){h=e}const ee=e=>{const n=h.list.findIndex(r=>r.id===e);return le(h.list[n],h.knobs[n].now)},Ke=()=>{const e=Ue(I[h.paletteAt]);return h.palPrev.map((n,r)=>n+(e[r]-n)*h.palFade)},Vt=()=>ot(Ke(),h.warm),Yt=()=>Vt().slice(0,3);function Ae(e){h.palPrev=Ke();for(const n of h.fading)n();h.paletteAt=e,h.palFade=0}const Qt={next:()=>Math.random()};function ze(e){let n=e>>>0;return()=>{n=n+1831565813>>>0;let r=n;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}function ke(e,n){let r=1,a=0;for(let i=e;i>0;i=Math.floor(i/n))r/=n,a+=r*(i%n);return a}function Jt(e,n){return{x:ke(e+1,2)-.5,y:ke(e+1,3)-.5,time:(e+.5)/n}}const Zt=.9,en=1.6,P=16,tn=3,ie=(e,n,r)=>e+(n-e)*r,X=e=>Math.min(1,Math.max(0,e)),je=e=>ie(Ce,Zt,X(e)),qe=e=>e<=.5?ie(Ce,1,2*X(e)):ie(1,en,2*X(e)-1);function nn(e){const n=X(e);return{travel:.06*n+.3*n*n,spread:1+1.6*n,hueDepth:.14*n,wave:.4*n+1.8*n*n,swell:.14*n,wanderBlend:Math.min(1,2*n),wanderSpeed:1+12*n,wanderReach:1+2*n,paletteEvery:n<.75?0:n<.95?4:2}}const _e=e=>{const n=X((e-Math.floor(e))*2.5);return Math.floor(e)+n*n*(3-2*n)};function rn(e,n,r,a){const i=X(e),t=Math.floor(ze(a*65537+Math.floor(n))()*4),s=n%P,l=n>=P?Math.max(0,1-s/tn):0;return{light:t===0?r:0,shape:t===1?r:0,wide:t===2?r:0,spark:t===3?r:0,build:i*(s/P)**3,surge:i*l*l}}const F=at(),C={fed:!1,flash:!1},O=()=>F.input!==null||C.fed,Ve=()=>Math.min(2,Math.sqrt(ee("speed"))),q=()=>(O()?F.presence:1)*ee("energy"),on=()=>qe(q())/(O()?1:je(q())),an=()=>O()?Math.min(1,Ve())*q():0,sn=()=>{const e=F.ear.heard;return F.input?[e.level,e.bass,e.mid,e.high,e.kick]:[0,0,0,0,0]},Ye=[];let De=!1,Le=!1;function Qe(){const e=a=>Ye.push([performance.now(),a,globalThis.__audio?.currentTime??-1]),n=F.ear.heard;n.onset&&e("k"),F.clock.kicked&&e("b"),n.breakdown&&!De&&e("B"),F.clock.dropped&&e("D"),F.clock.flash&&e("F"),De=n.breakdown;const r=F.feel.alive<.5;r!==Le&&e(r?"d":"u"),Le=r,F.clock.flash&&(C.flash=!0)}const cn=()=>Ye;function un(e,n,r){C.fed=!0,it(F,Uint8Array.from(e),n,r),Qe()}const se={on:D.get("ear")!==null},ne=[{name:"brightness",colour:"#ffd36f",of:e=>e.brightness},{name:"density",colour:"#6fe0ff",of:e=>e.density},{name:"warmth",colour:"#ff8f6f",of:e=>e.warmth}],ln={section:"#ffffff",track:"#ff9f2f"};function fn(e,n,r,a){e.clearRect(0,0,r,a),e.fillStyle="rgba(0, 0, 0, 0.8)",e.fillRect(0,0,r,a);const i=(a-8)/(ne.length+1),t=u=>r-(n.time-u)/me*r;e.font=`${Math.max(10,Math.round(i*.3))}px system-ui, sans-serif`,e.textBaseline="top",ne.forEach(({name:u,colour:m,of:p},T)=>{const y=4+T*i;e.fillStyle=m;for(const v of n.history){const d=p(v);e.fillRect(t(v.t),y+(i-2)*(1-d),Math.max(1,.1/me*r),(i-2)*d)}e.fillStyle="#cfe3ff",e.fillText(`${u} ${p(n.mood).toFixed(2)}`,6,y+1)});const s=4+ne.length*i,l=u=>s+(i-2)*(1-u);e.strokeStyle="#8fc4ff",e.lineWidth=2,e.beginPath(),n.history.forEach((u,m)=>m?e.lineTo(t(u.t),l(u.level)):e.moveTo(t(u.t),l(u.level))),e.stroke(),e.setLineDash([4,4]),e.lineWidth=1,e.strokeStyle="#ffffff99",e.beginPath(),e.moveTo(0,l(de)),e.lineTo(r,l(de)),e.stroke(),e.setLineDash([]),e.fillStyle="#cfe3ff",e.fillText(`change ${n.level.toFixed(2)}`,6,s+1),e.lineWidth=2;for(const u of n.marks)e.strokeStyle=ln[u.kind],e.beginPath(),e.moveTo(t(u.t),0),e.lineTo(t(u.t),a),e.stroke()}const K=document.querySelector("#ear"),hn=K.getContext("2d");function mn(e,n){K.hidden=!(se.on&&n),K.hidden||fn(hn,e,K.width,K.height)}const Gn={id:"speed",name:"speed",range:[0,3],init:1,curve:1.5},Wn={id:"energy",name:"energy",range:[0,1],init:.5,wander:0},Kn=[{id:"exposure",name:"brightness",range:[.25,4],init:1.4,curve:2,wander:0},{id:"bloom",name:"bloom",range:[0,1.5],init:.5,endsStay:!0},{id:"bloomThreshold",name:"bloom threshold",range:[0,3],init:.8},{id:"contrast",name:"contrast",range:[.7,1.5],init:1.15},{id:"saturation",name:"saturation",range:[0,1.8],init:1.25},{id:"shadowHue",name:"shadow tint hue",range:[0,1],init:.62},{id:"shadowTint",name:"shadow tint",range:[0,.1],init:.008,endsStay:!0},{id:"highlightHue",name:"highlight tint hue",range:[0,1],init:.08},{id:"highlightTint",name:"highlight tint",range:[0,.15],init:.02,endsStay:!0},{id:"aberration",name:"chromatic aberration",range:[0,.012],init:.0015,endsStay:!0},{id:"vignette",name:"vignette",range:[0,.8],init:.25,endsStay:!0},{id:"grain",name:"grain",range:[0,.12],init:.02,endsStay:!0}],dn={exposure:1.3,bloom:.9,bloomThreshold:1.6,contrast:1.05,saturation:1.1,shadowHue:.62,shadowTint:0,highlightHue:.08,highlightTint:0,aberration:0,vignette:.3,grain:.012},re=new Set,oe={dragging:!1};function pn(e,n,r){const a=new Set(n.params().filter(t=>t.choices).map(t=>t.id)),i=n.panel().filter(t=>!a.has(t)).map((t,s)=>({channel:1,control:Et+s,id:t}));return wt(e,()=>new Map([...xt(n,i)].map(([t,s])=>[`${we}|${t}`,s])),{inputs:()=>{},message:t=>{if(t.surface!==we||t.kind!=="cc")return;const s=Tt(n,i,t);s&&(n.set(s.id,s.value),r())}})}function zn(e){const{controls:n}=e,r=new Map(n.params().map(c=>[c.id,c]));function a(c,f){n.set(c,f),d()}const i=()=>a("palette",(n.get("palette")+1)%I.length);function t(){for(const[c,f]of Object.entries(dn)){const R=h.list.findIndex(S=>S.id===c);D.has(`k.${c}`)||(h.knobs[R].set=j(h.list[R],f),h.knobs[R].now=h.knobs[R].set)}}let s=null,l="";function u(c){Ft(c).then(f=>{s||(s=f,pn(f,n,d),l="",w())},f=>{l=`MIDI: ${f.message}`,w()})}Rt(u);const m=new Map,p=new Map;function T(){Q.replaceChildren(),m.clear(),p.clear();const c=document.createElement("b");c.textContent="knobs",Q.append(c);for(const f of n.panel()){const R=r.get(f);Q.append(R.choices?v(R,R.choices):y(R))}d()}function y(c){const f=document.createElement("label"),R=document.createElement("span");R.textContent=c.name;const S=document.createElement("input");Object.assign(S,{type:"range",min:"0",max:"1",step:"0.001"}),S.value=String(j(c,n.get(c.id))),S.addEventListener("input",()=>n.set(c.id,le(c,Number(S.value)))),S.addEventListener("change",()=>S.blur());const M=document.createElement("i");return f.append(R,S,M),m.set(c,{input:S,value:M,name:R}),f}function v(c,f){const R=document.createElement("label"),S=document.createElement("span");S.textContent=c.name;const M=document.createElement("select");return M.append(...f.map((G,rt)=>Object.assign(document.createElement("option"),{value:String(rt),textContent:G}))),M.value=String(n.get(c.id)),M.addEventListener("change",()=>{n.set(c.id,Number(M.value)),M.blur()}),R.append(S,M),p.set(c,M),R}function d(){Q.hidden=!h.shown;for(const[c,f]of p)f.value=String(n.get(c.id));for(const[c,{input:f,value:R,name:S}]of m){c.id==="speed"&&(S.textContent=O()?"music":c.name),document.activeElement!==f&&(f.value=String(j(c,n.get(c.id))));const M=n.now(c.id);R.textContent=Math.abs(M)<.1&&M!==0?M.toFixed(3):M.toFixed(2)}}const g=document.querySelector("#listen");let b="",k=[];function L(c=!1){g.hidden=!h.shown;const f=lt(F,performance.now()),R=`${ve?`<button data-act="computer" title="${ge.computer}">🖥 this computer</button>`:`<span class="dim">${pe}</span>`} <button data-act="file" title="${ge.file}">📁 file</button>`,M=`${F.input?`<span title="${F.input.label}">♪ ${F.input.label}</span> <button data-act="stop">stop</button>`:F.kind?`asking for ${ft[F.kind]}… <button data-act="stop">stop</button> · ${R}`:R}<div class="meter" title="level, bass, mids, highs and the kick">${["lvl","bass","mid","high","kick"].map(G=>`<span><i></i><b>${G}</b></span>`).join("")}</div><div class="note">${f}</div>`;M===b&&!c||(b=M,g.innerHTML=M,k=[...g.querySelectorAll(".meter i")])}function E(c,f){ut(F,c,f,performance.now(),be,()=>(L(),w())),L(),w()}g.addEventListener("click",c=>{const f=c.target.closest("button")?.dataset.act;f==="stop"?st(F):(f==="computer"||f==="file")&&E(f),c.target.closest("button")?.blur(),L(),w()}),addEventListener("dragover",c=>c.preventDefault()),addEventListener("drop",c=>{c.preventDefault();const f=c.dataTransfer?.files[0];f&&E("file",f)}),addEventListener("keydown",c=>{const f=c.key.toLowerCase();e.key(f)||(f==="f"?(h.fly=!h.fly,h.hands=!1):f==="n"?i():f==="c"&&Te&&!c.ctrlKey&&!c.metaKey?u():f==="i"?(ct(F,performance.now(),be,()=>(L(),w())),L()):f==="m"?se.on=!se.on:f==="h"?h.shown=!h.shown:f==="enter"?document.fullscreenElement?document.exitFullscreen():document.body.requestFullscreen():(re.add(f===" "?"space":f),h.hands=!0)),w()}),addEventListener("keyup",c=>re.delete(c.key===" "?"space":c.key.toLowerCase())),addEventListener("blur",()=>re.clear()),A.addEventListener("pointerdown",c=>{oe.dragging=!0,h.hands=!0,A.setPointerCapture(c.pointerId)}),A.addEventListener("pointerup",()=>oe.dragging=!1),A.addEventListener("pointermove",c=>{oe.dragging&&e.look(c.movementX*.004,-c.movementY*.004)});function w(){$.hidden=!h.shown;const c=n.panel().filter(G=>!r.get(G).choices).length,{title:f,first:R,after:S,wander:M}=e.help();$.innerHTML=`<b>${f}</b><br>
    ${R} · I listen to this computer or the file box, and stop · N next palette (${I[h.paletteAt]})${S}<br>
    ${ve?"this computer's sound: in the box, pick Entire screen, click the screen, and switch on 'Also share system audio' at the bottom<br>":`${pe}<br>`}
    drag to look · W A S D move · F ${h.fly?"stop drifting":"drift"} · M ear meter · G ${M} · H hide this · Enter full screen${Te?`<br>C connect the X-Touch Mini: its ${c===8?"8 knobs turn the 8":`first ${c} knobs turn the ${c}`} sliders`:""}${l&&`<br>${l}`}${U()}`}const x={frames:0,gpu:0,gpuFrames:0,since:0,text:""};function U(){return h.stats?`<br>${x.text}`:""}function N(c,f){x.frames++;for(const M of f)x.gpu+=M,x.gpuFrames++;if(c-x.since<.5)return;const R=x.frames/(c-x.since),S=x.gpuFrames?`${(x.gpu/x.gpuFrames*1e3).toFixed(1)} ms`:"not known here";x.text=`${R.toFixed(0)} frames a second · GPU ${S} a frame · drawing ${_.width}×${_.height}, shown at ${A.width}×${A.height}`,Object.assign(x,{frames:0,gpu:0,gpuFrames:0,since:c}),h.stats&&w()}return w(),{setLook:t,buildKnobs:T,showKnobs:d,drawListen:L,drawMeters:()=>sn().forEach((c,f)=>k[f]&&(k[f].style.transform=`scaleY(${Math.max(.04,c)})`)),measure:N,show:w}}const jn=`
vec3 toneOf(vec3 c) {
  c = max(c, 0.); // the hue shift can take a channel a little below nought
  return pow(c / (1. + c), vec3(1. / 2.2));
}
`,ce=5;function vn(e,n){return Array.from({length:ce},(r,a)=>({width:Math.max(1,e>>a+1),height:Math.max(1,n>>a+1)}))}function Oe(e,n){const r=[0,.3333333333333333,.6666666666666666].map(i=>Math.cos(2*Math.PI*(e-i))),a=.2126*r[0]+.7152*r[1]+.0722*r[2];return[(r[0]-a)*n,(r[1]-a)*n,(r[2]-a)*n]}const he=`#version 300 es
precision highp float;
precision highp int;
`,bn=`#version 300 es
precision highp float;
uniform sampler2D uImage;
out vec4 o;
void main() { o = texelFetch(uImage, ivec2(gl_FragCoord.xy), 0); }`,gn=`${he}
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
`,En=`${he}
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
`,wn=`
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
`,Tn=e=>`${he}#define HDR ${e?1:0}
uniform sampler2D uImage;
uniform vec2 uFrom; // the drawn picture's size
uniform vec2 uTo;   // the screen's
#if HDR
uniform sampler2D uBloom;
uniform float uStrength, uExposure;
${e?wn:""}
#endif
uniform float uContrast, uSaturation, uAberration, uVignette, uGrain;
uniform vec3 uShadow, uHighlight; // the tints (tintOf)
uniform uint uFrame;
uniform float uLevels; // the steps the dither is one of: 255 on the 8-bit screen, 1023 into the offline renderer's 10-bit master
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
  c += grain * uGrain * (1. - .7 * lumaOf(c)) + dither / uLevels;
  outColour = vec4(c, 1);
}
`,xn=["exposure","bloom","bloomThreshold","contrast","saturation","shadowHue","shadowTint","highlightHue","highlightTint","aberration","vignette","grain"],Rn=4096;function Fn(e,n,r,a=null){const i=n(Tn(r)),t=r?n(gn):null,s=r?n(En):null,l=r?Array.from({length:ce},()=>({texture:e.createTexture(),frame:e.createFramebuffer(),width:0,height:0})):[];let u=0;function m(y,v){vn(y,v).forEach((d,g)=>{const b=l[g];b.width===d.width&&b.height===d.height||(Object.assign(b,d),e.bindTexture(e.TEXTURE_2D,b.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,d.width,d.height,0,e.RGBA,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,b.frame),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,b.texture,0))})}function p(y,v,d){e.bindFramebuffer(e.FRAMEBUFFER,d.frame),e.viewport(0,0,d.width,d.height),e.bindTexture(e.TEXTURE_2D,v),e.uniform2f(y.u("uTo"),d.width,d.height),e.drawArrays(e.TRIANGLES,0,3)}function T(y,v){e.useProgram(t.program),e.uniform1i(t.u("uImage"),0),e.uniform1f(t.u("uThreshold"),v),l.forEach((d,g)=>{e.uniform1f(t.u("uFirst"),g===0?1:0),p(t,g===0?y:l[g-1].texture,d)}),e.useProgram(s.program),e.uniform1i(s.u("uImage"),0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let d=l.length-1;d>0;d--)p(s,l[d].texture,l[d-1]);e.disable(e.BLEND)}return function(v,d,g,b){if(!(i.ready()&&(!r||t.ready()&&s.ready())))return!1;const k=r&&g.bloom>0;e.activeTexture(e.TEXTURE0),k&&v.width>0&&(m(v.width,v.height),T(v.texture,g.bloomThreshold)),e.bindFramebuffer(e.FRAMEBUFFER,b.into??null),e.viewport(0,0,d.width,d.height);const{program:L,u:E}=i;return e.useProgram(L),e.bindTexture(e.TEXTURE_2D,v.texture),e.uniform1i(E("uImage"),0),e.uniform2f(E("uFrom"),v.width,v.height),e.uniform2f(E("uTo"),d.width,d.height),r&&(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l[0].texture),e.activeTexture(e.TEXTURE0),e.uniform1i(E("uBloom"),1),e.uniform1f(E("uStrength"),k?g.bloom/ce:0),e.uniform1f(E("uExposure"),g.exposure)),e.uniform1f(E("uContrast"),g.contrast),e.uniform1f(E("uSaturation"),g.saturation),e.uniform3fv(E("uShadow"),Oe(g.shadowHue,g.shadowTint)),e.uniform3fv(E("uHighlight"),Oe(g.highlightHue,g.highlightTint)),e.uniform1f(E("uAberration"),g.aberration),e.uniform1f(E("uVignette"),g.vignette),e.uniform1f(E("uGrain"),g.grain),e.uniform1f(E("uKick"),b.kick),e.uniform1f(E("uReveal"),b.reveal),e.uniform1f(E("uBreathe"),b.breathe),e.uniform1f(E("uStreak"),b.streak),e.uniform1f(E("uBlack"),b.black),e.uniform1f(E("uDrop"),b.drop),e.uniform1f(E("uFlash"),b.flash),e.uniform1f(E("uHueKeep"),b.hueKeep),e.uniform3fv(E("uTint"),b.tint),e.uniform3fv(E("uHeroC"),b.hero?b.hero.c:[0,0,1]),e.uniformMatrix3fv(E("uHeroM"),!1,b.hero?b.hero.m:[1,0,0,0,1,0,0,0,1]),e.uniform1f(E("uHeroD"),b.hero?b.hero.dist:0),e.uniform4fv(E("uFan"),b.show),u=b.frame??a??(u+1)%Rn,e.uniform1ui(E("uFrame"),u),e.uniform1f(E("uLevels"),b.into?1023:255),e.drawArrays(e.TRIANGLES,0,3),!0}}const Ne=9e4,ae=4e3;function Je(e,n,r){const a=e.message.trim()||"no log",i=a.length>ae?`${a.slice(0,ae)}
… (${a.length-ae} more characters)`:a;return`${r} couldn't build its lights on this device (${n}).

${i}`}const Mn="position:fixed;left:8px;right:8px;top:48px;max-height:70vh;overflow:auto;margin:0;padding:12px;z-index:10;font:12px/1.4 monospace;white-space:pre-wrap;word-break:break-word;color:#fdd;background:#300c;border:1px solid #c66;border-radius:6px;user-select:text";function Ze(e,n,r){r.texts.has(n)||(r.texts.add(n),r.box||(r.box=e.createElement("pre"),r.box.style.cssText=Mn,e.body.append(r.box)),r.box.textContent=[...r.texts].join(`

`))}const yn=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`,V=o.getExtension("KHR_parallel_shader_compile"),Sn=V?V.COMPLETION_STATUS_KHR:0,ue=D.has("bench"),z=[];let Y=0;const qn=()=>Y++,et={texts:new Set},tt=()=>{const e=o.getExtension("WEBGL_debug_renderer_info");return String(o.getParameter(e?e.UNMASKED_RENDERER_WEBGL:o.RENDERER))},An=e=>{Ze(document,Je(e,tt(),document.title),et),setTimeout(()=>{throw e})};function nt(e,n=0){const r=o.createProgram(),a=[o.VERTEX_SHADER,o.FRAGMENT_SHADER].map(p=>o.createShader(p));let i="waiting",t=0;const s=()=>{[yn,e].forEach((p,T)=>{o.shaderSource(a[T],p),o.compileShader(a[T]),o.attachShader(r,a[T])}),o.linkProgram(r),i="building",t=performance.now(),Y++};V||ue?s():z.push({order:n,issue:s});const l=()=>{Y++,o.getProgramParameter(r,o.LINK_STATUS)?i="ready":(i="failed",An(new Error(`${o.getProgramInfoLog(r)??"link failed"}
${a.map(p=>o.getShaderInfoLog(p)).join(`
`)}`)))},u=new Map,m={program:r,order:n,u:p=>{let T=u.get(p);return T===void 0&&u.set(p,T=o.getUniformLocation(r,p)),T},ready:()=>(i==="building"&&(!V||ue||o.getProgramParameter(r,Sn))&&l(),i==="building"&&performance.now()-t>Ne&&Ze(document,Je(new Error(`a shader has been building for over ${Ne/1e3} s and the driver has not said it is done`),tt(),document.title),et),i==="ready")};return kn.set(m,()=>i),m}const kn=new Map;let Be=0;const _n=!V&&!ue,Vn=()=>{const e=z.reduce((n,r)=>r.order<n.order?r:n,z[0]);e&&(_n&&++Be<4||(Be=0,z.splice(z.indexOf(e),1)[0].issue()))};function Yn(e,n,r,a){const i=[...e,...a.map(({id:u,name:m,choices:p})=>({id:u,name:m,range:[0,p.length-1],init:0,choices:p}))],t=u=>a.find(m=>m.id===u),s=u=>e.findIndex(m=>m.id===u),l=(u,m)=>t(u)?.get()??le(e[s(u)],n()[s(u)][m]);return{params:()=>i,panel:()=>r,get:u=>l(u,"set"),now:u=>l(u,"now"),set(u,m){const p=t(u);if(p)return p.set(m);n()[s(u)].set=j(e[s(u)],m)}}}const Qn=(e,...n)=>({type:e,value:n}),Jn=(e,n)=>({type:e,value:n});function Zn({program:e,u:n},r){o.useProgram(e);for(const[a,{type:i,value:t}]of Object.entries(r)){const s=n(a);i==="float"?o.uniform1fv(s,t):i==="int"?o.uniform1iv(s,t):i==="vec2"?o.uniform2fv(s,t):i==="vec3"?o.uniform3fv(s,t):i==="vec4"?o.uniform4fv(s,t):i==="mat3"?o.uniformMatrix3fv(s,!1,t):o.uniformMatrix4fv(s,!1,t)}}const W=D.has("render"),B={on:!1,sub:0,jitter:[0,0]},Dn=.5;function Ln(e){const{width:n,height:r}=e,a=new Float32Array(n*r*4);o.bindFramebuffer(o.FRAMEBUFFER,e.frame),o.readPixels(0,0,n,r,o.RGBA,o.FLOAT,a),o.bindFramebuffer(o.FRAMEBUFFER,null);const i=new Uint16Array(n*r*3);for(let l=0;l<r;l++)for(let u=0;u<n;u++)for(let m=0;m<3;m++)i[(l*n+u)*3+m]=Math.round(Math.min(1,Math.max(0,a[((r-1-l)*n+u)*4+m]))*65535);const t=new Uint8Array(i.buffer);let s="";for(let l=0;l<t.length;l+=32768)s+=String.fromCharCode(...t.subarray(l,l+32768));return btoa(s)}function On(e){const n=nt(bn),r={texture:o.createTexture(),frame:o.createFramebuffer(),width:0,height:0},a={texture:o.createTexture(),frame:o.createFramebuffer(),width:0,height:0};Object.assign(window,{renderReady:()=>n.ready(),renderBegin:i=>{for(const s of["EXT_float_blend","OES_texture_float_linear"])if(!o.getExtension(s))throw new Error(`the card lacks ${s}: no accumulation`);B.on=!0,Qt.next=ze(i),e.restart(),Object.assign(r,{width:_.width,height:_.height}),o.bindTexture(o.TEXTURE_2D,r.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA32F,r.width,r.height,0,o.RGBA,o.FLOAT,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.bindFramebuffer(o.FRAMEBUFFER,r.frame),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,r.texture,0);const t=o.canvas;Object.assign(a,{width:t.width,height:t.height}),o.bindTexture(o.TEXTURE_2D,a.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA16F,a.width,a.height,0,o.RGBA,o.HALF_FLOAT,null),o.bindFramebuffer(o.FRAMEBUFFER,a.frame),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,a.texture,0),o.bindFramebuffer(o.FRAMEBUFFER,null)},renderFrame:(i,t,s,l)=>{const u=i/t,m=v=>(u+v)*1e3;let p=0,T=null;l&&(o.bindFramebuffer(o.FRAMEBUFFER,r.frame),o.viewport(0,0,r.width,r.height),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT));for(let v=0;v<s;v++){const d=Jt(v,s),g=d.time*Dn/t;if(B.sub=g,e.step(m(g),g-p),p=g,!!l){if(B.jitter=[d.x,d.y],T=e.draw(m(g)),!T)throw new Error("the scene program is not ready");o.bindFramebuffer(o.FRAMEBUFFER,r.frame),o.viewport(0,0,r.width,r.height),o.useProgram(n.program),o.bindTexture(o.TEXTURE_2D,_.texture),o.uniform1i(n.u("uImage"),0),o.enable(o.BLEND),o.blendColor(1/s,1/s,1/s,1/s),o.blendFunc(o.CONSTANT_COLOR,o.ONE),o.drawArrays(o.TRIANGLES,0,3),o.disable(o.BLEND),o.finish()}}let y=null;return l&&(e.present(r,T,m(p),i,a.frame),y=Ln(a)),e.end(),B.sub=1/t,e.step(m(1/t),1/t-p),B.sub=0,B.jitter=[0,0],y}})}const er=()=>({canvas:[A.width,A.height],picture:[_.width,_.height],sharp:h.sharp?.level??null,contextLost:o.isContextLost()});function tr(e){const{page:n}=e;Object.assign(window,{setBeats:w=>h.beats=w,feedMusic:un,musicTrace:cn,earMarks:()=>F.sections.marks.map(w=>[Math.round(w.t),w.kind])});const r=D.get("frame"),a=D.get("level"),i=Fn(o,w=>nt(w,-1),$e,r===null?null:Number(r)),t=()=>Math.min(window.devicePixelRatio,2),s=()=>{h.sharp??=Wt(a===null?Kt(A.clientWidth*A.clientHeight*t()**2,h.scale):Number(a)),A.width=Math.round(A.clientWidth*t()),A.height=Math.round(A.clientHeight*t());const w=Math.min(1,h.sharp.level);e.bench?Fe(e.bench.size.width,e.bench.size.height):Fe(Math.max(1,Math.round(A.width*w)),Math.max(1,Math.round(A.height*w)))};new ResizeObserver(s).observe(A);let l=0;const u=ht(o);let m=performance.now();const p=D.get("wall")!==null,T=200,y=D.get("still")!==null&&r==="0",v=p?Ut:Bt;let d=!1,g=0,b=0;function k(w,x){F.input&&(mt(F,x),Qe()),n.drawListen(),n.drawMeters(),mn(F.sections,h.shown);const U=e.step({music:F,fed:C.fed,heldBeat:D.has("beat"),sub:B.sub},x,w),N=w/1e3;(U||h.wander||++l%10===0)&&n.showKnobs();const H=u.done();if(Y!==g&&([g,b]=[Y,2]),n.measure(N,H),e.bench)e.bench.frame(N,H);else if(h.sharp&&a===null){const c=h.sharp.level;if(u.available)for(const f of H)h.sharp=zt(h.sharp,f,N,h.scale,v);else b>0?b--:h.sharp=jt(h.sharp,x,N,h.scale,p?Me:0);h.sharp.level!==c&&(s(),n.show())}}function L(w){return e.drawScene(w)}function E(w,x,U,N,H){const{look:c,extra:f}=e.frameLook();i(w,A,c,{...f,reveal:e.reveal(x,U),frame:N,into:H})}requestAnimationFrame(function w(x){if(B.on)return;if(p&&x-m<1e3/Me-4){requestAnimationFrame(w);return}if(y&&!W&&x-m<T){requestAnimationFrame(w);return}const U=W?0:Math.min(.1,(x-m)/1e3);m=x,(!W||!d)&&k(W?0:x,U),d=!0,u.begin(),E(_,L(x),x),u.end(),C.flash=!1,requestAnimationFrame(w)}),W&&On({step:k,draw:L,present:E,restart:()=>{h.lastBeats=null,h.lastDrift=null,h.drive=Ge(),h.travel=0,h.ahead=0,e.restart?.()},end:()=>{C.flash=!1}}),n.setLook(),n.buildKnobs()}const Nn=e=>rn(e.level,e.beats,e.show.kick,e.seed),Bn=(e,n)=>O()||n.light>0?e.show.kick:.4*e.show.kick;function nr(e){const n=Nn(e);return{m:n,look:Object.fromEntries(xn.map(r=>[r,ee(r)])),extra:{kick:Bn(e,n),drop:e.show.drop,flash:C.flash&&q()>=dt?1:0,breathe:.04,black:.1,hueKeep:1,tint:Yt()}}}const Un=3;function rr(e,n,r){const a=n?1:0,i=e+(a-e)*(1-Math.exp(-r/Un));return Math.abs(a-i)<.001?a:i}function or(e,n,r,a,i){const{music:t}=n,s=a/1e3;Mt(e.list,e.knobs,r,s,e.wander),O()||pt(t,r,!1);const l=e.level=q(),u=nn(l),m=O()?Math.min(1,qe(l)):je(l);if(O()?e.beats=t.clock.beats+(e.lead+n.sub)*t.clock.bpm/60:n.heldBeat||(e.beats+=r*Ee*ee("speed")*m/60),e.show=Pe(e.beats,O()?t.clock.bpm:Ee),O()){const k=Math.min(1,Ve());e.show.tension=Math.min(1,e.show.tension*(1-k)+t.feel.tension*k),e.show.kick*=1-(1-t.feel.alive)*k,e.show.drop*=1-(1-t.feel.alive)*k}else e.show.tension=Math.max(e.show.tension,.85*(e.show.beat%P/P)**3);e.show.kick*=l,e.show.drop*=l;const p=e.lastBeats===null?0:Math.max(0,e.beats-e.lastBeats);e.lastDrift===null?e.drift=e.beats:e.drift=vt(e.drift,p,on()),e.show.tension=l*e.show.tension+(1-l)*bt(e.drift);const T=e.lastDrift===null?0:Math.max(0,e.drift-e.lastDrift);e.lastBeats!==null&&(e.travel+=u.travel*Math.min(4,Math.max(0,_e(e.beats)-_e(e.lastBeats)))),e.ahead+=(u.wanderSpeed-1)*T*i;const y=Math.floor(e.beats/P);u.paletteEvery&&e.lastBeats!==null&&y>Math.floor(e.lastBeats/P)&&y%u.paletteEvery===0&&Ae((e.paletteAt+1)%I.length);const v=e.lastBeats===null?0:e.beats-e.lastBeats,d=e.lastBeats,g=e.lastDrift,b=e.lastDrift===null?null:Nt(e.drive,O()&&l>=Ot,t.sections.marks,T);return b&&Ae((e.paletteAt+1)%I.length),e.palFade=Math.min(1,e.palFade+T/Xe),e.warm=(1-2*t.sections.mood.brightness)*an(),e.lastBeats=e.beats,e.lastDrift=e.drift,{change:b,pace:m,slowStep:T,passed:v,lastBeats:d,lastDrift:g}}export{on as A,F as B,an as C,Qn as D,Wn as E,Jn as F,O as G,Ve as H,Nn as I,q as J,Vt as K,rr as L,or as M,qe as N,er as O,Kn as P,tr as Q,Vn as R,Gn as S,jn as T,_ as U,Zn as V,B as W,Ke as X,Bn as Y,Ge as Z,nn as a,Qt as b,h as c,Hn as d,D as e,$e as f,o as g,re as h,kn as i,_n as j,ee as k,nt as l,ue as m,$n as n,Xn as o,oe as p,V as q,qn as r,ze as s,Yn as t,z as u,zn as v,Ae as w,In as x,qt as y,nr as z};
