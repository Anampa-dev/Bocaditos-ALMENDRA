(() => {
  "use strict";

  const D = window.ALMENDRA;
  const N = D.negocio;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const soles = (n) => "S/ " + n.toLocaleString("es-PE", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
  const waUrl = (texto) => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(texto)}`;
  const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normalizar = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const porId = new Map(D.productos.map((p) => [p.id, p]));
  const unidadesDe = (qty) => parseInt(qty, 10) || 0; // "25 uds" → 25, "Unidad" → 0
  const fotoDe = (p) => p.img
    ? { src: p.img, referencial: false }
    : { src: D.carpetaFotosReferenciales + p.id + ".webp", referencial: true };
  const movil = window.matchMedia("(max-width: 959px)");

  /* ---------- Datos del negocio en la página ---------- */
  $$("[data-wa]").forEach((a) => (a.href = waUrl(a.dataset.wa)));
  $$("[data-wa-visible]").forEach((el) => (el.textContent = N.whatsappVisible));
  $$("[data-ig]").forEach((a) => (a.href = `https://www.instagram.com/${N.instagramUsuario}`));
  $$("[data-ig-visible]").forEach((el) => (el.textContent = "@" + N.instagramUsuario));
  $$("[data-anticipacion]").forEach((el) => (el.textContent = N.anticipacionDias));
  $("#anio").textContent = new Date().getFullYear();

  $$("[data-foto]").forEach((fig) => {
    const f = D.fotos[fig.dataset.foto];
    if (!f) return fig.remove();
    const portada = fig.dataset.foto === "portada";
    fig.innerHTML = `<img src="${escapar(f.src)}" alt="${escapar(f.alt)}" width="1200" height="900" loading="${portada ? "eager" : "lazy"}" ${portada ? 'fetchpriority="high"' : ""} decoding="async">` +
      (f.referencial ? `<figcaption class="ref">Foto referencial</figcaption>` : "");
  });

  if (D.galeria.length) {
    $("#galeria").hidden = false;
    $("#galeria-grid").innerHTML = D.galeria
      .map((g) => `<figure><img src="${escapar(g.src)}" alt="${escapar(g.alt)}" loading="lazy" decoding="async"></figure>`)
      .join("");
  }

  /* ---------- Pedido (se guarda en el navegador) ---------- */
  const CLAVE = "almendra-pedido-v1";
  let pedido = {}; // { "id|indicePrecio": cantidad }
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || "{}");
    for (const [k, v] of Object.entries(guardado)) {
      const [id, i] = k.split("|");
      if (porId.get(id)?.precios[i] && v > 0) pedido[k] = Math.min(99, v | 0);
    }
  } catch { /* sin almacenamiento: el pedido vive solo en esta visita */ }
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch {} };

  const lineas = () => Object.entries(pedido).map(([k, cant]) => {
    const [id, i] = k.split("|");
    const p = porId.get(id);
    const [qty, precio] = p.precios[i];
    return { k, p, qty, precio, cant, subtotal: precio * cant };
  });
  const total = () => lineas().reduce((s, l) => s + l.subtotal, 0);
  const paquetes = () => Object.values(pedido).reduce((s, c) => s + c, 0);
  const bocaditos = () => lineas().reduce((s, l) => s + unidadesDe(l.qty) * l.cant, 0);

  function cambiar(k, delta) {
    const nuevo = Math.max(0, Math.min(99, (pedido[k] || 0) + delta));
    if (nuevo) pedido[k] = nuevo; else delete pedido[k];
    guardar();
    pintarPedido();
  }

  /* ---------- Carta: filtros, búsqueda y tarjetas ---------- */
  let categoria = "todas";
  let busqueda = "";
  const tabs = $("#tabs");
  const catalogo = $("#catalogo");

  tabs.innerHTML = [{ id: "todas", corto: "Todo" }, ...D.categorias]
    .map((c) => `<button type="button" class="tab" data-cat="${c.id}" aria-pressed="${c.id === categoria}">${escapar(c.corto || c.nombre)}</button>`)
    .join("");
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    categoria = b.dataset.cat;
    $$(".tab", tabs).forEach((t) => t.setAttribute("aria-pressed", String(t === b)));
    pintarCarta();
    const top = $("#carta").getBoundingClientRect().top + scrollY - $(".topbar").offsetHeight - 8;
    if (scrollY > top) scrollTo({ top, behavior: "smooth" });
  });

  let espera;
  $("#buscar").addEventListener("input", (e) => {
    clearTimeout(espera);
    espera = setTimeout(() => { busqueda = normalizar(e.target.value.trim()); pintarCarta(); }, 150);
  });

  function tarjeta(p) {
    const f = fotoDe(p);
    const botones = p.precios.map(([qty, precio], i) => {
      const k = `${p.id}|${i}`;
      const n = pedido[k] || 0;
      const u = unidadesDe(qty);
      const porUnidad = u > 1 ? `<small>${soles(Math.round((precio / u) * 100) / 100).replace(" ", "")} c/u</small>` : "";
      return `<li><button type="button" class="tier${n ? " is-on" : ""}" data-add="${k}" aria-label="Añadir ${escapar(p.nombre)}, ${escapar(qty)}, ${soles(precio)}">
          <span class="tier__qty">${escapar(qty)}</span><strong>${soles(precio)}</strong>${porUnidad}
          <span class="tier__n" ${n ? "" : "hidden"}>${n}</span>
        </button></li>`;
    }).join("");
    return `<article class="card">
      <div class="card__img"><img src="${escapar(f.src)}" alt="" width="720" height="540" loading="lazy" decoding="async">${f.referencial ? '<span class="ref">Foto referencial</span>' : ""}</div>
      <div class="card__body">
        <h3>${escapar(p.nombre)}</h3>
        ${p.detalle ? `<p class="card__detail">${escapar(p.detalle)}</p>` : ""}
        <ul class="tiers">${botones}</ul>
      </div>
    </article>`;
  }

  function pintarCarta() {
    const coincide = (p) => !busqueda || normalizar(`${p.nombre} ${p.detalle || ""} ${p.cat}`).includes(busqueda);
    // La búsqueda recorre toda la carta, no solo la pestaña activa.
    const cats = D.categorias.filter((c) => busqueda || categoria === "todas" || c.id === categoria);
    let n = 0;
    const html = cats.map((c) => {
      const items = D.productos.filter((p) => p.cat === c.id && coincide(p));
      n += items.length;
      if (!items.length) return "";
      return `<section class="group" aria-labelledby="g-${c.id}">
        <h3 class="group__title" id="g-${c.id}">${escapar(c.nombre)} <span>${items.length}</span></h3>
        <div class="grid">${items.map(tarjeta).join("")}</div>
      </section>`;
    }).join("");
    const q = $("#buscar").value.trim();
    catalogo.innerHTML = n ? html : `<div class="empty">
      <p><strong>No encontramos “${escapar(q)}” en la carta.</strong></p>
      <p>Igual pregúntanos: a veces lo preparamos a pedido.</p>
      <p class="empty__actions"><a class="btn btn--line" href="${waUrl(`Hola Almendra, ¿preparan ${q}?`)}" target="_blank" rel="noopener">Preguntar por WhatsApp</a>
      <button type="button" class="link" id="limpiar">Limpiar búsqueda</button></p></div>`;
    $("#resultados-estado").textContent = busqueda ? `${n} resultados` : "";
  }

  catalogo.addEventListener("click", (e) => {
    if (e.target.id === "limpiar") { $("#buscar").value = ""; busqueda = ""; pintarCarta(); $("#buscar").focus(); return; }
    const b = e.target.closest("[data-add]");
    if (!b) return;
    cambiar(b.dataset.add, 1);
    const [id, i] = b.dataset.add.split("|");
    const p = porId.get(id);
    avisar(`Añadido: ${p.nombre} · ${p.precios[i][0]}`);
    latido();
  });

  /* ---------- Panel del pedido ---------- */
  const panel = $("#pedido");
  const form = $("#pedido-form");
  let ultimoFoco = null;

  function abrir() {
    fechaInput.min = fechaMinima();
    if (!movil.matches) { $("#pedido-titulo").scrollIntoView({ block: "nearest" }); form.elements.nombre.focus(); return; }
    ultimoFoco = document.activeElement;
    panel.dataset.open = "true";
    document.documentElement.classList.add("lock");
    $(".order__close", panel).focus();
  }
  function cerrar() {
    if (panel.dataset.open !== "true") return;
    panel.dataset.open = "false";
    document.documentElement.classList.remove("lock");
    ultimoFoco?.focus();
  }
  $$("[data-abrir-pedido]").forEach((b) => b.addEventListener("click", abrir));
  $$("[data-cerrar-pedido]").forEach((b) => b.addEventListener("click", cerrar));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });
  movil.addEventListener("change", () => { if (!movil.matches) cerrar(); });

  function pintarPedido() {
    $$("[data-add]", catalogo).forEach((b) => {
      const n = pedido[b.dataset.add] || 0;
      const tag = $(".tier__n", b);
      tag.hidden = !n;
      tag.textContent = n;
      b.classList.toggle("is-on", n > 0);
    });
    const u = paquetes();
    const t = total();
    $("#orderbar").hidden = u === 0;
    document.body.classList.toggle("has-order", u > 0);
    $$("[data-count]").forEach((el) => { el.hidden = !u; el.textContent = u; });
    const b = bocaditos();
    $$("[data-count-label]").forEach((el) => (el.textContent = resumen(u, b)));
    $$("[data-total]").forEach((el) => (el.textContent = soles(t)));

    const ls = lineas();
    $("#pedido-lineas").innerHTML = ls.length
      ? ls.map((l) => `<li class="line">
          <img src="${escapar(fotoDe(l.p).src)}" alt="" width="56" height="56" loading="lazy">
          <div class="line__info"><strong>${escapar(l.p.nombre)}</strong><span>${escapar(l.qty)} · ${soles(l.precio)}</span></div>
          <div class="stepper" role="group" aria-label="Cantidad de ${escapar(l.p.nombre)}, ${escapar(l.qty)}">
            <button type="button" data-step="${l.k}" data-d="-1" aria-label="${l.cant === 1 ? "Quitar" : "Uno menos"}"><svg aria-hidden="true"><use href="#i-minus"/></svg></button>
            <output aria-live="polite">${l.cant}</output>
            <button type="button" data-step="${l.k}" data-d="1" aria-label="Uno más"><svg aria-hidden="true"><use href="#i-plus"/></svg></button>
          </div>
          <span class="line__sub">${soles(l.subtotal)}</span>
        </li>`).join("")
      : `<li class="lines__empty">Aún no añades nada. Toca una cantidad en la carta y aparecerá aquí.</li>`;
    $("#pedido-total").textContent = soles(t);
    $("#enviar-pedido").disabled = u === 0;
    $("#vaciar-pedido").hidden = u === 0;
  }

  function resumen(u, b) {
    if (!u) return "Tu pedido está vacío";
    const partes = u === 1 ? "1 producto" : `${u} productos`;
    return b ? `${partes} · ${b} unidades` : partes;
  }

  $("#pedido-lineas").addEventListener("click", (e) => {
    const b = e.target.closest("[data-step]");
    if (b) cambiar(b.dataset.step, Number(b.dataset.d));
  });

  const fechaInput = form.elements.fecha;
  function fechaMinima() {
    const d = new Date();
    d.setDate(d.getDate() + N.anticipacionDias);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  fechaInput.min = fechaMinima();

  form.addEventListener("change", (e) => {
    if (e.target.name === "tipo") {
      form.elements.lugar.placeholder = e.target.value === "estacion" ? "¿Qué estación?" : "Distrito y dirección";
    }
  });

  $("#vaciar-pedido").addEventListener("click", () => {
    if (!paquetes() || !confirm("¿Vaciar todo el pedido?")) return;
    pedido = {};
    guardar();
    pintarPedido();
  });

  $("#enviar-pedido").addEventListener("click", () => {
    const err = $("#pedido-error");
    const f = form.elements;
    const marcar = (campo, msg) => { campo.setAttribute("aria-invalid", "true"); campo.focus(); err.textContent = msg; };
    $$("[aria-invalid]", form).forEach((c) => c.removeAttribute("aria-invalid"));
    if (!paquetes()) return (err.textContent = "Añade al menos un producto desde la carta.");
    if (!f.nombre.value.trim()) return marcar(f.nombre, "Escribe tu nombre para saber a quién responder.");
    if (!f.fecha.value) return marcar(f.fecha, "Elige la fecha de entrega.");
    if (f.fecha.value < fechaMinima()) {
      return marcar(f.fecha, `Necesitamos al menos ${N.anticipacionDias} días de anticipación. Para algo más urgente, escríbenos directamente por WhatsApp.`);
    }
    err.textContent = "";

    const fecha = new Date(f.fecha.value + "T12:00:00").toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" });
    const lugar = f.lugar.value.trim();
    const entrega = f.tipo.value === "estacion"
      ? `Entrega: estación del tren${lugar ? ` (${lugar})` : ""}`
      : `Entrega: otra dirección${lugar ? ` — ${lugar}` : ""} (sé que tiene recargo)`;
    const texto = [
      "Hola Almendra, quiero hacer este pedido:",
      "",
      ...lineas().map((l) => `• ${l.cant} × ${l.p.nombre} (${l.qty}) — ${soles(l.subtotal)}`),
      "",
      `Total referencial: ${soles(total())}`,
      `Nombre: ${f.nombre.value.trim()}`,
      `Fecha de entrega: ${fecha}`,
      entrega,
      f.notas.value.trim() ? `Notas: ${f.notas.value.trim()}` : null,
      "",
      "(Enviado desde la carta web)",
    ].filter((x) => x !== null).join("\n");

    window.open(waUrl(texto), "_blank", "noopener");
  });

  /* ---------- Créditos de las fotos (se cargan al abrir) ---------- */
  $("#creditos").addEventListener("toggle", async (e) => {
    const ul = $("#creditos-lista");
    if (!e.target.open || ul.childElementCount) return;
    try {
      const c = await (await fetch("img/referencial/creditos.json")).json();
      const porAutor = new Map();
      for (const v of Object.values(c)) {
        const a = porAutor.get(v.perfil) || { autor: v.autor, fotos: new Set() };
        a.fotos.add(v.foto);
        porAutor.set(v.perfil, a);
      }
      ul.innerHTML = [...porAutor.entries()]
        .sort((x, y) => x[1].autor.localeCompare(y[1].autor, "es"))
        .map(([perfil, a]) => `<li><a href="${escapar(perfil)}" target="_blank" rel="noopener">${escapar(a.autor)}</a> (${[...a.fotos].map((u, i) => `<a href="${escapar(u)}" target="_blank" rel="noopener">foto ${i + 1}</a>`).join(", ")})</li>`)
        .join("");
    } catch {
      ul.innerHTML = "<li>No se pudieron cargar los créditos.</li>";
    }
  });

  /* ---------- Saltos a la carta (desde portada, categorías y datos) ---------- */
  const irALaCarta = () => {
    const top = $("#carta").getBoundingClientRect().top + scrollY - $(".topbar").offsetHeight - 8;
    scrollTo({ top, behavior: reducirMovimiento.matches ? "auto" : "smooth" });
  };
  function elegirCategoria(cat) {
    $("#buscar").value = ""; busqueda = "";
    categoria = cat;
    $$(".tab", tabs).forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.cat === cat)));
    pintarCarta();
    irALaCarta();
  }
  function buscarProducto(id) {
    const p = porId.get(id);
    $("#buscar").value = p.nombre;
    busqueda = normalizar(p.nombre);
    pintarCarta();
    irALaCarta();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-ir-producto], [data-ir-categoria]");
    if (!a) return;
    e.preventDefault();
    if (a.dataset.irProducto) buscarProducto(a.dataset.irProducto);
    else elegirCategoria(a.dataset.irCategoria);
  });
  const desde = (items) => Math.min(...items.flatMap((p) => p.precios.map(([, precio]) => precio)));

  /* ---------- Portada: diapositivas ---------- */
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
  const slider = $("#slider");
  const track = $("#slider-track");
  const slides = D.portada || [];
  track.innerHTML = slides.map((s, i) => {
    const p = s.producto && porId.get(s.producto);
    const titulo = s.titulo || p.nombre;
    const precio = p ? `desde ${soles(desde([p]))}` : `desde ${soles(desde(D.productos.filter((x) => x.cat === s.categoria)))}`;
    const destino = p ? `data-ir-producto="${p.id}"` : `data-ir-categoria="${s.categoria}"`;
    return `<li class="slide" aria-roledescription="diapositiva" aria-label="${i + 1} de ${slides.length}">
      <img src="${escapar(s.src)}" alt="${escapar(s.alt)}" width="1200" height="960" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">
      ${s.referencial ? '<span class="ref">Foto referencial</span>' : ""}
      <a class="slide__tag" href="#carta" ${destino}><span><strong>${escapar(titulo)}</strong><small>${precio}</small></span><svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </li>`;
  }).join("");
  $("#slider-dots").innerHTML = slides.map((_, i) => `<button type="button" class="slider__dot" data-ir="${i}" aria-label="Ver foto ${i + 1}"></button>`).join("");
  let actual = 0;
  const marcar = (i) => {
    actual = i;
    $$(".slide", track).forEach((s, j) => s.classList.toggle("is-active", j === i));
    $$(".slider__dot").forEach((d, j) => d.setAttribute("aria-current", String(j === i)));
  };
  const ir = (i) => {
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: track.clientWidth * n, behavior: reducirMovimiento.matches ? "auto" : "smooth" });
    marcar(n);
  };
  // Sincroniza el punto activo cuando se desliza con el dedo.
  const listaSlides = $$(".slide", track);
  const observador = new IntersectionObserver((entradas) => entradas.forEach((en) => {
    if (en.isIntersecting) marcar(listaSlides.indexOf(en.target));
  }), { root: track, threshold: 0.6 });
  listaSlides.forEach((s) => observador.observe(s));
  slider.addEventListener("click", (e) => {
    const b = e.target.closest("[data-slide], [data-ir]");
    if (!b) return;
    ir(b.dataset.ir !== undefined ? Number(b.dataset.ir) : actual + Number(b.dataset.slide));
    reiniciar();
  });
  // Avanza sola; se detiene al pasar el mouse, al enfocar con teclado o si se pidió menos movimiento.
  let tSlide, pausado = false;
  const reiniciar = () => {
    clearInterval(tSlide);
    if (!reducirMovimiento.matches && slides.length > 1) tSlide = setInterval(() => { if (!pausado && !document.hidden) ir(actual + 1); }, 5500);
  };
  ["pointerenter", "focusin"].forEach((ev) => slider.addEventListener(ev, () => (pausado = true)));
  ["pointerleave", "focusout"].forEach((ev) => slider.addEventListener(ev, () => (pausado = false)));
  marcar(0);
  reiniciar();

  /* ---------- Explora por categoría ---------- */
  $("#explora").innerHTML = D.categorias.map((c, i) => {
    const items = D.productos.filter((p) => p.cat === c.id);
    const foto = fotoDe(porId.get(c.foto));
    return `<article class="tile tile--${c.color}${i % 2 ? " tile--flip" : ""}">
      <p class="tile__big" aria-hidden="true">${escapar(c.corto)}</p>
      <div class="tile__media"><img src="${escapar(foto.src)}" alt="" width="720" height="540" loading="lazy" decoding="async">${foto.referencial ? '<span class="ref">Foto referencial</span>' : ""}</div>
      <div class="tile__card">
        <h3>${escapar(c.nombre)}</h3>
        <p>${escapar(c.descripcion || "")}</p>
        <p class="tile__meta">${items.length} opciones · desde <strong>${soles(desde(items))}</strong></p>
        <a class="btn btn--fresa" href="#carta" data-ir-categoria="${c.id}">Ver ${escapar(c.corto.toLowerCase())}</a>
      </div>
    </article>`;
  }).join("");

  /* ---------- ¿Sabías que…? ---------- */
  const datos = $("#datos");
  datos.innerHTML = (D.datosCuriosos || []).map((d, i) => {
    const p = porId.get(d.producto);
    const f = fotoDe(p);
    return `<li class="fact fact--${["fresa", "mostaza", "pistacho", "cacao"][i % 4]}">
      <div class="fact__img"><img src="${escapar(f.src)}" alt="" width="720" height="540" loading="lazy" decoding="async">${f.referencial ? '<span class="ref">Foto referencial</span>' : ""}</div>
      <div class="fact__body">
        <h3>${escapar(d.titulo)}</h3>
        <p>${escapar(d.texto)}</p>
        <a href="#carta" class="fact__link" data-ir-producto="${p.id}">Ver ${escapar(p.nombre)} en la carta <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
      </div>
    </li>`;
  }).join("");
  $$("[data-datos]").forEach((b) => b.addEventListener("click", () => {
    const paso = datos.querySelector(".fact")?.offsetWidth + 16 || 300;
    datos.scrollBy({ left: paso * Number(b.dataset.datos), behavior: reducirMovimiento.matches ? "auto" : "smooth" });
  }));

  /* ---------- Aviso breve y latido del contador ---------- */
  let tToast;
  function avisar(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(tToast);
    tToast = setTimeout(() => t.classList.remove("is-on"), 1800);
  }
  function latido() {
    $$(".cart-btn, .orderbar__btn").forEach((el) => {
      el.classList.remove("beat");
      void el.offsetWidth;
      el.classList.add("beat");
    });
  }

  pintarCarta();
  pintarPedido();
})();
