/* Gravura: polje tankih linija kao na zaštitnoj štampi novčanica. U 3D-u prelazi iz rozete u reljef znakova. */
class Gravura {
  constructor(cv, znaci, o) {
    this.cv = cv; this.o = o; this.a = o.a ?? 0; this.f = 0; this.svetlo = 0; this.alfa = 1; this.mx = this.my = this.cx = this.cy = 0;
    this.gl = new THREE.WebGLRenderer({canvas: cv, antialias: true, alpha: true, powerPreference: "high-performance"});
    this.S = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(30, 1, .1, 60);
    this.tx = znaci.map(z => this.visina(z));
    const mob = innerWidth < 821, N = mob ? 104 : 168, M = mob ? 300 : 460, n = N * (M + 1) * 2;
    const A = new Float32Array(n * 3), I = new Uint32Array(N * M * 6); let k = 0, q = 0;
    for (let i = 0; i < N; i++) for (let j = 0; j <= M; j++) {
      const b = (i * (M + 1) + j) * 2;
      for (const s of [-1, 1]) { A[k++] = j / M; A[k++] = i / (N - 1); A[k++] = s; }
      if (j < M) { I[q++] = b; I[q++] = b + 1; I[q++] = b + 2; I[q++] = b + 1; I[q++] = b + 3; I[q++] = b + 2; }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(A, 3)); g.setIndex(new THREE.BufferAttribute(I, 1));
    this.u = {uT: {value: 0}, uA: {value: 0}, uB: {value: 0}, tA: {value: this.tx[0]}, tB: {value: this.tx[0]}, uR: {value: new THREE.Vector2(1, 1)}, uW: {value: 1}, uL: {value: 0}, uO: {value: 1}};
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({uniforms: this.u, transparent: true, depthTest: false, depthWrite: false, side: 2,
      vertexShader: `
uniform float uT,uA,uB,uW;uniform sampler2D tA,tB;uniform vec2 uR;varying float vH,vE,vS,vD;
float vis(vec2 p){return mix(texture2D(tA,p).r,texture2D(tB,p).r,smoothstep(0.,1.,clamp(uB*1.5-p.x*.5,0.,1.)));}
vec3 tacka(float u,float i,out float h,out float m){
  float th=u*6.2831853,R=.34+i*1.72,e=smoothstep(0.,.25,i)*(1.-.35*i);
  float r=R+e*(.2*sin(th*12.+i*17.+uT*.16)+.09*sin(th*24.-i*31.-uT*.11));
  vec3 a=vec3(cos(th+i*.5)*r,sin(th+i*.5)*r,.75*cos(i*2.6)+.16*sin(th*6.+i*8.+uT*.5));
  h=vis(vec2(u,i));vec2 q=vec2(u-.5,i-.5)*4.7;
  vec3 b=vec3(q,h*.62+.09*sin(q.x*1.3+uT*.6+q.y*1.7)+.05*sin(q.y*3.-uT*.45));
  m=clamp(uA*1.7-abs(i-.5)*1.4,0.,1.);m=m*m*(3.-2.*m);
  vec3 p=mix(a,b,m);p.z+=sin(m*3.14159)*(1.1*sin(i*9.+u*4.));h*=m;return p;}
void main(){
  float u=position.x,i=position.y,h,m,h2,m2;vec3 p=tacka(u,i,h,m),p2=tacka(u+.0022,i,h2,m2);
  vec4 c=projectionMatrix*modelViewMatrix*vec4(p,1.),d=projectionMatrix*modelViewMatrix*vec4(p2,1.);
  vec2 t=normalize((d.xy/d.w-c.xy/c.w)*uR+vec2(1e-5,0.));
  float w=uW*(.62+h*1.25);c.xy+=vec2(-t.y,t.x)/uR*w*2.*position.z*c.w;
  vH=h;vD=(h2-h)*22.;float x=p.x*.8+p.y*.45;vS=exp(-pow(abs(x-(fract(uT*.075)*9.-4.5)),2.)*1.6);
  vec2 g=vec2(u,i),k=smoothstep(vec2(0.),vec2(.16),g)*smoothstep(vec2(0.),vec2(.16),1.-g);
  vE=mix(smoothstep(0.,.05,i)*(1.-smoothstep(.72,1.,i)*.8),k.x*k.y,m);gl_Position=c;}`,
      fragmentShader: `
uniform float uL,uO;varying float vH,vE,vS,vD;
void main(){
  float r=clamp(vH,0.,1.),l=clamp(.5+vD,0.,1.);
  vec3 tam=mix(vec3(.38,.53,.70),mix(vec3(.10,.70,.47),vec3(.86,1.,.94),l),r);tam=mix(tam,vec3(1.),vS*.75);
  vec3 sve=mix(vec3(.62,.70,.78),vec3(.04,.50,.33),r);
  float a=mix(.42,1.,max(r,vS*.8));gl_FragColor=vec4(mix(tam,sve,uL),a*vE*uO);}`
    }));
    this.m.frustumCulled = false; this.G = new THREE.Group(); this.G.add(this.m); this.S.add(this.G); this.mera();
  }
  visina(z) {                            // visinska mapa znaka
    const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d");
    g.fillStyle = "#000"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#fff"; g.textAlign = "center";
    let v = 430; g.font = `700 ${v}px Geist, Arial, sans-serif`; v *= Math.min(1, 400 / g.measureText(z).width); g.font = `700 ${v}px Geist, Arial, sans-serif`;
    const t = g.measureText(z), y = 256 + (t.actualBoundingBoxAscent - t.actualBoundingBoxDescent) / 2;
    for (const [dx, dy] of [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3], [5, 5], [-5, 5], [5, -5], [-5, -5]]) { g.globalAlpha = .24; g.fillText(z, 256 + dx, y + dy); }   // meka ivica i bez filter podrške
    const x = new THREE.CanvasTexture(c); x.generateMipmaps = false; x.minFilter = THREE.LinearFilter; return x;
  }
  mera() {
    const w = this.cv.clientWidth || 1, h = this.cv.clientHeight || 1, d = Math.min(devicePixelRatio, 2), v = 2 * Math.tan(15 * Math.PI / 180), s = this.o.sirina;
    this.gl.setPixelRatio(d); this.gl.setSize(w, h, false); this.cam.aspect = w / h;
    this.cam.position.z = Math.max(s / v, s / (v * w / h)); this.cam.updateProjectionMatrix();   // prizor uvek stane u svoj okvir
    this.u.uR.value.set(w * d, h * d); this.u.uW.value = d * Math.min(1.15, Math.max(.6, Math.min(w, h) / 620));
  }
  crtaj(t) {
    const u = this.u, n = this.tx.length, i = Math.min(Math.floor(this.f), Math.max(0, n - 2)), a = this.a;
    this.cx += (this.mx - this.cx) * .05; this.cy += (this.my - this.cy) * .05;
    u.uT.value = t; u.uA.value = a; u.tA.value = this.tx[i]; u.tB.value = this.tx[Math.min(i + 1, n - 1)]; u.uB.value = n > 1 ? this.f - i : 0; u.uL.value = this.svetlo; u.uO.value = this.alfa;
    this.G.rotation.set(-.5 + a * .06 + this.cy * .16, .5 - a * .82 + Math.sin(t * .35) * .13 + this.cx * .24, (1 - a) * t * .035);
    this.G.position.z = this.blize || 0; this.gl.render(this.S, this.cam);
  }
}

(() => {
  const seg = (x, a, b) => cl((x - a) / (b - a)), io = t => t * t * (3 - 2 * t), sec = $("scene"), st = document.querySelector(".stage"), kor = [...document.querySelectorAll(".step")], usl = $("usluge"), blok = [...document.querySelectorAll(".sv article")];
  let P = 0, A = null, B = null, visA = true, visB = false, raf = 0, last = 0, fB = 0;
  const cilj = () => cl(-sec.getBoundingClientRect().top / Math.max(1, sec.offsetHeight - innerHeight));

  function prizor() {
    const p = cl(P / .76);                  // ostatak skrola: kalkulator prelazi preko prizora
    const gr = [[-1, -.5, .13, .21], [.19, .29, .52, .6], [.58, .68, 2, 3]];      // kada koji tekst stoji
    kor.forEach((e, i) => {
      const [a, b, c, d] = gr[i], u = seg(p, a, b), o = seg(p, c, d), v = Math.min(u, 1 - o);
      e.style.opacity = v; e.style.transform = `translateY(${(1 - io(u)) * 46 - io(o) * 46}px)`; e.style.visibility = v < .01 ? "hidden" : "visible";
    });
    if (kurs) $("sGet").textContent = fmt(Math.round(100 * kurs.EUR[0]) * io(seg(p, .58, .76)), 0);
    const s = seg(P, .76, 1); st.style.setProperty("--s", s); document.body.classList.toggle("prelaz", s > 0 && s < 1); document.body.classList.toggle("dan", $("kalkulator").getBoundingClientRect().top < 70);
    if (A) { A.a = io(seg(p, .08, .32)); A.f = seg(p, .5, .68); A.blize = s * 2.2; }
  }
  function uslugeF() {                      // koja je usluga na redu
    const sir = innerWidth > 820, r = blok.map(e => { const b = e.querySelector("h2").getBoundingClientRect(); return b.top; }), y = innerHeight * (sir ? .42 : .66);
    let f = 0; for (let i = 0; i < r.length - 1; i++) f += io(seg(y, r[i] + (r[i + 1] - r[i]) * .35, r[i] + (r[i + 1] - r[i]) * .8));
    blok.forEach((e, i) => e.style.opacity = sir ? .28 + .72 * cl(1.15 - Math.abs(f - i)) : 1); return f;
  }
  function krug(ms) {
    raf = 0; if (document.hidden || !(visA || visB)) return;
    const dt = Math.min(.05, (ms - last) / 1000), k = 1 - Math.exp(-dt * 8); last = ms;
    if (visA) { const c = cilj(); P += (c - P) * k; if (Math.abs(c - P) < .0004) P = c; prizor(); A?.crtaj(ms / 1000 + 6); }
    if (visB) { fB += (uslugeF() - fB) * k; if (B) { B.f = fB; B.crtaj(ms / 1000); } }
    raf = requestAnimationFrame(krug);
  }
  const kreni = () => { if (!raf && !mirno) raf = requestAnimationFrame(krug); };
  if (!mirno) { P = cilj(); prizor(); }
  document.fonts.load("700 90px Geist", "€RSD2Z").catch(() => {}).then(() => {
    try { A = new Gravura($("gl"), ["€", "RSD"], {sirina: 4.5}); B = new Gravura($("gl2"), ["2 min", "2.000", "0%"], {a: 1, sirina: 4.5}); } catch { A = B = null; }
    if (mirno) { A?.crtaj(6); B?.crtaj(6); }
    if (matchMedia("(hover:hover)").matches) addEventListener("pointermove", e => { for (const g of [A, B]) if (g) { g.mx = e.clientX / innerWidth * 2 - 1; g.my = e.clientY / innerHeight * 2 - 1; } }, {passive: true});
    if (A && B) { const ro = new ResizeObserver(() => { for (const g of [A, B]) { g.mera(); g.crtaj(6); } }); ro.observe(A.cv); ro.observe(B.cv); }
    const vid = new IntersectionObserver(es => { for (const e of es) e.target === sec ? visA = e.isIntersecting : visB = e.isIntersecting; if (!visA) document.body.classList.add("dan"); else if (mirno) document.body.classList.remove("dan"); kreni(); }); vid.observe(sec); vid.observe(usl);
    document.addEventListener("visibilitychange", kreni); kreni();
  });
})();
