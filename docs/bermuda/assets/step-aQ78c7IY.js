import{i as xe,Z as Ee}from"./pages-BXG0P7n4.js";import{g as r,p as D,h as C,F as Te,s as we,a3 as ge,a4 as Fe,f as Re,m as H,A as E,i as A,c as Me,a5 as Z,w as Ae,x as _e,z as ye,a2 as K,J as Se,Z as De,d as k,y as Oe,T as Be,U as Le,j as ke,B as J,e as Ue,a6 as Ie,r as Ne,Y as ee,a7 as Ce,N as Pe,a8 as He,a9 as te,aa as Xe,ab as Ge,v as ze,u as We,O as Ke,D as $e}from"./params-Cgvv6VKP.js";const Y=.2,je=14/1e3,Ve=25/1e3,re=30,qe=[60,120,144],ae=.05,Ye=1.5,$=60,Qe=.9,Ze=.8,Je=.75,et=24,fe=.5,W=3,tt=2e6,rt=e=>({level:e,sum:0,frames:0,since:0,dropped:-W,missed:0,lateSum:0,best:1/0,rose:0,failed:1/0,failedAt:-1/0,fails:0,before:0,beforeMean:0,beforeMissed:0,waitUntil:-1/0,tick:0}),oe=e=>qe.reduce((o,a)=>Math.abs(a-1/e)<Math.abs(o-1/e)?a:o),at=(e,o)=>Math.max(Y,Math.min(o,Math.sqrt(tt/e)));function ot(e,o,a,n,s){const t={...e,sum:e.sum+o,frames:e.frames+1};if(t.level>n&&(t.level=n),a-e.since<fe)return t;const d=t.sum/t.frames;if(t.sum=0,t.frames=0,t.since=a,d<=0)return t;const i=t.level*Math.sqrt(s/d);return d>s*1.15?(t.level=Math.max(Y,Math.max(i,t.level*Math.SQRT1_2)),t.dropped=a):d<s*.8&&a-e.dropped>W&&(t.level=Math.min(n,i,t.level*1.1)),t}function nt(e,o,a,n,s){const t={...e,sum:e.sum+o,frames:e.frames+1};if(t.level>n&&(t.level=n),o>Ye*(s>0?1/s:Math.max(1/oe(e.best),e.tick))&&([t.missed,t.lateSum]=[t.missed+1,t.lateSum+o]),a-e.since<fe)return t;const i=t.sum/t.frames,p=t.frames,h=t.missed,v=t.lateSum;if(p<10)return t;t.sum=0,t.frames=0,t.missed=0,t.lateSum=0,t.since=a,s<=0&&(t.best=Math.min(t.best,i)),t.tick>0&&i<t.tick*Qe&&(t.tick=0);const b=s>0?1/s:Math.max(1/oe(t.best),t.tick);a-t.failedAt>$*(t.fails>=2?2:1)&&(t.failed=1/0);const T=c=>{t.fails=a-t.failedAt<2*$?t.fails+1:1,t.failed=Math.min(t.failed,c),t.failedAt=a},f=h*2>p||p>h&&(i*p-v)/(p-h)>b*1.15;return h>0&&!f&&h*5<=p&&a<t.waitUntil?(t.rose=0,t.before=0):h>0||f?(t.rose>0?(T(t.level),t.level=t.rose,t.before=0):f&&s<=0&&t.before>0&&i<=1/et&&t.level**2<=t.before**2*(.5+1e-9)&&i>=t.beforeMean*(1-ae)?(t.tick=i,t.failed=1/0,t.level=t.before,t.before=0):!f&&t.before>0&&h*5<=p&&h>=t.beforeMissed*Je?(t.level=t.before,t.before=0,t.waitUntil=a+$):(!f&&t.before===0&&t.level<n&&T(t.level),(!f||t.before===0||i<t.beforeMean*(1-ae))&&([t.before,t.beforeMean,t.beforeMissed]=[t.level,i,h]),t.level=Math.max(Y,Math.min(t.level*(f?.9:Ze),Math.max(t.level*Math.sqrt(b/i),t.level*Math.SQRT1_2)))),t.rose=0,t.dropped=a):a-e.dropped>W&&a>=t.waitUntil&&t.level<n&&t.level*1.1*1.1<=t.failed?(t.rose=t.level,t.level=Math.min(n,t.level*1.1),t.before=0):(t.rose=0,a-e.dropped>W&&(t.before=0)),t}const ne=9e4,j=4e3;function he(e,o,a){const n=e.message.trim()||"no log",s=n.length>j?`${n.slice(0,j)}
… (${n.length-j} more characters)`:n;return`${a} couldn't build its lights on this device (${o}).

${s}`}const it="position:fixed;left:8px;right:8px;top:48px;max-height:70vh;overflow:auto;margin:0;padding:12px;z-index:10;font:12px/1.4 monospace;white-space:pre-wrap;word-break:break-word;color:#fdd;background:#300c;border:1px solid #c66;border-radius:6px;user-select:text";function le(e,o,a){a.texts.has(o)||(a.texts.add(o),a.box||(a.box=e.createElement("pre"),a.box.style.cssText=it,e.body.append(a.box)),a.box.textContent=[...a.texts].join(`

`))}const st=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`,G=r.getExtension("KHR_parallel_shader_compile"),ct=G?G.COMPLETION_STATUS_KHR:0,V=D.has("bench"),U=[];let z=0;const At=()=>z++,me={texts:new Set},de=()=>{const e=r.getExtension("WEBGL_debug_renderer_info");return String(r.getParameter(e?e.UNMASKED_RENDERER_WEBGL:r.RENDERER))},ut=e=>{le(document,he(e,de(),document.title),me),setTimeout(()=>{throw e})};function ve(e,o=0){const a=r.createProgram(),n=[r.VERTEX_SHADER,r.FRAGMENT_SHADER].map(v=>r.createShader(v));let s="waiting",t=0;const d=()=>{[st,e].forEach((v,b)=>{r.shaderSource(n[b],v),r.compileShader(n[b]),r.attachShader(a,n[b])}),r.linkProgram(a),s="building",t=performance.now(),z++};G||V?d():U.push({order:o,issue:d});const i=()=>{z++,r.getProgramParameter(a,r.LINK_STATUS)?s="ready":(s="failed",ut(new Error(`${r.getProgramInfoLog(a)??"link failed"}
${n.map(v=>r.getShaderInfoLog(v)).join(`
`)}`)))},p=new Map,h={program:a,order:o,u:v=>{let b=p.get(v);return b===void 0&&p.set(v,b=r.getUniformLocation(a,v)),b},ready:()=>(s==="building"&&!N()&&(!G||V||r.getProgramParameter(a,ct))&&i(),s==="building"&&performance.now()-t>ne&&le(document,he(new Error(`a shader has been building for over ${ne/1e3} s and the driver has not said it is done`),de(),document.title),me),s==="ready")};return ft.set(h,()=>s),h}const ft=new Map;let ie=0;const se=!G&&!V;let pe=1/0;const _t=e=>pe=e;let I=null;const N=()=>(I&&r.getSyncParameter(I,r.SYNC_STATUS)===r.SIGNALED&&(r.deleteSync(I),I=null),I!==null),yt=()=>{if(N())return;const e=U.reduce((a,n)=>n.order<a.order?n:a,U[0]);if(!e||se&&++ie<4)return;ie=0;const o=se&&e.order>=pe;for(const{issue:a}of o?U.splice(0):U.splice(U.indexOf(e),1))a();o&&(I=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),r.flush())},St=`
vec3 toneOf(vec3 c) {
  c = max(c, 0.); // the hue shift can take a channel a little below nought
  return pow(c / (1. + c), vec3(1. / 2.2));
}
`,q=5;function ht(e,o){return Array.from({length:q},(a,n)=>({width:Math.max(1,e>>n+1),height:Math.max(1,o>>n+1)}))}const ce=42;function lt(e,o){const[a,n,s]=[o[0],o[1],o[2]],t=Math.min(1,Math.max(0,(a-Math.floor(a))/.3)),d=Math.floor(a)+t*t*(3-2*t),i=2+2*Math.floor(Math.min(1,Math.max(0,n))*2.99),[p,h]=[Math.cos(s),Math.sin(s)],{c:v,m:b}=e,T=[];for(let f=0;f<i;f++){const c=Math.floor(f/2),m=f%2?-1:1,u=m*(d*3.14159*3/64*(1+.5*c)+c*1.1+.8),w=[m*.3*Math.sin(c*2+1),.3*Math.cos(c*3+.5),1].map((x,g,F)=>x/Math.hypot(...F)),R=[-w[2],0,w[0]].map(x=>x/Math.hypot(w[0],w[2])),l=[w[1]*R[2]-w[2]*R[1],w[2]*R[0]-w[0]*R[2],w[0]*R[1]-w[1]*R[0]],y=5+2*c;for(let x=0;x<y;x++){const g=u+(x-.5*(y-1))*.26,F=R.map((P,be)=>Math.cos(g)*P+Math.sin(g)*l[be]),M=[p*F[0]-h*F[1],h*F[0]+p*F[1],F[2]],_=[0,1,2].map(P=>b[P]*M[0]+b[3+P]*M[1]+b[6+P]*M[2]),O=_[0]*v[2]-v[0]*_[2],B=_[1]*v[2]-v[1]*_[2],L=Math.hypot(O,B);L>=1e-4&&T.push(O/L,B/L)}}return T}function ue(e,o){const a=[0,.3333333333333333,.6666666666666666].map(s=>Math.cos(2*Math.PI*(e-s))),n=.2126*a[0]+.7152*a[1]+.0722*a[2];return[(a[0]-n)*o,(a[1]-n)*o,(a[2]-n)*o]}const Q=`#version 300 es
precision highp float;
precision highp int;
`,mt=`#version 300 es
precision highp float;
uniform sampler2D uImage;
out vec4 o;
void main() { o = texelFetch(uImage, ivec2(gl_FragCoord.xy), 0); }`,dt=`${Q}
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
`,vt=`${Q}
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
`,pt=`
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
`,bt=e=>`${Q}#define HDR ${e?1:0}
uniform sampler2D uImage;
uniform vec2 uFrom; // the drawn picture's size
uniform vec2 uTo;   // the screen's
#if HDR
uniform sampler2D uBloom;
uniform float uStrength, uExposure;
${e?pt:""}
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
  vec2 r = uv - 1.6 * uHeroC.xy / uHeroC.z;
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
`,Dt=["exposure","bloom","bloomThreshold","contrast","saturation","shadowHue","shadowTint","highlightHue","highlightTint","aberration","vignette","grain"],Ot=3,xt=4096;function Et(e,o,a,n=null){const s=o(bt(a)),t=a?o(dt):null,d=a?o(vt):null,i=a?Array.from({length:q},()=>({texture:e.createTexture(),frame:e.createFramebuffer(),width:0,height:0})):[];let p=0;function h(T,f){ht(T,f).forEach((c,m)=>{const u=i[m];u.width===c.width&&u.height===c.height||(Object.assign(u,c),e.bindTexture(e.TEXTURE_2D,u.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,c.width,c.height,0,e.RGBA,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,u.frame),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,u.texture,0))})}function v(T,f,c){e.bindFramebuffer(e.FRAMEBUFFER,c.frame),e.viewport(0,0,c.width,c.height),e.bindTexture(e.TEXTURE_2D,f),e.uniform2f(T.u("uTo"),c.width,c.height),e.drawArrays(e.TRIANGLES,0,3)}function b(T,f){e.useProgram(t.program),e.uniform1i(t.u("uImage"),0),e.uniform1f(t.u("uThreshold"),f),i.forEach((c,m)=>{e.uniform1f(t.u("uFirst"),m===0?1:0),v(t,m===0?T:i[m-1].texture,c)}),e.useProgram(d.program),e.uniform1i(d.u("uImage"),0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let c=i.length-1;c>0;c--)v(d,i[c].texture,i[c-1]);e.disable(e.BLEND)}return function(f,c,m,u){if(!(s.ready()&&(!a||t.ready()&&d.ready())))return!1;const w=a&&m.bloom>0;e.activeTexture(e.TEXTURE0),w&&f.width>0&&(h(f.width,f.height),b(f.texture,m.bloomThreshold)),e.bindFramebuffer(e.FRAMEBUFFER,u.into??null),e.viewport(0,0,c.width,c.height);const{program:R,u:l}=s;e.useProgram(R),e.bindTexture(e.TEXTURE_2D,f.texture),e.uniform1i(l("uImage"),0),e.uniform2f(l("uFrom"),f.width,f.height),e.uniform2f(l("uTo"),c.width,c.height),a&&(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,i[0].texture),e.activeTexture(e.TEXTURE0),e.uniform1i(l("uBloom"),1),e.uniform1f(l("uStrength"),w?m.bloom/q:0),e.uniform1f(l("uExposure"),m.exposure)),e.uniform1f(l("uContrast"),m.contrast),e.uniform1f(l("uSaturation"),m.saturation),e.uniform3fv(l("uShadow"),ue(m.shadowHue,m.shadowTint)),e.uniform3fv(l("uHighlight"),ue(m.highlightHue,m.highlightTint)),e.uniform1f(l("uAberration"),m.aberration),e.uniform1f(l("uVignette"),m.vignette),e.uniform1f(l("uGrain"),m.grain),e.uniform1f(l("uKick"),u.kick),e.uniform1f(l("uReveal"),u.reveal),e.uniform1f(l("uBreathe"),u.breathe),e.uniform1f(l("uStreak"),u.streak),e.uniform1f(l("uBlack"),u.black),e.uniform1f(l("uDrop"),u.drop),e.uniform1f(l("uFlash"),u.flash),e.uniform1f(l("uHueKeep"),u.hueKeep),e.uniform3fv(l("uTint"),u.tint),e.uniform3fv(l("uHeroC"),u.hero?u.hero.c:[0,0,1]);const y=u.hero?lt(u.hero,u.show):[];return e.uniform1i(l("uBeams"),y.length/2),y.length&&e.uniform2fv(l("uBeam"),y),e.uniform1f(l("uHeroD"),u.hero?u.hero.dist:0),e.uniform4fv(l("uFan"),u.show),e.uniform1f(l("uFanBeat"),u.fanBeat),p=u.frame??n??(p+1)%xt,e.uniform1ui(l("uFrame"),p),e.uniform1f(l("uLevels"),u.into?1023:255),e.drawArrays(e.TRIANGLES,0,3),!0}}const X=D.has("render"),S={on:!1,sub:0,jitter:[0,0]},Tt=.5;function wt(e){const{width:o,height:a}=e,n=new Float32Array(o*a*4);r.bindFramebuffer(r.FRAMEBUFFER,e.frame),r.readPixels(0,0,o,a,r.RGBA,r.FLOAT,n),r.bindFramebuffer(r.FRAMEBUFFER,null);const s=new Uint16Array(o*a*3);for(let i=0;i<a;i++)for(let p=0;p<o;p++)for(let h=0;h<3;h++)s[(i*o+p)*3+h]=Math.round(Math.min(1,Math.max(0,n[((a-1-i)*o+p)*4+h]))*65535);const t=new Uint8Array(s.buffer);let d="";for(let i=0;i<t.length;i+=32768)d+=String.fromCharCode(...t.subarray(i,i+32768));return btoa(d)}function gt(e){const o=ve(mt),a={texture:r.createTexture(),frame:r.createFramebuffer(),width:0,height:0},n={texture:r.createTexture(),frame:r.createFramebuffer(),width:0,height:0};Object.assign(window,{renderReady:()=>o.ready(),renderBegin:s=>{for(const d of["EXT_float_blend","OES_texture_float_linear"])if(!r.getExtension(d))throw new Error(`the card lacks ${d}: no accumulation`);S.on=!0,Te.next=we(s),e.restart(),Object.assign(a,{width:C.width,height:C.height}),r.bindTexture(r.TEXTURE_2D,a.texture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,a.width,a.height,0,r.RGBA,r.FLOAT,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.bindFramebuffer(r.FRAMEBUFFER,a.frame),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a.texture,0);const t=r.canvas;Object.assign(n,{width:t.width,height:t.height}),r.bindTexture(r.TEXTURE_2D,n.texture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA16F,n.width,n.height,0,r.RGBA,r.HALF_FLOAT,null),r.bindFramebuffer(r.FRAMEBUFFER,n.frame),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,n.texture,0),r.bindFramebuffer(r.FRAMEBUFFER,null)},renderFrame:(s,t,d,i)=>{const p=s/t,h=f=>(p+f)*1e3;let v=0,b=null;i&&(r.bindFramebuffer(r.FRAMEBUFFER,a.frame),r.viewport(0,0,a.width,a.height),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT));for(let f=0;f<d;f++){const c=ge(f,d),m=c.time*Tt/t;if(S.sub=m,e.step(h(m),m-v),v=m,!!i){if(S.jitter=[c.x,c.y],b=e.draw(h(m)),!b)throw new Error("the scene program is not ready");r.bindFramebuffer(r.FRAMEBUFFER,a.frame),r.viewport(0,0,a.width,a.height),r.useProgram(o.program),r.bindTexture(r.TEXTURE_2D,C.texture),r.uniform1i(o.u("uImage"),0),r.enable(r.BLEND),r.blendColor(1/d,1/d,1/d,1/d),r.blendFunc(r.CONSTANT_COLOR,r.ONE),r.drawArrays(r.TRIANGLES,0,3),r.disable(r.BLEND),r.finish()}}let T=null;return i&&(e.present(a,b,h(v),s,n.frame),T=wt(n)),e.end(),S.sub=1/t,e.step(h(1/t),1/t-v),S.sub=0,S.jitter=[0,0],T}})}const Ft=500;function Bt(){let e=1/0,o=!1;return(a,n=a)=>{e=Math.min(e,n);const s=o?1:xe((a-e)/Ft,[0,1]);return o=s===1,s}}function Lt(e,o){e.enable(e.BLEND),e.blendColor(o,o,o,1),e.blendFunc(e.CONSTANT_COLOR,e.ZERO),e.drawArrays(e.TRIANGLES,0,3),e.disable(e.BLEND)}const kt=()=>({canvas:[A.width,A.height],picture:[C.width,C.height],sharp:E.sharp?.level??null,contextLost:r.isContextLost()});function Ut(e){const{page:o}=e;Object.assign(window,{setBeats:x=>E.beats=x,feedMusic:Re,musicTrace:Fe,earMarks:()=>H.sections.marks.map(x=>[Math.round(x.t),x.kind])});const a=D.get("frame"),n=D.get("level"),s=e.present?null:Et(r,x=>ve(x,-1),Se,a===null?null:Number(a)),t=()=>Math.min(window.devicePixelRatio,2);let d=!1;const i=()=>{if(d=N())return;E.sharp??=rt(n===null?at(A.clientWidth*A.clientHeight*t()**2,E.scale):Number(n)),A.width=Math.round(A.clientWidth*t()),A.height=Math.round(A.clientHeight*t());const x=Math.min(1,E.sharp.level);e.bench?Z(e.bench.size.width,e.bench.size.height):Z(Math.max(1,Math.round(A.width*x)),Math.max(1,Math.round(A.height*x)))};new ResizeObserver(i).observe(A),i();let p=0;const h=Me(r);let v=performance.now();const b=D.get("wall")!==null,T=200,f=D.get("still")!==null&&a==="0",c=b?Ve:je;let m=!1,u=0,w=0;function R(x,g){H.input&&(Ae(H,g),_e()),o.drawListen(),o.drawMeters(),ye(H.sections,E.shown);const F=e.step({music:H,fed:K.fed,heldBeat:D.has("beat"),sub:S.sub},g,x),M=x/1e3;(F||E.wander||++p%10===0)&&o.showKnobs();const _=h.done();if(z!==u&&([u,w]=[z,2]),o.measure(M,_),e.bench)e.bench.frame(M,_);else if(E.sharp&&n===null&&!N()){const O=E.sharp.level;if(h.available)for(const B of _)E.sharp=ot(E.sharp,B,M,E.scale,c);else w>0?w--:E.sharp=nt(E.sharp,g,M,E.scale,b?re:0);E.sharp.level!==O&&(i(),o.show())}}function l(x){return e.drawScene(x)}function y(x,g,F,M,_){if(e.present)return e.present(F);const{look:O,extra:B}=e.frameLook(),L=e.reveal(g,F);s(x,A,O,{...B,reveal:L,frame:M,into:_}),_||e.over?.(L)}requestAnimationFrame(function x(g){if(S.on)return;if(b&&g-v<1e3/re-4){requestAnimationFrame(x);return}if(f&&!X&&g-v<T){requestAnimationFrame(x);return}const F=X?0:Math.min(.1,(g-v)/1e3);v=g,(!X||!m)&&R(X?0:g,F),m=!0,d&&i(),h.begin();const M=l(g);N()||y(C,M,g),h.end(),e.meanwhile?.(N()),K.flash=!1,requestAnimationFrame(x)}),X&&gt({step:R,draw:l,present:y,restart:()=>{E.lastBeats=null,E.lastDrift=null,E.drive=De(),E.travel=0,E.ahead=0,e.restart?.()},end:()=>{K.flash=!1}}),o.setLook(),o.buildKnobs()}function It(e,o,a,n,s){const{music:t}=o,d=n/1e3;Ee(e.list,e.knobs,a,d,e.wander),k()||Oe(t,a,!1);const i=e.level=Be(),p=$e(i),h=k()?Math.min(1,Le(i)):ke(i);if(k()?e.beats=t.clock.beats+(e.lead+o.sub)*t.clock.bpm/60:o.heldBeat||(e.beats+=a*J*Ue("speed")*h/60),e.show=Ie(e.beats,k()?t.clock.bpm:J),k()){const u=Math.min(1,Ne());e.show.tension=Math.min(1,e.show.tension*(1-u)+t.feel.tension*u),e.show.kick*=1-(1-t.feel.alive)*u,e.show.drop*=1-(1-t.feel.alive)*u}else e.show.tension=Math.max(e.show.tension,.85*(e.show.beat%ee/ee)**3);e.show.kick*=i,e.show.drop*=i;const v=e.lastBeats===null?0:Math.max(0,e.beats-e.lastBeats);e.lastDrift===null?e.drift=e.beats:e.drift=Ce(e.drift,v,Pe()),e.show.tension=i*e.show.tension+(1-i)*He(e.drift);const b=e.lastDrift===null?0:Math.max(0,e.drift-e.lastDrift);e.lastBeats!==null&&(e.travel+=p.travel*Math.min(4,Math.max(0,te(e.beats)-te(e.lastBeats)))),e.ahead+=(p.wanderSpeed-1)*b*s;const T=e.lastBeats===null?0:e.beats-e.lastBeats,f=e.lastBeats,c=e.lastDrift,m=e.lastDrift===null?null:Xe(e.drive,k()&&i>=Ge,t.sections.marks,b);return m&&ze(),We(b),e.warm=(1-2*t.sections.mood.brightness)*Ke(),e.lastBeats=e.beats,e.lastDrift=e.drift,{change:m,pace:h,slowStep:b,passed:T,lastBeats:f,lastDrift:c}}export{Ot as F,mt as O,Dt as P,St as T,st as V,Lt as a,_t as b,se as c,kt as d,N as e,Bt as f,V as g,G as h,yt as i,At as j,ve as l,S as o,ft as p,Ut as r,It as s,U as u};
