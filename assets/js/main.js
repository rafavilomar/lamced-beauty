/* LAMCED BEAUTY · site interactions */
(() => {
  "use strict";

  // ---------- Data ----------
  // Placeholder prices in Dominican pesos (RD$): replace with final pricing.
  const PRODUCTS = [
    { id: "skin", name: "Skin", type: "Base de maquillaje", cat: "rostro", price: 1650, img: "assets/img/p-skin.jpg",
      desc: "Cobertura natural y larga duración. 30 ml.", badge: "Favorito" },
    { id: "define", name: "Define", type: "Delineador", cat: "ojos", price: 1050, img: "assets/img/p-define.jpg",
      desc: "Alta precisión y trazo intenso. 2.5 ml." },
    { id: "sculpt", name: "Sculpt", type: "Contorno", cat: "rostro", price: 1395, img: "assets/img/p-sculpt.jpg",
      desc: "Define, realza y alisa. Dúo en polvo. 8 g." },
    { id: "kiss", name: "Kiss", type: "Pintalabios", cat: "labios", price: 1150, img: "assets/img/p-kiss.jpg",
      desc: "Color intenso e hidratante. 4 g.", badge: "Nuevos tonos" },
    { id: "lift", name: "Lift", type: "Rizador de pestañas", cat: "ojos", price: 1650, img: "assets/img/p-lift.jpg",
      desc: "Curvatura perfecta, acabado natural." },
  ];
  const KIT = { id: "kit", name: "Kit Esenciales", type: "Colección completa", price: 5500, img: "assets/img/box.jpg" };
  const CATALOG = Object.fromEntries([...PRODUCTS, KIT].map(p => [p.id, p]));

  // Vertical reels: videos/<slug>.mp4 with a poster frame in assets/img/posters/.
  const VIDEOS = [
    { slug: "01-lista-para-despegar", title: "Lista para despegar", duration: "15 s" },
    { slug: "03-mama-en-modo-turbo", title: "Mamá en modo turbo", duration: "15 s" },
    { slug: "04-mirada-en-60-segundos", title: "Mirada en 60 segundos", duration: "15 s" },
  ];
  const poster = v => `assets/img/posters/${v.slug}.jpg`;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const fmt = new Intl.NumberFormat("es-DO", { maximumFractionDigits: 0 });
  const money = n => `RD$${fmt.format(n)}`;

  // ---------- Products ----------
  const grid = $("#product-grid");
  grid.innerHTML = PRODUCTS.map(p => `
    <article class="card reveal" data-cat="${p.cat}">
      <div class="card__media">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
        <img src="${p.img}" alt="${p.name}, ${p.type.toLowerCase()} LAMCED BEAUTY" loading="lazy" />
      </div>
      <div class="card__body">
        <span class="card__name">${p.name}</span>
        <span class="card__type">${p.type}</span>
        <p class="card__desc">${p.desc}</p>
        <div class="card__foot">
          <span class="price">${money(p.price)}</span>
          <button class="btn btn--secondary" data-add="${p.id}">Agregar</button>
        </div>
      </div>
    </article>`).join("");

  $$(".chip").forEach(chip => chip.addEventListener("click", () => {
    $$(".chip").forEach(c => { c.classList.toggle("is-active", c === chip); c.setAttribute("aria-selected", c === chip); });
    const f = chip.dataset.filter;
    $$(".card", grid).forEach(card => { card.hidden = f !== "all" && card.dataset.cat !== f; });
  }));

  // ---------- Cart (persisted in localStorage) ----------
  const STORE_KEY = "lamced-cart";
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { cart = {}; }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch { /* storage unavailable */ } };

  const drawer = $(".drawer"), overlay = $(".overlay");
  const openCart = () => { drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); overlay.hidden = false; };
  const closeCart = () => { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); overlay.hidden = true; };

  function renderCart() {
    const ids = Object.keys(cart).filter(id => CATALOG[id]);
    const count = ids.reduce((n, id) => n + cart[id], 0);
    const total = ids.reduce((n, id) => n + cart[id] * CATALOG[id].price, 0);
    $(".cart-count").textContent = count;
    $(".cart-total").textContent = money(total);
    $(".drawer__items").innerHTML = ids.length ? ids.map(id => {
      const p = CATALOG[id];
      return `<li class="line">
        <img src="${p.img}" alt="" />
        <div><div class="line__name">${p.name}</div><small>${p.type}</small>
          <div class="qty">
            <button data-dec="${id}" aria-label="Quitar uno de ${p.name}">−</button>
            <span>${cart[id]}</span>
            <button data-inc="${id}" aria-label="Agregar uno de ${p.name}">+</button>
          </div></div>
        <span class="line__price">${money(p.price * cart[id])}</span>
      </li>`;
    }).join("") : `<li class="drawer__empty">Tu carrito está vacío.<br/>Descubre nuestros esenciales.</li>`;
  }

  const toastEl = $(".toast");
  let toastTimer;
  const toast = msg => {
    toastEl.textContent = msg; toastEl.classList.add("is-on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2200);
  };

  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    if (add) {
      const id = add.dataset.add;
      cart[id] = (cart[id] || 0) + 1;
      save(); renderCart();
      const c = $(".cart-count"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
      toast(`${CATALOG[id].name} se agregó a tu carrito`);
    }
    if (inc) { cart[inc.dataset.inc]++; save(); renderCart(); }
    if (dec) { const id = dec.dataset.dec; if (--cart[id] <= 0) delete cart[id]; save(); renderCart(); }
  });
  $(".cart-toggle").addEventListener("click", openCart);
  $(".drawer__close").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });
  $(".checkout").addEventListener("click", () =>
    toast(Object.keys(cart).length ? "Pronto podrás finalizar tu compra en línea ✦" : "Agrega un producto para continuar"));
  renderCart();

  // ---------- Videos ----------
  const vgrid = $("#video-grid");
  vgrid.innerHTML = VIDEOS.map((v, i) => `
    <button class="vcard reveal" data-video="${i}" aria-label="Ver video: ${v.title}">
      <img src="${poster(v)}" alt="" loading="lazy" />
      <span class="vcard__play"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></span>
      <span class="vcard__chip">${v.duration}</span>
      <span class="vcard__title">${v.title}</span>
    </button>`).join("");

  const modal = $("#video-modal");
  vgrid.addEventListener("click", e => {
    const card = e.target.closest("[data-video]");
    if (!card) return;
    const v = VIDEOS[+card.dataset.video];
    modal.setAttribute("aria-label", v.title);
    $(".modal__player", modal).innerHTML =
      `<video src="videos/${v.slug}.mp4" poster="${poster(v)}" controls playsinline autoplay></video>`;
    modal.showModal();
  });
  const closeModal = () => { $("video", modal)?.pause(); modal.close(); };
  $(".modal__close", modal).addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  modal.addEventListener("close", () => { $(".modal__player", modal).innerHTML = ""; });

  // ---------- Mobile menu ----------
  const nav = $("#nav"), toggle = $(".menu-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$("a", nav).forEach(a => a.addEventListener("click", () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", false); }));

  // ---------- Newsletter ----------
  const form = $(".newsletter__form"), msg = $(".form-msg");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const email = $("#email").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = "Escribe un correo válido, por favor."; return; }
    msg.textContent = "¡Gracias! Revisa tu correo para recibir tu 10% de descuento.";
    form.reset();
  });

  // ---------- Contact form (no backend yet: validates and confirms) ----------
  const cform = $(".contact__form"), cmsg = $(".contact__msg");
  cform.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(cform));
    if (!d.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()) || !d.message.trim()) {
      cmsg.textContent = "Completa tu nombre, un correo válido y tu mensaje, por favor.";
      return;
    }
    cmsg.textContent = `¡Gracias, ${d.name.trim().split(" ")[0]}! Te responderemos muy pronto.`;
    cform.reset();
  });

  // ---------- FAQ: open the item a link points to (e.g. #envios) ----------
  const openFromHash = () => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === "DETAILS") el.open = true;
  };
  window.addEventListener("hashchange", openFromHash);
  openFromHash();

  // ---------- Scroll reveal ----------
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));

  $("#year").textContent = new Date().getFullYear();
})();
