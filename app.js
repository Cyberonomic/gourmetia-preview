(function () {
  var C = window.CATALOG;
  var L = window.LEGAL_TEXTS;
  if (!C || !C.products) {
    document.getElementById("contenido").textContent = "No se cargó el listado.";
    return;
  }
  if (!L || !L.privacidad) {
    document.getElementById("contenido").textContent = "No se cargaron los textos legales.";
    return;
  }
  var SAMPLES = [
    { sku: "MUESTRA-Q1", name: "Queso manchego curado", price: "186", category: "Quesos", group: "quesos", leaf: "Quesos", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/04-quesos.jpg", sample: true },
    { sku: "MUESTRA-Q2", name: "Selección de quesos maduros", price: "248", category: "Quesos", group: "quesos", leaf: "Quesos", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/04-quesos.jpg", sample: true },
    { sku: "MUESTRA-Q3", name: "Tabla de quesos para compartir", price: "320", category: "Quesos", group: "quesos", leaf: "Quesos", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/09-tablas.jpg", sample: true },
    { sku: "MUESTRA-Q4", name: "Queso de importación", price: "215", category: "Quesos", group: "quesos", leaf: "Quesos", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/04-quesos.jpg", sample: true },
    { sku: "MUESTRA-C1", name: "Jamón serrano al corte", price: "168", category: "Charcutería", group: "charcuteria", leaf: "Charcutería", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/05-charcuteria.jpg", sample: true },
    { sku: "MUESTRA-C2", name: "Surtido de embutidos", price: "194", category: "Charcutería", group: "charcuteria", leaf: "Charcutería", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/05-charcuteria.jpg", sample: true },
    { sku: "MUESTRA-C3", name: "Tabla de charcutería", price: "340", category: "Charcutería", group: "charcuteria", leaf: "Charcutería", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/09-tablas.jpg", sample: true },
    { sku: "MUESTRA-C4", name: "Jamón serrano para llevar", price: "210", category: "Charcutería", group: "charcuteria", leaf: "Charcutería", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/05-charcuteria.jpg", sample: true },
    { sku: "MUESTRA-L1", name: "Conservas finas de la casa", price: "128", category: "Latería", group: "lateria", leaf: "Latería", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/06-lateria.jpg", sample: true },
    { sku: "MUESTRA-L2", name: "Selección de delicatesen", price: "156", category: "Latería", group: "lateria", leaf: "Latería", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/06-lateria.jpg", sample: true },
    { sku: "MUESTRA-L3", name: "Latería gourmet para regalo", price: "240", category: "Latería", group: "lateria", leaf: "Latería", description: "Muestra de la vista previa. El precio y la pieza se confirman en tienda.", image: "assets/v2/06-lateria.jpg", sample: true }
  ];
  C.products = C.products.concat(SAMPLES);

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cart = [];
  var GROUPS = [
    { id: "all", label: "Todos" },
    { id: "vinos", label: "Vinos" },
    { id: "licores", label: "Licores" },
    { id: "quesos", label: "Quesos" },
    { id: "charcuteria", label: "Charcutería" },
    { id: "lateria", label: "Latería" },
    { id: "aceites", label: "Aceites y conservas" },
    { id: "cerveza", label: "Cerveza" }
  ];
  var CATS = [
    { id: "vinos", title: "Vinos", line: "Tintos, blancos, rosados y espumosos", img: "assets/v2/02-vinos.jpg" },
    { id: "licores", title: "Licores", line: "Destilados y etiquetas seleccionadas", img: "assets/v2/03-licores.jpg" },
    { id: "quesos", title: "Quesos", line: "Madurados, frescos y de importación", img: "assets/v2/04-quesos.jpg" },
    { id: "charcuteria", title: "Charcutería y Jamón Serrano", line: "Embutidos y jamón al corte", img: "assets/v2/05-charcuteria.jpg" },
    { id: "lateria", title: "Latería gourmet", line: "Conservas finas y delicatesen", img: "assets/v2/06-lateria.jpg" },
    { id: "aceites", title: "Aceites y conservas", line: "Aceites de oliva, salsas y acompañamientos", img: "assets/v2/07-aceites.jpg" }
  ];
  var ESSENCE = "En Gourmetía y Punto reunimos vinos, licores, quesos y charcutería que no se eligen al azar. Cada botella, cada corte y cada tabla están pensados para compartir sin prisa, con el consejo cercano de quien disfruta la buena mesa tanto como tú.";
  var MAPS = "https://share.google/D6wqnD484nZEixYFL";
  var ADDRESS = "Plaza Espacio Sur, Av. Insurgentes Sur 3655, PB Local 2, Col. Miguel Hidalgo 1ra Sección, Alcaldía Tlalpan, Ciudad de México, C.P. 14267";
  var HOURS = "Lun a Vie 10:00–21:00 · Sáb 10:00–19:00 · Domingos cerrado";
  var WA_BASE = "https://wa.me/525523422779";
  var PHONE_DISPLAY = "+52 55 2342 2779";
  var PHONE_SHORT = "55-2342-2779";
  var scrollOn = false;
  var lastNav = "";
  var menuOpen = false;
  var shopMemory = { hash: "#/tienda", y: 0 };
  var catsObserver = null;
  var lockedVw = window.innerWidth || 0;
  var lockedVh = window.innerHeight || 0;
  var scrollTick = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function money(raw) {
    var n = Number(String(raw).trim());
    if (!isFinite(n)) return String(raw);
    var cents = Math.round(n * 100);
    var abs = Math.abs(cents);
    var pesos = Math.floor(abs / 100);
    var frac = abs % 100;
    var grouped = String(pesos).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (cents < 0 ? "-$" : "$") + grouped + (frac ? "." + String(frac).padStart(2, "0") : "");
  }

  function bySku(sku) {
    for (var i = 0; i < C.products.length; i++) {
      if (C.products[i].sku === sku) return C.products[i];
    }
    return null;
  }

  function hay(p) {
    return (p.leaf + " " + p.category + " " + p.name).toLowerCase();
  }

  function inGroup(p, group) {
    if (group === "all") return true;
    if (group === "vinos" || group === "licores" || group === "cerveza") return p.group === group;
    var t = hay(p);
    if (group === "quesos") return p.group === "quesos" || t.indexOf("queso") !== -1;
    if (group === "charcuteria") return p.group === "charcuteria" || /charcut|jam[oó]n|embutido|serrano/.test(t);
    if (group === "lateria") return p.group === "lateria" || p.leaf === "Del Mar" || /later|conserva fina|delicatesen/.test(t);
    if (group === "aceites") return p.leaf === "Aceite" || p.leaf === "Aceitunas" || p.leaf === "Jarabe";
    return p.group === group;
  }

  function isAlcohol(p) {
    return p.group === "vinos" || p.group === "licores" || p.group === "cerveza";
  }

  function inOccasion(p, occasion) {
    if (!occasion) return true;
    if (occasion === "regalar") {
      return inGroup(p, "vinos") || inGroup(p, "quesos") || inGroup(p, "charcuteria") ||
        inGroup(p, "lateria") || inGroup(p, "aceites") || !!p.sample;
    }
    if (occasion === "noche") {
      return inGroup(p, "vinos") || inGroup(p, "quesos") || inGroup(p, "charcuteria");
    }
    return true;
  }

  function inPrice(p, band) {
    if (!band) return true;
    var n = Number(p.price);
    if (!isFinite(n)) return false;
    if (band === "0-300") return n <= 300;
    if (band === "300-600") return n > 300 && n <= 600;
    if (band === "600-1000") return n > 600 && n <= 1000;
    if (band === "1000+") return n > 1000;
    return true;
  }

  function shopHash(state) {
    var hash = "#/tienda?g=" + encodeURIComponent(state.group || "all");
    if (state.sub) hash += "&s=" + encodeURIComponent(state.sub);
    if (state.occasion) hash += "&o=" + encodeURIComponent(state.occasion);
    if (state.price) hash += "&p=" + encodeURIComponent(state.price);
    if (state.q) hash += "&q=" + encodeURIComponent(state.q);
    return hash;
  }

  function waHref(message) {
    return WA_BASE + (message ? "?text=" + encodeURIComponent(message) : "");
  }

  function cartHasAlcohol() {
    return cart.some(function (line) {
      var p = bySku(line.sku);
      return p && isAlcohol(p);
    });
  }

  function alcoholFeeNotice() {
    return '<div class="fee-note">' +
      "<p>Si un pedido con bebidas alcohólicas regresa a la tienda porque no pudo entregarse por causas atribuibles al comprador (ausencia, falta de persona mayor de 18 años que reciba, falta de identificación oficial vigente, minoría de edad o signos visibles de intoxicación), podrán descontarse del reembolso los cargos por retorno y, en su caso, por el envío original, <strong>únicamente si fueron informados y mostrados antes de confirmar el pedido</strong>, conforme a las tarifas vigentes mostradas expresamente en pantalla antes de confirmar el pedido y a nuestra Política de Envíos y Entregas.</p>" +
      "<p><strong>Cargos por regreso a tienda.</strong> En ese caso, cuando la entrega falle por causas atribuibles al comprador, podrán descontarse del reembolso los siguientes cargos, <strong>siempre que se hayan informado y mostrado antes de confirmar el pedido</strong>: (a) el costo del viaje de retorno a tienda; (b) en su caso, el costo del envío original; y (c) si solicitas un nuevo intento de entrega, el costo del reenvío, conforme a las tarifas vigentes que se muestren expresamente en pantalla antes de confirmar el pedido.</p>" +
      "<p>Durante la Fase 1 el sitio funciona como catálogo en línea sin pagos en línea. Las tarifas vigentes de retorno y reenvío se mostrarán en pantalla antes de confirmar el pedido cuando se habilite la entrega en la Fase 2.</p>" +
      "</div>";
  }

  function media(p, cls, eager) {
    if (!p) return "";
    if (p.image) {
      return '<img class="' + cls + '" src="' + esc(p.image) + '" alt="' + esc(p.name) + '"' +
        (eager ? "" : ' loading="lazy" decoding="async"') + ">";
    }
    var letter = (p.leaf || p.name || "?").trim().charAt(0).toUpperCase();
    return '<div class="ph ' + cls + '" role="img" aria-label="Sin fotografía en el listado: ' + esc(p.name) + '">' +
      '<span class="ph-leaf">' + esc(p.leaf) + '</span><b class="ph-letter" aria-hidden="true">' + esc(letter) +
      "</b><small>Sin foto en el listado</small></div>";
  }

  function route() {
    var raw = (location.hash || "#/").replace(/^#/, "");
    if (raw.charAt(0) !== "/") raw = "/" + raw;
    var bits = raw.split("?");
    var path = bits[0];
    var params = new URLSearchParams(bits[1] || "");
    var parts = path.split("/").filter(Boolean);
    if (parts[0] === "servicios" || parts[0] === "elaborados" || parts[0] === "catalogo" || parts[0] === "visita" ||
        parts[0] === "promociones" || parts[0] === "canastas" || parts[0] === "alertas" || parts[0] === "preguntas") {
      return { view: "home", scroll: parts[0] };
    }
    if (parts[0] === "tienda") {
      return {
        view: "shop",
        group: params.get("g") || "all",
        q: params.get("q") || "",
        sub: params.get("s") || "",
        occasion: params.get("o") || "",
        price: params.get("p") || ""
      };
    }
    if (parts[0] === "producto" && parts[1]) {
      return { view: "product", sku: decodeURIComponent(parts[1]) };
    }
    return { view: "home" };
  }

  function cartCount() {
    var n = 0;
    cart.forEach(function (line) { n += line.qty; });
    document.getElementById("cart-count").textContent = String(n);
  }

  function addToCart(sku) {
    var p = bySku(sku);
    if (!p) return;
    var found = null;
    cart.forEach(function (line) { if (line.sku === sku) found = line; });
    if (found) found.qty += 1;
    else cart.push({ sku: sku, qty: 1 });
    cartCount();
    document.getElementById("live").textContent = p.name + " en la canasta";
    openCart();
  }

  function renderDrawer() {
    var body = document.getElementById("drawer-body");
    if (!cart.length) {
      body.innerHTML = "<p>La canasta está vacía.</p>";
      return;
    }
    var food = 0;
    var alcoholGross = 0;
    var html = "";
    cart.forEach(function (line) {
      var p = bySku(line.sku);
      if (!p) return;
      var lineTotal = Number(p.price) * line.qty;
      var alcohol = isAlcohol(p);
      var neto = alcohol ? lineTotal / 1.16 : lineTotal;
      if (alcohol) alcoholGross += lineTotal;
      else food += lineTotal;
      html += '<div class="line"><div class="line-thumb">' + media(p, "line-img", true) + "</div><div>" +
        '<a href="#/producto/' + encodeURIComponent(p.sku) + '">' + esc(p.name) + "</a>" +
        '<div class="qty"><button type="button" data-qty="-1" data-sku="' + esc(p.sku) + '">−</button><span>' + line.qty +
        '</span><button type="button" data-qty="1" data-sku="' + esc(p.sku) + '">+</button>' +
        '<button type="button" data-remove="' + esc(p.sku) + '">Quitar</button></div></div>' +
        '<div class="line-amt"><small>' + (alcohol ? "Antes de IVA" : "IVA 0%") + "</small>" + money(neto) +
        "<small>Total</small>" + money(lineTotal) + "</div></div>";
    });
    var alcoholNet = alcoholGross / 1.16;
    var alcoholIva = alcoholGross - alcoholNet;
    var total = food + alcoholGross;
    html += '<div class="totals">' +
      '<div><span>Alimentos (IVA 0%)</span><span>' + money(food) + "</span></div>" +
      '<div><span>Alcohol, antes de IVA</span><span>' + money(alcoholNet) + "</span></div>" +
      '<div><span>IVA alcohol (16%)</span><span>' + money(alcoholIva) + "</span></div>" +
      '<div><span>IVA alimentos (0%)</span><span>' + money(0) + "</span></div>" +
      '<div class="ship"><span>Costo de envío</span><span>Por confirmar según zona</span></div>' +
      '<p class="total"><span>Total</span><span>' + money(total) + "</span></p>" +
      '<p class="iva-note">Desglose de vista previa: 0% IVA en quesos, charcutería y despensa, y 16% en vinos, licores y cervezas. El contador debe confirmarlo.</p></div>' +
      (alcoholGross ? alcoholFeeNotice() : "") +
      '<button type="button" class="pay-btn" id="go-checkout">Pasar a pagar</button>';
    body.innerHTML = html;
  }

  function checkoutChecksHtml() {
    var boxes = L.checkoutCheckboxes;
    var alcohol = cartHasAlcohol();
    function box(key, item) {
      if (item.showWhen === "cartContainsAlcohol" && !alcohol) return "";
      return '<label class="check"><input type="checkbox" name="' + key + '"' +
        (item.required ? " required" : "") + "> " + esc(item.label) + "</label>";
    }
    return '<div class="checkout-legal">' +
      '<div class="simple-notice">' + L.avisoSimplificadoCheckout.html.replace(
        'href="[enlace al Aviso de Privacidad Integral]"',
        'href="#aviso-privacidad"'
      ) + "</div>" +
      box("terms", boxes.terms) +
      box("age18", boxes.age18) +
      box("privacyAck", boxes.privacyAck) +
      box("marketingOptIn", boxes.marketingOptIn) +
      "</div>";
  }

  function renderCheckout() {
    var body = document.getElementById("drawer-body");
    document.getElementById("drawer-title").textContent = "Datos del pedido";
    body.innerHTML =
      '<form class="checkout" id="checkout-form">' +
        "<p>Pago como invitado. No hace falta crear una cuenta.</p>" +
        '<label>Nombre completo<input name="nombre" required autocomplete="name"></label>' +
        '<label>Correo electrónico<input name="correo" type="email" required autocomplete="email"></label>' +
        '<label>Número de contacto (teléfono / WhatsApp)<input name="contacto" required autocomplete="tel"></label>' +
        '<label>Nombre de quien recibe<input name="recibe" required></label>' +
        '<label>Teléfono de quien recibe<input name="recibeTel" required></label>' +
        '<label>Dirección de envío y código postal<input name="direccion" required autocomplete="street-address"></label>' +
        '<label>Referencias de entrega<textarea name="referencias" rows="3" placeholder="Entre calles, edificio, interior, indicaciones"></textarea></label>' +
        '<p class="drawer-note">Envío local el mismo día · Por confirmar según zona. El total de productos no cambia.</p>' +
        (cartHasAlcohol() ? alcoholFeeNotice() : "") +
        '<fieldset class="gateways"><legend>Forma de pago</legend>' +
          '<label><input type="radio" name="pasarela" value="Stripe" required> Stripe</label>' +
          '<label><input type="radio" name="pasarela" value="PayPal"> PayPal</label>' +
          '<label><input type="radio" name="pasarela" value="Mercado Pago"> Mercado Pago (Mercado Libre)</label>' +
        "</fieldset>" +
        '<p class="drawer-note">Pago simulado de la vista previa. No se realiza ningún cobro real.</p>' +
        checkoutChecksHtml() +
        '<button type="submit" id="confirm-order" disabled>Confirmar pedido de prueba</button>' +
        '<button type="button" id="back-canasta">Volver a la canasta</button>' +
      "</form>";
    syncCheckoutButton();
  }

  function syncCheckoutButton() {
    var form = document.getElementById("checkout-form");
    var btn = document.getElementById("confirm-order");
    if (!form || !btn) return;
    var boxes = L.checkoutCheckboxes;
    var ok = true;
    if (boxes.terms.required && !(form.terms && form.terms.checked)) ok = false;
    if (cartHasAlcohol() && boxes.age18.required && !(form.age18 && form.age18.checked)) ok = false;
    btn.disabled = !ok;
  }

  function renderCheckoutDone(name, gateway) {
    var body = document.getElementById("drawer-body");
    document.getElementById("drawer-title").textContent = "Pedido de prueba";
    body.innerHTML = "<p>Gracias, " + esc(name) + ". El pedido de prueba quedó registrado con " + esc(gateway) +
      ".</p><p>Esta vista previa no cobra ni envía un pedido real.</p>" +
      '<button type="button" class="pay-btn" id="close-cart-done">Cerrar</button>';
  }

  function openCart() {
    closeLegal();
    closeMenu();
    document.getElementById("drawer-title").textContent = "Canasta";
    renderDrawer();
    document.getElementById("drawer").hidden = false;
    document.getElementById("drawer-back").hidden = false;
    document.getElementById("close-cart").focus();
  }

  function closeCart() {
    document.getElementById("drawer").hidden = true;
    document.getElementById("drawer-back").hidden = true;
  }

  function closeMenu() {
    menuOpen = false;
    var nav = document.getElementById("site-nav");
    var btn = document.getElementById("menu-toggle");
    if (nav) nav.classList.remove("is-open");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function toggleMenu() {
    menuOpen = !menuOpen;
    document.getElementById("site-nav").classList.toggle("is-open", menuOpen);
    document.getElementById("menu-toggle").setAttribute("aria-expanded", menuOpen ? "true" : "false");
  }

  function card(p) {
    return '<a class="card" href="#/producto/' + encodeURIComponent(p.sku) + '">' +
      '<div class="card-media">' + media(p, "card-img") + "</div>" +
      '<p class="card-leaf">' + esc(p.leaf) + "</p>" +
      '<h2 class="card-name">' + esc(p.name) + "</h2>" +
      (p.sample ? '<span class="sample-pill">Muestra preview</span>' : "") +
      '<p class="card-price">' + money(p.price) + "</p></a>";
  }

  function bits(text) {
    return text.split(/(\s+)/).map(function (part) {
      if (/^\s+$/.test(part)) return part;
      return '<span class="bit">' + esc(part) + "</span>";
    }).join("");
  }

  function renderHome(root) {
    var cards = CATS.map(function (c) {
      return '<a class="cat-card" href="#/tienda?g=' + encodeURIComponent(c.id) + '">' +
        '<div class="cat-photo"><img src="' + c.img + '" alt="' + esc(c.title) + '"></div>' +
        "<h3>" + esc(c.title) + "</h3><p>" + esc(c.line) + "</p></a>";
    }).join("");
    var progress = "";
    for (var i = 0; i < 8; i++) progress += "<span></span>";
    root.innerHTML =
      '<section class="hero-scroll" id="inicio"><div class="hero-pin">' +
        '<div class="hero-inner"><div class="hero-copy"><h1>Tienda gourmet en Tlalpan, CDMX: vinos, charcutería y canastas para regalar</h1><p class="hero-sub">Vinos, quesos y charcutería para compartir sin prisa.</p></div>' +
        '<div class="hero-frame"><img id="hero-board" src="assets/v2/01-hero.jpg" alt="Tabla de quesos y charcutería"></div></div>' +
        '<div class="hero-progress" aria-hidden="true">' + progress + "</div>" +
      "</div></section>" +
      '<section class="cats" id="catalogo"><div class="cats-root"><div class="cats-pin">' +
        '<div class="cats-copy"><h2>Vinos y licores seleccionados</h2>' +
        "<h2>Charcutería, quesos y embutidos gourmet</h2>" +
        "<p>Vinos, licores, charcutería al corte y despensa gourmet elegidos para tu mesa.</p></div>" +
        '<div class="cats-track-wrap"><div class="cats-track">' + cards + "</div></div>" +
      "</div></div></section>" +
      '<section class="essence" aria-label="Esencia"><p>' + bits(ESSENCE) + "</p></section>" +
      '<section class="store-scroll" id="visita"><div class="store-pin">' +
        "<h2>Visítanos en Plaza Espacio Sur, Tlalpan</h2>" +
        '<div class="store-frame"><img src="assets/v2/08-tienda.jpg" alt="Interior actual de la tienda"></div>' +
      "</div></section>" +
      '<div class="store-reveal" id="store-reveal" aria-hidden="true">' +
        '<img src="assets/v2/08-tienda.jpg" alt="">' +
        '<div class="scrim"></div>' +
        "<h2>Gourmetía y Punto · Plaza Espacio Sur</h2>" +
      "</div>" +
      '<section class="services" id="servicios"><div class="svc-scroll"><div class="svc-stage">' +
        '<h2 class="svc-title">Entrega el mismo día en CDMX y recolección en tienda</h2>' +
        '<div class="svc-stack">' +
        svcCard(0, "sage", "Tablas de quesos y charcutería", "Armadas al momento para disfrutar en tienda o en caja lista para llevar.", "assets/v2/09-tablas.jpg", "elaborados") +
        svcCard(1, "terra", "Chapatas y elaborados", "Preparados al momento con ingredientes seleccionados de nuestra barra.", "assets/v2/10-chapatas.jpg") +
        svcCard(2, "cream", "Catas y asesoría de maridaje", "Experiencias guiadas en tienda y recomendación personalizada para tu mesa.", "assets/v2/11-catas.jpg") +
        svcCard(3, "graphite", "Canastas y regalos gourmet", "Armados a medida para celebraciones, eventos y regalos corporativos.", "assets/v2/12-canastas.jpg") +
        "</div></div></div></section>" +
      '<section class="promos" id="promociones">' +
        '<p class="demo-banner">Promo demo · editable</p>' +
        "<h2>Promociones y paquetes</h2>" +
        '<p class="section-lead">Estas tarjetas son de demostración. Los dueños pueden cambiar el texto, la vigencia y las condiciones. No publican un precio ni un descuento del listado.</p>' +
        '<div class="promo-grid">' +
          '<article class="promo-card"><p class="demo-banner">Demo editable</p><h3>Vino con queso o charcutería</h3><p>Combo de demostración: un vino del listado con queso o charcutería. El precio del paquete se confirma en tienda.</p></article>' +
          '<article class="promo-card"><p class="demo-banner">Demo editable</p><h3>Varias botellas de vino</h3><p>Espacio de demostración para un descuento por varias botellas. El mínimo y el porcentaje quedan por confirmar.</p></article>' +
          '<article class="promo-card"><p class="demo-banner">Demo editable</p><h3>Oferta de temporada</h3><p>Hueco de demostración para la promoción vigente. El contenido y las fechas los definen los dueños.</p></article>' +
        "</div>" +
      "</section>" +
      '<section class="gifts" id="canastas">' +
        '<p class="demo-banner">Vista previa · cotización</p>' +
        "<h2>Canastas gourmet y regalos para cada ocasión</h2>" +
        "<h2>Regalos corporativos en CDMX</h2>" +
        '<p class="section-lead">Canastas curadas y paquetes para empresas o eventos. La cotización se pide por WhatsApp al ' + PHONE_DISPLAY + " (" + PHONE_SHORT + ").</p>" +
        '<div class="gift-grid">' +
          '<article class="gift-card"><h3>Canasta para compartir</h3><p>Selección de quesos, charcutería y despensa para una mesa. El armado y el precio se confirman al cotizar.</p></article>' +
          '<article class="gift-card"><h3>Canasta de vinos y quesos</h3><p>Vino del listado con quesos para regalar. Las etiquetas y el precio se confirman al cotizar.</p></article>' +
          '<article class="gift-card"><h3>Paquete corporativo</h3><p>Armado para empresas, con cantidad y presentación por confirmar.</p></article>' +
          '<article class="gift-card"><h3>Paquete para evento</h3><p>Canastas o mesas para celebraciones. El alcance se define en la cotización.</p></article>' +
        "</div>" +
        '<div class="gift-actions">' +
          '<a class="wa-btn" data-wa="gift" href="' + waHref("Hola, quiero cotizar una canasta o un paquete para evento o empresa.") + '" target="_blank" rel="noopener noreferrer">Pedir cotización por WhatsApp</a>' +
          "<p>WhatsApp/teléfono: " + PHONE_DISPLAY + " (" + PHONE_SHORT + ").</p>" +
        "</div>" +
      "</section>" +
      '<section class="faq" id="preguntas">' +
        "<h2>Preguntas frecuentes</h2>" +
        '<details><summary>¿Dónde está Gourmetía y Punto?</summary><p>Gourmetía y Punto está en Av. Insurgentes Sur 3655, Plaza Espacio Sur, PB Local 2, Col. Miguel Hidalgo 1ra Sección, Tlalpan, CDMX, C.P. 14267. Es una tienda gourmet en la Zona Sur de la Ciudad de México, sobre Insurgentes Sur.</p></details>' +
        '<details><summary>¿Qué productos vende Gourmetía y Punto?</summary><p>Gourmetía y Punto vende vinos (tintos, blancos y espumosos), destilados como mezcal, whisky, brandy y cognac, charcutería y embutidos artesanales, quesos, pastas, salsas, aceites, mieles y chocolates. También arma canastas y regalos gourmet.</p></details>' +
        '<details><summary>¿Gourmetía y Punto hace entregas el mismo día en CDMX?</summary><p>La entrega a domicilio el mismo día en la Ciudad de México está prevista a partir de la etapa de compra en línea (Fase 2), con servicios de mensajería de terceros como Uber Direct y Lalamove. El costo de envío corre por cuenta del comprador y se muestra antes de confirmar el pedido. Mientras tanto, puedes recoger en tienda o consultar por WhatsApp.</p></details>' +
        '<details><summary>¿Puedo pedir canastas gourmet o regalos corporativos?</summary><p>Sí. Puedes pedir canastas gourmet, cajas de regalo y regalos corporativos armados con vinos, licores, quesos, embutidos y dulces. Para cotizar cantidades, personalización o entregas, escríbenos por WhatsApp o visita la tienda en Plaza Espacio Sur.</p></details>' +
        '<details><summary>¿Cómo compro bebidas alcohólicas en Gourmetía y Punto?</summary><p>La venta y entrega de bebidas alcohólicas es solo para mayores de 18 años con identificación oficial vigente. Los pedidos con alcohol se entregan en mano y en envase cerrado. Evita el exceso.</p></details>' +
      "</section>" +
      '<section class="vip" id="alertas">' +
        "<h2>Alertas VIP</h2>" +
        '<p class="section-lead">Vista previa para avisos de novedades, catas y promos relámpago. No se envía un correo real ni se guardan datos en un servidor.</p>' +
        '<form class="vip-form" id="vip-form">' +
          '<div class="vip-picks">' +
            '<label><input type="checkbox" name="novedades" checked> Novedades</label>' +
            '<label><input type="checkbox" name="catas" checked> Catas</label>' +
            '<label><input type="checkbox" name="promos" checked> Promos relámpago</label>' +
          "</div>" +
          '<label>Correo de demostración<input name="correo" type="email" required autocomplete="off" placeholder="tu@correo.mx"></label>' +
          '<div class="simple-notice">' + L.avisoSimplificadoAlertasVip.html + "</div>" +
          '<button type="submit">Quiero enterarme</button>' +
        "</form>" +
        '<p class="vip-done" id="vip-done" hidden>Listo. Esta vista previa no guarda ni envía tus datos.</p>' +
      "</section>";
    layoutCats();
    onScroll();
  }

  function svcCard(i, tone, title, line, img, extraId) {
    var num = String(i + 1).padStart(2, "0");
    return '<article class="svc-card" data-tone="' + tone + '" data-i="' + i + '"' +
      (extraId ? ' id="' + extraId + '"' : "") + ">" +
      '<span class="svc-num">' + num + "</span>" +
      "<div><h3>" + esc(title) + "</h3><p>" + esc(line) + "</p></div>" +
      '<div class="svc-photo"><img src="' + img + '" alt="' + esc(title) + '"></div></article>';
  }

  function renderFooter() {
    var embed = "https://maps.google.com/maps?q=" + encodeURIComponent(ADDRESS) + "&z=16&output=embed";
    document.getElementById("pie").innerHTML =
      '<div class="foot-grid">' +
        "<div><h2>Plaza Espacio Sur</h2>" +
          '<div class="map-frame"><iframe title="Mapa de Gourmetía y Punto en Plaza Espacio Sur" src="' + embed + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
          '<a class="map-btn" href="' + MAPS + '" target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a></div>' +
        '<div class="review-card"><h2>Reseñas en Google</h2>' +
          "<p>Las reseñas en vivo se sincronizan en el sitio de WordPress. Aquí puedes abrir el perfil de Google del negocio.</p>" +
          '<div class="review-actions">' +
            '<a href="' + MAPS + '" target="_blank" rel="noopener noreferrer">Ver reseñas en Google</a>' +
            '<a href="' + MAPS + '" target="_blank" rel="noopener noreferrer">Dejar una reseña</a>' +
          "</div></div></div>" +
      '<div class="contact">' +
        "<h2>Contacto y horario</h2>" +
        "<p>" + ADDRESS + "</p>" +
        '<p><a href="mailto:contacto@gourmetiaypunto.mx">contacto@gourmetiaypunto.mx</a></p>' +
        '<p><a href="tel:+525523422779">' + PHONE_DISPLAY + "</a> · <a href=\"" + WA_BASE + '" target="_blank" rel="noopener noreferrer">WhatsApp ' + PHONE_SHORT + "</a></p>" +
        "<p>" + HOURS + "</p>" +
        "<p>Corte para entrega el mismo día: Lun–Vie 19:30 · Sáb 17:30</p>" +
      "</div>" +
      '<div class="socials" aria-label="Redes">' +
        '<a class="social" href="https://www.instagram.com/gourmetiaypuntomx?gwpx=em4wajI2dXNkem1n" target="_blank" rel="noopener noreferrer">Instagram</a>' +
        '<a class="social" href="https://www.facebook.com/share/1FNoNwPxXS/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">Facebook</a>' +
        '<a class="social" href="' + MAPS + '" target="_blank" rel="noopener noreferrer">Google Business</a>' +
        '<a class="social" href="' + WA_BASE + '" target="_blank" rel="noopener noreferrer">WhatsApp</a>' +
        '<span class="pending">TikTok <small>pendiente</small></span>' +
      "</div>" +
      '<div class="legal-nav">' +
        '<button type="button" class="legal-link" data-legal="privacidad">Aviso de Privacidad Integral</button>' +
        '<button type="button" class="legal-link" data-legal="avisoSimplificadoCheckout">Aviso de Privacidad Simplificado</button>' +
        '<button type="button" class="legal-link" data-legal="terminos">Términos y Condiciones</button>' +
        '<button type="button" class="legal-link" data-legal="devoluciones">Política de Devoluciones y Reembolsos</button>' +
        '<button type="button" class="legal-link" data-legal="envios">Política de Envíos y Entregas</button>' +
        '<button type="button" class="legal-link" data-legal="cookies">Política de Cookies</button>' +
      "</div>" +
      '<p class="age-legend">La venta de vinos, licores y bebidas alcohólicas es exclusiva para mayores de 18 años. Evita el exceso. El resto de nuestros productos gourmet no tiene restricción de edad.</p>';
  }

  function openLegal(id) {
    var item = L[id];
    if (!item || !item.html) return;
    closeCart();
    closeMenu();
    document.getElementById("legal-title").textContent = item.title;
    document.getElementById("legal-body").innerHTML = item.html.replace(
      'href="[enlace al Aviso de Privacidad Integral]"',
      'href="#aviso-privacidad"'
    );
    document.getElementById("legal").hidden = false;
    document.getElementById("legal-back").hidden = false;
    document.getElementById("close-legal").focus();
  }

  function closeLegal() {
    document.getElementById("legal").hidden = true;
    document.getElementById("legal-back").hidden = true;
  }

  function beerType(p) {
    var n = p.name.toLowerCase();
    if (n.indexOf("lata") !== -1) return "Lata";
    if (n.indexOf("bot") !== -1 || n.indexOf("botella") !== -1) return "Botella";
    return "Botella";
  }

  function subcats(group) {
    if (group !== "vinos" && group !== "licores" && group !== "cerveza") return [];
    var seen = {};
    var list = [];
    C.products.forEach(function (p) {
      if (!inGroup(p, group)) return;
      var label = group === "cerveza" ? beerType(p) : p.leaf;
      if (!label || seen[label]) return;
      seen[label] = true;
      list.push(label);
    });
    return list;
  }

  function renderShop(root, state) {
    var buttons = GROUPS.map(function (g) {
      return '<button type="button" data-group="' + g.id + '" aria-pressed="' + (state.group === g.id ? "true" : "false") + '">' + esc(g.label) + "</button>";
    }).join("");
    var subs = subcats(state.group);
    var subButtons = "";
    if (subs.length) {
      subButtons = '<div class="filters subfilters" role="group" aria-label="Tipo">' +
        '<button type="button" data-sub="" aria-pressed="' + (!state.sub ? "true" : "false") + '">Todos</button>' +
        subs.map(function (label) {
          return '<button type="button" data-sub="' + esc(label) + '" aria-pressed="' + (state.sub === label ? "true" : "false") + '">' + esc(label) + "</button>";
        }).join("") + "</div>";
    }
    var shown = C.products.filter(function (p) {
      if (!inGroup(p, state.group)) return false;
      if (state.sub) {
        var label = state.group === "cerveza" ? beerType(p) : p.leaf;
        if (label !== state.sub) return false;
      }
      if (!inOccasion(p, state.occasion)) return false;
      if (!inPrice(p, state.price)) return false;
      if (state.q && p.name.toLowerCase().indexOf(state.q.toLowerCase()) === -1) return false;
      return true;
    });
    if (state.group === "quesos") {
      shown.sort(function (a, b) {
        return (a.image ? 0 : 1) - (b.image ? 0 : 1);
      });
    }
    var occasions = [
      { id: "", label: "Cualquier ocasión" },
      { id: "regalar", label: "Para regalar" },
      { id: "noche", label: "Noche de vinos y quesos" }
    ];
    var prices = [
      { id: "", label: "Cualquier precio" },
      { id: "0-300", label: "Hasta $300" },
      { id: "300-600", label: "$300 a $600" },
      { id: "600-1000", label: "$600 a $1,000" },
      { id: "1000+", label: "Más de $1,000" }
    ];
    var occasionButtons = '<div class="filters occasion-filters" role="group" aria-label="Ocasión">' +
      occasions.map(function (item) {
        return '<button type="button" data-occasion="' + item.id + '" aria-pressed="' + ((state.occasion || "") === item.id ? "true" : "false") + '">' + item.label + "</button>";
      }).join("") + "</div>";
    var priceButtons = '<div class="filters price-filters" role="group" aria-label="Precio">' +
      prices.map(function (item) {
        return '<button type="button" data-price="' + item.id + '" aria-pressed="' + ((state.price || "") === item.id ? "true" : "false") + '">' + item.label + "</button>";
      }).join("") + "</div>";
    root.innerHTML =
      '<header class="page-head"><p class="kicker">Tienda en línea</p><h1>Tienda en línea</h1>' +
      '<p class="lede">Precios en MXN. En la canasta, la vista previa aplica 0% IVA a alimentos y 16% a alcohol. ' + shown.length + (shown.length === 1 ? " producto." : " productos.") + "</p>" +
      '<form class="search" role="search"><label class="visually-hidden" for="q">Buscar por nombre</label>' +
      '<input id="q" type="search" name="q" value="' + esc(state.q) + '" placeholder="Buscar por nombre"></form>' +
      '<div class="filters" role="group" aria-label="Filtrar">' + buttons + "</div>" + subButtons + occasionButtons + priceButtons + "</header>" +
      '<div class="grid">' + (shown.length ? shown.map(card).join("") : "<p class=\"pad\">Ningún producto coincide.</p>") + "</div>";
    var form = root.querySelector(".search");
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); });
    var input = document.getElementById("q");
    if (input) {
      input.addEventListener("input", function () {
        var next = shopHash({ group: state.group, sub: state.sub, occasion: state.occasion, price: state.price, q: input.value });
        if (location.hash !== next) history.replaceState(null, "", next);
        render();
        var again = document.getElementById("q");
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });
    }
  }

  function groupLabel(id) {
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].id === id) return GROUPS[i].label;
    return id;
  }

  function renderProduct(root, sku) {
    var p = bySku(sku);
    if (!p) {
      root.innerHTML = '<div class="pad"><p>Ese SKU no está en el listado.</p><p><a href="#/tienda">Volver a la tienda</a></p></div>';
      return;
    }
    document.title = p.name + " — Gourmetía y Punto";
    var copy = p.description ? '<p class="product-copy">' + esc(p.description) + "</p>" : "";
    var related = C.products.filter(function (x) { return x.group === p.group && x.sku !== p.sku; }).slice(0, 3);
    root.innerHTML =
      '<article class="product"><div class="product-media">' + media(p, "product-photo", true) + "</div><div>" +
      '<button type="button" class="back-btn" id="shop-back">← Regresar</button>' +
      '<p class="kicker">' + esc(p.category) + "</p><h1>" + esc(p.name) + "</h1>" +
      (p.sample ? '<p><span class="sample-pill">Muestra preview</span></p>' : "") +
      '<p class="product-price">' + money(p.price) + "</p>" + copy +
      '<dl class="specs"><div><dt>SKU</dt><dd>' + esc(p.sku) + "</dd></div><div><dt>Categoría</dt><dd>" + esc(p.category) + "</dd></div></dl>" +
      '<div class="product-actions">' +
        '<button type="button" class="add" data-add="' + esc(p.sku) + '">Agregar a la canasta</button>' +
        '<a class="wa-concierge" data-wa-product="' + esc(p.sku) + '" href="' + waHref("Hola, quiero información sobre " + p.name + " (" + p.sku + ").") + '" target="_blank" rel="noopener noreferrer">Preguntar por WhatsApp</a>' +
      "</div>" +
      '<p class="demo-note">Vista previa. No se cobra ni se envía un pedido. WhatsApp/teléfono: ' + PHONE_DISPLAY + " (" + PHONE_SHORT + ").</p>" +
      '<p><a class="text-link" href="#/tienda?g=' + encodeURIComponent(p.group) + '">Ver ' + esc(groupLabel(p.group)) + "</a></p></div></article>" +
      (related.length ? '<section class="pad"><h2 class="section-title">En la misma sección</h2><div class="grid">' + related.map(card).join("") + "</div></section>" : "");
  }

  function clamp(n, a, b) { return Math.min(b, Math.max(a, n)); }

  function isNarrow() {
    return window.matchMedia("(max-width: 899px)").matches;
  }

  function scrollVh() {
    if (isNarrow() && lockedVh) return lockedVh;
    return window.innerHeight || 1;
  }

  function lockHeroRunway() {
    var hero = document.querySelector(".hero-scroll");
    var pin = document.querySelector(".hero-pin");
    if (!hero) return;
    if (!isNarrow()) {
      hero.style.height = "";
      if (pin) pin.style.height = "";
      return;
    }
    var vh = lockedVh || window.innerHeight || 1;
    hero.style.height = Math.round(vh * 4.2) + "px";
    if (pin) pin.style.height = vh + "px";
  }

  function layoutCats() {
    var root = document.querySelector(".cats-root");
    if (!root) return;
    var pin = root.querySelector(".cats-pin");
    var track = root.querySelector(".cats-track");
    var wrap = root.querySelector(".cats-track-wrap");
    var narrow = window.matchMedia("(max-width: 899px)").matches;
    root.classList.remove("is-pinned");
    root.style.height = "";
    if (track) track.style.transform = "";
    if (reduce || narrow || !pin || !track || !wrap) return;
    root.classList.add("is-pinned");
    var distance = Math.max(0, track.scrollWidth - wrap.clientWidth + 56);
    root.style.height = (window.innerHeight + distance * 1.85) + "px";
  }

  function scheduleCats() {
    layoutCats();
    onScroll();
  }

  function watchCats() {
    if (catsObserver) catsObserver.disconnect();
    var track = document.querySelector(".cats-track");
    var wrap = document.querySelector(".cats-track-wrap");
    if (!track || typeof ResizeObserver === "undefined") return;
    catsObserver = new ResizeObserver(function () { scheduleCats(); });
    catsObserver.observe(track);
    if (wrap) catsObserver.observe(wrap);
    [].forEach.call(track.querySelectorAll("img"), function (img) {
      if (!img.complete) img.addEventListener("load", scheduleCats, { once: true });
    });
  }

  function onScroll() {
    var vh = window.innerHeight || 1;
    var heroVh = scrollVh();
    var hero = document.querySelector(".hero-scroll");
    var board = document.getElementById("hero-board");
    if (hero && board) {
      var hr = hero.getBoundingClientRect();
      var hspan = Math.max(1, hero.offsetHeight - heroVh);
      var hp = reduce ? 0 : clamp(-hr.top / hspan, 0, 1);
      board.style.transform = "translate3d(0,0,0) rotate(" + (hp * 240).toFixed(2) + "deg)";
      var marks = document.querySelectorAll(".hero-progress span");
      var lit = Math.round(hp * marks.length);
      [].forEach.call(marks, function (el, i) { el.classList.toggle("is-on", i < lit || (hp === 0 && i === 0)); });
    }

    var cats = document.querySelector(".cats-root");
    if (cats && cats.classList.contains("is-pinned")) {
      var track = cats.querySelector(".cats-track");
      var wrap = cats.querySelector(".cats-track-wrap");
      var rect = cats.getBoundingClientRect();
      var distance = Math.max(0, track.scrollWidth - wrap.clientWidth + 56);
      var span = Math.max(1, cats.offsetHeight - vh);
      var progress = clamp(-rect.top / span, 0, 1);
      track.style.transform = "translate3d(" + (-progress * distance) + "px,0,0)";
    }

    var essence = document.querySelector(".essence");
    if (essence) {
      var bitsEls = essence.querySelectorAll(".bit");
      var er = essence.getBoundingClientRect();
      var ep = reduce ? 1 : clamp((vh * 0.72 - er.top) / (vh * 0.7), 0, 1);
      var n = Math.round(ep * bitsEls.length);
      [].forEach.call(bitsEls, function (el, i) { el.classList.toggle("is-on", i < n); });
    }

    var store = document.querySelector(".store-scroll");
    var reveal = document.getElementById("store-reveal");
    if (store && reveal) {
      var sr = store.getBoundingClientRect();
      var sspan = Math.max(1, store.offsetHeight - vh);
      var img = reveal.querySelector("img");
      var scrim = reveal.querySelector(".scrim");
      var title = reveal.querySelector("h2");
      var frame = store.querySelector(".store-frame");
      var services = document.querySelector(".services");
      var svcTop = services ? services.getBoundingClientRect().top : vh;
      var covered = svcTop <= 0;
      var covering = svcTop < vh;
      var exiting = sr.top < 0 && (sr.bottom <= vh + 1 || covering);
      if (reduce || sr.top >= vh || covered) {
        reveal.classList.remove("is-live");
        if (frame) frame.style.opacity = "1";
        img.style.clipPath = "";
        img.style.transform = "";
        title.style.opacity = "";
        scrim.style.opacity = "";
      } else {
        var entry = clamp((vh - sr.top) / Math.max(1, vh * 0.85), 0, 1);
        var pinned = clamp(-sr.top / sspan, 0, 1);
        var sp = (exiting || covering) ? 1 : (sr.top > 0 ? entry * 0.42 : 0.42 + pinned * 0.58);
        reveal.classList.add("is-live");
        if (frame) frame.style.opacity = "0";
        var fr = frame.getBoundingClientRect();
        if (exiting || covering || sp >= 0.98) {
          img.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
          scrim.style.opacity = "1";
          title.style.opacity = "1";
        } else {
          var t = clamp(sp / 0.9, 0, 1);
          var ease = t * t * (3 - 2 * t);
          var top = Math.max(0, fr.top) * (1 - ease);
          var right = Math.max(0, window.innerWidth - fr.right) * (1 - ease);
          var bottom = Math.max(0, vh - fr.bottom) * (1 - ease);
          var left = Math.max(0, fr.left) * (1 - ease);
          var radius = 18 * (1 - ease);
          img.style.clipPath = "inset(" + top + "px " + right + "px " + bottom + "px " + left + "px round " + radius + "px)";
          scrim.style.opacity = String(clamp((sp - 0.62) / 0.22, 0, 1));
          title.style.opacity = String(clamp((sp - 0.78) / 0.16, 0, 1));
        }
        img.style.transform = "translateZ(0)";
      }
    }

    var svc = document.querySelector(".svc-scroll");
    if (svc && !reduce) {
      var cards = svc.querySelectorAll(".svc-card");
      var vr = svc.getBoundingClientRect();
      var vspan = Math.max(1, svc.offsetHeight - vh);
      var vp = clamp(-vr.top / vspan, 0, 1);
      var active = vp * (cards.length - 1);
      [].forEach.call(cards, function (card, i) {
        var depth = Math.max(0, active - i);
        var enter = i === 0 ? 1 : clamp(active - (i - 1), 0, 1);
        var y = (1 - enter) * Math.round(vh * 0.72) - depth * 18;
        var scale = 1 - Math.min(depth, 3) * 0.04;
        card.style.zIndex = String(10 + i);
        card.style.transform = "translate3d(0," + y.toFixed(1) + "px,0) scale(" + scale.toFixed(3) + ")";
        card.style.filter = depth > 0.15 ? "brightness(" + (1 - Math.min(depth, 3) * 0.06).toFixed(3) + ")" : "";
        card.style.opacity = i === 0 || enter > 0 ? "1" : "0";
      });
    }
  }

  function render() {
    var state = route();
    var root = document.getElementById("contenido");
    document.body.classList.toggle("shop-view", state.view === "shop");
    document.body.classList.toggle("product-view", state.view === "product");
    document.title = state.view === "shop" ? "Tienda en línea — Gourmetía y Punto" : (state.view === "home" ? "Tienda gourmet en Tlalpan, CDMX | Vinos y canastas gourmet" : document.title);
    [].forEach.call(document.querySelectorAll("[data-nav]"), function (a) {
      var on = (state.view === "home" && a.getAttribute("data-nav") === "home") || (state.view === "shop" && a.getAttribute("data-nav") === "shop");
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    var navKey = state.view === "product" ? "product:" + state.sku : state.view;
    closeMenu();
    var reveal = document.getElementById("store-reveal");
    if (reveal) reveal.classList.remove("is-live");
    root.innerHTML = "";
    if (state.view === "shop") renderShop(root, state);
    else if (state.view === "product") renderProduct(root, state.sku);
    else {
      renderHome(root);
      lockHeroRunway();
      watchCats();
      scheduleCats();
      window.setTimeout(scheduleCats, 120);
      window.setTimeout(scheduleCats, 480);
    }
    if (state.view === "shop") {
      shopMemory.hash = location.hash || "#/tienda";
    }
    if (navKey !== lastNav && state.view !== "home" && state.view !== "shop") window.scrollTo(0, 0);
    if (state.view === "shop" && shopMemory.restore) {
      var restoreY = shopMemory.y || 0;
      shopMemory.restore = false;
      window.scrollTo(0, restoreY);
      window.requestAnimationFrame(function () { window.scrollTo(0, restoreY); });
    } else if (navKey !== lastNav && state.view === "shop") {
      window.scrollTo(0, 0);
    }
    lastNav = navKey;
    if (state.scroll) {
      var target = document.getElementById(state.scroll);
      if (target) target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }

  function goHash(hash) {
    if (!hash) hash = "#/";
    if (location.hash !== hash) location.hash = hash;
    else render();
  }

  document.body.addEventListener("click", function (e) {
    var privacyLink = e.target.closest('a[href="#aviso-privacidad"], a[href="#privacidad"]');
    if (privacyLink) { e.preventDefault(); openLegal("privacidad"); return; }
    var link = e.target.closest('a[href^="#"]');
    if (link && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      var href = link.getAttribute("href");
      if (href === "#contenido") return;
      if (href.indexOf("#/producto/") === 0) {
        shopMemory.hash = location.hash || "#/tienda";
        shopMemory.y = window.scrollY || 0;
      }
      e.preventDefault();
      goHash(href);
      return;
    }
    var legalBtn = e.target.closest("[data-legal]");
    if (legalBtn) { e.preventDefault(); openLegal(legalBtn.getAttribute("data-legal")); return; }
    if (e.target.closest("#menu-toggle")) { toggleMenu(); return; }
    if (e.target.closest("#site-nav a")) { closeMenu(); }
    if (e.target.closest("#shop-back")) {
      shopMemory.restore = true;
      goHash(shopMemory.hash || "#/tienda");
      return;
    }
    var groupBtn = e.target.closest("[data-group]");
    if (groupBtn) {
      var stateGroup = route();
      goHash(shopHash({
        group: groupBtn.getAttribute("data-group"),
        sub: "",
        occasion: stateGroup.occasion,
        price: stateGroup.price,
        q: (document.getElementById("q") || {}).value || ""
      }));
      return;
    }
    var subBtn = e.target.closest("[data-sub]");
    if (subBtn) {
      var stateNow = route();
      goHash(shopHash({
        group: stateNow.group,
        sub: subBtn.getAttribute("data-sub") || "",
        occasion: stateNow.occasion,
        price: stateNow.price,
        q: (document.getElementById("q") || {}).value || ""
      }));
      return;
    }
    var occasionBtn = e.target.closest("[data-occasion]");
    if (occasionBtn) {
      var stateOcc = route();
      goHash(shopHash({
        group: stateOcc.group,
        sub: stateOcc.sub,
        occasion: occasionBtn.getAttribute("data-occasion") || "",
        price: stateOcc.price,
        q: (document.getElementById("q") || {}).value || ""
      }));
      return;
    }
    var priceBtn = e.target.closest("[data-price]");
    if (priceBtn) {
      var statePrice = route();
      goHash(shopHash({
        group: statePrice.group,
        sub: statePrice.sub,
        occasion: statePrice.occasion,
        price: priceBtn.getAttribute("data-price") || "",
        q: (document.getElementById("q") || {}).value || ""
      }));
      return;
    }
    if (e.target.closest("#go-checkout")) { renderCheckout(); return; }
    if (e.target.closest("#back-canasta")) {
      document.getElementById("drawer-title").textContent = "Canasta";
      renderDrawer();
      return;
    }
    if (e.target.closest("#close-cart-done")) { closeCart(); return; }
    if (e.target.closest("#close-notice")) { document.getElementById("notice").hidden = true; return; }
    var add = e.target.closest("[data-add]");
    if (add) { addToCart(add.getAttribute("data-add")); return; }
    var qty = e.target.closest("[data-qty]");
    if (qty) {
      var sku = qty.getAttribute("data-sku");
      var delta = Number(qty.getAttribute("data-qty"));
      cart.forEach(function (line) { if (line.sku === sku) line.qty += delta; });
      cart = cart.filter(function (line) { return line.qty > 0; });
      cartCount();
      renderDrawer();
      return;
    }
    var remove = e.target.closest("[data-remove]");
    if (remove) {
      cart = cart.filter(function (line) { return line.sku !== remove.getAttribute("data-remove"); });
      cartCount();
      renderDrawer();
    }
  });

  function showNotice(text) {
    document.getElementById("notice-text").textContent = text;
    document.getElementById("notice").hidden = false;
  }

  document.getElementById("drawer").addEventListener("change", function (e) {
    if (e.target.closest("#checkout-form")) syncCheckoutButton();
  });

  document.getElementById("drawer").addEventListener("submit", function (e) {
    if (e.target.id !== "checkout-form") return;
    e.preventDefault();
    syncCheckoutButton();
    if (document.getElementById("confirm-order") && document.getElementById("confirm-order").disabled) return;
    var form = e.target;
    var gateway = (form.querySelector('input[name="pasarela"]:checked') || {}).value || "";
    renderCheckoutDone(form.nombre.value.trim() || "invitado", gateway);
    cart = [];
    cartCount();
  });

  document.getElementById("contenido").addEventListener("submit", function (e) {
    if (e.target.id !== "vip-form") return;
    e.preventDefault();
    var done = document.getElementById("vip-done");
    if (done) done.hidden = false;
    e.target.reset();
    document.getElementById("live").textContent = "Alertas VIP de demostración confirmadas. No se guardaron datos.";
  });

  document.getElementById("open-cart").addEventListener("click", openCart);
  document.getElementById("close-cart").addEventListener("click", closeCart);
  document.getElementById("drawer-back").addEventListener("click", closeCart);
  document.getElementById("close-legal").addEventListener("click", closeLegal);
  document.getElementById("legal-back").addEventListener("click", closeLegal);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeCart(); closeLegal(); closeMenu(); }
  });

  if (!scrollOn) {
    scrollOn = true;
    window.addEventListener("scroll", function () {
      if (document.body.classList.contains("shop-view")) shopMemory.y = window.scrollY || 0;
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(function () {
        scrollTick = false;
        onScroll();
      });
    }, { passive: true });
    window.addEventListener("resize", function () {
      if (window.innerWidth !== lockedVw) {
        lockedVw = window.innerWidth;
        lockedVh = window.innerHeight;
        lockHeroRunway();
      }
      scheduleCats();
    });
    window.addEventListener("orientationchange", function () {
      window.setTimeout(function () {
        lockedVw = window.innerWidth;
        lockedVh = window.innerHeight;
        lockHeroRunway();
        scheduleCats();
      }, 80);
    });
    window.addEventListener("load", function () {
      lockHeroRunway();
      scheduleCats();
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleCats);
  }
  window.addEventListener("hashchange", function () {
    if ((location.hash || "") === "#privacidad") {
      openLegal("privacidad");
      return;
    }
    render();
  });

  document.documentElement.setAttribute("data-theme", "c");
  renderFooter();
  cartCount();
  render();
})();
