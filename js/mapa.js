/* 3D mapa kraja: prave zgrade, ulice i pruga oko menjačnice. Izraste dok se skroluje, tramvaj prolazi pravom prugom. */
(() => {
  const okv = $("mapa"), cv = $("gl3"); if (!okv) return;
  const V = (x, y, z) => new THREE.Vector3(x, y, z), par = a => { const r = []; for (let i = 0; i < a.length; i += 2) r.push([a[i] / 2, a[i + 1] / 2]); return r; };
  let gl, S, cam, u, g = 0, ug = 0, ugc = 0, vid = false, raf = 0, last = 0, drzi = null, W = 1, H = 1;

  const zaj = `uniform float uG,uT;varying vec3 vP;float magla(vec2 p){return 1.-smoothstep(230.,490.,length(p));}`, NOC = "vec3(.031,.082,.153)";
  const mat = (v, f, o = {}) => new THREE.ShaderMaterial({uniforms: u, vertexShader: zaj + v, fragmentShader: zaj + f, extensions: {derivatives: true}, ...o});
  const mreza = (at, m, red = 0) => { const q = new THREE.BufferGeometry(); for (const k in at) q.setAttribute(k, new THREE.BufferAttribute(new Float32Array(at[k][0]), at[k][1])); const x = new THREE.Mesh(q, m); x.frustumCulled = false; x.renderOrder = red; S.add(x); return x; };

  function traka3(put, sir, z, P, D, s0 = 0) {       // ravna traka duž puta, sa pređenim putem u metrima
    let s = s0; const L = put.map((p, i) => { const a = put[Math.max(0, i - 1)], b = put[Math.min(put.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; if (i) s += Math.hypot(p[0] - put[i - 1][0], p[1] - put[i - 1][1]); return [p[0], p[1], -(b[1] - a[1]) / l * sir / 2, (b[0] - a[0]) / l * sir / 2, s]; });
    for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i];
      for (const [q, e] of [[a, -1], [b, -1], [b, 1], [a, -1], [b, 1], [a, 1]]) { P.push(q[0] + q[2] * e, q[1] + q[3] * e, z); D.push(q[4], e); } }
    return s;
  }
  function napravi() {
    gl = new THREE.WebGLRenderer({canvas: cv, antialias: true, powerPreference: "high-performance"}); gl.setClearColor(0x081527);
    S = new THREE.Scene(); cam = new THREE.PerspectiveCamera(32, 1, 20, 3000); cam.up.set(0, 0, 1);
    u = {uG: {value: 0}, uT: {value: 0}};
    /* zgrade */
    const P = [], N = [], C = [];
    for (const b of MAPA.z) {
      const [h, nas] = b, t = par(b.slice(2)), n = t.length, vis = nas === 1 ? 9 : h; let cx = 0, cy = 0; for (const p of t) { cx += p[0] / n; cy += p[1] / n; }
      const d = nas === 1 ? 0 : Math.hypot(cx, cy), tacka = (p, z, nx, ny, nz) => { P.push(p[0], p[1], z); N.push(nx, ny, nz); C.push(d, nas === 1 ? 1 : 0, nas === 2 ? -vis : vis); };
      for (let i = 0; i < n; i++) { const a = t[i], c = t[(i + 1) % n], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, nx = (c[1] - a[1]) / l, ny = -(c[0] - a[0]) / l;
        for (const [p, z] of [[a, 0], [c, 0], [c, vis], [a, 0], [c, vis], [a, vis]]) tacka(p, z, nx, ny, 0); }
      for (const f of THREE.ShapeUtils.triangulateShape(t.map(p => new THREE.Vector2(p[0], p[1])), [])) for (const i of f) tacka(t[i], vis, 0, 0, 1);
    }
    mreza({position: [P, 3], normal: [N, 3], c: [C, 3]}, mat(`
attribute vec3 c;varying vec3 vN,vC;varying float vR;
void main(){vN=normal;vC=c;vP=position;vR=clamp((uG*1.9-.12-c.x/520.)/.55,0.,1.);vR=1.-pow(1.-vR,3.);vP.z*=max(vR,.004);gl_Position=projectionMatrix*modelViewMatrix*vec4(vP,1.);}`, `
varying vec3 vN,vC;varying float vR;
void main(){
  float s=max(0.,dot(vN,normalize(vec3(-.55,-.35,.75)))),krov=step(.5,vN.z),poz=step(vC.z,0.),m=magla(vP.xy);
  vec3 a=mix(vec3(.055,.125,.215),vec3(.20,.32,.46),s);a=mix(a,vec3(.115,.205,.315)+abs(vC.z)*.0035,krov);a=mix(a,mix(vec3(.20,.33,.47),vec3(.50,.63,.75),max(s,krov)),poz);
  float f=abs(fract(vP.z/3.1+.5)-.5)*3.1,w=fwidth(vP.z)*.9,l=(1.-smoothstep(w*.4,w*1.4,f))*(1.-krov)*(1.-smoothstep(.5,1.6,fwidth(vP.z)))*vR;
  a+=l*vec3(.10,.17,.24);
  vec3 z=mix(vec3(.02,.36,.24),vec3(.06,.72,.46),s);z=mix(z,vec3(.09,.80,.52),krov)+l*.18;
  a=mix(a,z,vC.y);gl_FragColor=vec4(mix(${NOC},a,m*mix(.55,1.,vR)),1.);}`, {side: 2}), 2);
    /* parkovi i ulice */
    const K = []; for (const p of MAPA.p) { const t = par(p); for (const f of THREE.ShapeUtils.triangulateShape(t.map(q => new THREE.Vector2(q[0], q[1])), [])) for (const i of f) K.push(t[i][0], t[i][1], 0); }
    const ravno = (b, o) => mat("void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", `void main(){gl_FragColor=vec4(${b},magla(vP.xy)*${o});}`, {transparent: true, depthWrite: false, depthTest: false, side: 2});
    mreza({position: [K, 3]}, ravno("vec3(.05,.36,.27)", ".42"), 0);
    const U = [[], [], []], X = []; for (const l of MAPA.u) traka3(par(l.slice(2)), l[0] / 2, 0, U[l[1]], X);
    mreza({position: [U[0], 3]}, ravno("vec3(.115,.19,.29)", "1."), 0); mreza({position: [U[1], 3]}, ravno("vec3(.16,.25,.36)", "1."), 0); mreza({position: [U[2], 3]}, ravno("vec3(.24,.34,.46)", "1."), 0);
    /* pruga i tramvaj kao svetlo; stane kod stanice pa krene dalje */
    MAPA.t.forEach((t, i) => {
      const put = par(t), A = [], D = []; let naj = 1e9, st = 0, s = 0; put.forEach((p, k) => { if (k) { const o = put[k - 1], l = Math.hypot(p[0] - o[0], p[1] - o[1]); for (let e = 0; e < 1; e += .02) { const d = Math.hypot(o[0] + (p[0] - o[0]) * e - 10, o[1] + (p[1] - o[1]) * e + 48); if (d < naj) { naj = d; st = s + l * e; } } s += l; } });
      traka3(put, 5, .4, A, D); u["uS" + i] = {value: -999};
      const m = mat(`uniform float uS${i};attribute vec2 d;varying vec2 vD;void main(){vP=position;vD=d;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, `uniform float uS${i};varying vec2 vD;
void main(){float x=uS${i}-vD.x,y=abs(vD.y),v=step(0.,x)*step(x,30.)*(1.-smoothstep(.45,.62,y)),r=step(0.,x)*exp(-x/75.)*(1.-y),c=(1.-smoothstep(.08,.2,abs(y-.3)))*.5;
vec3 k=mix(vec3(.42,.54,.67),mix(vec3(.10,.78,.52),vec3(1.,.97,.86),v),clamp(v+r,0.,1.));gl_FragColor=vec4(k,max(c,max(v,r*.85))*magla(vP.xy)*smoothstep(.25,.7,uG));}`, {transparent: true, depthWrite: false, depthTest: false, side: 2});
      mreza({position: [A, 3], d: [D, 2]}, m, 1);
      const T = 15; tram.push(v => { const q = ((v + i * 7.5) % T) / T; u["uS" + i].value = q < .4 ? st * (1 - (1 - q / .4) ** 2) : q < .54 ? st : st + (s + 260 - st) * ((q - .54) / .46) ** 2; });
    });
    /* ime bulevara, položeno pored kolovoza */
    const c = document.createElement("canvas"); c.width = 1024; c.height = 96; const x = c.getContext("2d"); x.font = "500 58px Geist, Arial, sans-serif"; x.fillStyle = "#c9d6e4"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("Bulevar Kralja Aleksandra", 512, 50);
    const tx = new THREE.CanvasTexture(c); tx.anisotropy = 8; const pl = new THREE.Mesh(new THREE.PlaneGeometry(150, 14), new THREE.MeshBasicMaterial({map: tx, transparent: true, depthTest: false, depthWrite: false})); pl.position.set(-153, 46, .5); pl.rotation.z = -.525; pl.renderOrder = 1; pl.visible = innerWidth > 820; S.add(pl);
    /* talas oko menjačnice */
    mreza({position: [[-90, -90, 0, 90, -90, 0, 90, 90, 0, -90, -90, 0, 90, 90, 0, -90, 90, 0], 3]}, mat("void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", `
void main(){float r=length(vP.xy),a=0.;for(int i=0;i<2;i++){float q=fract(uT*.22+float(i)*.5),d=abs(r-q*88.);a+=(1.-smoothstep(.6,2.2,d))*(1.-q);}gl_FragColor=vec4(.2,.92,.62,a*.8*smoothstep(.6,1.,uG));}`, {transparent: true, depthWrite: false, depthTest: false}), 1);
    mera(); sir(); new MutationObserver(sir).observe(document.documentElement, {attributes: true, attributeFilter: ["lang"]});
  }
  const tram = [];
  function mera() { W = okv.clientWidth || 1; H = okv.clientHeight || 1; gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
  /* poznata mesta: natpis se skloni kad bi prešao preko važnijeg */
  const mesta = [...okv.querySelectorAll(".mp")].map(e => ({e, x: +e.dataset.x, y: +e.dataset.y, h: +(innerWidth < 700 && e.dataset.t || e.dataset.h), l: e.classList.contains("l"), on: false})); for (const m of mesta) if (m.h < 0) { const i = m.e.firstElementChild, s = i.nextElementSibling; i.style.cssText = `top:0;bottom:auto;height:${-m.h}px`; s.style.cssText = `top:${-m.h}px`; }
  const sir = () => { for (const m of mesta) { const s = m.e.querySelector("span"); m.w = s.offsetWidth; m.v = s.offsetHeight; } };
  function poznata(v) {
    const px = (x, y, z) => { const p = V(x, y, z).project(cam); return [(p.x * .5 + .5) * W, (-p.y * .5 + .5) * H]; }, n = px(0, 0, 10), s = px(10, -48, 0), nw = $("mN").firstElementChild.offsetWidth / 2;
    const sw = $("mS").querySelector("span").offsetWidth + 22, zauzeto = [[n[0] - nw, n[1] - 90, n[0] + nw, n[1] - 44], [s[0] - (W < 700 ? sw : 8), s[1] - 10, s[0] + (W < 700 ? 8 : sw), s[1] + 22]];
    for (const m of mesta) {
      const [x, y] = px(m.x, m.y, 8), d = m.on ? 2 : 12, gore = m.h < 0 ? y - m.h : y - m.h - m.v, kut = l => [l ? x - m.w : x, gore, l ? x : x + m.w, gore + m.v];
      const staje = b => v > .5 && b[0] > d && b[2] < W - d && b[1] > d && y < H - 24 && !zauzeto.some(q => b[0] - d < q[2] && b[2] + d > q[0] && b[1] - d < q[3] && b[3] + d > q[1]);
      let b = kut(m.l), on = staje(b); if (!on && !m.on && +getComputedStyle(m.e).opacity < .02) { const c = kut(!m.l); if (staje(c)) { b = c; on = true; m.l = !m.l; m.e.classList.toggle("l", m.l); } }
      m.on = on;
      if (m.on) zauzeto.push(b); m.e.style.transform = `translate(${x}px,${y}px)`; m.e.classList.toggle("on", m.on);
    }
  }
  function natpis(e, x, y, z, v) { const p = V(x, y, z).project(cam); e.style.transform = `translate(${(p.x * .5 + .5) * W}px,${(-p.y * .5 + .5) * H}px)`; e.style.opacity = v; }
  function crtaj(t) {
    const k = g * g * (3 - 2 * g), el = (78 - 40 * k) * Math.PI / 180, az = -.42 + (W < 700 ? .4 : .3) * k + ug + (mirno ? 0 : Math.sin(t * .12) * .05), r = (W < 700 ? 860 : 700) - 210 * k, y0 = W < 700 ? 6 : 0;
    cam.position.set(Math.sin(az) * Math.cos(el) * r, -Math.cos(az) * Math.cos(el) * r + y0, Math.sin(el) * r); cam.lookAt(0, y0, 12);
    u.uG.value = g; u.uT.value = t; for (const f of tram) f(t); gl.render(S, cam);
    const v = cl((g - .72) / .2); natpis($("mN"), 0, 0, 10, v); natpis($("mS"), 10, -48, 0, v); poznata(v);
  }
  const napredak = () => { const r = okv.getBoundingClientRect(); return mirno ? 1 : cl((innerHeight - r.top - r.height * .15) / (innerHeight * .62)); };
  function krug(ms) {
    raf = 0; if (!vid || document.hidden) return; const dt = Math.min(.05, (ms - last) / 1000); last = ms;
    g += (napredak() - g) * (1 - Math.exp(-dt * 5)); if (!drzi) ugc *= Math.exp(-dt * .25); ug += (ugc - ug) * (1 - Math.exp(-dt * 7));
    crtaj(ms / 1000); raf = requestAnimationFrame(krug);
  }
  const kreni = () => { if (!vid || !gl) return; if (mirno) { g = 1; crtaj(6.4); } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(krug); } };
  const start = () => document.fonts.load("500 58px Geist", "Bulevar").catch(() => {}).then(() => {
    try { napravi(); } catch { okv.classList.add("bez"); return; }
    cv.addEventListener("webglcontextlost", e => { e.preventDefault(); vid = false; okv.classList.add("bez"); });
    new ResizeObserver(() => { mera(); crtaj(performance.now() / 1000); }).observe(okv);
    okv.addEventListener("pointerdown", e => { if (e.target.closest("a")) return; drzi = [e.clientX, ugc]; okv.setPointerCapture(e.pointerId); });
    okv.addEventListener("pointermove", e => { if (drzi) { ugc = Math.max(-1.2, Math.min(1.2, drzi[1] - (e.clientX - drzi[0]) / W * 2.4)); if (mirno) { ug = ugc; crtaj(6.4); } } });
    for (const n of ["pointerup", "pointercancel"]) okv.addEventListener(n, () => drzi = null);
    document.addEventListener("visibilitychange", kreni); kreni();
  });
  new IntersectionObserver(es => { vid = es.at(-1).isIntersecting; kreni(); }).observe(okv);
  const pre = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { pre.disconnect(); start(); } }, {rootMargin: "900px 0px"}); pre.observe(okv);   // pravi se tek kad zatreba
})();
