import"./modulepreload-polyfill-B5Qt9EMX.js";const N=[{id:"lava",name:"lava: glowing gel that drifts, melts together and parts"},{id:"swarm",name:"swarm: a cloud of motes, swirling"},{id:"fractal",name:"fractal: folds of itself, slowly changing"}],G=1.25,w=[{size:.26,rate:[.13,.21,.17],from:[0,1,2]},{size:.22,rate:[.19,.11,.23],from:[2.5,.3,4]},{size:.2,rate:[.29,.17,.12],from:[1,4,.5]},{size:.24,rate:[.11,.27,.19],from:[5,2,3]},{size:.18,rate:[.23,.14,.31],from:[3.3,5.1,1.7]},{size:.21,rate:[.17,.33,.15],from:[4.2,.8,5.5]},{size:.16,rate:[.31,.19,.25],from:[.6,3.4,2.9]}],Me=[.46,.4,.46],Oe=.3,b=.2,H=.03,D=.035,Ee=b/2-H*Math.sqrt(3)-D,_=b/2*Math.sqrt(3)+H*Math.sqrt(3)+D,ae=.12,U=.55,Q=.3,C=.08,V=G-_-ae,X=1.7,Se=[1,.55,.3],Te=.8,u=e=>Number.isInteger(e)?`${e}.`:`${e}`,z=e=>e.map(t=>`vec3(${t.map(u).join(", ")})`).join(", "),re=`
uniform int uScene;
uniform float uLag; // seconds of delay for every room unit a ray has come
float gT;           // the scene's time at the point being asked about; set by atTime
float gFoot;        // how wide a pixel is there, in room units; set by the renderer

const vec3 BLOB_RATE[${w.length}] = vec3[](${z(w.map(e=>e.rate))});
const vec3 BLOB_FROM[${w.length}] = vec3[](${z(w.map(e=>e.from))});
const float BLOB_SIZE[${w.length}] = float[](${w.map(e=>u(e.size)).join(", ")});
const vec3 WANDER = ${z([Me])};

float segment(vec3 p, vec3 a, vec3 b) {
  vec3 pa = p - a, ba = b - a;
  return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0., 1.));
}
// a soft minimum, so blobs melt together where they meet
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.) / k;
  return min(a, b) - h * h * k * .25;
}
float hash(vec3 p) {
  p = fract(p * vec3(.1031, .1030, .0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
mat2 turn2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

// The scene at time T: whatever depends only on the time, worked out once per step of the march rather than at
// every point the step measures (a step measures up to seven: once, and six more for the surface's normal).
vec3 gBlob[${w.length}];
mat2 gFoldA, gFoldB;
void atTime(float T) {
  gT = T;
  if (uScene == 0)
    for (int i = 0; i < ${w.length}; i++) gBlob[i] = WANDER * sin(BLOB_FROM[i] + T * BLOB_RATE[i]);
  else if (uScene == 2) {
    gFoldA = turn2(.3 + .25 * sin(T * .17));
    gFoldB = turn2(.2 * sin(T * .11 + 1.));
  }
}

vec2 lavaOf(vec3 q) {
  float d = 1e5;
  for (int i = 0; i < ${w.length}; i++) {
    d = smin(d, length(q - gBlob[i]) - BLOB_SIZE[i], ${Oe});
  }
  return vec2(d, 8. + clamp(.5 + q.y * .7, 0., .99));
}

// The swarm: the whole cloud swirls about y, faster near the middle, and heaves up and down in waves. One mote to
// a grid cell, so the nearest mote is in this cell or no nearer than the cell's side.
vec2 swarmOf(vec3 q) {
  float r = length(q.xz);
  q.xz = turn2(gT * .35 + .35 * r) * q.xz;
  q.y += ${u(ae)} * sin(gT * .6 + 2. * r);
  // the cloud: a fat ring, breathing. Where the ray is well clear of it, step straight to near its edge.
  float cloud = max(length(vec2(length(q.xz) - ${u(U)}, q.y)) - ${u(Q)}, length(q) - ${u(V)});
  if (cloud > ${u(C+_+.05)}) return vec2((cloud - ${u(C+_)}) * .8, 0.);
  // far off, where a mote is smaller than a pixel, the cloud shows as a glowing haze instead of flickering motes
  if (gFoot > ${u(b*.2)}) return vec2(cloud * .8, 21. + fract(r * .25 + gT * .02));
  vec3 id = floor(q / ${u(b)});
  vec3 c = (id + .5) * ${u(b)};
  vec3 local = q - c;
  vec3 side = ${u(b/2)} - abs(local);
  // no other cell's mote is nearer than this; it's only how far it's safe to step, not a surface
  float d = min(side.x, min(side.y, side.z)) + ${u(Ee)};
  float h = hash(id);
  float breath = ${u(C)} * sin(gT * .4 + c.x * 2.);
  float inCloud = max(length(vec2(length(c.xz) - ${u(U)}, c.y)) - ${u(Q)} - breath, length(c) - ${u(V)});
  float what = 0.;
  if (inCloud < 0. && h > .35) {
    vec3 wobble = ${u(H)} * sin(h * vec3(37., 51., 23.) + gT * (1. + h) * vec3(1., 1.3, .7));
    float mote = length(local - wobble) - ${u(D)} * (.45 + .55 * fract(h * 7.));
    if (mote < d) {
      d = mote;
      what = 20. + fract(h * 3. + r * .25 + gT * .02);
    }
  }
  // the swirl bends space: step a little short
  return vec2(d * .8, what);
}

// The fractal: an octahedral fold, turned and pushed out, seven times over. The turns drift with time, so it
// keeps changing shape. Its colour comes from how near the folds came to its middle.
vec2 fractalOf(vec3 q) {
  vec3 p = q * ${u(X)};
  float s = 1., trap = 1e5;
  for (int i = 0; i < 7; i++) {
    p = abs(p);
    if (p.x < p.y) p.xy = p.yx;
    if (p.x < p.z) p.xz = p.zx;
    if (p.y < p.z) p.yz = p.zy;
    p.xy = gFoldA * p.xy;
    p.yz = gFoldB * p.yz;
    p = p * 2. - ${z([Se])};
    s *= 2.;
    trap = min(trap, dot(p, p));
  }
  float d = (length(p) - 1.6) / s / ${u(X)};
  d = max(d, length(q) - ${u(Te)});
  return vec2(d, 30. + fract(sqrt(trap) * .35));
}

vec2 contentsOf(vec3 q) {
  if (uScene == 1) return swarmOf(q);
  if (uScene == 2) return fractalOf(q);
  return lavaOf(q);
}

vec3 hue(float x) { return .55 + .45 * cos(6.2832 * x + vec3(0, 2.1, 4.2)); }
vec3 paintOf(float id) {
  if (id < 4.5) return vec3(.35, .8, 1.); // the edges
  if (id < 9.) return mix(vec3(.85, .1, .35), vec3(1., .78, .2), fract(id)); // lava, hotter as it rises
  if (id < 21.) return hue(fract(id));                                         // the motes
  if (id < 22.) return mix(hue(fract(id)), vec3(1.), .35);                     // the haze of a far swarm
  return mix(hue(fract(id) + uTime * .01), vec3(.95, .9, .8), .15);           // the fractal
}
// how much a thing shines by itself rather than by the light: the motes fully
float shineOf(float id) { return id > 19.5 && id < 22. ? 1. : 0.; }
// how much light a thing's surface stops: the lava is gel you see into and through
float solidOf(float id) {
  if (id > 7.5 && id < 9.) return .3;
  if (id > 20.99 && id < 22.) return .05; // the haze: hardly a surface at all
  return 1.;
}
// about how thick a thing is, in room units: once it's thinner than a pixel, it shows faint in proportion
float sizeOf(float id) { return id < 9. ? .2 : id < 21. ? .03 : id < 22. ? .3 : .06; }
// how thick the gel is inside: how much it glows and dims what's behind it, per room unit
float gelOf(float id) { return id < 9. ? 2.2 : .9; }
// a shining thing's own light: hottest where it faces you, with a glowing rim
vec3 shining(vec3 base, vec3 n, vec3 v) {
  float facing = max(dot(n, -v), 0.);
  return base * (.6 + 1.1 * facing * facing) + vec3(1., .85, .6) * pow(facing, 8.) * .5 + base * pow(1. - facing, 2.) * .7;
}
`,P=(1+Math.sqrt(5))/2,ze=[0,0,0,1],A=(e,t,o)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+o*e[3]*t[3],ie=(e,t)=>t===1?Math.cos(e):Math.cosh(e),se=(e,t)=>t===1?Math.sin(e):Math.sinh(e),E=(e,t,o=1)=>[e[0]+t[0]*o,e[1]+t[1]*o,e[2]+t[2]*o,e[3]+t[3]*o],S=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t],R=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];function M(e,t){const o=[0,0,0,0];for(let a=0;a<4;a++)for(let r=0;r<4;r++)o[r]+=e[a*4+r]*t[a];return o}function ne(e,t){const o=new Array(16).fill(0);for(let a=0;a<4;a++)for(let r=0;r<4;r++)for(let i=0;i<4;i++)o[a*4+r]+=e[i*4+r]*t[a*4+i];return o}function qe(e,t){const o=new Array(16);for(let a=0;a<4;a++)for(let r=0;r<4;r++)o[a*4+r]=e[r*4+a]*(r===3?t:1)*(a===3?t:1);return o}function $e(e,t){const[o,a,r]=e,i=Math.cos(t),n=Math.sin(t),f=1-i;return[f*o*o+i,f*o*a+r*n,f*o*r-a*n,0,f*o*a-r*n,f*a*a+i,f*a*r+o*n,0,f*o*r+a*n,f*a*r-o*n,f*r*r+i,0,0,0,0,1]}function Ae(e,t,o){const a=ie(t,o),r=se(t,o),i=R.slice();for(let n=0;n<3;n++){for(let f=0;f<3;f++)i[n*4+f]+=(a-1)*e[f]*e[n];i[n*4+3]=-o*r*e[n]}for(let n=0;n<3;n++)i[12+n]=r*e[n];return i[15]=a,i}function Re(e,t){const o=R.slice(),a=[e[0],e[1],e[2],t*e[3]];for(let r=0;r<4;r++)for(let i=0;i<4;i++)o[r*4+i]-=2*e[i]*a[r];return o}const O=(()=>{const e=[];for(const o of[1,-1])for(const a of[P,-P])e.push([0,o,a],[o,a,0],[a,0,o]);const t=Math.hypot(1,P);return e.map(o=>o.map(a=>a/t))})();function ke(e,t){const o=(1+Math.cos(e))/(1-1/Math.sqrt(5));return t===1?Math.acos(Math.sqrt(o)):Math.acosh(Math.sqrt(o))}function Fe(e,t,o){return o===1?[-Math.cos(t)*e[0],-Math.cos(t)*e[1],-Math.cos(t)*e[2],Math.sin(t)]:[-Math.cosh(t)*e[0],-Math.cosh(t)*e[1],-Math.cosh(t)*e[2],-Math.sinh(t)]}const ce=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ce=1/Math.sqrt(5),Pe=(e,t)=>Math.abs(ce(O[e],O[t])-Ce)<1e-9;function L(e,t,o,a,r){const i=ke(a,o),n=O.map(h=>Fe(h,i,o)),f=O.map((h,m)=>{if(r==="mirror")return{normal:n[m],glue:Re(n[m],o),partner:m};const F=ne(Ae(h,2*i,o),$e(h,r)),xe=O.findIndex(be=>ce(h,be)<-.99);return{normal:n[m],glue:qe(F,o),partner:xe}}),g=[];for(let h=0;h<12;h++)for(let m=h+1;m<12;m++)Pe(h,m)&&g.push({faces:[h,m],cos:A(n[h],n[m],o)});return{id:e,name:t,k:o,faces:f,edges:g,inradius:i,mirrored:r==="mirror"}}const Le=[L("poincare","Poincaré dodecahedral space",1,2*Math.PI/3,Math.PI/5),L("mirrored","Mirrored dodecahedron",-1,Math.PI/2,"mirror"),L("seifert-weber","Seifert–Weber space",-1,2*Math.PI/5,3*Math.PI/5)];function Ie(e,t){let o=R,a=t;for(let r=0;r<32;r++){let i=-1,n=-1e-12;if(e.faces.forEach((f,g)=>{const h=A(a,f.normal,e.k);h<n&&([n,i]=[h,g])}),i<0)break;o=ne(e.faces[i].glue,o),a=M(e.faces[i].glue,a)}return o}const fe={right:[1,0,0,0],up:[0,1,0,0],forward:[0,0,1,0],pos:ze},_e=(e,t,o,a)=>{const r=ie(o,a),i=se(o,a);return{...e,pos:E(S(e.pos,r),e[t],i),[t]:E(S(e[t],r),e.pos,-a*i)}},y=_e;function j(e,t,o){const a=(g,h,m)=>[E(S(g,Math.cos(m)),h,Math.sin(m)),E(S(h,Math.cos(m)),g,-Math.sin(m))],[r,i]=a(e.forward,e.right,t),[n,f]=a(r,e.up,o);return{pos:e.pos,right:i,up:f,forward:n}}function W(e,t){const o=g=>S(g,1/Math.sqrt(Math.abs(A(g,g,t)))),a=o(e.pos),r=(g,h,m)=>E(g,h,-A(g,h,t)/m),i=o(r(e.forward,a,t)),n=o(r(r(e.right,a,t),i,1)),f=o(r(r(r(e.up,a,t),i,1),n,1));return{pos:a,forward:i,right:n,up:f}}function Be(e,t){const o=Ie(e,t.pos);return o===R?t:W({pos:M(o,t.pos),right:M(o,t.right),up:M(o,t.up),forward:M(o,t.forward)},e.k)}const v=12,Ne=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform mat4 uCam;        // columns: right, up, forward, place
uniform float uTime;
uniform float uK;         // +1 spherical, −1 hyperbolic
uniform float uSize;      // how big the room's things are
uniform float uEdges;     // 0 hides the room's edges
uniform float uFog;       // how fast far rooms fade
uniform float uFar;       // how far a ray goes
uniform int uFaces;
uniform vec4 uNormal[${v}];
uniform mat4 uGlue[${v}];
uniform float uPairCos[${v*v}]; // form of two faces' normals where they share an edge, else 2
out vec4 outColour;
${re}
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

// the room's things (contents.ts), in room units: the flat room's size, scaled down to this room
vec2 thingsOf(vec3 q) {
  vec2 h = contentsOf(q / uSize);
  return vec2(h.x * uSize * .85, h.y); // .85: the map is only nearly flat
}
#define REACH ${G.toFixed(2)} // every thing lies within this many uSizes of O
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
  return paintOf(id);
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
  float far = uFar;
  float pixel = 1.25 / uRes.y; // a pixel's width, as an angle
  float thin = .018 * uSize;   // the edges' radius
  for (int i = 0; i < STEPS; i++) {
    // Where the point is against each face: out through one, back in through its partner. Keep the three nearest
    // faces, and where the ray will leave the room, worked out exactly from where it meets each face's plane.
    float f1, f2, f3, ratio;
    int i1, i2;
    for (int n = 0; n < 4; n++) {
      int worst = -1;
      float least = 0.;
      f1 = f2 = f3 = 1e5;
      i1 = i2 = 0;
      ratio = 1e5;
      for (int f = 0; f < ${v}; f++) {
        if (f >= uFaces) break;
        float a = form(p, uNormal[f]);
        if (a < least) { least = a; worst = f; }
        if (a < f1) { f3 = f2; f2 = f1; i2 = i1; f1 = a; i1 = f; }
        else if (a < f2) { f3 = f2; f2 = a; i2 = f; }
        else if (a < f3) f3 = a;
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
    // The nearest edge. The edge between the two nearest faces is measured exactly. Any other edge lies on a face
    // no nearer than the third, so it's at least that far away.
    float line = 1e5;
    if (uEdges > 0.) {
      float sine = f3;
      float c = uPairCos[i1 * ${v} + i2];
      if (c < 1.5) {
        float b = (f2 - c * f1) * inversesqrt(1. - c * c);
        sine = min(sine, sqrt(f1 * f1 + b * b));
      }
      line = arcSin(sine);
    }
    // the things, as they were when the light now arriving left them; only measured up close
    // how wide a pixel's ray has spread by t: once a far edge is thinner than that, draw it a pixel wide and
    // faint in proportion, instead of hitting and missing it from pixel to pixel
    float foot = pixel * abs(Sin(t));
    gFoot = foot / uSize;
    float r = fromO(p);
    vec2 h = vec2(r - REACH * uSize, 0.);
    if (r <= (REACH + .05) * uSize) {
      atTime(uTime - uLag * t / uSize);
      h = thingsOf(mapOf(p));
    }

    float fade = exp(-t * uFog);
    if (uK > 0.) fade *= smoothstep(far, .7 * far, t);
    float thick = max(thin, foot);
    if (line < thick) {
      sum += clear * mix(fog, colourOf(4., walls) * 1.4, fade * thin / thick);
      clear = 0.;
      break;
    }
    float hit = max(.0006 * uSize, min(foot * .5, .3 * uSize));
    // id 0 is no thing, only how far it's safe to step
    bool near = h.x < hit && h.y > .5;
    if (inside && !near) inside = false;
    float by;
    if (inside) {
      // through a thing: inside the gel, it glows and dims what's behind, crossed in strides; near a thing
      // thinner than a pixel, just get past it
      by = max(abs(h.x), hit * .5);
      if (h.x < 0.) {
        by = max(by, .04 * uSize);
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
    // step no further than the edges, or just out of the room
    by = max(min(min(by, line - thick), exit + .0003 * uSize), .0004 * uSize);
    // the edges' glow, gathered along the way
    if (uEdges > 0. && line < .3 * uSize) // further off, the glow is too faint to see
      glow += clear * colourOf(4., walls) * (.3 / uSize) * min(by, .05 * uSize) * exp(-line / (.042 * uSize)) * fade * min(1., thin / foot);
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
  vec3 colour = sum + clear * fog + glow;
  colour = colour / (1. + colour);
  colour = pow(colour, vec3(1. / 2.2));
  outColour = vec4(colour, 1);
}
`;function le(e){const t=e.map(a=>a/2),o=t.map(a=>Math.floor(a+.5));if(he(o[0]+o[1]+o[2],2)!==0){const a=t.map((n,f)=>n-o[f]),r=a.map(Math.abs),i=r[0]>=r[1]&&r[0]>=r[2]?0:r[1]>=r[2]?1:2;o[i]+=a[i]>=0?1:-1}return[o[0]*2,o[1]*2,o[2]*2]}const he=(e,t)=>(e%t+t)%t,Ge=(e,t)=>he(Math.round(e[1]/2),t),ue=(e,t)=>Ge(e,t)*2*Math.PI/t;function He(e,t){const o=Math.cos(e),a=Math.sin(e);return[o*t[0]+a*t[2],t[1],-a*t[0]+o*t[2]]}function De(e,t){const o=le(e);return He(-ue(o,t),[e[0]-o[0],e[1]-o[1],e[2]-o[2]])}function je(e,t){const o=le(e.pos);if(o[0]===0&&o[1]===0&&o[2]===0)return e;const a=ue(o,t);return{pos:De(e.pos,t),yaw:e.yaw-a,pitch:e.pitch}}function de(e){const{yaw:t,pitch:o}=e,a=[Math.sin(t)*Math.cos(o),Math.sin(o),Math.cos(t)*Math.cos(o)],r=[Math.cos(t),0,-Math.sin(t)],i=[a[1]*r[2]-a[2]*r[1],a[2]*r[0]-a[0]*r[2],a[0]*r[1]-a[1]*r[0]];return{right:r,up:i,forward:a}}function We(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2"),o=[];let a=null;return{available:t!==null,begin(){!t||o.length>4||(a=e.createQuery(),e.beginQuery(t.TIME_ELAPSED_EXT,a))},end(){!t||!a||(e.endQuery(t.TIME_ELAPSED_EXT),o.push(a),a=null)},done(){if(!t)return[];const r=[],i=e.getParameter(t.GPU_DISJOINT_EXT);for(;o.length&&e.getQueryParameter(o[0],e.QUERY_RESULT_AVAILABLE);){const n=o.shift();i||r.push(e.getQueryParameter(n,e.QUERY_RESULT)/1e9),e.deleteQuery(n)}return r}}}const me=.2,Ke=9/1e3,Ue=1/50,Qe=.5,ge=3,Ve=2e6,pe=e=>({level:e,sum:0,frames:0,since:0,dropped:-ge}),Xe=(e,t)=>Math.max(me,Math.min(t,Math.sqrt(Ve/e)));function Y(e,t,o,a,r){const i={...e,sum:e.sum+t,frames:e.frames+1};if(i.level>a&&(i.level=a),o-e.since<Qe)return i;const n=i.sum/i.frames;if(i.sum=0,i.frames=0,i.since=o,n<=0)return i;const f=i.level*Math.sqrt(r/n);return n>r*1.15?(i.level=Math.max(me,Math.max(f,i.level*Math.SQRT1_2)),i.dropped=o):n<r*.8&&o-e.dropped>ge&&(i.level=Math.min(a,f,i.level*1.1)),i}const Ye=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec3 uPos;
uniform mat3 uView;    // right, up, forward
uniform float uTime;
uniform float uTwist;  // 1, 2 or 4 (lattice.ts); the page offers 1
uniform float uEdges;  // 0 hides the room's edges
out vec4 outColour;
${re}
#define REACH ${G.toFixed(2)} // every thing lies within this of the room's centre
#define PI 3.14159265359
#define STEPS 220
#define FAR 30.

vec3 cellOf(vec3 p) {
  vec3 h = p * .5;
  vec3 f = floor(h + .5);
  if (mod(f.x + f.y + f.z, 2.) != 0.) {
    vec3 e = h - f;
    vec3 a = abs(e);
    if (a.x >= a.y && a.x >= a.z) f.x += e.x >= 0. ? 1. : -1.;
    else if (a.y >= a.z) f.y += e.y >= 0. ? 1. : -1.;
    else f.z += e.z >= 0. ? 1. : -1.;
  }
  return f * 2.;
}
vec3 rotY(float a, vec3 p) {
  float c = cos(a), s = sin(a);
  return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
}
float angleOf(vec3 c) { return mod(floor(c.y * .5 + .5), uTwist) * 2. * PI / uTwist; }
// how far along v from q the ray leaves the room, through whichever of the 12 faces it meets first: each face is
// (±x ± y) = 2, (±y ± z) = 2 or (±x ± z) = 2. Measured exactly, so a ray running along a wall leaves it in one
// step instead of creeping beside it until its steps run out.
float exitOf(vec3 q, vec3 v) {
  float t = 1e5;
  for (int i = 0; i < 3; i++) {
    vec2 a = i == 0 ? q.xy : i == 1 ? q.yz : q.xz;
    vec2 b = i == 0 ? v.xy : i == 1 ? v.yz : v.xz;
    for (int j = 0; j < 4; j++) {
      vec2 s = vec2(j & 1, j >> 1) * 2. - 1.;
      float speed = dot(s, b);
      if (speed > 0.) t = min(t, max(2. - dot(s, a), 0.) / speed);
    }
  }
  return t;
}

// the edges: in the first octant the room's edges run from (1,1,1) to each vertex on an axis
float edgesOf(vec3 q) {
  vec3 a = abs(q);
  return min(min(segment(a, vec3(2, 0, 0), vec3(1)), segment(a, vec3(0, 2, 0), vec3(1))), segment(a, vec3(0, 0, 2), vec3(1)));
}
// distance and what was hit: the room's contents (contents.ts), or 4 an edge
vec2 roomOf(vec3 q) {
  vec2 h = contentsOf(q);
  float edge = uEdges > 0. ? edgesOf(q) - .018 : 1e5;
  if (edge < h.x) h = vec2(edge, 4.);
  return h;
}
vec3 normalOf(vec3 q) {
  vec2 e = vec2(.0015, 0);
  return normalize(vec3(
    roomOf(q + e.xyy).x - roomOf(q - e.xyy).x,
    roomOf(q + e.yxy).x - roomOf(q - e.yxy).x,
    roomOf(q + e.yyx).x - roomOf(q - e.yyx).x));
}
void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - uRes) / uRes.y;
  vec3 rd = normalize(uView * vec3(uv, 1.6));
  vec3 fog = vec3(.015, .02, .04);
  vec3 glow = vec3(0);
  // what the ray has gathered so far, and how much light from further on still gets through
  vec3 sum = vec3(0);
  float clear = 1.;
  bool inside = false; // passing through a thing it has already counted
  float t = 0.;
  for (int i = 0; i < STEPS; i++) {
    vec3 p = uPos + rd * t;
    vec3 c = cellOf(p);
    float a = angleOf(c);
    vec3 q = rotY(-a, p - c);
    vec3 v = rotY(-a, rd); // the ray in the room's frame: light comes from inside the room, the same in every copy
    gFoot = 1.25 / uRes.y * t; // a pixel's width there
    // the things as they were when the light now arriving left them; only measured up close
    float rq = length(q);
    vec2 h = vec2(rq - REACH, 0.);
    if (rq <= REACH + .05) {
      atTime(uTime - uLag * t);
      h = contentsOf(q);
    }
    float edge = uEdges > 0. ? edgesOf(q) - .018 : 1e5;
    if (edge < h.x) h = vec2(edge, 4.);
    float far = exp(-t * .13);
    if (uEdges > 0.) glow += clear * vec3(.25, .65, 1.) * .005 * exp(-edgesOf(q) * 24.) * far;
    float hit = .0008 * (1. + t);
    // id 0 is no thing, only how far it's safe to step
    bool near = h.x < hit && h.y > .5;
    if (inside && !near) inside = false;
    float by;
    if (inside) {
      // through a thing: inside the gel, it glows and dims what's behind, crossed in strides
      by = max(abs(h.x), hit);
      if (h.x < 0.) {
        by = max(by, .04);
        float k = 1. - exp(-gelOf(h.y) * by);
        sum += clear * k * mix(fog, paintOf(h.y) * .7, far);
        clear *= 1. - k;
        if (clear < .06) break;
      }
    } else if (near) {
      vec3 base = paintOf(h.y);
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
    t += max(min(by, exitOf(q, v) + .002), .001);
    if (t > FAR) break;
  }
  vec3 colour = sum + clear * fog + glow;
  colour = colour / (1. + colour);        // soft roll-off
  colour = pow(colour, vec3(1. / 2.2));
  outColour = vec4(colour, 1);
}
`,Ze=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`,d=document.querySelector("#space"),Z=document.querySelector("#panel"),c=d.getContext("webgl2",{antialias:!1});if(!c)throw new Error("WebGL2 is not available");const J=(e,t)=>{const o=c.createShader(e);if(c.shaderSource(o,t),c.compileShader(o),!c.getShaderParameter(o,c.COMPILE_STATUS))throw new Error(c.getShaderInfoLog(o)??"shader failed");return o};function ve(e){const t=c.createProgram();if(c.attachShader(t,J(c.VERTEX_SHADER,Ze)),c.attachShader(t,J(c.FRAGMENT_SHADER,e)),c.linkProgram(t),!c.getProgramParameter(t,c.LINK_STATUS))throw new Error(c.getProgramInfoLog(t)??"link failed");return{program:t,u:o=>c.getUniformLocation(t,o)}}const Je=ve(Ye),et=ve(Ne),I=e=>Le.find(t=>t.id===e),B=[{key:"1",name:"Rhombic dodecahedral space · flat",twist:1},{key:"2",name:"Poincaré dodecahedral space · spherical, 120 rooms",space:I("poincare"),fog:.3},{key:"3",name:"Mirrored dodecahedron · hyperbolic, every wall a mirror",space:I("mirrored"),fog:.22},{key:"4",name:"Seifert–Weber space · hyperbolic, a 3/10 turn",space:I("seifert-weber"),fog:.18}],$=[0,.25,1],x=new URLSearchParams(location.search),s={choice:B.find(e=>e.key===x.get("space"))??B[1],scene:Math.max(0,N.findIndex(e=>e.id===x.get("contents"))),cam:{pos:[.9,.35,-.9],yaw:-.5,pitch:-.12},frame:fe,edges:!0,fly:x.get("still")===null,scale:.75,sharp:null,laps:Math.min(4,Math.max(1,Number(x.get("laps")??2)||2)),lag:Number(x.get("lag")??$[1]),stats:x.get("stats")!==null,shown:!0};function we(){const e=s.choice.space;if(!e)return;let t=j(fe,-.5,-.12);t=y(t,"forward",-e.inradius*.85,e.k),t=y(t,"up",e.inradius*.2,e.k),s.frame=W(t,e.k)}we();const ee=()=>Math.min(window.devicePixelRatio,2),K=()=>{s.sharp??=pe(Xe(d.clientWidth*d.clientHeight*ee()**2,s.scale));const e=ee()*s.sharp.level;d.width=Math.round(d.clientWidth*e),d.height=Math.round(d.clientHeight*e)};new ResizeObserver(K).observe(d);const l=new Set;addEventListener("keydown",e=>{const t=e.key.toLowerCase(),o=B.find(a=>a.key===t);if(o){const a=s.choice.space;s.choice=o,o.space&&o.space!==a&&we()}else t==="c"?s.scene=(s.scene+1)%N.length:t==="l"?s.laps=s.laps%4+1:t==="t"?s.lag=$[($.indexOf(s.lag)+1)%$.length]:t==="e"?s.edges=!s.edges:t==="f"?s.fly=!s.fly:t==="h"?s.shown=!s.shown:t==="p"?s.stats=!s.stats:t==="["||t==="]"?(s.scale=Math.min(1.5,Math.max(.25,s.scale+(t==="]"?.25:-.25))),s.sharp=pe(s.scale),K()):t==="enter"?document.fullscreenElement?document.exitFullscreen():document.body.requestFullscreen():l.add(t===" "?"space":t);k()});addEventListener("keyup",e=>l.delete(e.key===" "?"space":e.key.toLowerCase()));addEventListener("blur",()=>l.clear());function tt(e,t){s.choice.space?s.frame=j(s.frame,e,t):(s.cam.yaw+=e,s.cam.pitch=Math.max(-1.5,Math.min(1.5,s.cam.pitch+t)))}let T=!1;d.addEventListener("pointerdown",e=>{T=!0,d.setPointerCapture(e.pointerId)});d.addEventListener("pointerup",()=>T=!1);d.addEventListener("pointermove",e=>{T&&tt(e.movementX*.004,-e.movementY*.004)});function k(){Z.hidden=!s.shown,Z.innerHTML=`<b>${s.choice.name}</b><br>
    1 rhombic dodecahedral · 2 Poincaré · 3 mirrored dodecahedron · 4 Seifert–Weber<br>
    C what's inside: ${N[s.scene].name}<br>
    T time shift: ${s.lag?`${s.lag} s a room unit`:"off"}${s.choice.space?.k===1?` · L passes round the sphere: ${s.laps}`:""}<br>
    drag to look · W A S D to move · space / shift up and down · F ${s.fly?"stop drifting":"drift"}<br>
    E edges ${s.edges?"off":"on"} · [ ] sharpness (${s.scale}${ot()}) · P speed · Enter full screen · H hide this${at()}`}function ot(){const e=s.sharp?.level??s.scale;return e<s.scale-.005?`, now ${e.toFixed(2)}`:""}const p={frames:0,gpu:0,gpuFrames:0,since:0,text:""};function at(){return s.stats?`<br>${p.text}`:""}function rt(e,t){p.frames++;for(const r of t)p.gpu+=r,p.gpuFrames++;if(e-p.since<.5)return;const o=p.frames/(e-p.since),a=p.gpuFrames?`${(p.gpu/p.gpuFrames*1e3).toFixed(1)} ms`:"not known here";p.text=`${o.toFixed(0)} frames a second · GPU ${a} a frame · drawing ${d.width}×${d.height}`,Object.assign(p,{frames:0,gpu:0,gpuFrames:0,since:e}),s.stats&&k()}k();function it(e,t){const o=s.cam,a=s.choice.twist;s.fly&&l.size===0&&!T&&(o.yaw+=Math.sin(t*.11)*.12*e,o.pitch+=(Math.sin(t*.07)*.35-o.pitch)*.2*e);const{right:r,forward:i}=de(o),n=1.4*e,f=(g,h)=>g.forEach((m,F)=>o.pos[F]+=m*h);(l.has("w")||l.has("arrowup"))&&f(i,n),(l.has("s")||l.has("arrowdown"))&&f(i,-n),(l.has("d")||l.has("arrowright"))&&f(r,n),(l.has("a")||l.has("arrowleft"))&&f(r,-n),l.has("space")&&f([0,1,0],n),l.has("shift")&&f([0,1,0],-n),s.fly&&l.size===0&&f(i,.45*e),s.cam=je(o,a)}function st(e,t,o){let a=s.frame;const r=e.inradius/Math.SQRT2;s.fly&&l.size===0&&!T&&(a=j(a,Math.sin(o*.11)*.12*t,Math.sin(o*.07)*.06*t));const i=1.4*r*t;(l.has("w")||l.has("arrowup"))&&(a=y(a,"forward",i,e.k)),(l.has("s")||l.has("arrowdown"))&&(a=y(a,"forward",-i,e.k)),(l.has("d")||l.has("arrowright"))&&(a=y(a,"right",i,e.k)),(l.has("a")||l.has("arrowleft"))&&(a=y(a,"right",-i,e.k)),l.has("space")&&(a=y(a,"up",i,e.k)),l.has("shift")&&(a=y(a,"up",-i,e.k)),s.fly&&l.size===0&&(a=y(a,"forward",.45*r*t,e.k)),s.frame=Be(e,W(a,e.k))}function ye(e){c.uniform1i(e("uScene"),s.scene),c.uniform1f(e("uLag"),s.lag)}function nt(e){const{program:t,u:o}=Je;c.useProgram(t);const a=de(s.cam);c.uniform2f(o("uRes"),d.width,d.height),c.uniform3fv(o("uPos"),s.cam.pos),c.uniformMatrix3fv(o("uView"),!1,[...a.right,...a.up,...a.forward]),c.uniform1f(o("uTime"),e),c.uniform1f(o("uTwist"),s.choice.twist),c.uniform1f(o("uEdges"),s.edges?1:0),ye(o)}function ct(e,t){const{program:o,u:a}=et;c.useProgram(o);const r=s.frame;c.uniform2f(a("uRes"),d.width,d.height),c.uniformMatrix4fv(a("uCam"),!1,[...r.right,...r.up,...r.forward,...r.pos]),c.uniform1f(a("uTime"),t),c.uniform1f(a("uK"),e.k),c.uniform1f(a("uSize"),e.inradius/Math.SQRT2),c.uniform1f(a("uEdges"),s.edges?1:0);const i=e.k>0?s.laps:1;c.uniform1f(a("uFog"),(s.choice.fog??.25)/i),c.uniform1f(a("uFar"),e.k>0?Math.PI*i:9),c.uniform1i(a("uFaces"),Math.min(e.faces.length,v)),c.uniform4fv(a("uNormal"),e.faces.flatMap(n=>n.normal)),c.uniformMatrix4fv(a("uGlue"),!1,e.faces.flatMap(n=>n.glue)),c.uniform1fv(a("uPairCos"),ft(e)),ye(a)}const te=new Map;function ft(e){let t=te.get(e);if(!t){t=new Array(v*v).fill(2);for(const o of e.edges){const[a,r]=o.faces;t[a*v+r]=t[r*v+a]=o.cos}te.set(e,t)}return t}const q=We(c);let oe=performance.now();requestAnimationFrame(function e(t){const o=Math.min(.1,(t-oe)/1e3);oe=t;const a=t/1e3,r=q.done();if(rt(a,r),s.sharp){const n=s.sharp.level;if(q.available)for(const f of r)s.sharp=Y(s.sharp,f,a,s.scale,Ke);else s.sharp=Y(s.sharp,o,a,s.scale,Ue);s.sharp.level!==n&&(K(),k())}const i=s.choice.space;i?st(i,o,a):it(o,a),c.viewport(0,0,d.width,d.height),i?ct(i,a):nt(a),q.begin(),c.drawArrays(c.TRIANGLES,0,3),q.end(),requestAnimationFrame(e)});
