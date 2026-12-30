import{s as Le,d as Ot,e as Qe,u as Ke,p as Pn,o as _n,f as It,c as Ut}from"./look-BpGerFkD.js";import{p as Q,g as n,b as ze,m as U,l as Nt,c as Ee,r as Ct,d as zn}from"./page-BS-zbweb.js";import{l as qe,b as Ft,p as Mn,d as Bt,a as Ht,c as Dt,u as qt,i as On,e as Wt,s as Gt,f as Kt}from"./step-C_foR-6l.js";import{r as Xt}from"./tools-BpYAU_dy.js";import{k as q,a as jt,n as Zt,S as $t,E as Vt,P as Yt,o as Jt,l as Me,W as Qt,B as lt,c as ct,b as ht}from"./warm-CV365GAT.js";import"./midi-BuTv5n4Z.js";import"./post-DYhDbgbL.js";const ea=`#version 300 es
// Branching tunnels: light on black, marched ray by ray. The air is the smooth union of round tubes, so where the ways
// part the walls run into each other without a seam, and each way can be looked down. z is counted from the eye.
precision highp float;

#define FAR 72.0
#define SPLIT 12.0
#define TRUNK 2.5   // the radius of the one tunnel
#define NARROW 0.35 // how much less a way has while it parts
#define SOFT 0.45   // how round the walls run into each other
#define HOOP 2.6
#define TURN 4.8  // units into a fork where the ways have their own colours: sooner, they cut the tunnel into wedges
#define PI 3.14159265
#define TAU 6.2831853

uniform vec2 uRes;
uniform vec3 uEye, uRight, uUp, uForward;
uniform float uBase;        // the eye's place, for what stands still in the tunnel: wrapped to the patterns' period
uniform float uZ[4];        // where the forks begin to part
uniform int uCount[4];      // their ways
uniform int uTaken[4];      // and the one taken
uniform vec4 uWays[12];     // across x, across y, colour, shape
uniform vec4 uCross[4];     // the tunnel across the way on from a fork: its lie, colour, whether there is one
uniform vec2 uTrunk;        // the colour and shape of the tunnel up to the first fork
uniform float uMid[4];      // the shape the way taken changes to half way to the next fork, or -1
uniform int uChosen, uLit;  // the way lit as chosen, and the fork it is of
uniform vec3 uColours[6];
uniform vec4 uHeard[96];    // bass, tension, high: the newest first, 1/32 s apart
uniform vec2 uKicks[6];     // age, strength
uniform float uTime;
uniform float uShape[16];   // branches.ts, TUNNEL
out vec4 outColour;
//#opening
#define RESHAPE uShape[0]
#define CORNERS uShape[1]
#define SHARP uShape[2]
#define DEPTH uShape[3]
#define WIDTH uShape[4]
#define DENSITY uShape[5]
#define THICK uShape[6]
#define DIRECTION uShape[7]
#define GLOW uShape[8]
#define SIGHT uShape[9]
#define GLIMPSE uShape[10]
#define TRAVEL uShape[11]
#define BEND uShape[12]
#define FILL uShape[15]     // how filled the wall is between its lines

// the way's own colour, or one from further along the palette by how far off and which line it is, moving with time
vec3 tint(vec3 own, float along) { return mix(own, paletteAt(along + uTime * 0.04), TRAVEL); }

// what is born far off: at the far end now, nearer later
vec4 slowAt(float d) {
  float at = clamp((FAR - d) / 24.0 * 32.0, 0.0, 94.0);
  int i = int(at);
  return mix(uHeard[i], uHeard[i + 1], fract(at));
}
// what strikes near: each kick a band of light leaving the eye, risen over three frames
float kickAt(float d) {
  float light = 0.0;
  for (int k = 0; k < 6; k++) {
    vec2 kick = uKicks[k];
    float off = (d - 3.0 - kick.x * 26.0) / (1.2 + kick.x * 2.5);
    light += kick.y * min(1.0, 0.3 + kick.x * 9.0) * exp(-off * off - kick.x * 2.2);
  }
  return light;
}

// the whole tunnel winds, bends and drops; none of it at the eye
vec2 bendAt(float z) {
  float w = z + uBase;
  float drop = sin(w * TAU / 48.0);
  return BEND * vec2(3.2 * sin(w * TAU / 96.0), 1.4 * sin(w * TAU / 72.0 + 1.0) + 1.8 * drop * drop * drop);
}
vec2 bendOff(float z) {
  vec2 slope = (bendAt(0.5) - bendAt(-0.5));
  return bendAt(z) - bendAt(0.0) - slope * z;
}

// a five-pointed star of straight sides: R out to its points, inner that share of R in to its corners
float star(vec2 p, float R, float inner) {
  const vec2 k1 = vec2(0.809016994, -0.587785252);
  const vec2 k2 = vec2(-0.809016994, -0.587785252);
  p.x = abs(p.x);
  p -= 2.0 * max(dot(k1, p), 0.0) * k1;
  p -= 2.0 * max(dot(k2, p), 0.0) * k2;
  p.x = abs(p.x);
  p.y -= R;
  vec2 side = inner * vec2(-k1.y, k1.x) - vec2(0.0, 1.0);
  float h = clamp(dot(p, side) / dot(side, side), 0.0, R);
  return length(p - side * h) * sign(p.y * side.x - p.x * side.y);
}
float box(vec2 p, vec2 b) { vec2 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
// the cross-sections: round, square, star, slot, wide hall
float kinds(int shape, vec2 p, float r) {
  if (shape == 1) return box(p, vec2(r * 0.9 - 0.25)) - 0.25;
  if (shape == 2) return star(p, r * 1.6, 0.47);
  if (shape == 3) return length(vec2(p.x, max(abs(p.y) - r * 0.75, 0.0))) - r * 0.62;
  if (shape == 4) return box(p, vec2(r * 1.55 - 0.5, r * 0.72 - 0.5)) - 0.5;
  return length(p) - r;
}
float section(int shape, vec2 p, float r) {
  float d = kinds(shape, p, r);
  return RESHAPE > 0.0 ? mix(d, cornered(p, r, CORNERS, SHARP, DEPTH), RESHAPE) : d;
}

struct Air {
  float d;       // below 0 in the air: how far the wall is
  float first;   // the nearest tunnel's own distance
  float gap;     // to the next nearest: 0 on the line where two walls meet
  vec2 from;     // round its middle
  float along;   // and along it
  float colour;  // its colour
  float kind;    // 0 the way taken, 1 a way not taken, 2 a tunnel across
  float change;  // how far from where the colour changes over, in the dark
  float in_;     // units past where its fork began to part
  float window;  // how near the frame of a gap in the wall
  float lit;     // it is the chosen way
  int shape;     // its cross-section, and that section's size: for the tunnel seen on past a way's end
  float r;
  float star;    // how much of a star its section is
  vec2 side;     // a tunnel across: the way square to it, across the view
};

void join(inout Air air, float d, float soft, vec2 from, float along, float colour, float kind, float lit, float star, int shape,
          float r) {
  float h = max(soft - abs(air.d - d), 0.0) / soft;
  float joined = min(air.d, d) - h * h * soft * 0.25;
  if (d < air.first) {
    air.gap = air.first - d;
    air.first = d;
    air.from = from;
    air.along = along;
    air.colour = colour;
    air.kind = kind;
    air.lit = lit;
    air.star = star;
    air.shape = shape;
    air.r = r;
  } else air.gap = min(air.gap, d - air.first);
  air.d = joined;
}

Air map(vec3 p) {
  vec2 q = p.xy - bendOff(p.z);
  float w = p.z + uBase;
  // the far end swells with the bass that is coming
  float swell = 0.45 * slowAt(p.z).x * smoothstep(6.0, 20.0, p.z);
  Air air = Air(1e5, 1e5, 1e5, vec2(0.0), w, 0.0, 0.0, 9.0, -99.0, 1e5, 0.0, 0, TRUNK, 0.0, vec2(0.0));
  // the last fork whose changeover this point is past
  int s = -1;
  vec2 base = vec2(0.0);
  for (int i = 0; i < 4; i++)
    if (p.z >= uZ[i] - 3.0) {
      if (i > 0) base += uWays[(i - 1) * 3 + uTaken[i - 1]].xy;
      s = i;
    }
  if (s < 0) {
    air.in_ = p.z - uZ[0];
    air.change = 9.0;
    join(air, section(int(uTrunk.y), q, TRUNK * WIDTH + swell), SOFT, q, w, uTrunk.x, 0.0, 0.0, float(int(uTrunk.y) == 2),
         int(uTrunk.y), TRUNK * WIDTH + swell);
    return air;
  }
  float in_ = p.z - uZ[s];
  float len = s < 3 ? uZ[s + 1] - uZ[s] : 32.0;
  float x = clamp(in_ / SPLIT, 0.0, 1.0);
  float parted = x * x * (3.0 - 2.0 * x);
  float shaped = smoothstep(-3.0, SPLIT * 0.6, in_);
  int was = int(uTrunk.y);
  if (s > 0) was = int(uMid[s - 1] < 0.0 ? uWays[(s - 1) * 3 + uTaken[s - 1]].w : uMid[s - 1]);
  // half way to a fork a whole phrase on, the way taken changes its section once more
  float later = uMid[s] < 0.0 ? 0.0 : smoothstep(15.0, 23.0, in_);
  // back to its full width before the next stretch, also the short one of a close pair, or the wall steps there
  float r = TRUNK * WIDTH + swell - NARROW * parted * (1.0 - smoothstep(min(SPLIT + 1.0, len - 7.0), min(SPLIT + 8.0, len - 3.0), in_));
  int c = uTaken[s];
  vec4 mine = uWays[s * 3 + c];
  vec2 middle = base + mine.xy * parted;
  air.in_ = in_;
  air.change = abs(in_ - TURN);
  float behind = s == 0 ? uTrunk.x : uWays[(s - 1) * 3 + uTaken[s - 1]].z;
  for (int i = 0; i < uCount[s]; i++) {
    vec4 way = uWays[s * 3 + i];
    vec2 at = base + way.xy * parted;
    if (i != c) {
      // a way not taken runs beside, then turns away
      float off = max(in_ - max(len - 11.0, SPLIT * 0.8), 0.0) / 8.0;
      at += normalize(way.xy - mine.xy) * 9.0 * off * off;
    }
    vec2 from = q - at;
    float d = mix(section(was, from, r), section(int(way.w), from, r), shaped);
    float starry = mix(float(was == 2), float(int(way.w) == 2), shaped);
    if (i == c && later > 0.0) {
      d = mix(d, section(int(uMid[s]), from, r), later);
      starry = mix(starry, float(int(uMid[s]) == 2), later);
    }
    // ways still on top of each other are not softened into one: that fattened the tunnel, a step in its wall
    join(air, d, max(SOFT * parted, 1e-3), from, w, in_ < TURN ? behind : way.z, i == c ? 0.0 : 1.0, uLit == s && i == uChosen ? 1.0 : 0.0,
         starry, int(way.w), r);
  }
  // gaps in the wall, through which the ways not taken are seen
  float centre_ = floor(in_ / 4.0) * 4.0 + 2.0; // only whole openings: one cut off at an end showed a sharp face
  if (GLIMPSE > 0.05 && centre_ - 1.3 > SPLIT * 0.7 && centre_ + 1.3 < len - 3.0) {
    for (int i = 0; i < uCount[s]; i++) {
      if (i == c) continue;
      vec4 way = uWays[s * 3 + i];
      float off = max(in_ - max(len - 11.0, SPLIT * 0.8), 0.0) / 8.0;
      vec2 to = way.xy - mine.xy + normalize(way.xy - mine.xy) * 9.0 * off * off;
      vec2 from = q - middle;
      float h = clamp(dot(from, to) / dot(to, to), 0.0, 1.0);
      vec2 e = vec2(length(from - to * h) - 1.15 * GLIMPSE, abs(in_ - centre_) - 1.3 * GLIMPSE) + 0.9;
      float hole = min(max(e.x, e.y), 0.0) + length(max(e, 0.0)) - 0.9; // corners rounded
      // the rim: where the opening's surface meets a tunnel's
      air.window = min(air.window, abs(hole - air.first));
      float soft = max(0.3 - abs(air.d - hole), 0.0) / 0.3;
      air.d = min(air.d, hole) - soft * soft * 0.075;
    }
  }
  // a tunnel running across, which the way goes through
  vec4 cross_ = uCross[s];
  if (cross_.z > 0.5) {
    vec2 axis = vec2(cos(cross_.x), sin(cross_.x));
    vec2 from = q - middle;
    air.side = vec2(-axis.y, axis.x);
    vec2 round_ = vec2(in_ - (len + SPLIT) * 0.5, dot(from, air.side));
    float d = length(round_) - 2.0;
    join(air, d, SOFT, round_, dot(from, axis), cross_.y, 2.0, 0.0, 0.0, 0, 2.0);
  }
  return air;
}

float toLine(float x) { return abs(fract(x + 0.5) - 0.5); }
// a lit line of width w, never thinner than a pixel: a thinner one is dimmed instead of speckling
float line(float dist, float w, float pixel) {
  w *= THICK;
  float wide = max(w, pixel);
  float x = dist / wide;
  return exp(-x * x) * pow(w / wide, 0.7);
}

// each colour has its own wall: long streams, a diamond lattice, or dashes. a round the way, w along it
float pattern(int style, float a, float w) {
  float u = a / TAU + DIRECTION * w / 19.2;
  // whole numbers of lines round the way, or a seam would show
  if (style == 0) {
    float many = floor(14.0 * DENSITY + 0.5);
    return toLine(u * many + 0.35 * sin(w * TAU / 9.6)) * TAU * 2.3 / many;
  }
  if (style == 1) {
    float many = floor(9.0 * DENSITY + 0.5);
    return min(toLine(u * many + w / 3.2), toLine(u * many - w / 3.2)) * 1.2;
  }
  float lanes = floor(26.0 * DENSITY + 0.5);
  float lane = mod(floor(u * lanes), lanes);
  float s = fract(w / 4.8 + chance(vec2(lane, 1.0)));
  float half_ = 0.08 + 0.2 * chance(vec2(lane, 2.0));
  return length(vec2((fract(u * lanes) - 0.5) * TAU * 2.3 / lanes, max(abs(s - 0.5) - half_, 0.0) * 4.8));
}

// packets of light running through the tunnels one is not in
float moving(Air air) {
  if (air.kind < 0.5) return 0.0;
  if (air.kind < 1.5 && air.in_ < SPLIT) return 0.0;
  return pow(0.5 + 0.5 * cos((air.along + uTime * (air.kind > 1.5 ? 7.0 : 11.0)) * TAU / 7.2), 14.0);
}
// the mouth of each way: one heavy hoop where it has come apart from the others
float mouthAt(Air air) { return air.kind > 1.5 ? 9.0 : abs(air.in_ - SPLIT * 0.8); }
// one colour goes to the next through the dark, never by mixing the two
float dimmed(Air air) { return air.kind > 1.5 ? 1.0 : smoothstep(0.0, 1.6, air.change); }

// Where a way is cut off, at the end of its stretch, it goes on as far as it is seen: outlines of its own section one
// inside the other, ever closer together, with rails and panels between them and a light at the end. Nothing is marched:
// so far off a ray runs almost along the way, and what it would reach is all fog. way: the last air before the cut.
// Its panels are main's to draw, at \`at\` (round, along, the way round's length, a pixel's share), \`shade\` as bright.
vec3 beyond(Air way, float w, float foot, out vec4 at, out float shade) {
  vec2 q = way.from;
  // 1 at the wall, small in the middle. Without the cornered blend: that slowed the shader's build in Firefox
  float rho = clamp(1.0 + kinds(way.shape, q, way.r) / way.r, 0.08, 1.0);
  float deep = 1.2 / rho;
  float step_ = way.r * rho * rho / 1.2; // how far apart two outlines are on the cap
  float ring = line(toLine(deep + w * 0.4) * step_, 0.03, foot) * (1.0 - smoothstep(0.08, 0.16, foot / step_));
  float a = atan(q.y, q.x);
  float spoke = TAU / 10.0 * length(q);
  float rail = line(toLine(a * 10.0 / TAU) * spoke, 0.018, foot) * (1.0 - smoothstep(0.12, 0.25, foot / spoke));
  at = vec4(a / TAU, deep * 1.3 + w, TAU * way.r, foot * max(1.3 / step_, 1.0 / rho));
  vec3 lined = tint(uColours[int(way.colour)], w * 0.06);
  vec3 ringed = tint(uColours[int(way.colour)], floor(deep + w * 0.4 + 0.5) * 0.37 + 0.5);
  // towards the middle all goes into the light at the end: that close together, outlines and panels speckle
  float near_ = smoothstep(0.2, 0.55, rho), end = 1.0 - near_;
  shade = 1.4 * near_;
  return (ringed * ring * 0.8 + lined * rail * 0.45) * near_ + lined * (0.02 + 0.2 * end * end);
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;
  if (hidden(uv)) discard;
  vec3 dir = normalize(uForward + 0.85 * (uv.x * uRight + uv.y * uUp));
  float spread = 1.7 / uRes.y;
  float t = 0.05;
  vec3 glow = vec3(0.0);
  Air air, before_, end_; // before_: the air just short of a way's cut end; end_: what the ray hit there
  float ended = -1.0;     // where it hit, while before_ is being asked for
  bool hit = false;
  for (int j = 0; j < 140; j++) {
    vec3 p = uEye + dir * t;
    air = map(p);
    if (ended > 0.0) {
      before_ = air;
      air = end_;
      t = ended;
      break;
    }
    if (-air.d < 0.0015 * t) {
      hit = true;
      if (air.d < 0.03 || FILL <= 0.0) break;
      // Past a way's cut end: one more look, on the plane it is cut at. Where the step before happened to stop differs
      // from pixel to pixel, and the far tunnel read from there speckled.
      float cutZ = uZ[0] - 3.0;
      for (int i = 1; i < 4; i++)
        if (p.z >= uZ[i] - 3.0) cutZ = uZ[i] - 3.0;
      end_ = air;
      ended = t;
      t = (cutZ - 0.02) / dir.z;
      continue;
    }
    float w = p.z + uBase;
    float mouth = mouthAt(air);
    float hoop = toLine(w / (HOOP * 2.0)) * HOOP * 2.0;
    if (air.kind > 1.5) hoop = 9.0;
    float fade = exp(-t * 0.045 / SIGHT);
    glow += tint(uColours[int(air.colour)], t * 0.05 + floor(w / (HOOP * 2.0)) * 0.23) * dimmed(air) * min(-air.d, 0.4) * fade *
            (exp(-length(vec2(air.d, hoop)) * 9.0) * (1.0 - smoothstep(0.8, 1.3, t * t * spread * 0.5)) + 0.2 * moving(air) * exp(air.d * 3.0) +
             (1.0 + 3.0 * air.lit) * (0.35 + 0.65 * smoothstep(2.0, 12.0, t)) * exp(-length(vec2(air.d, mouth)) * 5.5));
    t += max(-air.d * 0.72, 0.004 * t);
    if (t > FAR) break;
  }
  float d = min(t, FAR);
  vec4 h = slowAt(d);
  float kick = kickAt(d);
  int kind = int(air.colour);
  vec3 hue = uColours[kind];
  vec3 colour = vec3(0.0);
  float coming = h.y * pow(0.5 + 0.5 * cos((d + uTime * 24.0) * TAU / 11.0), 12.0);
  if (hit) {
    vec3 p = uEye + dir * t;
    float w = p.z + uBase;
    float r = length(air.from);
    // a tunnel across is round in another plane: taken as flat on, its lines never went out seen end on
    vec3 n = (air.kind > 1.5 ? vec3(air.side * air.from.y, air.from.x) : vec3(air.from, 0.0)) / -max(r, 1e-3);
    float facing = clamp(abs(dot(n, dir)), 0.0, 1.0);
    float pixel = t * spread / max(facing, 0.3);
    float a = atan(air.from.y, air.from.x);
    float inlaid = line(pattern(kind % 3, a, air.along), 0.014, pixel) * smoothstep(0.3, 0.09, pixel);
    // each way has its own lines round its own middle: they go out towards the seam, not break off at it
    inlaid *= mix(1.0, smoothstep(0.0, 0.45, air.gap), smoothstep(0.0, SPLIT * 0.2, air.in_));
    // a star's lines run along its points and corners, so its straight sides show
    float corner = toLine(atan(air.from.x, air.from.y) * 10.0 / TAU) * TAU / 10.0 * r;
    inlaid = mix(inlaid, line(corner, 0.022, pixel) * smoothstep(0.3, 0.09, pixel), air.star);
    // how much wall along the tunnel one pixel covers, far more than across it where the wall is seen at a slant.
    // Lines that come close together on the screen go out before they shimmer: the rings from 7 pixels apart to 4.
    float foot = t * spread / max(facing, 0.02);
    // the diamonds' and dashes' own spacing along the tunnel
    inlaid *= 1.0 - smoothstep(0.4, 0.65, foot) * (1.0 - air.star);
    // The opening's own sides, through the rock, are plain: a tunnel's lines ran ragged across them. (A hit a little
    // past a tunnel's own wall does not count as one.)
    float sides = smoothstep(0.05, 0.25, air.first - max(air.d, 0.0));
    // Deep in the rock is where a tunnel was cut off at the end of its stretch: rays step past the cut by differing
    // lengths, and lines drawn there made tight shimmering rings. It stays dark.
    sides = max(sides, smoothstep(0.15, 0.35, air.d));
    inlaid *= 1.0 - sides;
    float every = air.kind > 1.5 ? HOOP * 0.6 : HOOP * 2.0;
    float hoop = line(toLine(air.along / every) * every, 0.03, pixel) +
                 0.45 * line(toLine(air.along / every + 0.5) * every, 0.015, pixel);
    hoop *= (1.0 - smoothstep(every / 18.0, every / 10.0, foot)) * (1.0 - sides);
    // the lip where one tunnel's wall meets another's, and the frames of the gaps: a bright line between two colours
    float lip = line(air.gap, 0.035, pixel) * smoothstep(SPLIT * 0.3, SPLIT * 0.55, air.in_);
    float frame = line(air.window, 0.09, pixel);
    float mouth = line(mouthAt(air), 0.075, pixel);
    vec3 pale = mix(hue, vec3(1.0), 0.3);
    // neighbouring lines and hoops take different parts of the palette, and near and far do
    float far_ = t * 0.05 + air.colour * 0.3;
    vec3 lined = tint(hue, far_ + 0.37 * mod(floor((a / TAU + DIRECTION * air.along / 19.2) * 6.0), 6.0));
    vec3 hooped = tint(hue, far_ + 0.55 + 0.29 * floor(air.along / every));
    colour = tint(hue, far_) * (0.012 + 0.03 * pow(1.0 - facing, 2.0));
    colour += lined * inlaid * (0.55 + 1.4 * coming + 0.6 * h.z);
    colour += pale * inlaid * 1.3 * kick;
    colour += hooped * hoop * (0.9 + 1.6 * kick + 1.8 * coming);
    colour += pale * moving(air) * (0.03 + 1.7 * (inlaid + hoop));
    float near_ = 0.35 + 0.65 * smoothstep(2.0, 12.0, t);
    colour += pale * mouth * near_ * (0.55 + air.lit * (4.2 + 1.2 * sin(uTime * 4.0)) + kick);
    colour += hue * kick * 0.012;
    float taken = air.lit * smoothstep(SPLIT * 0.1, SPLIT * 0.4, air.in_) * smoothstep(0.0, 0.9, air.gap) * near_;
    colour += hue * taken * (0.11 + 1.8 * inlaid + 1.4 * hoop);
    colour *= dimmed(air);
    colour += hue * max(lip, frame) * (1.7 + kick + 1.2 * air.lit) * near_;
    // between the lines: panels, the lines' light on the wall beside them, and on an opening's own sides their rims'
    float clear = min(toLine(air.along / every * 2.0) * every * 0.5, pattern(kind % 3, a, air.along));
    clear = mix(clear, min(corner, toLine(air.along / every * 2.0) * every * 0.5), air.star);
    // one call draws the panels, the wall's or, past a way's cut end, the far tunnel's: two made the shader slow to build
    vec4 at = vec4(a / TAU + DIRECTION * air.along / 19.2, air.along, TAU * r, foot);
    float cut = smoothstep(0.03, 0.1, air.d) * min(FILL, 1.0);
    vec4 farAt = at;
    float shade = 0.0;
    vec3 farOff = vec3(0.0);
    if (cut > 0.0) farOff = beyond(before_, before_.along, t * spread, farAt, shade);
    if (cut > 0.5) at = farAt;
    vec3 panel = panels(at.x, at.y, 8.0, at.z, HOOP * 0.5, at.w, uTime);
    vec3 fill = panel * smoothstep(0.02, 0.14, clear);
    fill += lined * exp(-clear * 7.0) * 0.06 + hooped * exp(-toLine(air.along / every) * every * 3.5) * 0.045;
    fill *= (1.0 - sides) * (0.4 + 0.6 * dimmed(air));
    // the openings' own sides: rings from the rim inward, so one looks into them and not at a flat disc
    float inward = line(toLine(air.window / 0.4) * 0.4, 0.022, pixel) * (1.0 - smoothstep(0.05, 0.1, pixel));
    fill += (hue * 0.09 * exp(-air.window * 2.5) + tint(hue, far_ + floor(air.window / 0.4 + 0.5) * 0.37) * inward * 0.4 +
             tint(hue, far_ + 0.6) * (0.015 + 0.08 * exp(-air.gap * 2.5) + 0.06 * smoothstep(0.3, 1.6, air.window))) * sides;
    colour += fill * FILL * (1.0 + 0.5 * kick);
    colour = mix(colour, farOff + panel * shade, cut);
  }
  colour *= exp(-pow(d / (42.0 * SIGHT), 2.0));
  colour += glow * GLOW * GLOW * (0.32 + 0.3 * kick + 0.4 * coming);
  // the far end: a little light that carries the bass, coming nearer; more would fill the far tunnels in
  colour += tint(hue, d * 0.02) * smoothstep(30.0, FAR, d) * (0.004 + 0.09 * h.x + 0.2 * coming);
  outColour = vec4(warmDark(colour + rim(uv)), d); // alpha: how far off, for pane.ts
}
`,W=32,en=12,nn=16,vn=10,tn=7,an=30,ie=4,on=5,In=96,sn=6,Un=6;function ne(e,t){let i=Math.imul(t^2654435769,2246822507)^Math.imul(e+1663821227,3266489909);return i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),((i^i>>>15)>>>0)/4294967296}const rn=e=>{const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function na(e,t=()=>({often:.3,three:.55})){const i=[],a=new Map,l=[[0,0]],c=[];let m=0;function u(f){for(;c.length<=f;){const d=m*W+an;c.push(d),ne(e,m*8+7)<t().often&&c.push(d+W/2),m++}return c[f]}function s(f){i[f]??=ne(e,f*16+1)<t().three;const d=i[f]?3:2,o=(ne(e,f*16+2)-.5)*.9,g=(d===3?[[-2.8,-1.6],[0,3.2],[2.8,-1.6]]:[[-3,0],[3,0]]).map(([y,L])=>[y*Math.cos(o)-L*Math.sin(o),y*Math.sin(o)+L*Math.cos(o)]),[T,R]=p(f),v=Math.floor(ne(e,f*16+3)*5),k=Math.floor(ne(e,f*16+5)*4),b=g.map((y,L)=>(T+1+(v+L*2)%5)%Un),A=g.map((y,L)=>(R+1+(k+L)%(on-1))%on),S=u(f+1)-u(f)>=W;return{z:u(f),ways:g,colours:b,shapes:A,mids:A.map(y=>S?(y+2)%on:-1),own:Math.floor(ne(e,f*16+4)*d),cross:[(ne(e,f*16+6)-.5)*1.6+(ne(e,f*16+8)<.3?Math.PI/2:0),(T+3)%Un,S?1:0]}}const h=(f,d)=>a.get(f)??d.own;function p(f){for(;l.length<=f;){const d=l.length-1,o=s(d),x=h(d,o);l.push([o.colours[x],o.mids[x]<0?o.shapes[x]:o.mids[x]])}return l[f]}const w={time:0,beats:vn,place:vn*W/nn+tn+an-W,index:0,heard:new Float32Array(In*4),kicks:new Float32Array(sn*2).fill(100),forkOf:s,trunkOf:p,wayOf:h,open:()=>w.place<s(w.index).z-.5?w.index:w.index+1,marked:()=>w.place<s(w.index).z+tn?w.index:w.index+1,choose(f){const d=w.open(),o=s(d).ways.length;a.set(d,f<0?0:f>0?o-1:Math.floor(o/2)),l.length=Math.min(l.length,d+1)},step(f,d){w.time+=f;const o=d.bpm/60*W/nn,g=((d.beats*W/nn+tn+an-W-w.place)%W+1.5*W)%W-W/2;for(w.place+=Math.max(.4*o,o+.2*g)*f,w.beats=d.beats;w.place>s(w.index+1).z+2;)w.index++;for(let T=0;T<sn;T++)w.kicks[T*2]+=f;for(d.kicked&&d.presence>.05&&(w.kicks.copyWithin(2,0,(sn-1)*2),w.kicks[0]=0,w.kicks[1]=d.presence),r+=f;r>=1/32;r-=1/32)w.heard.copyWithin(4,0,(In-1)*4),w.heard[0]=d.presence*d.bass,w.heard[1]=d.presence*d.tension,w.heard[2]=d.presence*d.high}};let r=0;return w}const ft={id:"drift",name:"shape drift",range:[0,1],init:.5,wander:0},E=(e,t,i,a,l,c=0,m=0)=>({id:e,name:t,range:[i,a],init:l,moves:c,music:m,wander:0});function Rn(e,t,i,a,l=new Float32Array(e.length)){const c=q("drift"),m=Le(t);return e.forEach(({id:u,range:[s,h],moves:p=0,music:w=0},r)=>{const f=.02+.06*m(),d=m()<.5?-1:1,o=(h-s)*(2*c*p*d*Math.sin(i*f)+w*a);l[r]=Math.min(h,Math.max(s,q(u)+o))}),l}const Re=[E("t.reshape","cornered section",0,1,0,.45),E("t.corners","corners",3,9,5,.4),E("t.sharp","corner sharpness",0,1,.5,.3),E("t.depth","corner depth",0,.4,.18,.3),E("t.width","width",.75,1.35,1,.2,.05),E("t.density","line density",.5,2,1,.15),E("t.thick","line thickness",.5,3,1,.1,.1),E("t.direction","line direction",-1,1,0,.3),E("t.glow","glow",0,2.5,1,.1,.15),E("t.sight","how far one sees",.3,1.8,1,.1),E("t.glimpse","glimpse size",0,1.4,1,.15),E("t.travel","color travel",0,1,1),E("t.bend","bend",0,1.8,1,.3),E("t.forks","forks half way",0,1,.3),E("t.ways","three ways",0,1,.55),E("t.fill","how filled",0,3,1,.064,.027)],de=[E("p.width","width",.8,1.25,1,.2,.05),E("p.twist","twist",-1,1,0,.3),E("p.thick","line thickness",.5,3,1,.1,.1),E("p.spacing","line spacing",.09,.34,.17,.3),E("p.glow","glow",1,3,1,.1,.15),E("p.sight","how far one sees",.3,1.8,1,.1),E("p.reach","how far changes go",0,1,1,.15),E("p.travel","color travel",0,1,1),E("p.sparks","sparks",0,2.5,1,.1),E("p.sides","sides",-3,3,0,0),E("p.round","roundness",-1,1,0,.15),E("p.star","star",0,.25,0,0),E("p.stretched","stretched",0,.7,0,0),E("p.relief","relief depth",-1,1,0,.15),E("p.open","open wall",0,.8,0,0),E("p.cells","cell size",.5,2,1,0),E("p.spiral","spiral",-.3,.3,0,0),E("p.turn","turn",0,1,0,0),E("p.tilt","tilt",-1.2,1.2,0,.1),E("p.scale","scale",.5,1.8,1,.1),E("p.shutter","shutter",0,1,0,0),E("p.apart","rings apart",-3,4,0,0),E("p.fill","how filled",0,3,1,.064,.027)],ut=[de,Re],Y=[E("i.from","first color",0,1,0,.25),E("i.reach","color reach",.1,1,.7,.15),E("i.tint","color in the ice",0,1,1),E("i.faceSize","face size",0,1,.6,.25),E("i.sharpness","sharpness",0,1,.65,.22),E("i.clearness","clearness",0,1,.55,.22),E("i.lampDepth","lamp depth",.1,3,.5,.08),E("i.wetness","wet floor",0,1,.7,.18),E("i.bubbles","bubbles",0,1,.4,.25),E("i.icicles","icicles",0,1,.45,.25),E("i.width","tunnel width",.75,1.4,1,.15),E("i.bend","bend",0,6,1,.06),E("i.hallSize","hall size",9,26,16,.08),E("i.lamps","lamp count",0,1,.55,.2,.1),E("i.bright","lamp light",.4,2,1,.08,.12),E("i.spread","lamp spread",0,1,.45,.22),E("i.drift","lamp travel",0,2,1,.18,.15),E("i.kick","kick light",0,2,1,.07),E("i.orbs","how many",3,9,8,.12),E("i.orbSpeed","light speed",.2,2.5,1,.1),E("i.against","against you",0,1,.35,.18),E("i.tail","tails",.1,5,2.2,.14),E("i.orbGlow","light glow",.05,2,1,.07),E("i.orbLight","light on the ice",0,2,1,.07)],ta={"i.from":"color","i.faceSize":"ice","i.lamps":"lamps","i.orbs":"flying lights"},Pe=[Qe("i.broken","broken ice"),Qe("i.lit","light"),Qe("i.motion","motion")],aa={"i.broken":{faceSize:-.45,sharpness:.35,clearness:-.25,icicles:.45,bubbles:.4},"i.lit":{bright:.6,lamps:.45,kick:.7,orbGlow:.7,orbLight:.7,wetness:.25},"i.motion":{orbSpeed:.9,tail:1.8,against:.35,drift:.9,bend:1.5}},oa=Pe.map(({id:e,name:t})=>Ot(e,t,Object.entries(aa[e]).map(([i,a])=>[i,-a,a]))),ae={id:"from",name:"shapes start",tip:"how far off the walls begin to turn",range:[8,50],init:19,wander:0},ia={spread:.75,groups:3},sa={spread:.65,groups:2},ra=jt.map(e=>({...e,init:ia[e.id]??e.init})),dt=[$t,Vt,ae,...Yt,...ra,ft,...ut.flat(),...Pe,...Y];let ge;function la(e){ge=Zt(e,dt),ge.floor=sa,Jt(ge)}la(Q);const Xe=`
uniform highp int uPaneKind; // 0 none, 1 portal, 2 pane
uniform vec3 uPaneC, uPaneU, uPaneV; // its middle and its two ways, in the eye's own space
uniform float uPaneSize; // its half height
bool inPane(vec2 uv) {
  vec3 ray = vec3(uv * 0.8, 1.0), n = cross(uPaneU, uPaneV);
  float t = dot(uPaneC, n) / dot(ray, n);
  vec3 q = ray * t - uPaneC;
  vec2 p = vec2(dot(q, uPaneU), dot(q, uPaneV));
  if (uPaneKind == 2) return t > 0.0 && length(p) < uPaneSize;
  p = abs(vec2(p.x, p.y / 1.04));
  return t > 0.0 && max(p.x, p.x * 0.5 + p.y * 0.866) < uPaneSize;
}
`,ca=`
uniform vec2 uOpening; // its radius in half screen heights, and whether this is the place seen in it
uniform vec3 uRim;
//#pane
// the same two ways for a window in space, portal or pane (pane.ts)
bool hidden(vec2 uv) {
  if (uPaneKind > 0) return inPane(uv) != (uOpening.y > 0.5);
  return uOpening.x > 0.0 && (length(uv) < uOpening.x) != (uOpening.y > 0.5);
}
vec3 rim(vec2 uv) {
  if (uOpening.y < 0.5) return vec3(0.0);
  float off = (length(uv) - uOpening.x) / (0.006 + 0.012 * uOpening.x);
  return uRim * exp(-off * off);
}
`,ha=`
// its 16 colours in a row. A texture, not an array of uniforms: read at a computed place in several spots, an array put
// the first picture off by 0.2 s on Direct3D
uniform sampler2D uPal;
vec3 paletteAt(float x) {
  float at = 15.0 * (1.0 - abs(mod(x, 2.0) - 1.0));
  return textureLod(uPal, vec2((at + 0.5) / 16.0, 0.5), 0.0).rgb;
}
float cornerAt(float a, float n, float sharp) {
  float wave = cos(a * n);
  return mix(wave, asin(clamp(wave, -1.0, 1.0)) * 0.6366, sharp);
}
// between whole numbers of corners, the two sections either side are mixed: a part corner would leave a seam
float cornered(vec2 p, float r, float n, float sharp, float depth) {
  float a = atan(p.x, p.y), k = floor(n);
  float out_ = 1.0 + depth * mix(cornerAt(a, k, sharp), cornerAt(a, k + 1.0, sharp), n - k);
  return (length(p) - r * out_) * 0.75;
}
float chance(vec2 cell) { return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453); }
// A wall between its main lines: panels in dim hues from all along the palette, each with finer lines of one of four
// kinds. u goes once round the wall in 0 to 1, many panels to it; w runs along it. around: the wall's length round.
// foot: how much wall a pixel covers. The fine lines go out while they are still some pixels apart, so none shimmers far
// off, and then the panels themselves.
vec3 panels(float u, float w, float many, float around, float long_, float foot, float time) {
  vec2 at = vec2(u * many, w / long_);
  vec2 cell = vec2(mod(floor(at.x), many), mod(floor(at.y), 360.0));
  vec2 size = vec2(around / many, long_);
  vec2 p = (fract(at) - 0.5) * size;
  vec2 in_ = size * 0.5 - abs(p); // from the panel's sides
  float side = min(in_.x, in_.y);
  float h = chance(cell), kind = fract(h * 17.3); // one hash for all that differs: each more slowed the first picture
  // frames in frames, slanting lines or rings, one formula for all three; or a field of dots
  float gap = 0.22;
  float along_ = kind < 0.4 ? side : kind < 0.65 ? (p.x + (h < 0.5 ? p.y : -p.y)) * 0.7 : length(p);
  float d = kind < 0.85 ? abs(fract(along_ / gap) - 0.5) * gap : length(fract(p / gap) - 0.5) * gap;
  float wide = max(0.009, foot * 0.7);
  float fine = exp(-d * d / (wide * wide)) * (1.0 - smoothstep(gap / 8.0, gap / 4.0, foot)) * step(0.07, side);
  float edge = exp(-side * side / (wide * wide)) * (1.0 - smoothstep(0.03, 0.07, foot));
  vec3 hue = paletteAt(h * 2.0 + time * 0.02);
  // lit from one of its sides, so no panel is a flat card
  float fall = 0.45 + 1.1 * clamp(0.5 + (h < 0.5 ? p.x / size.x : p.y / size.y), 0.0, 1.0);
  float body = (0.006 + 0.022 * fract(h * 47.1)) * fall;
  return hue * (body * smoothstep(0.0, 0.05, side) + 0.17 * fine + 0.06 * edge) * (1.0 - smoothstep(long_ * 0.12, long_ * 0.3, foot));
}
`,pt=(e,t)=>qe(e.fragment.replace("//#opening",ca.replace("//#pane",Xe)+ha),t),ve=e=>e.map(t=>t/Math.hypot(...e)),xe=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],fa=3744,Nn=[0,3,5,8,11,13],We={arrowleft:-1,arrowup:0,arrowright:1};let Se;const ua={name:"branches",fragment:ea.replace("void main()",()=>`${Qt}void main()`),fine:1.25,controls:Re.map(e=>e.id),shape:Re,help:"← ↑ → the way at the next fork",create(e){const t=na(e,()=>({often:q("t.forks"),three:q("t.ways")})),i=new Float32Array(Re.length);Se=t;const a=new Float32Array(ie),l=new Int32Array(ie),c=new Int32Array(ie),m=new Float32Array(ie*12),u=new Float32Array(ie*4),s=new Float32Array(ie),h=new Float32Array(Nn.length*3);let p=t.beats;const w={x:0,y:0};return{step({dt:r,beats:f,bpm:d,strength:o}){const x=b=>Math.min(1,b*o);if(ze())t.step(r,{beats:f+vn,bpm:d,presence:U.presence,bass:x(U.feel.bass),tension:x(U.feel.tension),high:x(U.feel.high),kicked:U.clock.kicked});else{const b=lt*ct(1),A=p;p+=r*b/60;const S=(p+.5)%1;t.step(r,{beats:p,bpm:b,presence:.75,bass:.2+.7*Math.exp(-S*4),tension:Math.max(0,(p%16-12)/4),high:.3,kicked:Math.floor(p)>Math.floor(A)})}const g=t.forkOf(t.index),T=g.ways[t.wayOf(t.index,g)],R=t.place-g.z,v=(rn((R+11)/en)-rn(R/en))/11,k=Math.exp(-r/.45);w.x=T[0]*v*.7*(1-k)+w.x*k,w.y=T[1]*v*.7*(1-k)+w.y*k},draw(r,f,d){const o=t.forkOf(t.index),x=t.wayOf(t.index,o),g=t.marked();for(let y=0;y<ie;y++){const L=t.forkOf(t.index+y);a[y]=L.z-t.place,l[y]=L.ways.length,c[y]=t.wayOf(t.index+y,L),L.ways.forEach(([z,N],_)=>m.set([z,N,L.colours[_],L.shapes[_]],y*12+_*4)),u.set([...L.cross,0],y*4),s[y]=L.mids[c[y]]}const T=Me();Rn(Re,e,t.time,t.heard[0],i),Nn.forEach((y,L)=>h.set(Ke(T.slice(3*y,3*y+3)),3*L));const R=rn((t.place-o.z)/en),v=t.time,k=ve([w.x+d.x*.5+.05*Math.sin(v*.23),w.y+d.y*.35+.035*Math.sin(v*.17),1]),b=.16*Math.sin(v*.11)+.08*Math.sin(v*.067+2),A=ve(xe([Math.sin(b),Math.cos(b),0],k)),S=xe(k,A);n.uniform2f(r.u("uRes"),f.width,f.height),n.uniform3f(r.u("uEye"),o.ways[x][0]*R,o.ways[x][1]*R,0),n.uniform3fv(r.u("uRight"),A),n.uniform3fv(r.u("uUp"),S),n.uniform3fv(r.u("uForward"),k),n.uniform1f(r.u("uBase"),t.place%fa),n.uniform1fv(r.u("uZ"),a),n.uniform1iv(r.u("uCount"),l),n.uniform1iv(r.u("uTaken"),c),n.uniform4fv(r.u("uWays"),m),n.uniform4fv(r.u("uCross"),u),n.uniform1fv(r.u("uMid"),s),n.uniform2fv(r.u("uTrunk"),t.trunkOf(t.index)),n.uniform1i(r.u("uChosen"),c[g-t.index]),n.uniform1i(r.u("uLit"),g-t.index),n.uniform3fv(r.u("uColours"),h),n.uniform1fv(r.u("uShape"),i),n.uniform4fv(r.u("uHeard"),t.heard),n.uniform2fv(r.u("uKicks"),t.kicks),n.uniform1f(r.u("uTime"),v%1100)},key(r){return r in We?(t.choose(We[r]),!0):!1}}}},da=`#version 300 es
// The ice tunnel and its halls; a hall is the same tunnel opened wide. One march finds the ice (broken walls, icicles); a ray
// that meets the wet floor first is mirrored there and marches on: the one real reflection. At the ice: each flat face's
// reflection is looked up on an ideal tube (the cheap trick), and a few steps into the ice pick up the lamps behind it and
// its trapped bubbles.
precision highp float;
precision highp sampler3D;

#define FAR 70.0
#define FLOOR -1.0
#define PILLARS 4
#define HALL_LAMPS 5
#define ORBS 12
#define GROWN 2.7  // how much bigger a hall's faces are than the tunnel's: far less than its radius, so there are many more
#define TAU 6.2831853

uniform vec2 uRes;
uniform sampler3D uNoise;     // smooth lumps, in g the same ones shifted: two unlike values from one read
uniform sampler2D uLight;     // the lamps over (along the tunnel, round it)
uniform vec3 uEye, uRight, uUp, uForward;
uniform float uBase;          // the place of the light picture's near end
uniform vec4 uBends;          // the seed's phases
uniform float uTime, uHigh, uGlow;
uniform vec3 uColA, uColB;    // the chamber's two colors
uniform vec2 uHall;           // where the hall ahead or around begins and ends
uniform float uFlood;         // a drop's light through the whole place
uniform float uRow, uCell;    // the ice lattice's row at the eye, and a row's length
uniform vec3 uIce;            // the colour of the ice's own body
// the sliders (iceShape.ts)
uniform float uFaceSize, uSharpness, uClearness, uLampDepth, uWetness, uBubbles, uIcicles, uWidth, uBend, uHallSize;
uniform float uMouth;         // units over which a hall opens, and closes again
uniform vec4 uPillar[PILLARS];  // x from the tunnel's middle, z, thickness at its waist
uniform int uPillars;           // how many stand
uniform vec4 uHallLamp[HALL_LAMPS];  // behind a hall's walls: where, and how far it lights
uniform vec3 uHallHue[HALL_LAMPS];
// the flying lights (iceOrbs.ts)
uniform vec4 uOrb[ORBS];      // head, and its size
uniform vec3 uOrbTail[ORBS];  // where its tail ends
uniform vec4 uOrbHue[ORBS];   // its light, and how far that reaches
uniform int uOrbs;
uniform float uOrbGlow, uOrbLight;
out vec4 outColour;
//#opening

vec3 faceId;      // which face of ice map() last found
float faceEdge;   // and how near that face's edge
float cometHead;  // how much of the light comet() last found was its head
vec3 hash3(vec3 p) {
  uvec3 q = uvec3(ivec3(p) + 100000) * uvec3(1597334673u, 3812015801u, 2798796415u);
  uint n = q.x ^ q.y ^ q.z;
  return vec3(uvec3(n * 1597334673u, n * 3812015801u, n * 2798796415u)) / 4294967295.0;
}

// the tunnel's middle and its radius at a place
vec2 middle(float z) {
  return uBend * vec2(1.5 * sin(z * 0.071 + uBends.x) + 0.8 * sin(z * 0.033 + uBends.y), 0.18 * sin(z * 0.047 + uBends.z));
}
float radius(float z) { return uWidth * (2.45 + 0.45 * sin(z * 0.11 + uBends.w) + 0.25 * sin(z * 0.27 + uBends.x)); }

// how much of a hall a place is, 0 in the tunnel to 1
float hallness(float z) {
  return smoothstep(uHall.x, uHall.x + uMouth, z) * (1.0 - smoothstep(uHall.y - uMouth, uHall.y, z));
}
// the way along the wall: longer than the way along z where the wall falls away or closes, so that faces there are not
// drawn out (iceShow.ts hands the lattice on past a hall by the same sum)
float along(float z) {
  return z + (uHallSize - 2.45) * (smoothstep(uHall.x, uHall.x + uMouth, z) + smoothstep(uHall.y - uMouth, uHall.y, z));
}
float bore(float z) { return mix(radius(z), uHallSize, hallness(z)); }

// hanging from the tunnel's ceiling: one spike to a cell at most, thick clusters here and bare ice there
float icicles(vec3 p, vec2 q, float r) {
  float top = sqrt(max(r * r - q.x * q.x, 0.0));
  if (q.y < top - 2.0 || abs(q.x) > r * 0.92) return 1e3;
  const float cell = 0.7;
  vec2 g = vec2(q.x, p.z) / cell;
  vec2 id = floor(g);
  vec3 h = hash3(vec3(id, 7.0));
  vec2 off = (fract(g) - 0.5 - (h.xy - 0.5) * 0.35) * cell;
  float edge = (0.5 - max(abs(fract(g.x) - 0.5), abs(fract(g.y) - 0.5))) * cell + 0.06;
  float cluster = smoothstep(-0.2, 0.9, sin(id.y * 0.53 + uBends.y) + 0.7 * sin(id.x * 1.3 + id.y * 0.19));
  float len = cluster * (0.2 + 1.0 * h.z * h.z * h.z) + 0.05;
  if (h.z < 1.0 - uIcicles) return edge;
  float cy = sqrt(max(r * r - pow((id.x + 0.5) * cell, 2.0), 0.0)) + 0.4;
  float down = cy - q.y; // from the root
  len *= 0.1 + 2.0 * uIcicles; // more of them, and longer
  float thick = 0.19 * (0.3 + 1.55 * uIcicles) * (1.0 - clamp(down / (len + 0.45), 0.0, 1.0)) + 0.004;
  // four flat sides, as the walls have
  float d = max((abs(off.x) + abs(off.y)) * 0.8 - thick, down - len - 0.45);
  return min(d * 0.8, edge);
}

// One lattice of flat triangles round the tube, each corner pushed in or out by chance: the signed depth of the ice
// there. around: cells in a turn; len: a cell's length.
float shards(float angle, float v, float around, float salt, float inward, out vec3 id, out float edge) {
  float wide = TAU / around;
  float u = angle / wide;
  float col = floor(u);
  // across a cell by the chord, not by the angle: so that a face is flat
  float fx = 0.5 + 0.5 * tan((u - col - 0.5) * wide) / tan(wide * 0.5);
  float row = floor(v);
  vec2 f = vec2(fx, v - row);
  float flip = step(0.5, hash3(vec3(mod(col, around), row, salt + 1.0)).x);
  if (flip > 0.5) f.x = 1.0 - f.x;
  float far_ = step(1.0, f.x + f.y);
  vec2 a = mix(vec2(0.0), vec2(1.0), far_);
  vec2 b = vec2(1.0, 0.0), c = vec2(0.0, 1.0);
  float ha = hash3(vec3(mod(col + mix(a.x, 1.0 - a.x, flip), around), row + a.y, salt)).y;
  float hb = hash3(vec3(mod(col + mix(b.x, 1.0 - b.x, flip), around), row + b.y, salt)).y;
  float hc = hash3(vec3(mod(col + mix(c.x, 1.0 - c.x, flip), around), row + c.y, salt)).y;
  vec2 w = far_ > 0.5 ? vec2(1.0 - f.y, 1.0 - f.x) : f;
  id = hash3(vec3(mod(col, around), row, salt + 2.0 + far_));
  edge = min(min(w.x, w.y), abs(1.0 - w.x - w.y) * 0.7);
  return (ha + (hb - ha) * w.x + (hc - ha) * w.y - 0.5) * inward;
}

// broken ice round a tube: two lattices that cut into each other, whose crossings are the sharp creases
float broken(float len, float angle, vec2 v, float r, vec2 around, vec2 amp, float back) {
  vec3 idA, idB;
  float edgeA, edgeB;
  float turnA = floor(angle / (TAU / around.x)) * (TAU / around.x) + 0.5 * TAU / around.x;
  float angleB = angle + 0.37;
  float turnB = floor(angleB / (TAU / around.y)) * (TAU / around.y) + 0.5 * TAU / around.y;
  float a = r + shards(angle, v.x, around.x, 11.0, amp.x, idA, edgeA) - len * cos(angle - turnA) / cos(0.5 * TAU / around.x);
  // back: how far the second lattice stands behind the first, and so how rarely its shards cut in
  float b = r + back + shards(angleB, v.y, around.y, 23.0, amp.y, idB, edgeB)
    - len * cos(angleB - turnB) / cos(0.5 * TAU / around.y);
  faceId = a < b ? idA : idB;
  faceEdge = a < b ? edgeA : edgeB;
  return min(a, b);
}

// distance to the wall of ice, from inside: the tunnel's, whose radius a hall opens wide. Where it is opening, the
// tunnel's faces draw back and the hall's, bigger and more of them round it, come in: both flat, so it stays broken ice.
// A hall's pillars, where roof and floor have grown together, are the same broken faces turned to look outwards.
// One loop over all of them, its end not known to the compiler, so that broken() is built once: the first picture waits
// on the shader
float wallAt(vec3 p, vec2 q) {
  float s = hallness(p.z);
  float r = mix(radius(p.z), uHallSize, s);
  float len = length(q);
  float reach = mix(1.3, 4.5, s);
  bool inner = len < r - reach; // nothing of the wall comes this far in
  float d = inner ? r - reach - len + 0.4 : 1e3;
  float m = mix(1.0, GROWN, s);
  float z = 0.0, bent = 0.0, row = 0.0, steep = 1.0;
  if (!inner) {
    float angle = atan(q.y, q.x);
    // the lattices are pulled out of true, or the faces read as a tiled pattern and not as something broken
    // the tunnel's lumps and the hall's bigger ones, each read at its own fixed scale and the two mixed. Read at one scale
    // that grew with s, the place in the noise was p / m: far down the flight a hair's change of s moved it by whole
    // lumps, and the walls where a hall opens or closes, the far ones, broke into sand. Mixed only where both lattices
    // stand, so that nowhere else pays for two
    vec3 at = vec3(q * 0.11, p.z * 0.09);
    vec2 pull = vec2(0.0);
    float grown = clamp((s - 0.15) / 0.7, 0.0, 1.0);
    if (grown < 1.0) pull = (1.0 - grown) * vec2(1.8, 0.7) * (textureLod(uNoise, at + 0.37, 0.0).rg - 0.5);
    at /= GROWN;
    if (grown > 0.0) pull += grown * vec2(1.8 * GROWN, 0.7 / GROWN) * (textureLod(uNoise, at + 0.37, 0.0).rg - 0.5);
    z = along(p.z) + pull.x;
    bent = angle + pull.y;
    row = uRow + (z - uEye.z) / uCell;
    // where the wall closes it stands steeply across the way, and the step is shortened by its slope. Where it opens
    // it only falls away from a ray going on, which cannot step through it
    float b = clamp((p.z - uHall.y) / uMouth + 1.0, 0.0, 1.0);
    float slope = 6.0 * b * (1.0 - b) * (uHallSize - 2.45) / uMouth;
    steep = sqrt(1.0 + slope * slope);
  }
  float jag = 0.5 + 0.8 * uSharpness;
  float half_ = 0.5 * (uHallSize - FLOOR);
  for (int k = 0; k < 2 + uPillars; k++) {
    float far = len, turn = bent, out_ = r, back = mix(-0.15, 1.0, uFaceSize), side = 1.0, slope = steep;
    vec2 v = vec2(row, row * 1.6 + 7.3), around = vec2(7.0, 11.0), amp = jag * vec2(1.1, 1.3);
    if (k == 0) {
      if (inner || s >= 0.85) continue; // drawn back so far that the hall's faces hide it
      out_ += 5.0 * s;
    } else if (k == 1) {
      if (inner || s <= 0.15) continue;
      v = vec2(row / GROWN + 3.0, row / GROWN * 1.6 + 11.3);
      out_ += 8.0 * (1.0 - s);
      around = vec2(19.0, 29.0);
      amp *= GROWN;
      back *= GROWN;
    } else {
      if (s <= 0.5) continue;
      vec4 c = uPillar[k - 2];
      vec2 o = vec2(q.x - c.x, p.z - c.y);
      far = length(o);
      float up = clamp(abs(q.y - FLOOR - half_) / half_, 0.0, 1.0);
      out_ = c.z * (1.0 + 1.4 * pow(up, 6.0)); // flares only near roof and floor
      float near = far - out_ - 2.0;
      if (near > 0.3) {
        d = min(d, near);
        continue;
      }
      turn = atan(o.y, o.x);
      float lift = (q.y + float(k) * 5.3) / (uCell * 1.4);
      v = vec2(lift, lift * 1.6 + 7.3);
      amp = jag * vec2(1.4, 1.6);
      back = 0.5;
      side = -1.0;
      float lean = 8.4 * c.z * pow(up, 5.0) / half_;
      slope = sqrt(1.0 + lean * lean);
    }
    vec3 id = faceId;
    float edge = faceEdge;
    float ice = side * broken(far, turn, v, out_, around, amp, back) / slope;
    if (ice < d) d = ice;
    else {
      faceId = id;
      faceEdge = edge;
    }
  }
  return d;
}

float map(vec3 p, out float icicle) {
  vec2 q = p.xy - middle(p.z);
  float s = hallness(p.z);
  float wall = wallAt(p, q);
  icicle = 0.0;
  // the tunnel's icicles, and in a hall the same ones grown with its faces
  float cone = 1e3;
  float m = s > 0.9 ? GROWN : 1.0;
  if (s < 0.3 || s > 0.9) cone = icicles(p / m, q / m, (s > 0.9 ? uHallSize : radius(p.z)) / m) * m;
  if (cone < wall) {
    icicle = 1.0;
    wall = cone;
  }
  return wall;
}

vec3 lamps(vec3 p, float lod) {
  vec2 q = p.xy - middle(p.z);
  vec2 uv = vec2((p.z - uBase) / 64.0, atan(q.y, q.x) / TAU);
  vec3 c = textureLod(uLight, uv, lod).rgb;
  // a lamp's heart stays colored: unbounded it burns into a flat pale patch
  return c / (1.0 + 0.4 * max(c.r, max(c.g, c.b)));
}

// a hall's great lamps behind its walls, on one face: each takes the face or leaves it, so whole faces light one after
// another. A face turned to a lamp mirrors it too
vec3 great(vec3 p, vec3 lean, vec3 r, vec3 face) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < HALL_LAMPS; i++) {
    float reach = uHallLamp[i].w;
    vec3 to = uHallLamp[i].xyz - p;
    float far = length(to);
    to /= far;
    float takes = smoothstep(reach, reach * 0.75, far + (face.y - 0.5) * reach * 0.7);
    if (takes == 0.0) continue;
    // lime, cyan and pink are many times as bright to the eye as blue at the same strength. Spread over every face as blue
    // is, they left a hall pale with no dark in it: the lighter the hue, the less of it fills, and the fewer faces take it
    float deep = min(1.0, 0.25 * max(uHallHue[i].r, max(uHallHue[i].g, uHallHue[i].b))
      / max(dot(uHallHue[i], vec3(0.2, 0.7, 0.1)), 1e-4));
    sum += uHallHue[i] * takes * deep * (0.09 * deep + 0.9 * pow(face.x, 2.0 / deep) * (0.3 + abs(dot(lean, to)))
      + 1.4 * pow(max(dot(r, to), 0.0), 12.0));
  }
  return sum;
}

// one flying light as a ray sees it: a soft comet, its head brightest, thinning to nothing along its tail. limit: where
// the ray ends; soft: how much a rough mirror blurs it
float comet(int i, vec3 o, vec3 d, float limit, float soft) {
  vec3 a = uOrb[i].xyz, u = uOrbTail[i] - a, w = o - a;
  float along_ = dot(d, u), len2 = dot(u, u);
  float s = clamp((dot(u, w) - along_ * dot(d, w)) / max(len2 - along_ * along_, 1e-4), 0.0, 1.0);
  vec3 q = a + u * s;
  float t = max(dot(q - o, d), 0.0);
  float off = length(o + d * t - q);
  // no wider to the eye close by than a little way off: a passing light stays a comet and never turns into haze
  float thin = 1.0 - s;
  float head = pow(thin, 14.0);
  float size = min(uOrb[i].w + 0.006 * t, 0.02 + 0.033 * t) * (1.0 - 0.7 * s) * (1.0 + 0.4 * head) + soft * t;
  float x = off / size;
  float glow = exp(-x * x) * 3.6 + 0.3 / (1.0 + x * x * 0.6) * exp(-off * 3.0);
  cometHead = 5.0 * head * exp(-x * x * 1.6);
  float show = smoothstep(-0.3, 0.3, limit - t) * exp(-t * 0.025);
  cometHead *= show;
  return glow * (0.04 + 0.96 * thin * thin) * show + cometHead;
}

// how much of a light's reach a place is in
float within(int i, float far) {
  float x = clamp(1.0 - far / uOrbHue[i].w, 0.0, 1.0);
  return x * x;
}

// the flying lights on one flat face: the shine that runs over it as each passes (broken at the face's edges, so it jumps to
// the next), and the light that soaks in from the side. Their mirror images are drawn with the lights themselves, below
vec3 flown(vec3 p, vec3 lean, vec3 r, vec3 behind, vec3 face, float cloud) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < uOrbs; i++) {
    vec3 to = uOrb[i].xyz - p;
    float far = length(to);
    float near = within(i, far);
    float shine = 0.0;
    if (near > 0.0) {
      to /= far;
      float turned = max(dot(lean, to), 0.0);
      // gathered close round the light, so that a pool of it is seen to move from face to face
      float close_ = far * 4.8 / uOrbHue[i].w;
      shine = near / (1.0 + 0.22 * close_ * close_)
        * (0.9 * turned * turned * turned * (0.1 + face.x * face.x) + 4.0 * pow(max(dot(r, to), 0.0), 16.0))
        + within(i, length(uOrb[i].xyz - behind) * 1.9) * 0.8 * cloud * cloud;
    }
    sum += uOrbHue[i].rgb * shine;
  }
  return sum * uOrbLight;
}

// what a mirroring face shows: where its ray would leave an ideal tube, the lamp behind that place
vec3 mirrored(vec3 p, vec3 d, float lod) {
  vec2 q = p.xy - middle(p.z);
  float r = bore(p.z) + 0.35;
  float a = max(dot(d.xy, d.xy), 1e-4);
  float b = dot(q, d.xy);
  float t = (-b + sqrt(max(b * b - a * (dot(q, q) - r * r), 0.0))) / a;
  t = clamp(t, 0.0, 60.0); // a face that stands outside the tube (a hall's can) looks up where it is
  vec3 hit = p + d * t;
  return lamps(hit, lod + t * 0.02) * exp(-t * 0.03);
}

// into the ice: the lamps behind it seen bent by the face, and the bubbles that catch their light
vec3 inside(vec3 p, vec3 d, float detail) {
  vec3 sum = vec3(0.0);
  vec3 through = vec3(1.0);
  for (int k = 0; k < 5; k++) {
    float depth = 0.08 + float(k) * 0.22 + float(k * k) * 0.02;
    vec3 s = p + d * (depth + uLampDepth - 0.5);
    vec3 sharp = lamps(s, 0.6 + 0.2 * float(5 - k));
    vec3 soft = lamps(s, 3.6);
    sum += through * (sharp * 0.3 * float(k) / 4.0 + soft * 0.06);
    // one bubble to a cell, drawn where the bent ray passes it
    vec3 g = s * 4.5;
    vec3 id = floor(g);
    vec3 h = hash3(id);
    if (h.x < 0.5 * uBubbles * uBubbles) {
      vec3 to = id + 0.3 + 0.4 * h.yzx - g;
      float off = length(to - d * dot(to, d));
      float size = (0.06 + 0.2 * h.z * h.z) * (0.4 + 1.5 * uBubbles);
      float disc = smoothstep(size, size * 0.7, off) * (0.25 + 0.75 * smoothstep(size * 0.45, size * 0.9, off));
      float wink = 1.0 + uHigh * 3.0 * step(0.8, h.y) * (0.5 + 0.5 * sin(uTime * 13.0 + h.z * 90.0));
      sum += through * disc * detail * wink * (soft * 0.9 + sharp * 0.4 + uIce * 0.11);
    }
    through *= clamp(vec3(0.754, 0.854, 0.915) + (uClearness - 0.55) * vec3(0.55, 0.4, 0.3), 0.0, 1.0); // red dies first in ice, blue goes deepest
  }
  return sum;
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;
  if (hidden(uv)) discard;
  vec3 dir = normalize(uForward + 0.8 * (uv.x * uRight + uv.y * uUp));
  vec3 from = uEye;
  float floorAt = dir.y < -0.001 ? (FLOOR - from.y) / dir.y : 1e5;
  float t = 0.05, travelled = 0.0;
  vec3 sight = dir;     // the ray as it left the eye
  float frosted = 0.0;  // the floor's frost where the ray met it
  float rime = 1.0;     // and in a hall its grain, on the light that lies on it
  float wet = 1.0;      // what the floor's mirror lets through
  vec3 onFloor = vec3(0.0);
  float icicle = 0.0, edge = 1.0;
  vec3 face = vec3(0.5);
  // one loop marches the ray and then takes the normal's four samples, so map is compiled once
  vec3 n = vec3(0.0), p = vec3(0.0);
  int sampled = -1;
  bool found = false;
  float outside = 0.0;  // the farthest the ray was seen outside the ice
  for (int j = 0; j < 150; j++) {
    vec3 e = 2.0 * vec3(((sampled + 3) >> 1) & 1, (sampled >> 1) & 1, sampled & 1) - 1.0;
    float ice;
    // the four samples stand close together: the edges between faces stay sharp. Far off they stand wider: the card mixes
    // the noise's texels in steps of 1/256 of one, and samples only a few steps apart read those steps as little square
    // faces that mirror the lamps
    float apart = min(0.004 + 0.0001 * (t + travelled) * (t + travelled), 0.15);
    float d = map(sampled < 0 ? from + dir * t : p + e * apart, ice);
    if (sampled >= 0) {
      n += e * d;
      if (++sampled == 4) break;
    } else if (d < -0.0016 * (t + travelled) && j < 144) {
      // a leaning or warped face's distance can be more than there really is, and a step goes in through it. Taken as a
      // hit there, far pillars broke into slanted streaks: halve back towards the face instead
      t = 0.5 * (outside + t);
    } else if (d < 0.002 * (t + travelled)) {
      found = true;
      icicle = ice;
      face = faceId;
      edge = faceEdge;
      p = from + dir * t;
      sampled = 0;
    } else {
      outside = t;
      t += d * 0.75;
      if (t > floorAt) { // the wet floor, before any ice
        vec3 f = from + dir * floorAt;
        vec2 q = vec2(f.x - middle(f.z).x, f.z);
        float fade = exp(-floorAt * 0.06);
        float frost = smoothstep(0.56, 0.7, textureLod(uNoise, vec3(q * 0.15, 0.2), 0.0).r);
        vec2 ripple = vec2(
          sin(q.x * 3.0 + 2.0 * sin(q.y * 1.3) + uTime * 0.9) + sin(q.y * 2.1 - q.x * 1.5 - uTime * 0.7),
          sin(q.y * 2.6 + 2.0 * sin(q.x * 1.7) - uTime * 1.1) + sin(q.x * 2.4 + q.y + uTime * 0.5));
        // wet, uneven ice, in the tunnel as in a hall: tipped in lumps and dry in patches, so that it holds no clean mirror
        // line. As a clean mirror the tunnel's floor doubled everything above it and read as a rosette, not as a floor
        vec2 lumps = vec2(textureLod(uNoise, vec3(q * 0.22, 0.8), 0.0).r, textureLod(uNoise, vec3(q * 0.22, 0.35), 0.0).r) - 0.5;
        float dry = smoothstep(0.42, 0.6, textureLod(uNoise, vec3(q * 0.11, 0.55), 0.0).r);
        vec2 tilt = ripple * 0.022 * fade + lumps * 0.7;
        vec3 up = normalize(vec3(tilt.x, 1.0, tilt.y));
        frosted = max(frost, dry);
        // the floor where it is not mirror: rime, dark but for its crystals. Lit evenly it read as flat grey fog
        vec2 warp = vec2(textureLod(uNoise, vec3(q * 0.37, 0.45), 0.0).r, textureLod(uNoise, vec3(q * 0.41, 0.95), 0.0).r); // or the grain repeats as dots
        float grain = 0.6 * textureLod(uNoise, vec3(q * 1.3 + warp * 2.6, 0.15), 0.0).r + 0.4 * textureLod(uNoise, vec3(q.yx * 4.1 - warp * 3.7, q.x * 0.13), 0.0).r;
        float crystal = smoothstep(0.48, 0.66, grain);
        rime = mix(1.0, 0.12 + 1.5 * crystal * crystal * crystal, fade);
        vec3 near = lamps(vec3(f.x, f.y - 0.1, f.z), 2.6);
        onFloor = (near * (0.024 + 0.08 * frost) + uIce * 0.035 * frost) * rime;
        // where the floor ends: a bright line of wet rime at the foot of the walls, seen in the dark too
        float foot = wallAt(f, f.xy - middle(f.z));
        // a band at the foot only: further in under the ice it is not floor any more
        float shore = smoothstep(0.16, 0.04, foot) * smoothstep(-0.25, -0.05, foot) * fade *
          (0.6 + 1.2 * smoothstep(0.38, 0.62, textureLod(uNoise, vec3(q * 0.6, 0.6), 0.0).r));
        onFloor += shore * (near * 0.7 + mix(uIce * 0.45, uColA * 0.5, 0.4));
        float facing = max(-dot(dir, up), 0.0);
        wet = uWetness * (0.65 + 0.57 * pow(1.0 - facing, 3.0)) * (1.0 - 0.5 * frost) * (0.4 - 0.33 * dry);
        onFloor += uIce * 0.03 * dry * rime;
        from = f;
        travelled = floorAt;
        dir = reflect(dir, up);
        dir.y = abs(dir.y);
        floorAt = 1e5;
        t = 0.04;
        outside = t;
      }
      if (t + travelled > FAR) break;
    }
  }
  float total = found ? t + travelled : FAR;
  vec3 colour = vec3(0.0);
  float hall = 0.0;
  vec3 mirrorRay = vec3(0.0);  // the face's mirrored ray, and how much of a light it shows in it
  float mirrorShare = 0.0;
  if (found) {
    // a crease can give all four samples the same: a normal of nothing would be a broken pixel, spread by the glow
    n = dot(n, n) > 0.0 ? normalize(n) : -dir;
    if (dot(n, dir) > 0.0) n = -n;
    hall = hallness(p.z);
    float near = exp(-total * 0.04); // far faces would only sparkle
    // down the narrow tunnel the far glints are put out, or the flying lights are lost among them
    float glint = mix(exp(-max(total - 6.0, 0.0) * 0.13), 1.0, hall);
    // each face is flat, and leans its own little way: its piece of the reflection jumps at the edge to the next one's
    vec3 lean = normalize(n + (face - 0.5) * (0.1 + 0.6 * uSharpness));
    if (dot(lean, dir) > -0.05) lean = n;
    float facing = clamp(-dot(lean, dir), 0.0, 1.0);
    float fresnel = 0.035 + 0.965 * pow(1.0 - facing, 4.0);
    vec3 bent = refract(dir, lean, 0.76);
    vec3 r = reflect(dir, lean);
    vec3 behind = lamps(p - n * uLampDepth, 2.8);
    if (icicle > 0.5) {
      // a clear spike: bright at its turned-away sides, the light behind it gathered inside
      colour = behind * (0.2 + 1.0 * pow(1.0 - facing, 2.0)) + lamps(p + bent * 0.5, 1.0) * 0.35;
      colour += uIce * 0.085 * (0.1 + pow(1.0 - facing, 2.0));
    } else {
      colour = inside(p, bent, near) * (0.45 + 1.1 * face.z);
      // glacier ice: cloudy inside, its own blue green where it is thick, and light caught along the breaks
      float cloud = textureLod(uNoise, (p + bent * 0.9) * 0.23, 0.0).r;
      cloud = smoothstep(0.35, 0.75, cloud);
      float rim = exp(-edge * 11.0) * (0.3 + 1.1 * uSharpness);
      vec3 glacier = uIce * 0.065;
      cloud *= 0.95 + (0.55 - uClearness) * 2.0;
      colour += glacier * (0.06 + 1.3 * cloud * cloud + 0.7 * rim) * (0.15 + 1.7 * face.x * face.x) * (0.3 + facing);
      colour += behind * (0.22 * cloud + 0.3 * rim) * face.z;
    }
    mirrorRay = r;
    mirrorShare = (0.5 + 1.1 * face.y) * near * (icicle > 0.5 ? 0.5 : 0.85) * mix(0.5 * glint, 1.0, hall);
    float murk = textureLod(uNoise, p * 0.45, 0.0).r;
    colour += flown(p, lean, r, p - n * uLampDepth, face, smoothstep(0.35, 0.75, murk)) * near * (icicle > 0.5 ? 0.5 : 0.85)
      * mix(0.1 + 0.2 * glint, 1.0, hall); // their own light on the faces drowned them
    colour += mirrored(p, r, 0.0) * (0.12 + fresnel * 2.2) * (0.45 + 0.55 * glint) * (0.3 + 1.2 * face.y);
    // the edge itself catches a thin light, on the near faces only
    colour += (behind * 0.35 + uIce * 0.17) * smoothstep(0.016, 0.0, edge) * near * glint * step(0.45, face.x) * (0.2 + 1.3 * uSharpness);
    // wet glints: a hard highlight from a lamp that travels with the eye
    vec3 toLamp = normalize(uEye + vec3(0.6, 0.9, 2.5) - p);
    colour += (0.2 + uIce * 0.8) * pow(max(dot(r, toLamp), 0.0), 60.0) * (0.1 + 0.4 * uWetness) * near * glint;
    if (hall > 0.0) {
      colour += hall * great(p, lean, r, face) * (icicle > 0.5 ? 0.4 : 1.0);
      // and a drop strikes every face of it at once, each as brightly as it leans
      colour += hall * uFlood * (face.y < 0.5 ? uColA : uColB) * (0.02 + 0.35 * face.x * face.x * face.x) * (0.3 + facing);
    }
    // a drop: the light of the whole place at once, face by face
    vec3 own = face.y < 0.5 ? uColA : uColB;
    float high = max(dot(n, normalize(vec3(0.35, 0.8, -0.5))), 0.0);
    colour += uFlood * (0.25 + 0.75 * hall) * own * (0.02 + 0.3 * high * high + 0.12 * pow(1.0 - facing, 3.0)) *
      (0.2 + 1.3 * face.x * face.x);
  }
  colour = colour * wet + onFloor;
  // the far end: black, with a cold light somewhere down it
  vec3 ahead = uColA * (0.04 + 0.45 * uGlow * uGlow) * pow(max(dot(dir, uForward), 0.0), 90.0);
  // a hall's far end stays dark, in the ice's own colour, and the tunnel out glows small in it
  float misty = max(hall, hallness(uEye.z));
  colour = mix(mix(ahead, uIce * 0.045, misty), colour, exp(-max(total - 10.0, 0.0) * mix(0.065, 0.018, misty)));
  if (misty > 0.0) {
    vec3 out_ = vec3(middle(uHall.y), uHall.y) - uEye;
    float off = length(cross(dir, normalize(out_)));
    colour += uColB * misty * wet * (0.35 * exp(-off * off * 2500.0) + 0.05 * exp(-off * off * 120.0))
      * smoothstep(0.0, 12.0, total - 8.0);
  }
  // the flying lights themselves, in the air and in the wet floor, and what they cast on it
  bool mirroredRay = travelled > 0.0;
  for (int i = 0; i < uOrbs; i++) {
    // as the eye sees it, in the floor's mirror, and in the ice face the ray met: one loop, so that comet() is built once
    float seen = 0.0, white = 0.0, inFace = 0.0;
    for (int k = 0; k < 3; k++) {
      vec3 o = uEye, d = sight;
      float limit = mirroredRay ? travelled : total, soft = 0.0, share = uOrbGlow;
      if (k == 1) {
        if (!mirroredRay) continue;
        o = from;
        d = dir;
        limit = total - travelled;
        share *= wet;
      }
      if (k == 2) {
        if (mirrorShare == 0.0) continue;
        o = p;
        d = mirrorRay;
        limit = 60.0;
        soft = 0.045;
        share = mirrorShare * wet * exp(-total * 0.02) * uOrbLight;
      }
      float c = comet(i, o, d, limit, soft) * share;
      if (k == 2) inFace = c;
      else {
        seen += c;
        white += cometHead * share;
      }
    }
    float cast_ = mirroredRay ? within(i, length(uOrb[i].xyz - from)) * (0.012 + 0.04 * frosted) * rime * exp(-travelled * 0.04) : 0.0;
    // in the narrow tunnel a light burns hotter and its head goes white, so that it is told from the lamps and glints
    float near_ = 1.0 - hallness(uEye.z);
    vec3 hue = uOrbHue[i].rgb;
    colour += hue * (seen * (1.0 + 1.2 * near_) + inFace + cast_ * uOrbLight) + max(hue.r, max(hue.g, hue.b)) * white * 0.7 * near_;
  }
  // alpha: how far off the first surface seen is, for the light a window throws on it (pane.ts)
  outColour = vec4(colour * 1.45 + rim(uv), mirroredRay ? travelled : total);
}
`,Fe=12,mt=9,ln=Fe-mt,be=-3,ye=22,se=(e,t,i)=>{const a=Math.min(1,Math.max(0,(i-e)/(t-e)));return a*a*(3-2*a)},Cn={ahead:0,angle:0,rad:0,pace:0,size:0,phase:0,age:0,boost:0};function pa(e,t){let i=0,a=0,l=0;const c=(s,h)=>{const p=w=>t(e,i,w);i++,Object.assign(s,{ahead:h,angle:-.5+4.14*p(100),rad:.9+.85*p(101),pace:.6+.8*p(102),size:.17+.16*p(103)**2,phase:6.28*p(104),age:0,boost:0})},m=Array.from({length:mt},(s,h)=>{const p={...Cn,stop:h,turn:(h*.618+.3)%1,way:1};return c(p,1.5+(h*.382+.1)%1*13),p.age=1,p}),u=Array.from({length:ln},(s,h)=>({...Cn,stop:h*2+1,live:!1}));return{kick(s){const h=u[a%ln];c(h,.6),h.live=!0,h.stop+=ln,h.angle=[2.8,.35,1.9][a%3],h.rad=1.1,h.size=.3,h.strength=s,a++},flight(){for(const[s,h]of m.entries())h.ahead=be+3.5-s*.5,h.boost=16+2*(s%3),h.way=1,h.age=0},step(s,h){const p=h.v;l+=s*(.4+2.2*h.bass);const w=h.hall&&h.place>h.hall[0]-30&&h.place<h.hall[0]+h.mouth;for(const r of m){r.way=w||r.turn>=p.against?1:-1;const f=r.way*p.orbSpeed*(r.way>0?1.7:5)*r.pace*(.6+1.1*h.bass)+r.boost;r.ahead+=f*s,r.rel=f,r.age+=s,r.boost*=Math.exp(-s/.9),r.ahead>ye?c(r,be):r.ahead<be&&c(r,ye)}for(const r of u)r.live&&(r.rel=p.orbSpeed*24,r.ahead+=r.rel*s,r.age+=s,r.live=r.ahead<ye)},fill(s,h,p,w,r,f){const d=s.v,o=(v,k)=>{const b=s.place+k,A=s.hallness(b),[S,y]=h(b),L=v.rad*(1+A*d.hallSize*.2),z=v.angle+.35*Math.sin(b*.17+v.phase);let N=S+Math.cos(z)*L+.3*Math.sin(l+b*.2);const _=Math.max(-.65,y+Math.sin(z)*v.rad*(1+A*2.2)+.15*Math.sin(l*1.3+b*.3));for(let M=0;M<s.pillarCount;M++){const[G,ee,B]=s.pillars.subarray(M*4,M*4+3),F=N-S-G,H=B*3*A*Math.exp(-(((b-ee)/(B*4))**2));Math.abs(F)<H&&(N+=(F<0?-H:H)-F)}return[N,_,b]};let x=0;const g=s.hall?se(s.hall[0]-8,s.hall[0]+4,s.place)*(1-se(s.hall[0]+s.mouth*.7,s.hall[0]+s.mouth*1.6,s.place)):0,T=(v,k)=>{if(k<.01)return;const b=o(v,v.ahead),A=d.tail*(.4+.035*Math.abs(v.rel??0));w.set([...b,v.size],x*4),r.set(o(v,v.ahead-Math.sign(v.rel??1)*A),x*3);const S=4.8+s.hallness(b[2])*d.hallSize*.55+6*g;f.set([...p(v.stop).map(y=>y*k*(1+.8*g)),S],x*4),x++},R=v=>se(0,.3,v.age)*se(be,be+1.5,v.ahead)*(1-se(ye-7,ye,v.ahead));for(const[v,k]of m.entries()){const b=k.size<.2?1+1.4*s.high*Math.max(0,Math.sin(s.time*17+k.phase)):1;T(k,R(k)*se(v,v+1,d.orbs)*b)}for(const v of u)v.live&&T(v,se(0,.12,v.age)*R({...v,age:1})*1.2*v.strength);return x}}}const pe=512,te=96,Fn=64,gt=6,cn=1.7,ma=26,ga=48,wa=22,hn=1/30,fn=30,Bn=4,un=5,va=14,he=60/126;function ce(e,t,i=0){let a=Math.imul(t+i*7919^2654435769,2246822507)^Math.imul(e+1663821227,3266489909);return a=Math.imul(a^a>>>15,739982445),a=Math.imul(a^a>>>12,695872825),((a^a>>>15)>>>0)/4294967296}const fe=(e,t,i)=>Math.min(i,Math.max(t,e)),Hn=[0,5,11,3,8,13],ue=4,xa=3;function ba(e,t,i){const a=[];let l=0;i(0,0);const c={stops:[],hue:{value:0},contrast:{value:1},radius:{value:1},time:{value:0},bands:{value:1},flat:{value:0}},m=x=>{const[g,T,R]=Pn(c,x),v=Math.max(0,1-Math.abs(R-80)/55),k=_n([Math.max(fe(g,.58,.72),.58+.34*v),fe(Math.max(T,.15),.06,.32),R]).map(A=>A**2.2),b=Math.max(...k,.001);return k.map(A=>A/b)},u=x=>m(t.from+Hn[x%Hn.length]/16*(t.reach/.7)),s=pa(e,ce);let h=[],p=0,w=0,r=0,f=null,d=4*(10+Math.floor(ce(e,0,60)*3));const o={time:0,place:2,speed:1.6,v:t,orbs:s,stopLight:x=>u(x),palette:c,row:1,cell:2,mouth:12,pillars:new Float32Array(Bn*4),pillarCount:0,hallLamps:[],ownBeat:!0,bass:0,high:0,glow:0,flood:0,rising:0,hall:null,hallness(x){if(!o.hall)return 0;const g=T=>{const R=Math.min(1,Math.max(0,T));return R*R*(3-2*R)};return g((x-o.hall[0])/o.mouth)*(1-g((x-o.hall[1])/o.mouth+1))},hallSoon(){o.hall||(d=4*Math.ceil(((f??o.time/he)+8)/4))},arrive(){o.hall=null,d=4*Math.ceil(((f??o.time/he)+30)/4)},light:new Float32Array(pe*te*4),pairAt(x){const g=x/ma,T=Math.floor(g),R=Math.min(1,Math.max(0,(g-T-.75)*4)),v=A=>{const S=(A%ue+ue)%ue;return[u(S),u(S+2)]},[k,b]=[v(T),v(T+1)];return[0,1].map(A=>k[A].map((S,y)=>S+(b[A][y]-S)*R))},ice(){const x=c.stops.reduce((y,L)=>L.lch[0].value<y.lch[0].value?L:y),[g,T,R]=Pn(c,x.at),v=_n([.65,T<.09?T*.5:fe(T*1.4,.12,.26),R]).map(y=>y**2.2),k=Math.max(...v,.001),b=v.map(y=>y/k),A=.2*b[0]+.7*b[1]+.1*b[2],S=Math.min(1,.28/A)*(g<.47?.3:T<.09?.55:1);return[.03,.43,1].map((y,L)=>y+(b[L]*S-y)*t.tint)},kick(x=1){p++,s.kick(x),h.unshift({age:0,strength:x,z:o.place+2.6,angle:[3,.15,1.9,2.6,.5,1.2][p%6],second:p%4===0}),h=h.slice(0,6)},step(x,g,T=1){o.time+=x;let R,v,k,b=!1;const A=g&&g.presence>.05,S=g?60/g.bpm:he,y=g?g.beats:o.time/he;if(f!==null&&Math.abs(y-f)>16&&!o.hall&&(d=4*Math.ceil((y+24)/4)),f=y,g?.dropped&&(b=!0),A)R=g.bass,v=g.tension,k=g.high,g.kicked&&o.kick(g.presence);else{const _=Math.floor(o.time/he),M=_%64>=48;_!==w&&o.ownBeat&&!M&&o.kick(.85),_!==w&&o.ownBeat&&!g&&_>0&&_%64===0&&(b=!0),w=_,v=.5-.5*Math.cos(o.time*2*Math.PI/30.5),R=M?.25*v:.35+.35*Math.exp(-(o.time%he)/.2),k=M?v:.3}const L=(_,M,G)=>M+(_-M)*Math.exp(-x/G);o.bass=L(o.bass,R,.12),o.high=L(o.high,k,.15),b&&(o.rising=.6,s.flight()),o.flood*=Math.exp(-x/2.8),o.rising>0&&(o.rising-=x,o.flood+=(1-o.flood)*(1-Math.exp(-x/.2))),i(o.time,o.bass);let z=T*(1.5+1.3*v);const N=(d-y)*S;if(!o.hall&&N<va){const _=o.place+Math.max(12,z*N);o.mouth=fe(z*8*S,9,18),o.hall=[_,_+2*o.mouth+fn]}if(o.hall){const[_,M]=o.hall;o.place<_&&N>.2?z=Math.min(z*1.8,Math.max(z*.6,(_-o.place)/N)):o.place<M&&(z*=1.15),o.place>M+gt+2&&(o.hall=null,o.row+=2*(t.hallSize-2.45)/o.cell,r++,d+=4*(16+Math.floor(ce(e,r,61)*5)))}for(o.speed=L(o.speed,z,.7),o.place+=o.speed*x,o.cell=1.3+2.2*t.faceSize,o.row+=o.speed*x/o.cell,l+=x;l>=hn;l-=hn)a.unshift(Math.max(o.bass,.7*v));a.length=Math.min(a.length,90),o.glow=a[0]??0;for(const _ of h)_.age+=x;s.step(x,o)},paint(x){const g=o.light;g.fill(0);const T=(k,b,A,S,y,L)=>{const z=2.1-1.3*Math.min(1,.2*A[0]+.7*A[1]+.1*A[2]),N=Math.max(0,A[0]-A[2])*Math.min(1,A[1]*3);S*=t.bright*(z+(2-z)*N);const _=pe/Fn,M=(k-x)*_,G=Math.max(0,Math.floor(M-2.6*y*_)),ee=Math.min(pe-1,Math.ceil(M+2.6*y*_)),B=b/(2*Math.PI)*te,F=Math.max(1.6,L/(2*Math.PI)*te);for(let H=Math.floor(B-2.6*F);H<=Math.ceil(B+2.6*F);H++){const Ve=S*Math.exp(-(((H+.5-B)/F)**2)),Mt=(H%te+te)%te*pe;for(let Ue=G;Ue<=ee;Ue++){const Ye=Ve*Math.exp(-(((Ue+.5-M)/(y*_))**2)),Je=(Mt+Ue)*4;g[Je]+=A[0]*Ye,g[Je+1]+=A[1]*Ye,g[Je+2]+=A[2]*Ye}}},R=Math.floor((x-8)/cn);for(let k=R;k*cn<x+Fn+8;k++){const b=Ve=>ce(e,k,Ve),A=fe((t.lamps*1.15-b(13))*6,0,1);if(A===0)continue;const S=k*cn+2.2*t.drift*Math.sin(o.time*(.15+.5*b(2))*(b(3)<.5?-1:1)+6.28*b(4)),y=S-o.place,z=(Math.floor(k/xa)%ue+ue)%ue,N=u(z),_=Math.min(a.length-1,Math.max(0,Math.floor((ga-y)/wa/hn))),M=a[_]??0,G=Math.min(1,Math.max(0,(y-6)/18)),ee=.65*A*(.15+3.6*b(6)**3)*(1+G*(2.6*M-.4)),B=-.5+4.14*b(7)+.25*Math.sin(o.time*.2+9*b(8)),F=o.hallness(S),H=.4+1.3*t.spread;T(S,B,N,ee*(1-.2*F),H*(.18+.75*b(9)**2),H*(.16+.3*b(10))),b(11)<.6&&T(S+.8,Math.PI-B,u(z+(b(12)<.5?1:2)),ee*.6*(1-.2*F),.14,.14)}o.pillars.fill(-1e3),o.hallLamps.length=0;const v=o.hall?fe(1-(o.place-o.hall[0])/(1.6*o.mouth),0,1):0;if(o.pillarCount=0,o.hall){const[k]=o.hall,b=(y,L)=>ce(e,Math.round(k)*41+y,L),A=k+o.mouth,S=2+Math.floor(b(0,70)*(Bn-1));o.pillarCount=S;for(let y=0;y<S;y++){const L=(y%2?1:-1)*(6+t.hallSize*(.05+.3*b(y,71))),z=A+(y+.3+.4*b(y,72))*fn/S;o.pillars.set([L,z,1.1+.9*b(y,73),0],y*4)}for(let y=0;y<un;y++){const L=Math.max(0,Math.sin(o.time*.55+y*2*Math.PI/un))**2,z=t.bright*(1+1.5*v)*Math.max(.5+2*L*(1+.6*o.glow),2*o.flood),N=[.35,2.7,1.3,2,.8][y]+.35*Math.sin(o.time*.13+y*2),_=A+y/(un-1)*(fn+.6*o.mouth)+4*t.drift*Math.sin(o.time*.17+y),M=t.hallSize+2;o.hallLamps.push({x:M*Math.cos(N),y:M*Math.sin(N),z:_,reach:t.hallSize*(.55+.25*t.spread+.5*o.flood),colour:u(y).map(G=>G*z)})}}for(const k of h){const b=4*t.kick*k.strength*Math.min(1,(k.age+.02)/.1)*Math.exp(-k.age*2.4);if(b<.02)continue;const A=k.z+k.age*17,S=o.pairAt(k.z)[k.second?0:1];T(A,k.angle,S,b,.35+.5*k.age,.26),T(A-.9,k.angle,S,b*.35,.8,.2),T(A,Math.PI-k.angle+.3,S,b*.4,.25,.14)}}};return o}const wt=2,xn=3,C=32;function ya(e){const t=new Uint8Array(2*C**3),i=(u,s)=>{const h=new Float32Array(u**3);for(let r=0;r<h.length;r++)h[r]=ce(e,r,s);const p=(r,f,d)=>h[(d%u*u+f%u)*u+r%u],w=(r,f,d)=>r+(f-r)*d*d*(3-2*d);return(r,f,d)=>{const o=[r/C*u,f/C*u,d/C*u],[x,g,T]=o.map(Math.floor),[R,v,k]=o.map(A=>A-Math.floor(A)),b=A=>w(w(p(x,g,A),p(x+1,g,A),R),w(p(x,g+1,A),p(x+1,g+1,A),R),v);return w(b(T),b(T+1),k)}},a=i(5,31),l=i(13,32);let c=0;for(let u=0;u<C;u++)for(let s=0;s<C;s++)for(let h=0;h<C;h++,c++)t[2*c]=255*(.7*a(h,s,u)+.3*l(h,s,u));for(let u=0;u<C**3;u++){const s=h=>(Math.floor(u/h)+C-12)%C;t[2*u+1]=t[2*(s(1)+C*(s(C)+C*s(C*C)))]}n.activeTexture(n.TEXTURE0+wt),n.bindTexture(n.TEXTURE_3D,n.createTexture()),n.texImage3D(n.TEXTURE_3D,0,n.RG8,C,C,C,0,n.RG,n.UNSIGNED_BYTE,t),n.texParameteri(n.TEXTURE_3D,n.TEXTURE_MIN_FILTER,n.LINEAR);for(const u of[n.TEXTURE_WRAP_S,n.TEXTURE_WRAP_T,n.TEXTURE_WRAP_R])n.texParameteri(n.TEXTURE_3D,u,n.REPEAT);n.activeTexture(n.TEXTURE0+xn);const m=n.createTexture();return n.bindTexture(n.TEXTURE_2D,m),n.texStorage2D(n.TEXTURE_2D,6,n.RGBA16F,pe,te),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.REPEAT),n.activeTexture(n.TEXTURE0),m}const An={name:"ice",fragment:da,fine:1.09,tone:{spill:[.03,.02],white:[.25,1.6,3.5]},controls:[...Pe,...Y].map(e=>e.id),shape:Y,knobs:[...Pe.map(e=>e.id),"speed","energy","exposure","hue","spread"],help:"V or ↑ a hall ahead, ← → a light",create(e){const t={},i=new Float32Array(Y.length);let a=0;const l=ba(e,t,(o,x)=>{Rn(Y,e,o,x,i),Y.forEach((g,T)=>t[g.id.slice(2)]=i[T]);for(const g of oa)Ut(g,q(g.id),(T,R)=>{const{range:v}=Y.find(k=>k.id===`i.${T}`);t[T]=Math.min(v[1],Math.max(v[0],t[T]+R))});if(a){for(const[g,T]of["sharpness","faceSize","hallSize"].entries()){const{range:R}=Y.find(k=>k.id===`i.${T}`),v=(ce(e,a,80+g)-.5)*.7*(R[1]-R[0]);t[T]=Math.min(R[1],Math.max(R[0],t[T]+v))}t.from=(t.from+a*.38)%1}}),c=()=>{const o=Me();l.palette.stops=Array.from({length:16},(x,g)=>{const[T,R,v]=It([o[3*g],o[3*g+1],o[3*g+2]]);return{at:g/16,lch:[{value:T},{value:R},{value:v}],mix:"short"}})};c();const m=Le(e+50),u=[0,1,2,3].map(()=>6.28*m()),s=o=>[t.bend*(1.5*Math.sin(o*.071+u[0])+.8*Math.sin(o*.033+u[1])),t.bend*.18*Math.sin(o*.047+u[2])],h=new Float32Array(Fe*4),p=new Float32Array(Fe*3),w=new Float32Array(Fe*4),r=new Float32Array(20),f=new Float32Array(15);let d=null;return{step({dt:o,beats:x,bpm:g,strength:T}){c();const R=k=>Math.min(1,k*T),v=ze();l.step(o,v?{presence:U.presence,bass:R(U.feel.bass),tension:R(U.feel.tension),high:R(U.feel.high),kicked:U.clock.kicked,dropped:U.clock.dropped,beats:x,bpm:g}:null,v?1:q("speed")*(.5+q("energy")))},draw(o,x,g){d??=ya(e);const T=l.place,R=l.time,v=s(T),k=s(T+4),b=[.45*Math.sin(R*.31),.2*Math.sin(R*.23)-.18],A=l.hallness(T+3),S=[v[0]+b[0]*(1+A),v[1]+b[1],T],y=ve([(k[0]-v[0])/4-b[0]*.08+g.x*.7+.1*Math.sin(R*.13),g.y*.5-.07+.2*A+.05*Math.sin(R*.17),1]),L=.07*Math.sin(R*.11)-(k[0]-v[0])*.03,z=ve(xe([Math.sin(L),Math.cos(L),0],y)),N=xe(y,z),_=T-gt;l.paint(_),n.activeTexture(n.TEXTURE0+xn),n.bindTexture(n.TEXTURE_2D,d),n.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,te,n.RGBA,n.FLOAT,l.light),n.generateMipmap(n.TEXTURE_2D),n.activeTexture(n.TEXTURE0),n.uniform2f(o.u("uRes"),x.width,x.height),n.uniform1i(o.u("uNoise"),wt),n.uniform1i(o.u("uLight"),xn),n.uniform3fv(o.u("uEye"),S),n.uniform3fv(o.u("uRight"),z),n.uniform3fv(o.u("uUp"),N),n.uniform3fv(o.u("uForward"),y),n.uniform1f(o.u("uBase"),_),n.uniform4fv(o.u("uBends"),u),n.uniform1f(o.u("uTime"),R%1e3),n.uniform1f(o.u("uHigh"),l.high),n.uniform1f(o.u("uGlow"),Math.min(1,l.glow));const[M,G]=l.pairAt(T+8);n.uniform3fv(o.u("uColA"),M),n.uniform3fv(o.u("uColB"),G),n.uniform2fv(o.u("uHall"),l.hall??[-1e3,-900]),n.uniform1f(o.u("uFlood"),l.flood),n.uniform1f(o.u("uRow"),l.row),n.uniform1f(o.u("uCell"),l.cell),n.uniform3fv(o.u("uIce"),l.ice());for(const B of["faceSize","sharpness","clearness","lampDepth","wetness","bubbles","icicles","width","bend","hallSize","orbGlow","orbLight"])n.uniform1f(o.u(`u${B[0].toUpperCase()}${B.slice(1)}`),t[B]);n.uniform1f(o.u("uMouth"),l.mouth),n.uniform4fv(o.u("uPillar"),l.pillars),n.uniform1i(o.u("uPillars"),l.pillarCount),r.fill(0),f.fill(0);for(const[B,F]of l.hallLamps.entries()){const H=s(F.z);r.set([H[0]+F.x,H[1]+F.y,F.z,F.reach],B*4),f.set(F.colour,B*3)}n.uniform4fv(o.u("uHallLamp"),r),n.uniform3fv(o.u("uHallHue"),f);const ee=l.orbs.fill(l,s,l.stopLight,h,p,w);n.uniform4fv(o.u("uOrb"),h),n.uniform3fv(o.u("uOrbTail"),p),n.uniform4fv(o.u("uOrbHue"),w),n.uniform1i(o.u("uOrbs"),ee)},key(o){if(o==="v"||o==="arrowup")l.hallSoon();else if(o==="arrowleft"||o==="arrowright")l.kick();else return!1;return!0},arrive:()=>{a++,l.arrive()},idle:()=>[...l.hall?[]:["i.hallSize"],...l.hallness(l.place)>.99?["i.width"]:[]]}}},ka=`#version 300 es
// The passage, marched ray by ray: light on black. A stretch is calm, its wall carrying one of the patterns, or has one
// change, which each of its rings makes by how near it is. Kicks strike near and run away down the passage; bass and
// builds are born far off and come nearer.
precision highp float;

#define RINGLEN 1.6
#define STRETCH 9.6
#define RADIUS 2.4
#define THICK 0.18
#define KEEP 0.95    // nothing of a ring comes nearer the passage's middle than this: the eye flies there
#define FAR 62.0
#define JOIN 2.4     // how far into a calm stretch its pattern runs into the next change's rectangles
#define SPARK 0.015  // a spark's radius
#define RUN 0.5      // how fast the sparks travel along their lines, units a second
#define PI 3.14159265
#define TAU 6.2831853

uniform vec2 uRes;
uniform vec3 uEye, uRight, uUp, uForward;
uniform float uCamZ;          // the eye's place along the passage, from the start of the first stretch listed
uniform float uBase;          // that stretch's place, for the bend: wrapped to the bend's own period
uniform vec4 uStretch[117];   // nine stretches' points (points.ts, FIELDS), thirteen vec4 each
uniform float uBend;          // how strongly the passage curves: less while a change is close
uniform vec4 uHeard[96];      // bass, tension, high: the newest first, 1/32 s apart
uniform vec2 uKicks[6];       // age, strength
uniform float uKind, uKindWas, uFront; // the passage's kind beyond uFront, and before it
uniform float uTime;
uniform float uFrom;          // how far off a ring begins to change
uniform vec3 uColour[9];      // the palette's: for each kind the face's hue, the light and the second light
uniform float uShape[9];      // the first of passage.ts, PASSAGE_SHAPE: the rest are in the points
uniform float uFill;          // how filled the wall is between its lines, and behind them
out vec4 outColour;
//#opening
#define WIDTH uShape[0]
#define TWIST uShape[1]
#define WIDE uShape[2]
#define SPACING uShape[3]
#define GLOW uShape[4]
#define SIGHT uShape[5]
#define REACH uShape[6]
#define TRAVEL uShape[7]
#define SPARKS uShape[8]
#define VECTORS 13
#define OUTER 1.8

// the point of the stretch map was last asked about: vec4s of their own, not an array, which Direct3D reads slowly
vec4 P0, P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12;
#define SIDES_ P0
#define STRETCHED P1.x
#define ROUNDING P1.y
#define SPLIT P1.z
#define WIND P1.w
#define GEN_A P2.x
#define GEN_B P2.y
#define GEN_T P2.z
#define SKEW P2.w
#define CELLS P3.x
#define LENGTH P3.y
#define RELIEF P3.z
#define OPEN P3.w
#define RINGS P4.x
#define SECTORS P4.y
#define HALFL P4.z
#define ZOFF P4.w
#define HALFT P5.x
#define GAP P5.y
#define TURNOVER P5.z
#define ROLL P5.w
#define HOOPS P6.x
#define SCREEN P6.y
#define CELLKIND P6.z
#define HOLE P6.w
#define CELLSIZE P7.x
#define SHUTTER P7.y
#define SWIRL P7.z
#define SHUTSIDES P7.w
#define BLEN P8.x
#define BW P8.y
#define BN P8.z
#define BANGLE P8.w
#define BLIFT P9.x
#define BLEAF P9.y
#define BROUND P9.z
#define BCURL P9.w
#define BTH P10.x
#define BZ P10.y
#define BU P10.z
#define BTAPER P10.w
#define RIMBOTH P11.x
#define ODD P11.y
#define INLAYON P11.z
#define SEAMS P11.w
#define BGROW P12.x
#define FLUTES P12.y

// the kind's own colour, or one from further along the palette by how far off and which panel it is, moving with time
vec3 tint(vec3 own, float along) { return mix(own, paletteAt(along + uTime * 0.04), TRAVEL); }

// what is born far off: at the far end now, nearer later
vec4 slowAt(float d) {
  float at = clamp((FAR - d) / 24.0 * 32.0, 0.0, 94.0);
  int i = int(at);
  return mix(uHeard[i], uHeard[i + 1], fract(at));
}
// what strikes near: each kick a band of light leaving the eye
float kickAt(float d) {
  float light = 0.0;
  for (int k = 0; k < 6; k++) {
    vec2 kick = uKicks[k];
    float off = (d - 4.0 - kick.x * 28.0) / (0.8 + kick.x * 2.5);
    // it rises over three frames: all at once, every beat would jump the whole picture's brightness
    light += kick.y * min(1.0, 0.3 + kick.x * 9.0) * exp(-off * off - kick.x * 1.6);
  }
  return light;
}
float kindAt(float d) { return d > uFront ? uKind : uKindWas; }

// the path winds left, right, up and down, so the far end is wall coming round, never a dot; both periods divide 288
vec2 bendAt(float z) { float w = z + uBase; return vec2(2.2 * sin(w * TAU / 57.6), 2.6 * sin(w * TAU / 72.0 + 1.0)); }
vec2 bendOff(float z) {
  vec2 slope = bendAt(uCamZ + 0.5) - bendAt(uCamZ - 0.5);
  return (bendAt(z) - bendAt(uCamZ) - slope * (z - uCamZ)) * uBend;
}

mat2 turn(float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)); }
float box(vec2 p, vec2 b) { vec2 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
// distance to the edges of a box, from a point on its surface: only the edges are lit, never a whole side
float edgesOf(vec3 p, vec3 b) {
  vec3 e = abs(abs(p) - b);
  return min(length(e.xy), min(length(e.yz), length(e.xz)));
}
float nearness(float d) { return smoothstep(uFrom, uFrom * 0.3, d); }

// a regular polygon of n corners, a side up, from a point's distance l to the middle and angle a from the top: its
// farthest side's line. Exact inside, where the eye is; an exact corner outside cost 6 ms a frame
float polygon(float l, float a, float n, float size) {
  float half_ = PI / n;
  return l * cos(mod(a + half_, 2.0 * half_) - half_) - size;
}
// the passage's cross-section, negative inside. o: corners, apothem, roundness, star. a: p's angle from the top, which
// the caller has already
float outline(vec2 p, float a, float r, vec4 o, float stretched) {
  if (stretched > 0.0) {
    p.x = sign(p.x) * max(abs(p.x) - stretched * r, 0.0);
    a = atan(p.x, p.y);
  }
  float size = o.y * r;
  float round_ = clamp(o.z, 0.0, 1.0);
  float l = length(p);
  float d = l - size;
  if (o.x == 4.0 && round_ < 0.999) {
    d = box(p, vec2((1.0 - round_) * size)) - round_ * size;
  } else if (round_ < 0.999) {
    float k = max(floor(o.x), 2.0);
    float flat_ = polygon(l, a, k, size);
    // between whole numbers of corners the two either side are mixed: a part corner would leave a seam
    if (o.x > k) flat_ = mix(flat_, polygon(l, a, k + 1.0, size), o.x - k);
    d = mix(flat_, d, round_);
  }
  if (o.w > 0.0) d = (d - size * o.w * cos(floor(o.x + 0.5) * a)) * (1.0 - 0.35 * min(1.0, o.w / 0.26));
  return d;
}

struct Hit {
  float d;
  float wall;  // 1 the ring, 0 the outer shell
  float face;  // the ring's turned side shown
  float edge;  // distance along the surface to a lit edge
  float inlay; // how far inside its face: the nested lines follow it
  float s;     // how changed the ring is
  float fine;  // distance to a wall pattern's dimmer lines; below 0 on a ring, whose inlay draws them
  // for the high notes' sparks, which travel the lines: the place along a ring's nested lines; on the gyroscope, whose
  // sparks circle its hoops' edges, the turn round the hoop and the hoop's radius (0 elsewhere)
  float run;
  float hoop;
  // where a calm wall runs into a change: how far it has (0 to 1), and the outline of the rectangles coming in
  float join;
  float edge2;
};

// a face's outline, for x across it and y along the passage
float frame(float x, float halfW, float y, float halfL) { return min(halfW - abs(x), halfL - abs(y)); }

float toLine(float x) { return abs(fract(x + 0.5) - 0.5); } // to the nearest whole number
// how far round a rectangle of half-sides h, on the side nearest p, so that what travels its edges circles it
float roundBox(vec2 p, vec2 h) { return h.x - abs(p.x) < h.y - abs(p.y) ? p.y * sign(p.x) : -p.x * sign(p.y); }

// A calm stretch's pattern on its wall: the distances to its bright lines and to its dimmer ones. x runs round the
// wall, w along the passage. Each repeats a whole number of times round the wall and within 288 along it. spark is as
// in Hit: each pattern's own lines, every line (or window, or lane) with its sparks at its own places.
vec2 wallLines(int walls, float a, float w, out vec4 spark) {
  float x = a * RADIUS;
  float around = TAU * RADIUS;
  w /= LENGTH;
  if (walls == 1) { // a lattice of diamonds, two sets of helices crossing
    float many_ = max(3.0, floor(12.0 * CELLS + 0.5));
    float u = x / around * many_, v = w / 2.4;
    float one = toLine(u + v), two = toLine(u - v);
    // the sparks take the nearest of the six lines, bright and dim
    float near1 = min(one, abs(one - 0.14)), near2 = min(two, abs(two - 0.14));
    float family = near1 < near2 ? 1.0 : -1.0;
    float at = u + family * v;
    float off = fract(at + 0.5) - 0.5;
    vec2 which = vec2(mod(floor(at + 0.5), many_) + 6.0 * family, step(0.07, abs(off)) * sign(off));
    spark = vec4(min(near1, near2) / 0.897, w / (0.886 * 0.23) + 40.0 * chance(which), 0.23, 4096.0);
    return vec2(min(one, two), min(abs(one - 0.14), abs(two - 0.14))) / 0.897;
  }
  if (walls == 2) { // quarter circles turned by chance, which join into winding ribbons
    float many_ = max(4.0, floor(12.0 * CELLS + 0.5));
    vec2 c = vec2(x / (around / many_), w / 1.2);
    vec2 cell = mod(floor(c), vec2(many_, 240.0));
    vec2 f = fract(c) - 0.5;
    if (chance(cell) < 0.5) f.x = -f.x;
    float one = abs(length(f - 0.5) - 0.5), two = abs(length(f + 0.5) - 0.5);
    float d = min(one, two);
    // five sparks to a quarter circle; every other tile counts backwards, so they run on from tile to tile
    vec2 from = abs(one < two ? f - 0.5 : f + 0.5);
    float turned = atan(from.y, from.x) / (PI * 0.5);
    float way = mod(cell.x + cell.y, 2.0) < 0.5 ? 1.0 : -1.0;
    spark = vec4(min(d, abs(d - 0.17)) * 1.23, way * turned * 5.0, 0.193, 5.0);
    return vec2(d, abs(d - 0.17)) * 1.23;
  }
  if (walls == 3) { // round windows of many sizes, in staggered rows
    float row = floor(w / 1.6);
    float count = max(3.0, floor(8.0 * CELLS + 0.5));
    float u = x / (around / count) + mod(row, 2.0) * 0.5;
    vec2 cell = mod(vec2(floor(u), row), vec2(count, 180.0));
    float size = 0.34 + 0.4 * chance(cell);
    vec2 from = vec2((fract(u) - 0.5) * around / count, (fract(w / 1.6) - 0.5) * 1.6);
    float r = length(from);
    float many = floor(TAU * size / 0.17 + 0.5); // round the rim
    spark = vec4(abs(r - size), atan(from.y, from.x) / TAU * many + 7.0 * chance(cell.yx), TAU * size / many, many);
    return vec2(abs(r - size), min(abs(r - size * 0.6), max(r - 0.07, 0.0)));
  }
  if (walls == 4) { // streams running on down the passage
    float lanes = 3.0 * max(3.0, floor(8.0 * CELLS + 0.5));
    float u = x / around * lanes + 0.9 * sin(w * TAU / 4.8 + 3.0 * a);
    float each = mod(floor(u + 0.5), lanes);
    spark = vec4(toLine(u) * around / lanes, w / 0.12 + 40.0 * chance(vec2(each, 4.0)), 0.12, 4096.0);
    return vec2(toLine(u / 3.0) * 3.0, toLine(u)) * around / lanes;
  }
  // dashes of light of every length, each lane at its own place
  float lanes = max(8.0, floor(32.0 * CELLS + 0.5));
  float u = x / around * lanes;
  float lane = mod(floor(u), lanes);
  float s = fract(w / 4.8 + chance(vec2(lane, 1.0)));
  float half_ = 0.1 + 0.28 * chance(vec2(lane, 2.0));
  float across = (fract(u) - 0.5) * around / lanes;
  spark = vec4(abs(s - 0.5) < half_ ? abs(across) : 1e3, w / 0.185 + 40.0 * chance(vec2(lane, 4.0)), 0.185, 4096.0);
  float d = length(vec2(across, max(abs(s - 0.5) - half_, 0.0) * 4.8));
  return chance(vec2(lane, 3.0)) < 0.4 ? vec2(d, 1e3) : vec2(1e3, d);
}

// where on the wall the pattern is read: a skewed one spirals
float patternTurn(float a, float z) { return a + SKEW * (mod(z, STRETCH) - STRETCH * 0.5); }

// one ring of plates, blades, screen, shutter and hoops, as far changed as s says. q across the passage, u out through
// the wall, zl along from the ring's middle
void ring(inout Hit hit, vec2 q, float u, float a, float zl, float i, float s, float r) {
  float odd = mod(i, 2.0) * 0.5; // every other ring is turned half a part
  float sector = TAU / SECTORS;
  float aa = mod(a + sector * odd * ODD, sector) - sector * 0.5;
  // the whole profile rolling through itself
  vec2 rolled = vec2(u - THICK * 0.5, zl);
  if (ROLL != 0.0) rolled = turn(PI * smoothstep(0.35, 0.95, s) * ROLL) * rolled;

  // the plates: they come apart, turn over and close again
  float loose = GAP * smoothstep(0.05, 0.35, s) * (1.0 - 0.6 * smoothstep(0.85, 1.0, s));
  float plated = step(0.001, loose + TURNOVER);
  float halfW = mix(RADIUS * sector * 0.53, 4.4 / SECTORS, loose);
  float halfL = HALFL - 0.2 * loose * step(0.01, GAP);
  vec2 w = vec2(aa * (RADIUS + u), rolled.x + 0.7 * loose);
  if (TURNOVER != 0.0) w = turn(PI * smoothstep(0.3, 0.9, s) * TURNOVER) * w;
  float z = rolled.y - ZOFF;
  float d = box(vec2(w.y, z), vec2(HALFT, halfL));
  if (plated > 0.0) {
    d = max(d, abs(w.x) - halfW);
    // the back has a boss: seen once turned over
    if (TURNOVER > 0.0) d = min(d, max(box(w - vec2(0.0, 0.22), vec2(halfW * 0.3, 0.14)), abs(z) - halfL));
  }
  float inlayW = mix(RADIUS * sector * 0.5 - 0.06, halfW, min(1.0, loose * 4.0));
  float framed = max(SEAMS, plated);
  hit.face = step(0.04, w.y) * max(plated, step(0.001, ROLL));
  hit.inlay = INLAYON * mix(halfL - abs(z), frame(w.x, inlayW, z, halfL), framed);
  hit.run = framed > 0.5 ? roundBox(vec2(w.x, z), vec2(inlayW, halfL)) : a * RADIUS * sign(zl);
  hit.edge = RIMBOTH > 0.5 ? length(vec2(u, abs(z) - halfL))
                          // a face with no inlay is lit by its near rim alone, all the way out (the petals' hinge)
                          : INLAYON > 0.5 ? length(vec2(u, z + halfL)) : abs(z + halfL);
  if (plated > 0.5) hit.edge = edgesOf(vec3(w, z), vec3(halfW, HALFT, halfL));

  if (HOOPS > 0.0) { // the ring comes apart into two hoops that tip against each other
    float tip = smoothstep(0.1, 0.9, s);
    vec3 v = vec3(q, zl);
    vec3 first = v;
    first.yz = turn(0.85 * tip) * first.yz;
    vec3 second = v;
    second.xz = turn(-0.85 * tip) * second.xz;
    vec2 w1 = vec2(length(first.xy) - r + 0.02, first.z);
    vec2 w2 = vec2(length(second.xy) - r + 0.02 + 0.55 * tip, second.z);
    float one = box(w1, vec2(0.13));
    float two = box(w2, vec2(0.13));
    float both = min(one, two) * 0.85;
    d = mix(d, both, HOOPS);
    if (HOOPS > 0.35) {
      vec3 on = one < two ? first : second;
      hit.face = step(two, one);
      hit.edge = length(abs(one < two ? w1 : w2) - 0.13);
      hit.inlay = 0.13 - abs(fract(atan(on.y, on.x) * 24.0 / TAU) - 0.5) * 0.5;
      hit.run = atan(on.y, on.x) / TAU + (one < two ? 0.0 : 0.013);
      hit.hoop = r;
    }
  }

  if (SCREEN > 0.0 && odd < 0.25) { // a wall grows in across every other ring and opens into cells one looks through
    float deep = 1.3 * SCREEN * smoothstep(0.0, 0.55, s);
    vec2 cell = vec2(1.0, 1.732) * CELLSIZE;
    vec2 c1 = mod(q, cell) - cell * 0.5;
    vec2 c2 = mod(q - cell * 0.5, cell) - cell * 0.5;
    vec2 c = abs(dot(c1, c1) < dot(c2, c2) ? c1 : c2);
    float six = max(c.x, c.x * 0.5 + c.y * 0.866);
    float size = CELLKIND < 0.5 ? mix(max(c.x, c.y * 0.577), six, CELLKIND * 2.0) : mix(six, length(c), CELLKIND * 2.0 - 1.0);
    float hole = HOLE * CELLSIZE * smoothstep(0.2, 1.0, s);
    float plate = deep > 0.0 ? max(max(abs(zl) - 0.07, max(u - 0.1, -u - deep)), (hole - size) * 0.9) : 1e5;
    if (plate < d) {
      d = plate;
      hit.face = 1.0;
      hit.edge = length(vec2(min(abs(size - hole), abs(u + deep)), abs(zl) - 0.07));
      hit.inlay = 0.0;
      hit.hoop = 0.0;
    }
  }

  if (BLEN > 0.0) { // blades: teeth, arms, petals, by their angle, outline and cross-section
    float part = TAU / BN;
    vec2 b = turn(BANGLE + BLIFT * smoothstep(0.1, 0.9, s)) * (rolled - vec2(BU, BZ));
    float l = -b.y;
    float len = BLEN * mix(1.0, s, BGROW);
    float f = clamp(l / max(len, 0.01), 0.0, 1.0);
    float curl = BCURL * max(l, 0.0) * s + 0.227 * BCURL * s * sin(uTime * 0.7 + i);
    float ba = mod(a + part * odd * ODD + curl, part) - part * 0.5;
    float x = ba * mix(length(q), RADIUS, step(0.001, ROLL));
    float across = b.x + 0.3 * s * sin(max(l, 0.0) * 3.0) * BROUND * sign(BCURL);
    float halfB = BW * mix(1.0 - BTAPER * f, (1.0 - f * f) * (0.55 + 1.8 * f * (1.0 - f)), BLEAF) + 0.02;
    float flat_ = max(box(vec2(b.x, l - len * 0.5), vec2(BTH, len * 0.5)), (abs(x) - halfB) * 0.7) * 0.8;
    float round_ = max(length(vec2(x, across)) - BW * (1.0 - BTAPER * f) * mix(1.0, s, BGROW), max(l - len, -l - 0.2)) * 0.6;
    float blade = mix(flat_, round_, BROUND);
    if (blade < d) {
      d = blade;
      // a ring rolling through itself shows its other side by where one is on it, blades and plates alike
      if (ROLL == 0.0) hit.face = 1.0;
      hit.hoop = 0.0;
      if (BROUND > 0.5) { // a line down each arm and a light at its tip
        hit.edge = min(abs(across) + max(max(l, 0.0) - len, 0.0), abs(max(l, 0.0) - len + 0.1) * 0.6);
        hit.inlay = 0.0;
        hit.run = a * RADIUS * sign(zl);
      } else {
        float side = halfB - abs(x), end = BLEAF > 0.5 ? min(l, len - l) : 1e3; // a tooth has no lit root
        hit.inlay = min(side, end);
        hit.edge = length(vec2(hit.inlay, abs(b.x) - BTH));
        hit.run = side < end ? -l * sign(x) : x;
      }
    }
  }
  d *= ROLL > 0.0 ? 0.8 : 1.0;

  if (SHUTTER > 0.0) { // blades that turn closed like an iris
    float part = TAU / SHUTSIDES;
    float c = smoothstep(0.0, 0.85, s) * SHUTTER;
    float turned = a + SWIRL * c;
    float sa = mod(turned, part) - part * 0.5;
    float open = mix(r * 1.04, 1.12, c);
    float m = length(q) * cos(sa);
    float blades = max(max(open - m, abs(zl) - 0.09), u - 0.1);
    if (blades < d) {
      d = blades;
      hit.face = 1.0;
      hit.hoop = 0.0;
      // each blade's edge runs on from the opening to the wall
      float seam = length(q) * sin(mod(turned, part));
      hit.inlay = (m - open) * 0.8;
      hit.run = length(q) * sin(sa);
      hit.edge = min(abs(m - open), abs(seam - open * 0.45 * c) + (1.0 - c));
    }
  }
  hit.d = d;
}

Hit map(vec3 p) {
  int k = int(clamp(floor(p.z / STRETCH), 0.0, 8.0));
  int b = k * VECTORS;
  P0 = uStretch[b + 0];
  P1 = uStretch[b + 1];
  P2 = uStretch[b + 2];
  P3 = uStretch[b + 3];
  P4 = uStretch[b + 4];
  P5 = uStretch[b + 5];
  P6 = uStretch[b + 6];
  P7 = uStretch[b + 7];
  P8 = uStretch[b + 8];
  P9 = uStretch[b + 9];
  P10 = uStretch[b + 10];
  P11 = uStretch[b + 11];
  P12 = uStretch[b + 12];
  bool walls = GEN_A >= 0.0;
  float len = STRETCH / RINGS;
  float i = floor(p.z / len);
  float zl = p.z - (i + 0.5) * len;
  float ringD = (i + 0.5) * len - uCamZ;
  float s = nearness(ringD) * REACH;
  float kind = kindAt(ringD);

  float along = fract(p.z / STRETCH);
  vec2 q = p.xy - bendOff(p.z);
  // the twist is counted from the eye at a small rate: fast, it wound the far wall into ridges under a pixel
  if (TWIST != 0.0) q = turn(TWIST * 0.09 * (p.z - uCamZ)) * q;
  vec4 h = slowAt(p.z - uCamZ);
  float r = RADIUS * WIDTH + 0.4 * h.x;
  float env = sin(PI * along);
  env *= env;
  if (SPLIT > 0.0) { // two passages, which join again at the stretch's ends
    float part = nearness(p.z - uCamZ) * SPLIT;
    q.x = abs(q.x) - RADIUS * 0.95 * env * min(SPLIT, part * 1.6);
    r *= 1.0 - 0.34 * part * env;
  }
  float septum = SPLIT > 0.0 && env > 0.2 ? abs(p.x - bendOff(p.z).x) : 1e5;
  float wound = WIND * nearness(p.z - uCamZ) * smoothstep(0.0, 0.4, along) * smoothstep(1.0, 0.6, along);
  // The turn is counted from the stretch's middle. Counted from the eye, the ramp at each end wound a far wall through
  // radians within a unit or two, into ridges finer than a pixel: the white speckle.
  if (wound > 0.0) q = turn(wound * (along - 0.5) * STRETCH * 0.5) * q;
  float top = atan(q.x, q.y);
  float sec = outline(q, top, r, SIDES_, STRETCHED);
  // pieces turn over, passages part and arms grow, all clearest in a round one, whatever the stretch's shape
  if (ROUNDING > 0.0) sec = mix(sec, length(q) - r, ROUNDING * min(1.0, env * 2.5));
  float t = smoothstep(0.1, 0.9, along);
  if (k < 8 && t > 0.0) {
    int next = (k + 1) * VECTORS;
    vec4 o = uStretch[next];
    float stretched = uStretch[next + 1].x;
    if (o != SIDES_ || stretched != STRETCHED) sec = mix(sec, outline(q, top, r, o, stretched), t);
  }
  if (WIND > 0.0) { // the wall winds into a corkscrew
    sec += wound * (0.25 - 0.75 * pow(0.5 + 0.5 * cos(FLUTES * atan(q.y, q.x)), 3.0));
    sec *= 1.0 - 0.3 * WIND;
  }
  float a = atan(q.y, q.x);
  // far off it would only sparkle, and so would ribs wound into the corkscrew
  float relief = WIND > 0.0 ? 0.0 : smoothstep(18.0, 8.0, p.z - uCamZ);
  if (kind > 1.5) sec += relief * 0.09 * abs(fract(a * 24.0 / TAU) - 0.5) * 2.0;    // faceted
  else if (kind > 0.5) sec -= relief * 0.07 * pow(cos(p.z * PI / 0.4), 2.0);        // ribbed
  float u = sec; // out through the wall: 0 at its inner face

  Hit hit = Hit(1e5, 1.0, 0.0, 1.0, 0.0, s, -1.0, 0.0, 0.0, 0.0, 1.0);
  if (walls) { // a calm stretch's whole wall, lit by its pattern
    // towards both ends it runs into the next change: slots open into the gaps between rings, and the pattern gives way
    // to the plates' rectangles
    hit.join = 1.0 - smoothstep(0.0, JOIN, min(along, 1.0 - along) * STRETCH);
    hit.d = max(max(u - THICK, -u), abs(zl) - mix(0.81, 0.56, hit.join));
    hit.edge2 = length(vec2(u, abs(zl) - 0.56));
    vec4 unused; // the sparks' line, asked for again at the hit alone: at every step it cost over a millisecond
    vec2 lines = vec2(1.0);
    if (abs(u) < 0.9) {
      lines = wallLines(int(GEN_A) + 1, patternTurn(a, p.z), p.z + uBase, unused);
    }
    hit.edge = length(vec2(u, lines.x));
    hit.fine = length(vec2(u, lines.y));
    if (RELIEF + OPEN > 0.0 && hit.join < 1.0) { // the pattern as material: its lines stand out, its fields open
      float depth = RELIEF * 0.4 * (1.0 - hit.join);
      // how far into a field one is, and how far its lines stand out of it
      float field = min(lines.x, lines.y);
      float raised = 1.0 - smoothstep(0.03, 0.2, field);
      float back = depth * (1.0 - raised);
      float slab = max(u - THICK - back, back - u);
      if (OPEN > 0.0) slab = max(slab, (field - mix(0.5, 0.05, OPEN)) * (1.0 - hit.join));
      hit.d = max(slab * 0.7, abs(zl) - mix(0.81, 0.56, hit.join));
      hit.edge = length(vec2(u - back, lines.x));
      hit.fine = length(vec2(u - back, lines.y));
    }
  } else {
    ring(hit, q, u, a, zl, i, s, r);
    hit.edge = min(hit.edge, length(vec2(u, septum)));
    if (wound > 0.15) { // the corkscrew is one wall: no plates
      hit.d = max(u - THICK, -u);
      hit.edge = abs(sin(FLUTES * 0.5 * a)) * 1.1 + 2.0 * (1.0 - min(1.0, wound * 2.0));
      hit.inlay = 0.8 - abs(fract(a * FLUTES / TAU) - 0.5) * 2.0 * 0.8;
      hit.run = p.z; // its lines run down the passage
      hit.face = 0.0;
    }
  }
  hit.d = max(hit.d, KEEP - length(q));
  // what one looks through to: a second wall with its own ribs
  float rib = max(smoothstep(0.6, 0.95, cos(a * 12.0 + float(k))), smoothstep(0.7, 0.97, cos(p.z * TAU / 1.6)));
  float shell = OUTER - 0.3 * rib - sec;
  if (shell < hit.d) {
    hit.d = shell;
    hit.wall = 0.0;
    hit.edge = abs(rib - 0.5) * 0.25;
    hit.inlay = 0.0;
    hit.fine = -1.0;
    hit.join = 0.0;
  }
  // a neighbouring ring is another shape: never step far past this one's end
  hit.d = min(hit.d, len * 0.5 - abs(zl) + 0.14);
  return hit;
}

// the face's hue (0), the light's (1), the second light's (2)
vec3 colourOf(float kind, int which) { return uColour[int(kind + 0.5) * 3 + which]; }

// a lit line of width w, never thinner than a pixel: a thinner one is dimmed instead of speckling
float line(float dist, float w, float pixel) {
  w *= WIDE;
  float wide = max(w, pixel);
  float x = dist / wide;
  return exp(-x * x) * pow(w / wide, 0.7);
}

// one spark in each spacing of its line, off the middle by chance, so no two lines' sparks stand in rank
float sparkAt(vec4 spark) {
  float at = spark.y - uTime * RUN / spark.z;
  float uneven = chance(vec2(mod(floor(at), spark.w), 7.0)) - 0.5;
  float d = length(vec2(spark.x, (fract(at) - 0.5 - 0.6 * uneven) * spark.z)) / SPARK;
  return smoothstep(0.93, 0.99, 1.0 - 0.04 * d * d);
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;
  if (hidden(uv)) discard;
  vec3 dir = normalize(uForward + 0.82 * (uv.x * uRight + uv.y * uUp));
  float spread = 1.64 / uRes.y; // a pixel's width per unit of distance
  float t = 0.05;
  float glow = 0.0;
  // one loop marches the ray and then takes the normal's four samples, so map is compiled once: called from two places it
  // takes much longer to build
  Hit hit;
  vec3 n = vec3(0.0);
  int sampled = -1; // the normal's samples taken; -1 while marching
  float eps = 0.0;
  float outside = 0.0; // the farthest the ray was seen outside every surface
  for (int j = 0; j < 134; j++) {
    vec3 e = 2.0 * vec3(((sampled + 3) >> 1) & 1, (sampled >> 1) & 1, sampled & 1) - 1.0;
    Hit at = map(uEye + dir * t + (sampled < 0 ? vec3(0.0) : e * eps));
    if (sampled >= 0) {
      n += e * at.d;
      if (++sampled == 4) break;
    } else if (at.d < -0.0011 * t && j < 129) {
      // A curled blade's, twisted or tipped part's distance can be more than there really is, and a step goes in through
      // its face. Lit as a hit there, its edges broke into teeth and speckles: halve back towards the face instead
      t = 0.5 * (outside + t);
    } else if (at.d < 0.0011 * t) {
      hit = at;
      sampled = 0;
      eps = 0.002 + 0.0006 * t;
    } else {
      // light in the air round an edge: by the true distance to it, off the surface and along it
      float off = length(vec2(at.d, at.join > 0.5 ? at.edge2 : at.edge));
      glow += at.wall * exp(-off * 14.0 / GLOW) * min(at.d, 0.35) * exp(-t * 0.07 / SIGHT);
      outside = t;
      t += at.d * 0.85;
      if (t > FAR || j >= 129) break;
    }
  }
  float d = min(t, FAR);
  float kind = kindAt(d);
  vec4 h = slowAt(d);
  float kick = kickAt(d);
  // a build's rings of light, born far off
  float ring = pow(0.5 + 0.5 * cos((d + uTime * 24.0) * TAU / 11.0), 12.0);
  float coming = h.y * ring;
  vec3 light = colourOf(kind, 1);
  vec3 second = colourOf(kind, 2);
  vec3 colour = vec3(0.0);
  if (sampled == 4) {
    vec3 p = uEye + dir * t;
    n = normalize(n);
    float facing = clamp(-dot(n, dir), 0.0, 1.0);
    float pixel = t * spread / max(facing, 0.25);
    vec3 lamp = normalize(uEye + vec3(0.9, 1.2, 1.0) - p);
    float diffuse = max(dot(n, lamp), 0.0);
    float shine = pow(max(dot(reflect(dir, n), lamp), 0.0), 60.0);
    float rim = pow(1.0 - facing, 4.0);
    vec3 hue = mix(colourOf(kind, 0), light, hit.face);
    vec3 other = mix(light, second, hit.face);
    // near, middle and far, and neighbouring rings and plates, take different parts of the palette
    vec2 across = p.xy - bendOff(p.z);
    float plate_ = floor((atan(across.y, across.x) + PI) * 4.0 / PI);
    float group = t * 0.055 + 0.34 * mod(floor(p.z / RINGLEN), 3.0) + 0.21 * mod(plate_, 4.0);
    hue = tint(hue, group);
    other = tint(other, group + 0.62);
    second = tint(second, group + 1.1);
    float fill = 0.0; // how much of the panels shows here
    if (hit.wall > 0.5) {
      // near black, with depth in it: a low sheen of the hue and the nested lines of its face
      colour = hue * (0.008 + 0.07 * diffuse * diffuse + 0.1 * rim);
      float step_ = SPACING;
      float nested = abs(fract(hit.inlay / step_ + 0.5) - 0.5) * step_;
      bool patterned = hit.fine >= 0.0;
      float inlaid = hit.inlay > 0.08 ? line(nested, 0.011, pixel) : 0.0;
      // a pattern's dimmer lines closer together than the pixels would shimmer: they go out before that
      float inlay2 = 0.0, run2 = 0.0; // the incoming rectangles' inlay, and the place along its lines
      if (patterned) {
        if (hit.join > 0.0) { // as the plates of a change draw them; worked out here, not at every step of the march
          float sector = TAU / 8.0;
          float odd = mod(floor(p.z / RINGLEN), 2.0) * 0.5;
          vec2 q = p.xy - bendOff(p.z);
          vec2 on = vec2((mod(atan(q.y, q.x) + sector * odd, sector) - sector * 0.5) * RADIUS,
                         mod(p.z, RINGLEN) - RINGLEN * 0.5);
          vec2 sides = vec2(RADIUS * sector * 0.5 - 0.06, 0.56);
          inlay2 = frame(on.x, sides.x, on.y, sides.y);
          run2 = roundBox(on, sides);
        }
        float nested2 = abs(fract(inlay2 / step_ + 0.5) - 0.5) * step_;
        float coming2 = inlay2 > 0.08 ? line(nested2, 0.011, pixel) : 0.0;
        float dim = line(hit.fine, 0.011, pixel) * smoothstep(0.13, 0.052, pixel);
        if (GEN_B != GEN_A) dim *= 1.0 - GEN_T;
        inlaid = mix(dim, coming2, hit.join);
      }
      colour += hue * inlaid * (0.22 + 0.5 * diffuse + 1.2 * coming);
      colour += mix(second, vec3(1.0), 0.35) * inlaid * 1.3 * kick;
      colour += second * (inlaid * 1.4 + 0.05) * coming; // a build's ring, a band on the wall
      float changing = 4.0 * hit.s * (1.0 - hit.s); // a ring in the middle of its change is lit
      float edge = line(hit.edge, 0.017, pixel) * (patterned ? smoothstep(0.35, 0.1, pixel) : 1.0);
      // of two patterns each is as bright as its share, the second in its own colour. Its lines, and the sparks', are
      // asked for here alone: in the march the patterns cost too much
      vec4 spark;
      float other_ = 0.0;
      if (patterned) {
        vec2 q = p.xy - bendOff(p.z);
        // map was last asked beside this point, so P0 to P12 hold its stretch's
        bool two = GEN_B != GEN_A;
        vec2 found = wallLines(int(two ? GEN_B : GEN_A) + 1, patternTurn(atan(q.y, q.x), p.z), p.z + uBase, spark);
        if (two) {
          edge *= sqrt(1.0 - GEN_T);
          other_ = line(found.x, 0.017, pixel) * smoothstep(0.35, 0.1, pixel) * sqrt(GEN_T) * (1.0 - hit.join);
        }
      }
      if (hit.join > 0.0) edge = mix(edge, line(hit.edge2, 0.017, pixel), hit.join);
      colour += second * other_ * (0.75 + 1.5 * kick + 2.0 * coming);
      colour += other * edge * (0.75 + 1.1 * changing + 1.5 * kick + 2.0 * coming);
      // on an unbroken wall the lamp's highlight ran in long streaks, like plastic
      colour += vec3(edge * (0.5 * changing + 1.2 * kick) + (patterned ? mix(0.3, 1.3, hit.join) : 1.3) * shine);
      colour += hue * kick * 0.03;
      // where a calm wall runs into a change, each place keeps the pattern's sparks or takes the rectangles'
      if (patterned && chance(floor(p.xz * 3.0)) >= hit.join) {
        // the pattern's, from above
      } else if (hit.hoop > 0.0) {
        float many = floor(TAU * hit.hoop / 0.57 + 0.5);
        spark = vec4(hit.edge, hit.run * many, TAU * hit.hoop / many, many);
      } else { // a ring's face, or the rectangles coming into a calm wall: along the nested lines
        float inlay = patterned ? inlay2 : hit.inlay;
        float which = floor(inlay / step_ + 0.5);
        spark = vec4(inlay > 0.08 ? abs(inlay - which * step_) : 1e3,
                     (patterned ? run2 : hit.run) / step_ + 40.0 * chance(vec2(which, floor(p.z / RINGLEN))), step_, 4096.0);
      }
      // between the lines: panels in a calm wall's fields and on a plate's face, and the lines' light beside them
      float clear = patterned ? min(hit.edge, hit.fine) : min(hit.edge, hit.inlay > 0.08 ? nested : abs(hit.inlay));
      fill = smoothstep(0.01, 0.07, clear) * (1.0 + 0.5 * kick) * (0.75 + 0.5 * diffuse);
      colour += other * exp(-hit.edge * 7.0) * 0.06 * uFill;
      // far brighter than any line under it, and half white, so it stands out on a lit line of its own hue
      colour += mix(second, vec3(1.0), 0.5) * 3.5 * SPARKS * sqrt(h.z) * sparkAt(spark) * exp(-t * 0.12);
    } else {
      // behind the wall: it goes on, in smaller panels further out, with a few thin ribs
      colour = second * line(hit.edge, 0.008, pixel) * (0.16 + 0.8 * kick + 0.9 * coming);
      fill = 1.7 + kick + coming;
    }
    bool behind = hit.wall <= 0.5;
    vec2 q = p.xy - bendOff(p.z);
    colour += fill * uFill *
              panels(atan(q.y, q.x) / TAU, p.z + uBase, behind ? 16.0 : 8.0, TAU * (behind ? length(q) : RADIUS), RINGLEN * 0.5,
                     t * spread / max(facing, behind ? 0.05 : 0.02), uTime);
  }
  colour *= exp(-pow(d / (29.0 * SIGHT), 1.8));
  colour += tint(mix(light, second, 0.5 + 0.5 * sin(d * 0.21)), d * 0.06 + 0.4) * glow * GLOW * GLOW * (0.3 + 0.35 * kick + 0.5 * coming);
  // the far end: a light that carries the bass, coming nearer
  float end = smoothstep(18.0, FAR, d);
  colour += tint(light, d * 0.03) * end * (0.02 + 0.16 * h.x + 0.3 * coming);
  // a drop's edge, sweeping in
  colour += second * exp(-abs(d - uFront) * 1.2) * 0.35 * step(1.0, uFront) * step(uFront, FAR - 1.0);
  outColour = vec4(colour + rim(uv), d); // alpha: how far off, for pane.ts
}
`,Oe=["sides","apothem","round","star","stretch","rounding","split","wind","genA","genB","genT","skew","cells","length","depth","open","rings","sectors","halfL","zoff","halfT","gap","turnOver","roll","hoops","screen","cellKind","hole","cellSize","shutter","swirl","shutterSides","bladeLen","bladeW","bladeN","bladeAngle","bladeLift","bladeLeaf","bladeRound","bladeCurl","bladeTh","bladeZ","bladeU","bladeTaper","rimBoth","odd","inlayOn","seams","bladeGrow","flutes","change","unused"],Dn=Oe.length/4,Ta=Object.fromEntries(Oe.map(e=>[e,0])),je={...Ta,sides:6,apothem:1,round:1,genA:-1,genB:-1,cells:1,length:1,rings:6,sectors:8,halfL:.56,halfT:.09,cellSize:.6,cellKind:.5,hole:.425,swirl:1.6,shutterSides:7,bladeN:8,bladeTh:.1,odd:1,inlayOn:1,seams:1,flutes:4},re=(e,t,i,a=0,l=0)=>({sides:e,apothem:t,round:i,star:a,stretch:l}),Ze=[re(6,1,1),re(4,.9,.093),re(3,.895,0),re(6,.95,0),re(5,1.04,1,.26),re(2,.74,1,0,.75)],V=(e,t)=>({...je,rimBoth:1,...t,change:e}),le=2,Ge=[V(1,{screen:1,seams:0}),V(2,{rings:le,gap:1,turnOver:1,halfL:1.1,rounding:1}),V(3,{split:1,rounding:1}),V(4,{rings:le,roll:1,halfL:.9,seams:0,odd:0,bladeLen:1.3,bladeW:.7,bladeTaper:.93,bladeTh:.2,bladeAngle:-Math.PI/2,bladeU:-.05}),V(5,{rings:le,seams:0,rounding:1,bladeN:7,bladeLen:1.75,bladeGrow:1,bladeW:.4,bladeTaper:.775,bladeAngle:Math.PI/2,bladeU:-.09,bladeRound:1,bladeCurl:1.1}),V(6,{rings:le,halfL:.14,zoff:1,halfT:.108,seams:0,inlayOn:0,odd:0,rimBoth:0,bladeN:6,bladeLen:1.7,bladeW:1.068,bladeLeaf:1,bladeTh:.072,bladeLift:1.25,bladeZ:.8}),V(7,{wind:1}),V(8,{rings:le,shutter:1,halfL:.3,seams:0,inlayOn:0,odd:0}),V(9,{rings:le,hoops:1})],vt=e=>({...je,genA:e-1,genB:e-1}),Ea=["rings","sectors","shutterSides","bladeN","flutes"];function Ra(e,t,i){const a={...e};for(const m of Oe){const u=m.startsWith("blade")&&m!=="bladeLen"&&!e.bladeLen?t[m]:e[m],s=m.startsWith("blade")&&m!=="bladeLen"&&!t.bladeLen?e[m]:t[m];a[m]=u+(s-u)*i,Ea.includes(m)&&(a[m]=Math.round(a[m]))}a.change=i<.5?e.change:t.change;const[l,c]=[e.genA,t.genA];return l>=0&&c>=0?Object.assign(a,{genA:l,genB:c,genT:i}):a.genA=a.genB=i<.5?l:c,a}const I=(e,t,i)=>t+(i-t)*e(),J=(e,t,i)=>Math.floor(I(e,t,i+1)),Be=(e,t)=>t[Math.floor(e()*t.length)];function Aa(e){if(e()<.3)return Be(e,Ze);const t=e()<.35;return re(J(e,3,8),I(e,.9,1.05),t?I(e,.5,1):e()*e(),t?I(e,.1,.24):0,e()<.2?I(e,.25,.7):0)}function Sa(e,t,i){const a=e()<.55?(t+J(e,1,4))%5:t,l=e()<.3?I(e,.2,.5):0;return{...je,...i,genA:t,genB:a,genT:I(e,.25,.75),skew:e()<.5?I(e,.05,.2)*Be(e,[-1,1]):0,cells:Be(e,[.5,.75,1,1,1.5]),length:Be(e,[.5,1,1.5,2]),depth:I(e,.15,.75),open:l}}const La=(e,t)=>({...je,...t,sectors:J(e,4,12),rings:J(e,4,7),halfL:I(e,.36,.64)}),dn=e=>({plates:e.gap>0||e.turnOver>0,blade:e.bladeLen>0});function Pa(e,t,i){const a={...Ge[t],...i};if(e()<.65){const l=Ge[(t+J(e,1,8))%9],c=I(e,.6,1);if(l.screen)a.screen=c,a.rings=6;else if(l.shutter)a.shutter=I(e,.45,.8);else if(l.split)a.split=1;else if(l.wind)a.wind=c;else if(l.hoops)a.hoops=I(e,.4,.7);else if(dn(l).blade&&!dn(a).blade)for(const m of Oe)m.startsWith("blade")&&(a[m]=l[m]);else dn(l).plates?(a.gap=c,a.turnOver=l.turnOver*c):a.roll=c;a.rounding=Math.max(a.rounding,l.rounding*c)}return a.screen&&(a.cellKind=e(),a.cellSize=I(e,.45,.95),a.hole=I(e,.36,.46)),a.bladeLen&&(a.bladeN=J(e,5,11),a.bladeLen*=I(e,.8,1.25),a.bladeW*=I(e,.75,1.2),a.bladeLeaf=e()<.5?a.bladeLeaf:e(),a.bladeCurl=a.bladeRound?I(e,-1.8,1.8):0,a.bladeLift+=I(e,-.3,.3)),a.shutter&&(a.shutterSides=J(e,4,9),a.swirl=I(e,-2.2,2.2)),a.wind&&(a.flutes=J(e,2,7)),a.sectors=J(e,5,11),a.rings===le&&e()<.35&&(a.rings=3),a}const D=9.6,_a=2.4,xt=62,qn=9,Wn=Ze.length,bn=["honeycomb","pieces","dividing","inside out","arms","petals","corkscrew","iris","gyroscope"],Gn=6,Kn=96,Xn=1/32,pn=6,za=3,jn=2.8,Ma=1.8,Oa=40,Zn=14;function Ia(e,t){let i=Math.imul(t^2654435769,2246822507)^Math.imul(e+1663821227,3266489909);return i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),((i^i>>>15)>>>0)/4294967296}function mn(e,t,i){const a=Array.from({length:i},(l,c)=>c);for(let l=i-1;l>0;l--){const c=Math.floor(Ia(e,t+l)*(l+1));[a[l],a[c]]=[a[c],a[l]]}return a}const Ne=(e,t)=>(e%t+t)%t;function Ua(e){const t=mn(e,100,Wn),i=mn(e,200,bn.length),a=mn(e,300,Gn);let l=0,c,m=!1;const u=new Map;function s(f){const d=Math.floor(f/2),o=Ne(f,2)===1,x=o&&(c===void 0||f===c)?l||i[Ne(d,bn.length)]+1:0,g=o?0:a[Ne(d,Gn)],T=c!==void 0||m,R=o?d:d-1,v=T?Ze[t[Ne(o?d+1:d,Wn)]]:Aa(Le(e*1009+R+5e5)),k=Le(e*1013+f+7e5);let b;return x?b=T||l?{...Ge[x-1],...v}:Pa(k,x-1,v):T?b={...vt(g),...v}:b=g?Sa(k,g-1,v):La(k,v),{change:x,walls:g,point:b}}function h(f){let d=u.get(f);return d||(u.size>40&&u.clear(),u.set(f,d=s(f))),d}const p={time:0,place:4,speed:jn,kind:0,kindWas:0,droppedAt:-1/0,heard:new Float32Array(Kn*4),kicks:new Float32Array(pn*2).fill(100),stretchOf:h,bend:()=>.7-.3*Math.cos(2*Math.PI*(p.place+6-1.5*D)/(2*D)),skip(){const f=o=>D*(2*o+1.5);let d=Math.floor(p.place/(2*D))-1;for(;f(d)-Zn<=p.place+.5;)d++;p.place=f(d)-Zn},force(f,d){l=f,c=d,m=d!==void 0,u.clear()},pin(f,d){c=-1,m=!0,u.clear(),u.set(f,{change:d.genA<0?d.change:0,walls:d.genA+1,point:d})},front:()=>Math.max(-10,xt-(p.time-p.droppedAt)*Oa),parted(f){const d=Math.floor(f/D);return _a*.95*h(d).point.split*Math.sin(Math.PI*(f/D-d))**2},step(f,d){const o=d.presence;p.time+=f,d.dropped&&(p.kindWas=p.kind,p.kind=(p.kind+1)%za,p.droppedAt=p.time);const x=(jn+Ma*o*d.tension)*d.pace;p.speed=x+(p.speed-x)*Math.exp(-f/1.5),p.place+=p.speed*f,r=Math.max(Math.min(1,7*d.level),r*Math.exp(-f/.6));for(let g=0;g<pn;g++)p.kicks[g*2]+=f;for(d.kicked&&o>.05&&(p.kicks.copyWithin(2,0,(pn-1)*2),p.kicks[0]=0,p.kicks[1]=o*d.strength),w+=f;w>=Xn;w-=Xn)p.heard.copyWithin(4,0,(Kn-1)*4),p.heard[0]=o*d.bass+(1-o)*d.breath*.12*(1+Math.sin(p.time*.8)),p.heard[1]=Math.max(.4*o*d.tension,(1-o)*r),p.heard[2]=o*d.high}};let w=0,r=0;return p}const Na=288,Ca=9,bt=Object.fromEntries(de.map((e,t)=>[e.id.slice(2),t])),Fa=(e,t,i)=>Math.min(i,Math.max(t,e)),ke=(e,t)=>t-Math.abs(Math.abs(e)%(2*t)-t);function Ba(e,t){const i=l=>t[bt[l]],a={...e};return a.sides=2+ke(a.sides-2+i("sides"),7),a.round=ke(a.round+i("round"),1)*(1-Math.min(.8,Math.abs(i("sides")))),a.star=ke(a.star+i("star"),.3),a.stretch=ke(a.stretch+i("stretched"),.9),a.depth=ke(a.depth+i("relief"),1),a.open=Math.min(.8,a.open+i("open")),a.cells/=i("cells"),a.cellSize*=i("cells"),a.skew+=i("spiral"),a.turnOver+=i("turn"),a.gap=Math.max(a.gap,i("turn")*.8),a.bladeLift+=i("tilt"),a.roll+=a.bladeLen?0:i("tilt")*.25,a.bladeLen*=i("scale"),a.halfL*=Math.sqrt(i("scale")),a.shutter=Math.min(1,a.shutter+i("shutter")),a.rings=Fa(Math.round(a.rings+i("apart")),2,7),a}const $n=[[7,2,10],[5,11,1],[1,13,7]].flat();let $,yt=0;const Ha=()=>yt;function yn(e){yt=e,$.force(e)}const Da={name:"passage",fragment:ka,fine:1.25,controls:["change",ae.id,...de.map(e=>e.id)],shape:de,help:"1 to 9 one shape, 0 the show · V on to the next shape · [ ] how far off it begins",create(e){const t=Ua(e);$=t,yn(Number(Q.get("change")??0));const i=new Float32Array(qn*Dn*4),a=new Float32Array($n.length*3),l=new Float32Array(de.length);return{step({dt:c,strength:m,bins:u}){const s=ze();let h=0;if(u)for(let r=23;r<400;r++)h+=u[r]/255/377;const p=q("energy"),w=r=>Math.min(1,r*m);t.step(c,{pace:(.5+p)*(s?1:q("speed")),breath:2*p,presence:s?U.presence:0,strength:m,bass:w(U.feel.bass),tension:w(U.feel.tension),high:w(U.feel.high),level:w(h),kicked:s&&U.clock.kicked,dropped:U.clock.dropped})},draw(c,m,u){const s=Me();Rn(de,e,t.time,t.heard[0],l),$n.forEach((R,v)=>a.set(Ke(s.slice(3*R,3*R+3)),3*v));const h=Math.floor(t.place/D)-1;for(let R=0;R<qn;R++){const v=Ba(t.stretchOf(h+R).point,l);Oe.forEach((k,b)=>i[R*Dn*4+b]=v[k])}const p=t.parted(t.place),w=(t.parted(t.place+3)-p)/3,r=t.time,f=ve([w*.6+u.x*.75+.12*Math.sin(r*.23),u.y*.55+.08*Math.sin(r*.17),1]),d=t.bend(),o=d*(.2*Math.sin(r*.13)+.1*Math.sin(r*.071+2)),x=ve(xe([Math.sin(o),Math.cos(o),0],f)),g=xe(f,x),T=t.place-h*D;n.uniform2f(c.u("uRes"),m.width,m.height),n.uniform3f(c.u("uEye"),p,0,T),n.uniform3fv(c.u("uRight"),x),n.uniform3fv(c.u("uUp"),g),n.uniform3fv(c.u("uForward"),f),n.uniform1f(c.u("uCamZ"),T),n.uniform1f(c.u("uBase"),h*D%Na),n.uniform4fv(c.u("uStretch"),i),n.uniform1f(c.u("uBend"),d),n.uniform4fv(c.u("uHeard"),t.heard),n.uniform2fv(c.u("uKicks"),t.kicks),n.uniform1f(c.u("uKind"),t.kind),n.uniform1f(c.u("uKindWas"),t.kindWas),n.uniform1f(c.u("uFront"),Math.min(xt,t.front())),n.uniform1f(c.u("uTime"),r%1100),n.uniform1f(c.u("uFrom"),q("from")),n.uniform3fv(c.u("uColour"),a),n.uniform1fv(c.u("uShape"),l.subarray(0,Ca)),n.uniform1f(c.u("uFill"),l[bt.fill])},key(c){if(c>="0"&&c<="9")yn(Number(c));else if(c==="v")t.skip();else return!1;return!0}}}},j=[Da,ua,An],_e=["in turn","opening","portal","breaking"],He=["speed","energy","exposure"],qa=Pe.map(e=>e.id),Wa=[...He,ae.id,...ht],Ga=[ft,...ut.flat(),...Y].map(e=>e.id),Vn=4;function Ka(e){return e==="p.sparks"?ze():["t.corners","t.sharp","t.depth"].includes(e)?q("t.reshape")>0:!0}function Xa(e){const t=m=>l(ae.id,Math.max(ae.range[0],Math.min(ae.range[1],i.get(ae.id)+m))),{controls:i,page:a,pick:l,restore:c}=Nt({name:"perspective",knobs:dt,state:()=>ge.knobs,panel:[...He,...qa,"place","between","change"],choosers:[{id:"place",name:"place",choices:["the show",...j.map(m=>m.name)],get:e.place,set:e.pickPlace},{id:"between",name:"between places",choices:[..._e],get:e.between,set:e.pickBetween},{id:"change",name:"shapes",tip:"what the walls turn into",choices:["the show",...bn],get:e.change,set:e.pickChange}],folded:{title:"more",ids:[...He,ae.id,...ht,...Ga],headings:ta},knobBank:()=>e.bank(),key:m=>{if(e.key(m))a.showKnobs();else if(m==="p")l("place",(i.get("place")+1)%(j.length+1));else if(m==="[")t(-Vn);else if(m==="]")t(Vn);else return!1;return!0},look:e.look,note:e.note,means:(m,u)=>He.includes(m)?u===(e.here().name==="ice"):(e.here().controls.includes(m)||!j.some(h=>h.controls.includes(m)))&&!e.idle().includes(m)&&Ka(m),help:()=>({title:"Perspectives · places to travel through",first:`P the place · ${j.map(m=>m.help).join(" · ")} · the view follows the mouse`,after:"",moves:"M ear meter"})});return{page:a,restore:c}}const ja=[1.15,4.6],Za=11,Yn=7.5,Jn=3,kn=[.14,-.08],Ce=(e,t,i)=>{const a=Math.max(0,Math.min(1,(i-e)/(t-e)));return a*a*(3-2*a)};function $a(e,t,i){const a=1-1/i;let l=Za*(1-t),c=0,m=0;if(e==="portal"){const h=1-Ce(.3,.92,t);c=.62*Math.cos(t*4.2)*h,m=.14*Math.sin(t*5)*h}else l=t<a?Yn+(Jn-Yn)*(t/a):Jn*(1-(t-a)/(1-a));const u=t*i*4,s=Math.floor(u)+Ce(0,.35,u%1);return{kind:e,centre:[0,e==="portal"?.2*(1-t):0,Math.max(.02,l)],right:[Math.cos(c)*Math.cos(m),Math.cos(c)*Math.sin(m),Math.sin(c)],up:[-Math.sin(m),Math.cos(m),0],size:ja[e==="portal"?0:1]*Ce(0,.14,t),crack:Math.min(1,(s+1)/(a*i*4)),burst:e==="breaking"?Math.max(0,(t-a)/(1-a)):0,lit:Ce(0,.2,t)}}function kt(e,t){n.uniform1i(e("uPaneKind"),t===null?0:t.kind==="portal"?1:2),t&&(n.uniform3fv(e("uPaneC"),t.centre),n.uniform3fv(e("uPaneU"),t.right),n.uniform3fv(e("uPaneV"),t.up),n.uniform1f(e("uPaneSize"),t.size))}const Tt=`
uniform sampler2D uScene;
uniform vec2 uRes;
vec3 lightBehind() {
  vec2 at = uPaneC.xy / (uPaneC.z * 0.8);
  float across = clamp(uPaneSize / (uPaneC.z * 0.8) * uRes.y * 0.5, 1.0, uRes.y * 0.5);
  vec3 c = textureLod(uScene, (at * uRes.y + uRes) * 0.5 / uRes, log2(across)).rgb;
  return c / max(max(c.r, max(c.g, c.b)), 0.03) * 0.8;
}
`,Va=`#version 300 es
precision highp float;
${Xe}
${Tt}
uniform float uLit;
out vec4 outColour;
void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;
  vec4 here = texelFetch(uScene, ivec2(gl_FragCoord.xy), 0);
  bool through = inPane(uv);
  vec3 c = here.rgb;
  // where on the walls this pixel is, and which way that face looks: from how the distances run beside it
  vec3 p = normalize(vec3(uv * 0.8, 1.0)) * here.a;
  vec3 n = cross(dFdx(p), dFdy(p));
  if (!through) {
    n = dot(n, n) > 0.0 ? normalize(n) : vec3(0.0, 0.0, -1.0);
    if (dot(n, p) > 0.0) n = -n;
    vec3 to = uPaneC - p;
    float far2 = dot(to, to);
    float near = 1.0 / (1.0 + far2 / (2.5 * uPaneSize * uPaneSize + 1e-3));
    float facing = max(dot(n, to) * inversesqrt(far2), 0.0);
    float own = dot(c, vec3(0.3, 0.6, 0.1));
    c += lightBehind() * uLit * near * near * (0.55 + 0.45 * facing) * (0.04 + 0.8 * own);
  }
  outColour = vec4(c, through ? 1.0 : 0.0); // which place's glow the pixel takes (main.ts, POST)
}
`,Ya=`#version 300 es
precision highp float;
layout(location = 0) in vec3 aAt;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aMiddle;
layout(location = 3) in float aChance;
layout(location = 4) in float aRim;
${Xe}
${Tt}
uniform float uBurst, uCrack;
const vec2 STRUCK = vec2(${kn.join(", ")});
out vec3 vP, vN, vLight;
out float vRim, vChance, vCracked, vFresh;
vec3 turned(vec3 v, vec3 axis, float a) { return mix(axis * dot(axis, v), v, cos(a)) + sin(a) * cross(axis, v); }
void main() {
  float h = aChance, h2 = fract(h * 17.31), h3 = fract(h * 43.77);
  vec3 n = cross(uPaneU, uPaneV);
  // the pane is made to the size 1, the frame round a window of 1
  float size = uPaneSize;
  float out_ = length(aMiddle - STRUCK);
  // the struck point goes first
  float gone = clamp((uBurst - 0.22 * out_ - 0.08 * h2) / 0.7, 0.0, 1.0);
  vec3 axis = normalize(vec3(h - 0.5, h2 - 0.5, h3 - 0.5) + 1e-3);
  float spin = gone * (2.0 + 5.0 * h3);
  vec3 local = turned(aAt, axis, spin), normal = turned(aNormal, axis, spin);
  vec2 middle = aMiddle + (aMiddle - STRUCK) * gone * (0.5 + 0.8 * h);
  vec3 p = uPaneC + size * (uPaneU * (middle.x + local.x) + uPaneV * (middle.y + local.y) + n * local.z);
  // toward the eye and past it
  p.z -= gone * gone * (2.0 + 5.0 * h2);
  vP = p;
  vN = uPaneU * normal.x + uPaneV * normal.y + n * normal.z;
  vLight = lightBehind();
  vRim = aRim;
  vChance = h;
  float front = uCrack * 1.3 - 0.2 * h - out_;
  vCracked = uPaneKind == 2 ? smoothstep(-0.04, 0.04, front) : 0.0;
  vFresh = exp(-abs(front) * 9.0); // the crack just run is the brightest
  const float near = 0.05, far = 80.0;
  gl_Position = vec4(p.x / (0.8 * uRes.x / uRes.y), p.y / 0.8, (p.z * (far + near) - 2.0 * far * near) / (far - near), p.z);
}
`,Ja=`#version 300 es
precision highp float;
${Xe}
uniform sampler2D uScene;
uniform vec2 uRes;
uniform float uBurst;
in vec3 vP, vN, vLight;
in float vRim, vChance, vCracked, vFresh;
out vec4 outColour;
void main() {
  vec2 screen = gl_FragCoord.xy / uRes;
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;
  vec3 d = normalize(vP);
  vec3 n = normalize(vN);
  if (dot(n, d) > 0.0) n = -n;
  float facing = clamp(-dot(n, d), 0.0, 1.0);
  float fresnel = 0.05 + 0.95 * pow(1.0 - facing, 3.0);
  vec3 r = reflect(d, n);
  // what the face mirrors: the picture round about, where the mirrored ray points, so it slides as the face turns
  vec3 mirrored = textureLod(uScene, abs(fract((screen + r.xy * 0.33) * 0.5) * 2.0 - 1.0), 1.0 + 1.5 * vChance).rgb;
  // and what is seen through it, bent by the face
  vec3 through = textureLod(uScene, screen + n.xy * (0.05 + 0.04 * vChance), 1.5 + 2.0 * vChance * (1.0 - uBurst)).rgb;
  float pane = uPaneKind == 2 ? 1.0 : 0.0;
  vec3 ice = vec3(0.004, 0.012, 0.022) + vLight * 0.018;
  vec3 c = ice * (0.4 + 1.6 * vChance * vChance);
  c += through * mix(0.12, 0.1 + 0.45 * uBurst, pane) * (0.4 + vChance);
  c += mirrored * (0.25 + 1.6 * fresnel);
  // light from behind caught in the faces that turn from the eye
  c += vLight * (0.5 * pow(1.0 - facing, 2.0) + 0.05 * step(0.7, fract(vChance * 7.7)));
  // two hard glints: a lamp that travels with the eye, and the window's own light
  c += vec3(0.8) * pow(max(dot(r, normalize(vec3(0.3, 0.7, -0.6))), 0.0), 40.0);
  c += vLight * 1.2 * pow(max(dot(r, normalize(uPaneC + vec3(0.0, 0.0, 1.0) - vP)), 0.0), 12.0);
  // the sides of a face: a thin edge of light; on the pane, only where the cracks have reached
  float line = 1.0 - smoothstep(0.0, 1.6 * fwidth(vRim), 1.0 - vRim);
  // unevenly, as real cracks do: some gape and shine, some hardly show
  float gape = 0.1 + 1.6 * pow(fract(vChance * 29.3), 3.0) + 2.0 * vFresh * (1.0 - uBurst);
  c += mix(vec3(0.6), vLight, 0.6) * line * mix(0.5, vCracked * gape * (1.0 - 0.6 * uBurst), pane);
  outColour = vec4(c, inPane(uv) ? 1.0 : 0.0);
}
`,Qn=10;function Et(){const e=[];return{data:e,face:(i,a,l,c,m)=>{const u=[a[0]-i[0],a[1]-i[1],a[2]-i[2]],s=[l[0]-i[0],l[1]-i[1],l[2]-i[2]],h=[u[1]*s[2]-u[2]*s[1],u[2]*s[0]-u[0]*s[2],u[0]*s[1]-u[1]*s[0]],p=Math.hypot(...h)||1;for(const[w,r]of[i,a,l].entries())e.push(r[0]-c[0],r[1]-c[1],r[2],...h.map(f=>f/p),...c,m,w?1:0)}}}function Qa(e){const{data:t,face:i}=Et(),a=[0,.14,.31,.55,.85,1.1],l=11,c=a.map((u,s)=>Array.from({length:l},(h,p)=>{const w=(p+.95*(e()-.5)+s%2*.45)/l*2*Math.PI,r=s===a.length-1,f=s===0?0:u*(r?p%2?1+.8*e():.99+.05*e():.65+.6*e());return[f*Math.cos(w)+(r?0:kn[0]),f*Math.sin(w)+(r?0:kn[1])]})),m=u=>{const s=[u.reduce((r,f)=>r+f[0],0)/u.length,u.reduce((r,f)=>r+f[1],0)/u.length],h=e(),p=.006+.01*e(),w=[s[0],s[1],-p-.012*e()];u.forEach((r,f)=>{const d=u[(f+1)%u.length];i(w,[r[0],r[1],-p],[d[0],d[1],-p],s,h),i([r[0],r[1],-p],[r[0],r[1],p],[d[0],d[1],p],s,h),i([r[0],r[1],-p],[d[0],d[1],p],[d[0],d[1],-p],s,h)})};for(let u=0;u<a.length-1;u++)for(let s=0;s<l;s++){const h=(s+1)%l,[p,w,r,f]=[c[u][s],c[u+1][s],c[u+1][h],c[u][h]];u===0?m([p,w,r]):e()<.6?(m([p,w,r]),m([p,r,f])):m([p,w,r,f])}return t}function eo(e){const{data:t,face:i}=Et(),a=5,l=s=>{const h=s/6*2*Math.PI+Math.PI/2;return[Math.cos(h)/.866,Math.sin(h)/.866*1.04]},c=(s,h,p)=>{const[w,r]=[l(Math.floor(s/a)%6),l((Math.floor(s/a)+1)%6)],f=s%a/a;return[(w[0]+(r[0]-w[0])*f)*h,(w[1]+(r[1]-w[1])*f)*h,p]},m=6*a,u=Array.from({length:m},(s,h)=>({in_:c(h,.985,-.05),ridge:c(h,1.07+.06*e(),-.13-.1*e()),out:c(h,1.17+.15*e(),-.03),back:c(h,1.02,.14)}));for(let s=0;s<m;s++){const[h,p]=[u[s],u[(s+1)%m]],w=[(h.ridge[0]+p.ridge[0])/2,(h.ridge[1]+p.ridge[1])/2],r=e();for(const[f,d]of[["in_","ridge"],["ridge","out"],["out","back"],["back","in_"]])i(h[f],h[d],p[d],w,r),i(p[f],p[d],h[f],w,r)}for(let s=0;s<m;s++){if(e()<.45)continue;const[h,p]=[u[s].out,u[(s+1)%m].out],w=1.1+.32*e()**2,r=[(h[0]+p[0])/2*w,(h[1]+p[1])/2*w,-.08+.12*e()],f=[(h[0]+p[0])/2,(h[1]+p[1])/2,-.14],d=[f[0],f[1],.08],o=e();for(const[x,g]of[[h,f],[f,p],[p,d],[d,h]])i(r,x,g,[f[0],f[1]],o)}return t}function et(e){const t=n.createVertexArray();n.bindVertexArray(t),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e),n.STATIC_DRAW);let i=0;for(const[a,l]of[3,3,2,1,1].entries())n.enableVertexAttribArray(a),n.vertexAttribPointer(a,l,n.FLOAT,!1,Qn*4,i*4),i+=l;return n.bindVertexArray(null),{vao:t,count:e.length/Qn}}function no(e){const t=Le(e+911),i={portal:et(eo(t)),breaking:et(Qa(t))},a=n.createFramebuffer(),l=n.createRenderbuffer();let c=null,m=null,u=null;return{link(){m??=qe(Va,1),u??=qe(Ja,1,Ya)},ready:()=>!!m?.ready()&&!!u?.ready(),size(s,h){n.deleteTexture(c),c=n.createTexture(),n.bindTexture(n.TEXTURE_2D,c),n.texStorage2D(n.TEXTURE_2D,6,n.RGBA16F,s,h),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindRenderbuffer(n.RENDERBUFFER,l),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,s,h),n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,c,0),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,l)},draw(s,h,p,w){n.bindTexture(n.TEXTURE_2D,h),n.generateMipmap(n.TEXTURE_2D),n.bindFramebuffer(n.FRAMEBUFFER,a);for(const r of[m,u])n.useProgram(r.program),kt(r.u,s),n.uniform1i(r.u("uScene"),0),n.uniform2f(r.u("uRes"),p,w);if(n.useProgram(m.program),n.uniform1f(m.u("uLit"),s.lit*(s.kind==="portal"?1.1:.6)),n.drawArrays(n.TRIANGLES,0,3),s.size>0&&s.burst<1){n.useProgram(u.program),n.uniform1f(u.u("uBurst"),s.burst),n.uniform1f(u.u("uCrack"),s.crack),n.enable(n.DEPTH_TEST),n.clear(n.DEPTH_BUFFER_BIT);const r=i[s.kind];n.bindVertexArray(r.vao),n.drawArrays(n.TRIANGLES,0,r.count),n.bindVertexArray(null),n.disable(n.DEPTH_TEST)}return c}}}const gn=4,nt=1,wn=[28,36];function to(e,t){let i=Math.imul(t^2654435769,2246822507)^Math.imul(e+1663821227,3266489909);return i=Math.imul(i^i>>>15,739982445),((i^i>>>13)>>>0)/4294967296}function ao(e,t,i,a=0,l){let c=0,m=a,u=a,s=null,h=null,p=0,w=gn,r=nt,f=null,d=0;const o=()=>l??wn[0]+Math.floor(to(e,c)*(wn[1]-wn[0]+1)),x=()=>{if(m!==i)return i;const g=(u+1)%t;return g===i?(g+1)%t:g};return{hold(g,T=nt){h=g,r=T},held:()=>h,step(g){const T=f!==null&&Math.floor(g/4)!==Math.floor(f/4),R=f===null||g-f<0||g-f>1?0:g-f;f=g,s!==null&&(p+=R),s===null&&(T&&d++,(h===null?d>=o()-gn:h!==m)&&T&&(s=h??x(),w=h===null?gn:r,p=g%4));let v=s===null?0:p/(w*4);return v>=1&&(m=s,m!==i&&(u=m),s=null,c++,d=0,v=0),{here:m,next:s,open:v,visit:c,bars:w}}}}const oo=1.3,io=[87,88,91,92,93];if(!n.getExtension("EXT_color_buffer_float"))throw new Error("needs WebGL2 with float buffers");const so=`#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uRes;
uniform float uBright;
// outside the opening and inside it: the spill near and far, how far to white; from what brightness to what
uniform float uRadius;
uniform vec3 uSpill[2];
uniform vec2 uWhite[2];
out vec4 outColour;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 size = vec2(textureSize(uScene, 0));
  vec3 c = texture(uScene, uv).rgb;
  // under a window in space the picture itself says which side a pixel is (pane.ts)
  int side = uRadius < 0.0 ? int(textureLod(uScene, uv, 0.0).a + 0.5) : length((gl_FragCoord.xy * 2.0 - uRes) / uRes.y) < uRadius ? 1 : 0;
  for (int level = 1; level <= 5; level++) {
    vec3 soft = vec3(0.0);
    for (int k = 0; k < 6; k++) {
      float a = float(k) * 1.0472 + float(level) * 0.5;
      soft += textureLod(uScene, uv + vec2(cos(a), sin(a)) * exp2(float(level)) * 1.1 / size, float(level)).rgb;
    }
    c += soft * (level < 3 ? uSpill[side].x : uSpill[side].y);
  }
  c *= uBright;
  float top = max(c.r, max(c.g, c.b));
  c *= (1.0 - exp(-top * 1.5)) / max(top, 1e-5);
  c = mix(c, vec3(max(c.r, max(c.g, c.b))), uSpill[side].z * smoothstep(uWhite[side].x, uWhite[side].y, top));
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  outColour = vec4(c, 1.0);
}
`;Ft(1);const K=qe(so),ro={spill:[.04,.026],white:[.6,1.1,2.6]},Sn=Number(Q.get("seed")??1),$e=Math.max(0,j.findIndex(e=>e.name===(Q.get("place")??Q.get("start")))),O=j.map((e,t)=>({def:e,program:t===$e?pt(e,0):null,...e.create(Sn)})),Ie=no(Sn),Rt=()=>{Ie.link();for(const e of O)e.program??=pt(e.def,1)};Q.has("held")&&Rt();const X=ao(Sn,O.length,j.indexOf(An),$e,Number(Q.get("stay"))||void 0);Q.has("place")&&X.hold($e);let P={here:$e,next:null,open:0,visit:0,bars:4},we=_e.find(e=>e===Q.get("between"))??"in turn";const Tn=["portal","breaking","opening"];let De=Tn[0];const At=n.createFramebuffer(),Ln=1,tt=new Float32Array(48);n.activeTexture(n.TEXTURE0+Ln);n.bindTexture(n.TEXTURE_2D,n.createTexture());n.texStorage2D(n.TEXTURE_2D,1,n.RGB16F,16,1);n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR);n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE);n.activeTexture(n.TEXTURE0);function lo(){const e=Me();for(let t=0;t<16;t++)tt.set(Ke(e.slice(3*t,3*t+3)),3*t);n.activeTexture(n.TEXTURE0+Ln),n.texSubImage2D(n.TEXTURE_2D,0,0,0,16,1,n.RGB,n.FLOAT,tt),n.activeTexture(n.TEXTURE0)}let oe={width:0,height:0},me=null;function co(e){const[t,i]=[Math.round(zn.width*e),Math.round(zn.height*e)];t===oe.width&&i===oe.height||(oe={width:t,height:i},n.deleteTexture(me),me=n.createTexture(),n.bindTexture(n.TEXTURE_2D,me),n.texStorage2D(n.TEXTURE_2D,6,n.RGBA16F,t,i),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,At),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0),Ie.size(t,i))}let St=0,Lt;const Z={x:0,y:0},Ae={x:0,y:0},at=e=>Math.max(-1,Math.min(1,e));let ot=0;function ho(e,t,i){St+=t;const a=Gt(ge,e,t,i,0),l=ze();ot+=t*lt*ct(1)/60;const c=(.4+1.2*q("energy"))*(l?Ct():1),m=l?U.clock.beats:ot,u={dt:t,beats:m,bpm:U.clock.bpm,strength:c,bins:Lt??U.input?.bins};for(const p of O)p.step(u);const s=P.next;P=X.step(m),P.next!==null&&P.next!==s&&(O[P.next].arrive?.(),De=Ie.ready()?we==="in turn"?Tn[P.visit%Tn.length]:we:"opening");const h=Math.exp(-t/.35);return Ae.x=Z.x+(Ae.x-Z.x)*h,Ae.y=Z.y+(Ae.y-Z.y)*h,fo(),a.change!==null}const Pt=document.querySelector("#ways");let it="";function fo(){const e=P.next??P.here;Pt.hidden=O[e].def.name!=="branches"||!ge.shown;const t=`${e} ${O[e].idle?.()}`;t!==it&&(it=t,En?.page.showKnobs())}function st(e,t,i,a){const l=O[e],c=l.program;if(n.useProgram(c.program),l.draw(c,oe,Ae),n.uniform1i(c.u("uPal"),Ln),n.uniform2f(c.u("uOpening"),t,i?1:0),kt(c.u,a),i){const m=Ke(Me().slice(33,36)),u=a?0:1.6*Math.min(1,P.open*8)*(1-P.open);n.uniform3f(c.u("uRim"),m[0]*u,m[1]*u,m[2]*u)}n.drawArrays(n.TRIANGLES,0,3)}let _t=0,zt=null;function uo(){if(qt.length&&On(),Wt())return null;const e=O[P.here],t=O.map(m=>!!m.program?.ready());if(!K.ready()||!t[P.here])return On(),null;const i=P.next!==null&&t[P.next]?O[P.next]:null,a=i&&De!=="opening";co(Math.min(e.def.fine,i?.def.fine??e.def.fine,a?An.fine:1/0)),n.bindFramebuffer(n.FRAMEBUFFER,At),n.viewport(0,0,oe.width,oe.height);const l=a&&De!=="opening"?$a(De,P.open,P.bars):null,c=i&&!l?2.2*P.open**3:0;return lo(),st(P.here,c,!1,l),i&&(l||c>0)&&st(P.next,c,!0,l),_t=l?-1:c,zt=l?Ie.draw(l,me,oe.width,oe.height):me,{order:1}}const po=Kt();function mo(e){if(!K.ready()||!O[P.here].program?.ready())return;n.bindTexture(n.TEXTURE_2D,zt),n.generateMipmap(n.TEXTURE_2D),n.useProgram(K.program),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,Ee.width,Ee.height),n.uniform2f(K.u("uRes"),Ee.width,Ee.height),n.uniform1f(K.u("uBright"),q("exposure")/oo),n.uniform1f(K.u("uRadius"),_t);const t=[P.here,P.next??P.here].map(a=>O[a].def.tone??ro);n.uniform3fv(K.u("uSpill[0]"),t.flatMap(a=>[...a.spill,a.white[0]])),n.uniform2fv(K.u("uWhite[0]"),t.flatMap(a=>a.white.slice(1)));const i=e===void 0?1:po(e);Ht(n,i),window.firstPicture||(n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,new Uint8Array(4)),window.firstPicture=performance.now()),(!Dt||i===1)&&Rt()}const rt=()=>["drift",...O[P.next??P.here].def.shape.map(e=>e.id)];let Te=0;const En=Xa({bank:()=>Te?rt().slice(8*(Te-1),8*Te):O[P.next??P.here].def.knobs??Wa,change:Ha,pickChange:yn,place:()=>X.held()===null?0:X.held()+1,pickPlace:e=>X.hold(e===0?null:e-1,we==="opening"?1:2),between:()=>_e.indexOf(we),pickBetween:e=>we=_e[e],here:()=>O[P.next??P.here].def,idle:()=>O[P.next??P.here].idle?.()??[],key:e=>O[P.next??P.here].key(e),look:(e,t)=>{Z.x=at(Z.x-e),Z.y=at(Z.y-t)},note:e=>{const t=io.indexOf(e);if(t>=0&&t<3)O[P.next??P.here].key(Object.keys(We)[t]);else if(t===4)Te=(Te+1)%(1+Math.ceil(rt().length/8));else if(t===3){const i=X.held()===null?0:X.held()+1;X.hold(i<O.length?i:null)}}});for(const e of Pt.querySelectorAll("button"))e.onclick=()=>{Se.choose(We[e.dataset.key]),e.blur()};Ee.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(Z.x=e.clientX/window.innerWidth*2-1,Z.y=1-e.clientY/window.innerHeight*2)});Xt({page:En.page,restore:En.restore,step:ho,drawScene:uo,present:mo,seconds:()=>St,fed:e=>Lt=e,ready:()=>O.every(e=>e.program?.ready())&&K.ready()&&Ie.ready()});window.perspectiveInfo=()=>({...Bt(),place:O[P.here].def.name,open:P.open,programs:[...O.map(e=>[e.def.name,e.program?Mn.get(e.program)():"not asked for"]),["glow",Mn.get(K)()]]});window.look=(e,t)=>{const i=e*2-1;$.force(e,i),$.place=D*(i+.5)-t};window.walls=e=>{$.force(0,-1);let t=0;for(;$.stretchOf(t).walls!==e;)t+=2;$.place=D*t+.3};window.meet=(e,t)=>{$.place=D*(e+.5)-t};window.between=(e,t,i,a)=>{const l=u=>u>0?Ge[u-1]:vt(-u),c=Ze[0],m=Ra({...l(e),...c},{...l(t),...c},i);$.pin(1,m),$.place=D*1.5-a};window.stand=e=>{Se.place=Se.forkOf(Se.index).z-e};window.place=e=>{const t=j.findIndex(i=>i.name===e);X.hold(t),P={here:t,next:null,open:0,visit:0,bars:4}};window.into=(e,t)=>{t&&(we=_e.find(i=>i===t)),X.hold(j.findIndex(i=>i.name===e),4)};window.shapeOf=e=>j.find(t=>t.name===e).shape.map(({id:t,range:[i,a]})=>({id:t,from:i,to:a}));
