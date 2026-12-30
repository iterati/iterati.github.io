const P=`
vec3 toneOf(vec3 c) {
  c = max(c, 0.); // the hue shift can take a channel a little below nought
  return pow(c / (1. + c), vec3(1. / 2.2));
}
`;function S(e,i){return Array.from({length:5},(u,s)=>({width:Math.max(1,e>>s+1),height:Math.max(1,i>>s+1)}))}const k=42;function H(e,i){const[u,s,p]=[i[0],i[1],i[2]],h=Math.min(1,Math.max(0,(u-Math.floor(u))/.3)),w=Math.floor(u)+h*h*(3-2*h),f=2+2*Math.floor(Math.min(1,Math.max(0,s))*2.99),[b,g]=[Math.cos(p),Math.sin(p)],{c:l,m:E}=e,m=[];for(let n=0;n<f;n++){const r=Math.floor(n/2),a=n%2?-1:1,o=a*(w*3.14159*3/64*(1+.5*r)+r*1.1+.8),c=[a*.3*Math.sin(r*2+1),.3*Math.cos(r*3+.5),1].map((d,R,x)=>d/Math.hypot(...x)),v=[-c[2],0,c[0]].map(d=>d/Math.hypot(c[0],c[2])),t=[c[1]*v[2]-c[2]*v[1],c[2]*v[0]-c[0]*v[2],c[0]*v[1]-c[1]*v[0]],T=5+2*r;for(let d=0;d<T;d++){const R=o+(d-.5*(T-1))*.26,x=v.map((F,B)=>Math.cos(R)*F+Math.sin(R)*t[B]),O=[b*x[0]-g*x[1],g*x[0]+b*x[1],x[2]],y=[0,1,2].map(F=>E[F]*O[0]+E[3+F]*O[1]+E[6+F]*O[2]),L=y[0]*l[2]-l[0]*y[2],M=y[1]*l[2]-l[1]*y[2],D=Math.hypot(L,M);D>=1e-4&&m.push(L/D,M/D)}}return m}function A(e,i){const u=[0,.3333333333333333,.6666666666666666].map(p=>Math.cos(2*Math.PI*(e-p))),s=.2126*u[0]+.7152*u[1]+.0722*u[2];return[(u[0]-s)*i,(u[1]-s)*i,(u[2]-s)*i]}const _=`#version 300 es
precision highp float;
precision highp int;
`,z=`#version 300 es
precision highp float;
uniform sampler2D uImage;
out vec4 o;
void main() { o = texelFetch(uImage, ivec2(gl_FragCoord.xy), 0); }`,C=`${_}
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
`,I=`${_}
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
`,U=`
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
`,X=e=>`${_}#define HDR ${e?1:0}
uniform sampler2D uImage;
uniform vec2 uFrom; // the drawn picture's size
uniform vec2 uTo;   // the screen's
#if HDR
uniform sampler2D uBloom;
uniform float uStrength, uExposure;
${e?U:""}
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
uniform vec2 uBeam[${k}]; // the beams' directions on the screen, from the gem's centre (beamsOf)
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
  for (int i = 0; i < ${k}; i++) {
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
`,G=["exposure","bloom","bloomThreshold","contrast","saturation","shadowHue","shadowTint","highlightHue","highlightTint","aberration","vignette","grain"],K=3,N=4096;function V(e,i,u,s=null){const p=i(X(u)),h=u?i(C):null,w=u?i(I):null,f=u?Array.from({length:5},()=>({texture:e.createTexture(),frame:e.createFramebuffer(),width:0,height:0})):[];let b=0;function g(m,n){S(m,n).forEach((r,a)=>{const o=f[a];o.width===r.width&&o.height===r.height||(Object.assign(o,r),e.bindTexture(e.TEXTURE_2D,o.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,r.width,r.height,0,e.RGBA,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,o.frame),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o.texture,0))})}function l(m,n,r){e.bindFramebuffer(e.FRAMEBUFFER,r.frame),e.viewport(0,0,r.width,r.height),e.bindTexture(e.TEXTURE_2D,n),e.uniform2f(m.u("uTo"),r.width,r.height),e.drawArrays(e.TRIANGLES,0,3)}function E(m,n){e.useProgram(h.program),e.uniform1i(h.u("uImage"),0),e.uniform1f(h.u("uThreshold"),n),f.forEach((r,a)=>{e.uniform1f(h.u("uFirst"),a===0?1:0),l(h,a===0?m:f[a-1].texture,r)}),e.useProgram(w.program),e.uniform1i(w.u("uImage"),0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let r=f.length-1;r>0;r--)l(w,f[r].texture,f[r-1]);e.disable(e.BLEND)}return function(n,r,a,o){if(!(p.ready()&&(!u||h.ready()&&w.ready())))return!1;const c=u&&a.bloom>0;e.activeTexture(e.TEXTURE0),c&&n.width>0&&(g(n.width,n.height),E(n.texture,a.bloomThreshold)),e.bindFramebuffer(e.FRAMEBUFFER,o.into??null),e.viewport(0,0,r.width,r.height);const{program:v,u:t}=p;e.useProgram(v),e.bindTexture(e.TEXTURE_2D,n.texture),e.uniform1i(t("uImage"),0),e.uniform2f(t("uFrom"),n.width,n.height),e.uniform2f(t("uTo"),r.width,r.height),u&&(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,f[0].texture),e.activeTexture(e.TEXTURE0),e.uniform1i(t("uBloom"),1),e.uniform1f(t("uStrength"),c?a.bloom/5:0),e.uniform1f(t("uExposure"),a.exposure)),e.uniform1f(t("uContrast"),a.contrast),e.uniform1f(t("uSaturation"),a.saturation),e.uniform3fv(t("uShadow"),A(a.shadowHue,a.shadowTint)),e.uniform3fv(t("uHighlight"),A(a.highlightHue,a.highlightTint)),e.uniform1f(t("uAberration"),a.aberration),e.uniform1f(t("uVignette"),a.vignette),e.uniform1f(t("uGrain"),a.grain),e.uniform1f(t("uKick"),o.kick),e.uniform1f(t("uReveal"),o.reveal),e.uniform1f(t("uBreathe"),o.breathe),e.uniform1f(t("uStreak"),o.streak),e.uniform1f(t("uBlack"),o.black),e.uniform1f(t("uDrop"),o.drop),e.uniform1f(t("uFlash"),o.flash),e.uniform1f(t("uHueKeep"),o.hueKeep),e.uniform3fv(t("uTint"),o.tint),e.uniform3fv(t("uHeroC"),o.hero?o.hero.c:[0,0,1]);const T=o.hero?H(o.hero,o.show):[];return e.uniform1i(t("uBeams"),T.length/2),T.length&&e.uniform2fv(t("uBeam"),T),e.uniform1f(t("uHeroD"),o.hero?o.hero.dist:0),e.uniform1f(t("uLens"),o.hero?.lens??1.6),e.uniform4fv(t("uFan"),o.show),e.uniform1f(t("uFanBeat"),o.fanBeat),b=o.frame??s??(b+1)%N,e.uniform1ui(t("uFrame"),b),e.uniform1f(t("uLevels"),o.into?1023:255),e.drawArrays(e.TRIANGLES,0,3),!0}}export{K as F,z as O,G as P,P as T,V as p};
