import"./modulepreload-polyfill-B5Qt9EMX.js";import{L as be,s as re,o as Re,n as Ee,S as xe,E as Ae,P as Te,e as N,t as ye,w as Se,v as ke,D as E,a as Fe,I as Pe,F as S,X as Le,Y as Ne,g as t,U as f,V as C,f as J,x as Oe,y as Me,Z as _e,z as Ue,M as Ce,p as De,h as Ie,O as Be,Q as ze,R as qe}from"./step-BznGwDk_.js";import{p as He}from"./midi-DunEP7Ly.js";import{B as Ge,a as Ke,e as We,h as Ve,i as je}from"./palette-BDWCTPfe.js";import"./colour-D4sqyH2x.js";const k=6,ie=2,q=2,le=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uPal[16];
uniform vec3 uCam;      // the eye, for looks that push material aside
out vec4 fragColor;
const float R = ${k.toFixed(1)};
const float TR = ${ie.toFixed(1)};
const float PI = 3.14159265;
// a count round the ring, given as it was drawn on a ring of radius 6: as many as this ring holds at the same size, and whole so that it closes
#define AROUND(n) floor((n) * R / 6.0 + 0.5)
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
`,Xe=`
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
  float th = uTime * ${(q/k).toFixed(5)};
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
#ifdef TURNED
  rd = uTurn * rd; // Space's ring room looks where its eye looks (ring/eye.ts)
#endif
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
#ifdef NO_NORMAL
    vec3 n = vec3(0.0); // a look that finds its own normals: no four more taps of map()
#else
    vec3 n = normalAt(p);
#endif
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
`,ce=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,j=60/Ge,$e=4,X=e=>$e+e*j,$=(e,n)=>e==="hilbert"?.11*X(n):0,G=.72,ee=16,te=32,Ye=3,Qe=3,Ze=1.2,Je=1,et=1.2,D=1.5,I=2*Math.PI;function he(e){const n=e.get("k.ringwander")!=="0";return{wanderOn:n,wander:n?1:0,seed:Number(e.get("k.ringseed")??1)||1,held:0,surge:0,along:0,x:0,y:0,yaw:0,pitch:0,idle:0,turns:0}}const L=e=>{const n=Math.min(1,Math.max(0,e));return n*n*(3-2*n)},w=(e,n,o)=>e+(n-e)*o,tt=e=>e-I*Math.round(e/I);function Y(e,n){const o=Math.hypot(e,n);return o>G?[e*G/o,n*G/o]:[e,n]}function ne(e,n){const o=re(e*7919+n),a=o()<.75?w(.4,.72,o()):-w(.2,.6,o()),[r,i]=Y(a,w(-.5,.5,o()));return{x:r,y:i,yaw:w(.1,.35,o()),pitch:w(-.1,.12,o()),roll:-w(.18,.38,o())}}function fe(e,n){const o=Math.floor(n/ee),a=L(n/ee-o),r=ne(e,o),i=ne(e,o+1),s={x:w(r.x,i.x,a),y:w(r.y,i.y,a),yaw:w(r.yaw,i.yaw,a),pitch:w(r.pitch,i.pitch,a),roll:w(r.roll,i.roll,a)},m=Math.floor(n/te),c=n-m*te,l=re(e*104729+m),h=l();if(h<.25)return s;const d=h>=.65,p=l()<.7?-1:1,b=d?Math.PI-.35:p*w(.8,1.15,l()),v=d?L((c-4)/12)-L((c-20)/12):L((c-8)/8)-L((c-20)/8);return s.yaw=w(s.yaw,b,v),s}function de(e,n,o){const a=X(n),r=e.wander,i=fe(e.seed,n-e.held),[s,m]=Y(r*i.x+e.x,r*i.y+e.y),c=r*i.yaw+e.yaw,l=Math.max(-D,Math.min(D,r*i.pitch+e.pitch)),h=o-r*(o-(o?I*e.turns:0)-i.roll),d=[0,Math.cos(h),Math.sin(h)],p=[0,-Math.sin(h),Math.cos(h)],b=[1,0,0],v=b.map((A,T)=>A*Math.cos(c)+d[T]*Math.sin(c)),F=d.map((A,T)=>A*Math.cos(c)-b[T]*Math.sin(c)),g=v.map((A,T)=>A*Math.cos(l)+p[T]*Math.sin(l)),x=p.map((A,T)=>A*Math.cos(l)-v[T]*Math.sin(l)),R=(a*q+e.along)/k,H=([A,T,we])=>[-Math.sin(R)*A-Math.cos(R)*T,we,Math.cos(R)*A-Math.sin(R)*T];return{pos:[(k-s)*Math.cos(R),m,(k-s)*Math.sin(R)],right:H(F),up:H(x),fwd:H(g),local:{right:F,up:x,fwd:g},off:Math.hypot(s,m),turned:c!==0||l!==0||h!==0||e.along!==0}}function nt(e,n,o){e.yaw=tt(e.yaw+n),e.pitch=Math.max(-D,Math.min(D,e.pitch+o)),e.idle=0}function ot(e,n){e.wanderOn=!e.wanderOn,e.turns=Math.round(n/I)}function at(e,n){const{keys:o,dt:a,passed:r}=n;e.wander=be(e.wander,e.wanderOn,a),!n.fly&&!n.heldBeat&&(e.held+=r,e.along-=r*j*q),n.drop&&n.fly&&e.wanderOn&&(e.surge=Ye);const i=e.surge*(1-Math.exp(-r/Qe));e.surge-=i,e.along+=i;const s=(h,d)=>Number(h.some(p=>o.has(p)))-Number(d.some(p=>o.has(p))),m=s(["w","arrowup"],["s","arrowdown"]),c=s(["d","arrowright"],["a","arrowleft"]),l=s(["space"],["shift"]);if(m||c||l){const h=de(e,n.drift,n.spin).local,d=h.fwd.map((x,R)=>(x*m+h.right[R]*c+(R===2?l:0))*Ze*a);e.along+=d[0];const p=fe(e.seed,n.drift-e.held),[b,v]=[e.wander*p.x,e.wander*p.y],[F,g]=Y(b+e.x+d[1],v+e.y+d[2]);e.x=F-b,e.y=g-v,e.idle=0}else n.dragging?e.idle=0:e.idle+=a;if(n.fly&&e.idle>Je){const h=Math.exp(-a/et),d=p=>Math.abs(p)*h<1e-4?0:p*h;e.x=d(e.x),e.y=d(e.y),e.yaw=d(e.yaw),e.pitch=d(e.pitch)}}const O=["hilbert","gyroid","beads"],ue=e=>O[(O.indexOf(e)+1)%O.length],B=[xe,Ae,...Te];function st(e){return{...Ee(e,B),ringLook:(n=>n==="beads"||n==="gyroid"?n:"hilbert")(e.get("k.ring")),ringWant:null,eye:he(e)}}let u;function rt(e){u=st(e),Re(u)}rt(N);const it=ye(B,()=>u.knobs,["speed","energy","palette","exposure"],[{id:"palette",name:"palette",choices:Ke,get:()=>u.paletteAt,set:Se}]),W=ke({controls:it,key:e=>{const n=O[Number(e)-1];if(n)u.ringWant=n===u.ringLook?null:n;else if(e==="g")ot(u.eye,$(u.ringLook,u.drift));else return!1;return!0},look:(e,n)=>nt(u.eye,e,n),help:()=>({title:"Tori · a torus flown inside: Hilbert band, gyroid and beads",first:"1 to 3 pick the wall",after:"",wander:`wander ${u.eye.wanderOn?"off":"on"}`})}),lt=6,P=Math.round(k*lt),V=e=>Math.round(e*k/6),ct=V(320),ht=`#define PILLS ${ct}.0
#define HUES ${V(8)}.0
#define PULSES ${V(6)}.0
`,ft=`// uon sketch 2 (uon videos 7-9, f8.png): clear glass rods, thousands of them in rows like a pin-screen, on a wall lining the tube that folds
// like cloth, swirling into a few eyes; colour in broad rainbow bands. Nothing is mirrored: every wave has a whole number of turns round the
// ring and round the tube, so the wall closes after one lap with no seam and repeats nowhere within it. No bloom, no fog, no glow (UON flag).
#define UON
#define STEPS 200
#define SLOW 0.72 // the lean shears the distance, so the march takes steps short of it
#define FOG 0.0
#define NO_NORMAL // glassShade takes the normal off the rod itself, so place.js need not tap map() four more times for one
#define HITD 0.002
#define MAXT 40.0
const float NU = AROUND(420.0); // rods round the ring
const float NS = 35.0;  // rows in a quarter of the tube wall
const float SPIRAL = 0.2; // ring angle gained per tube angle: the rows wind round the torus
uniform float uKick; // the music's kick, 1 as it lands and falling to 0 (Space's ring room sets it; the sketch harness leaves it 0)
uniform float uBeat; // the show's beats
uniform float uShrink; // how much the clear sphere round the eye shrinks as the eye nears the wall (ring/uniforms.ts)
const float ROD = 0.2;       // a rod's length from the wall
const float STEM_R = 0.02;
const float TIP_R = 0.0255;  // the rounded end, a little swollen
const vec2 CELL = vec2(2.0 * PI * R / NU, 0.5 * PI * TR / NS); // one rod's patch of wall
float gPx = 0.001;           // the size of a pixel at the point map() last measured
// 1 while a feature of this size covers a few pixels, 0 before it gets smaller than one
float seen(float size) { return smoothstep(1.0, 2.5, size / gPx); }

// an eye the folds swirl into: ridges in three spiral arms round a dark pit, over the broad waves near it. It fades out well short of the
// far side of the tube, where its angle would jump.
void eye(inout float h, float a, float b, vec2 at, float size, float turn) {
  vec2 off = mod(vec2(a, b) - at + PI, 2.0 * PI) - PI; // the short way round, so an eye on the lap's joint is whole
  vec2 q = vec2(2.0 * R * sin(0.5 * off.x), 2.0 * TR * sin(0.5 * off.y)) / size;
  float d = length(q);
  if (d > 2.8) return;
  float w = smoothstep(2.8, 0.7, d);
  float arms = 0.38 * sin(5.0 * d + turn * 3.0 * atan(q.y, q.x) - 0.3 * uTime) * smoothstep(0.1, 0.9, d) - 0.6 * exp(-1.6 * d * d);
  h = mix(h, arms, w);
}
// the folded wall, as a depth off the tube (positive = inward) at ring angle th and tube angle v: broad waves of unequal size with small ones
// riding on them, in coordinates that are themselves bent, so no ridge runs straight
float surf(float th, float v) {
  float T = 0.12 * uTime;
  // the bend of a is an angle: the same length of wall on any ring
  float a = th + (0.16 * sin(2.0 * v + sin(AROUND(3.0) * th + T)) + 0.07 * sin(AROUND(5.0) * th - v + 1.7)) * 6.0 / R;
  float b = v + 0.55 * sin(AROUND(2.0) * th + 0.8) + 0.22 * sin(AROUND(7.0) * th + v - T);
  float broad = 0.27 * sin(AROUND(5.0) * a + 2.0 * b + 0.6) + 0.17 * sin(AROUND(3.0) * a - 3.0 * b + 2.1 + T);
  float h = broad + 0.085 * sin(AROUND(17.0) * a + 4.0 * b + 7.0 * broad - 2.0 * T);
  eye(h, a, b, vec2(0.5, 0.3), 1.25, 1.0);
  eye(h, a, b, vec2(1.9, 3.4), 0.8, -1.0);
  eye(h, a, b, vec2(3.1, -0.5), 1.0, -1.0);
  eye(h, a, b, vec2(4.3, 2.3), 1.15, 1.0);
  eye(h, a, b, vec2(5.5, -1.9), 0.75, 1.0);
  return h + 0.12;
}
// which way the rods lean and how far, per unit of height: a slow swirl. The whole wall is sheared by it, so rods never cross, and seen from
// any side they keep their length.
vec2 leanAt(float th, float v) {
  float turn = 1.0 + 1.3 * sin(AROUND(2.0) * th + v) + 0.9 * sin(AROUND(3.0) * th - 2.0 * v + 0.08 * uTime);
  return 0.7 * vec2(cos(turn), sin(turn));
}
// how far gone a place is toward a lit point: the rods draw back into round studs, then the studs into the wall
float shortAt(float dist) { return smoothstep(5.0, 11.0, dist * 1080.0 / uRes.y); }
float flatAt(float dist) { return smoothstep(12.0, 17.0, dist * 1080.0 / uRes.y); }
// distance to a rod: pa from its foot, in the leaning space where it stands upright
float rod(vec3 pa, float len) {
  float h = pa.z;
  float r = length(pa.xy);
  float stem = length(pa - vec3(0.0, 0.0, clamp(h, 0.0, len))) - STEM_R;
  float tip = length(pa - vec3(0.0, 0.0, len)) - TIP_R;
  float ring = length(vec2(r - 0.017, h - len - 0.023)) - 0.0045 * seen(0.008); // the engraved ring on the rounded end
  return min(stem, max(tip, -ring));
}
// the wall point in lattice units (the rows wind round the torus: SPIRAL * NU is a whole number of patches, so they meet again)
vec2 lattice(vec3 q, vec2 lean) {
  vec2 s = q.xy - lean * (q.z - 0.12);
  return vec2(s.x + SPIRAL * s.y / TR * R, s.y) / CELL;
}
float surfOf(vec2 cell) {
  vec2 c = (cell + 0.5) * CELL / vec2(R, TR);
  return surf(c.x - SPIRAL * c.y, c.y);
}
vec2 gId;
float map(vec3 p) {
  vec3 q = wc(p);
  float dist = length(p - uCam);
  gPx = dist / (1.5 * uRes.y); // the field camera's focal length is 1.5
  gCol = vec3(0.0);
  gEmit = 0.0;
  if (q.z > 0.95) return (q.z - 0.9) * 0.8; // above the highest ridge's rods
  vec2 f = lattice(q, leanAt(q.x / R, q.y / TR));
  vec2 base = floor(f - 0.5); // the 2x2 patches nearest the point
  float len = mix(ROD, 0.012, shortAt(dist));
  float gone = 0.03 * flatAt(dist);
  float d = 1.0;
  vec4 s;
  gId = base;
  for (int i = 0; i < 4; i++) {
    vec2 cell = base + vec2(float(i & 1), float(i >> 1));
    s[i] = surfOf(cell);
    float di = rod(vec3((f - cell - 0.5) * CELL, q.z - s[i]), len) + gone;
    if (di < d) { d = di; gId = cell; }
  }
  vec2 t = f - 0.5 - base; // the wall between the rods' feet, from the same four heights
  float wall = mix(mix(s[0], s[1], t.x), mix(s[2], s[3], t.x), t.y);
  return max(min(d, (q.z - wall + 0.02) * 0.35), 0.85 - dist - uShrink); // none within the clear sphere round the eye
}
// a direction in the world, as the leaning wall space at p sees it
vec3 boxDir(vec3 p, vec3 d, vec2 lean) {
  float a = atan(p.z, p.x);
  vec3 radial = vec3(cos(a), 0.0, sin(a));
  vec2 q = normalize(vec2(length(p.xz) - R, p.y));
  float du = dot(d, vec3(-sin(a), 0.0, cos(a)));
  float dv = dot(d, vec3(0.0, q.x, 0.0) - radial * q.y);
  float dw = -dot(d, radial * q.x + vec3(0.0, q.y, 0.0));
  vec2 s = vec2(du, dv) - lean * dw;
  return normalize(vec3(s.x + SPIRAL * R / TR * s.y, s.y, dw));
}
// the palette's hue at full strength
vec3 vivid(float t) {
  vec3 c = pal(t);
  return c / max(max(c.r, max(c.g, c.b)), 0.12);
}
// a rod's place in the palette: it follows the height of the fold it stands on, over a wider drift, so the whole palette shows at once
float bandAt(vec2 cell, float height) {
  vec2 c = (cell + 0.5) * CELL / vec2(R, TR);
  float th = c.x - SPIRAL * c.y;
  return 1.25 * height + 0.6 * sin(AROUND(3.0) * th - c.y + 0.9 * sin(2.0 * c.y + AROUND(1.0) * th)) + 0.4 * sin(AROUND(2.0) * th + 2.0 * c.y) + 0.03 * uTime;
}
vec3 glassShade(vec3 p, vec3 rd) {
  vec3 q = wc(p);
  float dist = length(p - uCam);
  gPx = dist / (1.5 * uRes.y);
  vec2 lean = leanAt(q.x / R, q.y / TR);
  vec2 f = lattice(q, lean);
  float height = surfOf(gId);
  vec3 pa = vec3((f - gId - 0.5) * CELL, q.z - height);
  float len = mix(ROD, 0.012, shortAt(dist));
  float flatten = flatAt(dist);
  float high = clamp((height + 0.4) / 0.9, 0.0, 1.0); // 0 in a pit, 1 on a ridge
  float light = mix(0.72, 1.15, high) / (1.0 + 0.004 * dist * dist);
  float run = pow(0.5 + 0.5 * cos(6.2831853 * (AROUND(6.0) * q.x / R / (2.0 * PI) - 0.25 * uBeat)), 6.0); // the kick's pulses, running round the ring
  float hit = run * uKick * 0.8;
  float band = bandAt(gId, height);
  vec3 hue = vivid(band);
  vec3 coreCol = vivid(band + 0.12);
  vec3 white = mix(coreCol, vec3(1.0), 0.72); // the lit end
  vec3 V = boxDir(p, rd, lean);
  float h = pa.z;
  // far off: one lit point on each patch, softened by as much wall as a pixel covers
  float fp = gPx / max(-V.z, 0.25);
  vec2 cell = floor(f);
  float spot = 1.0 - smoothstep(0.028 - fp, 0.028 + fp, length((f - cell - 0.5) * CELL));
  spot = mix(spot, 0.3, smoothstep(0.02, 0.045, fp));
  float farBand = bandAt(cell, height);
  vec3 point = mix(vivid(farBand), vec3(1.0), 0.25) * spot * light * (1.0 + hit);
  if (rod(pa, len) + 0.03 * flatten > 0.007) return mix(vec3(0.0), point, flatten); // black between the rods
  vec3 m = pa - vec3(0.0, 0.0, clamp(h, 0.0, len)); // out from the axis
  vec3 N = normalize(m);
  vec3 L = boxDir(p, normalize(uCam + vec3(0.0, 0.8, 0.0) - p), lean);
  float cosv = max(dot(N, -V), 0.0);
  float diff = max(dot(N, L), 0.0);
  float spec = pow(max(dot(reflect(V, N), L), 0.0), mix(16.0, 90.0, seen(0.02)));
  float spec2 = pow(max(dot(reflect(V, N), normalize(vec3(-0.6, 0.3, 0.75))), 0.0), 60.0) * seen(0.012);
  // through the glass: the ray bends in, and passes the lit thread up the rod or misses it
  vec3 T = refract(V, N, 0.67);
  float ta = T.z;
  float along = clamp((pa.z - ta * dot(pa, T)) / max(1.0 - ta * ta, 0.05), 0.0, len);
  vec3 near = pa - vec3(0.0, 0.0, along);
  float miss = length(near - T * dot(near, T));
  float thread = 1.0 - smoothstep(0.008 - gPx, 0.008 + gPx, miss);
  // bands of the neighbours' colour bent through the glass, squeezed toward the edge
  vec3 bent = vivid(band + 0.35 * sin(9.0 * T.x + 7.0 * T.y) * (1.0 - cosv));
  float fine = seen(0.012);
  float edge = 1.0 - 0.45 * fine * (1.0 - smoothstep(0.2, 0.55, cosv)); // glass turns dark just inside its outline
  float line = fine * (1.0 - smoothstep(0.06, 0.22, cosv));            // and bright right at it
  float up = smoothstep(-0.02, len, h);                                // the foot sits in shade, the body brightens to the end
  vec3 col = mix(hue, bent, 0.75 * fine) * (0.15 + 0.25 * diff + 0.43 * up) * edge * edge;
  col = mix(col, coreCol * 1.6 + 0.25, thread * fine * 0.85);
  float cap = smoothstep(len - 0.006, len + 0.02, h);
  // the lit end is a lens: nearly white at its middle, the rod's colour round it, a dark ring between
  float middle = smoothstep(0.68, 0.96, cosv);
  float ringDark = fine * smoothstep(0.35, 0.5, cosv) * (1.0 - middle);
  col = mix(col, mix(coreCol * 1.3, white * (1.5 + 0.5 * diff), middle) * (1.0 - 0.75 * ringDark), cap);
  // hard-edged strip lamps mirrored in the glass, along the rod
  vec3 r = reflect(V, N);
  float strip = fine * (smoothstep(0.9, 0.93, dot(r, vec3(0.64, 0.42, 0.64))) + 0.7 * smoothstep(0.945, 0.965, dot(r, vec3(-0.72, -0.3, 0.62))));
  col += mix(hue, vec3(1.0), 0.5) * line * 0.8 + mix(coreCol, vec3(1.0), 0.6) * strip * 0.8 + vec3(1.0, 0.97, 0.92) * (spec * 1.8 + spec2);
  col *= (0.45 + 0.55 * up) * light * (1.0 + 0.8 * hit);
  return mix(col, point, flatten);
}
#define LOOK_SHADE
vec3 lookShade(vec3 p, vec3 n, vec3 rd, float t, vec3 base, float em) {
  return glassShade(p, rd);
}
`,dt=`// uon sketch 3: the wall is a mesh of gyroid infill (meshes/gyroidBake.js: 6 periods a unit of the ring's radius round the ring, 12 round the tube, a shell about two cells deep),
// seen from inside the tube so it bends away to a vanishing point. Sheets are glossy chrome with thin-film colour and rounded edges, grooved along their
// faces and sides, and near-black between them. Mirror-symmetric (the mesh folds the tube angle). No bloom, no fog, no glow: shading only.
#define UON
#define K 6.0
// the mesh's lattice, same as meshes/gyroidBake.js
vec3 lattice(vec3 q) {
  float s = TR * asin(abs(sin(q.y / TR)));
  vec3 k = vec3(q.x, s, q.z) * K;
  return k + 0.5 * sin(k.yzx + vec3(0.9, 1.7, 2.4));
}
float fieldAt(vec3 k3) { return dot(sin(k3), cos(k3.yzx)); }
// > 0 inside a sheet: the infill slab -1.1 < z < 0.45 cut flat at both faces; the mesh without its rounded edges and channels, for occlusion and shadow
float solidAt(vec3 p) {
  vec3 q = wc(p);
  return min(0.7 - abs(fieldAt(lattice(q))), 3.0 * (0.775 - abs(q.z + 0.325)));
}
// the thin grooves, one at every whole number of c: how deep the point is in one, and that depth's slope along c
vec2 grooveAt(float c) {
  float w = 0.5 + 0.5 * cos(6.2832 * c);
  return vec2(w * w * w * w, -4.0 * w * w * w * 3.14159 * sin(6.2832 * c));
}
// 1 while a groove is several pixels apart from the next, 0 before it is under a pixel or two: beyond that it would shimmer
float seen(float c) { return 1.0 - smoothstep(0.12, 0.32, fwidth(c)); }
// the band c lies in, stepping to the next over a pixel or so at the groove: a hard floor() dots the groove floors
float band(float c) {
  float w = min(1.5 * fwidth(c), 1.0);
  return floor(c) + smoothstep(1.0 - w, 1.0, fract(c));
}
void main() {
  vec3 q = wc(vP);
  vec3 k3 = lattice(q);
  float f = fieldAt(k3);
  vec3 rd = normalize(vP - uCam);
  vec3 n = normalize(vN);
  if (dot(n, rd) > 0.0) n = -n;
  float dist = length(vP - uCam);
  float att = 1.0 / (1.0 + 0.12 * dist * dist); // the lamp's reach is short (about 3 units), so a sheet near the eye is lit and the tube's far end falls into the dark
  vec3 l = normalize(uCam + vec3(0.0, 1.8, 0.0) - vP); // the lamp is held high off the axis (the tube is 2 across), so the light rakes across the sheets
  // depth: four taps off the surface along its normal; a tap that lands inside another sheet is shut in, so the recesses between sheets darken
  float shut = 0.0;
  for (int i = 1; i <= 4; i++) shut += smoothstep(0.0, 0.25, solidAt(vP + n * 0.14 * float(i))) / float(i);
  float ao = 1.0 - 0.95 * shut / 2.0833; // 2.0833 = 1 + 1/2 + 1/3 + 1/4, the most the taps can add
  vec3 out3 = vec3(cos(q.x / R), 0.0, sin(q.x / R));
  vec3 radial = normalize(vec3(out3.x * cos(q.y / TR), sin(q.y / TR), out3.z * cos(q.y / TR)));
  // two sets of lines: depth on the sheets' sides, the field on their cut faces. Neither runs on the rounded edge between: there the number it
  // follows barely changes across the surface, so its lines saw; the rim is left smooth for the highlight. Told by depth and field, not by the normal; on a face the field alone ends the lines (the depth gate is kept wide of it).
  // the face's lines follow the field at the depth the face was cut at, not at the pixel's own: the field changes with depth, so every facet of the channel would saw them
  vec3 onCut = vec3(q.x, q.y, q.z > -0.325 ? 0.45 : -1.1);
  vec3 kc = lattice(onCut);
  float fc = fieldAt(kc);
  float onSide = 1.0 - smoothstep(0.62, 0.69, abs(q.z + 0.325));
  float onFace = smoothstep(0.66, 0.7, abs(q.z + 0.325)) * (1.0 - smoothstep(0.62, 0.68, abs(fc)));
  float cSide = q.z * 12.8; // four lines to each channel the mesh has down the side (gyroidBake.js FLUTE)
  float cCut = fc * 6.0;
  // the field's slope along the face, per world unit: taps off the point, less their pull along the depth
  vec3 slopeCut = 6.0 * (vec3(fieldAt(lattice(wc(vP + vec3(0.004, 0.0, 0.0)))), fieldAt(lattice(wc(vP + vec3(0.0, 0.004, 0.0)))), fieldAt(lattice(wc(vP + vec3(0.0, 0.0, 0.004))))) - f) / 0.004;
  slopeCut -= radial * dot(slopeCut, radial);
  float seenSide = seen(cSide);
  float seenCut = seen(cCut);
  seenSide *= onSide;
  seenCut *= onFace;
  vec2 gSide = grooveAt(cSide) * seenSide;
  vec2 gCut = grooveAt(cCut) * seenCut;
  vec3 lean = gSide.y * -12.8 * radial + gCut.y * slopeCut;
  // a broad channel along the middle of each face, which parts it into two rounded bands
  float split = exp(-fc * fc / 0.02) * seenCut;
  lean += 2.0 * split * fc / 0.02 * slopeCut / 6.0; // the slope of that channel's depth
  lean -= n * dot(lean, n);
  float fine = max(gSide.x + gCut.x, 0.9 * split);
  float sharp = seenSide + seenCut;
  n = normalize(n + 0.006 * lean); // the grooves are relief: they bend the light, the reflections and the highlights
  // where the surface turns fast from pixel to pixel the highlight is widened, or it would sparkle
  float rough = clamp(length(fwidth(n)) * 1.6, 0.0, 1.0);
  float diff = max(dot(n, l), 0.0);
  // a shadow cast by the neighbouring sheet: three taps toward the lamp
  float shade = 0.0;
  for (int i = 1; i <= 3; i++) shade = max(shade, smoothstep(0.0, 0.2, solidAt(vP + n * 0.08 + l * 0.13 * float(i))));
  diff *= 1.0 - 0.7 * shade;
  float spec = pow(max(dot(reflect(-l, n), -rd), 0.0), mix(90.0, 14.0, rough)) * (1.0 - 0.8 * shade) * mix(1.6, 0.6, rough);
  float cosv = max(dot(n, -rd), 0.04);
  // thin-film colour from the view angle and the sheet's place in the lattice; the hue walks along the sheet, so every sheet is its own colour
  // colour runs round the ring too, a whole number of turns of the film and of the palette, so that it meets itself after one lap
  float lap = k3.x / 6.2832 / (K * R); // 0..1 once round
  float film = 1.1 * cosv + 0.5 * f + floor(0.07 * K * R + 0.5) * lap + 0.13 * q.z + uTime * 0.02;
  film += 0.21 * (seenSide * band(cSide) + seenCut * band(cCut)); // every band between two grooves has its own film colour
  vec3 irid = 0.5 + 0.5 * cos(6.2832 * (film + vec3(0.0, 0.33, 0.67)));
  vec3 hue = pal(2.0 * floor(0.37 * K * R / 2.0 + 0.5) * lap + 0.23 * k3.y / 6.2832 + 0.4 * f + uTime * 0.01);
  vec3 skin = mix(hue, irid, 0.55) * 0.75;
  vec3 r = reflect(rd, n);
  float env = pow(smoothstep(0.35, 1.0, sin(5.0 * r.y + 3.0 * r.x + 1.0) * sin(4.0 * r.z - 2.5 * r.x + 0.5)), 2.0); // soft-box stripes the chrome mirrors
  float env2 = pow(smoothstep(0.5, 1.0, sin(5.0 * r.x + 2.0 * r.y) * sin(3.0 * r.z + 1.0)), 2.0);
  float deep = mix(0.12, 1.0, smoothstep(-1.1, 0.35, q.z)); // the recesses between the sheets fall into dark
  vec3 col = skin * (0.01 + 0.35 * diff) * att;
  float reach = mix(0.3, 1.0, att); // the chrome's mirrored light dims with distance too
  col += skin * env * 1.1 * (0.15 + 0.85 * pow(cosv, 0.6)) * reach;
  col += irid * env2 * 0.35 * reach;
  col += vec3(1.0, 0.95, 0.9) * spec * 1.8 * att;
  col *= deep * mix(0.08, 1.0, ao);
  col *= 1.0 - 0.7 * pow(1.0 - cosv, 2.5) * (1.0 - env);
  col *= 1.0 - 0.75 * fine; // the groove's own floor is shut in
  col += skin * 0.3 * sharp * (1.0 - fine) * (1.0 - fine) * att * ao; // and the crest between two grooves stands out into the light
  // a second, sideways lamp's highlight in the film's colour: it picks out the grooves and rounded edges the first lamp leaves flat
  vec3 l2 = normalize(uCam + vec3(1.6, -0.9, 1.2) - vP);
  col += irid * pow(max(dot(reflect(-l2, n), -rd), 0.0), mix(40.0, 10.0, rough)) * 0.8 * att * mix(0.2, 1.0, ao) * (1.0 - fine);
  fragColor = vec4(col, 1.0);
}
`,ut=`// uon sketch 1, pass 2 (uon videos 1-5, f1.png): a prebaked mesh. ONE closed Hilbert curve on the tube wall (three order-4 curves chained round the ring),
// swept into a thick rounded band whose surface is cut into long nested loops (a sunken floor, two channels, raised rims) with hairlines following them;
// the band sinks and swells so runs pass over and under each other, and each shades the other where they pass.
// Glossy chrome with thin-film colour that changes along the band, hard highlights, black gaps. No bloom, no fog. The fold pass mirrors the picture both ways.
// Drawn by meshLook.js from meshes/hilbert-band.bin (node meshes/hilbert-band.mjs writes it); the three shaders are split by the //// lines.
//// VERTEX
#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aSA; // s along the loop 0..1, alpha round the section 0..1
layout(location = 3) in float aOpen; // the bake's contact shadow: 1 open, less beside and under other runs
out float vOpen;
uniform mat4 uView;
uniform mat4 uProj;
uniform float uKick; // the music's kick, 1 as it lands and falling to 0 (Space's ring room sets it; the sketch harness leaves it 0, so the sketch is unchanged)
uniform float uBeat; // the show's beats
out vec3 vP;
out vec3 vN;
out vec2 vSA;
// the hit's swells: PULSES of them along the loop, running down the band one pulse spacing every 4 beats
float swell(float s) { return pow(0.5 + 0.5 * cos(6.2831853 * (PULSES * s - 0.25 * uBeat)), 6.0); }
void main() {
  vSA = aSA;
  vOpen = aOpen;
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
// the field of loops the mesh's channels follow, in the bake's numbers (meshes/hilbertBake.js; its PILLS, HUES and PULSES are defined by the page)
const float PILL_LENGTH = 1.9;
const float PILL_HALF = 0.55;
const float WIDTH = 1.026; // the section's arc, 2 * 1.9 * 0.27
in float vOpen;
// a channel at f = at, as wide as a pixel at least: when it is narrower than the pixel it gets wider and fainter, keeping its average
float channel(float f, float at, float width, float px) {
  float w = sqrt(width * width + px * px);
  return width / w * exp(-(f - at) * (f - at) / (w * w));
}
void main() {
  vec3 n = normalize(vN);
  vec3 v = uEye - vP;
  float dist = length(v);
  v /= dist;
  if (dot(n, v) < 0.0) n = -n;
  // the field the mesh's channels follow (hilbertBake.js): distance on the band to the short line down the middle of this pill
  float along = max(abs(fract(vSA.x * PILLS) - 0.5) * PILL_LENGTH - PILL_HALF, 0.0);
  float f = length(vec2(along, (vSA.y - 0.5) * WIDTH));
  float px = fwidth(f); // how much of the field one pixel covers
  // the band's grooves are the field's two channels (the darkening, the lips and a hit's flash below follow them)
  float groove = min(channel(f, 0.215, 0.034, px) + channel(f, 0.38, 0.034, px), 1.0);
  // the hairlines: fine grooves at equal steps of f, cut into the normal; gone before a step is a few pixels
  const float PITCH = 0.034;
  float fine = 1.0 - smoothstep(0.12, 0.3, px / PITCH);
  float phi = TAU * f / PITCH;
  float hair = pow(0.5 + 0.5 * cos(phi), 3.0) * fine; // 1 in a hairline's bottom
  float slope = 0.0045 * 1.5 * pow(0.5 + 0.5 * cos(phi), 2.0) * sin(phi) * (TAU / PITCH) * fine; // d(height)/df
  vec3 px1 = dFdx(vP);
  vec3 py1 = dFdy(vP);
  vec3 r1 = cross(py1, n);
  vec3 r2 = cross(n, px1);
  float det = dot(px1, r1);
  vec3 grad = sign(det) * slope * (dFdx(f) * r1 + dFdy(f) * r2);
  // a highlight narrower than the pixel's spread of normals would sparkle: it widens and dims instead
  float spread = dot(fwidth(n), fwidth(n));
  n = normalize(abs(det) * n - grad);
  float cosv = clamp(dot(n, v), 0.02, 1.0);
  vec3 r = reflect(-v, n);
  vec3 rc = vec3(dot(r, uRight), dot(r, uUp), dot(r, uFwd)); // the reflection in the eye's frame: studio lights that ride with the camera
  float s = vSA.x;
  // colour: the band's own hue runs along its length (8 whole cycles round the loop), the thin film shifts with the view angle
  float phase = HUES * s + 0.12 * uTime;
  vec3 tint = mix(film(phase), vec3(0.35, 0.2, 0.8), 0.35); // pulled toward purple, the reference's main hue
  vec3 irid = film(0.9 * (1.0 - cosv) + 0.5 * phase + 0.3 * rc.y + 0.3 * uKick); // a kick turns the thin film's colour
  // the studio: two white strips, a teal and a magenta softbox, and thin bright slits that make the hard stripes on chrome
  float gloss = 90.0 / (1.0 + 90.0 * spread);
  float key = pow(max(dot(rc, normalize(vec3(-0.45, 0.7, 0.55))), 0.0), gloss) * (gloss + 8.0) / 98.0 * 1.6;
  float fill = pow(max(dot(rc, normalize(vec3(0.7, -0.35, 0.6))), 0.0), 14.0);
  float rim = pow(max(dot(rc, normalize(vec3(0.0, 0.1, -1.0))), 0.0), 6.0);
  float slits = smoothstep(0.86, 0.97, sin(7.0 * rc.y + 2.0 * rc.x + 0.6)) + smoothstep(0.9, 0.98, sin(9.0 * rc.x - 3.0 * rc.y + 2.0));
  float fres = 0.12 + 0.88 * pow(1.0 - cosv, 4.0);
  // the room's thin slits fade where they turn faster than the pixels, as on the far crumpled bends
  slits *= 1.0 - smoothstep(0.5, 1.6, fwidth(9.0 * rc.x - 3.0 * rc.y));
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
  float run = pow(0.5 + 0.5 * cos(TAU * (PULSES * s - 0.25 * uBeat)), 6.0);
  col += irid * run * uKick * 0.8 * (0.5 + 0.5 * lamp * 4.0);
  col += film(phase + 0.2) * pow(groove, 0.5) * (1.0 - groove) * uKick * 0.8;
  // occlusion in the channels and the pill's floor, the contact shadow from the other runs, and the hairlines: dark bottoms, a coloured lip on the rims
  col *= 0.88; // a darker body, as the reference's: the light is on the ridges
  float sunk = 1.0 - smoothstep(0.055 - px, 0.11 + px, f);
  float open = (1.0 - 0.4 * sunk) * (0.25 + 1.0 * vOpen);
  col *= open * (1.0 - 0.75 * hair);
  float lip = channel(f, 0.135, 0.014, px) + channel(f, 0.295, 0.014, px);
  col += film(phase + 0.3 + 0.4 * cosv) * lip * (0.12 + 0.5 * lamp) * vOpen;
  // glossy: a hard white glint from a lamp up and beside the eye, which is what shows the ridges' shape
  vec3 glint = normalize(uUp * 0.6 - uRight * 0.5 + v);
  col += vec3(0.9, 0.95, 1.0) * pow(max(dot(n, glint), 0.0), gloss) * (gloss + 8.0) / 98.0 * 1.4 * open * (1.0 - hair) * (0.3 + lamp);
  col /= 1.0 + 3.0 * spread; // where the relief turns faster than the pixels its glints average out, so they are dimmed
  // a hit's light comes down, so the channels and lines stay readable at its peak
  col /= 1.0 + 0.7 * uKick;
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
`,Q=1.5,mt=`#version 300 es
precision highp float;
uniform mat4 uViewProj;
uniform vec3 uSwell; // how far the wall swells, where the swell has got to, and its lobes round the ring (a whole number: no seam)
uniform int uFrom; // the copies are drawn from this turn round the ring, going uStep: nearest the eye first, so that hidden
uniform int uStep; // sheets are not shaded (uniforms.ts); 0 and 1 for the flight, which looks the way the turns already go
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
out vec3 vP;
out vec3 vN;
void main() {
  int turns = (uFrom + uStep * (gl_InstanceID / 2) + ${2*P}) % ${P};
  float a = float(turns) * ${(2*Math.PI/P).toFixed(9)};
  mat3 turn = mat3(cos(a), 0.0, sin(a), 0.0, 1.0, 0.0, -sin(a), 0.0, cos(a));
  vec3 flip = vec3(1.0, gl_InstanceID % 2 == 0 ? 1.0 : -1.0, 1.0);
  vP = turn * (aPos * flip);
  vN = turn * (aNormal * flip);
  vP += vN * (uSwell.x * sin(uSwell.z * atan(vP.z, vP.x) - uSwell.y));
  gl_Position = uViewProj * vec4(vP, 1.0);
}
`,pt=`#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uRes;
uniform float uOpen; // 0: the full mirror; 1: none, the seams having slid from the centre to the right and top edges
out vec4 fragColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 at = uOpen > 0.0 ? min(uv, 1.0 + uOpen - uv) : 0.5 - abs(uv - 0.5);
  fragColor = vec4(texture(uScene, at).rgb, 1.0);
}
`,vt=`uniform vec3 uWave;
vec3 waved(vec3 c, float away) {
  if (uWave.x == 0.0) return c;
  float a = uWave.x * sin(6.2831853 * (away * uWave.z - uWave.y));
  vec3 k = vec3(0.57735);
  return max(c * cos(a) + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - cos(a)), 0.0);
}
`,K="out vec4 fragColor;",oe="fragColor = vec4(col, 1.0);";function Z(e,n){if(!e.includes(K)||!e.includes(oe))throw new Error("ring: the look no longer declares or writes fragColor as expected");return e.replace(K,`uniform float uGain;
${vt}${K}`).replace(oe,`fragColor = vec4(waved(col, ${n}) * uGain, 1.0);`)}const gt=`
#define TURNED
uniform mat3 uTurn;
#define LOOK_CAM
void lookCam(float t, out vec2 off, out vec2 aim, out float focal) {
  off = vec2(0.0);
  aim = vec2(0.0);
  focal = ${Q.toFixed(1)};
}
`,wt=()=>[ce,Z(le+ft+gt+Xe,"t")],bt=()=>[mt,Z(le+`in vec3 vP;
in vec3 vN;
`+dt,"length(vP - uCam)")];function Rt(){const[e,n]=ut.split(/^\/\/\/\/ (?:VERTEX|FRAGMENT|FOLD)\s*$/m).slice(1).map(o=>o.trim().replace(`
`,`
${ht}`));return[e,Z(n,"length(vP - uEye)")]}const Et=()=>[ce,pt],xt=Q*Math.tan(.4*Math.acos(1-.8*ie/k)),At=.6,Tt={gyroid:1.2,hilbert:.5,beads:0},yt=.85,St=.3,kt=.4,_=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function Ft({pos:e,right:n,up:o,fwd:a},r,{width:i,height:s}){const l=2*Q,h=l/(i/s),d=g=>[...g,-_(g,e)],[p,b,v]=[d(n),d(o),d(a)],F=[p.map((g,x)=>g*h-v[x]*r*(2/(i/s))),b.map(g=>g*l),v.map((g,x)=>g*((60+.1)/(60-.1))-(x===3?120*.1/(60-.1):0)),v];return{uViewProj:S("mat4",F.flatMap((g,x)=>F.map(R=>R[x])))}}function Pt({pos:e,fwd:n,turned:o}){const a=Math.atan2(e[2],e[0]),r=o&&n[2]*Math.cos(a)-n[0]*Math.sin(a)<0?-1:1,i=Math.floor(a/(2*Math.PI)*P);return{uFrom:E("int",o?(i-r+P)%P:0),uStep:E("int",r)}}function Lt({pos:e,right:n,up:o,fwd:a},{width:r,height:i}){const l=[n[0],o[0],-a[0],0,n[1],o[1],-a[1],0,n[2],o[2],-a[2],0,-_(n,e),-_(o,e),_(a,e),1],h=.9/.5,d=r/i,p=[h/d,0,0,0,0,h,0,0,0,0,(60+.05)/(.05-60),-1,0,0,120*.05/(.05-60),0];return{uView:S("mat4",l),uProj:S("mat4",p),uEye:S("vec3",e),uRight:S("vec3",n),uUp:S("vec3",o),uFwd:S("vec3",a)}}function Nt({right:e,up:n,fwd:o,turned:a},r){const i=r*q/k,s=[[-Math.cos(i),0,-Math.sin(i)],[0,1,0],[-Math.sin(i),0,Math.cos(i)]],m=[0,1,2].flatMap(c=>[0,1,2].map(l=>a?e[l]*s[0][c]+n[l]*s[1][c]+o[l]*s[2][c]:+(l===c)));return{uTurn:S("mat3",m)}}function Ot(e,n){const o=X(e.drift),a=de(e.eye,e.drift,$(e.ringLook,e.drift)),r=E("vec2",n.width,n.height),i=Fe(e.level),s=Pe(e),m=(v,F)=>e.eye.wander*Math.sin(2*Math.PI*(e.drift+e.ahead)/v+F),c={uTime:E("float",o+e.ahead*j*.3),uGain:E("float",(1+At*(Ne(e,s)+.5*s.light))*(1+.25*e.level*m(160,0))*(1+Tt[e.ringLook]*e.level)),uPal:S("vec3",We(Le(),i.spread,e.travel).map(v=>Math.pow(v,2.2))),uWave:E("vec3",i.wave*(1+.5*s.spark+.5*s.surge),2*e.travel,.22+.1*m(256,2))},l={uKick:E("float",Math.min(1,e.show.kick+s.surge)),uBeat:E("float",e.beats)},h=i.swell*(1+.4*m(192,4))*(.35+.65*Math.min(1,s.shape+s.surge+.5*s.build)),d=E("vec3",h,e.travel*Math.PI,Math.round(14*k/6));if(e.ringLook==="hilbert"){const v=Math.min(1,a.off/kt);return{uniforms:{...c,...l,...Lt(a,n)},fold:{uRes:r,uOpen:E("float",v*v*(3-2*v))}}}const p={uRes:r,uCam:S("vec3",a.pos),...c},b=e.ringLook==="beads"?{...l,...Nt(a,o),uShrink:E("float",Math.min(a.off,yt-St))}:{...Ft(a,xt*(1-e.eye.wander),n),...Pt(a),uSwell:d};return{uniforms:{...p,...b},fold:null}}function Mt(e,n){const o=(r,i)=>{const s=t.createShader(r);if(t.shaderSource(s,i),t.compileShader(s),!t.getShaderParameter(s,t.COMPILE_STATUS))throw new Error(`ring: ${t.getShaderInfoLog(s)}`);return s},a=t.createProgram();if(t.attachShader(a,o(t.VERTEX_SHADER,e)),t.attachShader(a,o(t.FRAGMENT_SHADER,n)),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))throw new Error(`ring: ${t.getProgramInfoLog(a)}`);return a}function z(e,n){const o=Mt(e,n),a=new Map;return{program:o,u:i=>{let s=a.get(i);return s===void 0&&a.set(i,s=t.getUniformLocation(o,i)),s}}}function _t(e){const n={bytes:null},o=new Worker(new URL(""+new URL("meshWorker-hMlcs-oB.js",import.meta.url).href,import.meta.url),{type:"module"});return o.onmessage=a=>{n.bytes=a.data,o.terminate()},o.postMessage(e),n}function Ut(e,n,o){const[a,r]=new Uint32Array(e,0,2),i=t.createVertexArray();t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Uint8Array(e,8,a*n),t.STATIC_DRAW);for(const[s,m,c,l,h]of o)t.enableVertexAttribArray(s),t.vertexAttribPointer(s,m,c,l,n,h);return t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint32Array(e,8+a*n,r),t.STATIC_DRAW),t.bindVertexArray(null),{vao:i,indexCount:r}}function me(e,n,o){const a=_t(e);let r=null;return()=>r??=a.bytes&&Ut(a.bytes,n,o)}function pe(e,n=1){e&&(t.bindVertexArray(e.vao),t.drawElementsInstanced(t.TRIANGLES,e.indexCount,t.UNSIGNED_INT,0,n),t.bindVertexArray(null))}let y=null;function ve(e,n){if(y&&y.width===e&&y.height===n)return y;y&&(t.deleteFramebuffer(y.msaa),t.deleteFramebuffer(y.resolved),t.deleteTexture(y.resolvedTexture));const o=J?t.RGBA16F:t.RGBA8,a=c=>{const l=t.createRenderbuffer();return t.bindRenderbuffer(t.RENDERBUFFER,l),t.renderbufferStorageMultisample(t.RENDERBUFFER,c,t.DEPTH_COMPONENT24,e,n),l},r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r);const i=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,i),t.renderbufferStorageMultisample(t.RENDERBUFFER,4,o,e,n),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,i),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,a(4));const s=t.createTexture();t.bindTexture(t.TEXTURE_2D,s),t.texImage2D(t.TEXTURE_2D,0,o,e,n,0,t.RGBA,J?t.HALF_FLOAT:t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const m=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,m),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,s,0),y={width:e,height:n,msaa:r,resolved:m,resolvedTexture:s},y}const ae=new Map;function Ct(){const e=z(...wt());return{ready:()=>!0,draw({uniforms:n}){t.bindFramebuffer(t.FRAMEBUFFER,f.frame),t.viewport(0,0,f.width,f.height),C(e,n),t.drawArrays(t.TRIANGLES,0,3)}}}function Dt(){const e=z(...bt()),n=me("gyroid",16,[[0,3,t.FLOAT,!1,0],[1,3,t.BYTE,!0,12]]);return{ready:()=>n()!==null,draw({uniforms:o}){const a=n(),r=ve(f.width,f.height);t.bindFramebuffer(t.FRAMEBUFFER,r.msaa),t.viewport(0,0,f.width,f.height),t.clearColor(0,0,0,1),t.enable(t.DEPTH_TEST),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),C(e,o),pe(a,2*P),t.disable(t.DEPTH_TEST),t.bindFramebuffer(t.READ_FRAMEBUFFER,r.msaa),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,f.frame),t.blitFramebuffer(0,0,f.width,f.height,0,0,f.width,f.height,t.COLOR_BUFFER_BIT,t.NEAREST)}}}function It(){const e=z(...Rt()),n=z(...Et()),o=me("hilbert",20,[[0,3,t.FLOAT,!1,0],[1,3,t.BYTE,!0,12],[2,2,t.UNSIGNED_SHORT,!0,16],[3,1,t.UNSIGNED_BYTE,!0,15]]);return{ready:()=>o()!==null,draw({uniforms:a,fold:r}){const i=o(),s=ve(f.width,f.height);t.bindFramebuffer(t.FRAMEBUFFER,s.msaa),t.viewport(0,0,f.width,f.height),t.clearColor(0,0,0,1),t.clearDepth(1),t.enable(t.DEPTH_TEST),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),C(e,a),pe(i),t.disable(t.DEPTH_TEST),t.bindFramebuffer(t.READ_FRAMEBUFFER,s.msaa),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,s.resolved),t.blitFramebuffer(0,0,f.width,f.height,0,0,f.width,f.height,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,f.frame),C(n,r),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,s.resolvedTexture),t.uniform1i(n.u("uScene"),0),t.drawArrays(t.TRIANGLES,0,3)}}}const Bt={beads:Ct,gyroid:Dt,hilbert:It},ge=e=>{let n=ae.get(e);return n||ae.set(e,n=Bt[e]()),n},U=e=>ge(e).ready();function zt(){ge(u.ringLook).draw(Ot(u,f))}const se=N.get("walls")?.split(",");function qt(e){u.ringLook=e,u.ringWant=null,u.eye=he(N),u.knobs=Me(B,He(B),N),Object.assign(u,{fly:!1,hands:!1,beats:Number(N.get("beat")??0),lastBeats:null,lastDrift:null,travel:0,ahead:0,drive:_e()}),W.buildKnobs(),W.show()}const Ht=Oe(O.filter(e=>!se||se.includes(e)).map(e=>({key:e,name:e})),qt,e=>U(e));function Gt(e){const{look:n,extra:o}=Ue(e);return n.bloom=0,{look:n,extra:{...o,streak:0,hero:null,show:[0,0,0,0]}}}function Kt(e,n,o,a){e.ringWant&&n.ready(e.ringWant)&&(e.ringLook=e.ringWant,e.ringWant=null);const{change:r,slowStep:i,lastBeats:s}=Ce(e,n,o,a,e.eye.wander);return r&&(e.ringWant=ue(e.ringLook)),at(e.eye,{keys:Ie,dragging:De.dragging,fly:e.fly,dt:o,passed:i,drift:e.drift,spin:$(e.ringLook,e.drift),drop:Ve(s,e.beats)&&e.level>=je,heldBeat:n.heldBeat}),r!==null}let M=!1;Object.assign(window,{toriInfo:()=>({...Be(),revealed:M,shown:M?`ring ${u.ringLook}`:null,programs:[]})});ze({page:W,step:(e,n,o)=>Kt(u,{...e,ready:U},n,o),drawScene:()=>(qe(),!M&&U(u.ringLook)&&(M=!0,U(ue(u.ringLook))),t.bindFramebuffer(t.FRAMEBUFFER,f.frame),t.viewport(0,0,f.width,f.height),zt(),{order:1}),frameLook:()=>Gt(u),reveal:()=>Number(M),bench:Ht});
