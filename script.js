/* ============================================================
   Hyper - Instituto de la Visión
   Lógica de interfaz:
     1. Navegación mobile (hamburguesa)
     2. Reels (reproducción automática en pantalla)
     3. Ticker de novedades
     5. Preferencias: idioma y modo claro/oscuro
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  console.log("Web cargada ✅");

  // Primero el idioma: el ticker y el nav copian/usan los textos ya traducidos
  initIdioma();
  initTema();
  initNav();
  initHomeVideo();
  initVideoModal();
  initReels();
  initMapaLoader();
  initWhatsApp();
  initReveal();
  initGauge();
  initAnalytics();
  initFaq();
  document.querySelectorAll(".ticker").forEach((t) => initTicker(t));
});

/* ------------------------------------------------------------
   0.b Acordeón de preguntas frecuentes (página de contacto)
   Un ítem abierto por vez. Botones nativos = accesible por
   teclado; se sincroniza aria-expanded para lectores de pantalla.
   ------------------------------------------------------------ */
function initFaq() {
  const items = document.querySelectorAll(".faq-item");
  if (!items.length) return;

  const botones = document.querySelectorAll(".faq-q");

  botones.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const abierto = item.classList.contains("abierto");

      // Cierra todos
      items.forEach((it) => {
        it.classList.remove("abierto");
        const b = it.querySelector(".faq-q");
        if (b) b.setAttribute("aria-expanded", "false");
      });

      // Abre el actual si estaba cerrado (toggle)
      if (!abierto) {
        item.classList.add("abierto");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* ------------------------------------------------------------
   0. Reveal al hacer scroll
   Aparición suave y escalonada de bloques. Respeta a quien
   prefiere menos movimiento y funciona aun sin IntersectionObserver.
   ------------------------------------------------------------ */
function initReveal() {
  const selectores = [
    ".info-home > *",
    ".title-vitality",
    ".card",
    ".reel",
    ".info-card",
    ".head-recharge > *",
    ".recharde-div",
    ".head-performance > *",
    ".li-performance",
    ".img-performance",
    ".contact-hero > *",
    ".sec-head",
    ".medios-panel",
    ".medio-card",
    ".ubic-bar",
    ".mapa-frame",
    ".turnos-text",
    ".turnos-img",
    ".faq-item",
  ];
  const elementos = document.querySelectorAll(selectores.join(","));
  if (!elementos.length) return;

  const sinMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Sin IntersectionObserver o con movimiento reducido: se muestra todo ya
  if (sinMovimiento || !("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("reveal", "is-visible"));
    return;
  }

  const obs = new IntersectionObserver(
    (entradas, observer) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const el = entrada.target;
        // Escalonado según posición dentro de su grupo
        const hermanos = Array.from(el.parentElement.children).filter((n) =>
          n.classList.contains("reveal")
        );
        const i = Math.max(0, hermanos.indexOf(el));
        el.style.transitionDelay = `${Math.min(i * 90, 360)}ms`;
        el.classList.add("is-visible");
        observer.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );

  elementos.forEach((el) => {
    el.classList.add("reveal");
    obs.observe(el);
  });
}

/* ------------------------------------------------------------
   0b. Indicador "100% Rendimiento"
   Al entrar en pantalla el anillo se llena y el número cuenta
   de 0 a 100 con la misma curva. Sin JS o con movimiento
   reducido se ve directamente lleno.
   ------------------------------------------------------------ */
function initGauge() {
  const sinMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (sinMovimiento || !("IntersectionObserver" in window)) return;

  const DURACION = 1800; // igual a la transition de .gauge-fill
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  document.querySelectorAll("[data-gauge]").forEach((gauge) => {
    const num = gauge.querySelector(".gauge-num");
    const final = parseInt(num.textContent, 10) || 100;

    gauge.classList.add("gauge-armado");
    num.textContent = "0";

    const obs = new IntersectionObserver(
      (entradas) => {
        if (!entradas[0].isIntersecting) return;
        obs.disconnect();

        // Un frame de margen para que el navegador pinte el estado vacío
        requestAnimationFrame(() => {
          gauge.classList.add("gauge-lleno");
          const inicio = performance.now();
          const paso = (ahora) => {
            const t = Math.min((ahora - inicio) / DURACION, 1);
            num.textContent = Math.round(easeOutCubic(t) * final);
            if (t < 1) requestAnimationFrame(paso);
            else gauge.classList.add("gauge-completo");
          };
          requestAnimationFrame(paso);
        });
      },
      { threshold: 0.6 }
    );
    obs.observe(gauge);
  });
}

/* ------------------------------------------------------------
   0c. Google Analytics: clics en los medios de contacto
   Envía un evento por cada intento de contacto, con la sección
   de la página desde donde se hizo. Si Analytics no está
   activo (pruebas locales o bloqueadores), no hace nada.
   ------------------------------------------------------------ */
function initAnalytics() {
  const tipoDeLink = (href) => {
    if (href.includes("wa.me/")) return "contacto_whatsapp";
    if (href.startsWith("tel:")) return "contacto_telefono";
    if (href.startsWith("mailto:")) return "contacto_email";
    if (href.includes("institutodelavision.com/turno")) return "solicitar_turno";
    return null;
  };

  const ubicacion = (el) => {
    if (el.closest(".wa-widget")) return "widget_whatsapp";
    if (el.closest("footer")) return "footer";
    if (el.closest("header")) return "header";
    const seccion = el.closest("section[id], section[aria-label], section");
    return seccion?.id || seccion?.getAttribute("aria-label") || "pagina";
  };

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link || typeof gtag !== "function") return;
    const evento = tipoDeLink(link.getAttribute("href"));
    if (!evento) return;
    gtag("event", evento, {
      ubicacion: ubicacion(link),
      pagina: location.pathname,
    });
  });
}

/* ------------------------------------------------------------
   1. Navegación mobile
   ------------------------------------------------------------ */
function initNav() {
  const nav = document.querySelector(".nav");
  const toggle = nav?.querySelector(".nav-toggle");
  if (!nav || !toggle) return;

  const setEstado = (abierto) => {
    nav.classList.toggle("abierto", abierto);
    toggle.setAttribute("aria-expanded", String(abierto));
    toggle.setAttribute("aria-label", t(abierto ? "nav.cerrar" : "nav.abrir"));
  };

  // Al cambiar de idioma, actualizo la etiqueta del botón
  document.addEventListener("idioma:cambio", () =>
    setEstado(nav.classList.contains("abierto"))
  );
  setEstado(false);

  // Abrir / cerrar con el botón
  toggle.addEventListener("click", () =>
    setEstado(!nav.classList.contains("abierto"))
  );

  // Cerrar al tocar un link del menú
  nav.querySelectorAll(".nav-menu a").forEach((a) =>
    a.addEventListener("click", () => setEstado(false))
  );

  // Cerrar al tocar fuera del nav
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target)) setEstado(false);
  });

  // Cerrar con la tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setEstado(false);
  });
}

/* ------------------------------------------------------------
   2. Reels
   Se reproducen (sin sonido) solo mientras están en pantalla.
   Con movimiento reducido no arrancan solos: quedan los controles.
   ------------------------------------------------------------ */
/* ------------------------------------------------------------
   Video del inicio
   - Con "reducir movimiento" o "ahorro de datos": queda la portada quieta.
   - Se pausa cuando sale de pantalla (ahorra batería y CPU).
   - Si el navegador bloquea el autoplay (ej. iOS en modo bajo
     consumo), simplemente se ve la portada.
   ------------------------------------------------------------ */
function initHomeVideo() {
  const video = document.querySelector(".home-video");
  if (!video) return;

  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ahorroDatos = navigator.connection?.saveData === true;

  if (sinMovimiento || ahorroDatos) {
    video.removeAttribute("autoplay");
    video.pause();
    video.preload = "none";
    return;
  }

  const reproducir = () => video.play().catch(() => {});

  if (!("IntersectionObserver" in window)) {
    reproducir();
    return;
  }

  new IntersectionObserver(
    ([entrada]) => (entrada.isIntersecting ? reproducir() : video.pause()),
    { threshold: 0.25 }
  ).observe(video);
}

/* ------------------------------------------------------------
   Visor del video a pantalla completa
   Se abre al tocar el video del inicio, con una animación que lo
   "agranda" desde su lugar. Pensado para que sea fácil de salir:
   botón grande "Cerrar", tecla Esc, tocar fuera del video o el
   botón ATRÁS del teléfono/navegador (se usa el historial).
   ------------------------------------------------------------ */
function initVideoModal() {
  const modal = document.getElementById("video-modal");
  const disparador = document.querySelector(".video-ampliar");
  if (!modal || !disparador) return;

  const heroVideo = document.querySelector(".home-video");
  const player = modal.querySelector(".video-modal-player");
  const btnCerrar = modal.querySelector(".video-modal-cerrar");
  const btnPausa = modal.querySelector(".video-modal-pausa");
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FUENTE_HD = "./videos/video_home.mp4";

  let abierto = false;
  let ultimoFoco = null;

  /* Botón Pausar / Reproducir */
  const actualizarPausa = () => {
    const pausado = player.paused;
    btnPausa.querySelector("i").className = pausado ? "fa-solid fa-play" : "fa-solid fa-pause";
    btnPausa.querySelector(".video-modal-pausa-txt").textContent =
      t(pausado ? "video.reproducir" : "video.pausar");
  };
  const alternarPausa = () => (player.paused ? player.play().catch(() => {}) : player.pause());

  player.addEventListener("play", actualizarPausa);
  player.addEventListener("pause", actualizarPausa);
  document.addEventListener("idioma:cambio", actualizarPausa);

  /* Animación: el video crece desde su posición en la página (o vuelve a ella) */
  const animar = (volver) => {
    if (sinMovimiento || !player.animate) return null;
    const desde = disparador.getBoundingClientRect();
    const hasta = player.getBoundingClientRect();
    if (!hasta.width || !desde.width) return null;
    const dx = desde.left + desde.width / 2 - (hasta.left + hasta.width / 2);
    const dy = desde.top + desde.height / 2 - (hasta.top + hasta.height / 2);
    const escala = desde.width / hasta.width;
    const cuadros = [
      { transform: `translate(${dx}px, ${dy}px) scale(${escala})` },
      { transform: "none" },
    ];
    return player.animate(volver ? cuadros.reverse() : cuadros, {
      duration: volver ? 320 : 450,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    });
  };

  /* Continúa desde el mismo segundo que se estaba viendo */
  const sincronizar = (destino, origen) => {
    if (!origen) return;
    const ir = () => {
      try { destino.currentTime = origen.currentTime; } catch (e) { /* sin metadata aún */ }
    };
    if (destino.readyState >= 1) ir();
    else destino.addEventListener("loadedmetadata", ir, { once: true });
  };

  function abrir() {
    if (abierto) return;
    abierto = true;
    ultimoFoco = document.activeElement;

    if (!player.getAttribute("src")) {
      player.src = FUENTE_HD;
      player.preload = "auto";
    }
    sincronizar(player, heroVideo);
    heroVideo?.pause();

    modal.hidden = false;
    document.documentElement.classList.add("modal-abierto");
    requestAnimationFrame(() => {
      modal.classList.add("abierto");
      animar(false);
    });

    player.play().catch(() => {});
    actualizarPausa();
    btnCerrar.focus({ preventScroll: true });

    // Una entrada en el historial: el botón ATRÁS cierra el visor en vez de salir de la web
    history.pushState({ videoModal: true }, "");
  }

  function cerrarVisor() {
    if (!abierto) return;
    abierto = false;
    modal.classList.remove("abierto");

    const terminar = () => {
      modal.hidden = true;
      player.pause();
      document.documentElement.classList.remove("modal-abierto");
      if (heroVideo?.autoplay) {
        sincronizar(heroVideo, player);
        heroVideo.play().catch(() => {});
      }
      ultimoFoco?.focus?.({ preventScroll: true });
    };

    const anim = animar(true);
    if (anim) anim.finished.then(terminar, terminar);
    else terminar();
  }

  // Cerrar con los botones: se vuelve atrás en el historial y "popstate" cierra el visor
  const cerrar = () => {
    if (history.state?.videoModal) history.back();
    else cerrarVisor();
  };

  window.addEventListener("popstate", () => {
    if (abierto) cerrarVisor();
  });

  disparador.addEventListener("click", abrir);
  btnPausa.addEventListener("click", alternarPausa);
  player.addEventListener("click", alternarPausa);
  modal.querySelectorAll("[data-cerrar-video]").forEach((el) => el.addEventListener("click", cerrar));

  modal.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      cerrar();
      return;
    }
    // Mantener el foco dentro del visor
    if (e.key === "Tab") {
      const focos = [btnCerrar, btnPausa];
      const i = focos.indexOf(document.activeElement);
      const siguiente = e.shiftKey ? (i <= 0 ? focos.length - 1 : i - 1) : (i + 1) % focos.length;
      e.preventDefault();
      focos[siguiente].focus();
    }
  });
}

function initReels() {
  const videos = document.querySelectorAll(".reel-video");
  if (!videos.length || !("IntersectionObserver" in window)) return;

  const sinMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (sinMovimiento) return;

  const obs = new IntersectionObserver(
    (entradas) => {
      entradas.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) target.play().catch(() => {});
        else target.pause();
      });
    },
    { threshold: 0.5 }
  );

  videos.forEach((v) => obs.observe(v));
}

/* ------------------------------------------------------------
   Loader del mapa de contacto
   Oculta la pantalla de carga cuando el iframe de Google Maps termina de cargar.
   ------------------------------------------------------------ */
function initMapaLoader() {
  document.querySelectorAll(".mapa-frame").forEach((wrap) => {
    const loader = wrap.querySelector(".ig-loader");
    const iframe = wrap.querySelector("iframe");
    if (!loader || !iframe) return;

    iframe.addEventListener("load", () => loader.classList.add("oculto"), { once: true });
  });
}

/* ------------------------------------------------------------
   3. Widget flotante de WhatsApp
   Abre / cierra el popup de chat.
   ------------------------------------------------------------ */
function initWhatsApp() {
  const widget = document.querySelector(".wa-widget");
  if (!widget) return;

  const fab = widget.querySelector(".wa-fab");
  const closeBtn = widget.querySelector(".wa-popup-close");
  const popup = widget.querySelector(".wa-popup");

  const setEstado = (abierto) => {
    widget.classList.toggle("abierto", abierto);
    fab?.setAttribute("aria-expanded", String(abierto));
    popup?.setAttribute("aria-hidden", String(!abierto));
  };

  fab?.addEventListener("click", () => setEstado(true));
  closeBtn?.addEventListener("click", () => setEstado(false));

  // Cerrar con la tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setEstado(false);
  });
}

/* ------------------------------------------------------------
   4. Ticker de novedades
   speed = píxeles por segundo
   ------------------------------------------------------------ */
function initTicker(ticker, speed = 70) {
  const track = ticker.querySelector(".ticker-track");
  if (!track) return;

  let contenido = track.innerHTML; // patrón que se repite
  let rafId = null;
  let paused = false;

  const crearGrupo = () => {
    const g = document.createElement("div");
    g.style.display = "flex";
    g.style.flexShrink = "0"; // que no se comprima
    g.innerHTML = contenido;
    return g;
  };

  function setup() {
    if (rafId) cancelAnimationFrame(rafId);
    track.innerHTML = "";

    // Necesito al menos dos grupos para medir la distancia real entre repeticiones
    const g1 = crearGrupo();
    const g2 = crearGrupo();
    track.append(g1, g2);

    // Distancia real entre el inicio de un grupo y el siguiente
    // (incluye gap, márgenes, espacios... lo que sea)
    const periodo =
      g2.getBoundingClientRect().left - g1.getBoundingClientRect().left;

    // Agrego grupos hasta cubrir la pantalla + un periodo extra
    while (track.scrollWidth < ticker.offsetWidth + periodo) {
      track.appendChild(crearGrupo());
    }

    let offset = 0;
    let last = null;

    const step = (t) => {
      if (last === null) last = t;
      const dt = (t - last) / 1000;
      last = t; // se actualiza siempre -> al reanudar no hay salto
      if (!paused) {
        offset -= speed * dt;
        if (offset <= -periodo) offset += periodo; // reinicio exacto, sin salto
        track.style.transform = `translateX(${offset}px)`;
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
  }

  // Pausa al pasar el mouse
  ticker.addEventListener("mouseenter", () => (paused = true));
  ticker.addEventListener("mouseleave", () => (paused = false));

  // Pausa cuando la pestaña no está visible (ahorra CPU)
  document.addEventListener("visibilitychange", () => {
    paused = document.hidden;
  });

  // Al cambiar de idioma los grupos ya vienen traducidos: tomo el primero
  // como nuevo patrón y re-mido (el texto cambia de largo)
  document.addEventListener("idioma:cambio", () => {
    if (track.firstElementChild) contenido = track.firstElementChild.innerHTML;
    setup();
  });

  // Re-mide si cambia el tamaño de la ventana (con debounce)
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setup, 200);
  });

  // Espero a que las fuentes carguen antes de medir
  if (document.fonts?.ready) {
    document.fonts.ready.then(setup);
  } else {
    setup();
  }
}

/* ------------------------------------------------------------
   5. Preferencias: idioma y modo claro/oscuro
   Se guardan en el navegador del visitante. Si el navegador no
   deja guardar (modo privado, etc.) la web funciona igual.
   ------------------------------------------------------------ */
const IDIOMAS = ["es", "en", "pt"];

// Textos originales en español, leídos del propio HTML (clave -> texto)
const textosOriginales = {};

const leerPref = (clave) => {
  try {
    return localStorage.getItem(clave);
  } catch {
    return null;
  }
};

const guardarPref = (clave, valor) => {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    /* sin almacenamiento: la preferencia dura hasta recargar */
  }
};

// Devuelve el texto de una clave en el idioma actual (o el original en español)
function t(clave) {
  // i18n.js define TRADUCCIONES; si no cargó, quedan los textos en español
  const dics = typeof TRADUCCIONES !== "undefined" ? TRADUCCIONES : {};
  const idioma = document.documentElement.lang;
  return dics[idioma]?.[clave] ?? dics.es?.[clave] ?? textosOriginales[clave] ?? clave;
}

function aplicarIdioma(idioma) {
  document.documentElement.lang = idioma;

  // Textos: data-i18n="clave"
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const clave = el.dataset.i18n;
    if (!(clave in textosOriginales)) textosOriginales[clave] = el.innerHTML;
    el.innerHTML = t(clave);
  });

  // Atributos: data-i18n-attr="alt:clave;title:otra-clave"
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(";").forEach((par) => {
      const [attr, clave] = par.split(":").map((s) => s.trim());
      if (!(clave in textosOriginales)) textosOriginales[clave] = el.getAttribute(attr);
      el.setAttribute(attr, t(clave));
    });
  });

  // Selector: marca la opción elegida y pone su bandera en el botón
  const actual = document.querySelector(`.lang-option[data-lang="${idioma}"]`);
  document.querySelectorAll(".lang-option").forEach((op) =>
    op.setAttribute("aria-checked", String(op === actual))
  );
  const toggle = document.querySelector(".lang-toggle");
  if (toggle && actual) {
    const bandera = toggle.querySelector(".flag");
    if (bandera) bandera.src = actual.querySelector(".flag").src;
    const etiqueta = `${t("prefs.idioma")}: ${actual.getAttribute("aria-label")}`;
    toggle.setAttribute("aria-label", etiqueta);
    toggle.setAttribute("title", etiqueta);
  }

  document.dispatchEvent(new CustomEvent("idioma:cambio"));
}

function initIdioma() {
  const guardado = leerPref("idioma");
  aplicarIdioma(IDIOMAS.includes(guardado) ? guardado : "es");

  const picker = document.querySelector(".lang-picker");
  const toggle = picker?.querySelector(".lang-toggle");
  if (!picker || !toggle) return;

  const opciones = [...picker.querySelectorAll(".lang-option")];

  const setAbierto = (abierto, enfocarOpcion = false) => {
    picker.classList.toggle("abierto", abierto);
    toggle.setAttribute("aria-expanded", String(abierto));
    if (abierto && enfocarOpcion) {
      const marcada = opciones.find((op) => op.getAttribute("aria-checked") === "true");
      (marcada ?? opciones[0])?.focus();
    }
  };

  const cerrarYVolver = () => {
    setAbierto(false);
    toggle.focus();
  };

  toggle.addEventListener("click", () =>
    setAbierto(!picker.classList.contains("abierto"), true)
  );

  // Flecha abajo sobre la bandera también abre la lista
  toggle.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setAbierto(true, true);
    }
  });

  opciones.forEach((op, i) => {
    op.addEventListener("click", () => {
      const idioma = op.dataset.lang;
      if (idioma !== document.documentElement.lang) {
        guardarPref("idioma", idioma);
        aplicarIdioma(idioma);
      }
      cerrarYVolver();
    });

    // Navegación con teclado dentro de la lista
    op.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const paso = e.key === "ArrowDown" ? 1 : -1;
        opciones[(i + paso + opciones.length) % opciones.length].focus();
      } else if (e.key === "Escape") {
        cerrarYVolver();
      } else if (e.key === "Tab") {
        setAbierto(false);
      }
    });
  });

  // Cerrar al tocar fuera del selector
  document.addEventListener("click", (e) => {
    if (!picker.contains(e.target)) setAbierto(false);
  });
}

function initTema() {
  const btn = document.querySelector(".theme-btn");
  if (!btn) return;

  const raiz = document.documentElement;
  const icono = btn.querySelector("i");

  // El tema guardado ya lo aplicó el script del <head>; acá solo sincronizo el botón
  const actualizarBoton = () => {
    const oscuro = raiz.dataset.theme === "dark";
    btn.setAttribute("aria-pressed", String(oscuro));
    if (icono) icono.className = `fa-solid ${oscuro ? "fa-sun" : "fa-moon"}`;
  };

  btn.addEventListener("click", () => {
    const oscuro = raiz.dataset.theme !== "dark";
    if (oscuro) raiz.dataset.theme = "dark";
    else delete raiz.dataset.theme;
    guardarPref("tema", oscuro ? "dark" : "light");
    actualizarBoton();
  });

  actualizarBoton();
}