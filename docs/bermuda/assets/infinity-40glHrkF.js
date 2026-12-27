import"./modulepreload-polyfill-B5Qt9EMX.js";import{p as Zt,P as kt,g as tn,c as nn,f as en,n as on,r as rn,B as Lt,C as Pt,s as sn}from"./palette-BDWCTPfe.js";import"./colour-D4sqyH2x.js";const O=(t,n)=>[t[0]+n[0],t[1]+n[1],t[2]+n[2]],k=(t,n)=>[t[0]-n[0],t[1]-n[1],t[2]-n[2]],T=(t,n)=>[t[0]*n,t[1]*n,t[2]*n],L=(t,n)=>t[0]*n[0]+t[1]*n[1]+t[2]*n[2],z=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],I=t=>T(t,1/Math.max(Math.hypot(...t),1e-6)),K=t=>T(t.reduce(O,[0,0,0]),1/t.length),q=(1+Math.sqrt(5))/2,Z=t=>t.reduce((n,o)=>n.flatMap(e=>(o?[o,-o]:[0]).map(r=>[...e,r])),[[]]),an=([t,n,o])=>[[t,n,o],[o,t,n],[n,o,t]],G=t=>an(t).flatMap(Z);function Ot(t,n=t.map((o,e)=>e)){const o=[];for(const e of n)for(const r of n)for(const h of n){if(!(e<r&&r<h))continue;const f=z(k(t[r],t[e]),k(t[h],t[e]));if(Math.hypot(...f)<1e-6)continue;let a=I(f),i=L(a,t[e]);if(i<0&&([a,i]=[T(a,-1),-i]),n.some(v=>L(a,t[v])>i+1e-6)||o.some(v=>L(v.normal,a)>1-1e-6))continue;const l=n.filter(v=>Math.abs(L(a,t[v])-i)<1e-6),u=K(l.map(v=>t[v])),M=I(k(t[l[0]],u)),m=z(a,M),w=v=>Math.atan2(L(k(t[v],u),m),L(k(t[v],u),M));o.push({corners:l.sort((v,_)=>w(v)-w(_)),normal:a,offset:i})}return o}function yt(t){const n=new Map;return t.forEach((o,e)=>{o.corners.forEach((r,h)=>{const f=o.corners[(h+1)%o.corners.length],[a,i]=r<f?[r,f]:[f,r],l=`${a} ${i}`;n.has(l)||n.set(l,{from:a,to:i,faces:[]}),n.get(l).faces.push(e)})}),[...n.values()]}function zt(t){const n=({normal:[e,r,h]})=>Math.round((r+.13*e)*3)*10+Math.atan2(h,e+.01),o=t.map((e,r)=>r).sort((e,r)=>n(t[e])-n(t[r]));return t.map((e,r)=>o.indexOf(r))}function X(t,n,o){const e=Ot(n),r=[...new Set(e.flatMap(f=>f.corners))].sort((f,a)=>f-a),h=r.map(f=>n[f]);for(const f of e)f.corners=f.corners.map(a=>r.indexOf(a));return{name:t,corners:h,faces:e,edges:yt(e),struts:h.map((f,a)=>a),surface:e,parts:[e],rank:zt(e),bounces:o}}function qt(){const t=Array.from({length:8},(e,r)=>[0,1,2].map(h=>r&1<<h?1:-1)),n=Array.from({length:6},(e,r)=>{const[h,f]=[r>>1,r&1?-1:1],a=t.flatMap((l,u)=>l[h]===f?[u]:[]),i=[0,0,0];return i[h]=f,{corners:[a[0],a[1],a[3],a[2]],normal:i,offset:1}}),o=[];for(let e=0;e<3;e++){const[r,h]=[(e+1)%3,(e+2)%3];for(let f=0;f<4;f++){const a=(f&1?1<<r:0)|(f&2?1<<h:0);o.push({from:a,to:a|1<<e,faces:[2*r+(f&1?0:1),2*h+(f&2?0:1)]})}}return{name:"cube",corners:t,faces:n,edges:o,struts:t.map((e,r)=>r),surface:n,parts:[n],rank:[2,5,0,3,1,4],bounces:26}}function cn(){const t=qt().corners,n=a=>a[0]*a[1]*a[2]<0,o=[!1,!0].map(a=>Ot(t,t.flatMap((i,l)=>n(i)===a?[l]:[]))),e=o.flat(),r=(a,i)=>{const l=K([t[a],t[i]]),u=t.findIndex(M=>Math.hypot(...k(M,l))<1e-6);return u<0?t.push(l)-1:u},h=yt(e),f=e.flatMap(a=>a.corners.map((i,l)=>({...a,corners:[i,r(i,a.corners[(l+1)%3]),r(i,a.corners[(l+2)%3])]})));return{name:"star",corners:t,faces:e,edges:h,struts:[0,1,2,3,4,5,6,7],surface:f,parts:o,rank:zt(e),bounces:15}}function fn(){const t=X("24-cell",[...Z([1,1,1]),...G([2,0,0])],18),n=t.corners.flatMap((e,r)=>e.every(h=>Math.abs(h)===1)?[r]:[]),o=t.corners.push([0,0,0])-1;for(const e of n){t.edges.push({from:o,to:e,faces:[]});for(const r of n)e<r&&Math.hypot(...k(t.corners[e],t.corners[r]))<2.1&&t.edges.push({from:e,to:r,faces:[]})}return t}const Bt=[qt(),X("octahedron",G([1,0,0]),24),X("dodecahedron",[...Z([1,1,1]),...G([0,1/q,q])],18),X("icosahedron",G([0,1,q]),16),X("rhodec",[...Z([1,1,1]),...G([2,0,0])],24),X("rhombic icosahedron",[[0,1,q],[1,q,0],[1,-q,0],[q,0,1],[q,0,-1]].reduce((t,n)=>t.flatMap(o=>[O(o,n),k(o,n)]),[[0,0,0]]),16),X("triacontahedron",[...Z([1,1,1]),...G([0,1/q,q]),...G([0,q,1])],14),X("hexagonal prism",Array.from({length:6},(t,n)=>n*Math.PI/3).flatMap(t=>[-.8,.8].map(n=>[Math.cos(t),Math.sin(t),n])),24),X("truncated octahedron",[...G([0,1,2]),...G([0,2,1])],18),cn(),fn()],ct=([t,n,o,e],r)=>[t*Math.cos(r)-e*Math.sin(r),n,o,t*Math.sin(r)+e*Math.cos(r)],Gt=([t,n,o,e])=>T([t,n,o],3/(2-e)),W=([t,n,o],e)=>[t,n,o,e],pt=(t,n)=>W(t.points[n%t.points.length],n<t.points.length?1:-1),It=(t,n,o)=>T(Gt(ct(pt(t,n),o)),t.grow);function un(t,n){const{solid:o,points:e,nested:r}=t,h=o.corners[0]?Math.max(...o.corners.map(u=>Math.abs(u[0]))):1,f=u=>u*2*Math.cos(n)>1+1e-9,a=u=>{const{normal:M,offset:m}=o.surface[u];return M[0]*2*Math.sin(n)>m/h+1e-9},i=u=>u.map(M=>T(Gt(ct(M,n)),t.grow)),l=[];for(const u of r?[1,-1]:[1])o.surface.forEach((M,m)=>{l.push({corners:i(M.corners.map(w=>W(e[w],u))),outline:r?f(u)!==a(m):!0})});if(r&&n%Math.PI!==0)for(const{from:u,to:M,faces:m}of t.skin)a(m[0])!==a(m[1])&&l.push({corners:i([W(e[u],-1),W(e[M],-1),W(e[M],1),W(e[u],1)]),outline:!0});return l}const ut=.09,ln={outer:.09,inner:.06};function hn(t,n,o,e){const r=It(t,n.from,e),h=It(t,n.to,e),f=Math.hypot(...k(h,r)),a=I(k(h,r)),[i,l]=[pt(t,n.from),pt(t,n.to)],u=ct(i.map((R,A)=>(R+l[A])/2),e),M=R=>{const A=ct(W(R,0),e),F=O(T([A[0],A[1],A[2]],1/(2-u[3])),T([u[0],u[1],u[2]],A[3]/(2-u[3])**2));return I(k(F,T(a,L(F,a))))},m=t.points.length,[w,v]=[t.points[n.from%m],t.points[n.to%m]],_=R=>K(t.solid.faces[R].corners.map(A=>t.points[A]));if(!n.faces.length){const R=I(z(a,Math.abs(a[1])<.9?[0,1,0]:[1,0,0])),A=z(a,R),F=o.map((Qt,At)=>{const _t=At*2*Math.PI/o.length,St=n.kind==="strut"?M(k(_(n.cells[At]),v)):O(T(R,Math.cos(_t)),T(A,Math.sin(_t)));return{normal:St,offset:ut,lateral:I(z(a,St)),centre:0,half:ut*.85*Math.min(1,Math.tan(Math.PI/o.length)),row:Qt}});return{a:r,along:a,length:f,reach:2*ut,sides:F}}const g=ln[n.kind],x=K([w,v]);let S;if(n.kind==="inner")S=n.faces.map(R=>t.solid.faces[R].normal);else{const R=n.faces.map(A=>I(k(_(A),x)));S=R.map((A,F)=>I(k(A,T(R[1-F],L(A,R[1-F])))))}const c=L(S[0],S[1]),d=S.map(M),p=Math.sqrt(Math.max(1-c*c,1e-6)),b=o.map((R,A)=>({normal:d[A],offset:2*g,lateral:I(k(d[1-A],T(d[A],c))),centre:((n.kind==="outer"?g:g/2)-2*g*c)/p,half:g*.85,row:R})),E=n.kind==="outer"?0:-g/Math.sqrt(2+2*c);b.push({normal:I(T(O(d[0],d[1]),-1)),offset:E,lateral:a,centre:0,half:0,row:-1});const y=g*Math.max(Math.sqrt(8/Math.max(1-c,.05)),Math.sqrt(8/Math.max(1+c,.05)));return{a:r,along:a,length:f,reach:Math.max(6*g,1.05*y),sides:b}}function dn(t,n){const o=t.parts.map(()=>[]);return t.strips.forEach((e,r)=>o[e.edge].push(r)),t.parts.map((e,r)=>hn(t,e,o[r],n))}const Tt=(t,n,o)=>{const e=I(n),r=I(z(e,o));return{eye:t,right:r,up:z(r,e),forward:e}};function mn(t,n,o){if(!n&&!o)return t;const e=O(T(O(T(t.forward,Math.cos(n)),T(t.right,Math.sin(n))),Math.cos(o)),T(t.up,Math.sin(o)));return Tt(t.eye,e,t.up)}const pn=.17;function gn(t,n){const o=Math.max(...t.solid.corners.map(r=>Math.abs(r[0]))),e=t.solid.parts.map(r=>r.reduce((f,a)=>f+Math.max(0,L(a.normal,n)/(a.offset/o*t.grow))**6,0)**(-1/6));return Math.max(...e)}function Mn(t){const n=t.solid.struts.map(h=>I(t.points[h])),o=h=>Math.min(...n.map(f=>Math.abs(L(f,h)))),e=[1,0,0];if(!t.nested||o(e)>.3)return e;let r=e;for(let h=0;h<1600;h++){const f=(h+.5)/1600,a=h*Math.PI*(3-Math.sqrt(5)),i=[f,Math.sqrt(1-f*f)*Math.cos(a),Math.sqrt(1-f*f)*Math.sin(a)];o(i)>o(r)&&(r=i)}return r}function vn(t,n){if(n[0]>1-1e-9)return t;const o=[0,-n[2],n[1]],e=z(o,t);return O(O(t,e),T(z(o,e),1/(1+n[0])))}function bn(t,n){const o=Mn(t),e=w=>vn(w,o),r=.55+n*pn,[h,f]=[Math.cos(r),Math.sin(r)],a=t.nested?1.95*gn(t,e([0,h,f])):1.35,l=[(o[0]===1?.55:.03)*Math.sin(n*.13+1),a*h,a*f],u=[0,h,f],M=[0,-f,h],m=O(O(T(M,.8),T(u,-.42)),[-l[0]*.35+.28*Math.sin(n*.21),0,0]);return Tt(e(l),e(m),e(u))}const wn=t=>Math.min(...t.points.map(n=>n[1]))*3*t.grow;function En(t){const n=Math.max(...t.points.map(e=>Math.hypot(...e)))*t.grow/Math.sqrt(3),o=T([12.4,8.1,16.4],Math.max(1,n));return Tt(o,O(T(o,-1),[0,-1.1,0]),[0,1,0])}const xn=`#version 300 es
// Inside a room of mirrors: a ray from the eye, followed from mirror to mirror until a frame part stops it or it is too dim
// to see. Mirrors are flat quads and frame parts convex prisms, so every hit is found exactly, not marched.
precision highp float;
precision highp int;

#define PARTS 128 // the row of uData where the frame parts begin
// The room as numbers. A mirror's row: the plane (normal, offset), up to six sides (inward is below the offset), then
// (on the outline, sides). A frame part's row: end a and length; along and reach; up to five faces (normal, offset); their
// five (lateral, centre); their five (strip row or -1, the strip's half width, its LEDs); then the number of faces.
uniform highp sampler2D uData;
uniform highp usampler2D uNear; // a mirror's row: a bit for each frame part that a ray meeting it could also meet
uniform uvec4 uAlways0, uAlways1; // the parts every ray is tried against: those that cross the room
uniform bool uAll; // few parts: all of them are in uAlways, and uNear is not read
uniform int uMirrors;
uniform sampler2D uLight; // strips down, LEDs along
uniform float uFloor; // the table's height
uniform vec3 uEye, uRight, uUp, uForward;
uniform vec2 uRes;
uniform float uLens; // tangent of half the width of view
uniform int uBounces;
uniform bool uOutside;
uniform vec3 uGlow; // the mean of all the LEDs, for the table
out vec4 outColour;

const float LED_R = 0.045; // a point of light as the diffuser shows it
const vec3 OUTER_GLASS = vec3(0.86, 0.9, 0.885);
const vec3 INNER_GLASS = vec3(0.86, 0.875, 0.93);

vec4 data(int x, int y) { return texelFetch(uData, ivec2(x, y), 0); }

vec3 led(int row, int i, int n) {
  vec3 c = texelFetch(uLight, ivec2(clamp(i, 0, n - 1), row), 0).rgb;
  return c * c * 4.0; // stored as square roots of a quarter, for the dim end
}

// what a frame part shows where the ray meets it
vec3 partLight(int k, int face, vec3 p, vec3 rd, float foot) {
  int at = PARTS + k;
  vec4 end = data(0, at);
  vec3 q = p - end.xyz;
  vec3 along = data(1, at).xyz;
  float len = end.w;
  float s = dot(q, along) / len;
  int faces = int(data(17, at).x);
  vec3 normal = face < faces ? data(2 + face, at).xyz : along;
  float facing = abs(dot(normal, rd));
  vec3 solid = vec3(0.0022, 0.0024, 0.003) * (0.4 + facing);
  // the strips round a part spill a little onto its dark sides, so it keeps their colour from any side
  vec4 first = data(12, at);
  int by = int(first.x), count = int(first.z);
  float along_ = clamp(s, 0.0, 1.0) * float(count) - 0.5;
  vec3 spill = mix(led(by, int(floor(along_)), count), led(by, int(floor(along_)) + 1, count), fract(along_)) * 0.014 * (0.3 + facing);
  if (face >= faces) return solid + spill;
  vec4 strip = data(12 + face, at);
  int row = int(strip.x);
  if (row < 0 || s < 0.0 || s > 1.0) return solid + spill;
  int n = int(strip.z);
  float x = s * float(n) - 0.5;
  int i = int(floor(x));
  float f = x - float(i);
  vec3 a = led(row, i, n), b = led(row, i + 1, n);
  vec3 wash = mix(a, b, f);
  vec4 across = data(7 + face, at);
  float v = dot(q, across.xyz) - across.w;
  float half_ = strip.y;
  // the dark solid beside the strip catches a little of its light
  if (abs(v) > half_) return solid + wash * 0.07 * exp(-(abs(v) - half_) * 18.0);
  float pitch = len / float(n);
  // far off a point is smaller than a pixel: widen it and dim it, so it neither sparkles nor vanishes
  float size = clamp(foot, LED_R, max(LED_R, pitch * 0.6));
  float da = f * pitch, db = (1.0 - f) * pitch;
  vec3 points = a * exp(-(da * da + v * v) / (size * size)) + b * exp(-(db * db + v * v) / (size * size));
  return points * (2.6 * LED_R / size) + wash * 0.34 * (1.0 - 0.5 * abs(v) / half_) + solid;
}

// one frame part, if it is nearer than \`best\`
void hitPart(int k, vec3 ro, vec3 rd, inout float best, inout int part, inout int face) {
  int at = PARTS + k;
  vec4 end = data(0, at), axis = data(1, at);
  vec3 q = ro - end.xyz;
  vec3 along = axis.xyz;
  // skip it if the ray's line never comes near the edge's line
  vec3 c = cross(rd, along);
  float across = dot(q, c);
  float reach = axis.w;
  if (across * across > reach * reach * dot(c, c)) return;
  int faces = int(data(17, at).x);
  float t0 = -1e9, t1 = 1e9;
  int f0 = faces;
  for (int f = 0; f < faces + 2; f++) {
    vec4 plane = f < faces ? data(2 + f, at) : f == faces ? vec4(-along, reach * 0.4) : vec4(along, end.w + reach * 0.4);
    float den = dot(plane.xyz, rd);
    float num = plane.w - dot(plane.xyz, q);
    if (abs(den) < 1e-7) {
      if (num < 0.0) t1 = -1e9;
      continue;
    }
    float t = num / den;
    if (den < 0.0) {
      if (t > t0) {
        t0 = t;
        f0 = min(f, faces);
      }
    } else t1 = min(t1, t);
  }
  if (t0 > 1e-4 && t0 < t1 && t0 < best) {
    best = t0;
    part = k;
    face = f0;
  }
}

// the nearest of the parts whose bits are set, before \`best\`
bool hitParts(vec3 ro, vec3 rd, uvec4 low, uvec4 high, inout float best, out int part, out int face) {
  part = -1;
  face = 0;
  for (int w = 0; w < 8; w++) {
    uint bits = w < 4 ? low[w] : high[w - 4];
    for (int i = 0; i < 32; i++) {
      if (bits == 0u) break;
      uint bit = bits & (~bits + 1u);
      bits ^= bit;
      hitPart(w * 32 + int(log2(float(bit)) + 0.5), ro, rd, best, part, face);
    }
  }
  return part >= 0;
}

// the nearest mirror; on the way, the parts near every mirror the ray comes close to are added to \`low\` and \`high\`
int hitMirror(vec3 ro, vec3 rd, int last, inout float best, inout uvec4 low, inout uvec4 high) {
  int found = -1;
  float margin = uAll ? 1e-3 : 0.3;
  for (int m = 0; m < uMirrors; m++) {
    if (m == last) continue;
    vec4 plane = data(0, m);
    float t = (plane.w - dot(plane.xyz, ro)) / dot(plane.xyz, rd);
    if (!(t > 1e-4 && t < best + (uAll ? 0.0 : 0.6))) continue;
    vec3 p = ro + rd * t;
    int sides = int(data(7, m).y);
    float over = -1e9;
    for (int k = 1; k <= sides && over <= margin; k++) {
      vec4 side = data(k, m);
      over = max(over, dot(side.xyz, p) - side.w);
    }
    if (over > margin) continue;
    if (!uAll) {
      low |= texelFetch(uNear, ivec2(0, m), 0);
      high |= texelFetch(uNear, ivec2(1, m), 0);
    }
    if (over <= 1e-3 && t < best) {
      best = t;
      found = m;
    }
  }
  return found;
}

vec3 table(vec3 ro, vec3 rd) {
  if (rd.y >= -1e-3) return vec3(0.004, 0.0045, 0.006) * (1.0 + rd.y);
  vec3 p = ro + rd * ((uFloor - ro.y) / rd.y);
  float r = length(max(abs(p.xz) - 3.0, 0.0));
  float grain = 0.95 + 0.05 * sin(p.z * 9.0 + 2.0 * sin(p.x * 0.7));
  return vec3(0.016, 0.01, 0.007) * grain * exp(-dot(p.xz, p.xz) / 260.0) + uGlow * 0.09 * exp(-r * 0.8);
}

// the light along one ray; \`open\` lets the first wall be passed if it is near, and \`nearness\` says how near it was
vec3 trace(vec3 ro, vec3 rd, float footPerUnit, bool open, out float nearness) {
  vec3 sum = vec3(0.0), through = vec3(1.0);
  float travelled = 0.0;
  int last = -1;
  nearness = 0.0;
  for (int b = 0; b < uBounces; b++) {
    float best = 1e9;
    uvec4 low = uAlways0, high = uAlways1;
    // the ray starts on the last mirror, so what is near that one is near the ray too
    if (!uAll && last >= 0) {
      low |= texelFetch(uNear, ivec2(0, last), 0);
      high |= texelFetch(uNear, ivec2(1, last), 0);
    }
    int m = hitMirror(ro, rd, last, best, low, high);
    int part, face;
    if (hitParts(ro, rd, low, high, best, part, face))
      return sum + through * partLight(part, face, ro + rd * best, rd, (travelled + best) * footPerUnit);
    if (m < 0) return sum + through * (uOutside ? table(ro, rd) : vec3(0.0));
    vec3 n = data(0, m).xyz;
    bool outline = data(7, m).x > 0.5;
    vec3 p = ro + rd * best;
    travelled += best;
    last = m;
    // from outside, the one-way glass is looked through: a faint glint of the dark room stays on it
    bool enters = uOutside && outline && dot(rd, n) < 0.0;
    // a wall sweeping through the eye as the figure turns
    bool near = b == 0 && !uOutside && !outline && best < 0.7;
    if (near) nearness = 1.0 - smoothstep(0.12, 0.7, best);
    if (enters) {
      sum += through * vec3(0.01, 0.012, 0.016) * pow(1.0 - abs(dot(rd, n)), 3.0);
      through *= 0.82;
      ro = p;
    } else if (near && open) {
      ro = p;
    } else {
      through *= outline ? OUTER_GLASS : INNER_GLASS;
      rd = reflect(rd, n);
      ro = p;
    }
    if (max(through.r, max(through.g, through.b)) < 0.03) break;
  }
  return sum;
}

void main() {
  vec3 colour = vec3(0.0);
  float footPerUnit = 2.0 * uLens / uRes.x * 0.7;
  // two rays a pixel, for the edges of the frame
  for (int i = 0; i < 2; i++) {
    vec2 jitter = i == 0 ? vec2(-0.22, -0.12) : vec2(0.22, 0.12);
    vec2 uv = (2.0 * (gl_FragCoord.xy + jitter) - uRes) / uRes.x;
    vec3 rd = normalize(uForward + uLens * (uv.x * uRight + uv.y * uUp));
    float nearness, unused;
    vec3 c = trace(uEye, rd, footPerUnit, false, nearness);
    if (nearness > 0.0) c = mix(c, trace(uEye, rd, footPerUnit, true, unused), nearness);
    colour += 0.5 * c;
  }
  outColour = vec4(colour, 1.0);
}
`,yn=60;function Tn(t,n){const o=t.corners.length,e=Math.max(...t.corners.map(c=>Math.abs(c[0]))),r=t.corners.map(c=>T(c,1/e)),f=1/Math.min(...t.surface.flatMap(c=>c.corners.flatMap((d,p)=>[r[d],K([r[d],r[c.corners[(p+1)%c.corners.length]]])]).map(d=>Math.hypot(...d))),...t.parts.length===1?t.faces.map(c=>c.offset/e):[]),a=c=>T(r[c%o],f*(c<o?3:1)),i=[],l=t.faces.map((c,d)=>{const p=t.faces.findIndex((b,E)=>E<d&&L(b.normal,c.normal)<-.999999);return p<0&&i.push(d),{pair:p<0?i.length-1:i.indexOf(p),flip:p>=0}}),u=c=>t.faces.reduce((d,p,b)=>L(p.normal,c)>L(t.faces[d].normal,c)+1e-6?b:d,0),M=[],m=[],w=(c,d,p,b,E)=>{const y=Math.hypot(...k(a(p),a(d)))*2,R=M.push({kind:c,from:d,to:p,faces:b,cells:E,inches:y})-1,A=Math.max(2,Math.round(y*.0254*yn));for(const F of E)m.push({kind:c,edge:R,from:d,to:p,cell:F,...l[F],leds:A})};if(n)for(const c of t.struts)w("strut",c+o,c,[],t.faces.flatMap((d,p)=>d.corners.includes(c)?[p]:[]));for(const c of n?["outer","inner"]:["outer"])for(const d of t.edges){const p=c==="inner"?o:0;let b=d.faces;if(!b.length){const E=I(k(r[d.to],r[d.from])),y=I(z(E,Math.abs(E[1])<.9?[0,1,0]:[1,0,0])),R=z(E,y);b=[0,1,2].map(A=>u([0,1,2].map(F=>y[F]*Math.cos(A*2*Math.PI/3)+R[F]*Math.sin(A*2*Math.PI/3))))}w(c,d.from+p,d.to+p,d.faces,b)}const v=(c,d)=>{const{from:p,to:b}=m[c],[E,y]=[a(p),a(b)];return Math.hypot(E[0]+(y[0]-E[0])*d,E[1]+(y[1]-E[1])*d,E[2]+(y[2]-E[2])*d)},_=m.flatMap((c,d)=>[0,.25,.5,.75,1].map(p=>v(d,p))),[g,x]=[Math.min(..._),Math.max(..._)],S=(c,d)=>{const{kind:p}=m[c];return n?p==="inner"?0:p==="outer"?1:d:(v(c,d)-g)/(x-g)};return{solid:t,nested:n,skin:yt(t.surface),points:r,grow:f,parts:M,strips:m,outness:S,mostLeds:Math.max(...m.map(c=>c.leds)),totalLeds:m.reduce((c,d)=>c+d.leds,0),...Rn(M)}}function Rn(t){const n=t.map((i,l)=>({from:i.from,to:i.to,edge:l})),o=new Map;t.forEach((i,l)=>{for(const u of[i.from,i.to])o.set(u,[...o.get(u)??[],l])});const e=[...o.keys()].filter(i=>o.get(i).length%2).sort((i,l)=>i-l);for(;e.length;){const i=e.shift(),l=new Map([[i,-1]]),u=[i];let M=-1;for(let m=0;M<0;m++){const w=u[m];for(const v of o.get(w)){const _=t[v].from===w?t[v].to:t[v].from;if(!l.has(_)&&(l.set(_,v),u.push(_),e.includes(_))){M=_;break}}}e.splice(e.indexOf(M),1);for(let m=M;m!==i;){const w=l.get(m);n.push({from:t[w].from,to:t[w].to,edge:w}),m=t[w].from===m?t[w].to:t[w].from}}const r=new Set,h=[],f=i=>{n.forEach((l,u)=>{r.has(u)||l.from!==i&&l.to!==i||(r.add(u),f(l.from===i?l.to:l.from),h.push({edge:l.edge,forward:l.from===i}))})},a=[];return n.forEach((i,l)=>{if(r.has(l))return;h.length=0,f(Math.min(i.from,i.to));const u=h.reduce((m,w)=>m+t[w.edge].inches,0);let M=0;for(const m of h.reverse())a.push({...m,start:M,round:u}),M+=t[m.edge].inches}),{circuit:a}}const at=["rainbow","dusk","ice","ember"].map(t=>Zt(t).map(n=>n**2.2)),An=64,_n=7;function B(t,n){const o=t-Math.floor(t),e=(1-Math.abs(2*o-1))*(kt-1),r=Math.min(kt-2,Math.floor(e)),h=e-r,f=n/An,a=Math.floor(f),i=Math.max(0,(f-a)*8-7),l=(u,M)=>{const m=at[(u%at.length+at.length)%at.length];return m[3*r+M]*(1-h)+m[3*r+3+M]*h};return[0,1,2].map(u=>l(a,u)*(1-i)+l(a+1,u)*i)}function J(t,n,o){let e=Math.imul(t,374761393)^Math.imul(n,668265263)^Math.imul(o,1274126177)^_n;return e=Math.imul(e^e>>>13,1103515245),((e^e>>>16)>>>0)/4294967296}const N=(t,n)=>[t[0]*n,t[1]*n,t[2]*n],Q=(t,n)=>[t[0]+n[0],t[1]+n[1],t[2]+n[2]],Ut=(t,n,o)=>Q(N(t,1-o),N(n,o)),Sn=["line","cells","bass","sparks","breath","drop"];function kn(t){const{solid:n,parts:o,strips:e}=t,r=new Set(e.map(g=>g.pair)).size,h=o.map((g,x)=>t.circuit.filter(S=>S.edge===x)),f=(g,x,S,c)=>{const{edge:d}=e[g];let p=[0,0,0];return h[d].forEach((b,E)=>{const y=b.start+(b.forward?x:1-x)*o[d].inches;E||(p=N(B(y/b.round,c.beat),.09));for(let R=0;R<3;R++){const A=((c.beat*9+R*b.round/3-y)%b.round+b.round)%b.round;p=Q(p,N(B(R/3+A/90,c.beat),1.3*Math.exp(-A/11)))}}),p},a=(g,x,S,c)=>{const{cell:d}=e[g],p=((c.beat-n.rank[d]*6/n.faces.length)%6+6)%6;return N(B(d/n.faces.length+x*.12,c.beat),.08+1.2*Math.exp(-p*.9))},i=(g,x,S,c)=>{const d=.5-.5*Math.cos(Math.PI*c.beat),p=t.outness(g,x)-d,b=Math.exp(-p*p*14),E=.55+.45*Math.cos(2*Math.PI*(Math.abs(x-.5)*2-d));return N(B(t.outness(g,x)*.6+e[g].pair/(3*r),c.beat),.09+b*E*(.5+1.1*c.bass))},l=(g,x,S,c)=>{const d=Math.floor(x*e[g].leds);let p=N(B(g/e.length+x/4,c.beat),.09);for(let b=0;b<3;b++){const E=Math.floor(c.beat*6)-b,y=c.beat*6-E;J(g,d,E)<.11&&(p=Q(p,N(B(J(d,E,g),c.beat),(.7+1.8*c.high)*Math.exp(-y))))}return p},u=(g,x,S,c)=>{const{pair:d,flip:p,kind:b}=e[g],E=.5-.5*Math.cos(2*Math.PI*c.beat/16+t.outness(g,x)*2.2+d),y=d/r+(p?.17:0)+(b==="strut"?x*.3:x*.12)+S/40;return N(B(y,c.beat),.14+.6*E)},M=(g,x,S,c)=>{const d=c.drop<8?c.drop:(c.beat%8+8)%8*.48,p=Math.min(1,Math.max(0,(d*4-t.outness(g,x))*3)),b=Math.floor(x*e[g].leds),E=.35+.65*Math.abs(Math.sin(S*(3+6*J(g,b,1))+7*J(b,g,2))),y=B(g/24+x*.8-d*.7,c.beat);return N(y,.05+p*E*1.3*Math.exp(-d/2.5))},m={line:f,cells:a,bass:i,sparks:l,breath:u,drop:M},w=["line","bass","cells","breath","sparks"],v=16;return{...m,show:(g,x,S,c)=>{const d=c.beat/v,p=Math.floor(d),b=R=>m[w[(R%w.length+w.length)%w.length]](g,x,S,c),E=Math.max(0,(d-p)*(v/2)-(v/2-1));let y=E>0?Ut(b(p),b(p+1),E):b(p);return y=Q(y,N(u(g,x,S,c),.16)),J(g,Math.floor(x*e[g].leds),Math.floor(c.beat*4))<.012&&(y=Q(y,N(B(x+g/9,c.beat),c.high))),y=N(y,1+.2*c.kick),c.drop<5&&(y=Ut(y,M(g,x,S,c),Math.min(1,c.drop/.12)*Math.min(1,(5-c.drop)/2))),y}}}const Ln=20,H=128,Rt=256,it=32,Pn="1234567890-",$=new URLSearchParams(location.search),V=document.getElementById("c"),gt=V.getContext("webgl2",{antialias:!1,preserveDrawingBuffer:!0});if(!gt||!gt.getExtension("EXT_color_buffer_float"))throw new Error("needs WebGL2 with float buffers");const s=gt,ot=V.width=window.innerWidth,Mt=V.height=window.innerHeight,In=`#version 300 es
void main() {
  gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0, 0.0, 1.0);
}
`,Un=`#version 300 es
precision highp float;
uniform sampler2D uScene;
out vec4 outColour;
void main() {
  vec2 size = vec2(textureSize(uScene, 0));
  vec2 uv = gl_FragCoord.xy / size;
  vec3 c = texture(uScene, uv).rgb;
  for (int level = 2; level <= 6; level += 2) {
    vec3 soft = vec3(0.0);
    for (int k = 0; k < 8; k++) {
      float a = float(k) * 0.7854 + float(level) * 0.4;
      soft += textureLod(uScene, uv + vec2(cos(a), sin(a)) * exp2(float(level)) * (k % 2 == 0 ? 0.8 : 1.6) / size, float(level)).rgb;
    }
    c += soft * (level == 2 ? 0.035 : level == 4 ? 0.028 : 0.022);
  }
  // bright goes towards white without losing its hue
  float top = max(c.r, max(c.g, c.b));
  c *= (1.0 - exp(-top * 2.3)) / max(top, 1e-5);
  c = mix(c, vec3(max(c.r, max(c.g, c.b))), 0.3 * smoothstep(0.8, 1.0, top * 0.6));
  c = pow(c, vec3(1.0 / 2.2));
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  outColour = vec4(c, 1.0);
}
`;function Xt(t){const n=s.createProgram();for(const[o,e]of[[s.VERTEX_SHADER,In],[s.FRAGMENT_SHADER,t]]){const r=s.createShader(o);if(s.shaderSource(r,e),s.compileShader(r),!s.getShaderParameter(r,s.COMPILE_STATUS))throw new Error(s.getShaderInfoLog(r)??"shader");s.attachShader(n,r)}if(s.linkProgram(n),!s.getProgramParameter(n,s.LINK_STATUS))throw new Error(s.getProgramInfoLog(n)??"link");return n}const Ct=Xt(xn),Dt=Xt(Un),P=Object.fromEntries(["uData","uNear","uAlways0","uAlways1","uAll","uMirrors","uLight","uFloor","uEye","uRight","uUp","uForward","uRes","uLens","uBounces","uOutside","uGlow"].map(t=>[t,s.getUniformLocation(Ct,t)]));function ft(t,n,o,e,r,h){const f=s.createTexture();return s.activeTexture(s.TEXTURE0+t),s.bindTexture(s.TEXTURE_2D,f),s.texStorage2D(s.TEXTURE_2D,n,o,e,r),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,h),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,h===s.NEAREST?s.NEAREST:s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),f}const Dn=ft(1,8,s.RGBA16F,ot,Mt,s.LINEAR_MIPMAP_LINEAR),Wt=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,Wt);s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Dn,0);ft(2,1,s.RGBA32F,it,H+Rt,s.NEAREST);ft(3,1,s.RGBA32UI,2,H,s.NEAREST);const Ft=new Float32Array(it*(H+Rt)*4),lt=new Uint32Array(H*8);let U,vt,bt,ht,rt=Math.max(0,Bt.findIndex(t=>t.name===$.get("shape"))),j=$.get("version")!=="empty",Ht=0;function tt(t,n){rt=t,j=n,U=Tn(Bt[rt],j),vt=kn(U),bt=new Uint8Array(U.mostLeds*U.strips.length*4),Ht=wn(U)-.25,ht&&s.deleteTexture(ht),ht=ft(0,1,s.RGBA8,U.mostLeds,U.strips.length,s.NEAREST),j||(C=et=0)}const D=on();let wt=!1,st=$.get("state")==="turning",nt=$.get("view")==="outside";const Nt=Sn.find(t=>t===$.get("pattern"));let jt=0,Et=0,Y=0,Vt=0,C=0,et=st?1:0,Kt=-1/0,xt=0;const dt=(t,n,o,e)=>n+(t-n)*Math.exp(-e/o);function Fn(){const t=D.input!==null||wt,n=t?D.presence:0,o=D.ear.heard,e=r=>.5+.5*Math.sin(Y*r);return{beat:t?D.clock.beats:Vt,bass:n*D.feel.bass+(1-n)*.45*e(.9),high:n*xt+(1-n)*.3*e(.57),kick:n*(o.kick??0),level:n*D.feel.tension,drop:Y-Kt}}function Nn(t){const n=Nt?vt[Nt]:vt.show,o=[0,0,0],{mostLeds:e,totalLeds:r,strips:h}=U;return h.forEach((f,a)=>{for(let i=0;i<f.leds;i++){const l=n(a,(i+.5)/f.leds,Y,t);for(let u=0;u<3;u++)bt[(a*e+i)*4+u]=Math.round(Math.sqrt(Math.min(1,l[u]/4))*255),o[u]+=l[u]/r}}),s.activeTexture(s.TEXTURE0),s.texSubImage2D(s.TEXTURE_2D,0,0,0,e,h.length,s.RGBA,s.UNSIGNED_BYTE,bt),o}function On(t){const n=(a,i,l)=>Ft.set(l,(i*it+a)*4),o=dn(U,t);o.forEach((a,i)=>{const l=H+i;n(0,l,[...a.a,a.length]),n(1,l,[...a.along,a.reach]),a.sides.forEach((u,M)=>{n(2+M,l,[...u.normal,u.offset]),n(7+M,l,[...u.lateral,u.centre]),n(12+M,l,[u.row,a.sides[0].half,u.row<0?0:U.strips[u.row].leds,0])}),n(17,l,[a.sides.length,0,0,0])});const e=U.parts.length<=40,r=new Uint32Array(8);U.parts.forEach((a,i)=>{(e||!a.faces.length)&&(r[i>>5]|=1<<(i&31))}),lt.fill(0);const h=o.map(({a,along:i,length:l})=>[a,O(a,T(i,l))]);let f=0;for(const{corners:a,outline:i}of un(U,t)){const l=a.reduce((m,w,v)=>{const _=z(w,a[(v+1)%a.length]);return[m[0]+_[0],m[1]+_[1],m[2]+_[2]]},[0,0,0]);if(Math.hypot(...l)<.001)continue;let u=I(l);L(u,a[0])<0&&(u=T(u,-1));const M=K(a);n(0,f,[...u,L(u,a[0])]),a.forEach((m,w)=>{let v=I(z(k(a[(w+1)%a.length],m),u));L(v,k(M,m))>0&&(v=T(v,-1)),n(1+w,f,[...v,L(v,m)])}),n(7,f,[i?1:0,a.length,0,0]),e||h.forEach((m,w)=>{a.some(v=>m.some(_=>Math.abs(v[0]-_[0])+Math.abs(v[1]-_[1])+Math.abs(v[2]-_[2])<.01))&&(lt[f*8+(w>>5)]|=1<<(w&31))}),f++}s.activeTexture(s.TEXTURE2),s.texSubImage2D(s.TEXTURE_2D,0,0,0,it,H+Rt,s.RGBA,s.FLOAT,Ft),s.activeTexture(s.TEXTURE3),s.texSubImage2D(s.TEXTURE_2D,0,0,0,2,H,s.RGBA_INTEGER,s.UNSIGNED_INT,lt),s.uniform1i(P.uMirrors,f),s.uniform4uiv(P.uAlways0,r.subarray(0,4)),s.uniform4uiv(P.uAlways1,r.subarray(4)),s.uniform1i(P.uAll,e?1:0)}const mt=tn(s),Yt=[];window.times=()=>Yt.splice(0);function $t(){const t=Fn();mt.begin();const n=Nn(t),o=Math.floor(C),e=C-o,r=Math.PI*(o+e-.8*Math.sin(2*Math.PI*e)/(2*Math.PI)),h=nt?En(U):mn(bn(U,Y),jt,Et);s.useProgram(Ct),s.bindFramebuffer(s.FRAMEBUFFER,Wt),s.viewport(0,0,ot,Mt),On(r),s.uniform1i(P.uData,2),s.uniform1i(P.uNear,3),s.uniform1i(P.uLight,0),s.uniform1f(P.uFloor,Ht),s.uniform3fv(P.uEye,h.eye),s.uniform3fv(P.uRight,h.right),s.uniform3fv(P.uUp,h.up),s.uniform3fv(P.uForward,h.forward),s.uniform2f(P.uRes,ot,Mt),s.uniform1f(P.uLens,nt?.36:1.05),s.uniform1i(P.uBounces,Math.round(U.solid.bounces*(1-4/13*et))),s.uniform1i(P.uOutside,nt?1:0),s.uniform3fv(P.uGlow,n),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.activeTexture(s.TEXTURE1),s.generateMipmap(s.TEXTURE_2D),s.useProgram(Dt),s.uniform1i(s.getUniformLocation(Dt,"uScene"),1),s.drawArrays(s.TRIANGLES,0,3),mt.end();for(const f of mt.done())Yt.push(f*1e3)}function Jt(t,n){Y+=t,n?(wt=!0,en(D,Uint8Array.from(n),44100/2048,t)):rn(D,t),D.clock.dropped&&(Kt=Y),xt=dt(xt,D.feel.high,.25,t),Vt+=t*Lt*Pt/60;const o=((D.input||wt)&&D.presence>.5?D.clock.bpm:Lt*Pt)/60;if(et=dt(et,st?1:0,1.2,t),st)C+=t*o*et/Ln;else{const e=Math.ceil(C-.02);C=Math.abs(e-C)<1e-4?e:dt(C,e,1.5,t)}}tt(rt,j);window.step=Jt;window.draw=$t;window.show=tt;window.addEventListener("keydown",t=>{const n=t.key.toLowerCase(),o=Pn.indexOf(n);o>=0&&tt(o,j),n==="n"&&tt(rt,!j),n==="t"&&(j||tt(rt,!0),st=!st),n==="o"&&(nt=!nt),(n==="c"||n==="f")&&nn(D,n==="c"?"computer":"file",void 0,performance.now(),sn,()=>{})});V.addEventListener("pointerdown",t=>V.setPointerCapture(t.pointerId));V.addEventListener("pointermove",t=>{V.hasPointerCapture(t.pointerId)&&(jt-=t.movementX/ot*3,Et=Math.max(-1.3,Math.min(1.3,Et+t.movementY/ot*3)))});window.ready=!0;if(!$.has("held")){let t=performance.now();const n=o=>{Jt(Math.min(.1,Math.max(0,(o-t)/1e3))),t=o,$t(),requestAnimationFrame(n)};requestAnimationFrame(n)}
