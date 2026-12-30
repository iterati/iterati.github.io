import{d as st,e as it,C as So,o as Qt,f as Lo,P as Fo}from"./look-BpGerFkD.js";import{p as Ce,l as Io,e as Oo,c as be,f as Po,g as Xe,h as zo,b as Co,m as ye,k as No,i as Uo,s as Bo}from"./page-BS-zbweb.js";import{n as $o,E as qo,P as Go,a as Ho,o as Xo,b as Ko,W as Wo,d as zt,k as mt,p as eo,e as jo,s as Vo,R as Yo,r as Zo,f as Jo}from"./warm-CV365GAT.js";import"./midi-BuTv5n4Z.js";const Be=45,xe=[10,5],Qo=1.1,ea=.1,ta=.7,oa=.2,aa=.25,Ne=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 o;
uniform vec2 px;
`,ra=`${Ne}
uniform sampler2D video;
uniform vec2 crop;
void main() {
  float sum = 0.0;
  for (int i = 0; i < 16; i++) {
    vec2 p = uv + (vec2(i % 4, i / 4) - 1.5) * 0.25 * px;
    p = 0.5 + (p - 0.5) * crop;
    sum += dot(texture(video, 1.0 - p).rgb, vec3(0.299, 0.587, 0.114));
  }
  o = vec4(sum / 16.0, 0.0, 0.0, 1.0);
}`,na=`${Ne}
uniform sampler2D src;
void main() { o = texture(src, uv); }`,sa=`${Ne}
uniform sampler2D now;
uniform sampler2D before;
uniform sampler2D guess;
uniform float from; // the guess's pixels to this level's; 0: there is none
void main() {
  vec2 g = from * texture(guess, uv).xy;
  float xx = 0.0, xy = 0.0, yy = 0.0, xt = 0.0, yt = 0.0, changed = 0.0;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 p = uv + vec2(i, j) * px;
      vec2 q = p - g * px;
      vec2 d = 0.25 * vec2(
        texture(now, p + vec2(px.x, 0)).x - texture(now, p - vec2(px.x, 0)).x
          + texture(before, q + vec2(px.x, 0)).x - texture(before, q - vec2(px.x, 0)).x,
        texture(now, p + vec2(0, px.y)).x - texture(now, p - vec2(0, px.y)).x
          + texture(before, q + vec2(0, px.y)).x - texture(before, q - vec2(0, px.y)).x);
      float t = texture(now, p).x - texture(before, q).x;
      xx += d.x * d.x;
      xy += d.x * d.y;
      yy += d.y * d.y;
      xt += d.x * t;
      yt += d.y * t;
      if (abs(i) < 2 && abs(j) < 2) changed += abs(texture(now, p).x - texture(before, p).x) / 9.0;
    }
  }
  // a little is added to the diagonal: where there is nothing to hold on to, nothing moves
  xx += 0.002;
  yy += 0.002;
  vec2 step_ = vec2(xy * yt - yy * xt, xy * xt - xx * yt) / (xx * yy - xy * xy);
  float moving = smoothstep(0.02, 0.08, changed);
  o = vec4(g + clamp(step_, -2.0, 2.0), moving, 0.0);
}`,ia=`${Ne}
uniform sampler2D src;
uniform float rate;
void main() {
  vec4 f = texture(src, uv);
  vec2 v = f.xy * rate * step(0.01, f.z);
  float around = min(
    min(texture(src, uv + vec2(2.0 * px.x, 0)).z, texture(src, uv - vec2(2.0 * px.x, 0)).z),
    min(texture(src, uv + vec2(0, 2.0 * px.y)).z, texture(src, uv - vec2(0, 2.0 * px.y)).z));
  o = vec4(v * min(1.0, 3.0 / max(length(v), 1e-4)), f.z, f.z * (1.0 - around));
}`,ca=`${Ne}
uniform sampler2D flow;
void main() {
  ivec2 size = textureSize(flow, 0);
  ivec2 cell = ivec2(${xe[0]}, ${xe[1]});
  ivec2 a = ivec2(gl_FragCoord.xy) * size / cell, b = (ivec2(gl_FragCoord.xy) + 1) * size / cell;
  vec3 sum = vec3(0.0);
  for (int y = a.y; y < b.y; y++) {
    for (int x = a.x; x < b.x; x++) {
      vec4 f = texelFetch(flow, ivec2(x, y), 0);
      if (length(f.xy) > ${Qo.toFixed(2)} && f.z > 0.5) sum += vec3((vec2(x, y) + 0.5) / vec2(size), 1.0);
    }
  }
  o = vec4(sum, float((b.x - a.x) * (b.y - a.y)));
}`,la=`${Ne}
uniform sampler2D vel;
uniform sampler2D flow;
void main() {
  vec2 v = texture(vel, uv).xy;
  vec4 f = texture(flow, uv);
  o = vec4(mix(v, f.xy, 0.6 * f.z * smoothstep(0.05, 0.4, length(f.xy))), 0.0, 1.0);
}`;function fa({gl:e,add:t,pass:s,target:f,pair:h,drop:d,aspect:i},n){let u=null,x=!1,p=null,I=null,S=null,M=[],w=1/0,z=0,_=null;const C=new Map;let N=-1/0;function j(){const a=[Math.round(Be*i()),Be],v=a.map(O=>Math.ceil(O/2)),R=e.createTexture();e.bindTexture(e.TEXTURE_2D,R),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR);for(const O of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,O,e.CLAMP_TO_EDGE);const E=e.createBuffer();return e.bindBuffer(e.PIXEL_PACK_BUFFER,E),e.bufferData(e.PIXEL_PACK_BUFFER,xe[0]*xe[1]*16,e.STREAM_READ),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),{video:{texture:R},fine:h(a,e.R16F),coarse:h(v,e.R16F),guess:f(v),raw:f(a),flow:f(a),hot:f(xe,e.RGBA32F),buffer:E,sums:new Float32Array(xe[0]*xe[1]*4),fence:null}}const q=()=>{const a=I;for(const v of[a.fine.now,a.fine.next,a.coarse.now,a.coarse.next,a.guess,a.raw,a.flow,a.hot])d(v);e.deleteTexture(a.video.texture),e.deleteBuffer(a.buffer),e.deleteSync(a.fence),I=j(),M=[],w=1/0},K=()=>p.requestVideoFrameCallback((a,v)=>{u&&(S=v.mediaTime,K())}),Z=()=>{const a=I,[v,R]=[_,p];v.drawImage(R,0,0,v.canvas.width,v.canvas.height),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a.video.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,v.getImageData(0,0,v.canvas.width,v.canvas.height));const E=R.videoWidth/R.videoHeight;if(a.fine.swap(),a.coarse.swap(),s("SEE",a.fine.now,{video:a.video,crop:E>i()?[i()/E,1]:[1,E/i()]}),s("HALF",a.coarse.now,{src:a.fine.now}),M=[M.at(-1),S??void 0].filter(H=>H!==void 0),S=null,M.length<2)return;w=0,s("FLOW",a.guess,{now:a.coarse.now,before:a.coarse.next,guess:a.coarse.now,from:0}),s("FLOW",a.raw,{now:a.fine.now,before:a.fine.next,guess:a.guess,from:2});const O=Math.min(.1,Math.max(1/60,M[1]-M[0]));s("SPEED",a.flow,{src:a.raw,rate:1/Be/O})},c=()=>{const a=I;a.fence||(s("HOT",a.hot,{flow:a.flow}),e.bindBuffer(e.PIXEL_PACK_BUFFER,a.buffer),e.readPixels(0,0,...xe,e.RGBA,e.FLOAT,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),a.fence=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0))},y=()=>{const a=I;if(!a.fence||e.clientWaitSync(a.fence,0,0)===e.TIMEOUT_EXPIRED)return[];if(e.deleteSync(a.fence),a.fence=null,e.bindBuffer(e.PIXEL_PACK_BUFFER,a.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,a.sums),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),z-N<oa)return[];let v=null;for(let R=0;R<xe[0]*xe[1];R++){const[E,O,H,g]=a.sums.subarray(R*4,R*4+4);H/g<ea||z-(C.get(R)??-1/0)<ta||(!v||H>v.n)&&(v={i:R,n:H,at:[E/H,O/H]})}return v?(C.set(v.i,z),N=z,[v.at]):[]},L=()=>{u?.getTracks().forEach(a=>a.stop()),u=null,p&&(p.srcObject=null),p=null,S=null,M=[],w=1/0};return{on:()=>u!==null,async start(){if(u||x)return"";if(!navigator.mediaDevices?.getUserMedia)return"no camera here: the page needs https or 127.0.0.1";x=!0;try{return u=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:320},height:{ideal:180},frameRate:{ideal:30}}}),p=document.createElement("video"),p.muted=!0,p.srcObject=u,u.getVideoTracks()[0].addEventListener("ended",()=>{L(),n()}),await p.play(),I||(t({SEE:ra,HALF:na,FLOW:sa,SPEED:ia,HOT:ca,BODY:la}),I=j()),_=new OffscreenCanvas(Math.round(2*Be*p.videoWidth/p.videoHeight),2*Be).getContext("2d",{willReadFrequently:!0}),K(),""}catch(a){console.warn("camera",a),L();const v=a.name;return v==="NotAllowedError"?"the camera was refused: allow it for this page and press again":v==="NotFoundError"||v==="OverconstrainedError"?"no camera found: plug one in and press again":`the camera did not start: ${a.message}`}finally{x=!1}},stop:L,reshape(){I&&q()},step(a){if(!u||!I)return null;z+=a,w+=a;const v=S!==null;if(v&&Z(),w>aa)return null;const R=y();return v&&c(),{flow:I.flow,fresh:v,throws:R}}}}const tt=[it("shape","Shape"),it("material","Material"),it("lighting","Light")],to=[st("shape","Shape",[["thickness",.65,2.1],["swirl",.3,2.2],["burst",.6,1.45],["fan",.65,1.4]]),st("material","Material",[["clay",-.5,.8],["soft",0,1],["lasting",.8,1.7],["bank",.5,1.5],["sparkLife",.7,1.8],["trail",.05,.45]]),st("lighting","Light",[["lamps",.25,.9],["lasers",.3,1.1],["hall",.3,1.7],["fogGlow",.2,2.4],["smokeLight",1.3,2.9],["shadow",22,8],["falloff",1.6,.65]])],ct=(e,t)=>t.map(s=>[s,e]),ha=new Map([...ct("ink",["ink","clay","thickness","swirl","lasting","hall"]),...ct("smoke",["lighting","smoke","lamps","lasers","fan","soft","bank","fogGlow","smokeLight","shadow","falloff"]),...ct("fire",["sparks","burst","sparkLife","trail","kind"])]),lt=40,Ct=14;function ua(e,t,s){const f=i=>{const n=Math.sin(e*12.9898+i*78.233+t*37.719)*43758.5453;return .2+.6*(n-Math.floor(n))},h=Math.floor(s/lt),d=Math.min(1,Math.max(0,(s-h*lt-(lt-Ct))/Ct));return f(h)+(f(h+1)-f(h))*d*d*(3-2*d)}const dt=24,pt=8192,Ee=512,De=pt/Ee,ze=["peony","willow","crossette","crackle","lotus","corners","solid","upfall","braid","bell"],ma=[1.9,5.5,1.8,2.1,5,2.4,4,3.6,4,3.2],oo=`
float hash(float a, float b) {
  uvec2 q = uvec2(uint(int(a)), uint(int(b))) * uvec2(1597334677u, 3812015801u);
  uint n = (q.x ^ q.y) * 1597334677u;
  return float(n >> 8) / 16777216.0;
}`,da=`${oo}
uniform float kind;
uniform float seed;
uniform float age;    // since the launch
uniform float opens;  // since the launch; huge while the shell is held in the air
uniform float rise;
uniform float size;   // the burst's radius, in frame heights
uniform float life;   // how long the sparks last, times their kind's own
uniform vec2 from;    // frame heights: x from 0 to aspect
uniform vec2 to;

const float TAU = 6.2831853;
vec2 turn(float a) { return vec2(cos(a), sin(a)); }
vec3 ball(float a, float b) {
  float z = a * 2.0 - 1.0;
  return vec3(sqrt(1.0 - z * z) * turn(b * TAU), z);
}
float spread(float t, float k) { return 1.0 - exp(-k * max(t, 0.0)); }
float fade(float t, float a, float b) { return 1.0 - smoothstep(a, b, t); }

// the shell's way up, and its bobbing while it is held
vec2 shell(float t) {
  float u = rise > 0.0 ? clamp(t / rise, 0.0, 1.0) : 1.0;
  vec2 p = mix(from, to, u * (2.0 - u));
  p.x += 0.006 * sin(t * 23.0 + seed) * (1.0 - u);
  float held = max(t - rise, 0.0);
  return p + vec2(0.012 * sin(held * 2.1 + seed), 0.009 * sin(held * 3.3 + seed * 2.0)) * min(held, 1.0);
}

// the two solids: a point s of the way along edge e, turning. The rhombic dodecahedron has 24 edges, from each of its
// six axis corners to four cube corners; the hypercube has 32, seen through its fourth axis.
vec2 solidAt(float id, float t) {
  float s = hash(id, seed + 2.0);
  bool cube4 = mod(seed, 2.0) >= 1.0;
  vec4 p;
  if (cube4) {
    // (no indexed writes here or below: Direct3D's compiler takes far longer over them, and the page's start waits)
    int e = int(mod(id, 32.0)), axis = e / 8, rest = e % 8;
    ivec4 k = ivec4(0, 1, 2, 3), along = ivec4(equal(k, ivec4(axis)));
    ivec4 bit = k - ivec4(greaterThan(k, ivec4(axis)));
    vec4 ends = vec4((ivec4(rest) >> bit) & 1) * 2.0 - 1.0;
    p = mix(ends, vec4(s * 2.0 - 1.0), vec4(along)) * 0.8;
    p.xw = mat2(cos(t * 0.9), sin(t * 0.9), -sin(t * 0.9), cos(t * 0.9)) * p.xw;
    p.xyz *= 2.3 / (2.6 - p.w);
  } else {
    int e = int(mod(id, 24.0)), axis = e / 8;
    float side = (e / 4) % 2 == 0 ? 1.0 : -1.0;
    ivec3 r = (ivec3(3, 4, 5) - axis) % 3; // 0 on the edge's axis, 1 and 2 on the two after it
    vec3 first = vec3(equal(r, ivec3(0)));
    vec3 corner = first * side + vec3(equal(r, ivec3(1))) * ((e & 1) == 1 ? 1.0 : -1.0)
      + vec3(equal(r, ivec3(2))) * ((e & 2) == 2 ? 1.0 : -1.0);
    p = vec4(mix(first * 2.0 * side, corner, s) * 0.68, 0.0);
  }
  float a = t * 0.8 + seed;
  p.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * p.xz;
  p.yz = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5)) * p.yz;
  return p.xy * (1.0 + 0.12 * p.z);
}

// xy: where spark id is when the burst is T old; z: how bright (0: not there); w: which of the burst's colours
vec4 spark(float id, float T) {
  float h1 = hash(id, seed), h2 = hash(id, seed + 11.0), h3 = hash(id, seed + 23.0);
  if (T < opens) {
    // the shell and its tail
    if (id >= 260.0 || T < 0.0) return vec4(0.0);
    float back = id < 30.0 ? 0.01 * h1 : h1 * 0.4;
    float tau = T - back;
    if (tau < 0.0) return vec4(0.0);
    vec2 p = shell(tau) + (vec2(h2, h3) - 0.5) * (0.004 + 0.05 * back);
    return vec4(p, id < 30.0 ? 0.7 : 0.4 * (1.0 - back / 0.4), 0.0);
  }
  float t = (T - opens) / life;
  vec2 o = shell(opens);
  vec3 d = ball(h1, h2);
  float R = size;
  if (kind < 0.5) { // peony
    vec2 p = o + d.xy * R * spread(t, 3.5) * (0.93 + 0.07 * h3) - vec2(0.0, 0.035 * t * t);
    return vec4(p, id < 3500.0 ? fade(t, 0.9 + 0.4 * h3, 1.9) : 0.0, 0.0);
  }
  if (kind < 1.5) { // willow: long arms that arch out and droop, each a line of sparks along its own path
    float arm = mod(id, 46.0);
    // fanned round evenly and thrown a little upward, so that each arm is seen to arch
    float a = arm * TAU / 46.0 + hash(arm, seed + 3.0) * 0.12;
    float r = 0.55 + 0.45 * hash(arm, seed + 4.0);
    // h3: 0 at the tip, 1 at the arm's root
    float u = t * (1.0 - 0.8 * h3);
    vec2 p = o + (turn(a) * r + vec2(0.0, 0.35)) * R * 1.25 * spread(u, 1.3) - vec2(0.0, 0.024 * u * u);
    float tip = smoothstep(0.0, 0.3, h3);
    return vec4(p + (vec2(h1, h2) - 0.5) * 0.0025, (0.12 + 0.6 * tip * (1.0 - 0.5 * h3)) * fade(t, 3.2, 5.5), 0.0);
  }
  if (kind < 2.5) { // crossette: 22 stars, each breaking into four
    float arm = mod(id, 22.0), split = 0.5;
    float a = arm * 2.39996 + seed, r = R * (0.45 + 0.35 * hash(arm, seed + 1.0));
    float u = t - 0.07 * h3;
    if (u < 0.0 || id >= 4400.0) return vec4(0.0);
    vec2 p = o + turn(a) * r * spread(min(u, split), 3.0);
    if (u > split) p += turn(a + 0.785 + floor(h2 * 4.0) * 1.5708) * R * 0.6 * spread(u - split, 3.2);
    return vec4(p - vec2(0.0, 0.03 * u * u), fade(t, 1.1, 1.8), mod(arm, 4.0));
  }
  if (kind < 3.5) { // crackle: a cloud that pops
    vec2 p = o + d.xy * R * 1.05 * spread(t, 2.6) * (0.3 + 0.7 * sqrt(h3)) - vec2(0.0, 0.03 * t * t);
    float pop = step(0.9, hash(id, floor(t * 16.0 + h3 * 7.0) + seed));
    return vec4(p, (t < 0.25 ? 0.6 : pop * 2.2) * fade(t, 1.4, 2.1), mod(id, 2.0));
  }
  if (kind < 4.5) { // lotus: opens slowly like a living flower, and closes again
    float life = 5.0, layer = mod(id, 3.0), n = 5.0 + 2.0 * layer;
    float open_ = pow(max(sin(3.14159 * clamp(t / life, 0.0, 1.0)), 0.0), 0.8);
    float u = h1, v = h2 < 0.35 ? -1.0 : h2 < 0.7 ? 1.0 : h3 * 2.0 - 1.0; // most along the petal's edges
    float a = (floor(hash(id, seed + 5.0) * n)) * TAU / n + (layer - 1.0) * 0.28 * t + seed
      + v * sin(3.14159 * pow(u, 1.3)) * 1.9 / n;
    float r = R * (0.55 + 0.4 * layer) * u * (0.12 + 0.88 * open_) * (1.0 + 0.03 * sin(t * 5.0 + u * 9.0));
    vec2 p = o + turn(a) * r * vec2(1.0, 0.66) + vec2(0.0, R * (1.1 - 0.9 * open_) * u * u * (1.0 - 0.3 * layer));
    return vec4(p, id < 7000.0 ? (0.25 + 0.35 * u) * fade(t, life - 1.0, life) : 0.0, layer);
  }
  if (kind < 5.5) { // corners: straight runs, and every spark turns a right angle at the same instant
    float g = mod(id, 56.0), beat = 0.3;
    float u = t - 0.16 * h3;
    if (u < 0.0 || id >= 4500.0) return vec4(0.0);
    float a = floor(hash(g, seed + 7.0) * 8.0) * 0.785398;
    vec2 p = o;
    for (int k = 0; k < 7; k++) {
      float run = clamp(u - float(k) * beat, 0.0, beat);
      if (run <= 0.0) break;
      p += turn(a) * run * R * (k == 0 ? 1.7 : 0.9);
      a += hash(g, seed + 31.0 + float(k)) < 0.5 ? 1.570796 : -1.570796;
    }
    return vec4(p + (vec2(h1, h2) - 0.5) * 0.003, (1.0 - 0.7 * h3) * fade(t, 1.6, 2.4), mod(g, 2.0));
  }
  if (kind < 6.5) { // solid: sparks fly out into a turning solid's edges, which then lets them fall
    float apart = 2.7, u = min(t, apart);
    float form_ = spread(t, 5.0);
    vec2 p = o + solidAt(id, u) * R * 0.78 * form_ + (vec2(h1, h3) - 0.5) * 0.002;
    if (t > apart) {
      float f = max(t - apart - 0.4 * h2, 0.0);
      p += (d.xy * 0.07 + (solidAt(id, apart) - solidAt(id, apart - 0.1)) * R * 3.0) * spread(f, 2.0) - vec2(0.0, 0.1 * f * f);
    }
    return vec4(p, 0.42 * fade(t, apart + 0.4, 4.0), mod(seed, 2.0) >= 1.0 ? mod(id, 32.0) / 8.0 : mod(id, 24.0) / 8.0);
  }
  if (kind < 7.5) { // upfall: it falls upward and splashes on the top of the sky
    float u = t - 0.2 * h3;
    if (u < 0.0 || id >= 5000.0) return vec4(0.0);
    float drop = mod(id, 260.0);
    vec3 w = ball(hash(drop, seed + 3.0), hash(drop, seed + 4.0));
    float pull = 0.09 + 0.16 * hash(drop, seed + 8.0);
    vec2 p = o + w.xy * R * 0.8 * spread(u, 3.0) + vec2(0.008 * sin(u * 7.0 + drop), pull * u * u);
    float roof = 0.96 - 0.03 * hash(drop, seed + 9.0);
    if (p.y > roof) {
      float over = p.y - roof;
      p = vec2(p.x + (h1 < 0.5 ? -1.0 : 1.0) * (0.3 + h2) * over * 0.8, roof - abs(sin(over * 14.0 * h2)) * over * 0.25);
    }
    // (what has splashed off the roof dies away: left lit, its long trails hatch the whole sky)
    float spent = exp(-6.0 * max(u * u * pull + o.y - roof, 0.0));
    return vec4(p, (1.0 - h3 * 0.8) * spent * fade(t, 2.4, 3.6), mod(drop, 3.0) < 2.0 ? 0.0 : 1.0);
  }
  if (kind < 8.5) { // braid: scattered sparks find each other and plait three strands along each of three long arms
    float g = mod(id, 3.0), strand = mod(floor(id / 3.0), 3.0);
    float along = h3 * spread(t, 1.4) * 2.3 * R + 0.02;
    float way = g * TAU / 3.0 + seed + 0.35 * along / max(R, 0.1) * (mod(seed, 2.0) < 1.0 ? 1.0 : -1.0);
    // across the arm and, for who passes over whom, towards the eye: where two strands cross, one is in front
    float plait = along * 36.0 + strand * TAU / 3.0 - t * 2.0;
    float across = cos(plait), front = sin(2.0 * plait);
    float wide_ = 0.2 * R * min(3.0 * along / R, 1.0);
    vec2 q = o + turn(way) * along + turn(way + 1.570796) * (across * wide_ + (h1 - 0.5) * 0.006);
    vec2 lost = o + turn(h2 * TAU) * R * (0.4 + 0.8 * h1) * spread(t, 6.0);
    float found = smoothstep(0.05, 0.6, t - 0.2 * h2);
    float lit = 0.07 + 0.75 * smoothstep(-0.5, 0.5, front);
    return vec4(mix(lost, q, found), mix(0.3, lit, found) * fade(t, 2.8, 4.0), strand);
  }
  // bell: three rings struck one after another, each trembling in its own mode
  float ringNo = mod(id, 3.0), u = t - 0.38 * ringNo;
  if (u < 0.0 || id >= 6000.0) return vec4(0.0);
  float a = h1 * TAU, n = 4.0 + 2.0 * ringNo;
  float r = R * (0.3 + 1.2 * spread(u, 1.3)) * (1.0 + 0.2 * exp(-u * 0.9) * cos(n * a + seed) * cos(u * 13.0));
  vec2 p = o + turn(a) * r * (1.0 + 0.012 * (h2 - 0.5)) * vec2(1.0, 0.82);
  return vec4(p, 0.55 * exp(-u * 0.9) * fade(t, 2.3, 3.2), ringNo);
}
`,pa=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
in vec2 uv;
layout(location = 0) out vec4 o;
layout(location = 1) out vec4 place; // xy without the drift, brightness, colour
uniform sampler2D drift;
uniform sampler2D vel;
uniform float aspect;
uniform float dt;
uniform float slotRow;
${da}
void main() {
  ivec2 here = ivec2(gl_FragCoord.xy);
  float id = float(here.x + (here.y - int(slotRow)) * ${Ee});
  vec2 was = texelFetch(drift, here, 0).xy;
  vec4 s = spark(id, age);
  place = s;
  vec2 at = s.xy + was;
  vec2 flow = s.z > 0.0 ? texture(vel, at / vec2(aspect, 1.0)).xy : vec2(0.0);
  // the willow and the shapes are carried less than the loose sparks, or the flow pulls them to rags
  float carry = kind == 6.0 || kind == 4.0 ? 0.12 : kind == 1.0 || kind == 8.0 ? 0.06 : 0.35;
  o = vec4(was * exp(-dt * 0.3) + flow * carry * dt, 0.0, 1.0);
}`,va=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D drift;
uniform sampler2D placeNow;
uniform sampler2D placeBefore;
uniform float aspect;
uniform float dt;
uniform float slotRow;
uniform float seed;
uniform float age;
uniform float opens;
uniform int mode; // 0 the trail, 1 the shove, 2 the ink left behind
uniform int stride;
uniform vec3 colours[4]; // light (trail) or OKLab a, b, chroma (ink)
uniform int colourCount;
uniform bool chord; // several notes' colours, shared out over the sparks
uniform float gain;
uniform float crackle;
out vec4 give;
${oo}
void main() {
  int n = (mode == 0 ? gl_VertexID >> 1 : gl_VertexID) * stride;
  float id = float(n);
  bool head = mode != 0 || (gl_VertexID & 1) == 1;
  ivec2 texel = ivec2(n % ${Ee}, int(slotRow) + n / ${Ee});
  vec4 now = texelFetch(placeNow, texel, 0);
  vec4 before = texelFetch(placeBefore, texel, 0);
  gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  gl_PointSize = mode == 1 ? 3.0 : 2.5;
  give = vec4(0.0);
  if (now.z <= 0.0 || before.z <= 0.0) return;
  vec2 d = texelFetch(drift, texel, 0).xy;
  vec2 p = (head ? now.xy : before.xy) + d;
  vec2 v = (now.xy - before.xy) / dt;
  // a jump (the shell becoming the burst) is no stroke
  if (length(v) > 4.0) return;
  vec3 c = colours[(chord ? n / 64 : int(now.w)) % colourCount];
  float t = age - opens;
  if (mode == 0) {
    // white-hot for a moment as it opens, and it comes up over a few frames, so that no opening is a flash
    float up = t < 0.0 ? 1.0 : smoothstep(-0.02, 0.12, t);
    float twinkle = 1.0 + crackle * (step(0.93, hash(id, floor(age * 20.0))) * 5.0 - 0.3);
    vec3 light = mix(c, vec3(1.0, 0.92, 0.8), 0.35 * exp(-max(t, 0.0) * 6.0) + (t < 0.0 ? 0.5 : 0.0));
    give = vec4(light * now.z * gain * up * twinkle, 1.0);
    // a spark that stands still is still one pixel long
    if (head) p.x += 0.0012;
  } else if (mode == 1) {
    give = vec4(v, 1.0, 0.0);
  } else {
    if (t < 0.6 || now.z > 0.45) return;
    give = vec4(c, 1.0) * 0.035 * now.z;
  }
  gl_Position = vec4(p / vec2(aspect, 1.0) * 2.0 - 1.0, 0.0, 1.0);
}`,xa=`#version 300 es
precision highp float;
in vec4 give;
out vec4 o;
void main() { o = give; }`;function wa({gl:e,link:t,vertex:s,target:f,carry:h,ease:d},i,n){let u=i[0]/i[1];const x=t(s,pa,"SPARK_STEP"),p=t(va,xa,"SPARK_DRAW"),I=c=>{const y=e.createTexture();return e.bindTexture(e.TEXTURE_2D,y),e.texStorage2D(e.TEXTURE_2D,1,c,Ee,De*dt),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),y},S=()=>{const c=I(e.RG16F),y=I(e.RGBA32F),L=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,L),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,y,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),{drift:{texture:c},place:{texture:y},frame:L}};let M=S(),w=S(),z=f(i);const _=f(n),C=new Map,N=(c,y)=>{const L=`${c===x?"s":"d"}${y}`;return C.has(L)||C.set(L,e.getUniformLocation(c,y)),C.get(L)},j=(c,y,L,a)=>{e.activeTexture(e.TEXTURE0+L),e.bindTexture(e.TEXTURE_2D,a.texture),e.uniform1i(N(c,y),L)},q=(c,y)=>{for(const L of["kind","seed","age","opens","rise","size","life"])e.uniform1f(N(c,L),y[L]);e.uniform2f(N(c,"from"),...y.from),e.uniform2f(N(c,"to"),...y.to),e.uniform1f(N(c,"slotRow"),y.slot*De)},K=c=>{e.bindFramebuffer(e.FRAMEBUFFER,c.frame),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},Z=(c,y,L,a,v=1)=>{e.uniform1i(N(p,"mode"),y),e.uniform1i(N(p,"stride"),L),q(p,c),e.uniform1f(N(p,"dt"),a),e.uniform3fv(N(p,"colours[0]"),(y===2?c.inks:c.lights).flat()),e.uniform1i(N(p,"colourCount"),c.lights.length),e.uniform1i(N(p,"chord"),Number(c.chord)),e.uniform1f(N(p,"gain"),c.gain*v),y===0?e.drawArrays(e.LINES,0,2*pt):e.drawArrays(e.POINTS,0,pt/L)};return{trail:()=>z,push:_,reshape(c){i=c,u=i[0]/i[1];const y=z;z=f(i),h(y,z)},step(c,{bursts:y,crackle:L,trail:a},v,R){e.enable(e.SCISSOR_TEST);for(const E of y)E.fresh&&(e.scissor(0,E.slot*De,Ee,De),K(M),K(w));e.useProgram(x),e.bindFramebuffer(e.FRAMEBUFFER,w.frame),e.viewport(0,0,Ee,De*dt),j(x,"drift",0,M.drift),j(x,"vel",1,v),e.uniform1f(N(x,"aspect"),u),e.uniform1f(N(x,"dt"),c);for(const E of y)e.scissor(0,E.slot*De,Ee,De),q(x,E),e.drawArrays(e.TRIANGLES,0,3);e.disable(e.SCISSOR_TEST),[M,w]=[w,M],e.useProgram(p),j(p,"drift",0,M.drift),j(p,"placeNow",1,M.place),j(p,"placeBefore",2,w.place),e.uniform1f(N(p,"aspect"),u),e.uniform1f(N(p,"crackle"),L),d(z,Math.exp(-c/a)),e.enable(e.BLEND),e.viewport(0,0,...i),e.bindFramebuffer(e.FRAMEBUFFER,z.frame),e.useProgram(p),e.blendFunc(e.ONE,e.ONE);for(const E of y)Z(E,0,1,c,(.11/a)**.35);K(_),e.viewport(0,0,...n);for(const E of y)E.age>E.opens&&Z(E,1,4,c);e.bindFramebuffer(e.FRAMEBUFFER,R.frame),e.viewport(0,0,...R.size),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);for(const E of y)E.age>E.opens+.6&&Z(E,2,8,c);e.disable(e.BLEND)}}}const Pe=(e,t)=>({id:e,name:e,range:[0,1],init:t}),ao=[Pe("ink",.8),Pe("clay",0),Pe("smoke",.8),Pe("sparks",.8),Pe("lamps",.6),Pe("lasers",.7)],ie=(e,t,s,f,h)=>({id:e,name:t,range:[s,f],init:h,wander:0}),ga=[ie("thickness","thickness of the streams",.4,2.5,1.2),ie("swirl","swirl",.3,2.5,1.15),ie("burst","burst size",.5,1.8,1),ie("fan","laser fan width",.5,1.6,1),ie("lasting","how long ink lasts",.35,2.5,1.15),ie("soft","softness",0,1,.5),ie("bank","smoke bank",.3,1.8,1),ie("sparkLife","spark life",.5,2.5,1.2),ie("trail","trail, seconds",.03,.5,.25),ie("hall","light on the ink",.2,1.8,1),ie("fogGlow","light in clear air",0,6,1.4),ie("smokeLight","light on smoke",.8,6,2.3),ie("shadow","smoke’s own shadow",3,40,12.5),ie("falloff","how fast lamps fade",.3,2.5,1)],ro=[...tt,...ao,...ga,qo,...Go,...Ho];let We;function ya(e){We=$o(e,ro),Xo(We)}ya(Ce);const ka="1234567890",ba=[...tt.map(e=>e.id),"energy","exposure",...Ko,"kind"],Ea=[...tt.map(e=>e.id),"energy","exposure","ink","smoke","sparks"],no={"how much":["ink","smoke","sparks"],shape:["thickness","swirl","burst","fan"],material:["clay","soft","lasting","bank","sparkLife","trail"],light:["lamps","lasers","hall","fogGlow","smokeLight","shadow","falloff"]},Nt=Object.values(no).flat();function Ma(e,t,s){return Io({name:"particles",knobs:ro,state:()=>We.knobs,panel:ba,choosers:[{id:"kind",name:"fireworks",choices:["every kind",...ze],get:e.kind,set:e.pickKind}],macros:to,atOnce:{address:t,ids:Nt},saved:{address:t,ids:[...tt.map(f=>f.id),...Nt,"exposure"]},folded:Oo("more",no),colorsClosed:!0,knobBank:()=>Ea,moved:s,key:f=>{const h=ka.indexOf(f);return f.length!==1||h<0?!1:(e.open(h),!0)},note:e.note,help:()=>({title:"Particles · ink, smoke and fireworks",first:`1 to 9 and 0 open a firework at the mouse (${ze.join(", ")})`,after:" · a MIDI note opens one too",drag:"drag to stir, click to throw, hold to gather",moves:"M ear meter",knobs:"8 knobs turn the 5 sliders, then ink, smoke and sparks under “more”"})})}function Ra(e,t){const s=Object.assign(document.createElement("button"),{id:"camera"}),f=Object.assign(document.createElement("small"),{id:"camera-note"}),h=(d="")=>{s.textContent=t.on()?"camera: on":d?"camera: not available":"camera",f.textContent=d||"the camera's picture stays here: nothing is recorded, stored or sent"};return s.addEventListener("click",async()=>{s.blur(),t.on()?(t.stop(),h()):h(await t.start())}),addEventListener("pagehide",()=>{t.stop(),h()}),h(),e.querySelector("select").parentElement.after(s,f),h}const ce=["ink","fire","smoke"],Ta=24,Ut=1.6,Aa=8,_a=1.2,Da=e=>Math.min(1,Math.max(0,e)),Bt=(e,t,s,f)=>t+(e-t)*Math.exp(-s/f);function Sa(){let e=0,t=0,s,f=0,h=0,d=0,i=0;const n={ink:1,fire:0,smoke:0};return{call(u){e=ce.indexOf(u),t=0},hold(u){e=ce.indexOf(u),t=-1/0;for(const x of ce)n[x]=x===u?1:0},step(u,{beats:x,build:p,drop:I,energy:S,smoke:M,has:w}){i+=u,t+=Math.min(1,Math.max(0,x-(s??x))),s=x;const z=c=>{e=ce.indexOf(c),t=0};h=Math.max(0,h-u);const _=h>0?0:p;_>.1&&w.smoke?z("smoke"):t>=Ta&&z(ce[(e+1)%ce.length]),I&&(f=Ut,h=Aa,z("fire"));for(let c=0;c<ce.length&&!w[ce[e]];c++)z(ce[(e+1)%ce.length]);f=Math.max(0,f-u);const C=Da((S-.5)*2),N=c=>f>0?c==="ink"?.2:1:0;for(const c of ce)n[c]=Bt(n[c],Math.max(ce[e]===c?1:C,N(c)),u,_a);const j=.45+.25*Math.sin(i*2*Math.PI/11),q=ce[e]==="fire"?.3:0,K=f>0?0:_>.05?_:ce[e]==="smoke"?j:q,Z=M*K;return d=Bt(d,Z,u,Z>d?1.5:1.2),{ink:n.ink,fire:n.fire,smoke:Math.max(n.smoke,.45*n.fire),feed:Math.max(n.ink,n.smoke),bank:d,crowd:C,torn:f/Ut}}}}const te=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 o;
uniform vec2 px;
uniform float aspect;
`,so=`#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,ot=`
uniform sampler2D vel;
uniform float dt;
uniform float share;
vec2 back(vec2 p, float t) { return p - t * share * texture(vel, p).xy / vec2(aspect, 1.0); }
`,La=`${te}${ot}
uniform sampler2D src;
uniform float way;
uniform float keep;
void main() { o = keep * texture(src, back(uv, way * dt)); }`,Fa=`${te}${ot}
uniform sampler2D src;
uniform sampler2D fwd;
uniform sampler2D bwd;
uniform float soft;
uniform float decay;
uniform float drain;
uniform float inky; // how much of the sheet is ink
uniform vec2 focus;
uniform float rise;
void main() {
  vec2 p = back(uv, dt);
  vec2 size = vec2(textureSize(src, 0));
  ivec2 i = ivec2(floor(p * size - 0.5));
  ivec2 top = ivec2(size) - 1;
  vec4 a = texelFetch(src, clamp(i, ivec2(0), top), 0);
  vec4 b = texelFetch(src, clamp(i + ivec2(1, 0), ivec2(0), top), 0);
  vec4 c = texelFetch(src, clamp(i + ivec2(0, 1), ivec2(0), top), 0);
  vec4 d = texelFetch(src, clamp(i + ivec2(1, 1), ivec2(0), top), 0);
  ivec2 here = ivec2(gl_FragCoord.xy);
  vec4 f = texelFetch(fwd, here, 0);
  vec4 v = f + 0.5 * (1.0 - soft) * (texelFetch(src, here, 0) - texelFetch(bwd, here, 0));
  v = clamp(v, min(min(a, b), min(c, d)), max(max(a, b), max(c, d)));
  // smoke also spreads a little
  v = mix(v, 0.25 * (a + b + c + d), 0.35 * soft);
  // all four channels fade by the density's factor, so a colour keeps its hue as it thins
  // away from the subject ink goes sooner, which keeps dark round it; risen smoke thins out under the top
  float away = rise * smoothstep(0.28, 0.75, length((uv - focus) * vec2(aspect * 0.7, 1.0)));
  float left = max(0.0, v.a * decay * (1.0 - 0.012 * away - 0.02 * rise * smoothstep(0.68, 0.98, uv.y)) - drain * (1.0 + 3.0 * away));
  // ink carried to a wall stops there and piles into a ruled line, so it starts to thin further out, and faster
  vec2 wide = vec2(0.03) + 0.07 * inky / vec2(aspect, 1.0);
  vec2 edge = smoothstep(vec2(0.0), wide, uv) * smoothstep(vec2(0.0), wide, 1.0 - uv);
  o = v * (v.a > 1e-5 ? left / v.a : 0.0) * mix(0.97 - 0.05 * inky, 1.0, edge.x * edge.y);
}`,Le=48,io=`
uniform int count;
uniform vec4 line[${Le}];
uniform vec4 form[${Le}]; // radius, spin
uniform vec4 give[${Le}]; // forces: velocity xy, pull; ink: the colour as it is stored
vec2 wide(vec2 p) { return p * vec2(aspect, 1.0); }
float near(vec2 p, vec4 l, out vec2 from) {
  vec2 a = wide(l.xy), b = wide(l.zw), ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
  from = p - (a + ab * t);
  return length(from);
}
`,Ia=`${te}${io}
uniform sampler2D src;
uniform sampler2D dye;
uniform float dt;
uniform float buoyancy;
void main() {
  vec2 v = texture(src, uv).xy;
  for (int i = 0; i < count; i++) {
    vec2 from;
    float d = near(wide(uv), line[i], from);
    float r = form[i].x;
    float g = exp(-pow(d / r, 2.0));
    // spin fades to nothing at the centre, where it has no direction
    vec2 round_ = vec2(-from.y, from.x) / max(d, 1e-4) * min(d / r, 1.0);
    v += dt * g * form[i].y * round_;
    v = mix(v, give[i].xy, g * give[i].z);
  }
  // warm smoke rises
  v.y += dt * buoyancy * min(texture(dye, uv).a, 1.5);
  o = vec4(v, 0.0, 1.0);
}`,Oa=`${te}${io}
uniform sampler2D src;
uniform float grain;
uniform sampler2D flow; // the camera's (camera.ts): w is the outline of what moves
uniform vec3 tint;
uniform float outline; // 0: none
void main() {
  vec4 ink = texture(src, uv);
  for (int i = 0; i < count; i++) {
    vec2 from;
    float d = near(wide(uv), line[i], from);
    float g = exp(-pow(d / form[i].x, 2.0));
    if (g < 0.004) continue;
    // a tear (stir.ts): what is there goes, hue and all
    if (give[i].a < 0.0) {
      ink *= 1.0 + g * give[i].a;
      continue;
    }
    // broken into filaments inside the nozzle, so one splat already has threads in it for the flow to draw out
    vec2 q = wide(uv);
    float streak = 1.0 - grain + grain * sin(q.x * 310.0 + 2.3 * sin(q.y * 170.0)) * sin(q.y * 270.0 + 2.1 * sin(q.x * 130.0));
    float a = g * give[i].a * streak;
    ink = ink * (1.0 - min(g * give[i].a, 0.85)) + vec4(give[i].rgb, 1.0) * a;
  }
  // the outline of what moves takes ink, which then drifts and fades like any other
  if (outline > 0.0) {
    float a = outline * texture(flow, uv).w;
    ink = ink * (1.0 - a) + vec4(tint, 1.0) * a;
  }
  o = min(ink, vec4(8.0)) * (ink.a > 3.0 ? 3.0 / ink.a : 1.0);
}`,Pa=`${te}
uniform sampler2D vel;
void main() {
  float r = texture(vel, uv + vec2(px.x, 0)).y, l = texture(vel, uv - vec2(px.x, 0)).y;
  float t = texture(vel, uv + vec2(0, px.y)).x, b = texture(vel, uv - vec2(0, px.y)).x;
  o = vec4(0.5 * (r - l - t + b), 0.0, 0.0, 1.0);
}`,za=`${te}
uniform sampler2D vel;
uniform sampler2D curl;
uniform float strength;
uniform float dt;
void main() {
  float r = abs(texture(curl, uv + vec2(px.x, 0)).x), l = abs(texture(curl, uv - vec2(px.x, 0)).x);
  float t = abs(texture(curl, uv + vec2(0, px.y)).x), b = abs(texture(curl, uv - vec2(0, px.y)).x);
  float c = texture(curl, uv).x;
  vec2 n = vec2(r - l, t - b);
  n /= length(n) + 1e-5;
  vec2 v = texture(vel, uv).xy + dt * strength * c * vec2(n.y, -n.x);
  o = vec4(clamp(v, -4.0, 4.0), 0.0, 1.0);
}`,Ca=`${te}
uniform sampler2D vel;
void main() {
  vec2 c = texture(vel, uv).xy;
  float r = texture(vel, uv + vec2(px.x, 0)).x, l = texture(vel, uv - vec2(px.x, 0)).x;
  float t = texture(vel, uv + vec2(0, px.y)).y, b = texture(vel, uv - vec2(0, px.y)).y;
  // walls: what is beyond the edge mirrors what is inside, so nothing flows through
  if (uv.x + px.x > 1.0) r = -c.x;
  if (uv.x - px.x < 0.0) l = -c.x;
  if (uv.y + px.y > 1.0) t = -c.y;
  if (uv.y - px.y < 0.0) b = -c.y;
  o = vec4(0.5 * (r - l + t - b), 0.0, 0.0, 1.0);
}`,Na=`${te}
uniform sampler2D p;
uniform sampler2D div;
void main() {
  float s = texture(p, uv + vec2(px.x, 0)).x + texture(p, uv - vec2(px.x, 0)).x
    + texture(p, uv + vec2(0, px.y)).x + texture(p, uv - vec2(0, px.y)).x;
  o = vec4(0.25 * (s - texture(div, uv).x), 0.0, 0.0, 1.0);
}`,Ua=`${te}
uniform sampler2D vel;
uniform sampler2D p;
void main() {
  vec2 g = vec2(
    texture(p, uv + vec2(px.x, 0)).x - texture(p, uv - vec2(px.x, 0)).x,
    texture(p, uv + vec2(0, px.y)).x - texture(p, uv - vec2(0, px.y)).x);
  // and nothing crosses a wall: a flow through it would haul a copy of the edge's ink in as a ruled rectangle
  vec2 open_ = smoothstep(vec2(0.0), 6.0 * px, min(uv, 1.0 - uv));
  o = vec4((texture(vel, uv).xy - 0.5 * g) * open_, 0.0, 1.0);
}`,Ba=`${te}
uniform sampler2D vel;
uniform sampler2D push;
void main() {
  vec3 p = texture(push, uv).xyz;
  vec2 v = texture(vel, uv).xy;
  if (p.z > 0.5) v = mix(v, clamp(p.xy / p.z, -1.0, 1.0) * 0.7, clamp((p.z - 1.0) * 0.025, 0.0, 0.3));
  o = vec4(v, 0.0, 1.0);
}`,$a=`${te}${ot}
uniform sampler2D src;
uniform sampler2D dye;
void main() {
  vec4 was = texture(src, back(uv, 0.35 * dt));
  vec4 wide = 0.25 * (texture(src, uv + px * 1.5) + texture(src, uv - px * 1.5)
    + texture(src, uv + px * vec2(1.5, -1.5)) + texture(src, uv - px * vec2(1.5, -1.5)));
  // mirrored left to right, so that it is not a shadow of the near ink
  o = mix(mix(was, wide, 0.15), texture(dye, vec2(1.0 - uv.x, uv.y)), 0.012);
}`,qa=`${te}${ot}
uniform sampler2D src;
uniform vec2 home0;
uniform vec2 home1;
uniform vec2 home2;
uniform float time;
void main() {
  // (the homes' borders are bent, so that even a fresh one is no ruled line)
  vec2 p = uv + 0.13 * vec2(sin(uv.y * 8.0 + time * 0.3) + 0.6 * sin(uv.y * 19.0 + uv.x * 5.0 - time * 0.2), sin(uv.x * 11.0 - time * 0.23) + 0.6 * sin(uv.x * 23.0 + time * 0.17));
  vec2 wide = vec2(aspect, 1.0);
  vec3 home = exp(-18.0 * vec3(length((p - home0) * wide), length((p - home1) * wide), length((p - home2) * wide)));
  home /= max(dot(home, vec3(1.0)), 1e-6);
  vec3 was = texture(src, back(uv, 1.5 * dt)).rgb;
  vec3 w = dot(was, vec3(1.0)) < 0.5 ? home : mix(was, home, dt / 2.5);
  // carrying blurs: sharpened a little, the grounds stay apart
  // (stronger than this outweighs the pull home, and the borders stick where the flow left them)
  w = pow(max(w, 0.0), vec3(1.0 + 0.15 * dt));
  o = vec4(w / max(dot(w, vec3(1.0)), 1e-6), 1.0);
}`,Ga=`${te}
uniform sampler2D front;
uniform sampler2D mid;
uniform sampler2D rear;
float soft_(sampler2D t) {
  vec2 q = px * 0.75;
  return 0.25 * (texture(t, uv + q).a + texture(t, uv - q).a
    + texture(t, uv + vec2(q.x, -q.y)).a + texture(t, uv - vec2(q.x, -q.y)).a);
}
void main() { o = vec4(soft_(front), soft_(mid), soft_(rear), 1.0); }`,Ha=`${te}
uniform sampler2D density;
uniform vec3 lamp; // uv, depth (0 front, 1 back)
uniform float shadow; // how much the smoke takes of the light
void main() {
  vec2 step_ = (lamp.xy - uv) / 32.0;
  float len = length(step_ * vec2(aspect, 1.0));
  vec2 p = uv + 0.5 * step_;
  vec3 sum = vec3(0.0);
  // (the compiler unrolls it, so its count is time at the page's start)
  for (int i = 0; i < 32; i++) {
    // near, middle, far: the mid sheet is the near bank (SMOKE)
    vec3 d = min(textureLod(density, p, 0.0).grb, vec3(1.5));
    float t = (float(i) + 0.5) / 32.0;
    vec3 z = mix(vec3(0.0, 0.5, 1.0), vec3(lamp.z), t);
    vec3 atNear = max(vec3(0.0), 1.0 - 2.0 * z), atFar = max(vec3(0.0), 2.0 * z - 1.0);
    sum += (d.r * atNear + d.g * (1.0 - atNear - atFar) + d.b * atFar) * len;
    p += step_;
  }
  o = vec4(exp(-sum * shadow), 1.0);
}`,co=`
uniform vec2 drift;
uniform float time;
vec4 nearBank(sampler2D t, vec2 at) {
  vec2 p = vec2((at.x - 0.5) * 0.55 + 0.045 * time, at.y * 0.62) + 1.8 * drift;
  float a = sin(3.14159265 * fract(p.x));
  return mix(texture(t, vec2(fract(p.x + 0.5), p.y)), texture(t, vec2(fract(p.x), p.y)), a * a);
}
`,lo=`
vec3 linearOf(float L, vec2 ab) {
  float l = L + 0.3963377774 * ab.x + 0.2158037573 * ab.y;
  float m = L - 0.1055613458 * ab.x - 0.0638541728 * ab.y;
  float s = L - 0.0894841775 * ab.x - 1.2914855480 * ab.y;
  vec3 c = vec3(l * l * l, m * m * m, s * s * s);
  return max(vec3(0.0), mat3(4.0767416621, -1.2684380046, -0.0041960863, -3.3077115913, 2.6097574011, -0.7034186147,
    0.2309699292, -0.3413193965, 1.7076144853) * c);
}
// lit: 0 thin and dim, 1 full. A dim orange or yellow is brown, so as it dims a warm hue turns to red.
vec3 hueOf(vec4 ink, float L, float lit) {
  if (ink.a < 1e-4) return vec3(0.0);
  vec2 ab = ink.xy / ink.a;
  float h = atan(ab.y, ab.x);
  float warm = smoothstep(0.55, 0.9, h) * smoothstep(2.1, 1.7, h);
  h = mix(h, 0.45, warm * (1.0 - smoothstep(0.3, 1.0, lit)));
  // and what stays orange or yellow is lifted to gold
  L += 0.08 * warm * step(0.6, L);
  // yellow is only yellow when bright: dim it is olive
  float yellow = (h - 1.8) / 0.4;
  L += 0.12 * exp(-yellow * yellow) * lit;
  float C = ink.z / ink.a;
  return linearOf(L, C * vec2(cos(h), sin(h)));
}
float cover(float d) { return 1.0 - exp(-4.5 * d * d / (d + 0.1)); }
`,Xa=`${te}${lo}
uniform sampler2D front;
void main() {
  vec4 ink = 0.25 * (texture(front, uv + px * 0.25) + texture(front, uv - px * 0.25)
    + texture(front, uv + px * vec2(0.25, -0.25)) + texture(front, uv - px * vec2(0.25, -0.25)));
  o = vec4(hueOf(ink, 0.75, 1.0) * smoothstep(0.25, 1.4, ink.a), 1.0);
}`,Ka=`${te}
uniform sampler2D sparks;
void main() {
  vec3 sum = vec3(0.0);
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) sum += texture(sparks, uv + px * (vec2(x, y) * 0.5 - 0.25)).rgb;
  o = vec4(min(sum * 0.25, vec3(3.0)), 1.0);
}`,Wa=`${te}
uniform sampler2D src;
uniform vec2 way;
void main() {
  vec3 sum = texture(src, uv).rgb * 0.2270;
  sum += (texture(src, uv + way * px * 1.385).rgb + texture(src, uv - way * px * 1.385).rgb) * 0.3162;
  sum += (texture(src, uv + way * px * 3.231).rgb + texture(src, uv - way * px * 3.231).rgb) * 0.0703;
  o = vec4(sum, 1.0);
}`,yt=`
uniform vec4 rings[4]; // a bell's ring through the smoke: centre uv, radius (frame heights), strength
vec2 bent(out float rung) {
  rung = 0.0;
  vec2 at = uv;
  for (int i = 0; i < 4; i++) {
    if (rings[i].w <= 0.0) continue;
    vec2 from = (uv - rings[i].xy) * vec2(aspect, 1.0);
    float r = length(from), d = (r - rings[i].z) / 0.07;
    float g = exp(-d * d) * rings[i].w;
    at += from / max(r, 1e-4) / vec2(aspect, 1.0) * g * sin(d * 5.0) * 0.022;
    rung += g * max(0.0, cos(d * 5.0));
  }
  return at;
}
`,ja=`${te}${lo}${yt}
uniform sampler2D front;
uniform sampler2D mid;
uniform sampler2D rear;
uniform sampler2D density;
uniform sampler2D light0;
uniform sampler2D glow;
uniform vec3 lamp0;
uniform vec3 lamp1;
uniform vec3 lamp2;
uniform vec3 laser0;
uniform vec3 laser1;
uniform vec3 laser2;
uniform vec3 pale;
uniform vec3 mats; // how much of ink, clay and smoke
uniform vec2 drift;
uniform vec2 grid; // the front sheet's texel
uniform float hall; // 1: two pools in dusk; less: darker; more: the whole room lit

// an ink's colour as deep as ink is: a pale palette gives its hues here, not its paleness
vec3 deepOf(vec4 ink, float L, float lit) {
  return hueOf(vec4(ink.xy, max(1.5 * ink.z, 0.2 * ink.a), ink.a), L, lit);
}

// what a wet surface leaning as n mirrors of the lamp at p: a point, so it shows only where the lean is just so
float glint(vec3 n, vec2 p) {
  vec2 to = normalize((p - uv) * vec2(aspect, 1.0));
  return pow(max(dot(reflect(vec3(0.0, 0.0, -1.0), n), normalize(vec3(to, 0.7))), 0.0), 140.0);
}

void main() {
  float rung;
  vec2 at = bent(rung);
  vec2 u0 = at + 0.35 * drift;
  vec2 u1 = (at - 0.5) * 0.94 + 0.5 - 0.6 * drift;
  // four samples, as the front sheet is finer than the screen
  vec4 f = 0.25 * (texture(front, u0 + grid * 0.35) + texture(front, u0 - grid * 0.35)
    + texture(front, u0 + grid * vec2(0.35, -0.35)) + texture(front, u0 - grid * vec2(0.35, -0.35)));
  vec4 m = texture(mid, u1);
  vec4 b = texture(rear, (at - 0.5) * 0.9 + 0.5 - 1.4 * drift);
  vec3 t0 = texture(light0, uv).rgb;
  vec2 slope = vec2(
    texture(front, u0 + vec2(px.x * 2.0, 0)).a - texture(front, u0 - vec2(px.x * 2.0, 0)).a,
    texture(front, u0 + vec2(0, px.y * 2.0)).a - texture(front, u0 - vec2(0, px.y * 2.0)).a);
  vec2 q = vec2(4.0) / vec2(textureSize(density, 0));
  float here = texture(density, u0).r;
  vec4 round_ = vec4(texture(density, u0 + vec2(q.x, 0)).r, texture(density, u0 - vec2(q.x, 0)).r,
    texture(density, u0 + vec2(0, q.y)).r, texture(density, u0 - vec2(0, q.y)).r);
  vec2 broad = vec2(round_.x - round_.y, round_.z - round_.w);
  float spread = length((uv - lamp0.xy) * vec2(aspect, 1.0));
  vec3 room = vec3(0.0015, 0.002, 0.004) + pale * exp(-spread * 1.7) * t0.g * t0.g;
  room *= hall * hall * hall;
  // past the middle the hall itself comes up out of the dark
  room += pale * 0.3 * max(hall - 1.0, 0.0);

  vec3 c = vec3(0.0);
  if (mats.x > 0.0) {
    // the surface's lean, from the broad height and the fine one; the glints' also from the grain of the sheet itself
    vec3 n = normalize(vec3(-(broad * 3.0 + slope * 2.6), 0.36));
    vec2 fine = vec2(
      texture(front, u0 + vec2(grid.x * 1.5, 0)).a - texture(front, u0 - vec2(grid.x * 1.5, 0)).a,
      texture(front, u0 + vec2(0, grid.y * 1.5)).a - texture(front, u0 - vec2(0, grid.y * 1.5)).a);
    vec3 wet = normalize(vec3(-(broad * 2.2 + slope * 2.0 + fine * 6.0), 0.5));
    float diffuse = max(dot(n, normalize(vec3(-0.6, 0.55, 0.45))), 0.0);
    // a fold: lower than what is a little way round it
    vec4 wide = vec4(texture(density, u0 + q * 3.5).r, texture(density, u0 - q * 3.5).r,
      texture(density, u0 + q * vec2(3.5, -3.5)).r, texture(density, u0 - q * vec2(3.5, -3.5)).r);
    float fold = clamp((dot(wide, vec4(0.25)) - here) * 6.0 + (dot(round_, vec4(0.25)) - here) * 18.0, 0.0, 1.0);
    // the light: two pools, and dusk between them, so no two places are lit alike
    float pool = exp(-2.6 * length((uv - vec2(0.68, 0.62)) * vec2(aspect, 1.0)))
      + 0.8 * exp(-3.0 * length((uv - vec2(0.2, 0.3)) * vec2(aspect, 1.0)));
    pool = mix(pool * min(hall, 1.0), 1.2, max(hall - 1.0, 0.0));
    vec3 ink = room * 0.012 + deepOf(b, 0.5, 0.8) * (1.0 - exp(-4.0 * b.a)) * (0.002 + 0.04 * pool);
    ink = mix(ink, deepOf(m, 0.52, 1.0) * (0.006 + 0.17 * pool) * diffuse, smoothstep(0.1, 0.6, m.a) * 0.85);
    vec3 body = deepOf(f, 0.6, 1.0) * (0.008 + 1.05 * diffuse * diffuse * diffuse) * (0.55 + 0.9 * pool)
      * (1.0 - 0.97 * fold);
    // the glints, in the lasers' and lamps' colours, on the ridges; and a small white one of the room's window
    vec3 spark = laser0 * glint(wet, lamp0.xy) + laser1 * glint(wet, lamp1.xy) + laser2 * glint(wet, lamp2.xy)
      + vec3(0.8, 0.85, 1.0) * 0.6 * pow(max(dot(wet, normalize(vec3(-0.3, 0.35, 0.9))), 0.0), 220.0);
    body += spark * 3.2 * (1.0 - fold) * smoothstep(0.2, 0.5, f.a);
    // light through the thin edge alone
    float thin = smoothstep(0.17, 0.3, f.a) * (1.0 - smoothstep(0.3, 0.62, f.a));
    body += deepOf(f, 0.72, 1.0) * thin * (0.25 + 1.3 * pool);
    ink = mix(ink, body, smoothstep(0.17, 0.44, f.a));
    c += mats.x * (ink * mix(0.35, 1.0, min(hall, 1.0)) + texture(glow, u0).rgb * 0.08);
  }
  if (mats.y > 0.0) {
    // (the sheet behind gives its hue only where the front one is thin: two hues summed give a third, in fringes)
    vec4 both = f + m * (1.0 - smoothstep(0.0, 0.35, f.a));
    float d = both.a;
    float blur = here + texture(density, u0).g;
    vec2 toLamp = normalize((lamp0.xy - uv) * vec2(aspect, 1.0));
    // (no body where there is no pigment to colour it, or it is a black hole)
    float thick = (1.0 - exp(-1.8 * mix(d, blur, 0.65))) * smoothstep(0.0, 0.08, d);
    float side = clamp(0.45 - dot(broad, toLamp) * 5.0 - dot(slope, toLamp) * 0.5, 0.0, 1.0);
    float shade = (0.2 + 0.8 * t0.r) * (0.3 + 1.5 * side);
    vec3 tint = hueOf(both, 0.78, clamp(d + blur, 0.0, 1.0));
    // wet: a small hard shine where the surface turns to the lamp, and the light from behind through its thin edge
    vec3 n = normalize(vec3(-(broad * 3.0 + slope), 0.4));
    float shine = pow(max(dot(n, normalize(vec3(toLamp * 0.8, 1.4))), 0.0), 60.0);
    vec3 clay = mix(tint, vec3(dot(tint, vec3(0.33))), 0.2) * (0.08 + 1.2 * shade)
      + pale * shade * shade * 1.9 + hueOf(both, 0.42, 1.0) * 0.14 * (1.0 - t0.r)
      + vec3(0.7) * shine * thick + tint * thick * (1.0 - thick) * 0.6;
    vec3 farClay = hueOf(b, 0.65, 0.8) * (0.1 + 0.6 * t0.g * t0.g);
    c += mats.y * mix(mix(room, farClay, (1.0 - exp(-4.0 * b.a)) * 0.7), clay, thick);
  }
  o = vec4(c, 0.0);
}`,Va=`${te}${yt}${co}
uniform sampler2D front;
uniform sampler2D mid;
uniform sampler2D rear;
uniform sampler2D density;
uniform sampler2D area;
uniform float fogGlow;
uniform float smokeLight;
uniform float falloff;
uniform sampler2D light0;
uniform sampler2D light1;
uniform sampler2D light2;
uniform sampler2D halo;
uniform vec3 lamp0;
uniform vec3 lamp1;
uniform vec3 lamp2;
uniform vec3 color0;
uniform vec3 color1;
uniform vec3 color2;
uniform vec3 mats; // how much of ink, clay and smoke
uniform vec4 lasers[12]; // where each starts (uv), its angle, its strength
uniform float laserAmount;
uniform vec3 laser0;
uniform vec3 laser1;
uniform vec3 laser2;
uniform vec4 sheet; // a flat sheet of light: its source (uv), angle, strength
uniform vec4 tunnel; // rings running out: centre uv, how far along, strength
uniform vec2 focus;
uniform vec2 grid; // the front sheet's texel
uniform float fire; // how much the fireworks have the picture

// a laser's light at d frame heights from its line: a core that goes white, and a soft halo of its colour
vec3 beamAt(float d, vec3 colour) {
  float core = exp(-d * d / 0.000004);
  return (mix(colour, vec3(1.0), 0.5 * core) * 7.0 * core + colour * 1.6 * exp(-abs(d) / 0.014));
}

// a lamp's beam: a cone towards the middle of the frame, broken into shafts of uneven width and strength
float beam(vec3 lamp, out float near_) {
  vec2 from = (uv - lamp.xy) * vec2(aspect, 1.0);
  vec2 to = normalize((vec2(0.5, 0.45) - lamp.xy) * vec2(aspect, 1.0));
  float r = length(from);
  float along = dot(from / r, to);
  float a = atan(from.y, from.x) + lamp.x * 7.0 + lamp.y * 3.0;
  // (whole numbers of waves round the lamp, else there is a seam where the angle wraps)
  float n = 0.5 + 0.24 * sin(a * 9.0 + time * 0.17) + 0.18 * sin(a * 22.0 - time * 0.11 + 2.0 * sin(a * 4.0))
    + 0.12 * sin(a * 43.0 + time * 0.07);
  near_ = exp(-r * 1.3 * falloff);
  // wide and only a little streaked: a haze that brightens towards its lamp, never a ruled ray
  return smoothstep(0.55, 1.0, along) * (0.72 + 0.35 * smoothstep(0.1, 1.0, n)) * exp(-r * 0.9 * falloff);
}

void main() {
  float rung;
  vec2 at = bent(rung);
  // three banks at three distances: as the eye drifts they move apart
  vec2 uMid = (at - 0.5) * 0.93 + 0.5 + 0.4 * drift;
  vec2 uFar = (at - 0.5) * 0.9 + 0.5 - 1.2 * drift;
  vec4 f = 0.25 * (texture(front, uMid + grid * 0.35) + texture(front, uMid - grid * 0.35)
    + texture(front, uMid + grid * vec2(0.35, -0.35)) + texture(front, uMid - grid * vec2(0.35, -0.35)));
  vec3 t0 = texture(light0, uv).rgb, t1 = texture(light1, uv).rgb, t2 = texture(light2, uv).rgb;
  float near0, near1, near2;
  float beam0 = beam(lamp0, near0), beam1 = beam(lamp1, near1), beam2 = beam(lamp2, near2);
  vec3 glowing = vec3(near0, near1, near2);

  // the colour of the lamp whose ground this is, taken over a width: where two meet they pass softly into each other.
  // A sample off to a side fades out before it reaches the border: held at the border's texel it drew a faint straight
  // edge through the smoke, that far in from the frame.
  vec3 ground = vec3(0.0);
  for (int i = 0; i < 9; i++) {
    vec2 off = vec2(float(i % 3 - 1), float(i / 3 - 1)) * vec2(0.075, 0.1);
    vec2 p = at + off;
    vec2 inside = mix(smoothstep(vec2(0.0), vec2(0.05), min(p, 1.0 - p)), vec2(1.0), vec2(equal(off, vec2(0.0))));
    ground += inside.x * inside.y * texture(area, p).rgb;
  }
  // (a little toward the strongest, or three hues wash each other pale)
  ground *= ground * ground;
  ground /= max(dot(ground, vec3(1.0)), 1e-6);
  vec3 hued = ground.r * color0 + ground.g * color1 + ground.b * color2;

  vec2 toLamp = normalize((lamp0.xy - uv) * vec2(aspect, 1.0)) / vec2(aspect, 1.0);
  // soft edges from the blurred density, fine wisps from the sheet itself
  // soft: mostly from the blurred picture, which drawn this large has no hard edge left
  float nearD = 0.15 * nearBank(mid, at).a + 0.85 * nearBank(density, at).g;
  float midD = mix(f.a, texture(density, uMid).r, 0.4);
  float farD = max(texture(rear, uFar).a, texture(density, uFar).b);
  // each bank throws its shadow on the one behind it, away from the lamp
  float onMid = nearBank(density, at + 0.1 * toLamp).g;
  float onFar = texture(density, uMid + 0.11 * toLamp).r;

  // the far bank: small, dim and hazed
  vec3 smoke = vec3(0.0012, 0.0016, 0.003);
  vec3 farLit = hued * (0.06 + dot(t0.bbb * glowing, vec3(0.3))) * smokeLight * 0.55;
  smoke = mix(smoke, farLit * (1.0 - 0.85 * smoothstep(0.05, 0.6, onFar)), 1.0 - exp(-3.0 * farD));
  smoke += hued * (beam0 * t0.g * 0.11 + beam1 * t1.g * 0.09 + beam2 * t2.g * 0.07) * fogGlow * 0.7;

  // the middle bank: lit from its lamps, the side of each billow towards them bright, the far side deep
  vec2 q = vec2(10.0) / vec2(textureSize(density, 0));
  vec2 broad = vec2(
    texture(density, uMid + vec2(q.x, 0)).r - texture(density, uMid - vec2(q.x, 0)).r,
    texture(density, uMid + vec2(0, q.y)).r - texture(density, uMid - vec2(0, q.y)).r);
  float side = clamp(0.42 - dot(broad, normalize((lamp0.xy - uv) * vec2(aspect, 1.0))) * 2.6, 0.0, 1.0);
  float midAlpha = 1.0 - exp(-midD * midD / (midD + 0.12) * 1.8);
  vec3 reach = hued * (0.1 + t0.g * near0 * 2.6 + t1.g * near1 * 2.3 + t2.g * near2 * 2.0);
  vec3 body = reach * smokeLight * (0.18 + 1.7 * side * side) + 0.004;
  // the light behind comes through where it is thin
  body += hued * midAlpha * (1.0 - midAlpha) * (0.2 + 1.3 * max(near1, near2));
  body *= 1.0 - 0.8 * smoothstep(0.08, 0.7, onMid);
  smoke = mix(smoke, body, midAlpha);

  // lasers are in the middle bank: bright where they cross thick smoke, faint in clear air, and they light what they hit
  float wisp = min(f.a, 1.0);
  float thick = smoothstep(0.18, 0.85, midD);
  float catches = (0.06 + 0.7 * fire + thick * (0.35 + 2.4 * wisp * wisp)) * min(mats.z + 0.4 * mats.y, 1.0) * laserAmount;
  vec3 beams = vec3(0.0), spill = vec3(0.0);
  if (catches > 0.0) {
    // (picked by weights: branches, or an array looked up by the beam, make the page's start wait far longer for the compiler)
    mat3 laserColours = mat3(laser0, laser1, laser2);
    for (int i = 0; i < 12; i++) {
      if (lasers[i].w <= 0.0) continue;
      vec2 from = (uv - lasers[i].xy) * vec2(aspect, 1.0);
      vec2 way = vec2(cos(lasers[i].z), sin(lasers[i].z));
      float along = dot(from, way);
      if (along <= 0.0) continue;
      float d = from.x * way.y - from.y * way.x;
      vec3 colour = laserColours * vec3(equal(ivec3((i / 2) % 3), ivec3(0, 1, 2)));
      float strength = lasers[i].w * exp(-along * 0.25) * smoothstep(0.0, 0.06, along);
      beams += beamAt(d, colour) * catches * strength;
      spill += colour * exp(-abs(d) / 0.07) * strength;
    }
    if (sheet.w > 0.0) {
      vec2 from = (uv - sheet.xy) * vec2(aspect, 1.0);
      float r = length(from), off = abs(atan(from.y, from.x) - sheet.z);
      // the plane itself shows the cross-section of whatever it slices, in bands of the three colours, between two
      // bright edges with a third line down its middle
      float inside = 1.0 - smoothstep(0.15, 0.17, off);
      float tipped = (atan(from.y, from.x) - sheet.z) / 0.16;
      // rays in the plane, as a fan has its beams
      float ray = pow(0.5 + 0.5 * cos(tipped * 18.85), 12.0);
      float fill = inside * (0.3 + 1.6 * wisp * wisp + 1.5 * ray);
      vec3 band = mix(mix(laser0, laser1, smoothstep(-0.5, -0.2, tipped)), laser2, smoothstep(0.2, 0.5, tipped));
      // (its own floor of haze, or it breaks up where the smoke is thin)
      float held = max(catches, 0.3 * laserAmount * smoothstep(0.02, 0.1, midD));
      // the rest of the smoke steps back, or the plane is lost in it
      smoke *= 1.0 - 0.5 * sheet.w * laserAmount * (1.0 - inside) * step(0.0, from.x);
      beams += (band * fill * 1.7 + beamAt((off - 0.165) * r, laser1) 
        + beamAt((atan(from.y, from.x) - sheet.z) * r, laser2) * 0.7) * held * sheet.w * step(0.0, from.x);
    }
    if (tunnel.w > 0.0) {
      float r = length((uv - tunnel.xy) * vec2(aspect, 1.0));
      for (int k = 0; k < 3; k++) {
        float out_ = fract(tunnel.z + float(k) / 3.0);
        beams += beamAt(r - 0.07 - 0.6 * out_, k == 1 ? laser1 : laser0) * catches * tunnel.w * smoothstep(0.0, 0.1, out_) * (1.0 - 0.7 * out_);
      }
    }
  }
  smoke += beams + spill * thick * laserAmount * (0.25 + 0.6 * wisp);
  // the sparks' light in the smoke
  smoke += texture(halo, at).rgb * min(midD, 1.5) * 6.0;

  // the near bank, over all of it: dark in its thick, its edge lit from behind by the lamps and the lasers it hides
  // (under the fireworks it is thin, or it takes their light)
  float nearAlpha = smoothstep(0.02, 0.45, nearD) * (1.0 - 0.6 * fire);
  float edge = nearAlpha * (1.0 - smoothstep(0.1, 0.9, nearD));
  vec3 nearBody = hued * (0.01 + edge * (0.12 + 0.7 * max(near0, max(near1, near2))) + 0.16 * t0.r * near0 * (1.0 - nearAlpha * 0.6))
    + spill * laserAmount * (0.02 + 0.3 * edge);
  smoke = mix(smoke, nearBody, nearAlpha);

  float away = smoothstep(0.3, 0.85, length((uv - focus) * vec2(aspect * 0.7, 1.0)));
  // over the ink: what is behind the near bank is hidden
  o = vec4(mats.z * smoke * (1.0 - 0.18 * away) * (1.0 + 0.6 * fire), mats.z * nearAlpha);
}`,Ya=`${te}${Wo}${yt}${co}
uniform sampler2D picture; // INKS and SMOKE
uniform sampler2D density;
uniform sampler2D sparks;
uniform sampler2D halo;
uniform float sparkAmount;
uniform vec3 mats;
uniform vec3 lamp0;
uniform vec3 color0;
uniform vec3 color1;
uniform float bank; // how thick the smoke has gathered
uniform float flash;
uniform float bright; // the brightness knob, 1 where it starts

void main() {
  float rung;
  vec2 at = bent(rung);
  vec3 c = texture(picture, uv).rgb;
  // the sparks: their strokes, the haze round them, and what they light in whatever ink is there
  vec3 glare = texture(halo, at).rgb;
  float body = texture(density, at).r + texture(density, at).g;
  c += glare * min(body, 1.5) * 0.9 * max(mats.x, mats.y);
  // the near bank hides what is behind it, sparks too: they light it instead
  float veil = exp(-2.2 * bank * mats.z * nearBank(density, at).g);
  c += sparkAmount * (texture(sparks, uv).rgb * veil + glare * 0.55);
  c *= 1.0 + rung * 0.9;
  c += rung * 0.01 * color1;
  c += flash * 0.12 * color0 * exp(-1.3 * length((uv - lamp0.xy) * vec2(aspect, 1.0)));
  vec2 v = uv - 0.5;
  c *= 1.0 - 0.55 * dot(v, v);
  // shoulder on the brightest channel, so a bright colour keeps its hue
  c *= bright;
  float top = max(c.r, max(c.g, c.b));
  c *= top > 0.7 ? (0.7 + 0.3 * (1.0 - exp(-(top - 0.7) / 0.3))) / top : 1.0;
  c = pow(warmDark(c), vec3(1.0 / 2.2));
  c += (fract(sin(dot(gl_FragCoord.xy + time, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`,Za=Object.freeze(Object.defineProperty({__proto__:null,ADVECT:La,AREA:qa,BLUR:Wa,CONFINE:za,CORRECT:Fa,CURL:Pa,DENSITY:Ga,DIVERGENCE:Ca,FAR:$a,FORCE:Ia,GLOW:Xa,GRADIENT:Ua,HALO:Ka,INK:Oa,INKS:ja,LIGHT:Ha,PRESSURE:Na,PUSH:Ba,SHOW:Ya,SMOKE:Va,SPLATS:Le,VERTEX:so},Symbol.toStringTag,{value:"Module"})),ke=[480,270],$e=[384,216],Ja=60,Qa=1.5;function er(e){const t=e.getContext("webgl2",{...So,alpha:!1,depth:!1});if(!t||!t.getExtension("EXT_color_buffer_float"))throw new Error("WebGL2 with float targets is needed");const s=(l,r)=>{const k=t.createShader(l);return t.shaderSource(k,r),t.compileShader(k),k},f=s(t.VERTEX_SHADER,so),h=(l,r)=>{const k=t.createProgram();return t.attachShader(k,l),t.attachShader(k,s(t.FRAGMENT_SHADER,r)),t.linkProgram(k),k},d=(l,r)=>{if(t.getProgramParameter(r,t.LINK_STATUS))return r;const k=t.getAttachedShaders(r).map(D=>t.getShaderInfoLog(D));throw new Error(`${l}: ${t.getProgramInfoLog(r)} ${k.join(" ")}`)},i=["ADVECT","CORRECT","FORCE","INK","CURL","CONFINE","DIVERGENCE","PRESSURE","GRADIENT","PUSH","FAR","AREA","DENSITY","LIGHT","GLOW","BLUR","HALO","INKS","SMOKE","SHOW"],n=Object.fromEntries(i.map(l=>[l,h(f,Za[l])])),u=Object.entries(n),x=(l,r,k)=>{const D=h(typeof l=="string"?s(t.VERTEX_SHADER,l):l,r);return u.push([k,D]),D},p=([l,r],k=t.RGBA16F)=>{const D=t.createTexture();t.bindTexture(t.TEXTURE_2D,D),t.texStorage2D(t.TEXTURE_2D,1,k,l,r);for(const J of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,J,t.LINEAR);for(const J of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,J,t.CLAMP_TO_EDGE);const A=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,A),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0),{texture:D,frame:A,size:[l,r]}},I=(l,r)=>{const k={now:p(l,r),next:p(l,r),swap(){[k.now,k.next]=[k.next,k.now]}};return k},S=({texture:l,frame:r})=>{t.deleteTexture(l),t.deleteFramebuffer(r)},M=(l,r)=>{t.bindFramebuffer(t.READ_FRAMEBUFFER,l.frame),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,r.frame),t.blitFramebuffer(0,0,...l.size,0,0,...r.size,t.COLOR_BUFFER_BIT,t.LINEAR),S(l)};let w=[e.width,e.height],z=w[0]/w[1];const _=I($e),C=I($e),N=p($e),j=p($e),q=()=>[[w.map(l=>Math.round(l*Qa)),1],[w.map(l=>Math.round(l/2)),.85]].map(([l,r])=>({dye:I(l),fwd:p(l),bwd:p(l),share:r}));let K=q();const Z=I(ke),c=I(ke),y=p(ke),L=[p(ke),p(ke),p(ke)],a=I(ke),v=I(ke);let R=p(w);const E=(l,r)=>{t.enable(t.BLEND),t.blendFunc(t.ZERO,t.CONSTANT_ALPHA),t.blendColor(0,0,0,r),t.bindFramebuffer(t.FRAMEBUFFER,l.frame),t.viewport(0,0,...l.size),t.useProgram(n.CURL),t.drawArrays(t.TRIANGLES,0,3),t.disable(t.BLEND)},O=wa({gl:t,link:x,vertex:f,target:p,carry:M,ease:E},w,$e);for(const[l,r]of u)d(l,r);const H=new Map,g=(l,r)=>{const k=`${i.find(D=>n[D]===l)}.${r}`;return H.has(k)||H.set(k,t.getUniformLocation(l,r)),H.get(k)},m=(l,r,k)=>{const D=n[l];t.useProgram(D);const A=r?r.size:w;t.bindFramebuffer(t.FRAMEBUFFER,r?r.frame:null),t.viewport(0,0,...A),t.uniform2f(g(D,"px"),1/A[0],1/A[1]),t.uniform1f(g(D,"aspect"),z);let J=0;for(const[fe,W]of Object.entries(k))if(typeof W=="number")t.uniform1f(g(D,fe),W);else if("texture"in W)t.activeTexture(t.TEXTURE0+J),t.bindTexture(t.TEXTURE_2D,W.texture),t.uniform1i(g(D,fe),J++);else if("splats"in W){if(t.uniform1i(g(D,"count"),W.splats.length),!W.splats.length)continue;t.uniform4fv(g(D,"line[0]"),W.splats.flatMap(U=>U.line)),t.uniform4fv(g(D,"form[0]"),W.splats.flatMap(U=>U.form)),t.uniform4fv(g(D,"give[0]"),W.splats.flatMap(U=>U.give))}else W.length>4?t.uniform4fv(g(D,`${fe}[0]`),W):t[`uniform${W.length}fv`](g(D,fe),W);t.drawArrays(t.TRIANGLES,0,3)};return{gl:t,aspect:()=>z,kit:{gl:t,add:l=>{for(const[r,k]of Object.entries(l))i.push(r),n[r]=d(r,h(f,k))},pass:m,target:p,pair:I,drop:S,aspect:()=>z},reshape(){w=[e.width,e.height],z=w[0]/w[1];const l=K;K=q(),l.forEach(({dye:r,fwd:k,bwd:D},A)=>{M(r.now,K[A].dye.now);for(const J of[r.next,k,D])S(J)}),O.reshape(w),S(R),R=p(w)},step(l,r){m("ADVECT",_.next,{vel:_.now,src:_.now,dt:l,way:1,share:1,keep:Math.exp(-l*r.drag)}),_.swap(),m("FORCE",_.next,{src:_.now,dye:K[0].dye.now,dt:l,buoyancy:r.buoyancy,forces:{splats:r.forces}}),_.swap(),r.camera&&(m("BODY",_.next,{vel:_.now,flow:r.camera.flow}),_.swap()),m("PUSH",_.next,{vel:_.now,push:O.push}),_.swap(),m("CURL",N,{vel:_.now}),m("CONFINE",_.next,{vel:_.now,curl:N,strength:r.vorticity,dt:l}),_.swap(),m("DIVERGENCE",j,{vel:_.now}),E(C.now,.8);for(let k=0;k<Ja;k++)m("PRESSURE",C.next,{p:C.now,div:j}),C.swap();m("GRADIENT",_.next,{vel:_.now,p:C.now}),_.swap(),K.forEach((k,D)=>{const{dye:A,fwd:J,bwd:fe,share:W}=k,U={vel:_.now,src:A.now,dt:l,share:W};m("ADVECT",J,{...U,way:1,keep:1}),m("ADVECT",fe,{...U,src:J,way:-1,keep:1}),m("CORRECT",A.next,{...U,fwd:J,bwd:fe,soft:r.soft,decay:Math.exp(-l*r.decay),drain:l*r.drain,inky:r.inky,focus:r.look.focus,rise:r.rise}),A.swap();const we=D===0&&r.camera?.fresh;m("INK",A.next,{src:A.now,inks:{splats:r.sheets[D]},grain:r.grain,...we?{flow:r.camera.flow,tint:r.camera.colour,outline:.012}:{flow:A.now,outline:0}}),A.swap()}),O.step(l,r.show,_.now,K[0].dye.now),m("FAR",Z.next,{vel:_.now,src:Z.now,dye:K[0].dye.now,dt:l,share:1}),Z.swap(),m("AREA",c.next,{vel:_.now,src:c.now,dt:l,share:1,home0:r.look.home0,home1:r.look.home1,home2:r.look.home2,time:r.look.time}),c.swap()},draw(l){const[r,k]=K.map(U=>U.dye.now),D=Z.now;m("DENSITY",y,{front:r,mid:k,rear:D}),L.forEach((U,we)=>m("LIGHT",U,{density:y,lamp:l[`lamp${we}`],shadow:l.shadow})),m("GLOW",a.now,{front:r});for(const U of[[1,0],[0,1],[2,0],[0,2]])m("BLUR",a.next,{src:a.now,way:U}),a.swap();m("HALO",v.now,{sparks:O.trail()});for(const U of[[1,0],[0,1],[2,0],[0,2],[4,0],[0,4]])m("BLUR",v.next,{src:v.now,way:U}),v.swap();const A={sparks:O.trail(),halo:v.now,front:r,mid:k,rear:D,density:y,area:c.now,light0:L[0],light1:L[1],light2:L[2],glow:a.now,grid:[1/r.size[0],1/r.size[1]],...l},[J,fe,W]=l.mats;t.bindFramebuffer(t.FRAMEBUFFER,R.frame),t.clear(t.COLOR_BUFFER_BIT),(J>.002||fe>.002)&&m("INKS",R,A),W>.002&&(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),m("SMOKE",R,A),t.disable(t.BLEND)),m("SHOW",null,{...A,picture:R})}}}const tr=.02,$t=.3,or=1.5;function ar(e){const t=new Map;let s=[],f=!1;const h=n=>{const u=e.getBoundingClientRect();return[(n.clientX-u.left)/u.width,1-(n.clientY-u.top)/u.height]},d=n=>{const u=h(n);let x=t.get(n.pointerId);return x||(x={id:n.pointerId,at:u,from:u,start:u,down:!1,age:0,strayed:!1},t.set(n.pointerId,x)),x.at=u,Math.hypot(u[0]-x.start[0],u[1]-x.start[1])>tr&&(x.strayed=!0),f=!0,x};e.addEventListener("pointerdown",n=>{const u=d(n);Object.assign(u,{from:u.at,start:u.at,down:!0,age:0,strayed:!1}),s.push({kind:"press",id:u.id,at:u.at})}),e.addEventListener("pointermove",d);const i=n=>{const u=t.get(n.pointerId);u&&(u.down&&!u.strayed&&n.type==="pointerup"&&s.push(u.age<$t?{kind:"throw",at:u.at}:{kind:"release",at:u.at,power:Math.min(1,u.age/or)}),u.down=!1,(n.pointerType!=="mouse"||n.type!=="pointerup")&&t.delete(n.pointerId),f=!0)};return addEventListener("pointerup",i),addEventListener("pointercancel",i),e.addEventListener("pointerleave",n=>{t.get(n.pointerId)?.down||t.delete(n.pointerId)}),{fresh:()=>f,step(n){const u=s;s=[],f=!1;for(const x of t.values())x.down&&(x.age+=n),(x.at[0]!==x.from[0]||x.at[1]!==x.from[1]||x.down)&&u.push({kind:x.down?"drag":"hover",id:x.id,from:x.from,to:x.at,held:x.down&&!x.strayed&&x.age>=$t?x.age:0}),x.from=x.at;return u}}}const qe=1e6,rr=7,qt=2,nr=12,sr=1,ir=.06,Ze=12,ft=["fan","cone","sheet","tunnel"],vt=e=>Math.min(1,Math.max(0,e)),Gt=(e,t)=>{const s=(e%360+360)%360,f=s*Math.PI/180,h=.04+.2*t,d=Math.exp(-(((s-100)/40)**2));return{light:Qt([.74+.16*d,.05+.2*t,s]).map(i=>vt(i)**2.2),ink:[h*Math.cos(f),h*Math.sin(f),h]}};function cr(e,t){let s=t,f=e*2654435761>>>0||1;const h=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,d=(c,y)=>c+(y-c)*h();let i=[],n=[],u,x=-1,p=.4,I=0,S=null,M=!0,w=0,z=0,_=0,C;const N=()=>{if(u!==void 0)return u;if(!n.length){n=ze.map((c,y)=>y);for(let c=n.length-1;c>0;c--){const y=Math.floor(h()*(c+1));[n[c],n[y]]=[n[y],n[c]]}}return n.pop()};let j=.7,q=[0];const K=({kind:c=N(),at:y,rise:L=0,held:a=!1,size:v,hues:R})=>{const E=Array.from({length:dt},(r,k)=>k).find(r=>!i.some(k=>k.slot===r))??i.shift().slot,O=ze[c],H=y?y[0]:d(.14,.86),g=y?y[1]:O==="upfall"?d(.28,.5):d(.48,.78),m=[H*s,g],ee=(O==="braid"&&R.length===1?[0,2,4].map(r=>q[(q.indexOf(R[0])+r)%q.length]):R).map(r=>Gt(r,j)),l={kind:c,seed:1+Math.floor(h()*4e3),age:0,opens:a?qe:L,rise:L,size:v*Math.min(1,s)*(O==="lotus"||O==="solid"||O==="braid"?1.3:1),from:L>0?[m[0]+d(-.12,.12),-.03]:m,to:m,slot:E,lights:ee.map(r=>r.light),inks:ee.map(r=>r.ink),chord:!1,fresh:!0};return i.push(l),l},Z=(c,y,L,a)=>{Math.floor(c/zt)!==_&&(_=Math.floor(c/zt),z=(z+1+Math.floor(h()*3))%ft.length);const v=ft[C??z],R=Math.max(y,w),E=Math.floor(c)+1-Math.exp(-(c%1)*5),O=Math.sin(E*Math.PI/8),H=.45+.55*L,g=[];for(let m=0;m<Ze;m++){const ee=m/(Ze-1)-.5;let l,r,k,D=1;if(v==="fan")[l,r]=[.5,-.05],k=Math.PI/2+ee*a*(.9+.8*R+.5*Math.sin(E*Math.PI/4))+.35*O;else if(v==="cone"){const A=m*2*Math.PI/Ze+E*Math.PI/12;[l,r]=[.5+.16*O,1.06],k=-Math.PI/2-.16*O+a*(.5+.2*R)*Math.cos(A),D=.3+.7*(.5+.5*Math.sin(A))}else if(v==="tunnel"){const A=m*2*Math.PI/Ze+E*Math.PI/24;[l,r]=[.5+.13*Math.cos(A)/s,.52+.13*Math.sin(A)],k=A,D=.3}else[l,r,k,D]=[0,0,0,0];g.push(l,r,k,D*H)}return{lasers:g,sheet:v==="sheet"?[-.04,.42+.1*O,.3*Math.sin(E*Math.PI/4),H]:[0,0,0,0],tunnel:v==="tunnel"?[.5,.52,E/3,H]:[0,0,0,0]}};return{reshape(c){const y=c/s,L=Math.min(1,c)/Math.min(1,s);for(const a of i)a.from=[a.from[0]*y,a.from[1]],a.to=[a.to[0]*y,a.to[1]],a.size*=L;s=c},only(c){u=c},fire({x:c,y,hue:L,velocity:a=.7,kind:v}){const R=q[Math.floor((L%360+360)%360/360*q.length)];if(v===void 0&&S&&I-S.time<ir&&S.burst.lights.length<4){const O=Gt(R,j);S.burst.lights.push(O.light),S.burst.inks.push(O.ink),S.burst.chord=!0;return}const E=K({kind:v,at:[c,y??d(.45,.75)],size:.1+.24*a,hues:[R]});v===void 0&&(S={time:I,burst:E})},alone(){M=!1,i=[]},pin(c){C=ft.indexOf(c)},step(c,{beats:y,bpm:L,heard:a,presence:v,energy:R,build:E,drop:O,sparks:H,hues:g,fire:m,crowd:ee,life:l,size:r,fan:k,strength:D}){q=g,j=D,I+=c;const A=[],J=b=>{b.opens=b.age};for(const b of i)b.fresh=b.age===0,b.age+=c,b.opens===qe&&b.age>nr&&J(b),b.target!==void 0&&y>=b.target&&(b.target=void 0,J(b));i=i.filter(b=>b.age<b.opens+ma[b.kind]*l);const fe=a?a.bass*v:0,W=()=>g[Math.floor(h()*g.length)],U=Math.round((R<.3?2:5)+8*ee),we=()=>{const b=[0,1,2].map(()=>d(.18,.82)),ae=G=>Math.min(1,...i.map(Q=>Math.abs(Q.to[0]/s-G)));return b.reduce((G,Q)=>ae(Q)>ae(G)?Q:G)},Fe=b=>{const ae=Math.ceil(y+sr*L/60),G=K({size:(.23+.09*(a?fe:h()))*(1-.3*ee),hues:[W()],rise:(ae-y)*60/L,...b,at:[we(),d(.5,.74)]});a&&G.opens!==qe?[G.opens,G.target]=[qe,ae]:a||(G.quiet=!0)};w*=Math.exp(-c/3);const Re=Math.floor(y),Ie=i.filter(b=>b.opens===qe&&b.target===void 0);if(M&&H>0&&m+(E>.1?1:0)>.2&&(a?Re!==x&&(E>.1?E>.6&&Ie.length<Math.round(qt+(rr-qt)*ee)&&Fe({held:!0}):v>.3&&i.length<U&&(Re%(R>.95?1:R>.3?2:4)===0||i.length<2)&&Fe()):(p-=c)<=0&&(i.length<U&&Fe(),p=d(.6,1.2)*(1-.6*ee)+2*Math.max(0,.5-R))),x=Re,O){w=1;for(const b of Ie)J(b)}for(const b of i)!b.open&&b.age>=b.opens&&(b.open=!0,A.push({at:[b.to[0]/s,b.to[1]],size:b.size*r,timed:b.rise>0&&!b.quiet}));const Ue=i.filter(b=>ze[b.kind]==="bell"&&b.age>b.opens).map(b=>{const ae=b.age-b.opens;return[b.to[0]/s,b.to[1],b.size*r*(.3+1.2*(1-Math.exp(-1.3*ae)))+.14*ae,H*Math.exp(-ae*.8)*vt(ae*6)]}).slice(-4);for(;Ue.length<4;)Ue.push([0,0,0,0]);return{bursts:H>0?i.map(b=>({...b,size:b.size*r,gain:.55*H,life:l})):[],crackle:a?vt(a.high*v):.15,rings:Ue.flat(),opening:A,...Z(y,R,a?v:.3,k)}}}}const me=6,ht=[[.06,.08],[.22,0],[.74,.04],[.95,.18],[.02,.46]],lr=[0,3,1,4,2,5],fr=64,fo=e=>.04+.17*e,ho=(e,t)=>{const s=e*Math.PI/180;return[t*Math.cos(s),t*Math.sin(s),t]},uo=(e,t)=>{const s=Math.round(t*(Fo-1))*3;return Lo([e[s],e[s+1],e[s+2]])},Ht=(e,t)=>lr.map(s=>{const[,f,h]=uo(e,s/(me-1));return ho(h,Math.max(f,fo(t)))}),Ke=(e,t)=>((t-e)%360+540)%360-180,Ge=12,Xt=e=>{const t=Array.from({length:Ge},(h,d)=>uo(e,d/(Ge-1))).map(([,,h])=>h);let s=[t[0],t[0],t[0]],f=-1;for(let h=0;h<Ge;h++)for(let d=h+1;d<Ge;d++)for(let i=d+1;i<Ge;i++){const n=[Ke(t[h],t[d]),Ke(t[d],t[i]),Ke(t[i],t[h])].map(Math.abs),u=Math.min(...n)+.01*(n[0]+n[1]+n[2]);u>f&&([s,f]=[[t[h],t[d],t[i]],u])}return s},hr=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],ur=(e,t)=>{const s=f=>f.reduce((h,d,i)=>h+Math.abs(Ke(e[i],t[d])),0);return hr.reduce((f,h)=>s(h)<s(f)?h:f).map(f=>t[f])},Qe=e=>Math.min(1,Math.max(0,e)),He=(e,t,s)=>e+(t-e)*s,mr=e=>e-Math.floor(e),dr=(e,t)=>{e=(e%360+360)%360;const s=Math.exp(-(((e-100)/40)**2));return Qt([.68+.2*s,.08+.22*t,e]).map(f=>Qe(f)**2.2*(1+.25*s))},pr=([e,t])=>Math.atan2(t,e)*180/Math.PI;function vr(e,t,s,f){let h=f,d=e>>>0||1;const i=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,n=(g,m)=>g+(m-g)*i(),u=()=>i()<.5?-1:1,x=Array.from({length:48},()=>i()*2*Math.PI);let p=0,I=0,S=0,M=0,w=0,z=0,_=0,C=0,N=0,j=0,q=Ht(t,s),K=Xt(t),Z=[...K],c=s,y=0;const L=new Map,a=new Map;let v=[],R=[];const E=(g,m)=>[Math.sin(p*m+x[g])+.2*Math.sin(p*m*2.7+x[g+1]),Math.sin(p*m*1.37+x[g+2])+.25*Math.sin(p*m*3.1+x[g+3])],O=(g,m,ee,l,r=0)=>{v.push({tip:g,angle:m,age:-r,life:n(.35,.75),speed:ee,width:n(.006,.014),bend:n(-3,3),wobble:n(9,22),hue:l%me,head:n(.02,.05),eddies:[n(3,9),n(3,9)]}),v=v.slice(-8)},H=(g,m)=>{M=(M+1)%me;const ee=[n(.12,.88),n(.14,.86)],l=Math.atan2(.5-ee[1],(.5-ee[0])*h)+n(-1.2,1.2),r=He(l,Math.PI/2+n(-.9,.9),m);O(ee,r,g*n(.7,1.4),M),i()<.4&&O(ee,r+u()*n(.5,1.8),g*n(.4,.8),M+2,n(.04,.16))};for(let g=0;g<5;g++)H(.6,0);return{reshape(g){h=g,L.clear()},setColors(g,m){c=m,q=Ht(g,m),++y%15===0&&(K=ur(Z,Xt(g)))},step(g,{heard:m,hit:ee,presence:l,energy:r,mats:k,feed:D,bank:A,torn:J,opening:fe,acts:W,tune:U}){const we=m?m.bass*l:0,Fe=m?m.mid*l:0,Re=m?m.high*l:0;Z=Z.map((o,T)=>o+Ke(o,K[T])*(1-Math.exp(-g/1.5)));const Ie=Z.map(o=>ho(o,fo(c)+.02)),Ue=k[0]+k[1]+k[2]||1,[b,ae,G]=k.map(o=>o/Ue),Q=r;S+=g;const xo=m&&m.level>.04?S-z:0,pe=Qe((xo-1.2)/6);m||(z=S),_*=Math.exp(-g/.16),C=Math.max(pe,C*Math.exp(-g/1)),N=W.length?1:N*Math.exp(-g/1.2);const[wo,go]=E(0,.11),ve=[.5+.16*wo,.5+.11*go-.2*G],Mt=ee&&pe>.3;let at=!1;const Rt=W.some(o=>o.kind==="drag");j=Rt?Math.min(1,j+g/3):j*Math.exp(-g/3);const Tt=j*(Rt?.15:.9);if(ee){if(pe>.3){_=1,at=!0;for(let o=0;o<(Q>.7?4:2);o++)H(.7+.6*Q,G)}else D>.5&&(Q>.7||w%4===0)&&H(.5+Q,G);z=S,w++,w%fr===0?at=!0:w%4===0&&(M=(M+1)%me)}m||(M=Math.floor(S/9)%me),p+=g*(.35+l*(.25+1.3*Q)+pe*Q),I+=g*(.5+l*(.8+2.6*Q)+3*pe);const re=[],he=[[],[]],V=(o,T,B,F,P,Y)=>{o.length<Le&&o.push({line:[...T,...B],form:[F,P,0,0],give:Y})},Te=1+.8*G+1.2*ae,Ve=1-.55*G;for(const o of W)if(o.kind==="press")M=(M+1)%me,a.set(o.id,M),V(he[0],o.at,o.at,.014*Te,0,[...q[M],.9]);else if(o.kind==="throw"){const T=n(0,2*Math.PI);O(o.at,T,n(1.1,1.6),M),O(o.at,T+u()*n(1.6,2.8),n(.5,.9),M+2,n(.02,.08))}else if(o.kind==="release"){let T=n(0,2*Math.PI);for(let B=0;B<6;B++)T+=n(.4,1.7),O(o.at,T,(.4+1.4*o.power)*n(.5,1.3),M+B%3,n(0,.07))}else{let T=(o.to[0]-o.from[0])*h/g,B=(o.to[1]-o.from[1])/g;const F=Math.hypot(T,B),P=Math.min(1,3/(F||1));if(T*=P,B*=P,F>.02&&V(re,o.from,o.to,.045,0,[T,B,.7,0]),o.kind==="drag"&&V(he[0],o.from,o.to,.009*Te,0,[...q[a.get(o.id)??M],o.held?.12:.7]),o.held){const Y=Math.min(1,o.held/1.5);for(let oe=0;oe<3;oe++){const X=o.held*2.3+oe*2*Math.PI/3+.6*Math.sin(o.held*5+oe*2),ne=[o.to[0]+.16*Math.cos(X)/h,o.to[1]+.16*Math.sin(X)],ge=[o.to[0]+.05*Math.cos(X+.7)/h,o.to[1]+.05*Math.sin(X+.7)];V(re,ne,ge,.028,0,[-Math.cos(X)*(.3+.5*Y),-Math.sin(X)*(.3+.5*Y),.2,0]),V(he[0],ne,ne,.006*Te,0,[...q[(M+oe)%me],.25])}V(re,o.to,o.to,.07,4*Y,[0,0,0,0])}}const At=(1-(.5-.25*G)*C)*(1-.6*N),rt=(o,T,B,F,P,Y,oe,X,[ne,ge,Ye])=>{const Oe=L.get(o),Ae=Oe&&S-Oe.time<1.5*g?Oe.at:T;L.set(o,{at:T,time:S});const se=(T[0]-Ae[0])*h/g,ue=(T[1]-Ae[1])/g,_e=Math.hypot(se,ue)||1;V(re,Ae,T,B,0,[se/_e*P,ue/_e*P+.4*G*(1-A),F*(1-N),0]),X*D>.002&&V(he[Y],Ae,T,oe*U.thickness,0,[ne,ge,Ye,X*At*D])},_t=(o,T)=>[He(o[0],T[0],.3*G),He(o[1],T[1]-.2,.45*G)],nt=(b+ae)*D*At;if(nt>.02){const o=1+7*Math.exp(-S/1.2),[T,B]=E(6,.09),F=[.5+.14*T,.5+.13*B];for(let P=0;P<3;P++){const[Y,oe]=E(P*4+8,.07+.012*P),X=P*2*Math.PI/3+S*.045+.4*Y,ne=[.5+.45*Math.cos(X),.5+.4*Math.sin(X)+.04*oe],ge=[F[0]+.035*Math.cos(X)/h,F[1]+.035*Math.sin(X)],Ye=.26*Math.sin(p*.17+x[P+30]),Oe=[(ne[0]+ge[0])/2-Ye*Math.sin(X)/h,(ne[1]+ge[1])/2+Ye*Math.cos(X)],Ae=se=>[0,1].map(ue=>(1-se)**2*ne[ue]+2*se*(1-se)*Oe[ue]+se*se*ge[ue]);for(let se=0;se<6;se++){const[ue,_e]=[Ae(se/6),Ae((se+1)/6)],Ft=.55+.45*Math.sin(se*1.3-S*1.6+x[P+33]);V(he[0],ue,_e,(.018+.023*Ft)*U.thickness,0,[...Ie[P],.011*Ft*nt*o]);const[It,Ot]=[(_e[0]-ue[0])*h,_e[1]-ue[1]],Pt=Math.hypot(It,Ot)||1,Do=se%2?-1:1;V(re,ue,_e,.05,Do*.9,[.09*It/Pt,.09*Ot/Pt,.12,0])}V(he[1],ne,Oe,.09,0,[...Ie[(P+1)%3],.005*nt])}V(re,F,F,.2,1.3*Math.sin(p*.11),[0,0,0,0])}for(let o=0;o<3;o++){const[T,B]=E(o*4,.19+.05*o),F=[.5+[-.22,.22,0][o]+.2*T,.5+.27*B],P=[ve[0]+.05*Math.cos(I*.8+o*2.1)/h,ve[1]+.05*Math.sin(I*.8+o*2.1)],Y=_t(F,P);rt(`body${o}`,Y,.1,.02+.07*we,.07+.4*we*(.3+Q),G>.5?0:1,.017*Te*(1-.3*G),(.07+.14*we)*Ve,Ie[o]),V(re,Y,Y,.1,(o%2?-1:1)*(.2+3.5*Fe*(.2+Q)),[0,0,0,0])}const yo=1+Math.round(5*Q*Q*Math.max(l,.5));for(let o=0;o<yo;o++){const[T,B]=E(o+12,.11+.023*o),F=I*(.6+.18*o)*(o%2?-1:1)+x[o+24],P=(.07+.11*mr(o*.618))*(1-.5*C),Y=[He(.5+.37*T,ve[0],.6*C),He(.5+.3*B,ve[1],.6*C)],oe=_t(Y,ve),X=P*(1+1.2*G),ne=[oe[0]+X*Math.cos(F)/h,oe[1]+X*Math.sin(F*1.31)],ge=m?.16+.7*Re+.25*pe:.4;rt(`thread${o}`,ne,.018,.12+.3*Re,.12+.6*Re*Q,0,.003*Te,ge*Ve,q[(M+2+o)%me])}if(C>0){const o=I*1.7,T=[ve[0]+.05*Math.cos(o)/h,ve[1]+.05*Math.sin(o)];rt("knot",T,.05,.05,.1,G>.5?0:1,.016*Te,.3*C*Ve,q[(M+Math.floor(S)%3)%me]),V(re,ve,ve,.06,1.2*C,[0,0,0,0])}if(A>.03){for(let o=0;o<18;o++){const[T,B]=E(o+24,.05+.003*o),F=o%3,P=[((o-F)/3+.25+.25*F)/6+.04*T,.06+F*.24*A+.05*B],[Y,oe,X]=q[(M+o)%me];V(he[0],P,P,(.05+.08*A)*(1.15-.15*F),0,[Y,oe,X,.1*A]),o%2&&V(re,P,P,.06,(o%4<2?1:-1)*1.8*A,[0,0,0,0])}for(let o=0;o<ht.length;o++){const[T,B]=E(o+36,.06+.005*o),F=[ht[o][0]+.05*T,ht[o][1]+.05*B];V(he[1],F,F,.07+.08*A,0,[...q[(M+o)%me],.16*A]),V(re,F,F,.09,(o%2?-1:1)*1.1*A,[0,0,0,0])}}const ko=Mt?[.3,.7].map(o=>({at:[o+n(-.08,.08),n(.3,.5)],size:n(.25,.32)})):[];if(A>.15)for(const o of[...fe,...ko])R.push({...o,age:0,angle:n(0,2*Math.PI)});R=R.filter(o=>o.age<.3).slice(-4);for(const o of R){const T=o.size*.75;for(const B of he)B.unshift({line:[...o.at,...o.at],form:[T,0,0,0],give:[0,0,0,-.4]});for(let B=0;B<5;B++){const F=o.angle+B*2*Math.PI/5,P=[o.at[0]+T*.6*Math.cos(F)/h,o.at[1]+T*.6*Math.sin(F)];re.length<Le&&V(re,P,P,T*.4,0,[1.3*Math.cos(F),1.3*Math.sin(F),.5,0])}o.age+=g}for(const o of he)o.length=Math.min(o.length,Le);for(const o of v){if(o.age>=0&&o.age<o.life){const T=o.age/o.life,B=o.angle+o.bend*o.age+.22*Math.sin(o.wobble*o.age),F=[Math.cos(B),Math.sin(B)],P=o.speed*(1-.75*T),Y=o.tip;o.tip=[Y[0]+F[0]*P*g/h,Y[1]+F[1]*P*g],V(re,Y,o.tip,o.width*2,0,[F[0]*P*1.2,F[1]*P*1.2,.35,0]),V(he[0],Y,o.tip,o.width*(1-.65*T)*Te*U.thickness,0,[...q[o.hue],.7*(1-.4*T)*Ve]);for(let oe=0;oe<2;oe++){const X=oe?-1:1,ne=[o.tip[0]-F[1]*o.head*X/h,o.tip[1]+F[0]*o.head*X];V(re,ne,ne,o.head*.8,-X*o.eddies[oe]*P,[0,0,0,0])}}o.age+=g}v=v.filter(o=>o.age<o.life);const Dt=q[M],bo=1-.3*pe,[Eo,Mo,Ro]=Z.map(o=>dr(o,c).map(T=>T*bo)),St=Math.sin(S*.05),[To,Ao,_o]=[-1,0,1].map(o=>[.5+o*.24*(St<0?-1:1)*Math.min(1,.4+Math.abs(St))+.07*Math.sin(S*.11+o*2),.5+o*.36+.07*Math.cos(S*.09+o*3)]),Lt=G*(1-.7*C);return{forces:re,sheets:he,build:pe,drop:Mt,turn:at,hues:q.map(pr),grain:.12*b*b,drag:.25+.2*(1-Q),vorticity:(4+13*Q*(.4+Fe)+4*pe)*U.swirl,buoyancy:(1.1*G+.11*ae)*Math.max(0,1-1.3*A),soft:Qe(.35*G+.75*ae+.5*(U.soft-.5)),inky:b+ae,rise:G*(1-A),decay:.13*(b+ae)+(.06/U.lasting+(m?(.1+.2*Q)*(1-.6*C):0)+.34*Lt)*(1-.5*A)/U.lasting+.6*(1-D)+.7*J+1.2*_+Tt,drain:.022*(b+ae)/U.lasting+(.005+(m?(.011+.015*Q)*(1-.6*C):0)+.022*Lt)*(1-.6*A)/U.lasting+.03*(1-D)+.03*J+.15*_+.05*Tt,look:{lamp0:[-.08,.98,.1],lamp1:[1.1,.62+.1*Math.sin(p*.07),.9],lamp2:[.34+.1*Math.sin(p*.05),-.14,.5],color0:Eo,color1:Mo,color2:Ro,home0:To,home1:Ao,home2:_o,pale:[.6+1.2*Dt[0],.68,.85-1.2*Dt[1]].map(o=>Qe(o)*.16*(1-.45*pe)),mats:k,focus:ve,drift:[.026*Math.sin(S*.37),.01*Math.cos(S*.27)],flash:_,time:S}}}}}const le=1/60,xr=45,wr=200,kt=Number(Ce.get("seed")??1);function mo(){const e=Math.min(1,1920/(innerWidth*devicePixelRatio),1080/(innerHeight*devicePixelRatio));return[Math.round(innerWidth*devicePixelRatio*e),Math.round(innerHeight*devicePixelRatio*e)]}[be.width,be.height]=mo();const de=er(be),po=ar(be);let vo=()=>{};const bt=fa(de.kit,()=>vo()),xt=vr(kt,eo(),mt("strength"),de.aspect()),Me=cr(kt,de.aspect()),Et=Sa();let Je={build:0,drop:!1,opening:[]},wt=!1;const Kt=()=>{ye.ear.heard.onset&&(wt=!0)};let et=[.5,.6],Wt=0;const{page:Se,controls:gr,restore:yr,drift:jt}=Ma({kind:()=>Wt,pickKind:e=>{Wt=e,Me.only(e?e-1:void 0)},open:e=>Me.fire({kind:e,x:et[0],y:et[1],hue:et[0]*320}),note:(e,t)=>{const s=Math.min(1,Math.max(0,(e-36)/60));Me.fire({x:.08+.84*s,hue:s*320,velocity:t})}},Ce,e=>{const t=ha.get(e);t&&Et.call(t)}),Vt=e=>Ce.has(`k.${e}`)||localStorage.getItem(`particles.${e}`)!==null;let ut=0;function kr(){ut%15===0&&to.forEach((e,t)=>{if(Vt(e.id))return;const s=ua(kt,t,ut*le);jt(e.id,s);for(const f of e.targets)Vt(f.knob)||jt(f.knob,f.from+(f.to-f.from)*s)}),ut++}const $=e=>gr.get(e),br=ao.find(e=>e.id==="lamps").init;let je,Yt=0,Zt=null;function gt(){kr();const e=Co()?ye.ear.heard:null,t=e?ye.presence:0,s=po.step(le);for(const w of s)(w.kind==="hover"||w.kind==="drag")&&(et=w.to),!(w.kind!=="throw"&&w.kind!=="release")&&Me.fire({x:w.at[0],y:w.at[1],hue:w.at[0]*320,velocity:w.kind==="release"?.6+.4*w.power:.6});Yt+=le*2;const f=e?ye.clock.beats:Yt,h=$("energy"),d=Et.step(le,{beats:f,build:Je.build,drop:Je.drop,energy:h,smoke:$("smoke"),has:{ink:$("ink")+$("clay")>0,fire:$("sparks")>0,smoke:$("smoke")>0}}),i=xt.step(le,{heard:e,hit:wt,presence:t,energy:h,mats:[$("ink")*d.ink,$("clay")*d.ink,$("smoke")*d.smoke],feed:d.feed,bank:d.bank*$("bank"),torn:d.torn,opening:Je.opening,acts:s,tune:{swirl:$("swirl"),thickness:$("thickness"),lasting:$("lasting"),soft:$("soft")}});wt=!1,jo(Math.min(4,Math.max(0,f-(Zt??f)))),Zt=f,i.turn&&Vo(),xt.setColors(eo(),mt("strength")),i.turn&&Se.showKnobs();const n=bt.step(le);for(const[w,z]of n?.throws??[])Me.fire({kind:ze.indexOf("crackle"),x:w,y:z,hue:w*320,velocity:.1});const u=Me.step(le,{beats:f,bpm:e?ye.clock.bpm:120,heard:e,presence:t,energy:h,build:i.build,drop:i.drop,sparks:$("sparks"),hues:i.hues,fire:d.fire,crowd:d.crowd,life:$("sparkLife"),size:$("burst"),fan:$("fan"),strength:mt("strength")});Je={build:i.build,drop:i.drop,opening:u.opening},window.opened?.push(...u.opening.filter(w=>w.timed));const x=i.hues[Math.floor(i.look.time/6)%i.hues.length]*Math.PI/180;de.step(le,{...i,show:{...u,trail:$("trail")},camera:n&&{flow:n.flow,fresh:n.fresh,colour:[.2*Math.cos(x),.2*Math.sin(x),.2]}});const p=$("lamps")/br*(.2+.8*d.feed),[I,S,M]=[i.look.color0,i.look.color1,i.look.color2].map(w=>w.map(z=>z/Math.max(...w,.01)));je={...i.look,lamp0:[i.look.lamp0[0]+.3*(1-Math.cos(f*Math.PI/16)),i.look.lamp0[1],i.look.lamp0[2]],lamp1:[i.look.lamp1[0]-.12*(1-Math.cos(f*Math.PI/8)),i.look.lamp1[1]+.25*Math.sin(f*Math.PI/16),i.look.lamp1[2]],lamp2:[i.look.lamp2[0]+.3*Math.sin(f*Math.PI/12),i.look.lamp2[1],i.look.lamp2[2]],color0:i.look.color0.map(w=>w*p),color1:i.look.color1.map(w=>w*p),color2:i.look.color2.map(w=>w*p),sparkAmount:$("sparks"),rings:u.rings,lasers:u.lasers,sheet:u.sheet,tunnel:u.tunnel,laserAmount:$("lasers")*Math.min(1,d.smoke+d.crowd),bank:d.bank*$("bank"),fire:d.fire,laser0:I,laser1:S,laser2:M,hall:$("hall"),fogGlow:$("fogGlow"),smokeLight:$("smokeLight"),shadow:$("shadow"),falloff:$("falloff"),bright:$("exposure")/Yo.exposure}}Se.setLook();yr(Ce);for(let e=0;e<xr;e++)gt();de.draw(je);Se.buildKnobs();vo=(()=>{const e=Ra(No,bt);return()=>e("the camera is gone: unplugged, or its permission was taken back")})();let Jt=0;function Er(){const[e,t]=mo();!e||!t||e===be.width&&t===be.height||(be.width=e,be.height=t,de.reshape(),xt.reshape(de.aspect()),Me.reshape(de.aspect()),bt.reshape(),de.draw(je))}addEventListener("resize",()=>{clearTimeout(Jt),Jt=window.setTimeout(Er,wr)});if(Ce.has("held"))window.frame=(e,t,s)=>{e&&(Po(e,t,s*le),Kt());for(let f=0;f<s;f++)gt();de.draw(je)},window.particles={show:Me,director:Et,gl:Xe},window.opened=[];else{const e=zo(Xe);let t=performance.now(),s=0,f=0;const h=d=>{const i=Math.min(.1,(d-t)/1e3);for(t=d,ye.input?(Zo(ye,i),Uo(),Kt()):Jo(ye,i,!1),Se.drawListen(),Se.drawMeters(),Bo(ye.sections,We.shown),s=Math.min(s+i,2*le),po.fresh()&&s<le*.99&&(s=le);s>=le*.99;s-=le)gt();if(e.begin(),de.draw(je),e.end(),Se.measure(d/1e3,e.done()),++f%10===0){for(const n of We.knobs)n.now=n.set;Se.showKnobs()}requestAnimationFrame(h)};requestAnimationFrame(h)}Xe.readPixels(0,0,1,1,Xe.RGBA,Xe.UNSIGNED_BYTE,new Uint8Array(4));window.firstPicture=performance.now();
