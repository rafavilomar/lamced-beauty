/* LAMCED BEAUTY · site interactions */
(() => {
  "use strict";

  // ---------- Data ----------
  // Placeholder prices in Dominican pesos (RD$): replace with final pricing.
  const PRODUCTS = [
    { id: "skin", name: "Skin", type: "Base de maquillaje", cat: "rostro", price: 1650, img: "assets/img/p-skin.jpg",
      desc: "Cobertura natural y larga duración. 30 ml.", badge: "Favorito" },
    { id: "define", name: "Define", type: "Delineador", cat: "ojos", price: 1050, img: "assets/img/p-define.jpg",
      desc: "Alta precisión y larga duración. 2.5 ml." },
    { id: "sculpt", name: "Sculpt", type: "Contorno", cat: "rostro", price: 1395, img: "assets/img/p-sculpt.jpg",
      desc: "Define, realza y alisa. Dúo en polvo. 8 g." },
    { id: "kiss", name: "Kiss", type: "Pintalabios", cat: "labios", price: 1150, img: "assets/img/p-kiss.jpg",
      desc: "Color intenso e hidratante. 4 g.", badge: "Nuevos tonos" },
    { id: "lift", name: "Lift", type: "Rizador de pestañas", cat: "ojos", price: 1650, img: "assets/img/p-lift.jpg",
      desc: "Curvatura perfecta, acabado natural." },
    { id: "rubor", name: "Rubor", type: "Rubor compacto", cat: "rostro", price: 1250, img: "assets/img/p-rubor.jpg",
      desc: "Color natural, efecto saludable. 8 g.", badge: "Nuevo" },
  ];
  const KIT = { id: "kit", name: "Kit Esenciales", type: "Colección completa", price: 5500, img: "assets/img/box.jpg" };
  const CATALOG = Object.fromEntries([...PRODUCTS, KIT].map(p => [p.id, p]));

  // Vertical reels: videos/<slug>.mp4 with a poster frame in assets/img/posters/.
  const VIDEOS = [
    { slug: "01-lista-para-despegar", title: "Lista para despegar", duration: "15 s" },
    { slug: "03-mama-en-modo-turbo", title: "Mamá en modo turbo", duration: "15 s" },
    { slug: "04-mirada-en-60-segundos", title: "Mirada en 60 segundos", duration: "15 s" },
    { slug: "05-tu-rutina-esencial", title: "Tu rutina esencial", duration: "30 s" },
    { slug: "06-me-quede-dormida", title: "Me quedé dormida", duration: "20 s" },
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
        ${p.img ? `<img src="${p.img}" alt="${p.name}, ${p.type.toLowerCase()} LAMCED BEAUTY" loading="lazy" />`
                : `<span class="card__ph" role="img" aria-label="${p.name}, ${p.type.toLowerCase()} LAMCED BEAUTY">${p.name}</span>`}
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
        ${p.img ? `<img src="${p.img}" alt="" />` : `<span class="line__ph" aria-hidden="true">${p.name[0]}</span>`}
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
  renderCart();

  // ---------- Form validation ----------
  // Rules per field name: each returns an error message ("" = valid). Messages are shown under the field,
  // checked on blur and live once a field has shown an error; on submit the first invalid field gets focus.
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const digits = v => v.replace(/\D/g, "");
  const RULES = {
    name: [
      v => v ? "" : "Escribe tu nombre.",
      v => v.length >= 2 ? "" : "Tu nombre debe tener al menos 2 letras.",
      v => /^[\p{L}\s'.-]+$/u.test(v) ? "" : "Usa solo letras en tu nombre.",
    ],
    email: [
      v => v ? "" : "Escribe tu correo electrónico.",
      v => EMAIL.test(v) ? "" : "Revisa tu correo. Debe tener el formato nombre@correo.com.",
    ],
    phone: [
      v => v ? "" : "Escribe tu teléfono o WhatsApp.",
      v => /^1?(809|829|849)\d{7}$/.test(digits(v)) ? "" : "Escribe un número dominicano de 10 dígitos, por ejemplo 809-555-0123.",
    ],
    address: [
      v => v ? "" : "Escribe tu dirección de entrega.",
      v => v.length >= 6 ? "" : "Incluye la calle y el número para que podamos encontrarte.",
    ],
    city: [v => v ? "" : "Escribe tu ciudad o sector."],
    message: [
      v => v ? "" : "Escribe tu mensaje.",
      v => v.length >= 10 ? "" : "Cuéntanos un poco más (mínimo 10 caracteres).",
    ],
  };
  // On blur, tidy values into a standard format.
  const FORMAT = {
    phone: v => { const d = digits(v).replace(/^1(?=\d{10}$)/, ""); return d.length === 10 ? `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}` : v; },
    name: v => v.replace(/\s+/g, " "),
  };
  let errSeq = 0;
  const errorFor = input => {
    let el = input.errorEl;
    if (!el) {
      el = document.createElement("span");
      el.className = "field-error"; el.id = `err-${++errSeq}`;
      (input.closest("label") || input).after(el);
      input.errorEl = el;
    }
    return el;
  };
  const checkField = input => {
    const rules = RULES[input.name];
    if (!rules) return true;
    const value = input.value.trim();
    const message = rules.map(r => r(value)).find(Boolean) || "";
    const el = errorFor(input);
    el.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (message) input.setAttribute("aria-describedby", el.id); else input.removeAttribute("aria-describedby");
    input.closest("label")?.classList.toggle("is-invalid", !!message);
    return !message;
  };
  const fieldsOf = form => [...form.querySelectorAll("input, textarea")].filter(i => RULES[i.name]);
  // Wires live validation; onValid(data) runs on a valid submit. `status` shows the form-level summary.
  const validate = (form, status, onValid) => {
    form.addEventListener("focusout", e => {
      const i = e.target;
      if (!RULES[i.name]) return;
      if (FORMAT[i.name] && i.value.trim()) i.value = FORMAT[i.name](i.value.trim());
      if (i.value.trim() || i.dataset.touched) checkField(i);   // don't scold an empty field the user just tabbed past
      i.dataset.touched = "1";
    });
    form.addEventListener("input", e => {
      if (e.target.getAttribute("aria-invalid") === "true") checkField(e.target);
      if (status && !fieldsOf(form).some(i => i.getAttribute("aria-invalid") === "true")) status.textContent = "";
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const fields = fieldsOf(form);
      const bad = fields.filter(i => { i.dataset.touched = "1"; return !checkField(i); });
      if (bad.length) {
        if (status) status.textContent = bad.length === 1 ? "Revisa el campo marcado." : `Revisa los ${bad.length} campos marcados.`;
        bad[0].focus();
        return;
      }
      if (status) status.textContent = "";
      onValid(Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, typeof v === "string" ? v.trim() : v])));
    });
  };
  const resetValidation = form => fieldsOf(form).forEach(i => {
    delete i.dataset.touched; i.removeAttribute("aria-invalid"); i.removeAttribute("aria-describedby");
    i.closest("label")?.classList.remove("is-invalid");
    if (i.errorEl) i.errorEl.textContent = "";
  });

  // ---------- Simulated sending (no backend yet): short "sending" state, then success ----------
  const fakeSend = (btn, label = "Enviando…") => new Promise(resolve => {
    const text = btn.textContent;
    btn.disabled = true; btn.classList.add("is-busy"); btn.textContent = label;
    setTimeout(() => { btn.disabled = false; btn.classList.remove("is-busy"); btn.textContent = text; resolve(); }, 1100);
  });
  const CHECK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

  // ---------- Checkout (simulated: collects delivery info and a payment method, never card numbers) ----------
  const checkoutEl = $(".drawer__checkout");
  const cartView = on => { $(".drawer__items").hidden = !on; $(".drawer__foot").hidden = !on; checkoutEl.hidden = on; };
  const subtotal = () => Object.entries(cart).reduce((n, [id, q]) => n + CATALOG[id].price * q, 0);
  const FREE_SHIPPING = 3000;

  const showCheckout = () => {
    const total = subtotal();
    $(".drawer__head h3").textContent = "Finalizar compra";
    checkoutEl.innerHTML = `
      <form class="checkout__form" novalidate aria-label="Datos de entrega y pago">
        <button type="button" class="checkout__back">← Volver al carrito</button>
        <p class="form-note">Todos los datos de entrega son obligatorios.</p>
        <fieldset>
          <legend>Datos de entrega</legend>
          <label><span class="lbl">Nombre completo</span><input name="name" autocomplete="name" maxlength="60" enterkeyhint="next" required /></label>
          <label><span class="lbl">Teléfono / WhatsApp</span><input name="phone" type="tel" autocomplete="tel-national" inputmode="tel" maxlength="16" placeholder="809-555-0123" enterkeyhint="next" required /></label>
          <label><span class="lbl">Correo electrónico</span><input name="email" type="email" autocomplete="email" inputmode="email" maxlength="100" placeholder="nombre@correo.com" enterkeyhint="next" required /></label>
          <label><span class="lbl">Dirección</span><input name="address" autocomplete="street-address" maxlength="120" placeholder="Calle, número, edificio o apto." enterkeyhint="next" required /></label>
          <label><span class="lbl">Ciudad o sector</span><input name="city" autocomplete="address-level2" maxlength="60" enterkeyhint="done" required /></label>
        </fieldset>
        <fieldset>
          <legend>Método de pago</legend>
          <label class="pay"><input type="radio" name="pay" value="Tarjeta de crédito o débito" checked /><span><strong>Tarjeta de crédito o débito</strong><small>Te enviamos un enlace de pago seguro.</small></span></label>
          <label class="pay"><input type="radio" name="pay" value="Transferencia bancaria" /><span><strong>Transferencia bancaria</strong><small>Te enviamos los datos de la cuenta.</small></span></label>
          <label class="pay"><input type="radio" name="pay" value="Pago contra entrega" /><span><strong>Pago contra entrega</strong><small>Disponible en zonas seleccionadas.</small></span></label>
        </fieldset>
        <div class="checkout__sum">
          <div><span>Subtotal</span><span>${money(total)}</span></div>
          <div><span>Envío</span><span>${total >= FREE_SHIPPING ? "Gratis" : "Según tu zona"}</span></div>
          <div class="checkout__total"><span>Total</span><strong>${money(total)}</strong></div>
        </div>
        <p class="form-msg checkout__msg" role="status" aria-live="polite"></p>
        <button class="btn btn--primary btn--block" type="submit">Confirmar pedido</button>
      </form>`;
    cartView(false);
    const f = $(".checkout__form", checkoutEl);
    validate(f, $(".checkout__msg", f), async d => {
      const total = subtotal();
      await fakeSend($("[type=submit]", f), "Procesando…");
      for (const id in cart) delete cart[id];
      save(); renderCart();
      showConfirmation(d, total);
    });
    $("input", checkoutEl).focus();
  };

  const showConfirmation = (d, total) => {
    const order = "LB-" + String(Date.now()).slice(-6);
    $(".drawer__head h3").textContent = "¡Pedido confirmado!";
    checkoutEl.innerHTML = `
      <div class="done" role="status">
        <span class="done__icon">${CHECK}</span>
        <h3>¡Gracias, ${d.name.split(" ")[0]}!</h3>
        <p>Recibimos tu pedido <strong>#${order}</strong> por <strong>${money(total)}</strong>.</p>
        <p>Te escribiremos al <strong>${d.phone}</strong> y a <strong>${d.email}</strong> para confirmar la entrega en ${d.city}
          ${d.pay === "Pago contra entrega" ? "y coordinar el pago contra entrega." : `y enviarte los datos para pagar por ${d.pay.toLowerCase()}.`}</p>
        <button type="button" class="btn btn--primary btn--block done__continue">Seguir comprando</button>
      </div>`;
  };

  $(".checkout").addEventListener("click", () => {
    if (!Object.keys(cart).length) return toast("Agrega un producto para continuar");
    showCheckout();
  });
  checkoutEl.addEventListener("click", e => {
    if (e.target.closest(".checkout__back")) { cartView(true); $(".drawer__head h3").textContent = "Tu carrito"; }
    if (e.target.closest(".done__continue")) closeCart();
  });
  // closing the drawer always returns it to the cart view
  drawer.addEventListener("transitionend", () => {
    if (!drawer.classList.contains("is-open") && !checkoutEl.hidden) {
      cartView(true); $(".drawer__head h3").textContent = "Tu carrito"; checkoutEl.innerHTML = "";
    }
  });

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

  // ---------- Newsletter (simulated) ----------
  const form = $(".newsletter__form"), msg = $(".newsletter .form-msg"), ok = $(".newsletter__ok");
  $("#email").errorEl = msg;                 // the line under the form shows the field's error
  form.addEventListener("input", () => { ok.hidden = true; });
  validate(form, null, async d => {
    await fakeSend($("[type=submit]", form));
    form.reset(); resetValidation(form);
    ok.innerHTML = `${CHECK}<span>¡Bienvenida a la comunidad LAMCED! Enviamos tu código de 10% de descuento a <strong>${d.email}</strong>.</span>`;
    ok.hidden = false;
  });

  // ---------- Contact form (simulated) ----------
  const cform = $(".contact__form"), cmsg = $(".contact__msg");
  const counter = $(".counter", cform), textarea = $("textarea", cform);
  const count = () => { counter.textContent = `${textarea.value.length} / ${textarea.maxLength}`; };
  textarea.addEventListener("input", count);
  validate(cform, cmsg, async d => {
    await fakeSend($("[type=submit]", cform));
    cform.classList.add("is-sent");
    cform.insertAdjacentHTML("beforeend", `
      <div class="sent" role="status">
        <span class="done__icon">${CHECK}</span>
        <h3>¡Mensaje enviado!</h3>
        <p>Gracias, ${d.name.split(" ")[0]}. Te responderemos a <strong>${d.email}</strong> en menos de 24 horas.</p>
        <button type="button" class="btn btn--ghost sent__again">Enviar otro mensaje</button>
      </div>`);
  });
  cform.addEventListener("click", e => {
    if (!e.target.closest(".sent__again")) return;
    $(".sent", cform).remove(); cform.classList.remove("is-sent"); cform.reset(); resetValidation(cform); count();
    $("input", cform).focus();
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
