/* What is outside the window, by how high the plane is: 0 the runway at first light, 1 the city, 2 over the clouds, 3 the golden hour, 4 among the stars.
   One WebGL shader, no pictures. `to(a)` climbs or descends there; it draws only between start() and stop() */
const Climb = canvas => {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false }), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!gl) return { to() {}, start() {}, stop() {} };
  const FS = `precision highp float;
uniform vec2 R; uniform float T, A;
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * n3(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
vec3 five(vec3 a, vec3 b, vec3 c, vec3 d, vec3 e){ vec3 v = mix(a, b, smoothstep(0., 1., A)); v = mix(v, c, smoothstep(1., 2., A)); v = mix(v, d, smoothstep(2., 3., A)); return mix(v, e, smoothstep(3., 4., A)); }
float five1(float a, float b, float c, float d, float e){ return five(vec3(a), vec3(b), vec3(c), vec3(d), vec3(e)).x; }
float dens(vec3 p){ float f = fbm(p * .62 + vec3(T * .05, 0., 0.)); return clamp((f - .34 - .42 * (p.y + 1.75)) * 2.6, 0., 1.); }
void main(){
  vec2 p = (gl_FragCoord.xy * 2. - R) / R.y;
  float space = smoothstep(3.25, 3.9, A);
  float hz = five1(-.12, .34, .1, .02, -.4) - .2 * space * p.x * p.x;
  float y = p.y - hz;
  vec3 top = five(vec3(.10,.16,.38), vec3(.07,.12,.33), vec3(.10,.33,.72), vec3(.20,.19,.46), vec3(.004,.006,.022));
  vec3 mid = five(vec3(.42,.40,.68), vec3(.30,.31,.60), vec3(.36,.61,.91), vec3(.86,.46,.42), vec3(.01,.025,.10));
  vec3 low = five(vec3(.98,.72,.58), vec3(.93,.60,.55), vec3(.84,.92,.98), vec3(1.,.76,.42), vec3(.22,.52,1.));
  vec3 sunc = five(vec3(1.,.82,.66), vec3(1.,.7,.6), vec3(1.,.98,.92), vec3(1.,.80,.42), vec3(.75,.88,1.));
  vec2 sp = vec2(-.36, five1(.02, .02, .62, .13, .03));
  float s = max(y, 0.);
  vec3 sky = mix(low, mid, smoothstep(0., mix(.42, .09, space), s)); sky = mix(sky, top, smoothstep(mix(.25, .05, space), mix(1.15, .34, space), s));
  float sd = length((p - vec2(0., hz)) - sp);
  float power = five1(.5, .25, .5, 1., .55);
  vec3 glow = sunc * power * (.55 * exp(-sd * 3.2) + .9 * exp(-sd * sd * 60.));
  sky += glow; sky += vec3(1.) * smoothstep(.062, .05, sd) * step(2.4, A) * (1. - space) * .8;
  /* stars */
  vec2 g = p * 34.; vec2 id = floor(g); vec2 o = vec2(h1(id), h1(id + 9.)) * .7 + .15; float big = h1(id + 3.);
  float st = smoothstep(.10 + .07 * big, 0., length(fract(g) - o)) * step(.62, h1(id + 5.)) * (.45 + .55 * sin(T * 1.2 + big * 40.));
  vec2 g2 = p * 78.; id = floor(g2); st += .45 * smoothstep(.16, 0., length(fract(g2) - .5)) * step(.82, h1(id));
  float milky = fbm(vec3(p.x * 1.6 + p.y * 1.2, p.y * 2.2 - p.x * 1.2, 4.)); float band = exp(-pow((p.y - .55 - p.x * .55) * 2.6, 2.));
  sky += space * smoothstep(.06, .4, s) * (st * vec3(.9, .94, 1.) + band * milky * milky * vec3(.42, .34, .72));
  vec3 col = sky;
  /* the ground: a runway, then a city */
  float lowA = 1. - smoothstep(1.25, 1.85, A);
  if (lowA > .001) {
    float city = smoothstep(.25, .9, A), hill = .035 * fbm(vec3(p.x * 2.2 + T * .01, 3., 1.)) + .03 * n3(vec3(p.x * 1.1 + 4., 1., 2.)); vec3 c = sky;
    if (y < hill) c = mix(vec3(.16,.16,.33), low * .6, .32);
    if (y < 0.) {
      float z = 1. / (-y + .012); vec2 q = vec2(p.x * z * mix(.5, 1.1, city) + T * mix(.05, .35, city), z * mix(.5, 1.1, city));
      vec3 gr = mix(vec3(.07,.09,.17), vec3(.035,.05,.12), city) + .03 * fbm(vec3(q * 1.5, 1.));
      float far = exp(-z * mix(.07, .035, city));
      /* runway lights */
      float l = 0.; vec3 lc = vec3(0.);
      for (int i = 0; i < 4; i++) { float rz = -1. / (.16 + .19 * float(i) * (1. + .5 * float(i))); float ly = 1. / rz; float zz = -1. / ly; float px = (p.x * zz * .5 + T * .05) * 2.6; float dx = (fract(px) - .5) / 2.6 / zz * 2.; float r = length(vec2(dx, y - ly)); float w = exp(-r * r * 9000. * zz * zz * .05) + .16 * exp(-r * 26.); lc += w * (mod(float(i), 2.) < .5 ? vec3(1.,.82,.52) : vec3(.42,.6,1.)); }
      gr += lc * (1. - city);
      /* city lights, along streets */
      vec2 u = q * 5.; vec2 ci = floor(u); float r1 = h1(ci), dis = smoothstep(.38, .66, fbm(vec3(q * .55, 8.)));
      float lamp = smoothstep(.42, .0, length(fract(u) - .5)) * step(.45, r1) * (.6 + .4 * sin(T + r1 * 50.));
      float road = exp(-abs(fract(q.x * .42 + .1 * sin(q.y)) - .5) * 70.) + exp(-abs(fract(q.y * .36 + .12 * sin(q.x * .8)) - .5) * 60.);
      gr += city * far * (lamp * (.35 + 1.4 * dis) * mix(vec3(1.,.66,.32), vec3(.86,.9,1.), step(.86, h1(ci + 2.))) + road * vec3(1.,.62,.28) * .5 + dis * vec3(.30,.14,.06));
      c = mix(low * .62 + .02, gr, far);
    }
    col = mix(col, c, lowA);
  }
  /* the sea of clouds, marched through */
  float cw = smoothstep(1.2, 1.9, A) * (1. - space);
  if (cw > .001 && y < .12) {
    vec3 ro = vec3(T * .07, 0., 0.), rd = normalize(vec3(p.x * .85, y * .95, 1.35));
    float t0 = rd.y < -.012 ? max(.3, -.62 / rd.y) : 30.; vec4 acc = vec4(0.); float tt = t0 + .12 * h1(gl_FragCoord.xy);
    vec3 L = normalize(vec3(sp.x * 1.6, five1(.3,.3,.75,.16,.2), 1.));
    vec3 lit = five(vec3(1.), vec3(1.,.8,.75), vec3(1.,1.,1.), vec3(1.,.80,.56), vec3(.6,.7,1.)), shade = five(vec3(.4), vec3(.30,.28,.5), vec3(.50,.60,.77), vec3(.40,.25,.45), vec3(.05,.07,.2));
    if (tt < 26.) for (int i = 0; i < 34; i++) {
      vec3 q = ro + rd * tt; if (q.y < -2.9 || acc.a > .985 || tt > 30.) break;
      float d = dens(q);
      if (d > .01) { float dif = clamp((d - dens(q + L * .34)) * 1.5 + .28 + .34 * (q.y + 1.75), 0., 1.); vec3 c = mix(shade, lit, dif); c += sunc * power * .5 * exp(-sd * 2.4) * dif; float hazy = 1. - exp(-.0042 * tt * tt); c = mix(c, low + glow * .5, hazy); float al = d * .62; acc += vec4(c * al, al) * (1. - acc.a); }
      tt += max(.085, .032 * tt);
    }
    vec3 under = mix(low, shade, smoothstep(0., .4, -y)); vec3 c = y < 0. ? mix(under, acc.rgb / max(acc.a, .001), clamp(acc.a * 1.15, 0., 1.)) : mix(col, acc.rgb / max(acc.a, .001), acc.a); c = mix(c, low + glow * .5, exp(-max(-y, 0.) * 26.) * step(y, 0.)); col = mix(col, c, cw);
  }
  /* the earth from very high: a curve, thin air, the last light */
  if (space > .001 && y < .0) {
    float z = 1. / (-y * 1.3 + .10); vec2 q = vec2(p.x * z, z) * .9 + vec2(T * .012, 0.); float cl = smoothstep(.46, .74, fbm(vec3(q * 1.7, 2.))), land = smoothstep(.5, .56, fbm(vec3(q * .62 + 5., 6.)));
    float day = smoothstep(1.5, -.3, length(vec2(p.x + .36, y * 2.1))); vec3 e = mix(vec3(.012,.05,.16), vec3(.05,.085,.13), land); e = mix(e, vec3(.62,.72,.92), cl * .8); e *= .16 + 1.15 * day;
    float l2 = 1.5 * smoothstep(.5, .05, length(fract(q * 44.) - .5)) * step(.72, h1(floor(q * 44.))) * smoothstep(.52, .66, fbm(vec3(q * 1.9 + 3., 9.))) * land * (1. - cl); e += l2 * vec3(1.,.7,.35) * .75 * (1. - day * .6);
    e = mix(e, vec3(.30,.58,1.) * (.35 + .9 * day), exp(y * 12.)); col = mix(col, e, space);
  }
  col += space * vec3(.35,.62,1.) * exp(-abs(y) * 42.) * .55 * smoothstep(1.5, -.2, abs(p.x + .36));
  col = col / (1. + .18 * col); col = pow(clamp(col, 0., 1.), vec3(.96)); col += (h1(gl_FragCoord.xy + T) - .5) / 160.;
  gl_FragColor = vec4(col, 1.);
}`;
  const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
  const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'p'); const at = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const U = k => gl.getUniformLocation(P, k), uR = U('R'), uT = U('T'), uA = U('A'); let a = 0, from = 0, goal = 0, t0 = 0, ms = 1, run = 0, seen;
  const frame = now => {
    const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2; a = from + (goal - from) * e; if (seen) seen(a);
    const d = Math.min(1.5, devicePixelRatio || 1), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d); if (!w) return; if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(uR, w, h); gl.uniform1f(uT, calm ? 20 : now / 1000 % 4000 + 20); gl.uniform1f(uA, a); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = now => { if (!run) return; frame(now); if (!calm) run = requestAnimationFrame(loop); };
  return {
    to(v, time) { from = a; goal = v; t0 = performance.now(); ms = calm || !time ? 1 : time; if (calm || !run) { a = from = v; requestAnimationFrame(n => frame(n + 2)); } },
    start(f) { seen = f; if (!run) run = requestAnimationFrame(loop); }, stop() { cancelAnimationFrame(run); run = 0; },
  };
};
