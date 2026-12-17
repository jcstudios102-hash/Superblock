document.addEventListener("DOMContentLoaded", () => {
    // La barra de navegación se vuelve una cápsula translúcida al bajar la página.
    const encabezado = document.querySelector(".site-header");
    if (encabezado) {
        const actualizarEncabezado = () => {
            encabezado.classList.toggle("is-scrolled", window.scrollY > 36);
        };
        actualizarEncabezado();
        window.addEventListener("scroll", actualizarEncabezado, { passive: true });
    }
    // Lista dinámica de productos para el formulario de cotización
const selectorProducto = document.querySelector("#product");

if (selectorProducto) {
    // Guardar las opciones adicionales
    const opcionesAdicionales = [
        {
            value: "Soluciones para mi obra",
            text: "Soluciones para mi obra"
        },
        {
            value: "Otro / necesito asesoría",
            text: "Otro / necesito asesoría"
        }
    ];

    function cargarProductos() {
        // Obtener los productos publicados en las tarjetas
        const enlacesProductos = document.querySelectorAll(
            ".product-card [data-product]"
        );

        // Recordar el producto seleccionado
        const seleccionAnterior = selectorProducto.value;

        // Limpiar el desplegable
        selectorProducto.innerHTML = "";

        // Agregar opción inicial
        const opcionInicial = document.createElement("option");
        opcionInicial.value = "";
        opcionInicial.textContent = "Selecciona una opción";
        selectorProducto.appendChild(opcionInicial);

        // Evitar productos repetidos
        const productos = new Set();

        enlacesProductos.forEach((enlace) => {
            const nombreProducto = enlace.dataset.product?.trim();

            if (nombreProducto) {
                productos.add(nombreProducto);
            }
        });

        // Crear una opción por cada producto encontrado
        productos.forEach((nombreProducto) => {
            const opcion = document.createElement("option");
            opcion.value = nombreProducto;
            opcion.textContent = nombreProducto;
            selectorProducto.appendChild(opcion);
        });

        // Agregar opciones adicionales
        opcionesAdicionales.forEach((producto) => {
            const opcion = document.createElement("option");
            opcion.value = producto.value;
            opcion.textContent = producto.text;
            selectorProducto.appendChild(opcion);
        });

        // Mantener la selección anterior si todavía existe
        if (
            [...selectorProducto.options].some(
                (opcion) => opcion.value === seleccionAnterior
            )
        ) {
            selectorProducto.value = seleccionAnterior;
        }
    }

    cargarProductos();
}
    // Menú de navegación adaptable
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const abierto = mainNav.classList.toggle("is-open");
            menuToggle.classList.toggle("is-open", abierto);
            menuToggle.setAttribute("aria-expanded", String(abierto));
            menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
            document.body.classList.toggle("menu-open", abierto);
        });
        mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
            mainNav.classList.remove("is-open");
            menuToggle.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
            document.body.classList.remove("menu-open");
        }));
        // Cerrar el menú al tocar fuera de él
        document.addEventListener("click", (event) => {
            if (mainNav.classList.contains("is-open") && !mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
                mainNav.classList.remove("is-open");
                menuToggle.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Abrir menú");
                document.body.classList.remove("menu-open");
            }
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                mainNav.classList.remove("is-open");
                menuToggle.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Abrir menú");
                document.body.classList.remove("menu-open");
            }
        });
    }

    // Botones para consultar productos
    const botonesProducto = document.querySelectorAll(
        "[data-producto]"
    );

    botonesProducto.forEach((boton) => {
        boton.addEventListener("click", () => {
            const producto = boton.dataset.producto;
            const campoProducto = document.querySelector("#producto");

            if (campoProducto) {
                campoProducto.value = producto;
            }

            const contacto = document.querySelector("#contacto");

            if (contacto) {
                contacto.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Formulario de contacto
    const formulario = document.querySelector("#contact-form");

    if (formulario) {
        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault();

            if (!formulario.checkValidity()) {
                formulario.reportValidity();
                return;
            }

            const datos = new FormData(formulario);

            const nombre = datos.get("nombre") || "";
            const correo = datos.get("correo") || "";
            const telefono = datos.get("telefono") || "";
            const producto = datos.get("producto") || "";
            const mensaje = datos.get("mensaje") || "";

            const destinatario = "superblock113@gmail.com";

            const asunto = encodeURIComponent(
                `Consulta de ${nombre} - Super Block`
            );

            const cuerpo = encodeURIComponent(
                `Nombre: ${nombre}\n` +
                `Correo: ${correo}\n` +
                `Teléfono: ${telefono}\n` +
                `Producto: ${producto}\n\n` +
                `Mensaje:\n${mensaje}`
            );

            const enlaceCorreo =
                `mailto:${destinatario}?subject=${asunto}&body=${cuerpo}`;

            window.location.href = enlaceCorreo;
        });
    }

    // Año automático en el pie de página
    const elementoAnio = document.querySelector("#year");

    if (elementoAnio) {
        elementoAnio.textContent = new Date().getFullYear();
    }
});


document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector("#quoteForm");

    const whatsapp = document.querySelector("#sendWhatsApp");
    const correo = document.querySelector("#sendEmail");

    if (!formulario) return;

    // Número de WhatsApp de Super Block
    const numeroWhatsApp = "50244562034";

    // Correo de Super Block
    const correoDestino = "superblock113@gmail.com";

    function obtenerCotizacion() {
        if (!formulario.reportValidity()) {
            return null;
        }

        const datos = new FormData(formulario);

        const nombre = datos.get("name") || "";
        const telefono = datos.get("phone") || "";
        const email = datos.get("email") || "No proporcionado";
        const producto = datos.get("product") || "Por definir";
        const mensaje = datos.get("message") || "";

        return (
            "SOLICITUD DE COTIZACIÓN - SUPER BLOCK\n\n" +
            "Nombre: " + nombre + "\n" +
            "Teléfono: " + telefono + "\n" +
            "Correo: " + email + "\n" +
            "Producto: " + producto + "\n\n" +
            "Detalles del proyecto:\n" + mensaje
        );
    }

    // Enviar por WhatsApp
    if (whatsapp) {
        whatsapp.addEventListener("click", () => {
            const texto = obtenerCotizacion();

            if (!texto) return;

            const url =
                "https://wa.me/" + numeroWhatsApp +
                "?text=" + encodeURIComponent(texto);

            window.open(url, "_blank", "noopener,noreferrer");
        });
    }

    // Enviar por correo electrónico
    if (correo) {
        correo.addEventListener("click", () => {
            const texto = obtenerCotizacion();

            if (!texto) return;

            const asunto = encodeURIComponent(
                "Nueva cotización - Super Block"
            );

            const cuerpo = encodeURIComponent(texto);

            window.location.href =
                "mailto:" + correoDestino +
                "?subject=" + asunto +
                "&body=" + cuerpo;
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("product");

    if (!select) return;

    // Leer los productos de las tarjetas de la página
    function actualizarProductos() {
        const productos = [
            ...document.querySelectorAll(".product-card [data-product]")
        ]
        .map(elemento => elemento.dataset.product.trim())
        .filter(Boolean);

        // Evitar productos repetidos
        const listaUnica = [...new Set(productos)];

        // Conservar el producto seleccionado
        const seleccionado = select.value;

        select.innerHTML = `
            <option value="">Selecciona un producto</option>
        `;

        listaUnica.forEach(producto => {
            const opcion = document.createElement("option");
            opcion.value = producto;
            opcion.textContent = producto;
            select.appendChild(opcion);
        });

        // Opciones adicionales
        [
            ,
            "Otro / necesito asesoría"
        ].forEach(producto => {
            const opcion = document.createElement("option");
            opcion.value = producto;
            opcion.textContent = producto;
            select.appendChild(opcion);
        });

        if ([...select.options].some(o => o.value === seleccionado)) {
            select.value = seleccionado;
        }
    }

    actualizarProductos();

    // Seleccionar automáticamente el producto al pulsar su tarjeta
    document.querySelectorAll("[data-product]").forEach(elemento => {
        elemento.addEventListener("click", () => {
            const producto = elemento.dataset.product;

            if ([...select.options].some(o => o.value === producto)) {
                select.value = producto;
            }
        });
    });
});



// Redes sociales flotantes: compatible con pantallas táctiles.
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("floatingSocial");
  if (!container) return;
  const items = [...container.querySelectorAll(".social-item")];
  const closeAll = () => items.forEach(item => {
    item.classList.remove("open");
    const button = item.querySelector(".social-btn");
    if (button) button.setAttribute("aria-expanded", "false");
  });
  items.forEach(item => {
    const button = item.querySelector(".social-btn");
    if (!button) return;
    button.addEventListener("click", event => {
      event.preventDefault(); event.stopPropagation();
      const shouldOpen = !item.classList.contains("open");
      closeAll();
      if (shouldOpen) { item.classList.add("open"); button.setAttribute("aria-expanded", "true"); }
    });
  });
  document.addEventListener("click", event => { if (!container.contains(event.target)) closeAll(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeAll(); });
});


// Ubicación: el mapa de Contacto se extiende al tocarlo.
document.addEventListener("DOMContentLoaded", () => {
  const abrirBtn = document.getElementById("locationToggle");
  const cerrarBtn = document.getElementById("locationClose");
  const panel = document.getElementById("locationPanel");
  if (!abrirBtn || !panel) return;

  const texto = abrirBtn.querySelector(".location-preview__hint-text");

  function cambiar(abrir) {
    panel.classList.toggle("is-open", abrir);
    abrirBtn.setAttribute("aria-expanded", String(abrir));
    if (texto) texto.textContent = abrir ? "Toca para cerrar" : "Toca para ampliar";
    if (abrir) {
      // Se espera a que termine la animación para que el desplazamiento llegue completo.
      setTimeout(() => panel.scrollIntoView({ behavior: "smooth", block: "start" }), 500);
    }
  }

  abrirBtn.addEventListener("click", () => cambiar(!panel.classList.contains("is-open")));

  if (cerrarBtn) {
    cerrarBtn.addEventListener("click", () => {
      cambiar(false);
      abrirBtn.scrollIntoView({ behavior: "smooth", block: "center" });
      abrirBtn.focus({ preventScroll: true });
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel.classList.contains("is-open")) cambiar(false);
  });

  // Si entran con el enlace ...#ubicacion, el mapa se abre solo.
  if (location.hash === "#ubicacion") cambiar(true);
});


// Proyectos: carrusel automático (cada 2 s) y visor de fotos ampliadas.
document.addEventListener("DOMContentLoaded", () => {
  const visor = document.getElementById("lightbox");
  const visorImg = visor && visor.querySelector(".lightbox__img");
  const visorCount = visor && visor.querySelector(".lightbox__count");
  let fotos = [], actual = 0, abierto = false;

  // Si una foto no carga, se prueba el mismo nombre con otras extensiones
  // (por ejemplo foto-2.jpeg, foto-2.png, foto-2.JPG) antes de darla por perdida.
  const EXTENSIONES = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG", "WEBP"];
  const alternativas = (img) => {
    const original = img.dataset.srcOriginal || img.getAttribute("src");
    img.dataset.srcOriginal = original;
    const base = original.replace(/\.[^./?#]+(\?.*)?$/, "");
    const probadas = (img.dataset.probadas || "").split("|").filter(Boolean);
    probadas.push(img.getAttribute("src"));
    img.dataset.probadas = probadas.join("|");
    const proxima = EXTENSIONES.map((e) => base + "." + e).find((r) => !probadas.includes(r));
    return proxima || null;
  };

  // Carruseles
  document.querySelectorAll("[data-carousel]").forEach((c) => {
    let slides = [...c.querySelectorAll(".carousel__slide")];
    let dots = [...c.querySelectorAll(".carousel__dot")];
    let i = 0, timer = null;

    const ir = (n) => {
      if (!slides.length) return;
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
      dots.forEach((d, k) => d.classList.toggle("is-active", k === i));
    };
    // Una foto está lista cuando ya se descargó y se puede dibujar.
    const lista = (slide) => { const im = slide.querySelector("img"); return !!im && im.complete && im.naturalWidth > 0; };
    // Pasa a la siguiente foto YA cargada; si alguna sigue descargando se salta
    // (así nunca se muestra una diapositiva en blanco) y entra cuando termine.
    const siguiente = () => {
      for (let paso = 1; paso < slides.length; paso++) {
        const n = (i + paso) % slides.length;
        if (lista(slides[n])) { ir(n); return; }
      }
    };
    const iniciar = () => { clearInterval(timer); timer = setInterval(() => { if (!abierto && !document.hidden) siguiente(); }, 2000); };

    // Si una foto no carga (nombre o ruta incorrecta), se quita del carrusel
    // para que no aparezca una diapositiva vacía y las demás sigan rotando.
    const quitar = (slide) => {
      const k = slides.indexOf(slide);
      if (k === -1) return;
      console.warn("Carrusel: no se pudo cargar", slide.querySelector("img")?.getAttribute("src"));
      slides.splice(k, 1);
      const punto = dots.splice(k, 1)[0];
      slide.remove();
      if (punto) punto.remove();
      // Los puntos que quedan deben seguir llevando a su foto
      dots.forEach((d, n) => { d.onclick = () => { ir(n); iniciar(); }; d.setAttribute("aria-label", "Ir a la foto " + (n + 1)); });
      if (slides.length <= 1) c.querySelector(".carousel__dots")?.remove();
      ir(Math.min(i, slides.length - 1));
    };
    [...slides].forEach((slide) => {
      const img = slide.querySelector("img");
      if (!img) return;
      // Las fotos ocultas no deben esperar a "carga diferida": se descargan desde el inicio.
      img.loading = "eager";
      const fallo = () => {
        const siguiente = alternativas(img);
        if (siguiente) img.src = siguiente; else quitar(slide);
      };
      // El aviso de error se escucha siempre (cada intento nuevo puede fallar de nuevo);
      // si la foto ya había fallado antes de llegar aquí, se reintenta de inmediato.
      img.addEventListener("error", fallo);
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) fallo();
    });

    dots.forEach((d, k) => { d.onclick = () => { ir(k); iniciar(); }; });
    ir(0);
    iniciar();
  });

  document.querySelectorAll(".project-card:not(:has([data-carousel])) .project-media img").forEach((img) => {
    const reintentar = () => { const s = alternativas(img); if (s) img.src = s; };
    img.addEventListener("error", reintentar);
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) reintentar();
  });

  if (!visor) return;
  const mostrar = () => {
    visorImg.src = fotos[actual].src;
    visorImg.alt = fotos[actual].alt;
    visorCount.textContent = fotos.length > 1 ? `${actual + 1} / ${fotos.length}` : "";
    visor.querySelectorAll(".lightbox__nav").forEach((b) => (b.style.display = fotos.length > 1 ? "" : "none"));
  };
  const abrir = (img) => {
    const grupo = img.closest(".project-media");
    fotos = [...grupo.querySelectorAll("img")];
    actual = Math.max(0, fotos.indexOf(img));
    abierto = true; visor.hidden = false; document.body.style.overflow = "hidden"; mostrar();
    visor.querySelector(".lightbox__close").focus();
  };
  const cerrar = () => { abierto = false; visor.hidden = true; document.body.style.overflow = ""; };
  const mover = (d) => { actual = (actual + d + fotos.length) % fotos.length; mostrar(); };

  document.querySelectorAll(".project-media img").forEach((img) => img.addEventListener("click", () => abrir(img)));
  visor.querySelector(".lightbox__close").addEventListener("click", cerrar);
  visor.querySelector(".lightbox__nav--prev").addEventListener("click", () => mover(-1));
  visor.querySelector(".lightbox__nav--next").addEventListener("click", () => mover(1));
  visor.addEventListener("click", (e) => { if (e.target === visor) cerrar(); });
  document.addEventListener("keydown", (e) => {
    if (!abierto) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowLeft") mover(-1);
    if (e.key === "ArrowRight") mover(1);
  });
});

// Animación "bloque que cae y se asienta" al hacer scroll
document.addEventListener("DOMContentLoaded", () => {
  const elementos = document.querySelectorAll(".reveal");

  if (!elementos.length) return;

  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  elementos.forEach((el) => observador.observe(el));
});