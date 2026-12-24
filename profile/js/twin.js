// Full-bleed hero portrait: the real photo, with a cursor lens that reveals the AI (robot) version,
// and a scroll-driven scan that converts the whole frame to it.
// twin(canvas, photoUrl, { ai, focus:[u,v] }) -> { ready, st, lens(x,y,on), enable(), set({a, scan}) }
const VS = `attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const FS = `precision highp float;
uniform sampler2D T,T2;uniform float ai,t,scan,hov,rad,asp,vig;uniform vec2 m,uS,uO,px;varying vec2 v;
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
float L(vec2 u,vec2 o){return lum(texture2D(T,u+o*px).rgb);}
void main(){
  vec2 u=v*uS+uO;
  vec3 c=texture2D(T,u).rgb, r;
  if(ai>.5) r=texture2D(T2,u).rgb;
  else { // fallback robot: steel tone map + edge glow
    float l=lum(c); float e=length(vec2(L(u,vec2(1,0))-L(u,vec2(-1,0)),L(u,vec2(0,1))-L(u,vec2(0,-1))));
    r=mix(vec3(.04,.06,.1),vec3(.5,.6,.72),l)+smoothstep(.05,.25,e)*vec3(1.,.45,.25); }
  r*=.96+.04*sin(v.y*900.+t*4.);
  float k=1.-smoothstep(scan-.008,scan+.008,v.y);
  float dl=length((v-m)*vec2(asp,1.));
  float inL=hov*(1.-smoothstep(rad-.002,rad+.002,dl));
  vec3 col=mix(c,r,max(k,inL));
  col+=vec3(1.,.5,.3)*(1.-smoothstep(0.,.005,abs(v.y-scan)))*step(.002,scan)*step(scan,.998)*1.4;
  // soft fade where the photo ends, plus a black vignette on the sides (fades out as the frame becomes a circle)
  float inside=smoothstep(0.,.07,u.x)*smoothstep(1.,.93,u.x)*smoothstep(0.,.03,u.y)*smoothstep(1.,.97,u.y);
  float vg=mix(.05,1.,smoothstep(0.,.3,v.x)*smoothstep(1.,.7,v.x))*mix(.55,1.,smoothstep(0.,.22,v.y)*smoothstep(1.,.78,v.y));
  col*=mix(1.,inside*vg,vig);
  gl_FragColor=vec4(col,1.);
}`;

export function twin(cv, url, o = {}) {
  const gl = cv.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  if (!gl) return null;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const ap = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n);
  const st = { a: 0, scan: 0, hov: 0, hovT: 0, m: [.62, .5], mT: [.62, .5], active: false, R: 0, on: true, ok: false, imgA: 1 };
  const F = o.focus || [.5, .35];
  let res; const ready = new Promise(r => res = r);
  const load = (src, unit) => new Promise(ok => { if (!src) return ok(false); const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => { gl.activeTexture(gl.TEXTURE0 + unit); const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (!unit) { gl.uniform2f(U('px'), 1.2 / im.width, 1.2 / im.height); st.imgA = im.width / im.height } ok(true) };
    im.onerror = () => ok(false); im.src = src });
  gl.uniform1i(U('T'), 0); gl.uniform1i(U('T2'), 1); gl.uniform1f(U('ai'), 0);
  Promise.all([load(url, 0), load(o.ai, 1)]).then(([a, b2]) => { if (b2) gl.uniform1f(U('ai'), 1); st.ok = a; res(a) });
  let W = 1, H = 1;
  const size = () => { const d = Math.min(1.5, devicePixelRatio || 1); W = cv.clientWidth || 1; H = cv.clientHeight || 1; cv.width = Math.round(W * d); cv.height = Math.round(H * d); gl.viewport(0, 0, cv.width, cv.height) };
  size(); addEventListener('resize', size);
  new IntersectionObserver(e => st.on = e[0].isIntersecting).observe(cv);
  const lerp = (x, y, k) => x + (y - x) * k, cl = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const loop = now => {
    requestAnimationFrame(loop); if (!st.on || !st.ok) return;
    const A = W / H, a = st.a, portrait = A < 1;
    // cover-fit, zooming toward the face as the frame closes into a circle
    let sx = 1, sy = 1; if (A > st.imgA) sy = st.imgA / A; else sx = A / st.imgA;
    // end zoom: the final circle (radius 31vmin) shows about half the photo's width - head and shoulders
    const zEnd = (2 * (st.cr || .31) * Math.min(W, H) / W) * sx / (portrait ? .4 : .5);
    const z = lerp(portrait ? 1 : .8, zEnd, a); sx /= z; sy /= z;
    const P = portrait ? [.5, lerp(.3, (st.cy || .45) - .01, a)] : [lerp(.62, .5, a), lerp(.42, .45, a)];
    const ox = cl(F[0] - P[0] * sx, Math.min(0, 1 - sx), Math.max(0, 1 - sx)), oy = cl(F[1] - P[1] * sy, Math.min(0, 1 - sy), Math.max(0, 1 - sy));
    // lens: follows the pointer at 19% of the short side; otherwise drifts at 15% (as on the reference); closes as the frame shrinks
    const vmin = Math.min(innerWidth, innerHeight);
    if (!st.active) { st.mT = [P[0] - .04 + Math.sin(now / 1900) * .14, P[1] + .08 + Math.cos(now / 2600) * .12] }
    const Rt = st.hovT ? vmin * (st.active ? .19 : .15) / H : 0; st.R += (Rt - st.R) * .08;
    st.hov += (st.hovT - st.hov) * .1; st.m[0] += (st.mT[0] - st.m[0]) * .1; st.m[1] += (st.mT[1] - st.m[1]) * .1;
    gl.uniform2f(U('uS'), sx, sy); gl.uniform2f(U('uO'), ox, oy); gl.uniform1f(U('asp'), A); gl.uniform1f(U('vig'), cl(1 - a * 1.4, 0, 1));
    gl.uniform1f(U('rad'), st.R * cl(1 - a * 2.5, 0, 1) * (1 + Math.sin(now / 420) * .04));
    gl.uniform1f(U('t'), now / 1000); gl.uniform1f(U('scan'), st.scan); gl.uniform1f(U('hov'), st.hov); gl.uniform2f(U('m'), st.m[0], st.m[1]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  requestAnimationFrame(loop);
  return {
    ready, st,
    lens: (x, y, on) => { st.active = on; if (on) st.mT = [x, y] },
    enable: () => st.hovT = 1,
    set: p => Object.assign(st, p),
  };
}
