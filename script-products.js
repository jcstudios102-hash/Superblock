"use strict";

// WhatsApp de Super Block.
const WHATSAPP_NUMBER = "50244562034";

// ---------------------------------------------------------------
// IMÁGENES DE PRODUCTOS
// Carpeta donde guardas las fotos (junto a index.html):
//   imagenes/productos/
// Cada producto busca sola su foto con el nombre del producto en
// minúsculas, sin tildes y con guiones. Ejemplos:
//   "Block de 10 pulgadas tipo A"  ->  block-de-10-pulgadas-tipo-a.jpg
//   "Cemento UNO"                  ->  cemento-uno.jpg
//   "Piedrín"                      ->  piedrin.jpg
// Acepta .jpg, .jpeg, .png y .webp. Si falta una foto, se muestra
// el ícono 🧱 y el sitio sigue funcionando.
// Para usar una foto distinta o compartida, agrégala aquí abajo:
//   "Arena": "imagenes/arena-fina.jpg",
// ---------------------------------------------------------------
const CARPETA_IMAGENES = "imagenes/productos/";
const EXTENSIONES_IMAGEN = ["jpg", "png", "webp", "jpeg"];

const imagenesPersonalizadas = {
  // "Nombre exacto del producto": "imagenes/ruta/archivo.jpg",
};

// Convierte "Block de 10 pulgadas tipo A" en "block-de-10-pulgadas-tipo-a".
function crearNombreArchivo(nombre) {
  return String(nombre ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Catálogo de productos.
const blocks = [
  "Block de 15 doble tabique tipo C",
  "Block U tipo NC 15x40x20",
  "Block U tipo C 15x20x40",
  "Block U tipo B 15x40x20",
  "Block U tipo A 15x40x20",
  "Block de 10 pulgadas tipo NC",
  "Block de 10 pulgadas tipo C",
  "Block de 10 pulgadas tipo B",
  "Block de 10 pulgadas tipo A",
  "Block de 14 pulgadas tipo NC",
  "Block de 14 pulgadas tipo C",
  "Block de 14 pulgadas tipo B",
  "Block de 14 pulgadas tipo A",
  "Block de 15 pulgadas tipo NC",
  "Block de 15 pulgadas tipo C",
  "Block de 15 pulgadas tipo B",
  "Block de 15 pulgadas tipo A",
  "Block de 20 pulgadas tipo NC",
  "Block de 20 pulgadas tipo C",
  "Block de 20 pulgadas tipo B",
  "Block de 20 pulgadas tipo A"
];

const materiales = [
  {
    nombre: "Cemento Argos Eco",
    categoria: "Cemento"
  },
  {
    nombre: "Cemento UNO",
    categoria: "Cemento"
  },
  {
    nombre: "Cemento Ultracem 6500 PSI",
    categoria: "Cemento estructural"
  },
  {
    nombre: "Cemento Gris 4,060 PSI Cemgua",
    categoria: "Cemento"
  },
  {
    nombre: "Cemento Ecocem 4,060 PSI",
    categoria: "Cemento"
  },
  {
    nombre: "Cemento Ultracem 4,060",
    categoria: "Cemento"
  },
  {
    nombre: "Arena",
    categoria: "Agregados"
  },
  {
    nombre: "Piedrín",
    categoria: "Agregados"
  }
];

const adoquines = [
  "Adoquín cuadrado 22x22x10 gris natural",
  "Adoquín rectangular 12x24x8 gris oscuro",
  "Adoquín rectangular colores",
  "Adoquín cuadrado 22x22x8 color gris natural",
  "Adoquín rectangular 12x24x8 color gris natural",
  "Adoquín cuadrado 22x22x8 color gris oscuro",
  "Adoquín cuadrado colores ",
  "Adoquín cuadrado 22x22x10 gris oscuro",
  "Adoquín tipo cruz 210 kg tráfico liviano",
  "Adoquín tipo cruz 280 kg tráfico pesado"
];

// Elementos principales del catálogo.
const productGrid = document.getElementById("productGrid");
const materialsGrid = document.getElementById("materialsGrid");
const adoquinesGrid = document.getElementById("adoquinesGrid");
const searchInput = document.getElementById("productSearch");
const emptyState = document.getElementById("emptyState");
const catalogStatus = document.getElementById("catalogStatus");
const filterButtons = [...document.querySelectorAll(".filter")];

let activeFilter = "todos";

// Normaliza el texto para buscar con o sin tildes.
function normalizarTexto(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

// Crear una tarjeta de producto.
function createProductCard(name, category, label, description) {
  const card = document.createElement("article");

  card.className = "product-card";
  card.dataset.category = category;
  card.dataset.name = name.toLocaleLowerCase("es");

  const visual = document.createElement("div");
  visual.className = "product-visual";

  const tag = document.createElement("span");
  tag.className = "product-tag";
  tag.textContent = label;

  const emoji = document.createElement("span");
  emoji.className = "emoji";
  emoji.setAttribute("aria-hidden", "true");
  emoji.textContent = "🧱";

  visual.append(tag, emoji);

  // Foto del producto (si no existe, queda el ícono).
  const rutas = imagenesPersonalizadas[name]
    ? [imagenesPersonalizadas[name]]
    : EXTENSIONES_IMAGEN.map(
        (ext) => `${CARPETA_IMAGENES}${crearNombreArchivo(name)}.${ext}`
      );

  const foto = document.createElement("img");
  foto.className = "product-img";
  foto.alt = name;
  foto.loading = "lazy";
  foto.decoding = "async";

  let intento = 0;
  foto.addEventListener("load", () => visual.classList.add("has-image"));
  foto.addEventListener("error", () => {
    intento++;
    if (intento < rutas.length) {
      foto.src = rutas[intento];
    } else {
      foto.remove();
    }
  });
  foto.src = rutas[0];
  visual.prepend(foto);

  const content = document.createElement("div");
  content.className = "product-content";

  const categoryLabel = document.createElement("span");
  categoryLabel.className = "product-category";
  categoryLabel.textContent = label;

  const title = document.createElement("h3");
  title.textContent = name;

  const paragraph = document.createElement("p");
  paragraph.textContent = description;

  const actions = document.createElement("div");
  actions.className = "product-actions";

  const addButton = document.createElement("button");
  addButton.className = "btn btn-primary quote-product";
  addButton.type = "button";
  addButton.dataset.product = name;
  addButton.textContent = "Añadir a cotización +";

  actions.appendChild(addButton);
  content.append(categoryLabel, title, paragraph, actions);
  card.append(visual, content);

  return card;
}

// Generar los 21 productos de Block.
blocks.forEach((name) => {
  productGrid.appendChild(
    createProductCard(
      name,
      "block",
      "Block",
      "Consulta disponibilidad y especificaciones para tu proyecto."
    )
  );
});

// Generar cementos y agregados.
materiales.forEach((item) => {
  materialsGrid.appendChild(
    createProductCard(
      item.nombre,
      "materiales",
      item.categoria,
      "Consulta disponibilidad y solicita una cotización para tu obra."
    )
  );
});

// Generar los adoquines en su propio contenedor.
adoquines.forEach((name) => {
  adoquinesGrid.appendChild(
    createProductCard(
      name,
      "adoquines",
      "Adoquines",
      "Consulta disponibilidad y características para tu proyecto."
    )
  );
});

// Reunir las tarjetas después de crearlas.
const productCards = [
  ...productGrid.querySelectorAll(".product-card"),
  ...materialsGrid.querySelectorAll(".product-card"),
  ...adoquinesGrid.querySelectorAll(".product-card")
];

// Asociar cada categoría con su encabezado y contenedor.
const sections = [
  {
    category: "block",
    heading: document.getElementById("seccion-block"),
    grid: productGrid
  },
  {
    category: "materiales",
    heading: document.getElementById("seccion-materiales"),
    grid: materialsGrid
  },
  {
    category: "adoquines",
    heading: document.getElementById("seccion-adoquines"),
    grid: adoquinesGrid
  }
];

// Búsqueda y filtros.
function updateProducts() {
  const termino = normalizarTexto(searchInput.value);
  let cantidadVisible = 0;

  productCards.forEach((card) => {
    // Buscar en el nombre, categoría y contenido completo.
    const nombre = card.dataset.name || "";
    const categoria = card.dataset.category || "";
    const contenido = card.textContent || "";

    const textoProducto = normalizarTexto(
      `${nombre} ${categoria} ${contenido}`
    );

    // Permitir buscar palabras parciales y sin tildes.
    const coincideBusqueda =
      termino === "" ||
      termino.split(/\s+/).every((palabra) =>
        textoProducto.includes(palabra)
      );

    const coincideCategoria =
      activeFilter === "todos" ||
      categoria === activeFilter;

    const mostrar = coincideBusqueda && coincideCategoria;

    // Usar display directamente para evitar conflictos con el CSS.
    card.style.display = mostrar ? "flex" : "none";

    if (mostrar) {
      cantidadVisible++;
    }
  });

  // Mostrar u ocultar cada sección según sus resultados.
  sections.forEach((section) => {
    const tieneResultados = [
      ...section.grid.querySelectorAll(".product-card")
    ].some((card) => card.style.display !== "none");

    section.heading.style.display =
      tieneResultados ? "" : "none";

    section.grid.style.display =
      tieneResultados ? "" : "none";
  });

  // Estado accesible para lectores de pantalla.
  if (catalogStatus) {
    catalogStatus.textContent = `${cantidadVisible} ${cantidadVisible === 1 ? "producto encontrado" : "productos encontrados"}`;
  }

  // Mensaje cuando no hay coincidencias.
  emptyState.style.display =
    cantidadVisible === 0 ? "block" : "none";
}

// Activar botones de filtro.
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });

    updateProducts();
  });
});

// Buscar mientras se escribe.
searchInput.addEventListener("input", updateProducts);

// El menú móvil (3 líneas) lo maneja script.js, igual que en index.html.

// Año automático del pie de página.
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Mostrar todo el catálogo al cargar.
updateProducts();

// ---------------------------------------------------------------
// Carrito de cotización: selección, cantidades y datos del cliente.
// Los datos permanecen en el navegador; el envío se realiza por WhatsApp.
// ---------------------------------------------------------------
(() => {
  const productOverlay = document.getElementById("productOverlay");
  const cartOverlay = document.getElementById("cartOverlay");
  const openCartButton = document.getElementById("openQuoteCart");
  if (!productOverlay || !cartOverlay) return;

  const STORAGE_KEY = "superblock_quote_cart_v1";
  let quoteCart = [];
  try {
    quoteCart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(quoteCart)) quoteCart = [];
  } catch (_) { quoteCart = []; }

  let selectedProduct = null;
  const pickerTitle = document.getElementById("pickerTitle");
  const pickerImage = document.getElementById("pickerImage");
  const pickerQty = document.getElementById("pickerQty");
  const pickerDescription = document.getElementById("pickerDescription");
  const colorPickerField = document.getElementById("colorPickerField");
  const pickerColor = document.getElementById("pickerColor");
  const cartItems = document.getElementById("quoteCartItems");
  const cartCount = document.getElementById("quoteCartCount");

  const saveCart = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(quoteCart)); } catch (_) {}
    renderCart();
  };
  const safeText = (value) => String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));

  function showOverlay(overlay) {
    overlay.hidden = false;
    document.body.classList.add("quote-modal-open");
    const close = overlay.querySelector(".quote-close");
    if (close) close.focus();
  }
  function hideOverlay(overlay) {
    overlay.hidden = true;
    if (productOverlay.hidden && cartOverlay.hidden) {
      document.body.classList.remove("quote-modal-open");
    }
  }
  function openPicker(card) {
    const name = card.querySelector("h3")?.textContent?.trim() || card.dataset.name || "";
    const image = card.querySelector(".product-img");
    selectedProduct = { name, image: image?.getAttribute("src") || "", category: card.dataset.category || "" };
    const needsColor = normalizarTexto(name) === normalizarTexto("Adoquín cuadrado colores");
    colorPickerField.hidden = !needsColor;
    pickerColor.required = needsColor;
    pickerColor.value = "";
    pickerTitle.textContent = name;
    pickerQty.value = "1";
    pickerDescription.textContent = "Indica cuántas unidades deseas incluir en tu solicitud de cotización.";
    pickerImage.innerHTML = "";
    if (selectedProduct.image) {
      const img = document.createElement("img");
      img.src = selectedProduct.image;
      img.alt = name;
      pickerImage.appendChild(img);
    } else {
      pickerImage.textContent = "🧱";
    }
    showOverlay(productOverlay);
  }

  // La imagen o el botón de cada tarjeta abren el selector de cantidad.
  document.addEventListener("click", (event) => {
    const card = event.target.closest(".product-card");
    if (!card) return;
    if (event.target.closest(".quote-product") || event.target.closest(".product-visual") || event.target.closest(".product-img")) {
      event.preventDefault();
      openPicker(card);
    }
  });

  document.querySelectorAll(".product-visual").forEach((visual) => {
    visual.setAttribute("role", "button");
    visual.setAttribute("tabindex", "0");
    visual.setAttribute("aria-label", "Seleccionar producto");
    visual.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const card = visual.closest(".product-card");
        if (card) openPicker(card);
      }
    });
  });

  document.querySelectorAll("[data-picker-step]").forEach((button) => {
    button.addEventListener("click", () => {
      pickerQty.value = Math.max(1, (Number(pickerQty.value) || 1) + Number(button.dataset.pickerStep));
    });
  });
  pickerQty.addEventListener("change", () => {
    pickerQty.value = Math.max(1, Math.floor(Number(pickerQty.value) || 1));
  });

  document.getElementById("pickerAdd").addEventListener("click", () => {
    if (!selectedProduct) return;
    const quantity = Math.max(1, Math.floor(Number(pickerQty.value) || 1));
    const needsColor = normalizarTexto(selectedProduct.name) === normalizarTexto("Adoquín cuadrado colores");
    const color = needsColor ? pickerColor.value : "";
    if (needsColor && !color) {
      pickerColor.focus();
      pickerColor.setCustomValidity("Selecciona el color que deseas cotizar.");
      pickerColor.reportValidity();
      pickerColor.setCustomValidity("");
      return;
    }
    const existing = quoteCart.find(item => item.name === selectedProduct.name && (item.color || "") === color);
    if (existing) existing.quantity += quantity;
    else quoteCart.push({ ...selectedProduct, color, quantity });
    saveCart();
    hideOverlay(productOverlay);
    openCartButton.classList.add("has-items");
    openCartButton.setAttribute("aria-label", `Abrir carrito con ${quoteCart.length} productos`);
  });

  function renderCart() {
    const totalUnits = quoteCart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalUnits;
    if (!quoteCart.length) {
      cartItems.innerHTML = '<p class="cart-empty">Aún no has agregado productos. Toca una imagen del catálogo para comenzar.</p>';
      return;
    }
    cartItems.innerHTML = quoteCart.map((item, index) => `
      <article class="cart-item">
        <div class="cart-item-thumb">${item.image ? `<img src="${safeText(item.image)}" alt="">` : "🧱"}</div>
        <div class="cart-item-info"><strong>${safeText(item.name)}</strong><small>${safeText(item.category)}${item.color ? ` · Color: ${safeText(item.color)}` : ""}</small>
          <div class="cart-quantity">
            <button type="button" data-cart-step="-1" data-index="${index}" aria-label="Restar una unidad">−</button>
            <input type="number" min="1" step="1" value="${item.quantity}" data-cart-qty="${index}" aria-label="Cantidad de ${safeText(item.name)}">
            <button type="button" data-cart-step="1" data-index="${index}" aria-label="Sumar una unidad">+</button>
          </div>
        </div>
        <button type="button" class="cart-remove" data-remove="${index}" aria-label="Quitar ${safeText(item.name)}">×</button>
      </article>`).join("");
  }

  cartItems.addEventListener("click", (event) => {
    const step = event.target.closest("[data-cart-step]");
    const remove = event.target.closest("[data-remove]");
    if (step) {
      const item = quoteCart[Number(step.dataset.index)];
      if (item) item.quantity = Math.max(1, item.quantity + Number(step.dataset.cartStep));
      saveCart();
    }
    if (remove) {
      quoteCart.splice(Number(remove.dataset.remove), 1);
      saveCart();
    }
  });
  cartItems.addEventListener("change", (event) => {
    const input = event.target.closest("[data-cart-qty]");
    if (!input) return;
    const item = quoteCart[Number(input.dataset.cartQty)];
    if (item) item.quantity = Math.max(1, Math.floor(Number(input.value) || 1));
    saveCart();
  });

  openCartButton.addEventListener("click", () => {
    renderCart();
    showOverlay(cartOverlay);
  });
  document.querySelector("[data-close-picker]").addEventListener("click", () => hideOverlay(productOverlay));
  document.querySelector("[data-close-cart]").addEventListener("click", () => hideOverlay(cartOverlay));
  [productOverlay, cartOverlay].forEach(overlay => overlay.addEventListener("click", event => {
    if (event.target === overlay) hideOverlay(overlay);
  }));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      hideOverlay(productOverlay);
      hideOverlay(cartOverlay);
    }
  });

  document.getElementById("quoteRequestForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!quoteCart.length) {
      alert("Agrega al menos un producto antes de enviar la solicitud.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const name = String(form.get("customerName") || "").trim();
    const destination = String(form.get("destination") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    if (!name || !destination || !phone) return;

    const lines = quoteCart.map(item => `• ${item.name}${item.color ? ` — Color: ${item.color}` : ""} — Cantidad: ${item.quantity}`).join("\n");
    const message = [
      "Hola Super Block, deseo solicitar una cotización.",
      "",
      `Nombre del cliente: ${name}`,
      `Destino: ${destination}`,
      `Teléfono: ${phone}`,
      "",
      "Productos solicitados:",
      lines,
      "",
      "Por favor, confirmar disponibilidad y precios. Gracias."
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });

  renderCart();
})();
