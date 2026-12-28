import{r as xe,a6 as Ee}from"./look-CLGEko2d.js";import{g as r,p as D,h as N,J as Te,s as we,a3 as ge,G as E,f as A,a4 as Fe,v as Re,m as H,w as Me,F as K,a5 as J,z as Ae,A as _e,D as ye,N as Se,a0 as De,e as k,C as Oe,V as Le,X as Be,d as ke,B as Z,k as Ue,a6 as Ie,r as Ce,$ as ee,a7 as Ne,Q as Pe,a8 as He,a9 as te,aa as Xe,ab as Ge,y as ze,x as We,T as Ke,I as $e}from"./warm-CBJkJzQ2.js";const Q=.2,je=14/1e3,Ve=25/1e3,re=30,qe=[60,120,144],ae=.05,Qe=1.5,$=60,Ye=.9,Je=.8,Ze=.75,et=24,fe=.5,W=3,tt=2e6,rt=e=>({level:e,sum:0,frames:0,since:0,dropped:-W,missed:0,lateSum:0,best:1/0,rose:0,failed:1/0,failedAt:-1/0,fails:0,before:0,beforeMean:0,beforeMissed:0,waitUntil:-1/0,tick:0}),ne=e=>qe.reduce((n,a)=>Math.abs(a-1/e)<Math.abs(n-1/e)?a:n),at=(e,n)=>Math.max(Q,Math.min(n,Math.sqrt(tt/e)));function nt(e,n,a,o,s){const t={...e,sum:e.sum+n,frames:e.frames+1};if(t.level>o&&(t.level=o),a-e.since<fe)return t;const m=t.sum/t.frames;if(t.sum=0,t.frames=0,t.since=a,m<=0)return t;const i=t.level*Math.sqrt(s/m);return m>s*1.15?(t.level=Math.max(Q,Math.max(i,t.level*Math.SQRT1_2)),t.dropped=a):m<s*.8&&a-e.dropped>W&&(t.level=Math.min(o,i,t.level*1.1)),t}function ot(e,n,a,o,s){const t={...e,sum:e.sum+n,frames:e.frames+1};if(t.level>o&&(t.level=o),n>Qe*(s>0?1/s:Math.max(1/ne(e.best),e.tick))&&([t.missed,t.lateSum]=[t.missed+1,t.lateSum+n]),a-e.since<fe)return t;const i=t.sum/t.frames,p=t.frames,l=t.missed,v=t.lateSum;if(p<10)return t;t.sum=0,t.frames=0,t.missed=0,t.lateSum=0,t.since=a,s<=0&&(t.best=Math.min(t.best,i)),t.tick>0&&i<t.tick*Ye&&(t.tick=0);const b=s>0?1/s:Math.max(1/ne(t.best),t.tick);a-t.failedAt>$*(t.fails>=2?2:1)&&(t.failed=1/0);const T=c=>{t.fails=a-t.failedAt<2*$?t.fails+1:1,t.failed=Math.min(t.failed,c),t.failedAt=a},f=l*2>p||p>l&&(i*p-v)/(p-l)>b*1.15;return l>0&&!f&&l*5<=p&&a<t.waitUntil?(t.rose=0,t.before=0):l>0||f?(t.rose>0?(T(t.level),t.level=t.rose,t.before=0):f&&s<=0&&t.before>0&&i<=1/et&&t.level**2<=t.before**2*(.5+1e-9)&&i>=t.beforeMean*(1-ae)?(t.tick=i,t.failed=1/0,t.level=t.before,t.before=0):!f&&t.before>0&&l*5<=p&&l>=t.beforeMissed*Ze?(t.level=t.before,t.before=0,t.waitUntil=a+$):(!f&&t.before===0&&t.level<o&&T(t.level),(!f||t.before===0||i<t.beforeMean*(1-ae))&&([t.before,t.beforeMean,t.beforeMissed]=[t.level,i,l]),t.level=Math.max(Q,Math.min(t.level*(f?.9:Je),Math.max(t.level*Math.sqrt(b/i),t.level*Math.SQRT1_2)))),t.rose=0,t.dropped=a):a-e.dropped>W&&a>=t.waitUntil&&t.level<o&&t.level*1.1*1.1<=t.failed?(t.rose=t.level,t.level=Math.min(o,t.level*1.1),t.before=0):(t.rose=0,a-e.dropped>W&&(t.before=0)),t}const oe=9e4,j=4e3;function he(e,n,a){const o=e.message.trim()||"no log",s=o.length>j?`${o.slice(0,j)}
… (${o.length-j} more characters)`:o;return`${a} couldn't build its lights on this device (${n}).

${s}`}const it="position:fixed;left:8px;right:8px;top:48px;max-height:70vh;overflow:auto;margin:0;padding:12px;z-index:10;font:12px/1.4 monospace;white-space:pre-wrap;word-break:break-word;color:#fdd;background:#300c;border:1px solid #c66;border-radius:6px;user-select:text";function le(e,n,a){a.texts.has(n)||(a.texts.add(n),a.box||(a.box=e.createElement("pre"),a.box.style.cssText=it,e.body.append(a.box)),a.box.textContent=[...a.texts].join(`

`))}const st=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`,G=r.getExtension("KHR_parallel_shader_compile"),ct=G?G.COMPLETION_STATUS_KHR:0,V=D.has("bench"),U=[];let z=0;const At=()=>z++,me={texts:new Set},de=()=>{const e=r.getExtension("WEBGL_debug_renderer_info");return String(r.getParameter(e?e.UNMASKED_RENDERER_WEBGL:r.RENDERER))},ut=e=>{le(document,he(e,de(),document.title),me),setTimeout(()=>{throw e})};function ve(e,n=0){const a=r.createProgram(),o=[r.VERTEX_SHADER,r.FRAGMENT_SHADER].map(v=>r.createShader(v));let s="waiting",t=0;const m=()=>{[st,e].forEach((v,b)=>{r.shaderSource(o[b],v),r.compileShader(o[b]),r.attachShader(a,o[b])}),r.linkProgram(a),s="building",t=performance.now(),z++};G||V?m():U.push({order:n,issue:m});const i=()=>{z++,r.getProgramParameter(a,r.LINK_STATUS)?s="ready":(s="failed",ut(new Error(`${r.getProgramInfoLog(a)??"link failed"}
${o.map(v=>r.getShaderInfoLog(v)).join(`
`)}`)))},p=new Map,l={program:a,order:n,u:v=>{let b=p.get(v);return b===void 0&&p.set(v,b=r.getUniformLocation(a,v)),b},ready:()=>(s==="building"&&!C()&&(!G||V||r.getProgramParameter(a,ct))&&i(),s==="building"&&performance.now()-t>oe&&le(document,he(new Error(`a shader has been building for over ${oe/1e3} s and the driver has not said it is done`),de(),document.title),me),s==="ready")};return ft.set(l,()=>s),l}const ft=new Map;let ie=0;const se=!G&&!V;let pe=1/0;const _t=e=>pe=e;let I=null;const C=()=>(I&&r.getSyncParameter(I,r.SYNC_STATUS)===r.SIGNALED&&(r.deleteSync(I),I=null),I!==null),yt=()=>{if(C())return;const e=U.reduce((a,o)=>o.order<a.order?o:a,U[0]);if(!e||se&&++ie<4)return;ie=0;const n=se&&e.order>=pe;for(const{issue:a}of n?U.splice(0):U.splice(U.indexOf(e),1))a();n&&(I=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),r.flush())},ht=500;function St(){let e=1/0,n=!1;return(a,o=a)=>{e=Math.min(e,o);const s=n?1:xe((a-e)/ht,[0,1]);return n=s===1,s}}function Dt(e,n){e.enable(e.BLEND),e.blendColor(n,n,n,1),e.blendFunc(e.CONSTANT_COLOR,e.ZERO),e.drawArrays(e.TRIANGLES,0,3),e.disable(e.BLEND)}const Ot=`
vec3 toneOf(vec3 c) {
  c = max(c, 0.); // the hue shift can take a channel a little below nought
  return pow(c / (1. + c), vec3(1. / 2.2));
}
`,q=5;function lt(e,n){return Array.from({length:q},(a,o)=>({width:Math.max(1,e>>o+1),height:Math.max(1,n>>o+1)}))}const ce=42;function mt(e,n){const[a,o,s]=[n[0],n[1],n[2]],t=Math.min(1,Math.max(0,(a-Math.floor(a))/.3)),m=Math.floor(a)+t*t*(3-2*t),i=2+2*Math.floor(Math.min(1,Math.max(0,o))*2.99),[p,l]=[Math.cos(s),Math.sin(s)],{c:v,m:b}=e,T=[];for(let f=0;f<i;f++){const c=Math.floor(f/2),d=f%2?-1:1,u=d*(m*3.14159*3/64*(1+.5*c)+c*1.1+.8),w=[d*.3*Math.sin(c*2+1),.3*Math.cos(c*3+.5),1].map((x,g,F)=>x/Math.hypot(...F)),R=[-w[2],0,w[0]].map(x=>x/Math.hypot(w[0],w[2])),h=[w[1]*R[2]-w[2]*R[1],w[2]*R[0]-w[0]*R[2],w[0]*R[1]-w[1]*R[0]],y=5+2*c;for(let x=0;x<y;x++){const g=u+(x-.5*(y-1))*.26,F=R.map((P,be)=>Math.cos(g)*P+Math.sin(g)*h[be]),M=[p*F[0]-l*F[1],l*F[0]+p*F[1],F[2]],_=[0,1,2].map(P=>b[P]*M[0]+b[3+P]*M[1]+b[6+P]*M[2]),O=_[0]*v[2]-v[0]*_[2],L=_[1]*v[2]-v[1]*_[2],B=Math.hypot(O,L);B>=1e-4&&T.push(O/B,L/B)}}return T}function ue(e,n){const a=[0,.3333333333333333,.6666666666666666].map(s=>Math.cos(2*Math.PI*(e-s))),o=.2126*a[0]+.7152*a[1]+.0722*a[2];return[(a[0]-o)*n,(a[1]-o)*n,(a[2]-o)*n]}const Y=`#version 300 es
precision highp float;
precision highp int;
`,dt=`#version 300 es
precision highp float;
uniform sampler2D uImage;
out vec4 o;
void main() { o = texelFetch(uImage, ivec2(gl_FragCoord.xy), 0); }`,vt=`${Y}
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
`,pt=`${Y}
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
`,bt=`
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
`,xt=e=>`${Y}#define HDR ${e?1:0}
uniform sampler2D uImage;
uniform vec2 uFrom; // the drawn picture's size
uniform vec2 uTo;   // the screen's
#if HDR
uniform sampler2D uBloom;
uniform float uStrength, uExposure;
${e?bt:""}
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
uniform float uLens;   // the focal length of the scene's rays, for where the gem is on the screen
uniform vec3 uHeroC;   // the gem the beams come from, in the eye's axes (right, up, forward); uHeroD 0: none
uniform vec2 uBeam[${ce}]; // the beams' directions on the screen, from the gem's centre (beamsOf)
uniform int uBeams;
uniform float uHeroD;  // how far off it is (room units)
uniform vec4 uFan;     // the beat in the phrase, the tension, the gem's turn (radians), how strong the fans are
uniform float uFanBeat; // how much a kick adds to the fans' light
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
// a plane that snaps a little round on every beat (beamsOf: their directions, once a frame). Additive, the first hue, white at the root, soft across, past the
// edge of the picture, at least 1.5 pixels wide, dimmed where the gem or something nearer covers them (the picture's
// distance in alpha).
vec3 fansOf(vec2 px) {
  float on = smoothstep(.1, .5, uHeroC.z / length(uHeroC)) * uFan.w;
  if (uHeroD <= 0. || on <= 0.) return vec3(0);
  vec2 uv = (px * 2. - uTo) / uTo.y;
  vec2 r = uv - uLens * uHeroC.xy / uHeroC.z;
  float seen = smoothstep(uHeroD - .14, uHeroD - .03, texture(uImage, px / uTo).a);
  float pxw = 2. / uTo.y;
  float beat = uFan.x;
  float shine = (.2 + uFanBeat * uKick) * (floor(mod(beat, 4.)) < .5 ? 1.6 : 1.) * (1. + 2. * uDrop) * on * seen;
  float width = 1.1 * pxw * max(1., 1. + 2. * (uFan.w - 1.)); // the fans' knob past its start widens the beams too
  vec3 sum = vec3(0);
  for (int i = 0; i < ${ce}; i++) {
    if (i >= uBeams) break;
    vec2 dir = uBeam[i];
    float t = dot(r, dir), z = (r.x * dir.y - r.y * dir.x) / width;
    if (t < 0. || abs(z) > 3.) continue;
    sum += mix(uTint, vec3(1), .85 * exp(-t * 4.)) * exp(-z * z - t * .3);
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
`,Lt=["exposure","bloom","bloomThreshold","contrast","saturation","shadowHue","shadowTint","highlightHue","highlightTint","aberration","vignette","grain"],Bt=3,Et=4096;function Tt(e,n,a,o=null){const s=n(xt(a)),t=a?n(vt):null,m=a?n(pt):null,i=a?Array.from({length:q},()=>({texture:e.createTexture(),frame:e.createFramebuffer(),width:0,height:0})):[];let p=0;function l(T,f){lt(T,f).forEach((c,d)=>{const u=i[d];u.width===c.width&&u.height===c.height||(Object.assign(u,c),e.bindTexture(e.TEXTURE_2D,u.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,c.width,c.height,0,e.RGBA,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,u.frame),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,u.texture,0))})}function v(T,f,c){e.bindFramebuffer(e.FRAMEBUFFER,c.frame),e.viewport(0,0,c.width,c.height),e.bindTexture(e.TEXTURE_2D,f),e.uniform2f(T.u("uTo"),c.width,c.height),e.drawArrays(e.TRIANGLES,0,3)}function b(T,f){e.useProgram(t.program),e.uniform1i(t.u("uImage"),0),e.uniform1f(t.u("uThreshold"),f),i.forEach((c,d)=>{e.uniform1f(t.u("uFirst"),d===0?1:0),v(t,d===0?T:i[d-1].texture,c)}),e.useProgram(m.program),e.uniform1i(m.u("uImage"),0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let c=i.length-1;c>0;c--)v(m,i[c].texture,i[c-1]);e.disable(e.BLEND)}return function(f,c,d,u){if(!(s.ready()&&(!a||t.ready()&&m.ready())))return!1;const w=a&&d.bloom>0;e.activeTexture(e.TEXTURE0),w&&f.width>0&&(l(f.width,f.height),b(f.texture,d.bloomThreshold)),e.bindFramebuffer(e.FRAMEBUFFER,u.into??null),e.viewport(0,0,c.width,c.height);const{program:R,u:h}=s;e.useProgram(R),e.bindTexture(e.TEXTURE_2D,f.texture),e.uniform1i(h("uImage"),0),e.uniform2f(h("uFrom"),f.width,f.height),e.uniform2f(h("uTo"),c.width,c.height),a&&(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,i[0].texture),e.activeTexture(e.TEXTURE0),e.uniform1i(h("uBloom"),1),e.uniform1f(h("uStrength"),w?d.bloom/q:0),e.uniform1f(h("uExposure"),d.exposure)),e.uniform1f(h("uContrast"),d.contrast),e.uniform1f(h("uSaturation"),d.saturation),e.uniform3fv(h("uShadow"),ue(d.shadowHue,d.shadowTint)),e.uniform3fv(h("uHighlight"),ue(d.highlightHue,d.highlightTint)),e.uniform1f(h("uAberration"),d.aberration),e.uniform1f(h("uVignette"),d.vignette),e.uniform1f(h("uGrain"),d.grain),e.uniform1f(h("uKick"),u.kick),e.uniform1f(h("uReveal"),u.reveal),e.uniform1f(h("uBreathe"),u.breathe),e.uniform1f(h("uStreak"),u.streak),e.uniform1f(h("uBlack"),u.black),e.uniform1f(h("uDrop"),u.drop),e.uniform1f(h("uFlash"),u.flash),e.uniform1f(h("uHueKeep"),u.hueKeep),e.uniform3fv(h("uTint"),u.tint),e.uniform3fv(h("uHeroC"),u.hero?u.hero.c:[0,0,1]);const y=u.hero?mt(u.hero,u.show):[];return e.uniform1i(h("uBeams"),y.length/2),y.length&&e.uniform2fv(h("uBeam"),y),e.uniform1f(h("uHeroD"),u.hero?u.hero.dist:0),e.uniform1f(h("uLens"),u.hero?.lens??1.6),e.uniform4fv(h("uFan"),u.show),e.uniform1f(h("uFanBeat"),u.fanBeat),p=u.frame??o??(p+1)%Et,e.uniform1ui(h("uFrame"),p),e.uniform1f(h("uLevels"),u.into?1023:255),e.drawArrays(e.TRIANGLES,0,3),!0}}const X=D.has("render"),S={on:!1,sub:0,jitter:[0,0]},wt=.5;function gt(e){const{width:n,height:a}=e,o=new Float32Array(n*a*4);r.bindFramebuffer(r.FRAMEBUFFER,e.frame),r.readPixels(0,0,n,a,r.RGBA,r.FLOAT,o),r.bindFramebuffer(r.FRAMEBUFFER,null);const s=new Uint16Array(n*a*3);for(let i=0;i<a;i++)for(let p=0;p<n;p++)for(let l=0;l<3;l++)s[(i*n+p)*3+l]=Math.round(Math.min(1,Math.max(0,o[((a-1-i)*n+p)*4+l]))*65535);const t=new Uint8Array(s.buffer);let m="";for(let i=0;i<t.length;i+=32768)m+=String.fromCharCode(...t.subarray(i,i+32768));return btoa(m)}function Ft(e){const n=ve(dt),a={texture:r.createTexture(),frame:r.createFramebuffer(),width:0,height:0},o={texture:r.createTexture(),frame:r.createFramebuffer(),width:0,height:0};Object.assign(window,{renderReady:()=>n.ready(),renderBegin:s=>{for(const m of["EXT_float_blend","OES_texture_float_linear"])if(!r.getExtension(m))throw new Error(`the card lacks ${m}: no accumulation`);S.on=!0,Te.next=we(s),e.restart(),Object.assign(a,{width:N.width,height:N.height}),r.bindTexture(r.TEXTURE_2D,a.texture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,a.width,a.height,0,r.RGBA,r.FLOAT,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.bindFramebuffer(r.FRAMEBUFFER,a.frame),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a.texture,0);const t=r.canvas;Object.assign(o,{width:t.width,height:t.height}),r.bindTexture(r.TEXTURE_2D,o.texture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA16F,o.width,o.height,0,r.RGBA,r.HALF_FLOAT,null),r.bindFramebuffer(r.FRAMEBUFFER,o.frame),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o.texture,0),r.bindFramebuffer(r.FRAMEBUFFER,null)},renderFrame:(s,t,m,i)=>{const p=s/t,l=f=>(p+f)*1e3;let v=0,b=null;i&&(r.bindFramebuffer(r.FRAMEBUFFER,a.frame),r.viewport(0,0,a.width,a.height),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT));for(let f=0;f<m;f++){const c=ge(f,m),d=c.time*wt/t;if(S.sub=d,e.step(l(d),d-v),v=d,!(!i&&f<m-1)){if(S.jitter=[c.x,c.y],b=e.draw(l(d)),!i){r.finish();continue}if(!b)throw new Error("the scene program is not ready");r.bindFramebuffer(r.FRAMEBUFFER,a.frame),r.viewport(0,0,a.width,a.height),r.useProgram(n.program),r.bindTexture(r.TEXTURE_2D,N.texture),r.uniform1i(n.u("uImage"),0),r.enable(r.BLEND),r.blendColor(1/m,1/m,1/m,1/m),r.blendFunc(r.CONSTANT_COLOR,r.ONE),r.drawArrays(r.TRIANGLES,0,3),r.disable(r.BLEND),r.finish()}}let T=null;return i&&(e.present(a,b,l(v),s,o.frame),T=gt(o)),e.end(),S.sub=1/t,e.step(l(1/t),1/t-v),S.sub=0,S.jitter=[0,0],T}})}const kt=()=>({canvas:[A.width,A.height],picture:[N.width,N.height],sharp:E.sharp?.level??null,contextLost:r.isContextLost()});function Ut(e){const{page:n}=e;Object.assign(window,{setBeats:x=>E.beats=x,feedMusic:Re,musicTrace:Fe,earMarks:()=>H.sections.marks.map(x=>[Math.round(x.t),x.kind])});const a=D.get("frame"),o=D.get("level"),s=e.present?null:Tt(r,x=>ve(x,-1),Se,a===null?null:Number(a)),t=()=>Math.min(window.devicePixelRatio,2);let m=!1;const i=()=>{if(m=C())return;E.sharp??=rt(o===null?at(A.clientWidth*A.clientHeight*t()**2,E.scale):Number(o)),A.width=Math.round(A.clientWidth*t()),A.height=Math.round(A.clientHeight*t());const x=Math.min(1,E.sharp.level);e.bench?J(e.bench.size.width,e.bench.size.height):J(Math.max(1,Math.round(A.width*x)),Math.max(1,Math.round(A.height*x)))};new ResizeObserver(i).observe(A),i();let p=0;const l=Me(r);let v=performance.now();const b=D.get("wall")!==null,T=200,f=D.get("still")!==null&&a==="0",c=b?Ve:je;let d=!1,u=0,w=0;function R(x,g){H.input&&(Ae(H,g),_e()),n.drawListen(),n.drawMeters(),ye(H.sections,E.shown);const F=e.step({music:H,fed:K.fed,heldBeat:D.has("beat"),sub:S.sub},g,x),M=x/1e3;(F||E.wander||++p%10===0)&&n.showKnobs();const _=l.done();if(z!==u&&([u,w]=[z,2]),n.measure(M,_),e.bench)e.bench.frame(M,_);else if(E.sharp&&o===null&&!C()){const O=E.sharp.level;if(l.available)for(const L of _)E.sharp=nt(E.sharp,L,M,E.scale,c);else w>0?w--:E.sharp=ot(E.sharp,g,M,E.scale,b?re:0);E.sharp.level!==O&&(i(),n.show())}}function h(x){return e.drawScene(x)}function y(x,g,F,M,_){if(e.present)return e.present(F);const{look:O,extra:L}=e.frameLook(),B=e.reveal(g,F);s(x,A,O,{...L,reveal:B,frame:M,into:_}),_||e.over?.(B)}requestAnimationFrame(function x(g){if(S.on)return;if(b&&g-v<1e3/re-4){requestAnimationFrame(x);return}if(f&&!X&&g-v<T){requestAnimationFrame(x);return}const F=X?0:Math.min(.1,(g-v)/1e3);v=g,(!X||!d)&&R(X?0:g,F),d=!0,m&&i(),l.begin();const M=h(g);C()||y(N,M,g),l.end(),e.meanwhile?.(C()),K.flash=!1,requestAnimationFrame(x)}),X&&Ft({step:R,draw:h,present:y,restart:()=>{E.lastBeats=null,E.lastDrift=null,E.drive=De(),E.travel=0,E.ahead=0,e.restart?.()},end:()=>{K.flash=!1}}),n.setLook(),n.buildKnobs()}function It(e,n,a,o,s){const{music:t}=n,m=o/1e3;Ee(e.list,e.knobs,a,m,e.wander),k()||Oe(t,a,!1);const i=e.level=Le(),p=$e(i),l=k()?Math.min(1,Be(i)):ke(i);if(k()?e.beats=t.clock.beats+(e.lead+n.sub)*t.clock.bpm/60:n.heldBeat||(e.beats+=a*Z*Ue("speed")*l/60),e.show=Ie(e.beats,k()?t.clock.bpm:Z),k()){const u=Math.min(1,Ce());e.show.tension=Math.min(1,e.show.tension*(1-u)+t.feel.tension*u),e.show.kick*=1-(1-t.feel.alive)*u,e.show.drop*=1-(1-t.feel.alive)*u}else e.show.tension=Math.max(e.show.tension,.85*(e.show.beat%ee/ee)**3);e.show.kick*=i,e.show.drop*=i;const v=e.lastBeats===null?0:Math.max(0,e.beats-e.lastBeats);e.lastDrift===null?e.drift=e.beats:e.drift=Ne(e.drift,v,Pe()),e.show.tension=i*e.show.tension+(1-i)*He(e.drift);const b=e.lastDrift===null?0:Math.max(0,e.drift-e.lastDrift);e.lastBeats!==null&&(e.travel+=p.travel*Math.min(4,Math.max(0,te(e.beats)-te(e.lastBeats)))),e.ahead+=(p.wanderSpeed-1)*b*s;const T=e.lastBeats===null?0:e.beats-e.lastBeats,f=e.lastBeats,c=e.lastDrift,d=e.lastDrift===null?null:Xe(e.drive,k()&&i>=Ge,t.sections.marks,b);return d&&ze(),We(b),e.warm=(1-2*t.sections.mood.brightness)*Ke(),e.lastBeats=e.beats,e.lastDrift=e.drift,{change:d,pace:l,slowStep:b,passed:T,lastBeats:f,lastDrift:c}}export{Bt as F,dt as O,Lt as P,Ot as T,st as V,Dt as a,_t as b,se as c,kt as d,C as e,St as f,V as g,G as h,yt as i,At as j,ve as l,S as o,ft as p,Ut as r,It as s,U as u};
