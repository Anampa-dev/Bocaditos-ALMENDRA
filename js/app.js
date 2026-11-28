(() => {
  "use strict";

  const D = window.ALMENDRA;
  const N = D.negocio;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const soles = (n) => "S/ " + n.toLocaleString("es-PE");
  const waUrl = (texto) => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(texto)}`;
  const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normalizar = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const porId = new Map(D.productos.map((p) => [p.id, p]));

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
    fig.innerHTML = `<img src="${escapar(f.src)}" alt="${escapar(f.alt)}" loading="${fig.dataset.foto === "portada" ? "eager" : "lazy"}" decoding="async">` +
      (f.referencial ? `<figcaption class="badge">Foto referencial</figcaption>` : "");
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
  const unidades = () => Object.values(pedido).reduce((s, c) => s + c, 0);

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

  tabs.innerHTML = [{ id: "todas", nombre: "Todo" }, ...D.categorias]
    .map((c) => `<button type="button" class="tab" data-cat="${c.id}" aria-pressed="${c.id === categoria}">${escapar(c.nombre)}</button>`)
    .join("");
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    categoria = b.dataset.cat;
    $$(".tab", tabs).forEach((t) => t.setAttribute("aria-pressed", String(t === b)));
    pintarCarta();
  });

  let espera;
  $("#buscar").addEventListener("input", (e) => {
    clearTimeout(espera);
    espera = setTimeout(() => { busqueda = normalizar(e.target.value.trim()); pintarCarta(); }, 150);
  });

  function tarjeta(p) {
    const foto = p.img
      ? `<div class="card__img"><img src="${escapar(p.img)}" alt="${escapar(p.nombre)}" loading="lazy" decoding="async">${p.referencial ? '<span class="badge">Foto referencial</span>' : ""}</div>`
      : "";
    const botones = p.precios.map(([qty, precio], i) => {
      const k = `${p.id}|${i}`;
      const n = pedido[k] || 0;
      return `<li><button type="button" class="tier" data-add="${k}" aria-label="Añadir ${escapar(p.nombre)}, ${escapar(qty)}, ${soles(precio)}">
          <span>${escapar(qty)}</span><strong>${soles(precio)}</strong><span class="tier__n" ${n ? "" : "hidden"}>×${n}</span>
        </button></li>`;
    }).join("");
    return `<article class="card">${foto}
      <h3>${escapar(p.nombre)}</h3>
      ${p.detalle ? `<p class="muted small">${escapar(p.detalle)}</p>` : ""}
      <ul class="tiers">${botones}</ul>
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
      return `<section class="group" aria-label="${escapar(c.nombre)}">
        <h3 class="group__title">${escapar(c.nombre)} <span>${items.length}</span></h3>
        <div class="grid">${items.map(tarjeta).join("")}</div>
      </section>`;
    }).join("");
    catalogo.innerHTML = n ? html : `<div class="empty"><p>No encontramos “${escapar($("#buscar").value)}” en la carta.</p>
      <p><a data-wa-vacio href="${waUrl(`Hola Almendra, ¿preparan ${$("#buscar").value}?`)}" target="_blank" rel="noopener">Pregúntanos por WhatsApp</a> o <button type="button" class="link" id="limpiar">limpia la búsqueda</button>.</p></div>`;
    $("#resultados-estado").textContent = busqueda ? `${n} resultados` : "";
  }

  catalogo.addEventListener("click", (e) => {
    if (e.target.id === "limpiar") { $("#buscar").value = ""; busqueda = ""; pintarCarta(); $("#buscar").focus(); return; }
    const b = e.target.closest("[data-add]");
    if (!b) return;
    cambiar(b.dataset.add, 1);
    const [id, i] = b.dataset.add.split("|");
    avisar(`Añadido: ${porId.get(id).nombre} (${porId.get(id).precios[i][0]})`);
  });

  /* ---------- Barra y panel del pedido ---------- */
  const dialogo = $("#pedido");
  const form = $("#pedido-form");

  function pintarPedido() {
    // contadores en las tarjetas
    $$("[data-add]", catalogo).forEach((b) => {
      const n = pedido[b.dataset.add] || 0;
      const tag = $(".tier__n", b);
      tag.hidden = !n;
      tag.textContent = "×" + n;
      b.classList.toggle("is-on", n > 0);
    });
    const u = unidades();
    $("#orderbar").hidden = u === 0;
    document.body.classList.toggle("has-order", u > 0);
    $("#orderbar-count").textContent = u === 1 ? "1 producto" : `${u} productos`;
    $("#orderbar-total").textContent = soles(total());

    const ls = lineas();
    $("#pedido-lineas").innerHTML = ls.length
      ? ls.map((l) => `<li class="line">
          <div><strong>${escapar(l.p.nombre)}</strong><span class="muted small">${escapar(l.qty)} · ${soles(l.precio)}</span></div>
          <div class="stepper" role="group" aria-label="Cantidad de ${escapar(l.p.nombre)}, ${escapar(l.qty)}">
            <button type="button" data-step="${l.k}" data-d="-1" aria-label="Quitar uno">−</button>
            <output aria-live="polite">${l.cant}</output>
            <button type="button" data-step="${l.k}" data-d="1" aria-label="Añadir uno">+</button>
          </div>
          <span class="line__sub">${soles(l.subtotal)}</span>
        </li>`).join("")
      : `<li class="muted">Tu pedido está vacío. Añade productos desde la carta.</li>`;
    $("#pedido-total").textContent = soles(total());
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

  $("#abrir-pedido").addEventListener("click", () => {
    fechaInput.min = fechaMinima();
    $("#pedido-error").textContent = "";
    dialogo.showModal();
  });
  dialogo.addEventListener("click", (e) => { if (e.target === dialogo) dialogo.close(); });

  $("#vaciar-pedido").addEventListener("click", () => {
    if (!unidades() || !confirm("¿Vaciar todo el pedido?")) return;
    pedido = {};
    guardar();
    pintarPedido();
    dialogo.close();
  });

  $("#enviar-pedido").addEventListener("click", () => {
    const err = $("#pedido-error");
    const f = form.elements;
    if (!unidades()) return (err.textContent = "Añade al menos un producto.");
    if (!f.nombre.value.trim()) { f.nombre.focus(); return (err.textContent = "Escribe tu nombre."); }
    if (!f.fecha.value) { f.fecha.focus(); return (err.textContent = "Elige la fecha de entrega."); }
    if (f.fecha.value < fechaMinima()) {
      f.fecha.focus();
      return (err.textContent = `Necesitamos al menos ${N.anticipacionDias} días de anticipación. Para algo más urgente, escríbenos directamente.`);
    }
    err.textContent = "";

    const fecha = new Date(f.fecha.value + "T12:00:00").toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" });
    const texto = [
      "Hola Almendra, quiero hacer este pedido:",
      "",
      ...lineas().map((l) => `• ${l.cant} × ${l.p.nombre} (${l.qty}) — ${soles(l.subtotal)}`),
      "",
      `Total referencial: ${soles(total())}`,
      `Nombre: ${f.nombre.value.trim()}`,
      `Fecha de entrega: ${fecha}`,
      f.entrega.value.trim() ? `Entrega: ${f.entrega.value.trim()}` : null,
      f.notas.value.trim() ? `Notas: ${f.notas.value.trim()}` : null,
      "",
      "(Enviado desde la carta web)",
    ].filter((x) => x !== null).join("\n");

    window.open(waUrl(texto), "_blank", "noopener");
  });

  /* ---------- Aviso breve ---------- */
  let tToast;
  function avisar(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(tToast);
    tToast = setTimeout(() => t.classList.remove("is-on"), 1800);
  }

  pintarCarta();
  pintarPedido();
})();
