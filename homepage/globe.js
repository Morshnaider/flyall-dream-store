/* Sol's orb as the world: a WebGL sphere with the land in dots. Places are lights on it; the disc keeps its size and zoom happens inside it. */
window.makeGlobe = (canvas, landUrl, earthUrl) => {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }), D = Math.PI / 180, MAX = 32;
  const view = { lon: 38, lat: 27, zoom: 1, grow: 0 }, lights = new Float32Array(MAX * 4);
  let R = 100, cx = 0, cy = 0, w = 0, h = 0, dpr = 1, U = {};
  const grown = () => view.zoom ** view.grow;      /* grow 0: the disc keeps its size and the zoom is inside it; 1: the planet itself gets bigger */
  const vec = (lon, lat) => [Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D), Math.cos(lat * D) * Math.cos(lon * D)];
  const project = (v, up = 1) => {
    const L = view.lon * D, P = view.lat * D, c = Math.cos(P), s = Math.sin(P), zz = v[0] * Math.sin(L) + v[2] * Math.cos(L);
    const x = (v[0] * Math.cos(L) - v[2] * Math.sin(L)) * up * view.zoom, y = (v[1] * c - zz * s) * up * view.zoom;
    return { x: cx + x * R, y: cy - y * R, z: v[1] * s + zz * c, r: Math.hypot(x, y) / grown() };
  };
  const FRAG = `precision highp float;
uniform vec2 C; uniform float R,Z,G,T,H,X,K; uniform sampler2D E; uniform vec2 V; uniform sampler2D M; uniform vec4 L[${MAX}];
const float PI=3.14159265;
void main(){
  vec2 q=vec2(gl_FragCoord.x,H-gl_FragCoord.y)-C; q.y=-q.y; q/=R; float r=length(q), px=1./R;
  if(K>.5){                                            /* the satellite photo: 1 real land in FlyAll's sea and air, 2 as it is, 3 all in FlyAll's colours. Sun from the top left, air around the edge */
    bool brand=K<1.5||K>2.5, rosy=K>2.5; float side=smoothstep(-.9,.9,q.x*.8+q.y*.35);
    vec3 air=brand?mix(vec3(.25,.45,1.),vec3(.95,.36,.92),side):vec3(.35,.62,1.); air=mix(air,vec3(.45,.58,1.),X*.7);
    if(r>1.){ float o=exp(-(r-1.)*30.)*.6*smoothstep(1.06,1.,r); gl_FragColor=vec4(air*o,o); return; }
    float a=1.; vec3 n=vec3(q,sqrt(max(0.,1.-r*r))), sun=normalize(vec3(-.5,.62,.72)), col=vec3(.05,.1,.35); vec2 p=q/Z; float r2=dot(p,p);
    if(r2<1.){
      float z=sqrt(1.-r2), c=cos(V.y), s=sin(V.y); vec3 v=vec3(p.x,p.y*c+z*s,-p.y*s+z*c); float cl=cos(V.x), sl=sin(V.x); v=vec3(v.x*cl+v.z*sl,v.y,-v.x*sl+v.z*cl);
      vec2 uv=vec2(atan(v.x,v.z)/(2.*PI)+.5,.5-asin(clamp(v.y,-1.,1.))/PI); float u2=fract(uv.x+.5)-.5; vec3 tA=texture2D(E,uv,-.6).rgb, tB=texture2D(E,vec2(u2,uv.y),-.6).rgb, t=mix(tA,tB,step(.25,abs(uv.x-.5))); float l=dot(t,vec3(.3,.55,.15));
      float sea=smoothstep(.015,.06,t.b-t.r)*(1.-smoothstep(.45,.6,t.r)), deep=smoothstep(.0,.30,l), veg=smoothstep(-.05,.03,t.g-t.r), snow=smoothstep(.55,.8,min(t.r,t.b));
      if(brand){
        vec3 water=mix(mix(vec3(.05,.12,.46),vec3(.20,.09,.50),side),mix(vec3(.16,.45,.95),vec3(.50,.36,.96),side),deep);
        float k=pow(l,.72); vec3 dry=k*mix(vec3(1.22,.98,1.02),vec3(1.28,.92,1.12),side)+vec3(.06,.02,.08), green=k*vec3(.62,1.02,1.22)+vec3(.05,.07,.16);
        vec3 soil=mix(rosy?mix(dry,green,veg):pow(t,vec3(.76))*mix(vec3(1.2,1.12,1.12),vec3(1.14,1.02,1.16),side)+vec3(.015,.01,.04),vec3(.97,.97,1.)*(.35+.65*l),snow); col=mix(soil,water,sea);
      } else col=mix(pow(t,vec3(.8))*1.18,pow(t,vec3(.72))*vec3(.9,1.05,1.12)+vec3(0.,.02,.05),sea);
      col=mix(col,mix(vec3(.62,.72,.92)*(.45+.9*l),col*vec3(.35,.4,.55),sea),X);
      float glow=0.,core=0.; for(int i=0;i<${MAX};i++){ float e=1.-dot(v,L[i].xyz); glow+=L[i].w*exp(-e*260.*G*G); core+=L[i].w*exp(-e*1500.*G*G); }
      col+=mix(vec3(1.,.93,.86),vec3(1.,.68,.3),X)*(min(glow,1.)*.2+min(core,1.)*.35);
      col+=vec3(1.,.97,1.)*pow(max(dot(n,normalize(sun+vec3(0.,0.,1.))),0.),26.)*sea*mix(.3,.12,X);
    }
    float day=dot(n,sun); col*=mix(.42,1.14,smoothstep(-.35,.8,day));
    col+=air*pow(r,7.)*.62*smoothstep(-.9,.5,day)+air*pow(r,2.5)*.08;
    float edge=smoothstep(1.,1.-px*3.,r); col=mix(air*.6+.4,col,edge); a=mix(.75,1.,edge); gl_FragColor=vec4(min(col,1.)*a,a); return;
  }
  if(r>1.+px*2.){gl_FragColor=vec4(0.);return;}
  float a=smoothstep(1.+px,1.-px,r), rim=pow(min(r,1.),5.);
  vec3 blue=vec3(.09,.33,.82), vio=vec3(.48,.26,.92), pink=vec3(.97,.28,.88), warm=mix(vec3(1.,.62,.86),vec3(1.,.66,.24),X);
  blue=mix(blue,vec3(.02,.09,.34),X); vio=mix(vio,vec3(.08,.08,.4),X); pink=mix(pink,vec3(.3,.15,.6),X);
  float f=q.x*.62+q.y*.5+.16*sin(q.y*3.1+T*.35)+.12*sin(q.x*4.2-T*.27);
  vec3 col=mix(blue,vio,smoothstep(-.75,.12,f)); col=mix(col,pink,smoothstep(.16,1.02,f)*.9);
  col*=mix(1.,.8,smoothstep(.2,-.9,q.y));
  vec2 p=q/Z; float r2=dot(p,p);
  if(r2<1.){
    float z=sqrt(1.-r2), c=cos(V.y), s=sin(V.y);
    vec3 v=vec3(p.x,p.y*c+z*s,-p.y*s+z*c); float cl=cos(V.x), sl=sin(V.x);
    v=vec3(v.x*cl+v.z*sl,v.y,-v.x*sl+v.z*cl);
    float lat=asin(clamp(v.y,-1.,1.)), lon=atan(v.x,v.z);
    float step_=(Z>2.9?.0085:Z>1.7?.0125:.0215), row=floor(lat/step_), latc=(row+.5)*step_, n=max(1.,floor(cos(latc)*2.*PI/step_));
    float k=floor((lon+PI)/(2.*PI)*n), lonc=(k+.5)/n*2.*PI-PI;
    float land=texture2D(M,vec2(lonc/(2.*PI)+.5,.5-latc/PI)).r;
    vec3 d=vec3(cos(latc)*sin(lonc),sin(latc),cos(latc)*cos(lonc));
    float dist=length(v-d), w=px/Z/max(z,.18);
    float glow=0.,core=0.; for(int i=0;i<${MAX};i++){ float g=1.-dot(v,L[i].xyz); glow+=L[i].w*exp(-g*90.); core+=L[i].w*exp(-g*900.); }
    glow=min(glow,1.4);
    float rad=step_*(.3+.1*min(glow,1.)), dot_=smoothstep(rad+w,rad-w,dist)*step(.5,land);
    col+=warm*glow*mix(.2,.16,X)+vec3(1.,.86,.7)*min(core,1.)*.35;
    col=mix(col,vec3(1.),dot_*(mix(.4,.26,X)+mix(.6,.3,X)*min(glow,1.))*mix(1.,.45,rim));
  }
  col+=vec3(.75,.8,1.)*rim*.5*mix(1.,.8,X);
  float hi=smoothstep(.62,0.,length((q-vec2(-.4,.56))*vec2(1.,1.5))); col+=hi*hi*mix(.3,.2,X);
  gl_FragColor=vec4(min(col,1.)*a,a);
}`;
  let ready = false, earth = 0;
  if (gl) {
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
    ['C', 'R', 'Z', 'G', 'T', 'H', 'X', 'K', 'E', 'M', 'V', 'L'].forEach(k => { U[k] = gl.getUniformLocation(pr, k); });
    const load = (url, unit, fmt, done, fail) => { const im = new Image(); im.onerror = fail; im.onload = () => { try {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, fmt, fmt, gl.UNSIGNED_BYTE, im);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, unit ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (unit) gl.generateMipmap(gl.TEXTURE_2D); done();
    } catch { fail(); } }; im.src = url; };
    gl.uniform1i(U.M, 0); gl.uniform1i(U.E, 1);
    load(landUrl, 0, gl.LUMINANCE, () => { ready = true; }, () => canvas.classList.add('flat'));
    load(earthUrl, 1, gl.RGB, () => { earth = 1; }, () => { earth = -1; });                            /* no photo: the purple orb stands in */
  } else canvas.classList.add('flat');
  return {
    view, lights, vec, project, get R() { return R; }, get disc() { return R * grown(); }, move(r, x, y) { R = r; cx = x; cy = y; }, get cx() { return cx; }, get cy() { return cy; },
    size(W, HH, r, x, y) { w = W; h = HH; R = r; cx = x; cy = y; dpr = Math.min(2, devicePixelRatio || 1); canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); },
    draw(t) {
      const look = earth < 0 ? 0 : view.look || 0; if (!gl || (look ? !earth : !ready)) return;
      gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(U.C, cx * dpr, cy * dpr); gl.uniform1f(U.R, R * dpr * grown()); gl.uniform1f(U.Z, view.zoom / grown()); gl.uniform1f(U.G, view.zoom); gl.uniform1f(U.T, t); gl.uniform1f(U.H, canvas.height); gl.uniform1f(U.X, view.cold || 0); gl.uniform1f(U.K, look);
      gl.uniform2f(U.V, view.lon * D, view.lat * D); gl.uniform4fv(U.L, lights); gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
};
