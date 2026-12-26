import"./modulepreload-polyfill-B5Qt9EMX.js";import{C as $s,n as on,h as Ws,B as na,l as sa,v as It,a as Xs,s as To,o as Ks,b as nt,X as js,c as Vs,d as ra,t as Ys,e as Qs,p as an,w as Zs,H as nn,r as Js,f as er}from"./midi-BhnoSm-g.js";const lo={width:1920,height:1080},ia=2.5,la=4,tr=e=>e.map(t=>({space:t}));function or(e){if(!e.length)return NaN;const t=[...e].sort((a,s)=>a-s),o=t.length>>1;return t.length%2?t[o]:(t[o-1]+t[o])/2}const ar=e=>({run:0,since:e,gpu:[],frames:0,results:[]});function nr(e,t,o,a,s){if(e.run>=t.length)return;const n=o-e.since;if(n<ia||(e.frames++,e.gpu.push(...a),n<ia+la))return;const i=t[e.run];return e.results.push({...i,...s(i),gpuMs:or(e.gpu)*1e3,frames:e.gpu.length,fps:e.frames/la}),e.run++,e.since=o,e.gpu=[],e.frames=0,e.run>=t.length?"done":"start"}const x=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Tt=e=>Math.hypot(e[0],e[1],e[2]),U=(e,t,o=1)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o],R=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],pe=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],je=e=>{const t=Math.hypot(...e);return e.map(o=>o/t)},ee=126,co=4,sr=16,G=co*sr,ca=.25,ho=1/3,rr=30,ir=rr*ee*ho/60,sn=e=>ho+(1-ho)*Math.min(1,Math.max(0,e)),lr=(e,t,o)=>e+Math.max(0,t)*o,cr=e=>.5-.5*Math.cos(2*Math.PI*e/ir),rn=.5,ha=e=>e<0||e>=ca?0:(1-e/ca)**2;function ln(e,t=ee){const o=(e%G+G)%G,a=o%1,s=o/G;return{bpm:t,beat:o,beatPhase:a,barPhase:o%co/co,phrasePhase:s,kick:ha(a*60/t),tension:s**2.5,drop:o<1?ha(a*60/t):0}}const hr=.6,fr=e=>{const t=Math.min(1,Math.max(0,(e-.3)/.65));return t*t*(3-2*t)},ur=(e,t,o)=>Math.max(fr(t),e-Math.max(0,o)/hr),dr=(e,t)=>e!==null&&Math.floor(t/G)>Math.floor(e/G),mr=e=>2*Math.PI*e/G;function Ao(e){const t=je(e[0]),o=e.slice(1).map(je).filter(i=>Math.abs(x(i,t))<.999).sort((i,l)=>Math.abs(x(l,t))-Math.abs(x(i,t)))[0],a=x(o,t),s=je([o[0]-a*t[0],o[1]-a*t[1],o[2]-a*t[2]]);return{right:[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],up:s,ahead:t}}const fa=1/32,pr=.34,gr=1.5,ua=4,wr=6,vr=()=>({time:0,beats:0,bpm:ee,locked:!1,afterBreak:!0,lastFlash:-1/0,kicked:!1,flash:!1,dropped:!1});function br(e,t,o){e.time+=t;const a=e.beats;o.bpm!==void 0&&isFinite(o.bpm)&&((!e.locked||Math.abs(o.bpm-e.bpm)>ua)&&(e.afterBreak=!0),(!e.locked||Math.abs(o.bpm-e.bpm)>ua)&&(e.bpm+=(o.bpm-e.bpm)*(e.locked?1-Math.exp(-t/gr):1)),e.locked=!0),e.beats+=t*e.bpm/60,e.kicked=e.flash=e.dropped=!1,o.breakdown&&(e.afterBreak=!0);const s=.5*t*e.bpm/60;if(o.onset)if(e.afterBreak||!e.locked)o.drop?(e.dropped=!0,e.flash=e.time-e.lastFlash>=pr,e.beats=(Math.floor(e.beats/G)+1)*G+s):e.beats=Math.round(e.beats-s)+s,e.kicked=!0,e.lastFlash=e.time,e.afterBreak=!1;else{const n=Math.round(e.beats-s)-(e.beats-s);e.beats+=Math.max(-fa,Math.min(fa,.3*n)),e.bpm+=wr*n}!o.breakdown&&!e.kicked&&Math.floor(e.beats)>Math.floor(a)&&(e.kicked=!0,e.lastFlash=e.time)}const O=32,ye=40,fo=16e3,$e=16,Je=.5,yr=16,Er=.55,xr=.7*Je,da=8,kr=.02,Tr=4,Ar=32,Sr=16,Rr=2,Mr=.08,Fr=10,At=120,_r=.1,cn=()=>({time:0,bars:[],acc:new Float64Array(O),accTime:0,levels:[],level:0,barsSince:1/0,barsSinceTrack:1/0,tempoRef:0,tempoOff:0,shiftedAt:1/0,mood:{brightness:0,density:0,warmth:0},prev:new Float64Array(O),flux:{mean:0,sq:0},lastOnset:-1/0,rate:0,marks:[],history:[],nextSample:0});function Lr(e,t,o){for(let a=0;a<O;a++){const s=ye*(fo/ye)**(a/O),n=ye*(fo/ye)**((a+1)/O),i=Math.max(1,Math.floor(s/t)),l=Math.min(e.length-1,Math.max(i,Math.ceil(n/t)-1));let c=0;for(let f=i;f<=l;f++)c+=(e[f]/255)**2;o[a]=c/(l-i+1)}return o}function Or(e,t){let o=0,a=0;for(let n=0;n<O;n++)o+=e[n],a+=t[n];if(o<=0||a<=0)return 0;let s=0;for(let n=0;n<O;n++)s+=Math.abs(e[n]/o-t[n]/a);return s/2}const ma=e=>{const t=new Float64Array(O);for(const o of e)for(let a=0;a<O;a++)t[a]+=o[a]/e.length;return t};function Pr(e){if(e.length<2*$e)return 0;const t=e.length;return Math.min(1,Or(ma(e.slice(t-$e)),ma(e.slice(t-2*$e,t-$e)))/Er)}const Cr=e=>ye*(fo/ye)**((e+.5)/O),uo=e=>Math.min(1,Math.max(0,e));function Nr(e){let t=0,o=0,a=0;for(let s=0;s<O;s++){t+=e[s],o+=e[s]*(s/(O-1));const n=Cr(s);n>=150&&n<600&&(a+=e[s])}return t<=1e-9?null:{brightness:uo((o/t-.15)/.55),warmth:uo(a/t*3)}}const ht=(e,t,o,a)=>t+(e-t)*Math.exp(-a/o);function Ir(e,t,o,a,s){e.time+=a;const n=240/s,i=Lr(t,o,new Float64Array(O));let l=0;for(let p=0;p<O;p++)l+=i[p];if(l>1e-9){for(let p=0;p<O;p++)e.acc[p]+=i[p]/l*a;e.accTime+=a}let c=0;for(let p=0;p<O;p++)c+=Math.max(0,Math.sqrt(i[p])-Math.sqrt(e.prev[p]));e.prev.set(i);const f=Math.sqrt(Math.max(0,e.flux.sq-e.flux.mean**2)),u=c>Math.max(.15,e.flux.mean+2*f)&&e.time-e.lastOnset>=Mr;u&&(e.lastOnset=e.time);const m=1-Math.exp(-a/1);e.flux.mean+=(c-e.flux.mean)*m,e.flux.sq+=(c*c-e.flux.sq)*m,e.rate=ht(e.rate,u?1/Math.max(a,.001):0,n,a);const w=Nr(i),d=Rr*n;if(w&&(e.mood.brightness=ht(e.mood.brightness,w.brightness,d,a),e.mood.warmth=ht(e.mood.warmth,w.warmth,d,a)),e.mood.density=ht(e.mood.density,uo(e.rate/Fr),d,a),e.accTime>=n&&zr(e,s),e.time>=e.nextSample){for(e.nextSample=e.time+_r,e.history.push({t:e.time,...e.mood,level:e.level});e.history.length&&e.history[0].t<e.time-At;)e.history.shift();for(;e.marks.length&&e.marks[0].t<e.time-At;)e.marks.shift()}}function zr(e,t){for(let s=0;s<O;s++)e.acc[s]/=e.accTime;e.bars.push(Float64Array.from(e.acc)),e.bars.length>2*$e&&e.bars.shift(),e.acc.fill(0),e.accTime=0,e.barsSince++,e.barsSinceTrack++,e.shiftedAt++;const o=e.level;e.level=Pr(e.bars),e.levels.push(e.level),e.levels.length>da&&e.levels.shift(),e.level>=Je&&o<Je&&e.barsSince>=yr&&(e.barsSince=0,e.marks.push({t:e.time,kind:"section"})),e.tempoRef===0?e.tempoRef=t:Math.abs(t-e.tempoRef)/e.tempoRef>kr?++e.tempoOff>=Tr&&(e.tempoRef=t,e.tempoOff=0,e.shiftedAt=0):e.tempoOff=0,e.levels.length===da&&e.levels.every(s=>s>=xr)&&e.shiftedAt<=Ar&&e.barsSinceTrack>=Sr&&(e.barsSinceTrack=0,e.shiftedAt=1/0,e.marks.push({t:e.time,kind:"track"}))}const Dr=.12,pa=1.5,Br=8,Hr=1.2;function hn(e,t,o){e.presence+=((o?1:0)-e.presence)*(1-Math.exp(-t/Hr))}const qr=()=>({ear:on(),clock:vr(),sections:cn(),feel:{bass:0,mid:0,high:0,tension:0,alive:1},sweep:0,presence:0,kind:null,token:0,input:null,asked:0,error:"",lastSound:0});function fn(e,t,o,a){const s=Ws(e.ear,t,o,a);br(e.clock,a,s),hn(e,a,!s.breakdown),Ir(e.sections,t,o,a,e.clock.bpm);const n=e.feel,i=(m,w,d)=>w+(m-w)*Math.exp(-a/d),l=s.breakdown,c=Math.min(e.ear.time-e.ear.lastOnset,na),f=Math.max(0,(c-pa)/(na-pa));n.alive=i(n.alive,1-(1-Dr)*f,f>0?.6:.05),n.bass=l?i(n.bass,0,.3):s.bass,n.mid=l?i(n.mid,0,.3):s.mid,n.high=l?i(n.high,0,.3):s.high;const u=Br*4*60/e.clock.bpm;n.tension=i(n.tension,l?0:Math.min(1,s.level*1.6),u/2),e.sweep+=a*2*n.mid}const So=$s,Ur={computer:"this computer",file:"file"},ga={computer:"the music playing on this computer, no mic: in the box, pick Entire screen, click the screen, and switch on 'Also share system audio' at the bottom",file:"play a music file here, and listen to it"},un="this computer's sound: open in Chrome or Edge",Gr=3e3,$r=1e4,Wr=(e,t)=>{const o=t;return o?.name==="NotAllowedError"?e==="computer"?"the browser's share box was closed or refused: click this computer again, pick Entire screen and press Share":"the browser would not play the file: click the page once, then choose it again":o?.message||String(t)};function dn(e,t,o,a,s,n){e.input?.stop(),e.input=null;const i=++e.token;e.kind=t,e.error="",e.asked=a,s(t,o,()=>{i===e.token&&(e.input?.stop(),e.input=null,e.kind=null,e.error="it stopped: the sound it was hearing ended (sharing was stopped, or the file ended)",n())}).then(c=>{if(i!==e.token)return c.stop();e.input=c,e.lastSound=performance.now(),e.ear=on(),e.sections=cn()},c=>{i===e.token&&(e.kind=null,e.error=Wr(t,c))}).finally(n)}function mn(e){e.token++,e.input?.stop(),e.input=null,e.kind=null,e.error=""}function Xr(e,t,o,a){e.kind!==null?mn(e):dn(e,So?"computer":"file",void 0,t,o,a),a()}function Kr(e,t){return e.error?e.error:e.kind&&!e.input&&t-e.asked>$r?e.kind==="computer"?"still waiting for the share box: pick Entire screen, click the screen, and switch on 'Also share system audio', then Share":"still waiting: the file box may be open, or the browser holds the sound back until you click this page":e.input&&t-e.lastSound>Gr?e.kind==="computer"?"nothing is heard from this computer: share again and switch on 'Also share system audio' (pick Entire screen), and play something":"nothing is heard from the file: it is silent, or the browser holds its sound back until you click this page":""}const jr=e=>e.type.startsWith("audio/")||/\.(mp3|wav|flac|ogg|oga|m4a|aac|opus|weba)$/i.test(e.name);let ft=null;function Vr(){return new Promise(e=>{ft||(ft=Object.assign(document.createElement("input"),{type:"file",accept:"audio/*",hidden:!0}),document.body.append(ft));const t=ft;t.value="",t.onchange=()=>e(t.files?.[0]??null),t.oncancel=()=>setTimeout(()=>e(t.files?.[0]??null),400),t.click()})}const pn=async(e,t,o)=>{if(e==="computer")return sa({kind:"computer"},o);const a=t??await Vr();if(!a)throw new Error("no file was chosen");if(!jr(a))throw new Error(`${a.name} is not a music file`);return sa({kind:"file",file:a},o)};function Yr(e,t){if(!e.input)return;e.input.analyser.getByteFrequencyData(e.input.bins);let o=0;for(const a of e.input.bins)o=Math.max(o,a);o>2&&(e.lastSound=performance.now()),fn(e,e.input.bins,e.input.binHz,t)}const L=[{id:"speed",name:"speed",range:[0,3],init:1,curve:1.5},{id:"energy",name:"energy",range:[0,1],init:1,wander:0},{id:"lag",name:"time shift",range:[0,1/27],init:1/128,curve:3,wander:0},{id:"hueShift",name:"hue shift",range:[0,1/6],init:0,curve:2,wander:0},{id:"thick",name:"rod thickness",range:[.006,.14],init:.02,curve:1.6},{id:"lasers",name:"laser fans",range:[0,6],init:1},{id:"glow",name:"haze",range:[0,3],init:.2},{id:"reach",name:"how far it shows",range:[.6,.08],init:.4},{id:"exposure",name:"brightness",range:[.25,4],init:1.4,curve:2,wander:0},{id:"bloom",name:"bloom",range:[0,1.5],init:.5,endsStay:!0},{id:"bloomThreshold",name:"bloom threshold",range:[0,3],init:.8},{id:"contrast",name:"contrast",range:[.7,1.5],init:1.15},{id:"saturation",name:"saturation",range:[0,1.8],init:1.25},{id:"shadowHue",name:"shadow tint hue",range:[0,1],init:.62},{id:"shadowTint",name:"shadow tint",range:[0,.1],init:.008,endsStay:!0},{id:"highlightHue",name:"highlight tint hue",range:[0,1],init:.08},{id:"highlightTint",name:"highlight tint",range:[0,.15],init:.02,endsStay:!0},{id:"aberration",name:"chromatic aberration",range:[0,.012],init:.0015,endsStay:!0},{id:"vignette",name:"vignette",range:[0,.8],init:.25,endsStay:!0},{id:"grain",name:"grain",range:[0,.12],init:.02,endsStay:!0}],Qr=["speed","energy","palette","hueShift","lag","lasers","glow","thick","exposure"],Zr={exposure:1.3,bloom:.9,bloomThreshold:1.6,contrast:1.05,saturation:1.1,shadowHue:.62,shadowTint:0,highlightHue:.08,highlightTint:0,aberration:0,vignette:.3,grain:.012},Jr=e=>L.map((t,o)=>It(t,e[o].now)),St=e=>L.findIndex(t=>t.id===e),ei=`uniform float uKnob[${L.length}];
${L.map((e,t)=>`#define K_${e.id.replace(/[A-Z]/g,o=>"_"+o).toUpperCase()} uKnob[${t}]`).join(`
`)}
`,ge=[{id:"core",driver:"high",shapes:["width of the white core, in seam widths","sharpness of its edge","unused"]},{id:"halo",driver:"bass",shapes:["width of the wide halo, in tube-glows","share of the glow that is wide","swell on the kick"]},{id:"reflect",driver:"mid",shapes:["width of the gloss, room units","how far the spill reaches, room units","the spill, as a share of the gloss"]},{id:"pulse",driver:"tension",shapes:["length of a packet, times its own","how fast its tail dies, times its own","how far the colour runs on down its tail"]},{id:"haze",driver:"calm",shapes:["how soft far lines grow, per room unit","the fog left over at full weight (1 = none lifted)","unused"]},{id:"web",driver:"tension",shapes:["the distance the far lines begin at, room units","the length they take to arrive","unused"]}],ti=ge.length,Be=[{name:"wire",look:{core:{weight:1,range:.3,shape:[1.6,2,0]},halo:{weight:.3,range:.15,shape:[3,.3,.5]},reflect:{weight:.15,range:.1,shape:[.2,.15,.1]},pulse:{weight:1.6,range:.5,shape:[1,1,.3]},haze:{weight:0,range:0,shape:[.1,.5,0]},web:{weight:.6,range:.2,shape:[2.8,4,0]}}},{name:"glass",look:{core:{weight:.4,range:.2,shape:[1,1.5,0]},halo:{weight:1.5,range:.4,shape:[3.5,.5,.8]},reflect:{weight:.7,range:.4,shape:[.25,.25,.3]},pulse:{weight:.7,range:.3,shape:[1.4,.8,.15]},haze:{weight:.15,range:.1,shape:[.12,.6,0]},web:{weight:.8,range:.2,shape:[2.8,5,0]}}},{name:"haze",look:{core:{weight:.15,range:.1,shape:[.8,1,0]},halo:{weight:.8,range:.3,shape:[3.5,.45,.4]},reflect:{weight:.3,range:.2,shape:[.5,.45,.5]},pulse:{weight:.6,range:.3,shape:[1.8,.6,.1]},haze:{weight:1,range:.4,shape:[.12,.35,0]},web:{weight:1.3,range:.3,shape:[1.2,3,0]}}}],wa=e=>Math.max(0,Be.findIndex(t=>t.name===e)),oi=4,ai=4,ni=4*ai;function gn(e,t,o){const a=o*o*(3-2*o),s=(i,l)=>i+(l-i)*a,n={};for(const{id:i}of ge){const[l,c]=[e[i],t[i]];n[i]={weight:s(l.weight,c.weight),range:s(l.range,c.range),shape:l.shape.map((f,u)=>s(f,c.shape[u]))}}return n}const si=(e,t)=>Math.max(0,e.weight+e.range*(2*t-1)),va=["web","reflect","haze"];function ri(e,t){return ge.map(({id:o})=>{const a=va.indexOf(o);if(a<0)return 1;const s=Math.min(1,Math.max(0,e*va.length-a));return 1-t*(1-s)})}function ii(e,t,o=ge.map(()=>1)){return ge.flatMap(({id:a,driver:s},n)=>[si(e[a],t[s])*o[n],...e[a].shape])}function li(e,t,o){const a=s=>.5+(s-.5)*t;return{bass:a(e.bass),mid:a(e.mid),high:a(e.high),tension:o,calm:a(1-e.alive)}}const V=Object.keys(Xs),et=16,fe=6,ci=128,Rt=.6,wn=.12;function vn(e){const t=To(e,fe).map(o=>o.lch.map(a=>a.value));return Array.from({length:et},(o,a)=>{const s=a/(et-1)*(fe-1),n=Math.min(fe-2,Math.floor(s)),i=s-n,[l,c]=[t[n],t[n+1]],f=((c[2]-l[2])%360+540)%360-180,u=l[0]+(c[0]-l[0])*i,m=Math.max(Rt,u),w=l[1]+(c[1]-l[1])*i;return Ks([m,u<Rt?Math.max(w,wn):w,(l[2]+f*i+360)%360])}).flat()}function Ro(e){const t=To(e,fe).map(s=>{const[n,i,l]=s.lch.map(c=>c.value);return[Math.max(Rt,n),n<Rt?Math.max(i,wn):i,l]}),o=s=>!(s[2]>=15&&s[2]<=110);let a=0;return t.forEach((s,n)=>{(o(s)&&!o(t[a])||o(s)===o(t[a])&&s[1]>t[a][1])&&(a=n)}),1-a/(fe-1)}function bn(e){const t=To(e,fe).map(n=>n.lch.map(i=>i.value)),o=Math.round((1-Ro(e))*(fe-1)),a=n=>180-Math.abs(180-Math.abs(n[2]-t[o][2]));let s=o;return t.forEach((n,i)=>{a(n)>a(t[s])&&(s=i)}),1-s/(fe-1)}const ba=.15;function hi(e,t){const o=Math.min(1,Math.max(-1,t)),a=Math.max(0,o)*ba,s=Math.max(0,-o)*ba;return e.map((n,i)=>{const l=i%3,c=l===0?n*(1+a-s):l===2?n*(1-a+s):n*(1+.3*(a-s));return Math.min(1,c+s*(1-c))})}const ya=(e,t,o)=>({id:e,name:t,range:[0,o.length-1],init:0,choices:o});function fi(e,t,o){const a={palette:t,neon:o},s=[...L,ya("palette","palette",V),ya("neon","neon look",Be.map(i=>i.name))],n=(i,l)=>{if(i in a)return a[i].get();const c=L.findIndex(f=>f.id===i);return It(L[c],e()[c][l])};return{params:()=>s,panel:()=>[...Qr,"neon"],get:i=>n(i,"set"),now:i=>n(i,"now"),set(i,l){if(i in a)return a[i].set(l);const c=L.findIndex(f=>f.id===i);e()[c].set=nt(L[c],l)}}}function ui(e,t,o){const a=new Set(t.params().filter(n=>n.choices).map(n=>n.id)),s=t.panel().filter(n=>!a.has(n)).map((n,i)=>({channel:1,control:js+i,id:n}));return Vs(e,()=>new Map([...Qs(t,s)].map(([n,i])=>[`${ra}|${n}`,i])),{inputs:()=>{},message:n=>{if(n.surface!==ra||n.kind!=="cc")return;const i=Ys(t,s,n);i&&(t.set(i.id,i.value),o())}})}const Wt=(1+Math.sqrt(5))/2,He=[0,0,0,1],Y=(e,t,o)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+o*e[3]*t[3],st=(e,t)=>t===1?Math.cos(e):Math.cosh(e),me=(e,t)=>t===1?Math.sin(e):Math.sinh(e);function zt(e,t,o){const a=Y(e,t,o);return o===1?Math.acos(Math.min(1,Math.max(-1,a))):Math.acosh(Math.max(1,-a))}const _e=(e,t,o=1)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o,e[3]+t[3]*o],Le=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t],rt=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function te(e,t){const o=[0,0,0,0];for(let a=0;a<4;a++)for(let s=0;s<4;s++)o[s]+=e[a*4+s]*t[a];return o}function yn(e,t){const o=new Array(16).fill(0);for(let a=0;a<4;a++)for(let s=0;s<4;s++)for(let n=0;n<4;n++)o[a*4+s]+=e[n*4+s]*t[a*4+n];return o}function di(e,t){const o=new Array(16);for(let a=0;a<4;a++)for(let s=0;s<4;s++)o[a*4+s]=e[s*4+a]*(s===3?t:1)*(a===3?t:1);return o}function mi(e,t){const[o,a,s]=e,n=Math.cos(t),i=Math.sin(t),l=1-n;return[l*o*o+n,l*o*a+s*i,l*o*s-a*i,0,l*o*a-s*i,l*a*a+n,l*a*s+o*i,0,l*o*s+a*i,l*a*s-o*i,l*s*s+n,0,0,0,0,1]}function pi(e,t,o){const a=st(t,o),s=me(t,o),n=rt.slice();for(let i=0;i<3;i++){for(let l=0;l<3;l++)n[i*4+l]+=(a-1)*e[l]*e[i];n[i*4+3]=-o*s*e[i]}for(let i=0;i<3;i++)n[12+i]=s*e[i];return n[15]=a,n}function gi(e,t){const o=rt.slice(),a=[e[0],e[1],e[2],t*e[3]];for(let s=0;s<4;s++)for(let n=0;n<4;n++)o[s*4+n]-=2*e[n]*a[s];return o}const D=(()=>{const e=[];for(const o of[1,-1])for(const a of[Wt,-Wt])e.push([0,o,a],[o,a,0],[a,0,o]);const t=Math.hypot(1,Wt);return e.map(o=>o.map(a=>a/t))})();function wi(e,t){const o=(1+Math.cos(e))/(1-1/Math.sqrt(5));return t===1?Math.acos(Math.sqrt(o)):Math.acosh(Math.sqrt(o))}function vi(e,t,o){return o===1?[-Math.cos(t)*e[0],-Math.cos(t)*e[1],-Math.cos(t)*e[2],Math.sin(t)]:[-Math.cosh(t)*e[0],-Math.cosh(t)*e[1],-Math.cosh(t)*e[2],-Math.sinh(t)]}const bi=1/Math.sqrt(5),wt=(e,t)=>Math.abs(x(D[e],D[t])-bi)<1e-9;function yi(e,t){const o=[];for(let a=0;a<12;a++)for(let s=a+1;s<12;s++)for(let n=s+1;n<12;n++){if(!wt(a,s)||!wt(s,n)||!wt(a,n))continue;const i=[0,1,2].map(m=>D[a][m]+D[s][m]+D[n][m]),l=Math.hypot(...i),c=i.map(m=>m/l),f=x(D[a],c),u=t===1?Math.atan(Math.tan(e)/f):Math.atanh(Math.tanh(e)/f);o.push({at:[me(u,t)*c[0],me(u,t)*c[1],me(u,t)*c[2],st(u,t)],faces:[a,s,n]})}return o}function Xt(e,t,o,a,s){const n=wi(a,o),i=D.map(f=>vi(f,n,o)),l=D.map((f,u)=>{if(s==="mirror")return{normal:i[u],glue:gi(i[u],o),partner:u};const m=yn(pi(f,2*n,o),mi(f,s)),w=D.findIndex(d=>x(f,d)<-.99);return{normal:i[u],glue:di(m,o),partner:w}}),c=[];for(let f=0;f<12;f++)for(let u=f+1;u<12;u++)wt(f,u)&&c.push({faces:[f,u]});return{id:e,name:t,k:o,faces:l,edges:c,inradius:n,mirrored:s==="mirror"}}const Ei=[Xt("poincare","Poincaré dodecahedral space",1,2*Math.PI/3,Math.PI/5),Xt("mirrored","Mirrored dodecahedron",-1,Math.PI/2,"mirror"),Xt("seifert-weber","Seifert–Weber space",-1,2*Math.PI/5,3*Math.PI/5)];function En(e,t){let o=rt,a=t;for(let s=0;s<32;s++){let n=-1,i=-1e-12;if(e.faces.forEach((l,c)=>{const f=Y(a,l.normal,e.k);f<i&&([i,n]=[f,c])}),n<0)break;o=yn(e.faces[n].glue,o),a=te(e.faces[n].glue,a)}return o}const xn={right:[1,0,0,0],up:[0,1,0,0],forward:[0,0,1,0],pos:He},xi=(e,t,o,a)=>{const s=st(o,a),n=me(o,a);return{...e,pos:_e(Le(e.pos,s),e[t],n),[t]:_e(Le(e[t],s),e.pos,-a*n)}},W=xi;function Mo(e,t,o){const a=(c,f,u)=>[_e(Le(c,Math.cos(u)),f,Math.sin(u)),_e(Le(f,Math.cos(u)),c,-Math.sin(u))],[s,n]=a(e.forward,e.right,t),[i,l]=a(s,e.up,o);return{pos:e.pos,right:n,up:l,forward:i}}function it(e,t){const o=c=>Le(c,1/Math.sqrt(Math.abs(Y(c,c,t)))),a=o(e.pos),s=(c,f,u)=>_e(c,f,-Y(c,f,t)/u),n=o(s(e.forward,a,t)),i=o(s(s(e.right,a,t),n,1)),l=o(s(s(s(e.up,a,t),n,1),i,1));return{pos:a,forward:n,right:i,up:l}}function kn(e,t){const o=En(e,t.pos);return o===rt?t:it({pos:te(o,t.pos),right:te(o,t.right),up:te(o,t.up),forward:te(o,t.forward)},e.k)}rt.map(e=>-e);const ki=e=>e.k<0?1/0:e.id==="projective"?Math.PI:2*Math.PI;function Tn(e){const t=e.k,o=e.inradius,s=D.filter((l,c)=>D.findIndex(f=>l[0]+f[0]===0&&l[1]+f[1]===0&&l[2]+f[2]===0)>c).map((l,c)=>({a:He,u:[...l,0],lo:-o,hi:o,axis:c}));if(e.id==="projective")return s;const n=yi(o,t),i=[];return n.forEach((l,c)=>n.forEach((f,u)=>{if(u<=c||l.faces.filter(w=>f.faces.includes(w)).length<2)return;const m=_e(f.at,l.at,-Y(f.at,l.at,t)/t);i.push({a:l.at,u:Le(m,1/Math.sqrt(Y(m,m,t))),lo:0,hi:zt(l.at,f.at,t),axis:-1})})),[...s,...i]}const we=(e,t,o=0)=>e.flatMap(a=>[a,a.map(s=>-s)]).map(a=>({normal:je(a),dist:t(je(a)),screw:o})),oe=[1,-1],Ti={id:"rhombic",faces:we([[1,1,0],[1,-1,0],[0,1,1],[0,1,-1],[1,0,1],[1,0,-1]],()=>Math.SQRT2),corners:[...[0,1,2].flatMap(e=>oe.map(t=>[0,1,2].map(o=>o===e?2*t:0))),...oe.flatMap(e=>oe.flatMap(t=>oe.map(o=>[e,t,o])))],edge:Math.sqrt(3)},ut=Math.SQRT2/(Math.sqrt(3)/2),Ai={id:"truncated",faces:[...we([[1,1,1],[1,1,-1],[1,-1,1],[-1,1,1]],()=>Math.SQRT2),...we([[1,0,0],[0,1,0],[0,0,1]],()=>ut)],corners:[0,1,2].flatMap(e=>[0,1,2].filter(t=>t!==e).flatMap(t=>oe.flatMap(o=>oe.map(a=>{const s=[0,0,0];return s[t]=o*ut/2,s[3-e-t]=a*ut,s})))),edge:ut/Math.SQRT2},J=Math.SQRT2;function Si(e,t){return{id:e,faces:[...we([[1,0,0],[0,0,1]],()=>J),...we([[0,1,0]],()=>J,t)],corners:oe.flatMap(o=>oe.flatMap(a=>oe.map(s=>[o*J,a*J,s*J]))),edge:2*J}}const Kt=J/Math.cos(Math.PI/6);function Ri(e,t){return{id:e,faces:[...we([0,1,2].map(o=>[Math.cos(o*Math.PI/3),0,Math.sin(o*Math.PI/3)]),()=>J),...we([[0,1,0]],()=>J,t)],corners:oe.flatMap(o=>[0,1,2,3,4,5].map(a=>{const s=Math.PI/6+a*Math.PI/3;return[Kt*Math.cos(s),o*J,Kt*Math.sin(s)]})),edge:Kt}}const Mi=Si("half-turn",Math.PI),Fi=Ri("third-turn",2*Math.PI/3),An=[[1,0,0],[0,1,0],[0,0,1]],_i=(e,t)=>[x(e[0],t),x(e[1],t),x(e[2],t)],Li=(e,t)=>e.map(o=>[0,1,2].map(a=>o[0]*t[0][a]+o[1]*t[1][a]+o[2]*t[2][a]));function Oi(e,t){const o=Math.cos(t),a=Math.sin(t),[s,n,i]=e,l=1-o;return[[o+l*s*s,l*s*n-a*i,l*s*i+a*n],[l*s*n+a*i,o+l*n*n,l*n*i-a*s],[l*s*i-a*n,l*n*i+a*s,o+l*i*i]]}const Fo=e=>e.screw?Oi(e.normal,-e.screw):An,Pi=(e,t)=>e.faces.map(o=>o.dist-x(o.normal,t));function Ci(e,t){let o=t,a=An;for(let s=0;s<32;s++){const n=Pi(e,o),i=n.indexOf(Math.min(...n));if(n[i]>=0)break;const l=e.faces[i],c=Fo(l);o=_i(c,o.map((f,u)=>f-2*l.dist*l.normal[u])),a=Li(c,a)}return{pos:o,turn:a}}const Ni=e=>Math.atan2(e[0][2],e[0][0]);function Sn(e){const t=(s,n)=>Math.abs(x(s.normal,n)-s.dist)<1e-9,o=e.faces.filter((s,n)=>n%2===0).map((s,n)=>({a:s.normal.map(i=>-i*s.dist),w:s.normal,len:2*s.dist,axis:n})),a=[];return e.corners.forEach((s,n)=>e.corners.forEach((i,l)=>{if(l<=n||e.faces.filter(f=>t(f,s)&&t(f,i)).length<2)return;const c=Math.hypot(i[0]-s[0],i[1]-s[1],i[2]-s[2]);a.push({a:s,w:[(i[0]-s[0])/c,(i[1]-s[1])/c,(i[2]-s[2])/c],len:c,axis:-1})})),[...o,...a]}const mo=.8,F=e=>Number.isInteger(e)?`${e}.`:`${e}`,Ii=`
// ---- The rig ----
// Pillars: one down each axis, through the centre and out through the middle of a face. The glue carries the
// middle of a face to the middle of its partner, axis onto axis. A pillar ends at the outside of the first wall it meets
// (the neighbour's is its own copy, starting on the wall's other side), so across the glued rooms a rod reads as one line
// (it cycles whole, in pieces and gone, see "The rods' cycle" below). They are thin rods of black chrome with a seam of light down each side. Between beats the seam glows low;
// on a kick a packet of white-hot light leaves every room's centre and runs out along it, a tail behind it in the
// palette's first hue. A room further away is later (uLag seconds a room unit), and the packets travel at the speed
// that matches it (1 / uLag room units a second), so the beat runs out from room to room (each room's packets start at its
// own centre, a room's lag later) and away to infinity. The renderers meet the rods through rodCut (meetLines). The beams of light are drawn in the post layer.
// ---- The neon's layers (neonLooks.ts): weight, then three shape numbers, per layer ----
uniform vec4 uNeon[${ti}];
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
  float u = abs(fract(x * .5) * 2. - 1.) * float(${et-1});
  int i = min(int(u), ${et-2});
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
// A rod's colour where the ray meets it: along (room units from the centre), round (radians), its axis, its radius,
// a pixel's size there, the beat there and the distance there, and edge, how lit a cut's end is here (rodCut: 1 on the
// cut's lit end, 0 elsewhere). Black chrome: only a rim, a thin streak and the seams.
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
  return c + seam * 3.5 * L_HALO.x * (seamLight(abs(along), beat, away, foot * 10.) + A * (.07 + .5 * uShow.z) * calm);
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
  float out_ = length(q) - ${F(mo)};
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
  float out_ = length(q) - ${F(mo)};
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
`,zi=`
vec3 toneOf(vec3 c) {
  c = max(c, 0.); // the hue shift can take a channel a little below nought
  return pow(c / (1. + c), vec3(1. / 2.2));
}
`,po=5;function Di(e,t){return Array.from({length:po},(o,a)=>({width:Math.max(1,e>>a+1),height:Math.max(1,t>>a+1)}))}function Ea(e,t){const o=[0,.3333333333333333,.6666666666666666].map(s=>Math.cos(2*Math.PI*(e-s))),a=.2126*o[0]+.7152*o[1]+.0722*o[2];return[(o[0]-a)*t,(o[1]-a)*t,(o[2]-a)*t]}const _o=`#version 300 es
precision highp float;
precision highp int;
`,Bi=`#version 300 es
precision highp float;
uniform sampler2D uImage;
out vec4 o;
void main() { o = texelFetch(uImage, ivec2(gl_FragCoord.xy), 0); }`,Hi=`${_o}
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
`,qi=`${_o}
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
`,Ui=`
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
`,Gi=e=>`${_o}#define HDR ${e?1:0}
uniform sampler2D uImage;
uniform vec2 uFrom; // the drawn picture's size
uniform vec2 uTo;   // the screen's
#if HDR
uniform sampler2D uBloom;
uniform float uStrength, uExposure;
${e?Ui:""}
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
`,$i=["exposure","bloom","bloomThreshold","contrast","saturation","shadowHue","shadowTint","highlightHue","highlightTint","aberration","vignette","grain"],Wi=4096;function Xi(e,t,o,a=null){const s=t(Gi(o)),n=o?t(Hi):null,i=o?t(qi):null,l=o?Array.from({length:po},()=>({texture:e.createTexture(),frame:e.createFramebuffer(),width:0,height:0})):[];let c=0;function f(w,d){Di(w,d).forEach((p,g)=>{const v=l[g];v.width===p.width&&v.height===p.height||(Object.assign(v,p),e.bindTexture(e.TEXTURE_2D,v.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,p.width,p.height,0,e.RGBA,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,v.frame),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,v.texture,0))})}function u(w,d,p){e.bindFramebuffer(e.FRAMEBUFFER,p.frame),e.viewport(0,0,p.width,p.height),e.bindTexture(e.TEXTURE_2D,d),e.uniform2f(w.u("uTo"),p.width,p.height),e.drawArrays(e.TRIANGLES,0,3)}function m(w,d){e.useProgram(n.program),e.uniform1i(n.u("uImage"),0),e.uniform1f(n.u("uThreshold"),d),l.forEach((p,g)=>{e.uniform1f(n.u("uFirst"),g===0?1:0),u(n,g===0?w:l[g-1].texture,p)}),e.useProgram(i.program),e.uniform1i(i.u("uImage"),0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let p=l.length-1;p>0;p--)u(i,l[p].texture,l[p-1]);e.disable(e.BLEND)}return function(d,p,g,v){if(!(s.ready()&&(!o||n.ready()&&i.ready())))return!1;const T=o&&g.bloom>0;e.activeTexture(e.TEXTURE0),T&&d.width>0&&(f(d.width,d.height),m(d.texture,g.bloomThreshold)),e.bindFramebuffer(e.FRAMEBUFFER,v.into??null),e.viewport(0,0,p.width,p.height);const{program:_,u:b}=s;return e.useProgram(_),e.bindTexture(e.TEXTURE_2D,d.texture),e.uniform1i(b("uImage"),0),e.uniform2f(b("uFrom"),d.width,d.height),e.uniform2f(b("uTo"),p.width,p.height),o&&(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l[0].texture),e.activeTexture(e.TEXTURE0),e.uniform1i(b("uBloom"),1),e.uniform1f(b("uStrength"),T?g.bloom/po:0),e.uniform1f(b("uExposure"),g.exposure)),e.uniform1f(b("uContrast"),g.contrast),e.uniform1f(b("uSaturation"),g.saturation),e.uniform3fv(b("uShadow"),Ea(g.shadowHue,g.shadowTint)),e.uniform3fv(b("uHighlight"),Ea(g.highlightHue,g.highlightTint)),e.uniform1f(b("uAberration"),g.aberration),e.uniform1f(b("uVignette"),g.vignette),e.uniform1f(b("uGrain"),g.grain),e.uniform1f(b("uKick"),v.kick),e.uniform1f(b("uReveal"),v.reveal),e.uniform1f(b("uBreathe"),v.breathe),e.uniform1f(b("uStreak"),v.streak),e.uniform1f(b("uBlack"),v.black),e.uniform1f(b("uDrop"),v.drop),e.uniform1f(b("uFlash"),v.flash),e.uniform1f(b("uHueKeep"),v.hueKeep),e.uniform3fv(b("uTint"),v.tint),e.uniform3fv(b("uHeroC"),v.hero?v.hero.c:[0,0,1]),e.uniformMatrix3fv(b("uHeroM"),!1,v.hero?v.hero.m:[1,0,0,0,1,0,0,0,1]),e.uniform1f(b("uHeroD"),v.hero?v.hero.dist:0),e.uniform4fv(b("uFan"),v.show),c=v.frame??a??(c+1)%Wi,e.uniform1ui(b("uFrame"),c),e.uniform1f(b("uLevels"),v.into?1023:255),e.drawArrays(e.TRIANGLES,0,3),!0}}const Ki=e=>{const t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]},Rn=[];for(let e=0;e<4;e++)for(let t=e+1;t<4;t++)for(const o of[1,-1]){const a=[0,0,0,0];a[e]=1,a[t]=o,Rn.push(Ki(a))}const ji=[0,1,2,3].map(e=>{const t=[0,0,0,0];return t[e]=1,t}),Vi=[...Rn,...ji],jt=5,dt=64,Vt={xw:1,yw:2,breathe:2},xa={zw:.9,xz:.4},Yi=.08,Mn=1.25,Ae=Math.SQRT2,ka=2*Ae,Ve=80,X=7;function Qi(e){const t=e.faces.filter((o,a)=>a%2===0);return{axes:t.map(o=>o.normal),halves:t.map(o=>o.dist)}}const Ta={axes:D.filter((e,t)=>D.findIndex(o=>e[0]+o[0]===0&&e[1]+o[1]===0&&e[2]+o[2]===0)>t),halves:[0,1,2,3,4,5].map(()=>Ae)},Zi=()=>{const e=[];for(const[t,o]of Vi.entries()){const a=o.flatMap((n,i)=>Math.abs(n)>1e-9?[i]:[]),s=a.length>1?`c${a[0]}.xyz * .70710678 ${o[a[1]]<0?"-":"+"} c${a[a.length-1]}.xyz * .70710678`:`c${a[0]}.xyz`;e.push(`  m = ${s}; l = max(length(m), 1e-3); gF[${t}] = vec4(m / l, (${t<12?"reach.x":"reach.y"}) / l); longest = max(longest, l);`)}return e.join(`
`)},Ji=(e,t,o=!1)=>e.replace(`#version 300 es
`,`#version 300 es
#define HDR ${t?1:0}
${o?`#define LITE 1
`:""}`),Aa=30,Fn=`
${ei}
uniform float uGemDecay; // the gem's light lost a room unit (the room's own: CHOICES, gemDecay; .3 unless it asks for less)
uniform float uWebFog;   // the flat web's fog scale (CHOICES, webFog; 1 unless the room asks for a thinner one)
uniform int uFaces; // how many faces the room has: also 0 for a loop's start, so the compiler cannot unroll it (the gem's taps)
uniform mat3 uRig;      // the rig's frame in the room's map: columns right, up, ahead (the axis the eye looks down)
uniform vec3 uPal[${et}]; // the palette now, worked out once a frame (state.ts, paletteNow; palette.ts)
uniform float uPalPhase;   // how far round the palette the picture has slowly drifted
uniform float uRodPos;     // where on the palette the rods start: the stop whose hue is furthest from the gem's (palette.ts, rodStop)
uniform float uGemPos;     // where on the palette the gem's faces are: its brightest, cleanest stop (palette.ts, gemStop)
uniform vec3 uShow; // beats into the phrase (0 to 64), beats a minute, tension (0 to 1): show.ts
uniform vec2 uSlow; // the slow clock (stepShow.ts, state.drift): its beat in the phrase (0 to 64) and its pace, a share of the music's beats (1 at full energy). The breath, the turn and the packets' drift run on it; the kick stays on uShow
uniform vec4 uHear; // what the music does (music.ts, Feel): the bass (the gem's size, the seams' width), the highs (the seams' sparkle), how alive the picture is (1; low in a breakdown), the energy: how strong the kicks and the packets are (0 calm, no thump; 1 the full show)
uniform float uHideHere; // 1: the room the eye is in is left empty, so only its copies show
uniform float uLag;        // seconds of delay for every room unit a ray has come
uniform vec4 uAxis[${X}];     // the lines through opposite faces' centres, in the room's frame, and how far out their faces are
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
  float m = mod(b, ${F(dt)});
  return smoothstep(8., 16., m) - smoothstep(40., 48., m);
}
void turnSlice(float T) {
  gSliceT = T;
  float b = uSlow.x + (T - uTime) * uShow.y * uSlow.y / 60.;
  float k = sliceMorph(b);
  vec2 reach = vec2(1. + ${F(jt-1)} * smoothstep(.5, 1., k), ${F(jt)} - ${F(jt-1)} * smoothstep(0., .5, k));
  float xw = TAU * ${F(Vt.xw)} * b / ${F(dt)}, yw = TAU * ${F(Vt.yw)} * b / ${F(dt)} + .5;
  mat2 A = turn2(xw), B = turn2(yw), C = turn2(${F(xa.zw)}), D = turn2(${F(xa.xz)});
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
${Zi()}
  // the radius is scaled by the longest turned normal, so the nearest face is at r whichever way the solid is turned
  for (int i = 0; i < 16; i++) {
    gF[i].w = min(gF[i].w * longest, 12.);
  }
  gBreath = 1. + ${F(Yi)} * sin(TAU * ${F(Vt.breathe)} * b / ${F(dt)});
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
${Ii}

${zi}
// what the scene writes, once the ray is done: its light and, as the picture can hold them (post.ts), either that
// light as it is with the ray's distance in alpha, or tone mapped. unit: the renderer's ray distance to a room unit.
vec4 sceneOut(vec3 colour, float clear, float unit) {
#if HDR
  float dist = min(gDepth / unit + clear * ${F(Aa)}, ${F(Aa)});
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
`;function Lo(e){const{yaw:t,pitch:o}=e,a=[Math.sin(t)*Math.cos(o),Math.sin(o),Math.cos(t)*Math.cos(o)],s=[Math.cos(t),0,-Math.sin(t)],n=[a[1]*s[2]-a[2]*s[1],a[2]*s[0]-a[0]*s[2],a[0]*s[1]-a[1]*s[0]];return{right:s,up:n,forward:a}}const _n={next:()=>Math.random()};function Ln(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function Sa(e,t){let o=1,a=0;for(let s=e;s>0;s=Math.floor(s/t))o/=t,a+=o*(s%t);return a}function el(e,t){return{x:Sa(e+1,2)-.5,y:Sa(e+1,3)-.5,time:(e+.5)/t}}const tl=.35,mt=96,Ra=320,ol=3,On=(e,t)=>t.part==="weight"?e[t.layer].weight:e[t.layer].shape[t.part];function al(e){const t=Ln(e),o=[];for(const{id:a}of ge)for(const s of["weight",0,1,2]){const n=Be.map(f=>On(f.look,{layer:a,part:s})),[i,l]=[Math.min(...n),Math.max(...n)],c={layer:a,part:s,lo:i,hi:l,periods:[mt+t()*(Ra-mt),mt+t()*(Ra-mt)],phases:[t(),t()]};l>i&&o.push(c)}return o}const Ma=new Map,nl=e=>{let t=Ma.get(e);return t||Ma.set(e,t=al(e)),t};function sl(e,t,o){const a=(Math.sin(2*Math.PI*(o/t.periods[0]+t.phases[0]))+Math.sin(2*Math.PI*(o/t.periods[1]+t.phases[1])))/2;return Math.min(t.hi,Math.max(t.lo,e+tl*(t.hi-t.lo)*a))}function rl(e,t,o){const a=t?1:0,s=e+(a-e)*(1-Math.exp(-o/ol));return Math.abs(a-s)<.001?a:s}function il(e,t,o,a=1){if(a<=0)return e;const s={};for(const{id:n}of ge)s[n]={...e[n],shape:[...e[n].shape]};for(const n of nl(t.seed)){const i=sl(On(e,n),n,o*t.speed);n.part==="weight"?s[n.layer].weight=i:s[n.layer].shape[n.part]=i}return a>=1?s:gn(e,s,a)}const Pn=e=>Number(e.get("k.wander")??0);function ll(e){const t=Pn(e);return{speed:Number.isFinite(t)&&t>0?t:1,seed:Number(e.get("k.wanderseed")??1)}}const Fa=e=>Pn(e)>0,cl=[{name:"STEPS (flat)",live:"#define STEPS 220",deep:"#define STEPS 440",in:"flat",what:"ray steps a pixel, flat spaces"},{name:"STEPS (curved)",live:"#define STEPS 200",deep:"#define STEPS 400",in:"curved",what:"ray steps a pixel, curved spaces"},{name:"WALLS_END",live:"const float WALLS_END = 6., WALLS_FADE = 2.;",deep:"const float WALLS_END = 14., WALLS_FADE = 2.;",in:"curved",what:"walls a ray crosses before the neon light is gone (the live fade over the last two walls is kept)"},{name:"FAR_DETAIL",live:"#define FAR_DETAIL 6.",deep:"#define FAR_DETAIL 1000.",in:"both",what:"room units out to which the gem is drawn whole, with its inner detail, not as a slab"},{name:"reach",live:"the space's own (2 to 9 rooms)",deep:"twice that",what:"rooms away a ray looks (frame.ts, REACH_SCALE)"},{name:"laps",live:"1 (neon) or 2",deep:"4",what:"passes of the sphere a ray makes (state.ts, LAPS)"},{name:"lite programs",live:"the opening picture",deep:"none",what:"a frame is drawn only by the full program (the render waits for it)"}],hl=2,fl=4;function ul(e,t){return cl.filter(o=>o.in===t||o.in==="both").reduce((o,a)=>o.replace(a.live,a.deep),e)}const dl=16,ml=4*dl,pl=.05,Cn=16,Nn=()=>({since:0,changes:0,clockChanges:0,markT:0});function gl(e,t,o,a){const s=o.filter(i=>i.t>e.markT);o.length&&(e.markT=Math.max(e.markT,o[o.length-1].t)),e.since+=Math.max(0,a);const n=e.changes>0&&e.since<Cn;return t&&s.length&&!n?(e.since=0,e.changes++,{kind:s.some(i=>i.kind==="track")?"track":"section",preset:!0}):e.since>=ml?(e.since=0,e.changes++,{kind:"clock",preset:++e.clockChanges%oi===0}):null}const wl=(e,t,o)=>e<o&&o<=t,vl=(e,t)=>(e+1)%t,Oo=.2,bl=14/1e3,yl=25/1e3,In=30,El=[60,120,144],_a=.05,xl=1.5,Yt=60,kl=.9,Tl=.8,Al=.75,Sl=24,zn=.5,Mt=3,Rl=2e6,Ml=e=>({level:e,sum:0,frames:0,since:0,dropped:-Mt,missed:0,lateSum:0,best:1/0,rose:0,failed:1/0,failedAt:-1/0,fails:0,before:0,beforeMean:0,beforeMissed:0,waitUntil:-1/0,tick:0}),La=e=>El.reduce((t,o)=>Math.abs(o-1/e)<Math.abs(t-1/e)?o:t),Fl=(e,t)=>Math.max(Oo,Math.min(t,Math.sqrt(Rl/e)));function _l(e,t,o,a,s){const n={...e,sum:e.sum+t,frames:e.frames+1};if(n.level>a&&(n.level=a),o-e.since<zn)return n;const i=n.sum/n.frames;if(n.sum=0,n.frames=0,n.since=o,i<=0)return n;const l=n.level*Math.sqrt(s/i);return i>s*1.15?(n.level=Math.max(Oo,Math.max(l,n.level*Math.SQRT1_2)),n.dropped=o):i<s*.8&&o-e.dropped>Mt&&(n.level=Math.min(a,l,n.level*1.1)),n}function Ll(e,t,o,a,s){const n={...e,sum:e.sum+t,frames:e.frames+1};if(n.level>a&&(n.level=a),t>xl*(s>0?1/s:Math.max(1/La(e.best),e.tick))&&([n.missed,n.lateSum]=[n.missed+1,n.lateSum+t]),o-e.since<zn)return n;const l=n.sum/n.frames,c=n.frames,f=n.missed,u=n.lateSum;if(c<10)return n;n.sum=0,n.frames=0,n.missed=0,n.lateSum=0,n.since=o,s<=0&&(n.best=Math.min(n.best,l)),n.tick>0&&l<n.tick*kl&&(n.tick=0);const m=s>0?1/s:Math.max(1/La(n.best),n.tick);o-n.failedAt>Yt*(n.fails>=2?2:1)&&(n.failed=1/0);const w=p=>{n.fails=o-n.failedAt<2*Yt?n.fails+1:1,n.failed=Math.min(n.failed,p),n.failedAt=o},d=f*2>c||c>f&&(l*c-u)/(c-f)>m*1.15;return f>0&&!d&&f*5<=c&&o<n.waitUntil?(n.rose=0,n.before=0):f>0||d?(n.rose>0?(w(n.level),n.level=n.rose,n.before=0):d&&s<=0&&n.before>0&&l<=1/Sl&&n.level**2<=n.before**2*(.5+1e-9)&&l>=n.beforeMean*(1-_a)?(n.tick=l,n.failed=1/0,n.level=n.before,n.before=0):!d&&n.before>0&&f*5<=c&&f>=n.beforeMissed*Al?(n.level=n.before,n.before=0,n.waitUntil=o+Yt):(!d&&n.before===0&&n.level<a&&w(n.level),(!d||n.before===0||l<n.beforeMean*(1-_a))&&([n.before,n.beforeMean,n.beforeMissed]=[n.level,l,f]),n.level=Math.max(Oo,Math.min(n.level*(d?.9:Tl),Math.max(n.level*Math.sqrt(m/l),n.level*Math.SQRT1_2)))),n.rose=0,n.dropped=o):o-e.dropped>Mt&&o>=n.waitUntil&&n.level<a&&n.level*1.1*1.1<=n.failed?(n.rose=n.level,n.level=Math.min(a,n.level*1.1),n.before=0):(n.rose=0,o-e.dropped>Mt&&(n.before=0)),n}const Dn=e=>e.hand??1,Po=.5,Oa=.15,Co=.3,go=.12,Bn=8,Pa=2,K=32,No=64,pt=80*Math.PI/180,Ol=.005,P=e=>R(e,1/(Tt(e)||1)),Se=(e,t)=>P(U(e,t,-x(e,t)));function tt(e,t,o){const a=Math.min(1,Math.max(-1,x(e,t))),s=Math.acos(a);return s<1e-6?P(U(R(e,1-o),t,o)):P(U(R(e,Math.sin((1-o)*s)/Math.sin(s)),t,Math.sin(o*s)/Math.sin(s)))}const Hn=(e,t)=>Math.acos(Math.min(1,Math.max(-1,x(P(e),P(t))))),ae=e=>{const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function ne(e,t=0){let o=(Math.imul(e|0,2654435761)^Math.imul((t|0)+2135587861,2246822507))>>>0;return o=Math.imul(o^o>>>15,739982445)>>>0,o=Math.imul(o^o>>>12,695872825)>>>0,((o^o>>>15)>>>0)/4294967296}const Ca=e=>P(pe(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));function Io(e,t,o){const a=Tt(e.pos),s=P(e.pos),n=Se(e.up,s);return{arrive:e,r:a,a:s,m:pe(n,s),n,omega:t,seed:o,corr:0,hold:1,shrink:0,since:-1/0}}const qn=2,Un=(e,t)=>ae(t/e.hold)*ae((t-e.since)/qn);function Gn(e,t){const o=Math.floor(Math.max(0,t));let a=0;for(let s=0;s<o;s++)a+=e.omega*(.4+.8*ne(e.seed,s));return a+e.omega*(.4+.8*ne(e.seed,o))*ae(t-o)+e.corr*Un(e,t)}const Pl=4;function Oe(e,t){const o=Gn(e,t),a=U(R(e.a,Math.cos(o)),e.m,Math.sin(o)),s=ae(t/Pl),n=tt(e.arrive.look,R(a,-1),s);return{pos:R(a,e.r*(1-e.shrink*Un(e,t))),look:n,up:Se(tt(e.arrive.up,e.n,s),n),hand:e.arrive.hand}}const zo=(e,t)=>{const o=1-t,[a,s,n,i]=[o*o*o,3*o*o*t,3*o*t*t,t*t*t];return[a*e[0][0]+s*e[1][0]+n*e[2][0]+i*e[3][0],a*e[0][1]+s*e[1][1]+n*e[2][1]+i*e[3][1],a*e[0][2]+s*e[1][2]+n*e[2][2]+i*e[3][2]]},Cl=(e,t)=>{const o=1-t,a=[3*o*o,6*o*t,3*t*t];return P([0,1,2].map(s=>a[0]*(e[1][s]-e[0][s])+a[1]*(e[2][s]-e[1][s])+a[2]*(e[3][s]-e[2][s])))},Nl=e=>1-(1-Math.min(1,Math.max(0,e)))**2,$n=(e,t)=>e.dash?Nl(t):ae(t),Qt=.4,Il=.2;function Wn(e,t){const o=e.dash?e.from.look:tt(e.from.look,R(P(zo(e.pts,ae(Math.min(t,Qt)))),-1),ae(t/Il));return tt(o,Cl(e.pts,$n(e,t)),e.dash?ae(t):ae((t-Qt)/(1-Qt)))}function wo(e,t){const o=Wn(e,t);return{pos:zo(e.pts,$n(e,t)),look:o,up:Se(tt(e.from.up,e.upEnd,ae(t)),o),hand:e.from.hand}}const Do=(e,t)=>t+e.beats*e.cross;function zl(e,t){for(let a=1;a<=64;a++){if(!e.through(wo(t,a/64).pos,t.face))continue;let s=(a-1)/64,n=a/64;for(let i=0;i<30;i++){const l=(s+n)/2;e.through(wo(t,l).pos,t.face)?n=l:s=l}return n}return 1}function Dl([e,t,o,a],s=24){let n=1/0,i=0,l=0,c=0;for(let f=0;f<=s;f++){const u=f/s,m=1-u,w=m*m*m,d=3*m*m*u,p=3*m*u*u,g=u*u*u,v=w*e[0]+d*t[0]+p*o[0]+g*a[0],T=w*e[1]+d*t[1]+p*o[1]+g*a[1],_=w*e[2]+d*t[2]+p*o[2]+g*a[2],b=v*v+T*T+_*_;b<n&&(n=b,i=v,l=T,c=_)}return Math.hypot(i,l,c)-Po}function Bl(e,t,o,a,s=60){let n=1/0;for(let i=0;i<=s;i++){const l=e.gaps(zo(t.pts,i/s));if(l.shape<o||l.rods<a)return null;n=Math.min(n,l.shape)}return n}function Hl(e,t,o,a,s=30){const n=c=>c*s*o/(60*t);let i=0,l=e(0);for(let c=1;c<=s&&n(i)<=a;c++){const f=e(c/s);i=Math.max(i,Hn(l,f)),l=f}return n(i)}function Bo(e,t){return{pass:Oa+(Co-Oa)*(.1+.8*ne(e+11,t)),side:ne(e+5,t)<.5?-1:1}}function de(e){let t=e.next();for(;!t.done;)t=e.next();return t.value}const ql=300,Ul=8e3,Gl=.25;function*Ho(e,t,o,a){const s=e.faces[o],n=s.dir;if(a.dash&&!a.tempos&&Hn(t.look,n)*a.bpm/(60*Pa)>pt*(1+1e-6))return null;const i=Ca(n),l=pe(n,i),c=Se(t.up,n),f=[...Array(8).keys()].sort((u,m)=>ne(a.seed,u*7+1)-ne(a.seed,m*7+1));for(const u of a.via?[a.via[0]]:f)for(const m of a.via?[a.via[1]]:[.3,.2,.42,.55]){const w=u/8*2*Math.PI,d=U(R(i,Math.cos(w)),l,Math.sin(w)),p=P(U(R(n,s.half),d,m)),g=e.hit(o,p);if(yield 10,g===null)continue;const v=R(p,g+Ol);if(!e.through(v,o))continue;const T=U(v,t.pos,-1),_=R(U(v,t.pos),.5),b=Tt(Se(_,P(T)))>.001?Se(_,P(T)):Ca(P(T)),H=a.pass;let N=null,se=R(b,a.side);const qe=I=>[t.pos,U(U(t.pos,T,1/3),se,I),U(v,n,-Tt(T)/3),v],Gs=I=>{const ue=qe(I),Z={pos:v,look:n,up:c,hand:t.hand};return{face:o,from:t,pts:ue,upEnd:c,end:Z,arrive:e.glue(o,Z),pass:0,beats:a.dash?Pa:Bn,dash:!!a.dash,via:[u,m],cross:1}},Bt=I=>Dl(qe(I))-H;for(const I of[1,-1]){se=R(b,a.side*I);let ue=0,Z=Bt(0);Math.abs(Z)<.02&&(N=0);for(let Ue=.1;N===null&&Ue<=2.5;Ue+=.15){const oa=Bt(Ue);if(Z*oa<=0){let Ut=ue,Gt=Ue;for(let aa=0;aa<14;aa++){const $t=(Ut+Gt)/2;Bt($t)*Z>0?Ut=$t:Gt=$t}N=(Ut+Gt)/2}[ue,Z]=[Ue,oa]}if(N!==null)break}if(N===null)continue;const ce=Gs(N),Jo=Hl(I=>Wn(ce,I),ce.beats,a.bpm,a.tempos?1/0:pt);yield 30;const ea=a.bpm*pt/Jo;if(Jo>pt){a.tempos&&(a.tempos.over=Math.max(a.tempos.over,ea));continue}const ta=Bl(e,ce,H-.06,go+.04);if(yield 60,ta===null)continue;ce.pass=ta,ce.cross=zl(e,ce),yield 30;const Ht=Io(ce.arrive,0,0);let qt=!0;for(let I=0;I<=40&&qt;I++){const ue=-1.3+I/40*4,Z=e.gaps(R(U(R(Ht.a,Math.cos(ue)),Ht.m,Math.sin(ue)),Ht.r));(Z.rods<go+.04||Z.shape<Co)&&(qt=!1),yield 1}if(qt)return a.tempos&&(a.tempos.upTo=Math.min(a.tempos.upTo,ea)),ce}return null}const Xn=e=>.03+.03*e;function $l(e,t,o){const a=Io(o,Xn(0),t),s={env:e,seed:t,room:0,orbit:a,at:0,since:0,leg:null,legAt:0,faces:[],back:-1,prefer:-1,pending:null,pendingDash:!1,lastMoveAt:-1/0,pose:Oe(a,0),job:null,ahead:[],moves:[]};return s.job=Kn(s,126,K-Bn,K,0),s}function Na(e,t){for(;e.job&&t>0;){const o=e.job.next();o.done?e.job=null:t-=o.value}}function*Kn(e,t,o,a,s){if(e.ahead=[],yield*Wl(e,t,o,s),o<1)return;const n=(Math.floor(s/K)+1)*K,i=n/16,l=Oe(e.orbit,a);for(const c of n%No===0?[!1,!0]:[!1]){const f={over:0,upTo:1/0},u=(yield*he(e,l,t,i,c,!1,f))??(yield*he(e,l,t,i,c,!0,f));u&&e.ahead.push({face:u.face,via:u.via,block:i,dash:c,until:a,tempos:f})}}function*he(e,t,o,a,s,n=!1,i){const l=e.env.faces.length,c=[...Array(l).keys()].filter(d=>n||d!==e.back);c.sort((d,p)=>ne(e.seed,e.room*97+d)-ne(e.seed,e.room*97+p));const u=(e.faces.length>=2&&e.faces[0]===e.faces[1]&&!n?c.filter(d=>d!==e.faces[0]):c).sort((d,p)=>+(p===e.prefer)-+(d===e.prefer)),{pass:m,side:w}=Bo(e.seed,a);for(const d of u){const p=yield*Ho(e.env,t,d,{pass:m,side:w,bpm:o,seed:e.seed+e.room,dash:s,tempos:i});if(p)return p}return null}function*Wl(e,t,o,a){if(e.prefer=-1,o<1)return;const s=e.at,n={...e.orbit},i=Gn(n,o),l=e.faces.length>=2&&e.faces[0]===e.faces[1],c=[...Array(e.env.faces.length).keys()].filter(p=>p!==e.back&&!(l&&p===e.faces[0])).sort((p,g)=>ne(e.seed+3,e.room*97+p)-ne(e.seed+3,e.room*97+g)),f=(Math.floor(a/K)+1)*K,{pass:u,side:m}=Bo(e.seed,f/16),w=f%No===0,d=()=>{for(let p=0;p<=24;p++){const g=e.env.gaps(Oe(n,(o+1)*p/24).pos);if(g.rods<go+.04||g.shape<Co)return!1}return!0};for(const[p,g]of[[.03,0],[.05,0],[.05,.12],[.05,.25]]){n.shrink=g;for(const v of c){const T=R(e.env.faces[v].dir,-1),_=x(T,n.a),b=x(T,n.m);if(Math.hypot(_,b)<.35)continue;let H=Math.atan2(b,_)-i;if(H-=2*Math.PI*Math.round(H/(2*Math.PI)),Math.abs(H)>p*o)continue;n.corr=H,n.hold=o;const N=d();if(yield 25,!!N&&(yield*Ho(e.env,Oe(n,o),v,{pass:u,side:m,bpm:t,seed:e.seed+e.room,dash:w}))){e.prefer=v;const se=e.at>s?Math.min(e.at-e.since,o-qn):-1/0;Object.assign(e.orbit,{corr:n.corr,hold:n.hold,shrink:n.shrink,since:se});return}}}}function Xl(e,t,o,a,s,n,i){e.at+=Math.max(0,t);const l=Math.floor(o/16),c=Math.floor(o/K),f=s?o%No:o-c*K,u=!s&&a!==null&&c>Math.floor(a/K)&&e.at-e.lastMoveAt>K/2,m=s||u;m&&(e.job&&(Na(e,1/0),e.orbit.since=-1/0),e.pending=e.at-Math.max(0,f),e.pendingDash=e.pendingDash||s);const w=m||Math.floor(e.at*2)!==Math.floor((e.at-t)*2);if(e.pending!==null&&w&&(s||e.leg===null)){if(e.leg===null)Kl(e,m?Math.max(0,f):0,e.at-e.pending,c,i,l,e.pendingDash,m)&&(e.pending=null);else{e.prefer=e.leg.face;const d=de(he(e,e.pose,i,l,!0))??de(he(e,e.pose,i,l,!0,!0));d&&(e.leg=d,e.legAt=e.at-Math.max(0,f),e.moves.push({at:e.legAt,grid:-1,late:e.at-e.pending,dash:!0,cross:Do(d,e.legAt)})),e.pending=null}e.pending===null&&(e.pendingDash=!1)}if(e.leg&&e.at-e.legAt>=e.leg.beats){const d=e.leg;e.faces.unshift(d.face),e.back=e.env.faces[d.face].partner,e.orbit=Io(d.arrive,Xn(n),e.seed+31*e.room),e.since=e.legAt+d.beats,e.room++,e.leg=null;const p=K-d.beats;e.job=Kn(e,i,p,p,o)}return Na(e,Math.max(ql,Ul*t)),e.pose=e.leg?wo(e.leg,(e.at-e.legAt)/e.leg.beats):Oe(e.orbit,e.at-e.since),e.pose}function Kl(e,t,o,a,s,n,i,l){const c=Oe(e.orbit,e.at-e.since),f=e.ahead.find(w=>w.dash===i&&w.block===n&&s>w.tempos.over&&s<=w.tempos.upTo&&Math.abs(e.at-e.since-w.until)<Gl);let m=(f?de(Ho(e.env,c,f.face,{...Bo(e.seed,n),bpm:s,seed:e.seed+e.room,dash:i,via:f.via})):null)??de(he(e,c,s,n,i))??de(he(e,c,s,n,i,!0));return!m&&i&&l&&(i=!1,m=de(he(e,c,s,n,!1))??de(he(e,c,s,n,!1,!0))),m?(e.leg=m,e.legAt=e.at-t,e.lastMoveAt=e.at,e.moves.push({at:e.legAt,grid:a,late:Math.max(0,o),dash:i,cross:Do(m,e.legAt)}),!0):!1}const Zt=e=>Ei.find(t=>t.id===e),ie=[{key:"1",name:"Poincaré dodecahedral space (the Poincaré homology sphere) · spherical, 120 rooms",space:Zt("poincare"),fog:.3,reach:6},{key:"2",name:"Seifert–Weber space · hyperbolic, a 3/10 turn",space:Zt("seifert-weber"),fog:.18,reach:4},{key:"3",name:"Rhombic dodecahedral space · flat",flat:Ti,reach:9,gemDecay:.15,webFog:.5},{key:"4",name:"Third-turn space · flat, a hexagonal prism, floor to ceiling with a third turn",flat:Fi,reach:2},{key:"5",name:"Half-turn space · flat, a cube, floor to ceiling with a half turn",flat:Mi,reach:2},{key:"6",name:"Mirrored dodecahedron · hyperbolic, every wall a mirror",space:Zt("mirrored"),fog:.22,reach:4},{key:"7",name:"Truncated octahedral space · flat",flat:Ai,reach:3},{key:"8",name:"The ring · a torus flown inside, Hilbert band, gyroid and beads (8 again for the next wall)",ring:!0,reach:1}],jl=[0,1/256,1/128,1/64,1/27],Vl=[0,1/48,1/24,1/12,1/6];function jn(){return{pos:[.9,.35,-.9],yaw:-.5,pitch:-.12}}function Yl(e){return{choice:ie.find(t=>t.key===e.get("space"))??ie[1],cam:jn(),frame:xn,ringLeave:!1,ringWant:null,ringLook:(t=>t==="beads"||t==="gyroid"?t:"hilbert")(e.get("k.ring")),rodSteady:e.get("k.rodsteady")!=="0",hideHere:e.get("away")!==null,fly:e.get("still")===null,hands:!1,roll:0,beats:Number(e.get("beat")??0),show:ln(Number(e.get("beat")??0)),drift:0,lastBeats:null,lastDrift:null,drive:Nn(),switchTo:null,warm:0,apart:0,gemPrev:Ro(V[0]),rodPrev:bn(V[0]),palPrev:vn(V[0]),palFade:1,paletteAt:Math.max(0,V.indexOf(e.get("palette")??"")),neon:{from:Be[wa(e.get("neon"))].look,to:wa(e.get("neon")),k:1},rigA:0,scale:1,sharp:null,laps:e.has("deep")?fl:Math.min(2,Math.max(1,Number(e.get("laps")??1)||2)),deep:e.has("deep"),knobs:Vn(an(L),e),wander:e.get("wander")!==null,lookWander:ll(e),lookWanderOn:Fa(e),lookWanderBlend:Fa(e)?1:0,clock:0,walker:null,walkFor:"",walk:null,pending:null,stats:e.get("stats")!==null,lead:Number(e.get("lead")??0)||0,shown:e.get("clean")===null}}let h;function Ql(e){h=Yl(e),qo()}function Vn(e,t){for(const[o,a]of t){const s=o.startsWith("k.")?L.findIndex(n=>n.id===o.slice(2)):-1;s>=0&&Number.isFinite(Number(a))&&(e[s].set=e[s].now=nt(L[s],Number(a)))}return e}function qo(){const e=h.choice.space;if(!e)return;let t=Mo(xn,-.5,-.12);t=W(t,"forward",-e.inradius*.85,e.k),t=W(t,"up",e.inradius*.2,e.k),h.frame=it(t,e.k)}const le=e=>It(L[St(e)],h.knobs[St(e)].now),Yn=()=>le("lag"),Zl=()=>le("hueShift"),Uo=()=>{const e=vn(V[h.paletteAt]);return h.palPrev.map((t,o)=>t+(e[o]-t)*h.palFade)},Qn=()=>hi(Uo(),h.warm),Go=()=>gn(h.neon.from,Be[h.neon.to].look,h.neon.k),Zn=()=>il(Go(),h.lookWander,h.drift,h.lookWanderBlend),Jn=()=>h.rodPrev+(bn(V[h.paletteAt])-h.rodPrev)*h.palFade,es=()=>h.gemPrev+(Ro(V[h.paletteAt])-h.gemPrev)*h.palFade;function ts(e){h.palPrev=Uo(),h.gemPrev=es(),h.rodPrev=Jn(),h.paletteAt=e,h.palFade=0}function os(e){h.neon={from:Go(),to:e,k:0}}const Jl=()=>Qn().slice(0,3),Ia=new Map,za=e=>Ia.get(e)??Ia.set(e,Qi(e)).get(e),Jt=(e,t)=>[x(e[0],t),x(e[1],t),x(e[2],t)];function ec(e){const t=Sn(e),o=(a,s)=>e.faces.every((n,i)=>i===s||n.dist-x(n.normal,a)>=0);return{faces:e.faces.map((a,s)=>({dir:a.normal,half:a.dist,partner:s^1})),through:(a,s)=>e.faces[s].dist-x(e.faces[s].normal,a)<0&&o(a,s),hit:(a,s)=>{const n=x(e.faces[a].normal,s);return n>.05?e.faces[a].dist/n:null},gaps:a=>{let s=1/0,n=1/0;for(let i=0;i<t.length;i++){const l=t[i],c=a[0]-l.a[0],f=a[1]-l.a[1],u=a[2]-l.a[2],m=Math.min(l.len,Math.max(0,c*l.w[0]+f*l.w[1]+u*l.w[2])),w=c-l.w[0]*m,d=f-l.w[1]*m,p=u-l.w[2]*m;if(w*w+d*d+p*p>n)continue;const g=Math.hypot(w,d,p);g<s&&(s=g,n=g*g*(1+1e-9))}return{shape:Math.hypot(a[0],a[1],a[2])-Po,rods:s}},glue:(a,s)=>{const n=e.faces[a],i=Fo(n);return{pos:Jt(i,tc(s.pos,n.normal,-2*n.dist)),look:Jt(i,s.look),up:Jt(i,s.up),hand:s.hand}}}}const tc=(e,t,o)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o];function as(e){const t=P(pe(Math.abs(e[1])<.9?[0,1,0]:[1,0,0],e));return[t,pe(e,t)]}function oc(e,t,o){const a=Math.hypot(...e),s=P(e),[n,i]=as(s);return{f:W({right:[...n,0],up:[...i,0],forward:[...s,0],pos:He},"forward",a*o,t),dir:s,b1:n,b2:i}}const eo=(e,t)=>{const[o,a,s]=[x(t,e.dir),x(t,e.b1),x(t,e.b2)];return[0,1,2,3].map(n=>o*e.f.forward[n]+a*e.f.right[n]+s*e.f.up[n])};function ns(e,t,o,a,s,n=1){const i=oc(e,a,s),l=eo(i,t),c=eo(i,o),f=eo(i,R(pe(o,t),n));return{pos:i.f.pos,right:f,up:c,forward:l}}function ac(e,t,o){const a=e.pos[3],s=t===1?Math.acos(Math.min(1,a)):Math.acosh(Math.max(1,a)),n=P([e.pos[0],e.pos[1],e.pos[2]]),[i,l]=as(n),c=[n[0]*Ye(s,t),n[1]*Ye(s,t),n[2]*Ye(s,t),-t*vo(s,t)],f=d=>{const p=Y(d,c,t);return[0,1,2].map(g=>p*n[g]+x(d.slice(0,3),i)*i[g]+x(d.slice(0,3),l)*l[g])},u=f(e.forward),m=f(e.up),w=x(f(e.right),pe(m,u))<0?-1:1;return{pos:R(n,s/o),look:u,up:m,hand:w}}const Ye=st,vo=me;function nc(e){const t=e.k,o=e.inradius/Ae,a=Tn(e),s=i=>{const l=Math.hypot(i[0],i[1],i[2]),c=1/(l||1),f=vo(l*o,t);return[i[0]*c*f,i[1]*c*f,i[2]*c*f,Ye(l*o,t)]},n=i=>P([-e.faces[i].normal[0],-e.faces[i].normal[1],-e.faces[i].normal[2]]);return{faces:e.faces.map((i,l)=>({dir:n(l),half:Ae,partner:i.partner})),through:(i,l)=>{const c=s(i);return e.faces.every((f,u)=>u===l?Y(c,f.normal,t)<0:Y(c,f.normal,t)>=0)},hit:(i,l)=>{const c=e.faces[i].normal,f=w=>Y(s(R(l,w)),c,t);let u=0,m=6*Ae;if(f(m)>=0)return null;for(let w=0;w<40;w++){const d=(u+m)/2;f(d)>=0?u=d:m=d}return u},gaps:i=>{let l=s(i);Math.hypot(i[0],i[1],i[2])*o>e.inradius-1e-6&&(l=te(En(e,l),l));const[c,f,u,m]=l;let w=1/0,d=NaN;for(let p=0;p<a.length;p++){const g=a[p],v=c*g.a[0]+f*g.a[1]+u*g.a[2]+t*m*g.a[3],T=c*g.u[0]+f*g.u[1]+u*g.u[2]+t*m*g.u[3];if(t===-1){if(v*v-T*T>d*d*(1+1e-9))continue}else if(d>0&&v*v+T*T<d*d-1e-9)continue;const _=t===1?Math.atan2(T,v):Math.atanh(Math.max(-.999999,Math.min(.999999,T/-v))),b=Math.min(g.hi,Math.max(g.lo,_)),H=Ye(b,t),N=vo(b,t),se=c*(H*g.a[0]+N*g.u[0])+f*(H*g.a[1]+N*g.u[1])+u*(H*g.a[2]+N*g.u[2])+t*m*(H*g.a[3]+N*g.u[3]),qe=(t===1?Math.acos(Math.min(1,Math.max(-1,se))):Math.acosh(Math.max(1,-se)))/o;qe<w&&(w=qe,d=t===1?se:-se)}return{shape:zt(He,l,t)/o-Po,rods:w}},glue:(i,l)=>{const c=ns(l.pos,l.look,l.up,t,o,Dn(l)),f=e.faces[i].glue,u={pos:te(f,c.pos),right:te(f,c.right),up:te(f,c.up),forward:te(f,c.forward)};return ac(it(u,t),t,o)}}}const A=new Set,lt={dragging:!1};function sc(e,t){h.choice.space?h.frame=Mo(h.frame,e,t):(h.cam.yaw+=e,h.cam.pitch=Math.max(-1.5,Math.min(1.5,h.cam.pitch+t)))}function rc(e,t){const o=h.cam;Pe()?lc():h.roll=0;const a=h.fly&&A.size===0&&!Pe();a&&!lt.dragging&&(o.yaw+=Math.sin(t*.11)*.12*e,o.pitch+=(Math.sin(t*.07)*.35-o.pitch)*.2*e);const{right:s,forward:n}=Lo(o),i=1.4*e,l=(u,m)=>u.forEach((w,d)=>o.pos[d]+=w*m);(A.has("w")||A.has("arrowup"))&&l(n,i),(A.has("s")||A.has("arrowdown"))&&l(n,-i),(A.has("d")||A.has("arrowright"))&&l(s,i),(A.has("a")||A.has("arrowleft"))&&l(s,-i),A.has("space")&&l([0,1,0],i),A.has("shift")&&l([0,1,0],-i),a&&l(n,.45*e);const c=Ci(h.choice.flat,o.pos);o.pos=c.pos;const f=Ni(c.turn);o.yaw+=f}const Pe=()=>h.fly&&!h.hands,Da=()=>{const e=h.choice.key;if(h.walker&&h.walkFor===e)return h.walker;const t=h.choice,o=t.space?nc(t.space):ec(t.flat),a=o.faces[0],s={pos:[-a.dir[0]*1.45,-a.dir[1]*1.45+.3,-a.dir[2]*1.45],look:a.dir,up:[0,1,0]};return h.walkFor=e,h.walker=$l(o,1+Math.floor(_n.next()*1e6),s),h.walker};function ic(e){const t=h.walk;return h.rigA=-1,h.roll=0,kn(e,it(ns(t.pos,t.look,t.up,e.k,e.inradius/Ae,Dn(t)),e.k))}function lc(){const e=h.walk;h.rigA=-1,h.cam.pos=[...e.pos],h.cam.yaw=Math.atan2(e.look[0],e.look[2]),h.cam.pitch=Math.asin(e.look[1]);const{right:t,up:o}=Lo(h.cam);h.roll=Math.atan2(-x(e.up,t),x(e.up,o))}function cc(e,t,o,a){const s=Ao(a.axes),n={right:[...s.right,0],up:[...s.up,0],forward:[...s.ahead,0],pos:He},i=Pe()&&h.rigA>=0&&h.rigA<e.inradius?W(n,"forward",2*e.inradius,e.k):n,l=(f,u)=>Y(f,u,e.k),c=[o.right,o.up,t.forward];return{c:c.map(f=>l(i.pos,f)),m:[i.right,i.up,i.forward].flatMap(f=>c.map(u=>l(f,u))),dist:zt(i.pos,t.pos,e.k)/(e.inradius/Math.SQRT2)}}function hc(e,t,o,a){const s=Ao(o.axes),n=Pe()&&h.rigA>=0?s.ahead.map(c=>c*2*o.halves[0]):[0,0,0],i=[t.right,t.up,e.forward],l=n.map((c,f)=>c-a[f]);return{c:i.map(c=>x(l,c)),m:[s.right,s.up,s.ahead].flatMap(c=>i.map(f=>x(c,f))),dist:Math.hypot(...l)}}const ss=(e,t)=>{const o=Math.cos(h.roll),a=Math.sin(h.roll);return{right:e.map((s,n)=>s*o+t[n]*a),up:t.map((s,n)=>s*o-e[n]*a)}};let to=null;function fc(e,t,o){if(Pe()){h.frame=ic(e);return}h.roll=0;let a=h.frame;const s=e.inradius/Math.SQRT2;h.fly&&A.size===0&&!lt.dragging&&(a=Mo(a,Math.sin(o*.11)*.12*t,Math.sin(o*.07)*.06*t));const n=1.4*s*t;(A.has("w")||A.has("arrowup"))&&(a=W(a,"forward",n,e.k)),(A.has("s")||A.has("arrowdown"))&&(a=W(a,"forward",-n,e.k)),(A.has("d")||A.has("arrowright"))&&(a=W(a,"right",n,e.k)),(A.has("a")||A.has("arrowleft"))&&(a=W(a,"right",-n,e.k)),A.has("space")&&(a=W(a,"up",n,e.k)),A.has("shift")&&(a=W(a,"up",-n,e.k)),h.fly&&A.size===0&&(a=W(a,"forward",.45*s*t,e.k)),!(a===h.frame&&a===to)&&(to=kn(e,it(a,e.k)),h.frame=to)}const k=qr(),ve={fed:!1,flash:!1},z=()=>k.input!==null||ve.fed,Qe=()=>Math.min(2,Math.sqrt(le("speed"))),ct=()=>k.presence*le("energy"),$o=()=>z()?sn(ct()):1,Ee=()=>z()?Math.min(1,Qe())*ct():0,uc=()=>{const e=k.ear.heard;return k.input?[e.level,e.bass,e.mid,e.high,e.kick]:[0,0,0,0,0]},rs=[];let Ba=!1,Ha=!1;function is(){const e=a=>rs.push([performance.now(),a,globalThis.__audio?.currentTime??-1]),t=k.ear.heard;t.onset&&e("k"),k.clock.kicked&&e("b"),t.breakdown&&!Ba&&e("B"),k.clock.dropped&&e("D"),k.clock.flash&&e("F"),Ba=t.breakdown;const o=k.feel.alive<.5;o!==Ha&&e(o?"d":"u"),Ha=o,k.clock.flash&&(ve.flash=!0)}const dc=()=>rs;function mc(e,t,o){ve.fed=!0,fn(k,Uint8Array.from(e),t,o),is()}const M=document.querySelector("#space"),xe=document.querySelector("#panel"),vt=document.querySelector("#knobs"),ls=M.getContext("webgl2",{antialias:!1});if(!ls)throw new Error("WebGL2 is not available");const r=ls,C=new URLSearchParams(location.search);Ql(C);const Wo=C.get("bench"),Ce=r.getExtension("EXT_color_buffer_float")!==null&&!C.has("ldr"),E={texture:r.createTexture(),frame:r.createFramebuffer(),width:0,height:0};function qa(e,t){if(e===E.width&&t===E.height)return;Object.assign(E,{width:e,height:t}),r.bindTexture(r.TEXTURE_2D,E.texture);const[o,a]=Ce?[r.RGBA16F,r.HALF_FLOAT]:[r.RGBA8,r.UNSIGNED_BYTE];r.texImage2D(r.TEXTURE_2D,0,o,e,t,0,r.RGBA,a,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.bindFramebuffer(r.FRAMEBUFFER,E.frame),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,E.texture,0),r.bindFramebuffer(r.FRAMEBUFFER,null)}const bo={on:C.get("ear")!==null},oo=[{name:"brightness",colour:"#ffd36f",of:e=>e.brightness},{name:"density",colour:"#6fe0ff",of:e=>e.density},{name:"warmth",colour:"#ff8f6f",of:e=>e.warmth}],pc={section:"#ffffff",track:"#ff9f2f"};function gc(e,t,o,a){e.clearRect(0,0,o,a),e.fillStyle="rgba(0, 0, 0, 0.8)",e.fillRect(0,0,o,a);const s=(a-8)/(oo.length+1),n=c=>o-(t.time-c)/At*o;e.font=`${Math.max(10,Math.round(s*.3))}px system-ui, sans-serif`,e.textBaseline="top",oo.forEach(({name:c,colour:f,of:u},m)=>{const w=4+m*s;e.fillStyle=f;for(const d of t.history){const p=u(d);e.fillRect(n(d.t),w+(s-2)*(1-p),Math.max(1,.1/At*o),(s-2)*p)}e.fillStyle="#cfe3ff",e.fillText(`${c} ${u(t.mood).toFixed(2)}`,6,w+1)});const i=4+oo.length*s,l=c=>i+(s-2)*(1-c);e.strokeStyle="#8fc4ff",e.lineWidth=2,e.beginPath(),t.history.forEach((c,f)=>f?e.lineTo(n(c.t),l(c.level)):e.moveTo(n(c.t),l(c.level))),e.stroke(),e.setLineDash([4,4]),e.lineWidth=1,e.strokeStyle="#ffffff99",e.beginPath(),e.moveTo(0,l(Je)),e.lineTo(o,l(Je)),e.stroke(),e.setLineDash([]),e.fillStyle="#cfe3ff",e.fillText(`change ${t.level.toFixed(2)}`,6,i+1),e.lineWidth=2;for(const c of t.marks)e.strokeStyle=pc[c.kind],e.beginPath(),e.moveTo(n(c.t),0),e.lineTo(n(c.t),a),e.stroke()}const We=document.querySelector("#ear"),wc=We.getContext("2d");function vc(e,t){We.hidden=!(bo.on&&t),We.hidden||gc(wc,e,We.width,We.height)}const Re=["hilbert","gyroid","beads"],cs=e=>Re[(Re.indexOf(e)+1)%Re.length],bc=e=>e===Re[Re.length-1];function Xo(e){h.ringWant&&h.choice.ring&&e.ring(h.ringWant)&&(h.ringLook=h.ringWant,h.ringWant=null),h.ringLeave&&h.choice.ring&&fs(e)&&(h.ringLeave=!1,h.ringLook=Re[0]);const t=h.pending;if(!t||!e.view(t))return;h.pending=null,h.ringWant=null,h.ringLeave=!1;const o=h.choice.space;h.choice=t,t.space&&t.space!==o&&qo()}function hs(){h.ringWant=cs(h.ringLook)}function yc(){bc(h.ringLook)?h.ringLeave=!0:hs()}function Ec(e){h.switchTo??=ie[vl(ie.indexOf(h.choice),ie.length)],e.view(h.switchTo)}function fs(e){if(!h.switchTo||!e.view(h.switchTo))return!1;const t=h.choice.key;return h.pending=h.switchTo,h.switchTo=null,Xo(e),console.log(`drive: switch ${t}->${h.choice.key} at beat ${h.beats.toFixed(2)}`),!0}const us=`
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
`,Me=12,xc=`#version 300 es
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
uniform vec4 uNormal[${Me}];
uniform mat4 uGlue[${Me}];
const int MAX_LINES = ${X}; // a pillar an axis
uniform vec4 uLineA[MAX_LINES]; // a point on it
uniform vec4 uLineU[MAX_LINES]; // the unit direction along it there
uniform vec4 uLineR[MAX_LINES]; // from lo to hi along it (from a), and its axis
uniform vec3 uLineMap0[MAX_LINES], uLineMap1[MAX_LINES]; // its ends in the room's map, in room units
uniform int uLines;
out vec4 outColour;
${Fn}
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
#define REACH ${Mn.toFixed(2)} // the gem lies within this many uSizes of O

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
    if (rodCut(min(r - L.x, L.y - r) / uSize, .5 * (L.y - L.x) / uSize, rodBeat((t0 + s) / uSize), edge)) continue;
    float t = t0 + s;
    foot = footOf(t) * uSize;
    Re = max(R, .75 * foot);
    float cover = clamp((Re - dc) / foot + .5, 0., 1.) * sqrt(R / Re);
    if (cover * neonFade(t) < .01) continue; // too faint to show: a hit so thin and far off is not worth its colour
    float facing = sqrt(max(1. - dc * dc / (R * R), 0.));
    mat2x3 e = acrossOf(U.xyz);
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
    for (int f = 0; f < ${Me}; f++) {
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
    ball = ${F(mo)} + hit;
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
${us}
`,Ua=9e4,ao=4e3;function ds(e,t){const o=e.message.trim()||"no log",a=o.length>ao?`${o.slice(0,ao)}
… (${o.length-ao} more characters)`:o;return`Space couldn't build its lights on this device (${t}).

${a}`}const kc="position:fixed;left:8px;right:8px;top:48px;max-height:70vh;overflow:auto;margin:0;padding:12px;z-index:10;font:12px/1.4 monospace;white-space:pre-wrap;word-break:break-word;color:#fdd;background:#300c;border:1px solid #c66;border-radius:6px;user-select:text";function ms(e,t,o){o.texts.has(t)||(o.texts.add(t),o.box||(o.box=e.createElement("pre"),o.box.style.cssText=kc,e.body.append(o.box)),o.box.textContent=[...o.texts].join(`

`))}const bt=14,Tc=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uJitter;    // where in the pixel the ray goes, -.5 to .5 (the offline renderer's antialiasing; live 0)
uniform vec3 uPos;
uniform mat3 uView;    // right, up, forward
uniform float uTime;
out vec4 outColour;
${Fn}
#define REACH ${Mn.toFixed(2)} // the gem lies within this of the room's centre
#define STEPS 220
uniform float uReach;  // how far the ray looks: the room's own reach in rooms away (state.ts, CHOICES), in room units
uniform float uHalf;   // half a room across: the view dims into the dark over the last half room
#define FAR_NEON uReach
#define GEM_SKIP .85 // a room whose centre a ray passes by farther than this holds none of the gem (its reach, with the bass)

float footOf(float t) { return max(1.25 / uRes.y * t, 1e-5); }

// The room's faces: each is n·x = d (n outward), and its opposite is face ^ 1. What crosses a face comes back in
// through its opposite, moved by −2d·n and turned by the face's glue (in the turn spaces, the floor and ceiling's).
const int MAX_FACES = ${bt};
uniform vec4 uFace[MAX_FACES]; // n, d
uniform mat3 uTurn[MAX_FACES]; // the turn a face's glue gives what crosses it
uniform float uTurned;         // 1 when any face's glue turns

// ---- the room's lines, met whole ----
const int MAX_SEGS = ${X}; // a pillar an axis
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
    if (rodCut(min(r, B.w - r), .5 * B.w, rodBeat(t0 + s), edge)) continue;
    float t = t0 + s;
    foot = footOf(t);
    Re = max(R, .75 * foot);
    float cover = clamp((Re - d) / foot + .5, 0., 1.) * sqrt(R / Re);
    float facing = sqrt(max(1. - d * d / (R * R), 0.));
    vec3 P = m + v * s - w * r; // from the axis out to the surface
    mat2x3 e = acrossOf(w);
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
${us}
`,Ac=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`,ps=()=>h.choice.reach*(h.deep?hl:1),gs=e=>(e%Ve+Ve)%Ve,Sc=10,Rc=e=>{const t=Math.min(1,e%16/2);return Math.floor(e/16)+t*t*(3-2*t)},y=(e,...t)=>({type:e,value:t}),S=(e,t)=>({type:e,value:t}),j=(e,t)=>e.concat(new Array(t-e.length).fill(0));function ws(e,t){const o=Ao(e.axes),a=z()?Math.min(1,Qe()):0,s=Ee(),n=k.feel;return{uGemDecay:y("float",h.choice.gemDecay??.3),uWebFog:y("float",h.choice.webFog??1),uHideHere:y("float",h.hideHere?1:0),uRodSteady:y("float",h.rodSteady?1:0),uJitter:y("vec2",...t),uLag:y("float",Yn()*Ve/ka),uHue:y("float",Zl()/ka),uKnob:S("float",Array.from(Jr(h.knobs))),uRig:y("mat3",...o.right,...o.up,...o.ahead),uPal:S("vec3",Qn()),uPalPhase:y("float",(h.drift+Sc*Rc(h.drift))/ci),uGemPos:y("float",es()),uRodPos:y("float",Jn()),uShow:y("vec3",h.show.beat,h.show.bpm,h.show.tension),uSlow:y("vec2",h.drift%G,$o()),uApart:y("float",h.apart),uHear:y("vec4",Math.min(1,n.bass*Qe())*s,Math.min(1,n.high*Qe())*s,1-(1-n.alive)*a,ct()),uNeon:S("vec4",Array.from(ii(Zn(),li(n,s,h.show.tension),ri(k.sections.mood.density,s)))),uAxis:S("vec4",Array.from({length:X},(i,l)=>e.axes[l]?[...e.axes[l],e.halves[l]]:[0,0,0,0]).flat())}}const Ga=new Map;function Mc(e){let t=Ga.get(e);if(!t){const o=Sn(e).filter(a=>a.axis>=0);t={a:j(o.flatMap(a=>[...a.a,a.axis]),4*X),b:j(o.flatMap(a=>[...a.w,a.len]),4*X),n:o.length},Ga.set(e,t)}return t}function Fc(e,t){const o=Lo(h.cam),a=ss(o.right,o.up),s=hc(o,a,za(h.choice.flat),h.cam.pos),n=h.choice.flat,i=Math.min(...n.faces.map(c=>c.dist)),l=Mc(n);return{uniforms:{uRes:y("vec2",e.width,e.height),uPos:y("vec3",...h.cam.pos),uView:y("mat3",...a.right,...a.up,...o.forward),uTime:y("float",gs(h.clock)),uReach:y("float",(ps()+.5)*2*i),uHalf:y("float",i),uFaces:y("int",Math.min(n.faces.length,bt)),uFace:S("vec4",j(n.faces.flatMap(c=>[...c.normal,c.dist]),4*bt)),uSegA:S("vec4",l.a),uSegB:S("vec4",l.b),uSegs:y("int",l.n),uTurn:S("mat3",j(n.faces.flatMap(c=>{const f=Fo(c);return[0,1,2].flatMap(u=>[f[0][u],f[1][u],f[2][u]])}),9*bt)),uTurned:y("float",n.faces.some(c=>c.screw)?1:0),...ws(za(n),t)},hero:s}}function _c(e,t,o){const a=h.frame,s=ss(a.right,a.up),n=cc(e,a,s,Ta),i=e.k>0?h.laps:1,l=2*e.inradius,c=Lc(e);return{uniforms:{uRes:y("vec2",t.width,t.height),uCam:y("mat4",...s.right,...s.up,...a.forward,...a.pos),uTime:y("float",gs(h.clock)),uK:y("float",e.k),uSize:y("float",e.inradius/Math.SQRT2),uFog:y("float",(h.choice.fog??.25)/i),uFar:y("float",Math.min(e.k>0?ki(e)/2*i:9,(ps()+.5)*l)),uHalf:y("float",e.inradius),uFaces:y("int",Math.min(e.faces.length,Me)),uNormal:S("vec4",j(e.faces.flatMap(f=>f.normal),4*Me)),uGlue:S("mat4",j(e.faces.flatMap(f=>f.glue),16*Me)),uLineA:S("vec4",c.a),uLineU:S("vec4",c.u),uLineR:S("vec4",c.r),uLineMap0:S("vec3",c.map0),uLineMap1:S("vec3",c.map1),uLines:y("int",c.n),...ws(Ta,o)},hero:n}}const $a=new Map;function Lc(e){let t=$a.get(e);if(!t){const o=Tn(e).filter(n=>n.axis>=0),a=e.inradius/Math.SQRT2,s=(n,i)=>{const l=[0,1,2,3].map(u=>st(i,e.k)*n.a[u]+me(i,e.k)*n.u[u]),c=zt(l,He,e.k)/a,f=Math.hypot(l[0],l[1],l[2]);return f>1e-12?[l[0],l[1],l[2]].map(u=>u/f*c):[0,0,0]};t={a:j(o.flatMap(n=>n.a),4*X),u:j(o.flatMap(n=>n.u),4*X),r:j(o.flatMap(n=>[n.lo,n.hi,n.axis,0]),4*X),map0:j(o.flatMap(n=>s(n,n.lo)),3*X),map1:j(o.flatMap(n=>s(n,n.hi)),3*X),n:o.length},$a.set(e,t)}return t}function Oc(e,t,o=[0,0]){return e.choice.space?_c(e.choice.space,t,o):Fc(t,o)}function Pc(e,t){const o=Object.fromEntries($i.map(a=>[a,le(a)]));return e.choice.ring&&(o.bloom=0),{look:o,extra:{kick:e.show.kick,drop:e.show.drop,flash:ve.flash&&ct()>=rn?1:0,breathe:.04,streak:e.choice.ring?0:1+2.5*k.feel.high*Ee(),black:.1,hueKeep:1,tint:Jl(),hero:e.choice.ring?null:t,show:[e.drift%G-(Yn()-L[St("lag")].init)*Ve*e.show.bpm*$o()/60+k.sweep*Ee(),Math.min(1,e.show.tension+.7*k.feel.mid*Ee()),mr(e.drift%G),le("lasers")*(1+2*k.feel.mid*Ee())]}}}function ot({program:e,u:t},o){r.useProgram(e);for(const[a,{type:s,value:n}]of Object.entries(o)){const i=t(a);s==="float"?r.uniform1fv(i,n):s==="int"?r.uniform1iv(i,n):s==="vec2"?r.uniform2fv(i,n):s==="vec3"?r.uniform3fv(i,n):s==="vec4"?r.uniform4fv(i,n):s==="mat3"?r.uniformMatrix3fv(i,!1,n):r.uniformMatrix4fv(i,!1,n)}}const Ze=6,Cc=2,vs=2,bs=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uPal[16];
uniform vec3 uCam;      // the eye, for looks that push material aside
out vec4 fragColor;
const float R = ${Ze.toFixed(1)};
const float TR = ${Cc.toFixed(1)};
const float PI = 3.14159265;
// the wall as a box, in world units: u along the ring, v round the tube, w depth from the wall inward (u and v wrap round)
vec3 wc(vec3 p) {
  vec2 q = vec2(length(p.xz) - R, p.y);
  return vec3(atan(p.z, p.x) * R, atan(q.y, q.x) * TR, TR - length(q));
}
vec3 pal(float t) { // Tapestry palette, run there and back
  float x = abs(fract(t * 0.5) * 2.0 - 1.0) * 15.0;
  int i = int(min(x, 14.0));
  return mix(uPal[i], uPal[i + 1], x - float(i));
}
vec3 gCol;    // set by map(): the colour of the point it measured
float gEmit;  // and how much it glows (0 dull, 1 neon)
`,Nc=`
#ifndef STEPS
#define STEPS 90
#endif
#ifndef GK
#define GK 8.0
#endif
#ifndef HITD
#define HITD 0.003
#endif
#ifndef MAXT
#define MAXT 60.0
#endif
#ifndef NEPS
#define NEPS 0.004 // the step of the normal
#endif
#ifndef FOG
#define FOG 0.06
#endif
#ifndef SLOW
#define SLOW 0.7
#endif
vec3 normalAt(vec3 p) {
  // the four tetrahedron taps in one rolled loop, so the look's map() is inlined once here, not four times (Firefox compiles each copy);
  // the count 4 + (width >> 20) is 4 for every real width but the compiler cannot fold it, so it cannot unroll the loop
  vec3 n = vec3(0.0);
  for (int i = 0; i < 4 + (int(uRes.x) >> 20); i++) {
    vec3 e = NEPS * vec3((i == 0 || i == 3) ? 1.0 : -1.0, (i == 2 || i == 3) ? 1.0 : -1.0, (i == 1 || i == 3) ? 1.0 : -1.0);
    n += e * map(p + e);
  }
  return normalize(n);
}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float th = uTime * ${(vs/Ze).toFixed(5)};
  vec3 fwd = vec3(-sin(th), 0.0, cos(th));
  vec3 ro = uCam;
  float focal = 1.5;
  vec3 aimV = vec3(0.0);
#ifdef LOOK_CAM
  vec2 camOff, camAim;
  lookCam(uTime, camOff, camAim, focal); // a look may fly the eye off the tube's axis and turn it toward the far wall
  vec3 radial = vec3(cos(th), 0.0, sin(th));
  ro += radial * camOff.x + vec3(0.0, camOff.y, 0.0);
  aimV = radial * camAim.x + vec3(0.0, camAim.y, 0.0);
#endif
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  vec3 rd = normalize(fwd * focal + aimV + right * uv.x + up * uv.y); // no roll: a uon look is mirror-symmetric about the eye
  vec3 key = ro + up * 0.8;
  vec3 acc = vec3(0.0);
  float t = 0.0;
  float d = 1.0;
  bool hit = false;
  for (int i = 0; i < STEPS; i++) {
    d = map(ro + rd * t);
    float s = max(d * SLOW, 0.0);
    acc += gCol * gEmit * exp(-max(d, 0.0) * GK) * s * 0.35 * exp(-t * 0.05);
    if (d < HITD * (1.0 + t * 0.3)) { hit = true; break; }
    t += s;
    if (t > MAXT) break;
  }
  vec3 col = acc;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 base = gCol;
    float em = gEmit;
    vec3 n = normalAt(p);
    vec3 l = key - p;
    float dist = length(l);
    l /= dist;
    float diff = max(dot(n, l), 0.0) / (1.0 + 0.06 * dist * dist);
    float spec = pow(max(dot(reflect(-l, n), -rd), 0.0), 24.0) / (1.0 + 0.06 * dist * dist);
    float rim = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
#ifdef LOOK_SHADE
    vec3 lit = lookShade(p, n, rd, t, base, em); // a look that shades its own surfaces (glass over a core) defines lookShade and LOOK_SHADE
#else
    vec3 lit = base * (0.10 + 1.2 * diff) + vec3(0.8) * spec * 0.5 + base * rim * 0.25 + base * em * 1.6;
#endif
    col += lit * exp(-t * FOG);
  }
  fragColor = vec4(col, 1.0);
}
`,ys=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,Ic=`// uon sketch 2 (uon videos 7-9, f8.png): thousands of short glass capsules in regular rows on a wavy folded surface lining the tube,
// each standing along the surface normal like a pin-screen; glass with a coloured core and its own highlight; colour in broad rainbow bands.
// Mirror-symmetric (wall angle folded). No bloom, no fog, no glow (UON flag).
#define UON
#define STEPS 160
#define SLOW 0.8
#define FOG 0.0
#define NEPS 0.003
#define MAXT 40.0
const float NU = 420.0; // capsules round the ring (pass 2: ~3x denser than 144)
const float NS = 35.0;  // rows in a quarter of the tube wall (the other three are mirrors)
const float LEN = 0.15;
const float RAD = 0.02;
const float SPIRAL = 0.2; // ring angle gained per tube angle: the rows wind round the torus
uniform float uKick; // the music's kick, 1 as it lands and falling to 0 (Space's ring room sets it; the sketch harness leaves it 0, so the sketch is unchanged)
uniform float uBeat; // the show's beats
float fold(float v) { return asin(abs(sin(v))); }
// the folded surface the pins stand on, as a depth off the wall (positive = inward), in (ring angle th, folded tube angle s in 0..pi/2)
float surf(vec2 c) {
  float T = uTime * 0.15;
  return 0.30 + 0.30 * sin(c.x * 9.0 + 2.5 * sin(c.y * 3.0 + T)) + 0.05 * sin(c.x * 23.0 - c.y * 6.0 - 2.0 * T) * sin(c.y * 2.0 + 0.5);
}
float cellCap(vec2 cell, vec3 qb, out vec3 ax, out vec3 b) {
  vec2 c = (cell + 0.5) / vec2(NU, NS) * vec2(2.0 * PI, 0.5 * PI); // cell centre: ring angle, folded tube angle
  float e = 0.01;
  vec2 gr = vec2(surf(c + vec2(e, 0.0)) - surf(c - vec2(e, 0.0)), surf(c + vec2(0.0, e)) - surf(c - vec2(0.0, e))) / (2.0 * e);
  gr = gr / vec2(R, TR) * vec2(1.0, 1.0); // slope per world unit along u and v
  ax = normalize(vec3(-gr * 0.8, 1.0)); // along the surface normal, in the wall box (u, v, depth)
  b = vec3(c * vec2(R, TR), surf(c));
  vec3 pa = qb - b;
  float h = clamp(dot(pa, ax), 0.0, LEN);
  return length(pa - ax * h) - RAD;
}
float gCell;
vec2 gId;
float map(vec3 p) {
  vec3 q = wc(p);
  float sgn = q.y < 0.0 ? -1.0 : 1.0;
  float vf = fold(q.y / TR);       // folded tube angle, 0..pi/2
  float th = abs(q.x / R);         // mirror along the ring too, so the field is symmetric both ways
  vec3 qb = vec3(th * R + SPIRAL * vf * R, vf * TR, q.z);
  float dist = length(p - uCam);
  float d = 1.0;
  gCol = vec3(0.0);
  gEmit = 0.0;
  if (q.z > 0.95) return (q.z - 0.9) * 0.7;
  vec2 f = vec2((th + SPIRAL * vf) / (2.0 * PI) * NU, vf / (0.5 * PI) * NS);
  vec2 base = floor(f - 0.5); // the 2x2 cells nearest the point
  vec3 ax, b;
  gId = vec2(0.0);
  for (int i = 0; i < 4; i++) {
    vec2 cell = base + vec2(float(i & 1), float(i >> 1));
    cell.y = clamp(cell.y, 0.0, NS - 1.0);
    float di = cellCap(cell, qb, ax, b);
    if (di < d) { d = di; gId = cell; }
  }
  float plate = (q.z - surf((qb.xy) / vec2(R, TR)) + 0.02) * 0.6; // the dark surface between the pins
  d = max(min(d, plate), 0.85 - dist);
  return d;
}
#define LOOK_SHADE
vec3 lookShade(vec3 p, vec3 n, vec3 rd, float t, vec3 base, float em) {
  vec3 q = wc(p);
  float vf = fold(q.y / TR);
  float th = abs(q.x / R);
  vec2 c = (gId + 0.5) / vec2(NU, NS) * vec2(2.0 * PI, 0.5 * PI);
  vec3 ax, b;
  vec3 qb = vec3(th * R + SPIRAL * vf * R, vf * TR, q.z);
  float dd = cellCap(gId, qb, ax, b); // distance to the pin the last map() tap was nearest
  vec3 pa = qb - b;
  float along = clamp(dot(pa, ax) / LEN, 0.0, 1.0); // 0 at the foot, 1 at the tip
  bool plateHit = q.z < surf(qb.xy / vec2(R, TR)) + 0.05 && dd > 0.012;
  float dist = length(p - uCam);
  vec3 l = normalize(uCam + vec3(0.0, 0.5, 0.0) - p);
  // depth, as the gyroid got it: the lamp's reach is short (0.12, the gyroid's: about 3 units; 0.05 left the far end nearly as bright as the near one),
  // so the pins near the eye are lit and the tube's far end falls into the dark (was 0.012, which lit the whole tunnel)
  float att = 1.0 / (1.0 + 0.12 * dist * dist);
  float reach = mix(0.3, 1.0, att); // the glass's mirrored light dims with distance too (the gyroid's 0.3 floor)
  float bead = fract(sin(dot(gId, vec2(12.9898, 78.233))) * 43758.5453);
  float band = (bead - 0.5) * 0.35 + th * 1.1 + vf * 0.9 + 0.25 * sin(th * 3.0 + uTime * 0.1) + uTime * 0.02; // broad rainbow bands across the field
  vec3 hue = pal(band);
  vec3 col;
  if (plateHit) {
    col = hue * 0.03 * att;
  } else {
    float diff = max(dot(n, l), 0.0);
    float cosv = max(dot(n, -rd), 0.05);
    float spec = pow(max(dot(reflect(-l, n), -rd), 0.0), 120.0);
    vec3 r = reflect(rd, n);
    float env = pow(smoothstep(0.35, 1.0, sin(5.0 * r.y + 3.0 * r.x) * sin(4.0 * r.z + 1.0)), 2.0);
    float rimGlass = pow(1.0 - cosv, 2.0);
    // clear glass: a faint tint, dark at the rims (light bent away), a saturated core of a second hue inside, a sharp highlight
    float inner = pow(cosv, 1.5); // face-on = looking through the shell at the core
    float coreMask = smoothstep(0.1, 0.5, inner) * (0.45 + 0.55 * smoothstep(0.3, 1.0, along));
    vec3 coreCol = pal(band + 0.33 + 0.2 * bead);
    vec3 glass = hue * hue * (0.02 + 0.15 * diff) * att;
    col = glass * (1.0 - 0.8 * rimGlass);
    col += coreCol * coreCol * coreMask * (0.25 + 0.75 * diff) * (0.12 + 0.88 * att) * 2.2; // the cores' own light fades with the lamp too (was 0.5 + 0.5 * att, which kept far cores at half light)
    col += hue * rimGlass * 0.12 * att;
    col += hue * hue * env * 0.35 * (0.3 + 0.7 * cosv) * reach;
    col += vec3(1.0, 0.97, 0.92) * spec * 2.5 * att; // its own highlight
    col *= 0.2 + 0.8 * smoothstep(0.0, 0.3, along + 0.05); // the foot sinks into the dark surface
    // the hit (Hilbert's flair, same amplitude 0.8): six pulses run round the ring, one every 4 beats' travel, and the pins under a pulse light their cores and their highlight;
    // shading only, the glass's own colours (nothing washes over it)
    float run = pow(0.5 + 0.5 * cos(6.2831853 * (6.0 * th / (2.0 * PI) - 0.25 * uBeat)), 6.0);
    col += coreCol * coreCol * coreMask * run * uKick * 0.8 * (0.12 + 0.88 * att); // the same floor as the cores above
    col += vec3(1.0, 0.97, 0.92) * spec * uKick * 0.8 * att;
  }
  return col;
}
`,zc=`// uon sketch 3, pass 2: the wall is a prebaked mesh of gyroid infill (meshes/uon-gyroid.mjs: 36 periods round the ring, 12 round the tube, a shell about two cells deep),
// seen from inside the tube so it bends away to a vanishing point. Sheets are glossy chrome with thin-film colour, thin contour grooves of the field, and
// near-black between them. Mirror-symmetric (the mesh folds the tube angle). No bloom, no fog, no glow: shading only.
#define UON
#define MESH uon-gyroid
#define K 6.0
// the mesh's lattice, same as meshes/uon-gyroid.mjs
vec3 lattice(vec3 q) {
  float s = TR * asin(abs(sin(q.y / TR)));
  vec3 k = vec3(q.x, s, q.z) * K;
  return k + 0.5 * sin(k.yzx + vec3(0.9, 1.7, 2.4));
}
float fieldAt(vec3 k3) { return dot(sin(k3), cos(k3.yzx)); }
// > 0 inside a sheet: the mesh's own solid (meshes/gyroidBake.js), the infill slab -1.1 < z < 0.45 cut flat at both faces
float solidAt(vec3 p) {
  vec3 q = wc(p);
  return min(0.7 - abs(fieldAt(lattice(q))), 3.0 * (0.775 - abs(q.z + 0.325)));
}
void main() {
  vec3 q = wc(vP);
  vec3 k3 = lattice(q);
  float f = fieldAt(k3);
  vec3 rd = normalize(vP - uCam);
  vec3 n = normalize(vN);
  if (dot(n, rd) > 0.0) n = -n;
  float dist = length(vP - uCam);
  float att = 1.0 / (1.0 + 0.12 * dist * dist); // the lamp's reach is short (about 3 units), so a sheet near the eye is lit and the tube's far end falls into the dark (was 0.025)
  vec3 l = normalize(uCam + vec3(0.0, 1.8, 0.0) - vP); // the lamp is held high off the axis (the tube is 2 across), so the light rakes across the sheets (was 0.7)
  // depth: four taps off the surface along its normal; a tap that lands inside another sheet is shut in, so the recesses between sheets darken
  float shut = 0.0;
  for (int i = 1; i <= 4; i++) shut += smoothstep(0.0, 0.25, solidAt(vP + n * 0.14 * float(i))) / float(i);
  float ao = 1.0 - 0.95 * shut / 2.0833; // 2.0833 = 1 + 1/2 + 1/3 + 1/4, the most the taps can add
  float diff = max(dot(n, l), 0.0);
  float spec = pow(max(dot(reflect(-l, n), -rd), 0.0), 80.0);
  float cosv = max(dot(n, -rd), 0.04);
  // thin-film colour from the view angle and the sheet's place in the lattice; the hue walks along the sheet, so every sheet is its own colour
  float film = 1.1 * cosv + 0.5 * f + 0.07 * k3.x / 6.2832 + 0.13 * q.z + uTime * 0.02;
  vec3 irid = 0.5 + 0.5 * cos(6.2832 * (film + vec3(0.0, 0.33, 0.67)));
  vec3 hue = pal(0.37 * k3.x / 6.2832 + 0.23 * k3.y / 6.2832 + 0.4 * f + uTime * 0.01);
  vec3 skin = mix(hue, irid, 0.55) * 0.75;
  vec3 r = reflect(rd, n);
  float env = pow(smoothstep(0.35, 1.0, sin(5.0 * r.y + 3.0 * r.x + 1.0) * sin(4.0 * r.z - 2.5 * r.x + 0.5)), 2.0); // soft-box stripes the chrome mirrors
  float env2 = pow(smoothstep(0.5, 1.0, sin(5.0 * r.x + 2.0 * r.y) * sin(3.0 * r.z + 1.0)), 2.0);
  // grooves: on the cut faces (normal along the wall's depth) contours of the field, the layers of the sheets; on the sheets' sides layer lines of constant depth, like a print
  vec3 out3 = vec3(cos(q.x / R), 0.0, sin(q.x / R)); // radial direction of the wall at this point, in the ring plane
  vec3 radial = normalize(vec3(out3.x * cos(q.y / TR), sin(q.y / TR), out3.z * cos(q.y / TR)));
  float cut = smoothstep(0.55, 0.85, abs(dot(n, radial)));
  float c = mix(q.z * 16.0, f * 9.0, cut);
  float a = abs(fract(c + 0.5) - 0.5);
  float groove = 1.0 - smoothstep(0.0, 1.3 * fwidth(c) + 0.015, a);
  float major = 1.0 - smoothstep(0.0, 1.3 * fwidth(c / 5.0) * 5.0 + 0.015, abs(fract(c / 5.0 + 0.5) - 0.5) * 5.0);
  float deep = mix(0.12, 1.0, smoothstep(-1.1, 0.35, q.z)); // the recesses between the sheets fall into dark
  vec3 col = skin * (0.01 + 0.35 * diff) * att;
  float reach = mix(0.3, 1.0, att); // the chrome's mirrored light dims with distance too (it did not, which flattened the tube)
  col += skin * env * 1.1 * (0.15 + 0.85 * pow(cosv, 0.6)) * reach;
  col += irid * env2 * 0.35 * reach;
  col += vec3(1.0, 0.95, 0.9) * spec * 1.8 * att;
  col *= deep * mix(0.08, 1.0, ao);
  col *= 1.0 - 0.7 * pow(1.0 - cosv, 2.5) * (1.0 - env);
  col *= 1.0 - 0.8 * groove * (1.0 - 0.6 * major);
  col += irid * major * groove * 0.6 * att;
  fragColor = vec4(col, 1.0);
}
`,Dc=`// uon sketch 1, pass 2 (uon videos 1-5, f1.png): a prebaked mesh. ONE closed Hilbert curve on the tube wall (three order-4 curves chained round the ring),
// swept into a thick rounded band whose surface carries 8 thin grooves along its length; the band sinks and swells so runs pass over and under each other.
// Glossy chrome with thin-film colour that changes along the band, hard highlights, black gaps. No bloom, no fog. The fold pass mirrors the picture both ways.
// Drawn by meshLook.js from meshes/hilbert-band.bin (node meshes/hilbert-band.mjs writes it); the three shaders are split by the //// lines.
//// VERTEX
#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aSA; // s along the loop 0..1, alpha round the section 0..1
uniform mat4 uView;
uniform mat4 uProj;
uniform float uKick; // the music's kick, 1 as it lands and falling to 0 (Space's ring room sets it; the sketch harness leaves it 0, so the sketch is unchanged)
uniform float uBeat; // the show's beats
out vec3 vP;
out vec3 vN;
out vec2 vSA;
// the hit's swells: six along the loop, running down the band one pulse spacing every 4 beats
float swell(float s) { return pow(0.5 + 0.5 * cos(6.2831853 * (6.0 * s - 0.25 * uBeat)), 6.0); }
void main() {
  vSA = aSA;
  vN = aNormal;
  vP = aPos + aNormal * (0.07 * uKick * swell(aSA.x)); // a kick swells the band where a pulse is (0.07: a quarter of the band's radius)
  gl_Position = uProj * uView * vec4(vP, 1.0);
}
//// FRAGMENT
#version 300 es
precision highp float;
in vec3 vP;
in vec3 vN;
in vec2 vSA;
uniform vec3 uEye;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uFwd;
uniform float uTime;
uniform vec3 uPal[16];
uniform float uKick;
uniform float uBeat;
out vec4 fragColor;
const float TAU = 6.2831853;
vec3 film(float t) { return 0.5 + 0.5 * cos(TAU * (t + vec3(0.0, 0.33, 0.67))); } // oil-on-water thin-film colour
void main() {
  vec3 n = normalize(vN);
  vec3 v = uEye - vP;
  float dist = length(v);
  v /= dist;
  if (dot(n, v) < 0.0) n = -n;
  float cosv = clamp(dot(n, v), 0.02, 1.0);
  vec3 r = reflect(-v, n);
  vec3 rc = vec3(dot(r, uRight), dot(r, uUp), dot(r, uFwd)); // the reflection in the eye's frame: studio lights that ride with the camera
  float s = vSA.x;
  float groove = pow(0.5 + 0.5 * cos(8.0 * TAU * vSA.y), 8.0); // 1 in a groove
  // colour: the band's own hue runs along its length (8 whole cycles round the loop), the thin film shifts with the view angle
  float phase = 8.0 * s + 0.12 * uTime;
  vec3 tint = mix(film(phase), vec3(0.35, 0.2, 0.8), 0.35); // pulled toward purple, the reference's main hue
  vec3 irid = film(0.9 * (1.0 - cosv) + 0.5 * phase + 0.3 * rc.y + 0.3 * uKick); // a kick turns the thin film's colour
  // the studio: two white strips, a teal and a magenta softbox, and thin bright slits that make the hard stripes on chrome
  float key = pow(max(dot(rc, normalize(vec3(-0.45, 0.7, 0.55))), 0.0), 40.0);
  float fill = pow(max(dot(rc, normalize(vec3(0.7, -0.35, 0.6))), 0.0), 14.0);
  float rim = pow(max(dot(rc, normalize(vec3(0.0, 0.1, -1.0))), 0.0), 6.0);
  float slits = smoothstep(0.86, 0.97, sin(7.0 * rc.y + 2.0 * rc.x + 0.6)) + smoothstep(0.9, 0.98, sin(9.0 * rc.x - 3.0 * rc.y + 2.0));
  float fres = 0.12 + 0.88 * pow(1.0 - cosv, 4.0);
  vec3 env = vec3(1.0, 0.97, 0.92) * key * 4.0 + vec3(0.1, 0.9, 0.85) * fill * 2.0 + vec3(1.0, 0.2, 0.7) * rim * 1.5 + irid * slits * 1.6;
  vec3 col = env * mix(vec3(1.0), irid, 0.55) * (0.2 + 0.8 * fres);
  // a lamp on the camera lights the body in the band's colour, fading with distance
  float lamp = cosv / (1.0 + 0.06 * dist * dist);
  col += tint * irid * 0.22 * lamp;
  col += tint * 0.02;
  // the grooves: dark in the bottom, a bright coloured line on the lip
  col *= 1.0 - 0.8 * groove;
  col += film(phase + 0.45 + 0.2 * cosv) * pow(groove, 0.5) * 0.12 * (1.0 - groove) * lamp * 4.0;
  // the hit: the pulses running down the band light up, and the groove lips flash (shading only: the band's own colours, nothing washes over it)
  float run = pow(0.5 + 0.5 * cos(TAU * (6.0 * s - 0.25 * uBeat)), 6.0);
  col += irid * run * uKick * 0.8 * (0.5 + 0.5 * lamp * 4.0);
  col += film(phase + 0.2) * pow(groove, 0.5) * (1.0 - groove) * uKick * 0.8;
  // the side of the band that faces the wall and the sides at a graze fall into the dark gap
  float inner = smoothstep(0.0, 0.5, cosv);
  col *= 0.25 + 0.75 * inner;
  fragColor = vec4(col, 1.0);
}
//// FOLD
#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uRes;
out vec4 fragColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec3 c = texture(uScene, 0.5 - abs(uv - 0.5)).rgb; // mirror both ways about the vanishing centre
  c = 1.0 - exp(-c);
  c *= 1.0 - 0.45 * dot(uv - 0.5, uv - 0.5);
  fragColor = vec4(pow(c, vec3(0.4545)), 1.0);
}
`,Es=1.5,Bc=`#version 300 es
precision highp float;
uniform mat4 uViewProj;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
out vec3 vP;
out vec3 vN;
void main() {
  vP = aPos;
  vN = aNormal;
  gl_Position = uViewProj * vec4(aPos, 1.0);
}
`,Hc=`#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uRes;
out vec4 fragColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  fragColor = vec4(texture(uScene, 0.5 - abs(uv - 0.5)).rgb, 1.0);
}
`,no="out vec4 fragColor;",Wa="fragColor = vec4(col, 1.0);";function Ko(e){if(!e.includes(no)||!e.includes(Wa))throw new Error("ring: the look no longer declares or writes fragColor as expected");return e.replace(no,`uniform float uGain;
${no}`).replace(Wa,"fragColor = vec4(col * uGain, 1.0);")}const qc=`
#define LOOK_CAM
void lookCam(float t, out vec2 off, out vec2 aim, out float focal) {
  off = vec2(0.0);
  aim = vec2(0.0);
  focal = ${Es.toFixed(1)};
}
`,Uc=()=>[ys,Ko(bs+Ic+qc+Nc)],Gc=()=>[Bc,Ko(bs+`in vec3 vP;
in vec3 vN;
`+zc)];function $c(){const[e,t]=Dc.split(/^\/\/\/\/ (?:VERTEX|FRAGMENT|FOLD)\s*$/m).slice(1).map(o=>o.trim());return[e,Ko(t)]}const Wc=()=>[ys,Hc],Xc=.46,Kc=60/ee,jc=4,Vc=.6,yt=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],yo=[0,1,0];function jo(e){const t=e*vs/Ze;return{eye:[Ze*Math.cos(t),0,Ze*Math.sin(t)],fwd:[-Math.sin(t),0,Math.cos(t)],inward:[-Math.cos(t),0,-Math.sin(t)]}}function Yc(e,{width:t,height:o}){const{eye:n,fwd:i}=jo(e),l=[-i[2],0,i[0]],c=2*Es,f=c/(t/o),u=g=>[...g,-yt(g,n)],[m,w,d]=[u(l),u(yo),u(i)],p=[m.map((g,v)=>g*f-d[v]*Xc*(2/(t/o))),w.map(g=>g*c),d.map((g,v)=>g*((60+.1)/(60-.1))-(v===3?120*.1/(60-.1):0)),d];return{uViewProj:S("mat4",p.flatMap((g,v)=>p.map(T=>T[v])))}}function Qc(e,{width:t,height:o}){const{eye:l,fwd:c,inward:f}=jo(e),u=.11*e,m=f.map((T,_)=>T*Math.cos(u)+yo[_]*Math.sin(u)),w=yo.map((T,_)=>T*Math.cos(u)-f[_]*Math.sin(u)),d=[m[0],w[0],-c[0],0,m[1],w[1],-c[1],0,m[2],w[2],-c[2],0,-yt(m,l),-yt(w,l),yt(c,l),1],p=.9/.5,g=t/o,v=[p/g,0,0,0,0,p,0,0,0,0,(60+.05)/(.05-60),-1,0,0,120*.05/(.05-60),0];return{uView:S("mat4",d),uProj:S("mat4",v),uEye:S("vec3",l),uRight:S("vec3",m),uUp:S("vec3",w),uFwd:S("vec3",c)}}function Zc(e,t){const o=jc+e.drift*Kc,a=y("vec2",t.width,t.height),s={uTime:y("float",o),uGain:y("float",1+Vc*e.show.kick),uPal:S("vec3",Uo().map(l=>Math.pow(l,2.2)))},n={uKick:y("float",e.show.kick),uBeat:y("float",e.beats)};return e.ringLook==="hilbert"?{uniforms:{...s,...n,...Qc(o,t)},fold:{uRes:a}}:{uniforms:{...{uRes:a,uCam:S("vec3",jo(o).eye),...s},...e.ringLook==="beads"?n:Yc(o,t)},fold:null}}function Jc(e,t){const o=(s,n)=>{const i=r.createShader(s);if(r.shaderSource(i,n),r.compileShader(i),!r.getShaderParameter(i,r.COMPILE_STATUS))throw new Error(`ring: ${r.getShaderInfoLog(i)}`);return i},a=r.createProgram();if(r.attachShader(a,o(r.VERTEX_SHADER,e)),r.attachShader(a,o(r.FRAGMENT_SHADER,t)),r.linkProgram(a),!r.getProgramParameter(a,r.LINK_STATUS))throw new Error(`ring: ${r.getProgramInfoLog(a)}`);return a}function Ft(e,t){const o=Jc(e,t),a=new Map;return{program:o,u:n=>{let i=a.get(n);return i===void 0&&a.set(n,i=r.getUniformLocation(o,n)),i}}}function eh(e){const t={bytes:null},o=new Worker(new URL(""+new URL("meshWorker-CuZawK1l.js",import.meta.url).href,import.meta.url),{type:"module"});return o.onmessage=a=>{t.bytes=a.data,o.terminate()},o.postMessage(e),t}function th(e,t,o){const[a,s]=new Uint32Array(e,0,2),n=r.createVertexArray();r.bindVertexArray(n),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Uint8Array(e,8,a*t),r.STATIC_DRAW);for(const[i,l,c,f,u]of o)r.enableVertexAttribArray(i),r.vertexAttribPointer(i,l,c,f,t,u);return r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ELEMENT_ARRAY_BUFFER,new Uint32Array(e,8+a*t,s),r.STATIC_DRAW),r.bindVertexArray(null),{vao:n,indexCount:s}}function xs(e,t,o){const a=eh(e);let s=null;return()=>s??=a.bytes&&th(a.bytes,t,o)}function ks(e){e&&(r.bindVertexArray(e.vao),r.drawElements(r.TRIANGLES,e.indexCount,r.UNSIGNED_INT,0),r.bindVertexArray(null))}let $=null;function Ts(e,t){if($&&$.width===e&&$.height===t)return $;$&&(r.deleteFramebuffer($.depthFrame),r.deleteFramebuffer($.msaa),r.deleteFramebuffer($.resolved),r.deleteTexture($.resolvedTexture));const o=Ce?r.RGBA16F:r.RGBA8,a=f=>{const u=r.createRenderbuffer();return r.bindRenderbuffer(r.RENDERBUFFER,u),f?r.renderbufferStorageMultisample(r.RENDERBUFFER,f,r.DEPTH_COMPONENT24,e,t):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,e,t),u},s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,E.texture,0),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,a(0));const n=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,n);const i=r.createRenderbuffer();r.bindRenderbuffer(r.RENDERBUFFER,i),r.renderbufferStorageMultisample(r.RENDERBUFFER,4,o,e,t),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,i),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,a(4));const l=r.createTexture();r.bindTexture(r.TEXTURE_2D,l),r.texImage2D(r.TEXTURE_2D,0,o,e,t,0,r.RGBA,Ce?r.HALF_FLOAT:r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);const c=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,c),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,l,0),$={width:e,height:t,depthFrame:s,msaa:n,resolved:c,resolvedTexture:l},$}const Xa=new Map;function oh(){const e=Ft(...Uc());return{ready:()=>!0,draw({uniforms:t}){r.bindFramebuffer(r.FRAMEBUFFER,E.frame),r.viewport(0,0,E.width,E.height),ot(e,t),r.drawArrays(r.TRIANGLES,0,3)}}}function ah(){const e=Ft(...Gc()),t=xs("gyroid",16,[[0,3,r.FLOAT,!1,0],[1,3,r.BYTE,!0,12]]);return{ready:()=>t()!==null,draw({uniforms:o}){const a=t(),s=Ts(E.width,E.height);r.bindFramebuffer(r.FRAMEBUFFER,s.depthFrame),r.viewport(0,0,E.width,E.height),r.clearColor(0,0,0,1),r.enable(r.DEPTH_TEST),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT),ot(e,o),ks(a),r.disable(r.DEPTH_TEST)}}}function nh(){const e=Ft(...$c()),t=Ft(...Wc()),o=xs("hilbert",20,[[0,3,r.FLOAT,!1,0],[1,3,r.BYTE,!0,12],[2,2,r.UNSIGNED_SHORT,!0,16]]);return{ready:()=>o()!==null,draw({uniforms:a,fold:s}){const n=o(),i=Ts(E.width,E.height);r.bindFramebuffer(r.FRAMEBUFFER,i.msaa),r.viewport(0,0,E.width,E.height),r.clearColor(0,0,0,1),r.clearDepth(1),r.enable(r.DEPTH_TEST),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT),ot(e,a),ks(n),r.disable(r.DEPTH_TEST),r.bindFramebuffer(r.READ_FRAMEBUFFER,i.msaa),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,i.resolved),r.blitFramebuffer(0,0,E.width,E.height,0,0,E.width,E.height,r.COLOR_BUFFER_BIT,r.NEAREST),r.bindFramebuffer(r.FRAMEBUFFER,E.frame),ot(t,s),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,i.resolvedTexture),r.uniform1i(t.u("uScene"),0),r.drawArrays(r.TRIANGLES,0,3)}}}const sh={beads:oh,gyroid:ah,hilbert:nh},As=e=>{let t=Xa.get(e);return t||Xa.set(e,t=sh[e]()),t},_t=e=>As(e).ready();function rh(){As(h.ringLook).draw(Zc(h,E))}const Ne=r.getExtension("KHR_parallel_shader_compile"),ih=Ne?Ne.COMPLETION_STATUS_KHR:0,Lt=C.has("bench"),ke=[];let at=0;const Ss={texts:new Set},Rs=()=>{const e=r.getExtension("WEBGL_debug_renderer_info");return String(r.getParameter(e?e.UNMASKED_RENDERER_WEBGL:r.RENDERER))},lh=e=>{ms(document,ds(e,Rs()),Ss),setTimeout(()=>{throw e})};function Vo(e,t=0){const o=r.createProgram(),a=[r.VERTEX_SHADER,r.FRAGMENT_SHADER].map(u=>r.createShader(u));let s="waiting",n=0;const i=()=>{[Ac,e].forEach((u,m)=>{r.shaderSource(a[m],u),r.compileShader(a[m]),r.attachShader(o,a[m])}),r.linkProgram(o),s="building",n=performance.now(),at++};Ne||Lt?i():ke.push({order:t,issue:i});const l=()=>{at++,r.getProgramParameter(o,r.LINK_STATUS)?s="ready":(s="failed",lh(new Error(`${r.getProgramInfoLog(o)??"link failed"}
${a.map(u=>r.getShaderInfoLog(u)).join(`
`)}`)))},c=new Map,f={program:o,order:t,u:u=>{let m=c.get(u);return m===void 0&&c.set(u,m=r.getUniformLocation(o,u)),m},ready:()=>(s==="building"&&(!Ne||Lt||r.getProgramParameter(o,ih))&&l(),s==="building"&&performance.now()-n>Ua&&ms(document,ds(new Error(`a shader has been building for over ${Ua/1e3} s and the driver has not said it is done`),Rs()),Ss),s==="ready")};return Ms.set(f,()=>s),f}const Ms=new Map;let Ka=0;const Xe=!Ne&&!Lt,ch=()=>{const e=ke.reduce((t,o)=>o.order<t.order?o:t,ke[0]);e&&(Xe&&++Ka<4||(Ka=0,ke.splice(ke.indexOf(e),1)[0].issue()))},Ie=new Map,Ot={lite:0,full:2},hh={flat:Tc,curved:xc};function Te(e,t=!1){const o=`${e}${t?" lite":""}`;let a=Ie.get(o);if(!a){const s=t?Ot.lite:Ot.full,n=Ji(hh[e],Ce,t);a=Object.assign(Vo(h.deep?ul(n,e):n,s),{fragment:o}),Ie.set(o,a)}return a}const Fs=()=>h.choice.space?"curved":"flat",Pt=new Set,Et={texture:r.createTexture(),frame:r.createFramebuffer()};{r.bindTexture(r.TEXTURE_2D,Et.texture);const[e,t]=Ce?[r.RGBA16F,r.HALF_FLOAT]:[r.RGBA8,r.UNSIGNED_BYTE];r.texImage2D(r.TEXTURE_2D,0,e,4,4,0,r.RGBA,t,null),r.bindFramebuffer(r.FRAMEBUFFER,Et.frame),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Et.texture,0),r.bindFramebuffer(r.FRAMEBUFFER,null)}const xt=e=>e.ready()&&Pt.has(e),fh=e=>{if(!e.ring)return xt(Te(e.space?"curved":"flat"));const t=_t(h.ringLook);return _t(cs(h.ringLook)),t};function ja(e){for(const t of[e,...Ie.values()])if(!(Pt.has(t)||!t.ready())){r.bindFramebuffer(r.FRAMEBUFFER,Et.frame),r.viewport(0,0,4,4),r.useProgram(t.program),r.drawArrays(r.TRIANGLES,0,3),Pt.add(t),at++;return}}let be=null,_s=1/0,ze=!1;const uh=500,dh=(e,t)=>{if(ze||e&&e.order===Ot.lite)return 1;const o=Math.min(1,Math.max(0,(t-_s)/uh));return o>=1&&(ze=!0),o};let Ls=!1;function mh(){Ls=!0;const t=Fs()==="flat"?"curved":"flat";Te(t)}const Fe=document.createElement("div"),Os="position:fixed;right:14px;bottom:12px;font:12px sans-serif;color:#8cf;opacity:.8;pointer-events:none",ph="position:fixed;inset:0;display:grid;place-items:center;font:20px sans-serif;color:#8cf;background:#04050a;pointer-events:none";Fe.style.cssText=Os;Fe.textContent="building the lights…";document.body.append(Fe);const gh={order:Ot.full};function wh(e){if(h.choice.ring){ze=_t(h.ringLook)||ze,Fe.style.display="none";const f=h.pending??h.switchTo;return f&&!f.ring&&ja(Te(f.space?"curved":"flat")),null}const t=Fs(),o=Te(t),a=Xe?["flat","curved"].map(f=>Te(f)):[],s=be===null&&!Xe?Te(t,!0):null;ja(o);let n=null;if(xt(o)&&a.every(xt)){if(be===null){const f=(1-h.beats%1)%1*(6e4/ee);_s=e+f}be=n=o,!Ls&&!Lt&&Ne&&mh()}else s&&xt(s)&&(n=s);const i=!n&&be!==null,l=Xe&&be===null,c=Xe&&!n&&(ke.length>0||[...Ie.values()].some(f=>!f.ready()));return Fe.style.cssText=l?ph:Os,Fe.style.display=l||(i||c)&&!C.has("clean")?"block":"none",n}const vh=()=>({revealed:ze,shown:h.choice.ring?ze?`ring ${h.ringLook}`:null:[...Ie.entries()].find(([,e])=>e===be)?.[0]??null,programs:[...Ie.entries()].map(([e,t])=>[e,Ms.get(t)?.(),Pt.has(t)])}),B=fi(()=>h.knobs,{get:()=>h.paletteAt,set:ts},{get:()=>h.neon.to,set:os}),bh=new Map(B.params().map(e=>[e.id,e]));function Va(e,t){const o=B.get(e);Ps(e,t.find(a=>a>o+1e-6)??t[0])}function Ps(e,t){B.set(e,t),Dt()}const yh=()=>Ps("palette",(B.get("palette")+1)%V.length);function Eh(){for(const[e,t]of Object.entries(Zr)){const o=St(e);C.has(`k.${e}`)||(h.knobs[o].set=nt(L[o],t),h.knobs[o].now=h.knobs[o].set)}}let Ya=null,Ct="";function Cs(e){Js(e).then(t=>{Ya||(Ya=t,ui(t,B,Dt),Ct="",Q())},t=>{Ct=`MIDI: ${t.message}`,Q()})}Zs(Cs);const Yo=new Map,Qo=new Map;function Ns(){vt.replaceChildren(),Yo.clear(),Qo.clear();const e=document.createElement("b");e.textContent="knobs",vt.append(e);for(const t of B.panel()){const o=bh.get(t);vt.append(o.choices?kh(o,o.choices):xh(o))}Dt()}function xh(e){const t=document.createElement("label"),o=document.createElement("span");o.textContent=e.name;const a=document.createElement("input");Object.assign(a,{type:"range",min:"0",max:"1",step:"0.001"}),a.value=String(nt(e,B.get(e.id))),a.addEventListener("input",()=>B.set(e.id,It(e,Number(a.value)))),a.addEventListener("change",()=>a.blur());const s=document.createElement("i");return t.append(o,a,s),Yo.set(e,{input:a,value:s,name:o}),t}function kh(e,t){const o=document.createElement("label"),a=document.createElement("span");a.textContent=e.name;const s=document.createElement("select");return s.append(...t.map((n,i)=>Object.assign(document.createElement("option"),{value:String(i),textContent:n}))),s.value=String(B.get(e.id)),s.addEventListener("change",()=>{B.set(e.id,Number(s.value)),s.blur()}),o.append(a,s),Qo.set(e,s),o}function Dt(){vt.hidden=!h.shown;for(const[e,t]of Qo)t.value=String(B.get(e.id));for(const[e,{input:t,value:o,name:a}]of Yo){e.id==="speed"&&(a.textContent=z()?"music":e.name),document.activeElement!==t&&(t.value=String(nt(e,B.get(e.id))));const s=B.now(e.id);o.textContent=Math.abs(s)<.1&&s!==0?s.toFixed(3):s.toFixed(2)}}const kt=document.querySelector("#listen");let Qa="",Eo=[];function De(e=!1){kt.hidden=!h.shown;const t=Kr(k,performance.now()),o=`${So?`<button data-act="computer" title="${ga.computer}">🖥 this computer</button>`:`<span class="dim">${un}</span>`} <button data-act="file" title="${ga.file}">📁 file</button>`,s=`${k.input?`<span title="${k.input.label}">♪ ${k.input.label}</span> <button data-act="stop">stop</button>`:k.kind?`asking for ${Ur[k.kind]}… <button data-act="stop">stop</button> · ${o}`:o}<div class="meter" title="level, bass, mids, highs and the kick">${["lvl","bass","mid","high","kick"].map(n=>`<span><i></i><b>${n}</b></span>`).join("")}</div><div class="note">${t}</div>`;s===Qa&&!e||(Qa=s,kt.innerHTML=s,Eo=[...kt.querySelectorAll(".meter i")])}function Is(e,t){dn(k,e,t,performance.now(),pn,()=>(De(),Q())),De(),Q()}kt.addEventListener("click",e=>{const t=e.target.closest("button")?.dataset.act;t==="stop"?mn(k):(t==="computer"||t==="file")&&Is(t),e.target.closest("button")?.blur(),De(),Q()});addEventListener("dragover",e=>e.preventDefault());addEventListener("drop",e=>{e.preventDefault();const t=e.dataTransfer?.files[0];t&&Is("file",t)});const zs={view:fh,ring:_t};addEventListener("keydown",e=>{const t=e.key.toLowerCase(),o=ie.find(a=>a.key===t);o?.ring&&h.choice.ring?hs():o?(h.switchTo=null,h.pending=o,Xo(zs)):t==="t"?Va("lag",jl):t==="u"?Va("hueShift",Vl):t==="f"?(h.fly=!h.fly,h.hands=!1):t==="n"?yh():t==="c"&&nn&&!e.ctrlKey&&!e.metaKey?Cs():t==="i"?(Xr(k,performance.now(),pn,()=>(De(),Q())),De()):t==="m"?bo.on=!bo.on:t==="g"?h.lookWanderOn=!h.lookWanderOn:t==="h"?h.shown=!h.shown:t==="enter"?document.fullscreenElement?document.exitFullscreen():document.body.requestFullscreen():(A.add(t===" "?"space":t),h.hands=!0),Q()});addEventListener("keyup",e=>A.delete(e.key===" "?"space":e.key.toLowerCase()));addEventListener("blur",()=>A.clear());M.addEventListener("pointerdown",e=>{lt.dragging=!0,h.hands=!0,M.setPointerCapture(e.pointerId)});M.addEventListener("pointerup",()=>lt.dragging=!1);M.addEventListener("pointermove",e=>{lt.dragging&&sc(e.movementX*.004,-e.movementY*.004)});function Q(){xe.hidden=!h.shown,xe.innerHTML=`<b>${h.choice.name}</b><br>
    1 to 8 change the room · I listen to this computer or the file box, and stop · N next palette (${V[h.paletteAt]}) · T time shift · U hue shift<br>
    ${So?"this computer's sound: in the box, pick Entire screen, click the screen, and switch on 'Also share system audio' at the bottom<br>":`${un}<br>`}
    drag to look · W A S D move · F ${h.fly?"stop drifting":"drift"} · M ear meter · G look wander ${h.lookWanderOn?"off":"on"} · H hide this · Enter full screen${nn?"<br>C connect the X-Touch Mini: its 8 knobs turn the 8 sliders":""}${Ct&&`<br>${Ct}`}${Th()}`}const q={frames:0,gpu:0,gpuFrames:0,since:0,text:""};function Th(){return h.stats?`<br>${q.text}`:""}function Ah(e,t){q.frames++;for(const s of t)q.gpu+=s,q.gpuFrames++;if(e-q.since<.5)return;const o=q.frames/(e-q.since),a=q.gpuFrames?`${(q.gpu/q.gpuFrames*1e3).toFixed(1)} ms`:"not known here";q.text=`${o.toFixed(0)} frames a second · GPU ${a} a frame · drawing ${E.width}×${E.height}, shown at ${M.width}×${M.height}`,Object.assign(q,{frames:0,gpu:0,gpuFrames:0,since:e}),h.stats&&Q()}Q();const Sh=()=>uc().forEach((e,t)=>Eo[t]&&(Eo[t].style.transform=`scaleY(${Math.max(.04,e)})`));{const e=new URLSearchParams(location.search),t=e.get("bench");t!==null&&addEventListener("error",o=>{const a={label:`${e.get("label")??""}-error`,error:String(o.error?.message??o.message)};fetch(`http://localhost:${t}/`,{method:"POST",body:JSON.stringify(a)})})}const Za=C.get("spaces")?.split(","),so=tr(ie.map(e=>e.key)).filter(e=>!Za||Za.includes(e.space));let Ge=null;function Ja(e){h.choice=ie.find(t=>t.key===e.space),h.cam=jn(),qo(),h.knobs=Vn(an(L),C),Object.assign(h,{fly:!1,hideHere:!1,wander:!1,clock:0,hands:!1}),Ns(),Q()}function Rh(e,t){if(!Ge){Ge=ar(e),Ja(so[0]);return}const o=nr(Ge,so,e,t,a=>({name:ie.find(s=>s.key===a.space).name}));o==="start"&&Ja(so[Ge.run]),o==="done"&&Mh(Ge)}async function Mh(e){const t=r.getExtension("WEBGL_debug_renderer_info"),o=String(r.getParameter(t?t.UNMASKED_RENDERER_WEBGL:r.RENDERER)),a={label:C.get("label")??"",renderer:o,size:lo,at:new Date().toISOString(),results:e.results};xe.hidden=!1,xe.innerHTML=`<b>bench done</b> · ${o}<br>${e.results.map(s=>`${s.space}: ${s.gpuMs.toFixed(1)} ms`).join(" · ")}`;try{await fetch(`http://localhost:${Wo}/`,{method:"POST",body:JSON.stringify(a)}),xe.innerHTML+="<br>sent"}catch(s){xe.innerHTML+=`<br>not sent: ${String(s)}`}}function Fh(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2"),o=[];let a=null;return{available:t!==null,begin(){!t||o.length>4||(a=e.createQuery(),e.beginQuery(t.TIME_ELAPSED_EXT,a))},end(){!t||!a||(e.endQuery(t.TIME_ELAPSED_EXT),o.push(a),a=null)},done(){if(!t)return[];const s=[],n=e.getParameter(t.GPU_DISJOINT_EXT);for(;o.length&&e.getQueryParameter(o[0],e.QUERY_RESULT_AVAILABLE);){const i=o.shift();n||s.push(e.getQueryParameter(i,e.QUERY_RESULT)/1e9),e.deleteQuery(i)}return s}}}const Ke=C.has("render"),re={on:!1,sub:0,jitter:[0,0]},_h=.5;function Lh(e){const{width:t,height:o}=e,a=new Float32Array(t*o*4);r.bindFramebuffer(r.FRAMEBUFFER,e.frame),r.readPixels(0,0,t,o,r.RGBA,r.FLOAT,a),r.bindFramebuffer(r.FRAMEBUFFER,null);const s=new Uint16Array(t*o*3);for(let l=0;l<o;l++)for(let c=0;c<t;c++)for(let f=0;f<3;f++)s[(l*t+c)*3+f]=Math.round(Math.min(1,Math.max(0,a[((o-1-l)*t+c)*4+f]))*65535);const n=new Uint8Array(s.buffer);let i="";for(let l=0;l<n.length;l+=32768)i+=String.fromCharCode(...n.subarray(l,l+32768));return btoa(i)}function Oh(e){const t=Vo(Bi),o={texture:r.createTexture(),frame:r.createFramebuffer(),width:0,height:0},a={texture:r.createTexture(),frame:r.createFramebuffer(),width:0,height:0};Object.assign(window,{renderReady:()=>t.ready(),renderBegin:s=>{for(const i of["EXT_float_blend","OES_texture_float_linear"])if(!r.getExtension(i))throw new Error(`the card lacks ${i}: no accumulation`);re.on=!0,_n.next=Ln(s),h.walker=null,e.restart(),Object.assign(o,{width:E.width,height:E.height}),r.bindTexture(r.TEXTURE_2D,o.texture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,o.width,o.height,0,r.RGBA,r.FLOAT,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.bindFramebuffer(r.FRAMEBUFFER,o.frame),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o.texture,0);const n=r.canvas;Object.assign(a,{width:n.width,height:n.height}),r.bindTexture(r.TEXTURE_2D,a.texture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA16F,a.width,a.height,0,r.RGBA,r.HALF_FLOAT,null),r.bindFramebuffer(r.FRAMEBUFFER,a.frame),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a.texture,0),r.bindFramebuffer(r.FRAMEBUFFER,null)},renderFrame:(s,n,i,l)=>{const c=s/n,f=d=>(c+d)*1e3;let u=0,m=null;l&&(r.bindFramebuffer(r.FRAMEBUFFER,o.frame),r.viewport(0,0,o.width,o.height),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT));for(let d=0;d<i;d++){const p=el(d,i),g=p.time*_h/n;if(re.sub=g,e.step(f(g),g-u),u=g,!!l){if(re.jitter=[p.x,p.y],m=e.draw(f(g)),!m)throw new Error("the scene program is not ready");r.bindFramebuffer(r.FRAMEBUFFER,o.frame),r.viewport(0,0,o.width,o.height),r.useProgram(t.program),r.bindTexture(r.TEXTURE_2D,E.texture),r.uniform1i(t.u("uImage"),0),r.enable(r.BLEND),r.blendColor(1/i,1/i,1/i,1/i),r.blendFunc(r.CONSTANT_COLOR,r.ONE),r.drawArrays(r.TRIANGLES,0,3),r.disable(r.BLEND),r.finish()}}let w=null;return l&&(e.present(o,m,f(u),s,a.frame),w=Lh(a)),e.end(),re.sub=1/n,e.step(f(1/n),1/n-u),re.sub=0,re.jitter=[0,0],w}})}function Ph(e,t,o,a){const{music:s}=t;Xo(t.ready);const n=a/1e3;er(L,e.knobs,o,n,e.wander),e.lookWanderBlend=rl(e.lookWanderBlend,e.lookWanderOn,o),z()||hn(s,o,!1);const i=ct(),l=sn(i);if(e.clock+=o*(z()?s.clock.bpm/ee:le("speed")*l),z()?e.beats=s.clock.beats+(e.lead+t.sub)*s.clock.bpm/60:t.heldBeat||(e.beats+=o*ee*le("speed")*l/60),e.show=ln(e.beats,z()?s.clock.bpm:ee),z()){const d=Math.min(1,Qe());e.show.tension=Math.min(1,e.show.tension*(1-d)+s.feel.tension*d),e.show.kick*=1-(1-s.feel.alive)*d,e.show.drop*=1-(1-s.feel.alive)*d}e.show.kick*=i,e.show.drop*=i;const c=e.lastBeats===null?0:Math.max(0,e.beats-e.lastBeats);e.lastDrift===null?e.drift=e.beats:e.drift=lr(e.drift,c,$o()),e.show.tension=i*e.show.tension+(1-i)*cr(e.drift);const f=e.lastBeats===null?0:e.beats-e.lastBeats,u=e.lastBeats;e.apart=ur(e.apart,e.show.tension,f);const m=e.lastDrift===null?0:Math.max(0,e.drift-e.lastDrift),w=e.lastDrift===null?null:gl(e.drive,z()&&i>=pl,s.sections.marks,m);if(w&&(ts((e.paletteAt+1)%V.length),w.preset&&os((e.neon.to+1)%Be.length),Ec(t.ready),e.choice.ring&&yc()),e.palFade=Math.min(1,e.palFade+m/Cn),e.warm=(1-2*s.sections.mood.brightness)*Ee(),e.neon.k=Math.min(1,e.neon.k+Math.max(0,e.drift-(e.lastDrift??e.drift))/ni),e.lastBeats=e.beats,e.lastDrift=e.drift,!e.choice.ring&&Pe()){const p=t.heldBeat||t.fed&&s.input===null?Math.min(1,Math.max(0,f))*(z()?l:1):o*(z()?s.clock.bpm:ee*le("speed"))*l/60,g=Da(),v=dr(u,e.beats)&&i>=rn,T=g.at;e.walk=Xl(g,p,e.beats,u,v,e.show.tension,(z()?s.clock.bpm:ee)*l),g.leg&&wl(T,g.at,Do(g.leg,g.legAt))&&fs(t.ready)&&(e.walk=Da().pose)}if(!e.choice.ring){const d=e.choice.space;d?fc(d,o,n):rc(o,n)}return w!==null}const xo=C.get("frame"),ko=C.get("level"),Ch=Xi(r,e=>Vo(e,-1),Ce,xo===null?null:Number(xo)),ro=()=>Math.min(window.devicePixelRatio,2),Ds=()=>{h.sharp??=Ml(ko===null?Fl(M.clientWidth*M.clientHeight*ro()**2,h.scale):Number(ko)),M.width=Math.round(M.clientWidth*ro()),M.height=Math.round(M.clientHeight*ro());const e=Math.min(1,h.sharp.level);Wo!==null?qa(lo.width,lo.height):qa(Math.max(1,Math.round(M.width*e)),Math.max(1,Math.round(M.height*e)))};new ResizeObserver(Ds).observe(M);let Nh=0,Bs=null;const Nt=Fh(r);let gt=performance.now();Object.assign(window,{setBeats:e=>h.beats=e,feedMusic:mc,musicTrace:dc,earMarks:()=>k.sections.marks.map(e=>[Math.round(e.t),e.kind])});const Zo=C.get("wall")!==null,Ih=200,zh=C.get("still")!==null&&xo==="0",Dh=Zo?yl:bl;Object.assign(window,{spaceInfo:()=>({canvas:[M.width,M.height],picture:[E.width,E.height],sharp:h.sharp?.level??null,contextLost:r.isContextLost(),look:Zn(),lookBase:Go(),...vh()})});let en=!1,tn=0,io=0;function Hs(e,t){k.input&&(Yr(k,t),is()),De(),Sh(),vc(k.sections,h.shown);const o=Ph(h,{music:k,fed:ve.fed,heldBeat:C.has("beat"),sub:re.sub,ready:zs},t,e),a=e/1e3;(o||h.wander||++Nh%10===0)&&Dt();const s=Nt.done();if(at!==tn&&([tn,io]=[at,2]),Ah(a,s),Wo!==null)Rh(a,s);else if(h.sharp&&ko===null){const n=h.sharp.level;if(Nt.available)for(const i of s)h.sharp=_l(h.sharp,i,a,h.scale,Dh);else io>0?io--:h.sharp=Ll(h.sharp,t,a,h.scale,Zo?In:0);h.sharp.level!==n&&(Ds(),Q())}}function qs(e){ch();const t=wh(e);if(h.choice.ring)return r.bindFramebuffer(r.FRAMEBUFFER,E.frame),r.viewport(0,0,E.width,E.height),rh(),gh;if(t){r.bindFramebuffer(r.FRAMEBUFFER,E.frame),r.viewport(0,0,E.width,E.height);const o=Oc(h,E,re.jitter);Bs=o.hero,ot(t,o.uniforms),r.drawArrays(r.TRIANGLES,0,3)}return t}function Us(e,t,o,a,s){const{look:n,extra:i}=Pc(h,Bs);Ch(e,M,n,{...i,reveal:dh(t,o),frame:a,into:s})}requestAnimationFrame(function e(t){if(re.on)return;if(Zo&&t-gt<1e3/In-4){requestAnimationFrame(e);return}if(zh&&!Ke&&t-gt<Ih){requestAnimationFrame(e);return}const o=Ke?0:Math.min(.1,(t-gt)/1e3);gt=t,(!Ke||!en)&&Hs(Ke?0:t,o),en=!0,Nt.begin(),Us(E,qs(t),t),Nt.end(),ve.flash=!1,requestAnimationFrame(e)});Ke&&Oh({step:Hs,draw:qs,present:Us,restart:()=>{h.lastBeats=null,h.lastDrift=null,h.drive=Nn(),h.clock=0},end:()=>{ve.flash=!1}});Eh();Ns();
