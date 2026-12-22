/* a landscape photo that moves like one long, quiet film: the clouds drift and the water glitters (Mor, 22.12.2026: one video behind the opening, not changing screens).
   Drawn from the photo itself, so there is no file to load and no cut where a loop starts over. A stand-in for a filmed clip. */
window.living = (box, img, kind, at) => { const sea = kind === 'santorini';      /* the sea is brought up, to be seen over the search box, and on a wide screen the woman by the pool stays out of the frame */
  const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return;      /* the photo itself stays, still */
  try {
  /* where the sky and the water are in each photo (0..1 from its top left corner); everything else stays still */
  const WHERE = {
    santorini: 'sky=(1.-smoothstep(.31,.37,p.y))*(1.-smoothstep(.62,.70,p.x));float sea=smoothstep(.42,.46,p.y)*(1.-smoothstep(.74,.77,p.y))*smoothstep(.20,.25,p.x)*(1.-smoothstep(.53,.57,p.x));float pool=smoothstep(.86,.89,p.y)*smoothstep(.02,.08,p.x)*(1.-smoothstep(.46,.51,p.x));wat=max(sea,pool*.7);hor=.40;',
    phuket: 'float low=smoothstep(.18,.23,p.x)*(1.-smoothstep(.72,.80,p.x));sky=1.-smoothstep(mix(.17,.28,low),mix(.24,.35,low),p.y);float boat=smoothstep(.19,.21,p.x)*(1.-smoothstep(.42,.44,p.x))*smoothstep(.72,.75,p.y)*(1.-smoothstep(.87,.90,p.y));wat=smoothstep(.70,.74,p.y)*(1.-boat);hor=.60;',
  };
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,-a.y)*.5+.5;gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D i;uniform vec2 f,o;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(h(a),h(a+vec2(1.,0.)),b.x),mix(h(a+vec2(0.,1.)),h(a+1.),b.x),b.y);}
void main(){vec2 p=o+v*f;float sky=0.,wat=0.,hor=.4;${WHERE[kind]}
vec3 c=texture2D(i,p).rgb;
float a=fract(t/26.),b=fract(t/26.+.5),w=abs(a*2.-1.);vec2 d=vec2(.08,-.006);
vec3 s=mix(texture2D(i,p-d*(a-.5)).rgb,texture2D(i,p-d*(b-.5)).rgb,w);c=mix(c,s,sky);
float z=max(p.y-hor,.02);vec2 q=vec2(p.x*9./z*.35,34./(z+.12));
float r=n(q+vec2(t*.35,t*1.1))-n(q*1.7+vec2(-t*.5,t*.9)+7.);
vec3 m=texture2D(i,p+vec2(r*.0045,r*.010*(.4+z))).rgb;
float l=dot(m,vec3(.3,.6,.1)),g=smoothstep(.60,1.,n(vec2(p.x*430.,p.y*560.)+vec2(t*.5,-t*1.6)))*smoothstep(.25,.9,n(vec2(p.x*60.,p.y*90.)-t*.5))*smoothstep(.6,.95,l);
c=mix(c,m*(1.+r*.10)+g*.8,wat);gl_FragColor=vec4(c,1.);}`));
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a');
  const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
  const U = k => gl.getUniformLocation(pr, k), uf = U('f'), uo = U('o'), ut = U('t');
  const fit = () => { const W = box.clientWidth, H = box.clientHeight, k = Math.min(devicePixelRatio || 1, 1.5); if (!W || !H) return; cv.width = W * k; cv.height = H * k; gl.viewport(0, 0, cv.width, cv.height); const s = Math.max(W / img.naturalWidth, H / img.naturalHeight) * (!sea ? 1 : W < 700 ? 1.25 : 1.42), fx = W / s / img.naturalWidth, fy = H / s / img.naturalHeight; gl.uniform2f(uf, fx, fy); gl.uniform2f(uo, (1 - fx) * (sea && W >= 700 ? 0 : at[0]), (1 - fy) * (sea && W < 700 ? 1 : at[1])); };
  fit(); new ResizeObserver(fit).observe(box); box.append(cv);
  let seen = true; new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(box);
  const draw = ms => { if (!cv.isConnected) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return; } requestAnimationFrame(draw); if (!seen) return; gl.uniform1f(ut, ms / 1000 % 4400); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  requestAnimationFrame(draw); return cv;
  } catch (e) { cv.remove(); console.warn('living', e); }
};
