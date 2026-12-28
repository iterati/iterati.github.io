import"./context-D3XY06_d.js";import{e as q,s as Ue,a as Et,n as At,S as St,E as Rt,P as Lt,o as zt,p as Q,l as Le,g as t,d as ze,m as I,B as Zn,j as $n,b as Vn,i as ke,c as _t,f as Mt,r as Pt,h as dn}from"./params-Cgvv6VKP.js";import{l as Yn,b as Ot,o as It,r as Nt,p as yn,d as Ut,a as Ht,c as Ct,u as Bt,i as un,e as Ft,s as Dt,f as qt}from"./step-aQ78c7IY.js";import{u as Be,p as kn,o as Tn,a as Wt}from"./pages-BXG0P7n4.js";import{c as Gt,d as Ke,b as jt}from"./look-y2MCcifk.js";import{l as Kt}from"./page-CanxxwJ5.js";const Xt=`#version 300 es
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
  outColour = vec4(colour + rim(uv), 1.0);
}
`,W=32,Xe=12,Ze=16,pn=10,$e=7,Ve=30,oe=4,Ye=5,En=96,Je=6,An=6;function ne(e,n){let i=Math.imul(n^2654435769,2246822507)^Math.imul(e+1663821227,3266489909);return i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),((i^i>>>15)>>>0)/4294967296}const Qe=e=>{const n=Math.min(1,Math.max(0,e));return n*n*(3-2*n)};function Zt(e,n=()=>({often:.3,three:.55})){const i=[],o=new Map,s=[[0,0]],c=[];let m=0;function v(h){for(;c.length<=h;){const l=m*W+Ve;c.push(l),ne(e,m*8+7)<n().often&&c.push(l+W/2),m++}return c[h]}function d(h){i[h]??=ne(e,h*16+1)<n().three;const l=i[h]?3:2,a=(ne(e,h*16+2)-.5)*.9,f=(l===3?[[-2.8,-1.6],[0,3.2],[2.8,-1.6]]:[[-3,0],[3,0]]).map(([b,L])=>[b*Math.cos(a)-L*Math.sin(a),b*Math.sin(a)+L*Math.cos(a)]),[k,A]=g(h),u=Math.floor(ne(e,h*16+3)*5),y=Math.floor(ne(e,h*16+5)*4),x=f.map((b,L)=>(k+1+(u+L*2)%5)%An),S=f.map((b,L)=>(A+1+(y+L)%(Ye-1))%Ye),R=v(h+1)-v(h)>=W;return{z:v(h),ways:f,colours:x,shapes:S,mids:S.map(b=>R?(b+2)%Ye:-1),own:Math.floor(ne(e,h*16+4)*l),cross:[(ne(e,h*16+6)-.5)*1.6+(ne(e,h*16+8)<.3?Math.PI/2:0),(k+3)%An,R?1:0]}}const p=(h,l)=>o.get(h)??l.own;function g(h){for(;s.length<=h;){const l=s.length-1,a=d(l),w=p(l,a);s.push([a.colours[w],a.mids[w]<0?a.shapes[w]:a.mids[w]])}return s[h]}const T={time:0,beats:pn,place:pn*W/Ze+$e+Ve-W,index:0,heard:new Float32Array(En*4),kicks:new Float32Array(Je*2).fill(100),forkOf:d,trunkOf:g,wayOf:p,open:()=>T.place<d(T.index).z-.5?T.index:T.index+1,marked:()=>T.place<d(T.index).z+$e?T.index:T.index+1,choose(h){const l=T.open(),a=d(l).ways.length;o.set(l,h<0?0:h>0?a-1:Math.floor(a/2)),s.length=Math.min(s.length,l+1)},step(h,l){T.time+=h;const a=l.bpm/60*W/Ze,f=((l.beats*W/Ze+$e+Ve-W-T.place)%W+1.5*W)%W-W/2;for(T.place+=Math.max(.4*a,a+.2*f)*h,T.beats=l.beats;T.place>d(T.index+1).z+2;)T.index++;for(let k=0;k<Je;k++)T.kicks[k*2]+=h;for(l.kicked&&l.presence>.05&&(T.kicks.copyWithin(2,0,(Je-1)*2),T.kicks[0]=0,T.kicks[1]=l.presence),r+=h;r>=1/32;r-=1/32)T.heard.copyWithin(4,0,(En-1)*4),T.heard[0]=l.presence*l.bass,T.heard[1]=l.presence*l.tension,T.heard[2]=l.presence*l.high}};let r=0;return T}const Jn={id:"drift",name:"shape drift",range:[0,1],init:.5,wander:0},E=(e,n,i,o,s,c=0,m=0)=>({id:e,name:n,range:[i,o],init:s,moves:c,music:m,wander:0});function vn(e,n,i,o,s=new Float32Array(e.length)){const c=q("drift"),m=Ue(n);return e.forEach(({id:v,range:[d,p],moves:g=0,music:T=0},r)=>{const h=.02+.06*m(),l=m()<.5?-1:1,a=(p-d)*(2*c*g*l*Math.sin(i*h)+T*o);s[r]=Math.min(p,Math.max(d,q(v)+a))}),s}const Te=[E("t.reshape","cornered section",0,1,0,.45),E("t.corners","corners",3,9,5,.4),E("t.sharp","corner sharpness",0,1,.5,.3),E("t.depth","corner depth",0,.4,.18,.3),E("t.width","width",.75,1.35,1,.2,.05),E("t.density","line density",.5,2,1,.15),E("t.thick","line thickness",.5,3,1,.1,.1),E("t.direction","line direction",-1,1,0,.3),E("t.glow","glow",0,2.5,1,.1,.15),E("t.sight","how far one sees",.3,1.8,1,.1),E("t.glimpse","glimpse size",0,1.4,1,.15),E("t.travel","colour travel",0,1,1),E("t.bend","bend",0,1.8,1,.3),E("t.forks","forks half way",0,1,.3),E("t.ways","three ways",0,1,.55),E("t.fill","how filled",0,3,1,.064,.027)],de=[E("p.width","width",.8,1.25,1,.2,.05),E("p.twist","twist",-1,1,0,.3),E("p.thick","line thickness",.5,3,1,.1,.1),E("p.spacing","line spacing",.09,.34,.17,.3),E("p.glow","glow",1,3,1,.1,.15),E("p.sight","how far one sees",.3,1.8,1,.1),E("p.reach","how far changes go",0,1,1,.15),E("p.travel","colour travel",0,1,1),E("p.sparks","sparks",0,2.5,1,.1),E("p.sides","sides",-3,3,0,0),E("p.round","roundness",-1,1,0,.15),E("p.star","star",0,.25,0,0),E("p.stretched","stretched",0,.7,0,0),E("p.relief","relief depth",-1,1,0,.15),E("p.open","open wall",0,.8,0,0),E("p.cells","cell size",.5,2,1,0),E("p.spiral","spiral",-.3,.3,0,0),E("p.turn","turn",0,1,0,0),E("p.tilt","tilt",-1.2,1.2,0,.1),E("p.scale","scale",.5,1.8,1,.1),E("p.shutter","shutter",0,1,0,0),E("p.apart","rings apart",-3,4,0,0),E("p.fill","how filled",0,3,1,.064,.027)],Qn=[de,Te],Y=[E("i.from","first colour",0,1,0,.25),E("i.reach","colour reach",.1,1,.7,.15),E("i.tint","colour in the ice",0,1,1),E("i.faceSize","face size",0,1,.6,.25),E("i.sharpness","sharpness",0,1,.65,.22),E("i.clearness","clearness",0,1,.55,.22),E("i.lampDepth","lamp depth",.1,3,.5,.08),E("i.wetness","wet floor",0,1,.7,.18),E("i.bubbles","bubbles",0,1,.4,.25),E("i.icicles","icicles",0,1,.45,.25),E("i.width","tunnel width",.75,1.4,1,.15),E("i.bend","bend",0,6,1,.06),E("i.hallSize","hall size",9,26,16,.08),E("i.lamps","lamp count",0,1,.55,.2,.1),E("i.bright","lamp light",.4,2,1,.08,.12),E("i.spread","lamp spread",0,1,.45,.22),E("i.drift","lamp travel",0,2,1,.18,.15),E("i.kick","kick light",0,2,1,.07),E("i.orbs","how many",3,9,8,.12),E("i.orbSpeed","light speed",.2,2.5,1,.1),E("i.against","against you",0,1,.35,.18),E("i.tail","tails",.1,5,2.2,.14),E("i.orbGlow","light glow",.05,2,1,.07),E("i.orbLight","light on the ice",0,2,1,.07)],$t={"i.from":"colour","i.faceSize":"ice","i.lamps":"lamps","i.orbs":"flying lights"},Re=[Ke("i.broken","broken ice"),Ke("i.lit","light"),Ke("i.motion","motion")],Vt={"i.broken":{faceSize:-.45,sharpness:.35,clearness:-.25,icicles:.45,bubbles:.4},"i.lit":{bright:.6,lamps:.45,kick:.7,orbGlow:.7,orbLight:.7,wetness:.25},"i.motion":{orbSpeed:.9,tail:1.8,against:.35,drift:.9,bend:1.5}},Yt=Re.map(({id:e,name:n})=>Gt(e,n,Object.entries(Vt[e]).map(([i,o])=>[i,-o,o]))),ae={id:"from",name:"change from",range:[8,50],init:19,wander:0},Jt={spread:.75,groups:3},Qt={spread:.65,groups:2},ea=Et.map(e=>({...e,init:Jt[e.id]??e.init})),et=[St,Rt,ae,...Lt,...ea,Jn,...Qn.flat(),...Re,...Y];let pe;function na(e){pe=At(e,et),pe.floor=Qt,zt(pe)}na(Q);const ta=`
uniform vec2 uOpening; // its radius in half screen heights, and whether this is the place seen in it
uniform vec3 uRim;
bool hidden(vec2 uv) { return uOpening.x > 0.0 && (length(uv) < uOpening.x) != (uOpening.y > 0.5); }
vec3 rim(vec2 uv) {
  if (uOpening.y < 0.5) return vec3(0.0);
  float off = (length(uv) - uOpening.x) / (0.006 + 0.012 * uOpening.x);
  return uRim * exp(-off * off);
}
`,aa=`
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
`,nt=(e,n)=>Yn(e.fragment.replace("//#opening",ta+aa),n),ge=e=>e.map(n=>n/Math.hypot(...e)),we=(e,n)=>[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]],oa=3744,Sn=[0,3,5,8,11,13],He={arrowleft:-1,arrowup:0,arrowright:1};let Se;const ia={name:"branches",fragment:Xt,fine:1.25,controls:Te.map(e=>e.id),shape:Te,help:"← ↑ → the way at the next fork",create(e){const n=Zt(e,()=>({often:q("t.forks"),three:q("t.ways")})),i=new Float32Array(Te.length);Se=n;const o=new Float32Array(oe),s=new Int32Array(oe),c=new Int32Array(oe),m=new Float32Array(oe*12),v=new Float32Array(oe*4),d=new Float32Array(oe),p=new Float32Array(Sn.length*3);let g=n.beats;const T={x:0,y:0};return{step({dt:r,beats:h,bpm:l,strength:a}){const w=x=>Math.min(1,x*a);if(ze())n.step(r,{beats:h+pn,bpm:l,presence:I.presence,bass:w(I.feel.bass),tension:w(I.feel.tension),high:w(I.feel.high),kicked:I.clock.kicked});else{const x=Zn*$n(1),S=g;g+=r*x/60;const R=(g+.5)%1;n.step(r,{beats:g,bpm:x,presence:.75,bass:.2+.7*Math.exp(-R*4),tension:Math.max(0,(g%16-12)/4),high:.3,kicked:Math.floor(g)>Math.floor(S)})}const f=n.forkOf(n.index),k=f.ways[n.wayOf(n.index,f)],A=n.place-f.z,u=(Qe((A+11)/Xe)-Qe(A/Xe))/11,y=Math.exp(-r/.45);T.x=k[0]*u*.7*(1-y)+T.x*y,T.y=k[1]*u*.7*(1-y)+T.y*y},draw(r,h,l){const a=n.forkOf(n.index),w=n.wayOf(n.index,a),f=n.marked();for(let b=0;b<oe;b++){const L=n.forkOf(n.index+b);o[b]=L.z-n.place,s[b]=L.ways.length,c[b]=n.wayOf(n.index+b,L),L.ways.forEach(([M,U],_)=>m.set([M,U,L.colours[_],L.shapes[_]],b*12+_*4)),v.set([...L.cross,0],b*4),d[b]=L.mids[c[b]]}const k=Le();vn(Te,e,n.time,n.heard[0],i),Sn.forEach((b,L)=>p.set(Be(k.slice(3*b,3*b+3)),3*L));const A=Qe((n.place-a.z)/Xe),u=n.time,y=ge([T.x+l.x*.5+.05*Math.sin(u*.23),T.y+l.y*.35+.035*Math.sin(u*.17),1]),x=.16*Math.sin(u*.11)+.08*Math.sin(u*.067+2),S=ge(we([Math.sin(x),Math.cos(x),0],y)),R=we(y,S);t.uniform2f(r.u("uRes"),h.width,h.height),t.uniform3f(r.u("uEye"),a.ways[w][0]*A,a.ways[w][1]*A,0),t.uniform3fv(r.u("uRight"),S),t.uniform3fv(r.u("uUp"),R),t.uniform3fv(r.u("uForward"),y),t.uniform1f(r.u("uBase"),n.place%oa),t.uniform1fv(r.u("uZ"),o),t.uniform1iv(r.u("uCount"),s),t.uniform1iv(r.u("uTaken"),c),t.uniform4fv(r.u("uWays"),m),t.uniform4fv(r.u("uCross"),v),t.uniform1fv(r.u("uMid"),d),t.uniform2fv(r.u("uTrunk"),n.trunkOf(n.index)),t.uniform1i(r.u("uChosen"),c[f-n.index]),t.uniform1i(r.u("uLit"),f-n.index),t.uniform3fv(r.u("uColours"),p),t.uniform1fv(r.u("uShape"),i),t.uniform4fv(r.u("uHeard"),n.heard),t.uniform2fv(r.u("uKicks"),n.kicks),t.uniform1f(r.u("uTime"),u%1100)},key(r){return r in He?(n.choose(He[r]),!0):!1}}}},sa=`#version 300 es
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
  outColour = vec4(colour * 1.45 + rim(uv), 1.0);
}
`,Oe=12,tt=9,en=Oe-tt,ve=-3,xe=22,ie=(e,n,i)=>{const o=Math.min(1,Math.max(0,(i-e)/(n-e)));return o*o*(3-2*o)},Rn={ahead:0,angle:0,rad:0,pace:0,size:0,phase:0,age:0,boost:0};function la(e,n){let i=0,o=0,s=0;const c=(d,p)=>{const g=T=>n(e,i,T);i++,Object.assign(d,{ahead:p,angle:-.5+4.14*g(100),rad:.9+.85*g(101),pace:.6+.8*g(102),size:.17+.16*g(103)**2,phase:6.28*g(104),age:0,boost:0})},m=Array.from({length:tt},(d,p)=>{const g={...Rn,stop:p,turn:(p*.618+.3)%1,way:1};return c(g,1.5+(p*.382+.1)%1*13),g.age=1,g}),v=Array.from({length:en},(d,p)=>({...Rn,stop:p*2+1,live:!1}));return{kick(d){const p=v[o%en];c(p,.6),p.live=!0,p.stop+=en,p.angle=[2.8,.35,1.9][o%3],p.rad=1.1,p.size=.3,p.strength=d,o++},flight(){for(const[d,p]of m.entries())p.ahead=ve+3.5-d*.5,p.boost=16+2*(d%3),p.way=1,p.age=0},step(d,p){const g=p.v;s+=d*(.4+2.2*p.bass);const T=p.hall&&p.place>p.hall[0]-30&&p.place<p.hall[0]+p.mouth;for(const r of m){r.way=T||r.turn>=g.against?1:-1;const h=r.way*g.orbSpeed*(r.way>0?1.7:5)*r.pace*(.6+1.1*p.bass)+r.boost;r.ahead+=h*d,r.rel=h,r.age+=d,r.boost*=Math.exp(-d/.9),r.ahead>xe?c(r,ve):r.ahead<ve&&c(r,xe)}for(const r of v)r.live&&(r.rel=g.orbSpeed*24,r.ahead+=r.rel*d,r.age+=d,r.live=r.ahead<xe)},fill(d,p,g,T,r,h){const l=d.v,a=(u,y)=>{const x=d.place+y,S=d.hallness(x),[R,b]=p(x),L=u.rad*(1+S*l.hallSize*.2),M=u.angle+.35*Math.sin(x*.17+u.phase);let U=R+Math.cos(M)*L+.3*Math.sin(s+x*.2);const _=Math.max(-.65,b+Math.sin(M)*u.rad*(1+S*2.2)+.15*Math.sin(s*1.3+x*.3));for(let P=0;P<d.pillarCount;P++){const[G,ee,B]=d.pillars.subarray(P*4,P*4+3),C=U-R-G,F=B*3*S*Math.exp(-(((x-ee)/(B*4))**2));Math.abs(C)<F&&(U+=(C<0?-F:F)-C)}return[U,_,x]};let w=0;const f=d.hall?ie(d.hall[0]-8,d.hall[0]+4,d.place)*(1-ie(d.hall[0]+d.mouth*.7,d.hall[0]+d.mouth*1.6,d.place)):0,k=(u,y)=>{if(y<.01)return;const x=a(u,u.ahead),S=l.tail*(.4+.035*Math.abs(u.rel??0));T.set([...x,u.size],w*4),r.set(a(u,u.ahead-Math.sign(u.rel??1)*S),w*3);const R=4.8+d.hallness(x[2])*l.hallSize*.55+6*f;h.set([...g(u.stop).map(b=>b*y*(1+.8*f)),R],w*4),w++},A=u=>ie(0,.3,u.age)*ie(ve,ve+1.5,u.ahead)*(1-ie(xe-7,xe,u.ahead));for(const[u,y]of m.entries()){const x=y.size<.2?1+1.4*d.high*Math.max(0,Math.sin(d.time*17+y.phase)):1;k(y,A(y)*ie(u,u+1,l.orbs)*x)}for(const u of v)u.live&&k(u,ie(0,.12,u.age)*A({...u,age:1})*1.2*u.strength);return w}}}const ue=512,te=96,Ln=64,at=6,nn=1.7,ra=26,ha=48,ca=22,tn=1/30,an=30,zn=4,on=5,fa=14,he=60/126;function re(e,n,i=0){let o=Math.imul(n+i*7919^2654435769,2246822507)^Math.imul(e+1663821227,3266489909);return o=Math.imul(o^o>>>15,739982445),o=Math.imul(o^o>>>12,695872825),((o^o>>>15)>>>0)/4294967296}const ce=(e,n,i)=>Math.min(i,Math.max(n,e)),_n=[0,5,11,3,8,13],fe=4,da=3;function ua(e,n,i){const o=[];let s=0;i(0,0);const c={stops:[],hue:{value:0},contrast:{value:1},radius:{value:1},time:{value:0},bands:{value:1},flat:{value:0}},m=w=>{const[f,k,A]=kn(c,w),u=Math.max(0,1-Math.abs(A-80)/55),y=Tn([Math.max(ce(f,.58,.72),.58+.34*u),ce(Math.max(k,.15),.06,.32),A]).map(S=>S**2.2),x=Math.max(...y,.001);return y.map(S=>S/x)},v=w=>m(n.from+_n[w%_n.length]/16*(n.reach/.7)),d=la(e,re);let p=[],g=0,T=0,r=0,h=null,l=4*(10+Math.floor(re(e,0,60)*3));const a={time:0,place:2,speed:1.6,v:n,orbs:d,stopLight:w=>v(w),palette:c,row:1,cell:2,mouth:12,pillars:new Float32Array(zn*4),pillarCount:0,hallLamps:[],ownBeat:!0,bass:0,high:0,glow:0,flood:0,rising:0,hall:null,hallness(w){if(!a.hall)return 0;const f=k=>{const A=Math.min(1,Math.max(0,k));return A*A*(3-2*A)};return f((w-a.hall[0])/a.mouth)*(1-f((w-a.hall[1])/a.mouth+1))},hallSoon(){a.hall||(l=4*Math.ceil(((h??a.time/he)+8)/4))},arrive(){a.hall=null,l=4*Math.ceil(((h??a.time/he)+30)/4)},light:new Float32Array(ue*te*4),pairAt(w){const f=w/ra,k=Math.floor(f),A=Math.min(1,Math.max(0,(f-k-.75)*4)),u=S=>{const R=(S%fe+fe)%fe;return[v(R),v(R+2)]},[y,x]=[u(k),u(k+1)];return[0,1].map(S=>y[S].map((R,b)=>R+(x[S][b]-R)*A))},ice(){const w=c.stops.reduce((b,L)=>L.lch[0].value<b.lch[0].value?L:b),[f,k,A]=kn(c,w.at),u=Tn([.65,k<.09?k*.5:ce(k*1.4,.12,.26),A]).map(b=>b**2.2),y=Math.max(...u,.001),x=u.map(b=>b/y),S=.2*x[0]+.7*x[1]+.1*x[2],R=Math.min(1,.28/S)*(f<.47?.3:k<.09?.55:1);return[.03,.43,1].map((b,L)=>b+(x[L]*R-b)*n.tint)},kick(w=1){g++,d.kick(w),p.unshift({age:0,strength:w,z:a.place+2.6,angle:[3,.15,1.9,2.6,.5,1.2][g%6],second:g%4===0}),p=p.slice(0,6)},step(w,f,k=1){a.time+=w;let A,u,y,x=!1;const S=f&&f.presence>.05,R=f?60/f.bpm:he,b=f?f.beats:a.time/he;if(h!==null&&Math.abs(b-h)>16&&!a.hall&&(l=4*Math.ceil((b+24)/4)),h=b,f?.dropped&&(x=!0),S)A=f.bass,u=f.tension,y=f.high,f.kicked&&a.kick(f.presence);else{const _=Math.floor(a.time/he),P=_%64>=48;_!==T&&a.ownBeat&&!P&&a.kick(.85),_!==T&&a.ownBeat&&!f&&_>0&&_%64===0&&(x=!0),T=_,u=.5-.5*Math.cos(a.time*2*Math.PI/30.5),A=P?.25*u:.35+.35*Math.exp(-(a.time%he)/.2),y=P?u:.3}const L=(_,P,G)=>P+(_-P)*Math.exp(-w/G);a.bass=L(a.bass,A,.12),a.high=L(a.high,y,.15),x&&(a.rising=.6,d.flight()),a.flood*=Math.exp(-w/2.8),a.rising>0&&(a.rising-=w,a.flood+=(1-a.flood)*(1-Math.exp(-w/.2))),i(a.time,a.bass);let M=k*(1.5+1.3*u);const U=(l-b)*R;if(!a.hall&&U<fa){const _=a.place+Math.max(12,M*U);a.mouth=ce(M*8*R,9,18),a.hall=[_,_+2*a.mouth+an]}if(a.hall){const[_,P]=a.hall;a.place<_&&U>.2?M=Math.min(M*1.8,Math.max(M*.6,(_-a.place)/U)):a.place<P&&(M*=1.15),a.place>P+at+2&&(a.hall=null,a.row+=2*(n.hallSize-2.45)/a.cell,r++,l+=4*(16+Math.floor(re(e,r,61)*5)))}for(a.speed=L(a.speed,M,.7),a.place+=a.speed*w,a.cell=1.3+2.2*n.faceSize,a.row+=a.speed*w/a.cell,s+=w;s>=tn;s-=tn)o.unshift(Math.max(a.bass,.7*u));o.length=Math.min(o.length,90),a.glow=o[0]??0;for(const _ of p)_.age+=w;d.step(w,a)},paint(w){const f=a.light;f.fill(0);const k=(y,x,S,R,b,L)=>{const M=2.1-1.3*Math.min(1,.2*S[0]+.7*S[1]+.1*S[2]),U=Math.max(0,S[0]-S[2])*Math.min(1,S[1]*3);R*=n.bright*(M+(2-M)*U);const _=ue/Ln,P=(y-w)*_,G=Math.max(0,Math.floor(P-2.6*b*_)),ee=Math.min(ue-1,Math.ceil(P+2.6*b*_)),B=x/(2*Math.PI)*te,C=Math.max(1.6,L/(2*Math.PI)*te);for(let F=Math.floor(B-2.6*C);F<=Math.ceil(B+2.6*C);F++){const We=R*Math.exp(-(((F+.5-B)/C)**2)),Tt=(F%te+te)%te*ue;for(let Me=G;Me<=ee;Me++){const Ge=We*Math.exp(-(((Me+.5-P)/(b*_))**2)),je=(Tt+Me)*4;f[je]+=S[0]*Ge,f[je+1]+=S[1]*Ge,f[je+2]+=S[2]*Ge}}},A=Math.floor((w-8)/nn);for(let y=A;y*nn<w+Ln+8;y++){const x=We=>re(e,y,We),S=ce((n.lamps*1.15-x(13))*6,0,1);if(S===0)continue;const R=y*nn+2.2*n.drift*Math.sin(a.time*(.15+.5*x(2))*(x(3)<.5?-1:1)+6.28*x(4)),b=R-a.place,M=(Math.floor(y/da)%fe+fe)%fe,U=v(M),_=Math.min(o.length-1,Math.max(0,Math.floor((ha-b)/ca/tn))),P=o[_]??0,G=Math.min(1,Math.max(0,(b-6)/18)),ee=.65*S*(.15+3.6*x(6)**3)*(1+G*(2.6*P-.4)),B=-.5+4.14*x(7)+.25*Math.sin(a.time*.2+9*x(8)),C=a.hallness(R),F=.4+1.3*n.spread;k(R,B,U,ee*(1-.2*C),F*(.18+.75*x(9)**2),F*(.16+.3*x(10))),x(11)<.6&&k(R+.8,Math.PI-B,v(M+(x(12)<.5?1:2)),ee*.6*(1-.2*C),.14,.14)}a.pillars.fill(-1e3),a.hallLamps.length=0;const u=a.hall?ce(1-(a.place-a.hall[0])/(1.6*a.mouth),0,1):0;if(a.pillarCount=0,a.hall){const[y]=a.hall,x=(b,L)=>re(e,Math.round(y)*41+b,L),S=y+a.mouth,R=2+Math.floor(x(0,70)*(zn-1));a.pillarCount=R;for(let b=0;b<R;b++){const L=(b%2?1:-1)*(6+n.hallSize*(.05+.3*x(b,71))),M=S+(b+.3+.4*x(b,72))*an/R;a.pillars.set([L,M,1.1+.9*x(b,73),0],b*4)}for(let b=0;b<on;b++){const L=Math.max(0,Math.sin(a.time*.55+b*2*Math.PI/on))**2,M=n.bright*(1+1.5*u)*Math.max(.5+2*L*(1+.6*a.glow),2*a.flood),U=[.35,2.7,1.3,2,.8][b]+.35*Math.sin(a.time*.13+b*2),_=S+b/(on-1)*(an+.6*a.mouth)+4*n.drift*Math.sin(a.time*.17+b),P=n.hallSize+2;a.hallLamps.push({x:P*Math.cos(U),y:P*Math.sin(U),z:_,reach:n.hallSize*(.55+.25*n.spread+.5*a.flood),colour:v(b).map(G=>G*M)})}}for(const y of p){const x=4*n.kick*y.strength*Math.min(1,(y.age+.02)/.1)*Math.exp(-y.age*2.4);if(x<.02)continue;const S=y.z+y.age*17,R=a.pairAt(y.z)[y.second?0:1];k(S,y.angle,R,x,.35+.5*y.age,.26),k(S-.9,y.angle,R,x*.35,.8,.2),k(S,Math.PI-y.angle+.3,R,x*.4,.25,.14)}}};return a}const ot=2,mn=3,H=32;function pa(e){const n=new Uint8Array(2*H**3),i=(v,d)=>{const p=new Float32Array(v**3);for(let r=0;r<p.length;r++)p[r]=re(e,r,d);const g=(r,h,l)=>p[(l%v*v+h%v)*v+r%v],T=(r,h,l)=>r+(h-r)*l*l*(3-2*l);return(r,h,l)=>{const a=[r/H*v,h/H*v,l/H*v],[w,f,k]=a.map(Math.floor),[A,u,y]=a.map(S=>S-Math.floor(S)),x=S=>T(T(g(w,f,S),g(w+1,f,S),A),T(g(w,f+1,S),g(w+1,f+1,S),A),u);return T(x(k),x(k+1),y)}},o=i(5,31),s=i(13,32);let c=0;for(let v=0;v<H;v++)for(let d=0;d<H;d++)for(let p=0;p<H;p++,c++)n[2*c]=255*(.7*o(p,d,v)+.3*s(p,d,v));for(let v=0;v<H**3;v++){const d=p=>(Math.floor(v/p)+H-12)%H;n[2*v+1]=n[2*(d(1)+H*(d(H)+H*d(H*H)))]}t.activeTexture(t.TEXTURE0+ot),t.bindTexture(t.TEXTURE_3D,t.createTexture()),t.texImage3D(t.TEXTURE_3D,0,t.RG8,H,H,H,0,t.RG,t.UNSIGNED_BYTE,n),t.texParameteri(t.TEXTURE_3D,t.TEXTURE_MIN_FILTER,t.LINEAR);for(const v of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T,t.TEXTURE_WRAP_R])t.texParameteri(t.TEXTURE_3D,v,t.REPEAT);t.activeTexture(t.TEXTURE0+mn);const m=t.createTexture();return t.bindTexture(t.TEXTURE_2D,m),t.texStorage2D(t.TEXTURE_2D,6,t.RGBA16F,ue,te),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.REPEAT),t.activeTexture(t.TEXTURE0),m}const it={name:"ice",fragment:sa,fine:1.09,tone:{spill:[.03,.02],white:[.25,1.6,3.5]},controls:[...Re,...Y].map(e=>e.id),shape:Y,knobs:[...Re.map(e=>e.id),"speed","energy","exposure","hue","spread"],help:"V or ↑ a hall ahead, ← → a light",create(e){const n={},i=new Float32Array(Y.length);let o=0;const s=ua(e,n,(a,w)=>{vn(Y,e,a,w,i),Y.forEach((f,k)=>n[f.id.slice(2)]=i[k]);for(const f of Yt)jt(f,q(f.id),(k,A)=>{const{range:u}=Y.find(y=>y.id===`i.${k}`);n[k]=Math.min(u[1],Math.max(u[0],n[k]+A))});if(o){for(const[f,k]of["sharpness","faceSize","hallSize"].entries()){const{range:A}=Y.find(y=>y.id===`i.${k}`),u=(re(e,o,80+f)-.5)*.7*(A[1]-A[0]);n[k]=Math.min(A[1],Math.max(A[0],n[k]+u))}n.from=(n.from+o*.38)%1}}),c=()=>{const a=Le();s.palette.stops=Array.from({length:16},(w,f)=>{const[k,A,u]=Wt([a[3*f],a[3*f+1],a[3*f+2]]);return{at:f/16,lch:[{value:k},{value:A},{value:u}],mix:"short"}})};c();const m=Ue(e+50),v=[0,1,2,3].map(()=>6.28*m()),d=a=>[n.bend*(1.5*Math.sin(a*.071+v[0])+.8*Math.sin(a*.033+v[1])),n.bend*.18*Math.sin(a*.047+v[2])],p=new Float32Array(Oe*4),g=new Float32Array(Oe*3),T=new Float32Array(Oe*4),r=new Float32Array(20),h=new Float32Array(15);let l=null;return{step({dt:a,beats:w,bpm:f,strength:k}){c();const A=y=>Math.min(1,y*k),u=ze();s.step(a,u?{presence:I.presence,bass:A(I.feel.bass),tension:A(I.feel.tension),high:A(I.feel.high),kicked:I.clock.kicked,dropped:I.clock.dropped,beats:w,bpm:f}:null,u?1:q("speed")*(.5+q("energy")))},draw(a,w,f){l??=pa(e);const k=s.place,A=s.time,u=d(k),y=d(k+4),x=[.45*Math.sin(A*.31),.2*Math.sin(A*.23)-.18],S=s.hallness(k+3),R=[u[0]+x[0]*(1+S),u[1]+x[1],k],b=ge([(y[0]-u[0])/4-x[0]*.08+f.x*.7+.1*Math.sin(A*.13),f.y*.5-.07+.2*S+.05*Math.sin(A*.17),1]),L=.07*Math.sin(A*.11)-(y[0]-u[0])*.03,M=ge(we([Math.sin(L),Math.cos(L),0],b)),U=we(b,M),_=k-at;s.paint(_),t.activeTexture(t.TEXTURE0+mn),t.bindTexture(t.TEXTURE_2D,l),t.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,te,t.RGBA,t.FLOAT,s.light),t.generateMipmap(t.TEXTURE_2D),t.activeTexture(t.TEXTURE0),t.uniform2f(a.u("uRes"),w.width,w.height),t.uniform1i(a.u("uNoise"),ot),t.uniform1i(a.u("uLight"),mn),t.uniform3fv(a.u("uEye"),R),t.uniform3fv(a.u("uRight"),M),t.uniform3fv(a.u("uUp"),U),t.uniform3fv(a.u("uForward"),b),t.uniform1f(a.u("uBase"),_),t.uniform4fv(a.u("uBends"),v),t.uniform1f(a.u("uTime"),A%1e3),t.uniform1f(a.u("uHigh"),s.high),t.uniform1f(a.u("uGlow"),Math.min(1,s.glow));const[P,G]=s.pairAt(k+8);t.uniform3fv(a.u("uColA"),P),t.uniform3fv(a.u("uColB"),G),t.uniform2fv(a.u("uHall"),s.hall??[-1e3,-900]),t.uniform1f(a.u("uFlood"),s.flood),t.uniform1f(a.u("uRow"),s.row),t.uniform1f(a.u("uCell"),s.cell),t.uniform3fv(a.u("uIce"),s.ice());for(const B of["faceSize","sharpness","clearness","lampDepth","wetness","bubbles","icicles","width","bend","hallSize","orbGlow","orbLight"])t.uniform1f(a.u(`u${B[0].toUpperCase()}${B.slice(1)}`),n[B]);t.uniform1f(a.u("uMouth"),s.mouth),t.uniform4fv(a.u("uPillar"),s.pillars),t.uniform1i(a.u("uPillars"),s.pillarCount),r.fill(0),h.fill(0);for(const[B,C]of s.hallLamps.entries()){const F=d(C.z);r.set([F[0]+C.x,F[1]+C.y,C.z,C.reach],B*4),h.set(C.colour,B*3)}t.uniform4fv(a.u("uHallLamp"),r),t.uniform3fv(a.u("uHallHue"),h);const ee=s.orbs.fill(s,d,s.stopLight,p,g,T);t.uniform4fv(a.u("uOrb"),p),t.uniform3fv(a.u("uOrbTail"),g),t.uniform4fv(a.u("uOrbHue"),T),t.uniform1i(a.u("uOrbs"),ee)},key(a){if(a==="v"||a==="arrowup")s.hallSoon();else if(a==="arrowleft"||a==="arrowright")s.kick();else return!1;return!0},arrive:()=>{o++,s.arrive()},idle:()=>[...s.hall?[]:["i.hallSize"],...s.hallness(s.place)>.99?["i.width"]:[]]}}},ma=`#version 300 es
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
  outColour = vec4(colour + rim(uv), 1.0);
}
`,_e=["sides","apothem","round","star","stretch","rounding","split","wind","genA","genB","genT","skew","cells","length","depth","open","rings","sectors","halfL","zoff","halfT","gap","turnOver","roll","hoops","screen","cellKind","hole","cellSize","shutter","swirl","shutterSides","bladeLen","bladeW","bladeN","bladeAngle","bladeLift","bladeLeaf","bladeRound","bladeCurl","bladeTh","bladeZ","bladeU","bladeTaper","rimBoth","odd","inlayOn","seams","bladeGrow","flutes","change","unused"],Mn=_e.length/4,ga=Object.fromEntries(_e.map(e=>[e,0])),Fe={...ga,sides:6,apothem:1,round:1,genA:-1,genB:-1,cells:1,length:1,rings:6,sectors:8,halfL:.56,halfT:.09,cellSize:.6,cellKind:.5,hole:.425,swirl:1.6,shutterSides:7,bladeN:8,bladeTh:.1,odd:1,inlayOn:1,seams:1,flutes:4},se=(e,n,i,o=0,s=0)=>({sides:e,apothem:n,round:i,star:o,stretch:s}),De=[se(6,1,1),se(4,.9,.093),se(3,.895,0),se(6,.95,0),se(5,1.04,1,.26),se(2,.74,1,0,.75)],V=(e,n)=>({...Fe,rimBoth:1,...n,change:e}),le=2,Ce=[V(1,{screen:1,seams:0}),V(2,{rings:le,gap:1,turnOver:1,halfL:1.1,rounding:1}),V(3,{split:1,rounding:1}),V(4,{rings:le,roll:1,halfL:.9,seams:0,odd:0,bladeLen:1.3,bladeW:.7,bladeTaper:.93,bladeTh:.2,bladeAngle:-Math.PI/2,bladeU:-.05}),V(5,{rings:le,seams:0,rounding:1,bladeN:7,bladeLen:1.75,bladeGrow:1,bladeW:.4,bladeTaper:.775,bladeAngle:Math.PI/2,bladeU:-.09,bladeRound:1,bladeCurl:1.1}),V(6,{rings:le,halfL:.14,zoff:1,halfT:.108,seams:0,inlayOn:0,odd:0,rimBoth:0,bladeN:6,bladeLen:1.7,bladeW:1.068,bladeLeaf:1,bladeTh:.072,bladeLift:1.25,bladeZ:.8}),V(7,{wind:1}),V(8,{rings:le,shutter:1,halfL:.3,seams:0,inlayOn:0,odd:0}),V(9,{rings:le,hoops:1})],st=e=>({...Fe,genA:e-1,genB:e-1}),wa=["rings","sectors","shutterSides","bladeN","flutes"];function va(e,n,i){const o={...e};for(const m of _e){const v=m.startsWith("blade")&&m!=="bladeLen"&&!e.bladeLen?n[m]:e[m],d=m.startsWith("blade")&&m!=="bladeLen"&&!n.bladeLen?e[m]:n[m];o[m]=v+(d-v)*i,wa.includes(m)&&(o[m]=Math.round(o[m]))}o.change=i<.5?e.change:n.change;const[s,c]=[e.genA,n.genA];return s>=0&&c>=0?Object.assign(o,{genA:s,genB:c,genT:i}):o.genA=o.genB=i<.5?s:c,o}const N=(e,n,i)=>n+(i-n)*e(),J=(e,n,i)=>Math.floor(N(e,n,i+1)),Ie=(e,n)=>n[Math.floor(e()*n.length)];function xa(e){if(e()<.3)return Ie(e,De);const n=e()<.35;return se(J(e,3,8),N(e,.9,1.05),n?N(e,.5,1):e()*e(),n?N(e,.1,.24):0,e()<.2?N(e,.25,.7):0)}function ba(e,n,i){const o=e()<.55?(n+J(e,1,4))%5:n,s=e()<.3?N(e,.2,.5):0;return{...Fe,...i,genA:n,genB:o,genT:N(e,.25,.75),skew:e()<.5?N(e,.05,.2)*Ie(e,[-1,1]):0,cells:Ie(e,[.5,.75,1,1,1.5]),length:Ie(e,[.5,1,1.5,2]),depth:N(e,.15,.75),open:s}}const ya=(e,n)=>({...Fe,...n,sectors:J(e,4,12),rings:J(e,4,7),halfL:N(e,.36,.64)}),sn=e=>({plates:e.gap>0||e.turnOver>0,blade:e.bladeLen>0});function ka(e,n,i){const o={...Ce[n],...i};if(e()<.65){const s=Ce[(n+J(e,1,8))%9],c=N(e,.6,1);if(s.screen)o.screen=c,o.rings=6;else if(s.shutter)o.shutter=N(e,.45,.8);else if(s.split)o.split=1;else if(s.wind)o.wind=c;else if(s.hoops)o.hoops=N(e,.4,.7);else if(sn(s).blade&&!sn(o).blade)for(const m of _e)m.startsWith("blade")&&(o[m]=s[m]);else sn(s).plates?(o.gap=c,o.turnOver=s.turnOver*c):o.roll=c;o.rounding=Math.max(o.rounding,s.rounding*c)}return o.screen&&(o.cellKind=e(),o.cellSize=N(e,.45,.95),o.hole=N(e,.36,.46)),o.bladeLen&&(o.bladeN=J(e,5,11),o.bladeLen*=N(e,.8,1.25),o.bladeW*=N(e,.75,1.2),o.bladeLeaf=e()<.5?o.bladeLeaf:e(),o.bladeCurl=o.bladeRound?N(e,-1.8,1.8):0,o.bladeLift+=N(e,-.3,.3)),o.shutter&&(o.shutterSides=J(e,4,9),o.swirl=N(e,-2.2,2.2)),o.wind&&(o.flutes=J(e,2,7)),o.sectors=J(e,5,11),o.rings===le&&e()<.35&&(o.rings=3),o}const D=9.6,Ta=2.4,lt=62,Pn=9,On=De.length,gn=["honeycomb","pieces","dividing","inside out","arms","petals","corkscrew","iris","gyroscope"],In=6,Nn=96,Un=1/32,ln=6,Ea=3,Hn=2.8,Aa=1.8,Sa=40,Cn=14;function Ra(e,n){let i=Math.imul(n^2654435769,2246822507)^Math.imul(e+1663821227,3266489909);return i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),((i^i>>>15)>>>0)/4294967296}function rn(e,n,i){const o=Array.from({length:i},(s,c)=>c);for(let s=i-1;s>0;s--){const c=Math.floor(Ra(e,n+s)*(s+1));[o[s],o[c]]=[o[c],o[s]]}return o}const Pe=(e,n)=>(e%n+n)%n;function La(e){const n=rn(e,100,On),i=rn(e,200,gn.length),o=rn(e,300,In);let s=0,c,m=!1;const v=new Map;function d(h){const l=Math.floor(h/2),a=Pe(h,2)===1,w=a&&(c===void 0||h===c)?s||i[Pe(l,gn.length)]+1:0,f=a?0:o[Pe(l,In)],k=c!==void 0||m,A=a?l:l-1,u=k?De[n[Pe(a?l+1:l,On)]]:xa(Ue(e*1009+A+5e5)),y=Ue(e*1013+h+7e5);let x;return w?x=k||s?{...Ce[w-1],...u}:ka(y,w-1,u):k?x={...st(f),...u}:x=f?ba(y,f-1,u):ya(y,u),{change:w,walls:f,point:x}}function p(h){let l=v.get(h);return l||(v.size>40&&v.clear(),v.set(h,l=d(h))),l}const g={time:0,place:4,speed:Hn,kind:0,kindWas:0,droppedAt:-1/0,heard:new Float32Array(Nn*4),kicks:new Float32Array(ln*2).fill(100),stretchOf:p,bend:()=>.7-.3*Math.cos(2*Math.PI*(g.place+6-1.5*D)/(2*D)),skip(){const h=a=>D*(2*a+1.5);let l=Math.floor(g.place/(2*D))-1;for(;h(l)-Cn<=g.place+.5;)l++;g.place=h(l)-Cn},force(h,l){s=h,c=l,m=l!==void 0,v.clear()},pin(h,l){c=-1,m=!0,v.clear(),v.set(h,{change:l.genA<0?l.change:0,walls:l.genA+1,point:l})},front:()=>Math.max(-10,lt-(g.time-g.droppedAt)*Sa),parted(h){const l=Math.floor(h/D);return Ta*.95*p(l).point.split*Math.sin(Math.PI*(h/D-l))**2},step(h,l){const a=l.presence;g.time+=h,l.dropped&&(g.kindWas=g.kind,g.kind=(g.kind+1)%Ea,g.droppedAt=g.time);const w=(Hn+Aa*a*l.tension)*l.pace;g.speed=w+(g.speed-w)*Math.exp(-h/1.5),g.place+=g.speed*h,r=Math.max(Math.min(1,7*l.level),r*Math.exp(-h/.6));for(let f=0;f<ln;f++)g.kicks[f*2]+=h;for(l.kicked&&a>.05&&(g.kicks.copyWithin(2,0,(ln-1)*2),g.kicks[0]=0,g.kicks[1]=a*l.strength),T+=h;T>=Un;T-=Un)g.heard.copyWithin(4,0,(Nn-1)*4),g.heard[0]=a*l.bass+(1-a)*l.breath*.12*(1+Math.sin(g.time*.8)),g.heard[1]=Math.max(.4*a*l.tension,(1-a)*r),g.heard[2]=a*l.high}};let T=0,r=0;return g}const za=288,_a=9,rt=Object.fromEntries(de.map((e,n)=>[e.id.slice(2),n])),Ma=(e,n,i)=>Math.min(i,Math.max(n,e)),be=(e,n)=>n-Math.abs(Math.abs(e)%(2*n)-n);function Pa(e,n){const i=s=>n[rt[s]],o={...e};return o.sides=2+be(o.sides-2+i("sides"),7),o.round=be(o.round+i("round"),1)*(1-Math.min(.8,Math.abs(i("sides")))),o.star=be(o.star+i("star"),.3),o.stretch=be(o.stretch+i("stretched"),.9),o.depth=be(o.depth+i("relief"),1),o.open=Math.min(.8,o.open+i("open")),o.cells/=i("cells"),o.cellSize*=i("cells"),o.skew+=i("spiral"),o.turnOver+=i("turn"),o.gap=Math.max(o.gap,i("turn")*.8),o.bladeLift+=i("tilt"),o.roll+=o.bladeLen?0:i("tilt")*.25,o.bladeLen*=i("scale"),o.halfL*=Math.sqrt(i("scale")),o.shutter=Math.min(1,o.shutter+i("shutter")),o.rings=Ma(Math.round(o.rings+i("apart")),2,7),o}const Bn=[[7,2,10],[5,11,1],[1,13,7]].flat();let $,ht=0;const Oa=()=>ht;function wn(e){ht=e,$.force(e)}const Ia={name:"passage",fragment:ma,fine:1.25,controls:["change",ae.id,...de.map(e=>e.id)],shape:de,help:"1 to 9 one change, 0 the show · V on to the next change · [ ] how far off it begins",create(e){const n=La(e);$=n,wn(Number(Q.get("change")??0));const i=new Float32Array(Pn*Mn*4),o=new Float32Array(Bn.length*3),s=new Float32Array(de.length);return{step({dt:c,strength:m,bins:v}){const d=ze();let p=0;if(v)for(let r=23;r<400;r++)p+=v[r]/255/377;const g=q("energy"),T=r=>Math.min(1,r*m);n.step(c,{pace:(.5+g)*(d?1:q("speed")),breath:2*g,presence:d?I.presence:0,strength:m,bass:T(I.feel.bass),tension:T(I.feel.tension),high:T(I.feel.high),level:T(p),kicked:d&&I.clock.kicked,dropped:I.clock.dropped})},draw(c,m,v){const d=Le();vn(de,e,n.time,n.heard[0],s),Bn.forEach((A,u)=>o.set(Be(d.slice(3*A,3*A+3)),3*u));const p=Math.floor(n.place/D)-1;for(let A=0;A<Pn;A++){const u=Pa(n.stretchOf(p+A).point,s);_e.forEach((y,x)=>i[A*Mn*4+x]=u[y])}const g=n.parted(n.place),T=(n.parted(n.place+3)-g)/3,r=n.time,h=ge([T*.6+v.x*.75+.12*Math.sin(r*.23),v.y*.55+.08*Math.sin(r*.17),1]),l=n.bend(),a=l*(.2*Math.sin(r*.13)+.1*Math.sin(r*.071+2)),w=ge(we([Math.sin(a),Math.cos(a),0],h)),f=we(h,w),k=n.place-p*D;t.uniform2f(c.u("uRes"),m.width,m.height),t.uniform3f(c.u("uEye"),g,0,k),t.uniform3fv(c.u("uRight"),w),t.uniform3fv(c.u("uUp"),f),t.uniform3fv(c.u("uForward"),h),t.uniform1f(c.u("uCamZ"),k),t.uniform1f(c.u("uBase"),p*D%za),t.uniform4fv(c.u("uStretch"),i),t.uniform1f(c.u("uBend"),l),t.uniform4fv(c.u("uHeard"),n.heard),t.uniform2fv(c.u("uKicks"),n.kicks),t.uniform1f(c.u("uKind"),n.kind),t.uniform1f(c.u("uKindWas"),n.kindWas),t.uniform1f(c.u("uFront"),Math.min(lt,n.front())),t.uniform1f(c.u("uTime"),r%1100),t.uniform1f(c.u("uFrom"),q("from")),t.uniform3fv(c.u("uColour"),o),t.uniform1fv(c.u("uShape"),s.subarray(0,_a)),t.uniform1f(c.u("uFill"),s[rt.fill])},key(c){if(c>="0"&&c<="9")wn(Number(c));else if(c==="v")n.skip();else return!1;return!0}}}},X=[Ia,ia,it],Ne=["speed","energy","exposure"],Na=Re.map(e=>e.id),Ua=[...Ne,ae.id,...Vn],Ha=[Jn,...Qn.flat(),...Y].map(e=>e.id),Fn=4;function Ca(e){return e==="p.sparks"?ze():["t.corners","t.sharp","t.depth"].includes(e)?q("t.reshape")>0:!0}function Ba(e){const n=m=>s(ae.id,Math.max(ae.range[0],Math.min(ae.range[1],i.get(ae.id)+m))),{controls:i,page:o,pick:s,restore:c}=Kt({name:"perspective",knobs:et,state:()=>pe.knobs,panel:[...Ne,...Na,"place","change"],choosers:[{id:"place",name:"place",choices:["the show",...X.map(m=>m.name)],get:e.place,set:e.pickPlace},{id:"change",name:"change",choices:["the show",...gn],get:e.change,set:e.pickChange}],folded:{title:"more",ids:[...Ne,ae.id,...Vn,...Ha],headings:$t},knobBank:()=>e.bank(),key:m=>{if(e.key(m))o.showKnobs();else if(m==="p")s("place",(i.get("place")+1)%(X.length+1));else if(m==="[")n(-Fn);else if(m==="]")n(Fn);else return!1;return!0},look:e.look,note:e.note,means:(m,v)=>Ne.includes(m)?v===(e.here().name==="ice"):(e.here().controls.includes(m)||!X.some(p=>p.controls.includes(m)))&&!e.idle().includes(m)&&Ca(m),help:()=>({title:"Perspectives · places to travel through",first:`P the place · ${X.map(m=>m.help).join(" · ")} · the view follows the mouse`,after:"",moves:"M ear meter"})});return{page:o,restore:c}}const hn=4,Dn=1,cn=[28,36];function Fa(e,n){let i=Math.imul(n^2654435769,2246822507)^Math.imul(e+1663821227,3266489909);return i=Math.imul(i^i>>>15,739982445),((i^i>>>13)>>>0)/4294967296}function Da(e,n,i,o=0,s){let c=0,m=o,v=o,d=null,p=null,g=0,T=hn,r=Dn,h=null,l=0;const a=()=>s??cn[0]+Math.floor(Fa(e,c)*(cn[1]-cn[0]+1)),w=()=>{if(m!==i)return i;const f=(v+1)%n;return f===i?(f+1)%n:f};return{hold(f,k=Dn){p=f,r=k},held:()=>p,step(f){const k=h!==null&&Math.floor(f/4)!==Math.floor(h/4),A=h===null||f-h<0||f-h>1?0:f-h;h=f,d!==null&&(g+=A),d===null&&(k&&l++,(p===null?l>=a()-hn:p!==m)&&k&&(d=p??w(),T=p===null?hn:r,g=f%4));let u=d===null?0:g/(T*4);return u>=1&&(m=d,m!==i&&(v=m),d=null,c++,l=0,u=0),{here:m,next:d,open:u}}}}const qa=1.3,Wa=[87,88,91,92,93];if(!t.getExtension("EXT_color_buffer_float"))throw new Error("needs WebGL2 with float buffers");const Ga=`#version 300 es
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
  int side = length((gl_FragCoord.xy * 2.0 - uRes) / uRes.y) < uRadius ? 1 : 0;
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
`;Ot(1);const j=Yn(Ga),ja={spill:[.04,.026],white:[.6,1.1,2.6]},ct=Number(Q.get("seed")??1),qe=Math.max(0,X.findIndex(e=>e.name===Q.get("place"))),O=X.map((e,n)=>({def:e,program:n===qe?nt(e,0):null,...e.create(ct)})),ft=()=>{for(const e of O)e.program??=nt(e.def,1)};Q.has("held")&&ft();const K=Da(ct,O.length,X.indexOf(it),qe,Number(Q.get("stay"))||void 0);Q.has("place")&&K.hold(qe);let z={here:qe,next:null,open:0};const dt=t.createFramebuffer(),xn=1,qn=new Float32Array(48);t.activeTexture(t.TEXTURE0+xn);t.bindTexture(t.TEXTURE_2D,t.createTexture());t.texStorage2D(t.TEXTURE_2D,1,t.RGB16F,16,1);t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR);t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE);t.activeTexture(t.TEXTURE0);function Ka(){const e=Le();for(let n=0;n<16;n++)qn.set(Be(e.slice(3*n,3*n+3)),3*n);t.activeTexture(t.TEXTURE0+xn),t.texSubImage2D(t.TEXTURE_2D,0,0,0,16,1,t.RGB,t.FLOAT,qn),t.activeTexture(t.TEXTURE0)}let me={width:0,height:0},Ee=null;function Xa(e){const[n,i]=[Math.round(dn.width*e),Math.round(dn.height*e)];n===me.width&&i===me.height||(me={width:n,height:i},t.deleteTexture(Ee),Ee=t.createTexture(),t.bindTexture(t.TEXTURE_2D,Ee),t.texStorage2D(t.TEXTURE_2D,6,t.RGBA16F,n,i),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindFramebuffer(t.FRAMEBUFFER,dt),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ee,0))}let ut=0,pt;const Z={x:0,y:0},Ae={x:0,y:0},Wn=e=>Math.max(-1,Math.min(1,e));let Gn=0;function mt(e,n,i){ut+=n;const o=Dt(pe,e,n,i,0),s=ze();Gn+=n*Zn*$n(1)/60;const c=(.4+1.2*q("energy"))*(s?Pt():1),m=s?I.clock.beats:Gn,v={dt:n,beats:m,bpm:I.clock.bpm,strength:c,bins:pt??I.input?.bins};for(const g of O)g.step(v);const d=z.next;z=K.step(m),z.next!==null&&z.next!==d&&O[z.next].arrive?.();const p=Math.exp(-n/.35);return Ae.x=Z.x+(Ae.x-Z.x)*p,Ae.y=Z.y+(Ae.y-Z.y)*p,Za(),o.change!==null}const gt=document.querySelector("#ways");let jn="";function Za(){const e=z.next??z.here;gt.hidden=O[e].def.name!=="branches"||!pe.shown;const n=`${e} ${O[e].idle?.()}`;n!==jn&&(jn=n,bn?.page.showKnobs())}function Kn(e,n,i){const o=O[e],s=o.program;if(t.useProgram(s.program),o.draw(s,me,Ae),t.uniform1i(s.u("uPal"),xn),t.uniform2f(s.u("uOpening"),n,i?1:0),i){const c=Be(Le().slice(33,36)),m=1.6*Math.min(1,z.open*8)*(1-z.open);t.uniform3f(s.u("uRim"),c[0]*m,c[1]*m,c[2]*m)}t.drawArrays(t.TRIANGLES,0,3)}let wt=0;function vt(){if(Bt.length&&un(),Ft())return null;const e=O[z.here],n=O.map(s=>!!s.program?.ready());if(!j.ready()||!n[z.here])return un(),null;const i=z.next!==null&&n[z.next]?O[z.next]:null;Xa(Math.min(e.def.fine,i?.def.fine??e.def.fine)),t.bindFramebuffer(t.FRAMEBUFFER,dt),t.viewport(0,0,me.width,me.height);const o=i?2.2*z.open**3:0;return Ka(),Kn(z.here,o,!1),i&&o>0&&Kn(z.next,o,!0),wt=o,{order:1}}const $a=qt();function xt(e){if(!j.ready()||!O[z.here].program?.ready())return;t.bindTexture(t.TEXTURE_2D,Ee),t.generateMipmap(t.TEXTURE_2D),t.useProgram(j.program),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,ke.width,ke.height),t.uniform2f(j.u("uRes"),ke.width,ke.height),t.uniform1f(j.u("uBright"),q("exposure")/qa),t.uniform1f(j.u("uRadius"),wt);const n=[z.here,z.next??z.here].map(o=>O[o].def.tone??ja);t.uniform3fv(j.u("uSpill[0]"),n.flatMap(o=>[...o.spill,o.white[0]])),t.uniform2fv(j.u("uWhite[0]"),n.flatMap(o=>o.white.slice(1)));const i=e===void 0?1:$a(e);Ht(t,i),window.firstPicture||(t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),window.firstPicture=performance.now()),(!Ct||i===1)&&ft()}const Xn=()=>["drift",...O[z.next??z.here].def.shape.map(e=>e.id)];let ye=0;const bn=Ba({bank:()=>ye?Xn().slice(8*(ye-1),8*ye):O[z.next??z.here].def.knobs??Ua,change:Oa,pickChange:wn,place:()=>K.held()===null?0:K.held()+1,pickPlace:e=>K.hold(e===0?null:e-1),here:()=>O[z.next??z.here].def,idle:()=>O[z.next??z.here].idle?.()??[],key:e=>O[z.next??z.here].key(e),look:(e,n)=>{Z.x=Wn(Z.x-e),Z.y=Wn(Z.y-n)},note:e=>{const n=Wa.indexOf(e);if(n>=0&&n<3)O[z.next??z.here].key(Object.keys(He)[n]);else if(n===4)ye=(ye+1)%(1+Math.ceil(Xn().length/8));else if(n===3){const i=K.held()===null?0:K.held()+1;K.hold(i<O.length?i:null)}}});for(const e of gt.querySelectorAll("button"))e.onclick=()=>{Se.choose(He[e.dataset.key]),e.blur()};ke.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(Z.x=e.clientX/window.innerWidth*2-1,Z.y=1-e.clientY/window.innerHeight*2)});const bt=Q.has("held");It.on=bt;Nt({page:bn.page,step:mt,drawScene:vt,present:xt});bt||bn.restore(Q);const fn=_t(t),yt=[];window.times=()=>yt.splice(0);window.step=(e,n)=>{n&&Mt(n,44100/2048,e),pt=n,mt({music:I,heldBeat:!1,sub:0},e,ut*1e3)};window.draw=()=>{fn.begin(),vt(),xt(),fn.end();for(const e of fn.done())yt.push(e*1e3)};window.perspectiveInfo=()=>({...Ut(),place:O[z.here].def.name,open:z.open,programs:[...O.map(e=>[e.def.name,e.program?yn.get(e.program)():"not asked for"]),["glow",yn.get(j)()]]});window.look=(e,n)=>{const i=e*2-1;$.force(e,i),$.place=D*(i+.5)-n};window.walls=e=>{$.force(0,-1);let n=0;for(;$.stretchOf(n).walls!==e;)n+=2;$.place=D*n+.3};window.meet=(e,n)=>{$.place=D*(e+.5)-n};window.between=(e,n,i,o)=>{const s=v=>v>0?Ce[v-1]:st(-v),c=De[0],m=va({...s(e),...c},{...s(n),...c},i);$.pin(1,m),$.place=D*1.5-o};window.stand=e=>{Se.place=Se.forkOf(Se.index).z-e};window.place=e=>{const n=X.findIndex(i=>i.name===e);K.hold(n),z={here:n,next:null,open:0}};window.into=e=>K.hold(X.findIndex(n=>n.name===e),4);window.shapeOf=e=>X.find(n=>n.name===e).shape.map(({id:n,range:[i,o]})=>({id:n,from:i,to:o}));const kt=()=>{O.every(e=>e.program?.ready())&&j.ready()&&dn.width?window.ready=!0:(un(),requestAnimationFrame(kt))};requestAnimationFrame(kt);
