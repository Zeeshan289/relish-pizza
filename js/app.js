const TOP = {
  pepperoni: '<circle r="9.5" fill="#ab2a1b"/><circle r="9.5" fill="none" stroke="#7a180e" stroke-width="1.4"/><circle cx="-3" cy="-2.5" r="1.7" fill="#d65a40"/><circle cx="3.2" cy="2.6" r="1.3" fill="#d65a40"/><circle cx="2.4" cy="-4.2" r="1" fill="#7a180e"/><circle cx="-3.6" cy="3.4" r=".9" fill="#7a180e"/>',
  chicken: '<path d="M-6.5-4Q-2-7.5 5-5.5Q8.5-1 6.5 4.2Q1 7.5-5.5 5.5Q-8.5 1-6.5-4Z" fill="#c9651f"/><path d="M-3.5-2l5 1.2M-2.5 2.2l4.4 1" stroke="#7b3410" stroke-width="1.4" stroke-linecap="round"/>',
  fajita: '<path d="M-8-2.5Q0-5.5 8-2.5L7.5 2Q0-1-7.5 2Z" fill="#d89a52"/><path d="M-5.5-.4h10" stroke="#98581f" stroke-width="1"/>',
  malai: '<path d="M-6.5-4Q0-7.5 6.5-4Q8.5 2 4.5 5.5Q-2 7.5-6.5 4.5Q-8.5-1-6.5-4Z" fill="#f3dfb2"/><path d="M-3-1h5.5M-1.5 2.4h4" stroke="#c39d62" stroke-width="1.2" stroke-linecap="round"/>',
  kabab: '<rect x="-8.5" y="-3.6" width="17" height="7.2" rx="3.6" fill="#7c3a1c"/><path d="M-5.5-1h3.2M1 1.2h4.4" stroke="#4b200e" stroke-width="1.3" stroke-linecap="round"/>',
  olive: '<circle r="4.6" fill="none" stroke="#1f1a19" stroke-width="3.1"/><circle cx="-1.4" cy="-1.6" r=".9" fill="#5a524f"/>',
  mushroom: '<path d="M-6.5.5A6.5 6.5 0 0 1 6.5.5Q6.5 2 3.2 2V6.5H-3.2V2Q-6.5 2-6.5.5Z" fill="#ead9bf" stroke="#987753" stroke-width="1.1" stroke-linejoin="round"/>',
  capsicum: '<path d="M-7.5 3.5Q0-7 7.5 3.5" fill="none" stroke="#2c8a2c" stroke-width="3.6" stroke-linecap="round"/><path d="M-5 1.6Q0-4 5 1.6" fill="none" stroke="#6cc04a" stroke-width="1" stroke-linecap="round"/>',
  onion: '<path d="M-6.5 2.5A6.5 6.5 0 0 1 6.5 2.5" fill="none" stroke="#a5559e" stroke-width="2.2" stroke-linecap="round"/><path d="M-4.2 2.5A4.2 4.2 0 0 1 4.2 2.5" fill="none" stroke="#dcaed6" stroke-width="1.3" stroke-linecap="round"/>',
  jalapeno: '<circle r="5.4" fill="#3b952c"/><circle r="3.5" fill="#a8d86a"/><circle cx="-1.1" cy="-1" r=".85" fill="#f4f8d2"/><circle cx="1.4" cy=".7" r=".85" fill="#f4f8d2"/><circle cx="-.2" cy="1.8" r=".7" fill="#f4f8d2"/>',
  corn: '<circle cx="-2.6" r="2.7" fill="#ffd437" stroke="#dea316" stroke-width=".7"/><circle cx="2.6" cy="1.2" r="2.6" fill="#ffd437" stroke="#dea316" stroke-width=".7"/><circle cx=".4" cy="-3.6" r="2.4" fill="#ffd437" stroke="#dea316" stroke-width=".7"/>',
  tomato: '<circle r="8.2" fill="#e23a28"/><circle r="6.2" fill="#f2694d"/><path d="M0-5.2V5.2M-4.5-2.6L4.5 2.6M-4.5 2.6L4.5-2.6" stroke="#e23a28" stroke-width="1.5"/><circle r="1.5" fill="#ffd3a8"/>',
  basil: '<path d="M0-9.5Q8.5-3 0 9.5Q-8.5-3 0-9.5Z" fill="#2f8a3b"/><path d="M0-7.5V7.5M0-2l3-2.4M0 2l-3-2.4" stroke="#1d6528" stroke-width=".8" fill="none"/>',
  chili: '<path d="M-9 5Q-2 3 4-4Q7-7.5 9.5-6.2Q8.5-2.5 4.5.5Q-2 6.5-9 5Z" fill="#d8251a"/><path d="M-5 3.2Q0 1.5 4-2" stroke="#ff7a5c" stroke-width="1" fill="none" stroke-linecap="round"/><path d="M9.2-6.2q1.2-3 3.4-3.2" stroke="#3a8a2a" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
};
const SAUCE = { tomato: "#cf3a1c", bbq: "#6d2812", white: "#efdcb6", hot: "#a8170a" };
function rng(s) {
  let a = 1779033703;
  for (const c of String(s)) a = Math.imul(a ^ c.charCodeAt(0), 3432918353), a = (a << 13) | (a >>> 19);
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function blob(r, amp, R, n = 28) {
  const f1 = R() * 6, f2 = R() * 6, p = [];
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2, q = r * (1 + amp * (Math.sin(a * 3 + f1) * 0.5 + Math.sin(a * 7 + f2) * 0.3 + (R() - 0.5) * 0.5)); p.push([Math.cos(a) * q, Math.sin(a) * q]); }
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], f = (a) => a[0].toFixed(1) + " " + a[1].toFixed(1);
  let d = "M" + f(m(p[n - 1], p[0]));
  for (let k = 0; k < n; k++) d += "Q" + f(p[k]) + " " + f(m(p[k], p[(k + 1) % n]));
  return d + "Z";
}
function place(types, R, per, taken = []) {
  const out = [];
  for (const t of types) {
    const n = per || (types.length === 1 ? (t === "pepperoni" ? 19 : 15) : Math.max(5, Math.round(32 / types.length)));
    for (let i = 0; i < n; i++) {
      let best = null;
      for (let k = 0; k < 30; k++) {
        const a = R() * 6.2832, d = 6 + Math.sqrt(R()) * 62, x = Math.cos(a) * d, y = Math.sin(a) * d;
        let near = 99; for (const o of out) near = Math.min(near, Math.hypot(o[1] - x, o[2] - y)); for (const o of taken) near = Math.min(near, Math.hypot(o[1] - x, o[2] - y));
        if (!best || near > best[4]) best = [t, x, y, R() * 360, near];
        if (near > 15) break;
      }
      out.push(best);
    }
  }
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
const topsSVG = (items) => items.map(([t, x, y, r], i) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)})"><g class="tp" style="--i:${i}">${TOP[t]}</g></g>`).join("");
function pizza(o = {}) {
  const R = rng(o.seed || (o.tops || []).join("") || "p"), sp = [];
  for (let i = 0; i < 16; i++) { const a = R() * 6.2832, d = 89 + R() * 6, x = (Math.cos(a) * d).toFixed(1), y = (Math.sin(a) * d).toFixed(1); sp.push(`<ellipse cx="${x}" cy="${y}" rx="${(2 + R() * 4).toFixed(1)}" ry="${(1.4 + R() * 1.8).toFixed(1)}" transform="rotate(${(a * 57.3 + 90).toFixed(0)} ${x} ${y})"/>`); }
  const melt = (n, a, b, c) => { let s = ""; for (let i = 0; i < n; i++) { const q = R() * 6.2832, d = Math.sqrt(R()) * 68; s += `<path transform="translate(${(Math.cos(q) * d).toFixed(1)} ${(Math.sin(q) * d).toFixed(1)})" d="${blob(a + R() * b, 0.3, R, 9)}" fill="${c}"/>`; } return s; };
  const items = place(o.tops || [], R);
  return `<svg class="pzs" viewBox="-100 -100 200 200" role="img" aria-label="${o.label || "Pizza"}"><g class="ly-crust"><circle r="97" fill="url(#pzc)"/><g fill="#9c541b" opacity=".38">${sp.join("")}</g><circle class="rim" r="${o.crust === "thin" ? 91 : 86}" fill="#ebb76c"/><circle class="stuff" r="89.5" fill="none" stroke="#fff0c2" stroke-width="5" stroke-dasharray=".1 8" stroke-linecap="round" opacity="${o.crust === "stuffed" ? 1 : 0}"/></g><g class="ly-sauce"><path d="${blob(84, 0.025, R)}" style="fill:${SAUCE[o.sauce || "tomato"]}"/><circle r="86" fill="url(#pzs)"/></g><g class="ly-cheese"><path d="${blob(75, 0.07, R, 24)}" fill="#ffcf5c" opacity=".93"/>${melt(7, 2, 3, "#d8492a")}${melt(15, 5, 8, "#ffe397")}${melt(10, 1.4, 2.4, "#d58a2a")}</g><g class="ly-xcheese" style="opacity:${o.extra ? 1 : 0}">${melt(16, 6, 8, "#fff1bd")}</g><g class="ly-tops">${topsSVG(items)}</g></svg>`;
}

/* Relish Pizza */
const PHONE = ""; // WhatsApp number with country code, e.g. "923001234567". While empty, WhatsApp opens and lets you choose the chat.

const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const root = document.documentElement, body = document.body, still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const keep = (st) => ({ get(k, d) { try { return JSON.parse(st.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { st.setItem(k, JSON.stringify(v)); } catch (e) {} } });
const ls = keep(localStorage), ss = keep(sessionStorage);
const rs = (n) => "Rs " + Number(n).toLocaleString("en-US");
const wa = (m) => `https://wa.me/${PHONE}?text=${encodeURIComponent(m)}`;
const press = (box, b) => $$("button", box).forEach((x) => x.setAttribute("aria-pressed", x === b));
$$(".js-wa").forEach((a) => { a.href = wa("Assalam o Alaikum Relish Pizza! I would like to place an order."); a.target = "_blank"; a.rel = "noopener"; });
$$(".js-tel").forEach((a) => { if (PHONE) a.href = "tel:+" + PHONE; else a.hidden = true; });

/* ---- loader and round page wipe ---- */
setTimeout(() => { body.classList.add("ready"); ss.set("rpSeen", 1); }, root.classList.contains("quick") ? 60 : 1500);
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || a.hasAttribute("download")) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin) return;
  menu(false);
  if (u.pathname === location.pathname) { if (!u.hash) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); } return; }
  e.preventDefault();
  root.style.setProperty("--wx", e.clientX + "px"); root.style.setProperty("--wy", e.clientY + "px"); ss.set("rpW", [e.clientX, e.clientY]);
  body.classList.add("leaving"); body.classList.remove("ready");
  setTimeout(() => (location.href = u.href), still ? 0 : 640);
});
addEventListener("pageshow", (e) => { if (e.persisted) { body.classList.remove("leaving"); body.classList.add("ready"); } });

/* ---- header and mobile menu ---- */
const hdr = $(".hdr"), burger = $(".burger");
function menu(o) { body.classList.toggle("menu-open", o); burger.setAttribute("aria-expanded", o); body.style.overflow = o ? "hidden" : ""; }
burger.addEventListener("click", () => menu(!body.classList.contains("menu-open")));
addEventListener("keydown", (e) => { if (e.key === "Escape") { menu(false); cartOpen(false); } });

/* ---- cart ---- */
let cart = ls.get("rpCart", []), mode = "delivery";
const list = $(".cart__list"), toastEl = $(".toast");
const thumb = (c) => (c.img ? `<img src="assets/img/${c.img}.webp" alt="">` : pizza({ ...c.pz, seed: c.k }));
function drawCart() {
  const n = cart.reduce((a, c) => a + c.q, 0), t = cart.reduce((a, c) => a + c.q * c.p, 0);
  $$(".cartb").forEach((b) => { b.classList.toggle("has", n > 0); $("b", b).textContent = n; b.setAttribute("aria-label", `Your order, ${n} item${n === 1 ? "" : "s"}`); });
  list.innerHTML = cart.length
    ? cart.map((c, i) => `<li class="ci"><span class="th">${thumb(c)}</span><div><b>${c.n}</b>${c.o ? `<small>${c.o}</small>` : ""}<div class="qty"><button data-q="-1" data-i="${i}" aria-label="One less ${c.n}">&minus;</button><span>${c.q}</span><button data-q="1" data-i="${i}" aria-label="One more ${c.n}">+</button></div></div><span class="pr">${rs(c.p * c.q)}</span></li>`).join("")
    : `<li class="empty">${pizza({ tops: ["pepperoni"], seed: "empty" })}<b>Nothing here yet</b>Add a pizza from the menu, or build your own.</li>`;
  $(".js-ctotal").textContent = rs(t); $(".cart__foot").hidden = !cart.length;
}
function save() { ls.set("rpCart", cart); drawCart(); }
list.addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (!b) return; const c = cart[+b.dataset.i]; c.q += +b.dataset.q; if (c.q < 1) cart.splice(+b.dataset.i, 1); save(); });
function cartOpen(o) { body.classList.toggle("cart-open", o); body.style.overflow = o ? "hidden" : ""; if (o) setTimeout(() => $(".cart .x").focus(), 80); }
$$(".cartb").forEach((b) => b.addEventListener("click", () => cartOpen(true)));
$(".scrim").addEventListener("click", () => cartOpen(false)); $(".cart .x").addEventListener("click", () => cartOpen(false));
let tt;
function toast(m) { $("span", toastEl).textContent = m; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove("on"), 2600); }
$("button", toastEl).addEventListener("click", () => { toastEl.classList.remove("on"); cartOpen(true); });
function bump() { const b = $(".hdr .cartb"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
function fly(from, it) {
  const to = $(".hdr .cartb"); hdr.classList.remove("away");
  if (!from || still) return bump();
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), d = document.createElement("div");
  d.className = "fly"; d.innerHTML = thumb(it); body.append(d);
  const x0 = a.left + a.width / 2 - 23, y0 = a.top + a.height / 2 - 23, x1 = b.left + b.width / 2 - 23, y1 = b.top + b.height / 2 - 23;
  d.animate([{ transform: `translate(${x0}px,${y0}px) scale(.7)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 140}px) scale(1.5) rotate(180deg)`, offset: 0.45 }, { transform: `translate(${x1}px,${y1}px) scale(.4) rotate(360deg)` }], { duration: 900, easing: "cubic-bezier(.45,0,.4,1)" }).onfinish = () => { d.remove(); bump(); };
}
function addItem(it, from) { const ex = cart.find((c) => c.k === it.k); ex ? ex.q++ : cart.push({ ...it, q: 1 }); save(); fly(from, it); toast(`${it.n}${it.o && it.o.length < 14 ? " (" + it.o + ")" : ""} added`); }
document.addEventListener("click", (e) => {
  const s = e.target.closest(".sz button");
  if (s) {
    const it = s.closest(".item"), i = +s.dataset.s; it.dataset.sel = i; press(s.parentNode, s);
    $(".js-p", it).textContent = rs(it.dataset.ps.split(",")[i]); $(".price small", it).textContent = ["Small", "Medium", "Large"][i]; it.style.setProperty("--z", [0.78, 0.9, 1][i]);
    return;
  }
  const b = e.target.closest("[data-add]"); if (!b) return;
  const d = b.closest(".item").dataset; let it;
  if (d.ps) { const i = +d.sel; it = { k: d.k + i, n: d.n, o: ["Small", "Medium", "Large"][i], p: +d.ps.split(",")[i], pz: { tops: d.tops.split(","), sauce: d.sauce } }; }
  else it = { k: d.k, n: d.n, o: d.o || "", p: +d.p, img: d.img };
  addItem(it, b); b.classList.add("ok"); setTimeout(() => b.classList.remove("ok"), 900);
});
$(".seg2").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; mode = b.dataset.m; press(e.currentTarget, b); $("#addr").hidden = mode !== "delivery"; });
$(".js-send").addEventListener("click", () => {
  const name = $("#cname").value.trim(), addr = $("#addr").value.trim(), note = $("#cnote").value.trim(), err = $(".cart .err");
  err.textContent = !name ? "Add your name so we know who the order is for." : mode === "delivery" && !addr ? "Add your address so we know where to bring it." : "";
  if (err.textContent) return;
  const t = cart.reduce((a, c) => a + c.q * c.p, 0);
  const m = `Assalam o Alaikum Relish Pizza! I would like to order:\n\n${cart.map((c) => `${c.q} x ${c.n}${c.o ? " (" + c.o + ")" : ""}: ${rs(c.p * c.q)}`).join("\n")}\n\nTotal: ${rs(t)}\n${mode === "delivery" ? "Deliver to: " + addr : "I will pick it up"}\nName: ${name}${note ? "\nNote: " + note : ""}`;
  window.open(wa(m), "_blank", "noopener");
});
drawCart();

/* ---- scroll: header, hero, story, cheese pull, parallax ---- */
const heroP = $(".disc-w"), floats = $$(".float"), story = $(".story"), pull = $(".pull"), peek = $(".cta .peek"), par = $$("[data-speed]"), words = $$(".say span");
const seg = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a))), ease = (x) => 1 - (1 - x) ** 3;
let last = 0, ticking = false;
function onScroll() {
  ticking = false;
  const y = scrollY, H = innerHeight;
  hdr.classList.toggle("solid", y > 40); hdr.classList.toggle("away", y > last && y > 500 && !body.classList.contains("cart-open")); last = y;
  if (heroP && y < H * 1.2) heroP.style.rotate = y * 0.12 + "deg";
  if (story) storyRun();
  if (pull) { const r = pull.getBoundingClientRect(), q = (H - r.top) / (H + r.height); if (q > 0 && q < 1) { pull.style.setProperty("--py", (q - 0.5) * -10 + "%"); pull.style.setProperty("--st", 1 + ease(seg(q, 0.3, 0.62)) * 0.6); } }
  if (peek) { const r = peek.getBoundingClientRect(); if (r.top < H) peek.style.setProperty("--rot", (H - r.top) * 0.18 + "deg"); }
  if (!still) par.forEach((e) => { const r = e.parentNode.getBoundingClientRect(); e.style.translate = `0 ${((r.top + r.height / 2 - H / 2) * +e.dataset.speed).toFixed(1)}px`; });
  words.forEach((w) => w.classList.toggle("lit", w.getBoundingClientRect().top < H * 0.7));
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

/* hero ingredients follow the mouse a little */
const hero = $(".hero");
if (hero && matchMedia("(hover:hover)").matches && !still) hero.addEventListener("mousemove", (e) => { const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5; floats.forEach((f) => { const k = +f.dataset.k; f.style.setProperty("--mx", dx * k * 70 + "px"); f.style.setProperty("--my", dy * k * 70 + "px"); }); });

let storyRun = () => {};
if (story) {
  const pin = $(".story__pz", story), svg = $(".pzs", pin), L = (c) => $(".ly-" + c, svg), tps = $$(".tp", svg), steps = $$(".steps li", story);
  storyRun = () => {
    const r = story.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const p = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight))), o = seg(p, 0.8, 0.92);
    L("crust").style.transform = `scale(${0.45 + 0.55 * ease(seg(p, 0.02, 0.15))})`;
    L("crust").style.filter = `saturate(${0.35 + 0.65 * o}) brightness(${1.14 - 0.14 * o})`;
    L("sauce").style.transform = `scale(${ease(seg(p, 0.18, 0.34))})`;
    const c = ease(seg(p, 0.38, 0.52)); L("cheese").style.opacity = c; L("cheese").style.transform = `scale(${0.75 + 0.25 * c})`;
    L("cheese").style.filter = `saturate(${1 + o * 0.25}) brightness(${1 - o * 0.06})`;
    tps.forEach((t, i) => t.classList.toggle("in", p > 0.56 + 0.2 * (i / tps.length)));
    pin.style.setProperty("--oven", o); svg.style.rotate = p * 200 + "deg"; story.style.setProperty("--prog", p);
    const k = p < 0.16 ? 0 : p < 0.36 ? 1 : p < 0.54 ? 2 : p < 0.79 ? 3 : 4;
    steps.forEach((s, i) => { s.classList.toggle("on", i <= k); s.classList.toggle("cur", i === k); });
  };
}
onScroll();

/* ---- reveals ---- */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
$$("[data-r]").forEach((e) => io.observe(e));

/* ---- home: a pizza that keeps changing its toppings ---- */
const tease = $(".tease__pz");
if (tease) {
  const R = [["pepperoni", "olive"], ["chicken", "capsicum", "onion"], ["mushroom", "corn", "jalapeno"], ["fajita", "tomato", "basil"]], S = ["tomato", "bbq", "white", "hot"], chips = $$(".chips span"); let n = 0;
  const go = () => { const t = R[n % R.length]; tease.innerHTML = pizza({ tops: t, sauce: S[n % 4], seed: "t" + n }); $(".ly-tops", tease).classList.add("drop"); chips.forEach((c) => c.classList.toggle("on", t.includes(c.dataset.t))); n++; };
  go(); if (!still) setInterval(() => { if (!document.hidden && tease.getBoundingClientRect().top < innerHeight) go(); }, 2600);
}

/* ---- build your own ---- */
const bld = $(".bld");
if (bld) {
  const SZ = { S: [590, "Small, 7 inch", 0.74], M: [1090, "Medium, 10 inch", 0.87], L: [1490, "Large, 13 inch", 1] }, CR = { thin: 0, regular: 0, stuffed: 290 }, TP = 120, XC = 150, MAX = 6;
  const SN = { tomato: "Tomato", bbq: "BBQ", white: "Creamy white", hot: "Hot chilli" };
  const st = { size: "L", crust: "regular", sauce: "tomato", cheese: "regular", tops: [] };
  const box = $(".stage__pz"); box.innerHTML = pizza({ seed: "build" });
  const svg = $(".pzs", box), tops = $(".ly-tops", svg), tag = $(".ptag");
  const price = () => SZ[st.size][0] + CR[st.crust] + (st.cheese === "extra" ? XC : 0) + st.tops.length * TP;
  const taken = () => $$("[data-type]:not(.gone)", tops).flatMap((g) => JSON.parse(g.dataset.pos));
  function draw() {
    box.style.setProperty("--z", SZ[st.size][2]);
    $(".rim", svg).style.r = (st.crust === "thin" ? 92 : st.crust === "stuffed" ? 84 : 86) + "px";
    $(".stuff", svg).style.opacity = st.crust === "stuffed" ? 1 : 0;
    $(".ly-sauce path", svg).style.fill = SAUCE[st.sauce];
    $(".ly-xcheese", svg).style.opacity = st.cheese === "extra" ? 1 : 0;
    $$("[data-k]", bld).forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === "tops" ? st.tops.includes(b.dataset.v) : st[b.dataset.k] === b.dataset.v));
    $$(".js-total").forEach((e) => (e.textContent = rs(price()))); tag.classList.remove("tick"); void tag.offsetWidth; tag.classList.add("tick");
    $(".stage__lbl").textContent = `${SZ[st.size][1]}, ${st.crust} crust`;
    $(".js-count").textContent = `${st.tops.length} of ${MAX}`;
  }
  function toggle(t, btn) {
    if (st.tops.includes(t)) { st.tops = st.tops.filter((x) => x !== t); const g = $(`[data-type="${t}"]`, tops); g.classList.add("gone"); setTimeout(() => g.remove(), 400); return; }
    if (st.tops.length >= MAX) { if (btn) { btn.classList.remove("no"); void btn.offsetWidth; btn.classList.add("no"); } toast(`Up to ${MAX} toppings on one pizza`); return; }
    st.tops.push(t);
    const items = place([t], rng(t + Math.random()), 9, taken());
    tops.insertAdjacentHTML("beforeend", `<g class="drop" data-type="${t}" data-pos='${JSON.stringify(items.map((i) => [0, Math.round(i[1]), Math.round(i[2])]))}'>${topsSVG(items)}</g>`);
  }
  bld.addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]"); if (!b) return;
    if (b.dataset.k === "tops") toggle(b.dataset.v, b); else { st[b.dataset.k] = b.dataset.v; box.classList.remove("wob"); void box.offsetWidth; box.classList.add("wob"); }
    draw();
  });
  const clear = () => { st.tops.slice().forEach((t) => toggle(t)); };
  $(".js-reset").addEventListener("click", () => { clear(); Object.assign(st, { size: "L", crust: "regular", sauce: "tomato", cheese: "regular" }); draw(); });
  $(".js-surprise").addEventListener("click", () => {
    clear(); const pick = (a) => a[Math.floor(Math.random() * a.length)], all = $$('[data-k="tops"]', bld).map((b) => b.dataset.v).sort(() => Math.random() - 0.5);
    Object.assign(st, { size: pick(["M", "L"]), crust: pick(["thin", "regular", "stuffed"]), sauce: pick(Object.keys(SN)), cheese: pick(["regular", "extra"]) });
    draw(); all.slice(0, 3 + Math.floor(Math.random() * 2)).forEach((t, i) => setTimeout(() => { toggle(t); draw(); }, 350 + i * 260));
  });
  $(".js-addbuild").addEventListener("click", (e) => {
    const o = [SZ[st.size][1], st.crust + " crust", SN[st.sauce] + " sauce", st.cheese === "extra" ? "extra cheese" : "", st.tops.length ? st.tops.join(", ") : "cheese only"].filter(Boolean).join(", ");
    addItem({ k: "byo-" + o, n: "Your own pizza", o, p: price(), pz: { tops: st.tops.slice(), sauce: st.sauce, crust: st.crust, extra: st.cheese === "extra" } }, e.currentTarget);
  });
  draw();
}

/* ---- party calculator ---- */
const party = $(".party");
if (party) {
  const r = $("input", party), row = $(".pies"), PT = [["pepperoni"], ["chicken", "onion"], ["mushroom", "olive"], ["fajita", "capsicum"], ["tomato", "basil"]]; let ap = 3;
  const go = () => {
    const n = +r.value, z = Math.ceil((n * ap) / 8);
    r.style.setProperty("--f", ((n - +r.min) / (+r.max - +r.min)) * 100 + "%");
    $(".js-ppl").textContent = n + (n === 1 ? " person" : " people"); $(".js-need").textContent = z; $(".js-need-l").textContent = z === 1 ? "large pizza" : "large pizzas";
    const have = row.children.length;
    for (let i = have; i < z; i++) row.insertAdjacentHTML("beforeend", `<span class="pie" style="--i:${i - have}">${pizza({ tops: PT[i % PT.length], seed: "pie" + i })}</span>`);
    while (row.children.length > z) row.lastElementChild.remove();
  };
  r.addEventListener("input", go);
  $(".seg", party).addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { ap = +b.dataset.ap; press(e.currentTarget, b); go(); } });
  go();
}

/* ---- menu tabs follow the section you are reading ---- */
const tabs = $$(".tabs a");
if (tabs.length) {
  const spy = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) tabs.forEach((t) => t.classList.toggle("on", t.hash === "#" + e.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
  $$(".msec").forEach((s) => spy.observe(s));
}

/* ---- drag the photo strip ---- */
const strip = $(".strip");
if (strip) {
  let d = 0, sx, sl;
  strip.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; d = 1; sx = e.clientX; sl = strip.scrollLeft; });
  addEventListener("pointermove", (e) => { if (d) strip.scrollLeft = sl - (e.clientX - sx) * 1.4; });
  addEventListener("pointerup", () => (d = 0));
}
$$(".faq details").forEach((d) => d.addEventListener("toggle", () => d.open && $$(".faq details").forEach((o) => o !== d && (o.open = false))));
