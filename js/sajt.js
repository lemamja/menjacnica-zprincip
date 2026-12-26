/* ===== PODEŠAVANJA =====
   KURS_CSV: adresa Google tabele objavljene kao CSV (kolone: valuta, kupovni, prodajni;
   poseban red "azurirano" sa vremenom u drugoj koloni). Dok je prazno, prikazuje se srednji kurs NBS iz NBS ispod.
   Kad se poveže kurs menjačnice, vratiti i tekstove st1p, st2p i rSub u index.html i tekst.js. */
const KURS_CSV = "";

/* zvanični srednji kurs Narodne banke Srbije i dan za koji važi */
const NBS = {dan: "26.12.2026.", kurs: {EUR:117.779,USD:109.9916,CHF:127.4527,GBP:140.6316,AUD:71.6548,CAD:76.684,SEK:10.4777,NOK:11.0686,DKK:15.7471}};
/* srednji kurs za poslednjih 30 dana, dok ne stigne svež */
let IST = {"dani":["2026-11-26","2026-11-27","2026-11-30","2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-14","2026-12-15","2026-12-16","2026-12-17","2026-12-18","2026-12-21","2026-12-22","2026-12-23","2026-12-24","2026-12-25","2026-12-26"],"EUR":[117.6432,117.6319,117.6464,117.644,117.65,117.6467,117.6479,117.6471,117.646,117.6541,117.6728,117.7042,117.7475,117.7693,117.786,117.7827,117.786,117.7875,117.7912,117.8007,117.8054,117.779,117.779],"USD":[107.3093,107.1426,107.7348,108.0393,108.3134,108.7308,108.8123,108.7111,108.1902,108.2673,108.1154,109.2078,109.2176,109.6753,109.6398,110.3041,109.701,110.2363,110.2191,110.3209,110.2221,109.9916,109.9916],"CHF":[128.9947,128.4191,128.491,128.4183,127.9082,127.641,127.7809,127.3375,126.7874,126.5915,126.8846,126.3734,126.4471,126.3755,126.0013,126.3627,126.6925,127.0768,127.2455,127.3108,127.5779,127.4527,127.4527],"GBP":[140.587,140.5903,140.9614,140.9754,140.9657,140.9111,140.8619,141.1314,140.5735,140.8862,140.9424,140.9631,140.9981,140.9061,140.5058,140.8042,140.4388,140.8268,140.6462,140.7248,140.7808,140.6316,140.6316]};
const SREDNJI = !KURS_CSV;
const IME = {EUR:["evro","euro"],USD:["američki dolar","US dollar"],CHF:["švajcarski franak","Swiss franc"],GBP:["britanska funta","British pound"],AUD:["australijski dolar","Australian dollar"],CAD:["kanadski dolar","Canadian dollar"],SEK:["švedska kruna","Swedish krona"],NOK:["norveška kruna","Norwegian krone"],DKK:["danska kruna","Danish krone"]};
const APOENI = {RSD:[5000,2000,1000,500,200,100,50,20,10],EUR:[200,100,50,20,10,5],USD:[100,50,20,10,5,1],CHF:[200,100,50,20,10],GBP:[50,20,10,5],AUD:[100,50,20,10,5],CAD:[100,50,20,10,5],SEK:[1000,500,200,100,50,20],NOK:[1000,500,200,100,50],DKK:[500,200,100,50]};

const $ = i => document.getElementById(i);
const mirno = matchMedia("(prefers-reduced-motion: reduce)").matches;
let lang = "sr", kurs = KURS_CSV ? null : Object.fromEntries(Object.entries(NBS.kurs).map(([k, v]) => [k, [v, v]])), vreme = "", mode = "sell", cur = "EUR";
const T = (sr, en) => lang === "sr" ? sr : en;
const fmt = (n, d = 2) => n.toLocaleString(T("de-DE", "en-GB"), {minimumFractionDigits: d, maximumFractionDigits: d});

/* ---------- cifre koje se kotrljaju do novog broja ---------- */
function kolo(o, txt, unit) {
  const old = [...o.querySelectorAll(".d")], chars = [...txt]; let di = chars.filter(c => /\d/.test(c)).length;
  o.setAttribute("aria-label", txt + (unit ? " " + unit : ""));
  o.replaceChildren(...chars.map(c => {
    if (!/\d/.test(c)) return Object.assign(document.createElement("span"), {textContent: c});
    const s = document.createElement("span"), prev = old[old.length - di--]; s.className = "d"; s.dataset.v = c;
    s.innerHTML = "<i>" + [..."0123456789"].map(z => `<b>${z}</b>`).join("") + "</i>"; s.firstChild.style.transform = `translateY(-${(prev ? prev.dataset.v : 0) * 10}%)`; return s;
  }), ...(unit ? [Object.assign(document.createElement("small"), {textContent: unit})] : []));
  o.offsetWidth; o.querySelectorAll(".d").forEach((s, i) => { s.firstChild.style.transitionDelay = i * 45 + "ms"; s.firstChild.style.transform = `translateY(-${s.dataset.v * 10}%)`; });
}
const GL = ["EUR", "USD", "CHF", "GBP"];
function traka() {
  if (!$("traka").firstChild) $("traka").innerHTML = GL.map(k => `<div><b>${k}</b><span class="k"></span><span class="n" role="img"></span><span class="k"></span><span class="n" role="img"></span></div>`).join("");
  [...$("traka").children].forEach((e, i) => { const [, k1, n1, k2, n2] = e.children, r = kurs && kurs[GL[i]]; k1.textContent = SREDNJI ? T("srednji", "middle") : T("kupujemo", "we buy"); k2.hidden = n2.hidden = SREDNJI; k2.textContent = T("prodajemo", "we sell");
    if (r) { kolo(n1, fmt(r[0])); kolo(n2, fmt(r[1])); } else n1.textContent = n2.textContent = "–"; });
  $("sOne").textContent = kurs ? fmt(kurs.EUR[0]) : "–"; $("sGet").textContent = kurs ? fmt(Math.round(100 * kurs.EUR[0]), 0) : "–";
}

/* ---------- kursna lista, vreme kursa ---------- */
function rows() {
  $("rows").innerHTML = kurs ? Object.keys(kurs).map(k => `<tr data-c="${k}"><td><button type="button">${k} <small>${IME[k][+(lang === "en")]}</small></button></td><td>${fmt(kurs[k][0], SREDNJI ? 4 : 2)}</td>${SREDNJI ? "" : `<td>${fmt(kurs[k][1])}</td>`}</tr>`).join("") : "";
  const el = (tag, txt) => Object.assign(document.createElement(tag), tag === "b" ? {className: "tag", textContent: txt} : {textContent: txt});
  for (const id of ["stamp", "stamp2"]) $(id).replaceChildren(...(!kurs ? [el("span", T("Kurs trenutno nije dostupan. Pozovite 064 1698978.", "Rates are unavailable right now. Call 064 1698978."))]
    : KURS_CSV ? [el("span", T("Kurs ažuriran: ", "Rates updated: ") + vreme)]
    : [el("b", T("Srednji kurs NBS", "NBS middle rate")), el("span", T(`Za ${NBS.dan} Za naš kurs pozovite 064 1698978.`, `For ${NBS.dan} Call 064 1698978 for our own rates.`))]));
}
$("rows").onclick = e => { const r = e.target.closest("tr"); if (!r) return; cur = r.dataset.c; mode = "sell"; calcUI(); calc(); $("kalkulator").scrollIntoView(); };

async function povuci() {
  try {
    const r = await fetch(KURS_CSV, {cache: "no-store"}); if (!r.ok) throw 0;
    const novi = {};
    for (const l of (await r.text()).split(/\r?\n/)) {
      const p = [...l.matchAll(/"([^"]*)"|([^,]+)/g)].map(m => (m[1] ?? m[2]).trim()), k = (p[0] || "").toUpperCase();
      if (IME[k]) { const v = [1, 2].map(i => parseFloat((p[i] || "").replace(",", "."))); if (v.every(x => x > 0) && v[1] >= v[0] && v[1] < v[0] * 1.2) novi[k] = v; }
      else if (/^A[ZŽ]URIRANO$/.test(k)) vreme = p[1] || "";
    }
    if (!["EUR", "USD", "CHF", "GBP"].every(k => novi[k])) throw 0;
    kurs = novi;
  } catch { kurs = null; }
  if (kurs && !kurs[cur]) cur = "EUR";
  traka(); rows(); calcUI(); calc();
}

/* ---------- kalkulator ---------- */
const broj = s => { s = s.trim().replace(/\s/g, ""); if (/^\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, ""); else { if (s.includes(",") && s.includes(".")) s = s.lastIndexOf(",") > s.lastIndexOf(".") ? s.replace(/\./g, "") : s.replace(/,/g, ""); s = s.replace(",", "."); } const n = parseFloat(s); return n > 0 ? Math.min(n, 9999999) : 0; };
function calcUI() {
  $("mSell").setAttribute("aria-pressed", mode === "sell"); $("mBuy").setAttribute("aria-pressed", mode === "buy");
  $("unit").textContent = mode === "sell" ? cur : "RSD";
  $("quick").innerHTML = (mode === "sell" ? [50, 100, 500, 1000] : [5000, 10000, 20000, 50000]).map(n => `<button type="button" data-n="${n}">${fmt(n, 0)}</button>`).join("");
  $("curs").innerHTML = Object.keys(kurs || NBS.kurs).map(k => `<button type="button" data-c="${k}" aria-pressed="${k === cur}">${k}</button>`).join("");
}
function calc() {
  if (!kurs) { $("out").textContent = "–"; $("rate").textContent = $("notes").textContent = ""; $("hint").hidden = true; return; }
  const a = broj($("amt").value), [b, s] = kurs[cur], sell = mode === "sell";
  const r = sell ? Math.round(a * b) : Math.floor(a / s * 100) / 100, u = sell ? "RSD" : cur;
  kolo($("out"), fmt(r, sell ? 0 : 2), sell ? T("dinara", "dinars") : cur);
  $("rate").textContent = `1 ${cur} = ${fmt(sell ? b : s)} ${T("dinara", "dinars")}${SREDNJI ? T(", po srednjem kursu NBS", ", at the NBS middle rate") : ""}`;
  let left = Math.floor(r); const kom = [];
  for (const [i, n] of APOENI[u].entries()) { const k = Math.floor(left / n); left -= k * n; if (k) kom.push([n, k, i]); }
  $("notes").innerHTML = kom.length ? `<dt>${T("Na primer, u apoenima", "For example, in notes")}</dt>` + kom.map(([n, k]) => `<dd><b>${fmt(n, 0)}</b><span>× ${k}</span></dd>`).join("") : "";
  const eur = (sell ? a * b : a) / kurs.EUR[0];
  $("hint").hidden = eur <= 2000;
  $("hint").firstChild.textContent = !sell && eur > 5000 ? T("Kupovina deviza preko 5.000 evra mora da se najavi prethodnog radnog dana.", "Buying more than 5,000 euros in foreign cash must be announced on the previous working day.")
    : T("Za više od 2.000 evra javite se dan ranije i ponesite ličnu kartu.", "For more than 2,000 euros, let us know a day earlier and bring an ID.");
}
$("amt").oninput = e => { const v = e.target.value.replace(/[^\d.,]/g, ""); if (v !== e.target.value) e.target.value = v; calc(); };
$("cform").onsubmit = e => e.preventDefault();
$("quick").onclick = e => { const n = e.target.dataset.n; if (n) { $("amt").value = n; calc(); } };
$("curs").onclick = e => { const c = e.target.dataset.c; if (c) { cur = c; calcUI(); calc(); } };
for (const [id, m, v] of [["mSell", "sell", "100"], ["mBuy", "buy", "10000"]]) $(id).onclick = () => { if (mode !== m) { mode = m; $("amt").value = v; calcUI(); calc(); } };

/* ---------- radno vreme i praznici (uvek po beogradskom vremenu) ----------
   Dok ne znamo kako menjačnica radi na praznik, sajt poziva na telefon.
   Kad znate, upišite dan ovde: null = ne radi, [9, 15] = radi od 9 do 15.  Primer: {"2027-01-01": null, "2027-01-02": [9, 15]} */
const PRAZNIK_RADI = {};
const dan = (y, m, d) => new Date(Date.UTC(y, m - 1, d)), iso = d => d.toISOString().slice(0, 10), plus = (d, n) => new Date(+d + n * 864e5);
function praznici(y) {
  const a = y % 4, b = y % 7, c = y % 19, e = (19 * c + 15) % 30, f = (2 * a + 4 * b - e + 34) % 7, u = plus(dan(y, Math.floor((e + f + 114) / 31), (e + f + 114) % 31 + 1), 13);
  const N = ["Nova godina", "New Year"], S = ["Dan državnosti", "Statehood Day"], R = ["Praznik rada", "Labour Day"];
  return {[iso(plus(u, -2))]: ["Veliki petak", "Good Friday"], [iso(plus(u, 1))]: ["Vaskrsni ponedeljak", "Easter Monday"], [`${y}-01-01`]: N, [`${y}-01-02`]: N, [`${y}-01-07`]: ["Božić", "Orthodox Christmas"],
    [`${y}-02-15`]: S, [`${y}-02-16`]: S, [`${y}-05-01`]: R, [`${y}-05-02`]: R, [`${y}-11-11`]: ["Dan primirja", "Armistice Day"]};
}
function sada() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {timeZone: "Europe/Belgrade", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"}).formatToParts(new Date()).map(x => [x.type, x.value]));
  return [dan(+p.year, +p.month, +p.day), +p.hour + p.minute / 60];
}
const DANI = [["nedelja", "Sunday"], ["ponedeljak", "Monday"], ["utorak", "Tuesday"], ["sreda", "Wednesday"], ["četvrtak", "Thursday"], ["petak", "Friday"], ["subota", "Saturday"]];
const U = ["u nedelju", "u ponedeljak", "u utorak", "u sredu", "u četvrtak", "u petak", "u subotu"];
const dm = d => T(`${d.getUTCDate()}.${d.getUTCMonth() + 1}.`, d.toLocaleDateString("en-GB", {day: "numeric", month: "long", timeZone: "UTC"}));
/* sati za dan: niz = radi, null = ne radi, "?" = praznik, radno vreme nije potvrđeno */
function sati(d) {
  const k = iso(d), w = d.getUTCDay();
  if (k in PRAZNIK_RADI) return PRAZNIK_RADI[k];
  return w === 0 ? null : praznici(d.getUTCFullYear())[k] ? "?" : w === 6 ? [9, 15] : [8, 20];
}
const hh = h => String(h).padStart(2, "0") + ":00";
function radno() {
  const [d, h] = sada(), s = sati(d), on = Array.isArray(s) && h >= s[0] && h < s[1];
  let t, n = 1;
  if (on) t = T(`Otvoreno, radimo do ${hh(s[1])}`, `Open until ${hh(s[1])}`);
  else if (s === "?") t = T("Danas je praznik, pozovite za radno vreme", "Public holiday today, call for hours");
  else if (s && h < s[0]) t = T(`Zatvoreno, otvaramo danas u ${hh(s[0])}`, `Closed, opens today at ${hh(s[0])}`);
  else {
    while (n < 14 && !sati(plus(d, n))) n++;
    const x = plus(d, n), q = sati(x), w = x.getUTCDay();
    t = q === "?" ? (n === 1 ? T("Zatvoreno. Sutra je praznik, pozovite za radno vreme", "Closed. Tomorrow is a holiday, call for hours") : T("Zatvoreno, pozovite za radno vreme", "Closed, call for hours"))
      : n === 1 ? T(`Zatvoreno, otvaramo sutra u ${hh(q[0])}`, `Closed, opens tomorrow at ${hh(q[0])}`) : T(`Zatvoreno, otvaramo ${U[w]} u ${hh(q[0])}`, `Closed, opens ${DANI[w][1]} at ${hh(q[0])}`);
  }
  $("open").classList.toggle("on", !!on); $("open").lastElementChild.textContent = t;
$("sad").classList.toggle("on", !!on); $("sad").lastElementChild.textContent = t;
  /* dani kao vremenska linija od 7 do 21 h, sa crtom koja pokazuje koliko je sada sati */
  const X = v => (v - 7) / 14 * 100;
  $("days").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((i, r) => { const m = DANI[i][+(lang === "en")], danas = i === d.getUTCDay(), q = i === 0 ? null : i === 6 ? [9, 15] : [8, 20];
    return `<div class="${danas ? "now" : ""}${q ? "" : " ne"}" style="--r:${r}"><b>${m[0].toUpperCase() + m.slice(1)}</b><i>${q ? `<u style="left:${X(q[0])}%;width:${X(q[1]) - X(q[0])}%"></u>` : ""}${danas && h >= 7 && h <= 21 ? `<s style="left:${X(h)}%"></s>` : ""}</i><span>${q ? `${hh(q[0])} – ${hh(q[1])}` : T("zatvoreno", "closed")}</span></div>`; }).join("");
  const pr = [];
  for (let i = 0; i <= 8; i++) { const x = plus(d, i), im = praznici(x.getUTCFullYear())[iso(x)]; if (im && x.getUTCDay()) { const q = sati(x); pr.push([dm(x), im[+(lang === "en")], q === "?" ? "" : q ? `${hh(q[0])} – ${hh(q[1])}` : T("ne radimo", "closed")]); } }
  $("hol").hidden = !pr.length;
  $("hol").replaceChildren(...pr.flatMap(([a, b, c]) => { const e = document.createElement("span"), f = document.createElement("b"); f.textContent = a; e.append(f, ` ${b}${c ? ": " + c : ""}`); return [e]; }),
    ...(pr.some(p => !p[2]) ? [T("Za radno vreme na praznik pozovite 064\u00a01698978.", "Call 064\u00a01698978 for holiday hours.")] : []));
}

/* ---------- grafikon: srednji kurs kroz 30 dana, sa gravurom ispod linije ---------- */
const G = {c: "EUR", i: -1, v: null, raf: 0, on: mirno || !("IntersectionObserver" in window)};
const NS = "http://www.w3.org/2000/svg", RED = 16;
const gen = {EUR: ["Evro", "Euro"], USD: ["Američki dolar", "US dollar"], CHF: ["Švajcarski franak", "Swiss franc"], GBP: ["Britanska funta", "British pound"]};
function opseg(v) { const a = Math.min(...v), b = Math.max(...v), r = Math.max((b - a) * 1.3, b * .004), m = (a + b) / 2; return [m - r / 2, m + r / 2]; }
function graf() {
  $("gC").innerHTML = GL.map(k => `<button type="button" data-c="${k}" aria-pressed="${k === G.c}">${k}</button>`).join("");
  $("gT").textContent = `${gen[G.c][+(lang === "en")]}, ${T("poslednjih 30 dana", "last 30 days")}`;
  $("gP").setAttribute("aria-label", $("gT").textContent); $("gP").setAttribute("aria-valuemax", IST.dani.length - 1);
  crtaj(); ocitaj();
}
function mere() {
  const w = $("gP").clientWidth, h = $("gP").clientHeight, uska = w < 600, L = 0, R = uska ? 54 : 74, t = 14, b = 34, D = IST.dani.map(Date.parse), n = D.length;
  return {w, h, L, t, dno: h - b, x: i => L + 8 + (D[i] - D[0]) / (D[n - 1] - D[0]) * (w - L - R - 8), kraj: w - R, y: q => t + (1 - q) * (h - b - t)};
}
function crtaj() {
  if (!$("gP").clientWidth) return;
  const m = mere(), v = IST[G.c], [lo, hi] = opseg(v), q = G.v || v.map(x => (x - lo) / (hi - lo)), S = $("gS"); G.v = q;
  S.setAttribute("viewBox", `0 0 ${m.w} ${m.h}`);
  const put = f => q.map((a, i) => `${i ? "L" : "M"}${m.x(i).toFixed(1)} ${f(m.y(a), i).toFixed(1)}`).join("");
  const r = S.querySelector(".gr"); while (r.childNodes.length < RED) r.append(document.createElementNS(NS, "path"));
  [...r.childNodes].forEach((p, k) => { const u = (k + 1) / (RED + 1); p.setAttribute("d", put((y, i) => y + (m.dno - y) * u + Math.sin(i * .9 + k * .35) * 3 * u * (1 - u) * 4)); p.style.opacity = .62 * (1 - u) + .06; });
  S.querySelector(".gl").setAttribute("d", put(y => y));
  const g = [], tx = (x, y, s, a) => `<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  for (const u of [0.08, .5, .92]) { const y = m.y(u); g.push(`<line x1="0" x2="${m.kraj}" y1="${y}" y2="${y}"/>`, tx(m.w, y + 5, fmt(lo + (hi - lo) * u), "end")); }
  const n = q.length; for (const i of m.w < 600 ? [0, n - 1] : [0, Math.round(n / 3), Math.round(2 * n / 3), n - 1]) g.push(tx(m.x(i), m.h - 6, dm(new Date(IST.dani[i])), i ? i === n - 1 ? "end" : "middle" : "start"));
  S.querySelector(".gg").innerHTML = g.join(""); tacka(m);
}
function tacka(m) {
  const S = $("gS"), n = IST.dani.length, i = G.i < 0 ? n - 1 : G.i, x = m.x(i), y = m.y(G.v[i]), c = S.querySelector(".gc"), l = S.querySelector(".gx");
  c.setAttribute("cx", x); c.setAttribute("cy", y); for (const [k, z] of [["x1", x], ["x2", x], ["y1", y], ["y2", m.dno]]) l.setAttribute(k, z);
}
function ocitaj() {
  const v = IST[G.c], n = v.length, i = G.i < 0 ? n - 1 : G.i, r = v[n - 1] - v[0], z = (r >= 0 ? "+" : "−") + fmt(Math.abs(r)), d = dm(new Date(IST.dani[i]));
  $("gV").textContent = fmt(v[i]);
  $("gD").textContent = G.i < 0 ? T(`Na dan ${d} Od ${dm(new Date(IST.dani[0]))} promena ${z}`, `On ${d}. Change since ${dm(new Date(IST.dani[0]))}: ${z}`) : T(`Na dan ${d}`, `On ${d}`);
  $("gP").setAttribute("aria-valuenow", i); $("gP").setAttribute("aria-valuetext", `${d} ${fmt(v[i])} ${T("dinara", "dinars")}`);
}
function pokaziDan(i) { if (i === G.i) return; G.i = i; tacka(mere()); ocitaj(); }
$("gC").onclick = e => {
  const c = e.target.dataset.c; if (!c || c === G.c) return;
  const od = G.v, v = IST[c], [lo, hi] = opseg(v), ka = v.map(x => (x - lo) / (hi - lo)), t0 = performance.now(); G.c = c; G.i = -1; cancelAnimationFrame(G.raf);
  if (mirno || !od) { G.v = null; graf(); $("gC").querySelector(`[data-c=${c}]`).focus(); return; }
  graf(); $("gC").querySelector(`[data-c=${c}]`).focus();
  const korak = t => { const n = ka.length; G.v = ka.map((b, i) => { const p = Math.min(1, Math.max(0, (t - t0 - i / n * 350) / 650)), s = 1 - (1 - p) ** 3; return od[i] + (b - od[i]) * s; }); crtaj(); if (t - t0 < 1020) G.raf = requestAnimationFrame(korak); else { G.v = ka; crtaj(); } };
  G.raf = requestAnimationFrame(korak);
};
$("gP").onpointermove = $("gP").onpointerdown = e => { const m = mere(), x = e.clientX - $("gP").getBoundingClientRect().left; let b = 0; IST.dani.forEach((_, i) => { if (Math.abs(m.x(i) - x) < Math.abs(m.x(b) - x)) b = i; }); pokaziDan(b); };
$("gP").onpointerleave = $("gP").onblur = () => pokaziDan(-1);
$("gP").onkeydown = e => { const n = IST.dani.length, i = G.i < 0 ? n - 1 : G.i, k = {ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: n - 1}[e.key]; if (k === undefined) return; e.preventDefault(); pokaziDan(Math.min(n - 1, Math.max(0, k))); };
addEventListener("resize", crtaj);
if (G.on) $("graf").classList.add("on"); else { const o = new IntersectionObserver(z => { if (z[0].isIntersecting) { $("graf").classList.add("on"); o.disconnect(); } }, {threshold: .35}); o.observe($("gP")); }
async function istorija() {
  try {
    const kraj = sada()[0], od = iso(plus(kraj, -30)), dok = iso(kraj), nov = {};
    await Promise.all(GL.map(async k => {
      const r = await fetch(`https://kurs.resenje.org/api/v1/currencies/${k.toLowerCase()}/rates/${od}/count/31`); if (!r.ok) throw 0;
      const R = (await r.json()).rates.filter(x => x.date <= dok), a = [], v = []; let p;
      for (const x of R) { const z = x.exchange_middle / x.parity; if (!(z > 0)) throw 0; if (x.date_from !== p) { a.push(x.date); v.push(z); } p = x.date_from; if (x === R.at(-1) && a.at(-1) !== x.date) { a.push(x.date); v.push(z); } }
      nov[k] = [a, v];
    }));
    const a = nov.EUR[0]; if (a.length < 5 || !GL.every(k => nov[k][0].join() === a.join())) throw 0;
    cancelAnimationFrame(G.raf); IST = {dani: a, ...Object.fromEntries(GL.map(k => [k, nov[k][1]]))}; G.v = null; G.i = -1; graf();
  } catch {}
}

/* ---------- najava većeg iznosa: sajt samo sastavi poruku, posetilac je šalje sam ---------- */
let smer = "sell";
function najava() {
  const c = $("aCur").value || "EUR", bio = $("aDay").value;
  $("aCur").innerHTML = Object.keys(IME).map(k => `<option${k === c ? " selected" : ""}>${k}</option>`).join("");
  const [d, h] = sada(), s = sati(d), o = []; let n = Array.isArray(s) && h < s[1] ? 1 : 0;
  /* ako je danas već zatvoreno, najava se računa od sledećeg radnog dana */
  if (!n) { n = 1; while (!Array.isArray(sati(plus(d, n)))) n++; n++; }
  for (; o.length < 8; n++) { const x = plus(d, n); if (Array.isArray(sati(x))) o.push(x); }
  $("aDay").innerHTML = o.map(x => `<option value="${iso(x)}"${iso(x) === bio ? " selected" : ""}>${DANI[x.getUTCDay()][+(lang === "en")]}, ${dm(x)}</option>`).join("");
  $("aCopy").textContent = T("Kopirajte poruku", "Copy the message"); poruka();
}
function poruka() {
  $("aSell").setAttribute("aria-pressed", smer === "sell"); $("aBuy").setAttribute("aria-pressed", smer === "buy");
  const a = broj($("aAmt").value), k = $("aCur").value, x = new Date($("aDay").value), im = $("aName").value.trim(), i = `${fmt(a, a % 1 ? 2 : 0)} ${k}`;
  const t = !a ? "" : (smer === "sell" ? T(`Dobar dan, želim da zamenim ${i} u dinare.`, `Hello, I would like to exchange ${i} for dinars.`) : T(`Dobar dan, želim da kupim ${i}.`, `Hello, I would like to buy ${i}.`))
    + T(` Dolazim ${U[x.getUTCDay()]}, ${dm(x)} Molim vas da mi javite kurs i pripremite novac.`, ` I am coming on ${DANI[x.getUTCDay()][1]}, ${dm(x)}. Please let me know the rate and prepare the money.`) + (im ? ` ${im}` : "");
  $("aMsg").textContent = t || T("Upišite iznos.", "Enter an amount.");
  for (const [e, u] of [["aSms", "sms:+381641698978?&body="], ["aMail", `mailto:zoran3405@gmail.com?subject=${encodeURIComponent(T("Najava zamene", "Exchange notice"))}&body=`]]) t ? $(e).href = u + encodeURIComponent(t) : $(e).removeAttribute("href");
  $("aCopy").disabled = !t;
  const sr = k => (kurs && kurs[k] ? kurs[k][0] : NBS.kurs[k]), e = a * sr(k) / sr("EUR");
  $("aNote").textContent = a && e <= 2000 ? T("Za ovaj iznos najava nije potrebna, samo svratite.", "No notice is needed for this amount, just drop in.") : T("Zamena je dogovorena tek kad vam se javimo. Ponesite ličnu kartu.", "The exchange is agreed only once we get back to you. Bring an ID.");
}
$("nf").onsubmit = e => e.preventDefault(); $("nf").oninput = poruka;
for (const [i, m] of [["aSell", "sell"], ["aBuy", "buy"]]) $(i).onclick = () => { smer = m; poruka(); };
$("aCopy").onclick = async () => { const t = $("aMsg").textContent; try { await navigator.clipboard.writeText(t); } catch { const r = document.createRange(); r.selectNodeContents($("aMsg")); getSelection().removeAllRanges(); getSelection().addRange(r); return $("aNote").textContent = T("Poruka je označena, kopirajte je.", "The message is selected, copy it."); } $("aCopy").textContent = T("Kopirano", "Copied"); setTimeout(() => $("aCopy").textContent = T("Kopirajte poruku", "Copy the message"), 2000); };
$("hint").lastElementChild.onclick = () => { smer = mode; $("aCur").value = cur; const a = broj($("amt").value), [, s] = kurs[cur]; $("aAmt").value = fmt(mode === "sell" ? a : Math.floor(a / s), 0); poruka(); };

/* ---------- jezik ---------- */
const SR = {};
document.querySelectorAll("[data-k]").forEach(e => SR[e.dataset.k] ??= e.innerHTML);
const pam = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
function jezik(l) {
  lang = l; pam("zp_jezik", l); document.documentElement.lang = l === "sr" ? "sr-Latn" : "en";
  document.querySelectorAll("[data-k]").forEach(e => e.innerHTML = l === "sr" ? SR[e.dataset.k] : EN[e.dataset.k]);
  $("lsr").setAttribute("aria-pressed", l === "sr"); $("len").setAttribute("aria-pressed", l === "en");
  $("faqs").innerHTML = TXT[l].faqs.map((f, i) => `<details name="f"${i ? "" : " open"}><summary>${f.q}<i></i></summary><p>${f.a}</p></details>`).join("");
  rows(); graf(); najava(); calcUI(); calc(); radno(); traka();
}
$("lsr").onclick = () => jezik("sr"); $("len").onclick = () => jezik("en");

/* ---------- meni, prozor ---------- */
const meni = on => { $("nav").classList.toggle("on", on); $("burger").setAttribute("aria-expanded", on); };
$("burger").onclick = () => meni(!$("nav").classList.contains("on")); $("nav").onclick = () => meni(false);
document.addEventListener("click", e => {
  const d = e.target.closest("[data-doc]")?.dataset.doc; if (!d) return; e.preventDefault();
  $("docIn").innerHTML = `<h2>${T("Politika privatnosti", "Privacy policy")}</h2>` + TXT[lang][d].map(p => `<p>${p}</p>`).join("");
  $("doc").showModal(); $("doc").scrollTop = 0;
});
$("docX").onclick = () => $("doc").close(); $("doc").onclick = e => { if (e.target === $("doc")) $("doc").close(); };

/* ---------- kretanje na skrol ---------- */
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
if (!mirno && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in-v"); io.unobserve(e.target); } }), {rootMargin: "0px 0px -8% 0px"});
  document.querySelectorAll(".rv").forEach(e => { e.classList.add("rv0"); io.observe(e); });
}

if (!mirno && "IntersectionObserver" in window) { const k = $("kont"); k.classList.add("ceka"); new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { k.classList.remove("ceka"); o.disconnect(); } }, {rootMargin: "0px 0px -22% 0px"}).observe(k); }
document.body.classList.toggle("srednji", SREDNJI);
/* svaki dan nov srednji kurs NBS; ako izvor ne odgovori, ostaje poslednji upisan, sa svojim datumom */
async function srednji() {
  try {
    const r = await fetch("https://kurs.resenje.org/api/v1/rates/today"); if (!r.ok) throw 0;
    const s = Object.fromEntries((await r.json()).rates.map(x => [x.code, x])), novi = {};
    for (const k in NBS.kurs) { const v = s[k].exchange_middle / s[k].parity; if (!(v > 0)) throw 0; novi[k] = [v, v]; }
    const [g, m, d] = s.EUR.date.split("-"); NBS.dan = `${+d}.${+m}.${g}.`; kurs = novi; traka(); rows(); calcUI(); calc();
  } catch {}
}
jezik(pam("zp_jezik") === "en" ? "en" : "sr"); setInterval(radno, 30000);
if (KURS_CSV) { povuci(); setInterval(povuci, 300000); }
if (SREDNJI) { srednji(); setInterval(srednji, 3600000); }
istorija();
