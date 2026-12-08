const $ = s => document.querySelector(s), WA = "919911077008";
const rs = n => "₹" + n.toLocaleString("en-IN");
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2200); };
const openWA = msg => window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
// Broken image fallback
document.addEventListener("error", e => { if (e.target.tagName === "IMG") e.target.classList.add("noimg"); }, true);

/* Header, nav, progress */
window.addEventListener("scroll", () => {
  $("#header").classList.toggle("solid", scrollY > 40);
  $("#progress").style.width = scrollY / (document.body.scrollHeight - innerHeight) * 100 + "%";
}, { passive: true });
$("#burger").onclick = () => { const o = $("#nav").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); };
$("#nav").onclick = () => $("#nav").classList.remove("open");

/* Reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* Menu */
let cat = "all", q = "";
$("#filters").innerHTML = CATS.map(([k, v]) => `<button role="tab" data-cat="${k}" aria-selected="${k === "all"}">${v}</button>`).join("");
function render() {
  const items = PRODUCTS.filter(p => (cat === "all" || p.cat === cat || (cat === "cakes" && ["chocolate", "fruit"].includes(p.cat))) &&
    (p.name + p.desc).toLowerCase().includes(q));
  $("#grid").innerHTML = items.map(p => `
    <article class="card">
      <button class="card-img" data-view="${p.id}" aria-label="View ${p.name}"><img src="${p.img}" alt="${p.name}" loading="lazy"></button>
      <div class="card-body"><h3>${p.name}</h3><p>${p.desc}</p>
      <div class="card-foot">${p.price ? `<span class="price">${rs(p.price)}${p.weight ? ` <small>${p.weight}</small>` : ""}</span><button class="add" data-add="${p.id}">Add</button>`
        : `<span class="tbc">To be confirmed</span><button class="add" data-ask="${p.id}">Ask</button>`}</div></div>
    </article>`).join("");
  $("#empty").hidden = items.length > 0;
}
function setCat(c) { cat = c; document.querySelectorAll("#filters button").forEach(b => b.setAttribute("aria-selected", b.dataset.cat === c)); render(); }
$("#filters").onclick = e => e.target.dataset.cat && setCat(e.target.dataset.cat);
$("#search").oninput = e => { q = e.target.value.toLowerCase().trim(); render(); };
$("#clear").onclick = () => { q = ""; $("#search").value = ""; setCat("all"); };
document.querySelectorAll("[data-go]").forEach(a => a.addEventListener("click", () => setCat(a.dataset.go)));
render();

/* Cart (localStorage) */
let cart = JSON.parse(localStorage.getItem("elmontes-cart") || "{}");
const find = id => PRODUCTS.find(p => p.id === id);
function saveCart() {
  try { localStorage.setItem("elmontes-cart", JSON.stringify(cart)); } catch (e) {}
  const ids = Object.keys(cart), count = ids.reduce((s, i) => s + cart[i], 0);
  const c = $("#cartCount"); c.textContent = count; c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  $("#cartList").innerHTML = ids.length ? ids.map(i => { const p = find(i); return `
    <li><img src="${p.img}" alt=""><div><b>${p.name}</b><small>${rs(p.price)} each</small>
    <span class="qty"><button data-q="${i}" data-d="-1" aria-label="Decrease">−</button>${cart[i]}<button data-q="${i}" data-d="1" aria-label="Increase">+</button></span></div>
    <div class="li-end">${rs(p.price * cart[i])}<button class="link" data-rm="${i}">Remove</button></div></li>`; }).join("")
    : `<li class="empty-cart">Your order is empty. Add a cake from the menu to start.</li>`;
  $("#subtotal").textContent = rs(ids.reduce((s, i) => s + find(i).price * cart[i], 0));
  $("#checkout").disabled = !ids.length;
}
function add(id, n = 1) { cart[id] = (cart[id] || 0) + n; saveCart(); toast(`${find(id).name} added to your order`); }
const drawer = o => { $("#drawer").classList.toggle("open", o); $("#scrim").classList.toggle("on", o); $("#drawer").setAttribute("aria-hidden", !o); };
$("#cartOpen").onclick = () => drawer(true);
$("#cartClose").onclick = $("#scrim").onclick = $("#keepShopping").onclick = () => drawer(false);
$("#cartList").onclick = e => {
  const { q: id, d, rm } = e.target.dataset;
  if (id) { cart[id] += +d; if (cart[id] < 1) delete cart[id]; }
  if (rm) delete cart[rm];
  if (id || rm) saveCart();
};
$("#checkout").onclick = () => {
  const ids = Object.keys(cart);
  const lines = ids.map(i => `• ${find(i).name} × ${cart[i]} (${rs(find(i).price)} each)`).join("\n");
  openWA(`Hello Elmontes! I would like to enquire about the following items:\n\n${lines}\n\nIndicative subtotal: ${$("#subtotal").textContent}\n\nPlease confirm availability, final price and ordering details.`);
};
saveCart();

/* Product modal */
const modal = $("#modal");
document.addEventListener("click", e => {
  const t = e.target.closest("[data-view],[data-add],[data-ask]"); if (!t) return;
  if (t.dataset.add) add(t.dataset.add);
  if (t.dataset.ask) openWA(`Hello Elmontes! Is ${find(t.dataset.ask).name} available? Could you share the price?`);
  if (t.dataset.view) {
    const p = find(t.dataset.view);
    modal.innerHTML = `<button class="x" aria-label="Close">✕</button><img src="${p.img}" alt="${p.name}"><div><h2>${p.name}</h2><p>${p.desc}</p>
      ${p.price ? `<p class="price">${rs(p.price)} ${p.weight ? `<small>${p.weight}</small>` : ""}</p><p class="tiny">Vegetarian as listed online. Price from the Swiggy listing; please confirm.</p>
      <div class="qty big"><button data-m="-1" aria-label="Decrease">−</button><span id="mq">1</span><button data-m="1" aria-label="Increase">+</button></div>
      <button class="btn" id="mAdd">Add to order</button>` : `<p class="tbc">Price and availability to be confirmed by the bakery.</p><button class="btn" data-ask="${p.id}">Ask on WhatsApp</button>`}</div>`;
    modal.showModal();
    let n = 1;
    modal.onclick = ev => {
      if (ev.target === modal || ev.target.classList.contains("x")) modal.close();
      if (ev.target.dataset.m) { n = Math.max(1, n + +ev.target.dataset.m); $("#mq").textContent = n; }
      if (ev.target.id === "mAdd") { add(p.id, n); modal.close(); }
    };
  }
});

/* Gallery + lightbox */
$("#masonry").innerHTML = GALLERY.map((s, i) => `<button data-i="${i}"><img src="${s.replace("w=700", "w=600")}" alt="Bakery and café photo ${i + 1}" loading="lazy"></button>`).join("");
const lb = $("#lightbox"); let gi = 0;
const show = i => { gi = (i + GALLERY.length) % GALLERY.length; lb.querySelector("img").src = GALLERY[gi].replace("w=700", "w=1400"); };
$("#masonry").onclick = e => { const b = e.target.closest("button"); if (b) { show(+b.dataset.i); lb.showModal(); } };
lb.onclick = e => { const a = e.target.dataset.lb; if (a === "x" || e.target === lb) lb.close(); else if (a) show(gi + +a); };
lb.onkeydown = e => { if (e.key === "ArrowRight") show(gi + 1); if (e.key === "ArrowLeft") show(gi - 1); };
let tx = 0; lb.ontouchstart = e => tx = e.touches[0].clientX;
lb.ontouchend = e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(gi + (d < 0 ? 1 : -1)); };

/* Custom cake form */
const form = $("#cakeForm");
form.querySelector("[name=date]").min = new Date().toISOString().split("T")[0];
form.onsubmit = e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form)); let err = "";
  form.querySelectorAll("[required]").forEach(i => i.classList.toggle("bad", !i.value.trim()));
  if ([...form.querySelectorAll("[required]")].some(i => !i.value.trim())) err = "Fill in the highlighted fields.";
  else if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").slice(-10))) { err = "Enter a valid 10-digit mobile number."; form.phone.classList.add("bad"); }
  $("#formErr").textContent = err; if (err) return;
  openWA(`Hello Elmontes! Custom cake enquiry:\nName: ${f.name}\nPhone: ${f.phone}\nOccasion: ${f.occasion}\nFlavour: ${f.flavour || "Open to suggestions"}\nWeight: ${f.weight}\nDate needed: ${f.date}\n${f.mode}\nNotes: ${f.msg || "None"}\n\nPlease let me know if this is possible and the price.`);
  toast("Enquiry opened in WhatsApp. The bakery will confirm.");
};

$("#copyAddr").onclick = () => navigator.clipboard.writeText($("address").textContent).then(() => toast("Address copied"));

/* Journal: turn pages as the visitor scrolls through the section */
const book = $("#book"), leaves = [...book.querySelectorAll(".leaf")], N = leaves.length;
function turnPages() {
  const r = $("#journal").getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  leaves.forEach((leaf, i) => {
    const flipped = p > (i + 0.6) / (N + 0.8);
    leaf.classList.toggle("flip", flipped);
    leaf.style.zIndex = flipped ? i + 1 : N - i + 1;
  });
  book.classList.toggle("closed", !leaves[0].classList.contains("flip"));
}
window.addEventListener("scroll", turnPages, { passive: true });
turnPages();
