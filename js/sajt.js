/* ===== PODEŠAVANJA =====
   KURS_CSV: adresa Google tabele objavljene kao CSV (kolone: valuta, kupovni, prodajni;
   poseban red "azurirano" sa vremenom u drugoj koloni). Dok je prazno, prikazuje se srednji kurs NBS iz NBS ispod.
   Kad se poveže kurs menjačnice, vratiti i tekstove st1p, st2p i rSub u index.html i tekst.js.
   PRIJAVA_URL: adresa za prijave na obaveštenja. Dok je prazno, prijava se ne šalje. */
const KURS_CSV = "";
const PRIJAVA_URL = "https://hook.eu1.make.com/gfcqjkhs6wpxuwk4pdv3m3suc7wzlpm9";
/* GA_ID: Google Analytics. Dok je prazno, nema praćenja, pa se ni obaveštenje o kolačićima ne prikazuje. */
const GA_ID = "";

/* zvanični srednji kurs Narodne banke Srbije i dan za koji važi */
const NBS = {dan: "26.12.2026.", kurs: {EUR:117.779,USD:109.9916,CHF:127.4527,GBP:140.6316,AUD:71.6548,CAD:76.684,SEK:10.4777,NOK:11.0686,DKK:15.7471}};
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
  $("hint").textContent = T("Za više od 2.000 evra pozovite dan ranije na 064 1698978 i ponesite ličnu kartu.", "For more than 2,000 euros, call 064 1698978 a day earlier and bring an ID.");
}
$("amt").oninput = e => { const v = e.target.value.replace(/[^\d.,]/g, ""); if (v !== e.target.value) e.target.value = v; calc(); };
$("cform").onsubmit = e => e.preventDefault();
$("quick").onclick = e => { const n = e.target.dataset.n; if (n) { $("amt").value = n; calc(); } };
$("curs").onclick = e => { const c = e.target.dataset.c; if (c) { cur = c; calcUI(); calc(); } };
for (const [id, m, v] of [["mSell", "sell", "100"], ["mBuy", "buy", "10000"]]) $(id).onclick = () => { if (mode !== m) { mode = m; $("amt").value = v; calcUI(); calc(); } };

/* ---------- radno vreme (uvek po beogradskom vremenu) ---------- */
function sada() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {timeZone: "Europe/Belgrade", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"}).formatToParts(new Date()).map(x => [x.type, x.value]));
  return [["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), +p.hour + p.minute / 60];
}
function radno() {
  const [d, h] = sada(), sat = x => x === 0 ? null : x === 6 ? [9, 15] : [8, 20], s = sat(d), on = s && h >= s[0] && h < s[1];
  let t;
  if (on) t = T(`Otvoreno, radimo do ${s[1]}:00`, `Open until ${s[1]}:00`);
  else if (s && h < s[0]) t = T(`Zatvoreno, otvaramo danas u 0${s[0]}:00`, `Closed, opens today at 0${s[0]}:00`);
  else { const n = (d + 1) % 7; t = n === 0 ? T("Zatvoreno, otvaramo u ponedeljak u 08:00", "Closed, opens Monday at 08:00") : T(`Zatvoreno, otvaramo sutra u 0${sat(n)[0]}:00`, `Closed, opens tomorrow at 0${sat(n)[0]}:00`); }
  $("open").classList.toggle("on", !!on); $("open").lastElementChild.textContent = t;
  const im = T(["Nedelja", "Ponedeljak", "Utorak", "Sreda", "Četvrtak", "Petak", "Subota"], ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]);
  $("days").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => `<div class="${i === d ? "now" : ""}"><span>${im[i]}</span><span>${i === 0 ? T("zatvoreno", "closed") : i === 6 ? "09:00 – 15:00" : "08:00 – 20:00"}</span></div>`).join("");
}

/* ---------- jezik ---------- */
const SR = {};
document.querySelectorAll("[data-k]").forEach(e => SR[e.dataset.k] ??= e.innerHTML);
const pam = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
function jezik(l) {
  lang = l; pam("zp_jezik", l); document.documentElement.lang = l === "sr" ? "sr-Latn" : "en";
  document.querySelectorAll("[data-k]").forEach(e => e.innerHTML = l === "sr" ? SR[e.dataset.k] : EN[e.dataset.k]);
  $("lsr").setAttribute("aria-pressed", l === "sr"); $("len").setAttribute("aria-pressed", l === "en");
  $("faqs").innerHTML = TXT[l].faqs.map((f, i) => `<details name="f"${i ? "" : " open"}><summary>${f.q}<i></i></summary><p>${f.a}</p></details>`).join("");
  $("nlMsg").textContent = ""; rows(); calcUI(); calc(); radno(); traka();
}
$("lsr").onclick = () => jezik("sr"); $("len").onclick = () => jezik("en");

/* ---------- meni, prozori, kolačići, prijava ---------- */
const meni = on => { $("nav").classList.toggle("on", on); $("burger").setAttribute("aria-expanded", on); };
$("burger").onclick = () => meni(!$("nav").classList.contains("on")); $("nav").onclick = () => meni(false);
let izbor = null; try { izbor = JSON.parse(pam("princip_consent")); } catch {}
function sacuvaj(m, a) { izbor = {marketing: m, analytics: a}; pam("princip_consent", JSON.stringify(izbor)); $("ck").hidden = true; $("doc").close(); statistika(); }
function statistika() {
  if (!GA_ID || !izbor?.analytics || window.gtag) return;
  document.head.append(Object.assign(document.createElement("script"), {async: true, src: "https://www.googletagmanager.com/gtag/js?id=" + GA_ID}));
  window.dataLayer = []; window.gtag = function () { dataLayer.push(arguments); }; gtag("js", new Date()); gtag("config", GA_ID, {anonymize_ip: true});
}
statistika();
$("ckAll").onclick = () => sacuvaj(true, true); $("ckNo").onclick = () => sacuvaj(false, false);
document.addEventListener("click", e => {
  const d = e.target.closest("[data-doc]")?.dataset.doc; if (!d) return; e.preventDefault();
  const h = {privacy: T("Politika privatnosti", "Privacy policy"), cookies: T("Kolačići", "Cookies"), consent: T("Podešavanja kolačića", "Cookie settings")}[d];
  const cat = (id, n, o, on, dis) => `<label class="cat"><span><b>${n}</b><br>${o}</span><input type="checkbox" id="${id}"${on ? " checked" : ""}${dis ? " disabled" : ""}></label>`;
  $("docIn").innerHTML = `<h2>${h}</h2>` + (d !== "consent" ? TXT[lang][d].map(p => `<p>${p}</p>`).join("") :
    cat("k0", T("Neophodni", "Essential"), T("Pamte vaš izbor. Uvek su uključeni.", "Remember your choice. Always on."), 1, 1) +
    cat("kA", T("Statistika", "Statistics"), T("Google Analytics, anonimno merenje poseta.", "Google Analytics, anonymous visit counts."), izbor?.analytics) +
    cat("kM", "Marketing", T("Oglasi i remarketing (npr. Google, Meta).", "Ads and remarketing (e.g. Google, Meta)."), izbor?.marketing) +
    `<button class="btn green" id="kS">${T("Sačuvajte izbor", "Save choice")}</button>`);
  if (d === "consent") $("kS").onclick = () => sacuvaj($("kM").checked, $("kA").checked);
  $("doc").showModal(); $("doc").scrollTop = 0;
});
$("docX").onclick = () => $("doc").close(); $("doc").onclick = e => { if (e.target === $("doc")) $("doc").close(); };
$("nl").onsubmit = async e => {
  e.preventDefault(); const m = $("nlMsg"), v = $("nlEmail").value.trim();
  if (!/^\S+@\S+\.\S+$/.test(v)) return m.textContent = T("Unesite ispravnu email adresu.", "Please enter a valid email address.");
  if (!$("nlOk").checked) return m.textContent = T("Potrebna je saglasnost za prijavu.", "Consent is required to subscribe.");
  if (!PRIJAVA_URL) return m.textContent = T("Ovo je probna verzija, prijava nije poslata.", "This is a preview, nothing was sent.");
  try { await fetch(PRIJAVA_URL, {method: "POST", mode: "no-cors", body: new URLSearchParams({tip: "newsletter", email: v, ts: new Date().toISOString()})}); e.target.reset(); m.textContent = T("Hvala! Vaša prijava je zabeležena.", "Thank you! You are subscribed."); }
  catch { m.textContent = T("Prijava nije uspela. Pokušajte ponovo.", "That didn’t work. Please try again."); }
};

/* ---------- kretanje na skrol ---------- */
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
function skrol() {
  const r = $("route").getBoundingClientRect(); $("route").style.setProperty("--p", mirno ? 1 : cl((innerHeight * .88 - r.top) / (innerHeight * .5)));
  if (GA_ID && !izbor && scrollY > innerHeight * 4.2) $("ck").hidden = false;
}
addEventListener("scroll", skrol, {passive: true}); addEventListener("resize", skrol);
if (!mirno && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in-v"); io.unobserve(e.target); } }), {rootMargin: "0px 0px -8% 0px"});
  document.querySelectorAll(".rv").forEach(e => { e.classList.add("rv0"); io.observe(e); });
}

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
jezik(pam("zp_jezik") === "en" ? "en" : "sr"); skrol(); setInterval(radno, 30000);
if (KURS_CSV) { povuci(); setInterval(povuci, 300000); }
if (SREDNJI) { srednji(); setInterval(srednji, 3600000); }
