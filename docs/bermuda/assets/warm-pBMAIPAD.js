const c=`
vec3 warmDark(vec3 c) {
  float warm = smoothstep(0.7, 0.95, c.r / max(c.g, 1e-6)) * (1.0 - smoothstep(0.3, 0.8, c.b / max(c.g, 1e-6)));
  float dim = 1.0 - smoothstep(0.04, 0.45, max(c.r, c.g));
  return vec3(c.r, mix(c.g, min(c.g, 0.4 * c.r), warm * dim), c.b);
}
`;export{c as W};
