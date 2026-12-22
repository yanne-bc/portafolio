// HEADER AUTOHIDE DEFINITIVO
let lastScrollTop = 0;
const mainHeader = document.querySelector('header');
const scrollThreshold = 40; // Sensibilidad para evitar saltos con roces leves

window.addEventListener('scroll', function() {
  let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  // Si estás arriba del todo, muestra siempre el header limpio
  if (currentScroll <= 0) {
    mainHeader.classList.remove('autohide');
    return;
  }

  // Detecta la dirección del scroll al superar el umbral establecido
  if (Math.abs(currentScroll - lastScrollTop) > scrollThreshold) {
    if (currentScroll > lastScrollTop) {
      // BAJAS: Oculta el header deslizándolo hacia arriba y cierra el menú móvil si estuviera abierto
      mainHeader.classList.add('autohide');
      if (typeof closeMenu === 'function') {
        closeMenu(); 
      }
    } else {
      // SUBES: Muestra el header de nuevo
      mainHeader.classList.remove('autohide');
    }
    lastScrollTop = currentScroll;
  }
});


// MENU DESPLEGABLE MEJORADO
var menuToggle = document.querySelector('.menu-toggle');
var navList = document.querySelector('.nav-list');

// 1. Crear o seleccionar el overlay (velo negro) dinámicamente
var overlay = document.querySelector('.menu-overlay');
if (!overlay) {
  overlay = document.createElement('div');
  overlay.className = 'menu-overlay';
  document.body.appendChild(overlay);
}

// Función para abrir/cerrar el menú
function toggleMenu() {
  var isActive = navList.classList.toggle('activo');
  menuToggle.classList.toggle('abierto', isActive);
  overlay.classList.toggle('activo', isActive);
  
  // Bloquear o desbloquear el scroll del body
  document.body.style.overflow = isActive ? 'hidden' : '';

  // Accesibilidad
  menuToggle.setAttribute('aria-expanded', isActive);
}

// Función para cerrar el menú
function closeMenu() {
  navList.classList.remove('activo');
  menuToggle.classList.remove('abierto');
  overlay.classList.remove('activo');
  document.body.style.overflow = '';
  menuToggle.setAttribute('aria-expanded', 'false');
}

// Evento click en el botón hamburguesa
menuToggle.addEventListener('click', toggleMenu);

// Cierre al hacer clic en el velo negro
overlay.addEventListener('click', closeMenu);

// Cierre al hacer clic en un enlace del menú
document.querySelectorAll('.nav-list a').forEach(function(link) {
  link.addEventListener('click', closeMenu);
});

// Cierre al presionar la tecla ESC (¡Gran detalle de UX!)
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeMenu();
  }
});




// CARPETA DESKTOP
var carpeta = document.querySelector(".carpeta-container");
var x = 1;
function abrirCarpeta() {
  if (x == 1) {
    carpeta.classList.add("abierta");
    x = 2;
  } else {
    carpeta.classList.remove("abierta");
    x = 1;
  }
}

// CARPETA MÓVIL
var slideActual = 0;
var slides = document.querySelectorAll(".carrusel-slide");
var dotsSlide = document.querySelectorAll(".carrusel-dot");
var track = document.querySelector(".carrusel-track");

function siguienteSlide() {
  slideActual = (slideActual + 1) % slides.length;
  track.style.transform = "translateX(-" + (slideActual * 100) + "%)";
  dotsSlide.forEach(function(d) { d.classList.remove("activo"); });
  dotsSlide[slideActual].classList.add("activo");
}

function anteriorSlide() {
  slideActual = (slideActual - 1 + slides.length) % slides.length;
  track.style.transform = "translateX(-" + (slideActual * 100) + "%)";
  dotsSlide.forEach(function(d) { d.classList.remove("activo"); });
  dotsSlide[slideActual].classList.add("activo");
}

// SWIPE TÁCTIL CARRUSEL
if (track) {
  var startX = 0;

  track.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', function(e) {
    var diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        siguienteSlide();
      } else {
        anteriorSlide();
      }
    }
  }, { passive: true });
}




// ID CARD
const card = document.getElementById("card");
card.addEventListener("click", () => {
  card.classList.toggle("flipped");
});

// HEADER SCROLL
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// FORMULARIO DE CONTACTO CON FORMSPREE
const contactoForm = document.getElementById('contacto-form');
const formSuccess = document.getElementById('form-success');

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqpqvnqn';

if (contactoForm) {
	contactoForm.addEventListener('submit', async function (e) {
		e.preventDefault();

		if (!this.checkValidity()) {
			this.reportValidity();
			return;
		}

		const submitBtn = this.querySelector('button[type="submit"]');
		const textoOriginal = submitBtn ? submitBtn.textContent : '';

		if (submitBtn) {
			submitBtn.disabled = true;
			submitBtn.textContent = 'Enviando...';
		}

		const formData = new FormData(this);

		try {
			const respuesta = await fetch(FORMSPREE_ENDPOINT, {
				method: 'POST',
				body: formData,
				headers: {
					Accept: 'application/json',
				},
			});

			if (!respuesta.ok) {
				throw new Error('Error al enviar el formulario');
			}

			this.reset();
			this.style.display = 'none';

			if (formSuccess) {
				formSuccess.style.display = 'flex';
			}
		} catch (error) {
			console.error('Error en el envío:', error);
			alert('No se pudo enviar tu mensaje. Inténtalo de nuevo o escríbeme directo por WhatsApp o correo.');

			if (submitBtn) {
				submitBtn.disabled = false;
				submitBtn.textContent = textoOriginal;
			}
		}
	});
}

// MENSAJE PARA WSP
const idea = document.getElementById('idea');
	const enviar = document.getElementById('enviar');

	function irAWhatsApp() {
		const texto = idea.value.trim();
		const url = 'https://wa.me/51913506314' + (texto ? '?text=' + encodeURIComponent(texto) : '');
		window.open(url, '_blank', 'noopener');
	}

	enviar.addEventListener('click', irAWhatsApp);
	idea.addEventListener('keydown', e => { if (e.key === 'Enter') irAWhatsApp(); });

// SCROLL REVEAL
const reveals = document.querySelectorAll(
  '#sobre-mi img, .sobre-right, .card-info, #skills, ' +
  '.carpeta-container, .card-proyecto, ' +
  '#experiencia .titulos, #que-hago .titulos, ' +
  '#proyectos .titulos, #contacto .contacto-left, ' +
  '.contacto-right'
);
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));


// CARDS TABLET Y MOVIL

function cambiarTab(tab, event) {
  document.querySelectorAll('.tab-panel').forEach(function(p) {
    p.classList.add('oculto');
  });
  document.querySelectorAll('.tab-btn').forEach(function(b) {
    b.classList.remove('activo');
  });
  document.getElementById('tab-' + tab).classList.remove('oculto');
  event.target.classList.add('activo');
}

// ARTE VISUAL: carrusel infinito (2 filas) + lightbox con flechas
(() => {
  const seccion = document.getElementById('arte-visual');
  if (!seccion) return;

  const tracks = seccion.querySelectorAll('.fila-track');
  const originales = [...seccion.querySelectorAll('.pieza')]; // las 8 piezas, en orden
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Cada pieza guarda su número; las copias del bucle heredan el mismo
  originales.forEach((pieza, i) => (pieza.dataset.index = i));


  /* ---------- CARRUSEL INFINITO ---------- */
  function construirCarrusel() {
    const velocidad = parseFloat(getComputedStyle(seccion).getPropertyValue('--velocidad')) || 40;

    tracks.forEach(track => {
      // Limpiar copias anteriores (por si cambia el tamaño de la ventana)
      track.querySelectorAll('.clon').forEach(clon => clon.remove());
      track.style.removeProperty('--ancho-set');
      track.style.removeProperty('animation-duration');
      if (sinMovimiento.matches) return;

      const piezas = [...track.children];
      const anchoSet = track.offsetWidth; // ancho de las 4 piezas originales
      if (!anchoSet) return;

      // Copias necesarias para que nunca queden huecos en pantallas anchas
      const copias = Math.ceil(window.innerWidth / anchoSet) + 1;
      for (let c = 1; c < copias; c++) {
        piezas.forEach(pieza => {
          const clon = pieza.cloneNode(true);
          clon.classList.add('clon');
          clon.setAttribute('aria-hidden', 'true');
          clon.tabIndex = -1;
          clon.querySelector('img').alt = '';
          track.appendChild(clon);
        });
      }

      track.style.setProperty('--ancho-set', anchoSet + 'px');

    });
  }

  // Esperar a que carguen las imágenes para medir bien los anchos
  window.addEventListener('load', construirCarrusel);

  let temporizador;
  window.addEventListener('resize', () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(construirCarrusel, 200);
  });

  /* ---------- AUTO-SCROLL + DESLIZAR CON EL DEDO ---------- */
const filas = [...document.querySelectorAll('.fila')].map(el => ({
  el,
  track: el.querySelector('.fila-track'),
  dir: el.classList.contains('fila-derecha') ? -1 : 1, // derecha = scrollLeft baja
  pos: 0
}));

let ultimaInteraccion = 0;
const ESPERA = 2000; // ms sin tocar antes de que vuelva a moverse solo
const marcarInteraccion = () => { ultimaInteraccion = performance.now(); };

filas.forEach(f => {
  ['touchstart', 'touchmove', 'touchend', 'wheel', 'pointerdown']
    .forEach(ev => f.el.addEventListener(ev, marcarInteraccion, { passive: true }));

  // Si la persona desliza, sincronizamos y mantenemos el bucle infinito
  f.el.addEventListener('scroll', () => {
    const ancho = parseFloat(f.track.style.getPropertyValue('--ancho-set'));
    if (!ancho) return;
    if (f.el.scrollLeft >= ancho) f.el.scrollLeft -= ancho;
    else if (f.el.scrollLeft <= 0) f.el.scrollLeft += ancho;
    f.pos = f.el.scrollLeft;
  }, { passive: true });
});

function posicionInicial() {
  filas.forEach(f => {
    const ancho = parseFloat(f.track.style.getPropertyValue('--ancho-set')) || 0;
    f.pos = f.dir === -1 ? ancho : 0;
    f.el.scrollLeft = f.pos;
  });
}
window.addEventListener('load', posicionInicial);
window.addEventListener('resize', () => setTimeout(posicionInicial, 300));

let ultimo = performance.now();
function paso(ahora) {
  const dt = (ahora - ultimo) / 1000;
  ultimo = ahora;

  const velocidad = parseFloat(getComputedStyle(seccion).getPropertyValue('--velocidad')) || 40;
  const hayHover = matchMedia('(hover: hover)').matches && seccion.matches(':hover');
  const pausado = sinMovimiento.matches
    || seccion.classList.contains('pausado')   // lightbox abierto
    || hayHover                                // cursor encima (escritorio)
    || ahora - ultimaInteraccion < ESPERA;     // dedo / rueda recientes

  if (!pausado) {
    filas.forEach(f => {
      const ancho = parseFloat(f.track.style.getPropertyValue('--ancho-set'));
      if (!ancho) return;
      f.pos += f.dir * velocidad * dt;
      if (f.pos >= ancho) f.pos -= ancho;
      else if (f.pos <= 0) f.pos += ancho;
      f.el.scrollLeft = f.pos;
    });
  }
  requestAnimationFrame(paso);
}
requestAnimationFrame(paso);


  /* ---------- PAUSA AL TOCAR (móvil) ---------- */
  const lightbox = document.getElementById('lightbox');

  seccion.addEventListener('touchstart', () => seccion.classList.add('pausado'), { passive: true });
  ['touchend', 'touchcancel'].forEach(evento => {
    seccion.addEventListener(evento, () => {
      setTimeout(() => {
        if (!lightbox.open) seccion.classList.remove('pausado');
      }, 600);
    }, { passive: true });
  });


  /* ---------- LIGHTBOX ---------- */
const el = {
    imagen: document.getElementById('lb-imagen'),
    tipo: document.getElementById('lb-tipo'),
    titulo: document.getElementById('lb-titulo'),
    objetivo: document.getElementById('lb-objetivo'),
    anio: document.getElementById('lb-anio'),
    herramientas: document.getElementById('lb-herramientas'),
    colaboracion: document.getElementById('lb-colaboracion'),
    actual: document.getElementById('lb-actual'),
    total: document.getElementById('lb-total')
  };

  let indice = 0;

  function mostrar(i) {
    const total = originales.length;
    indice = (i + total) % total; // al llegar al final, vuelve al principio

    const pieza = originales[indice];
    const miniatura = pieza.querySelector('img');

    // Si algún día quieres una versión más grande: data-grande="imagenes/arte1-grande.webp"
    el.imagen.src = pieza.dataset.grande || miniatura.src;
    el.imagen.alt = miniatura.alt;
    el.tipo.textContent = pieza.dataset.tipo;
    el.titulo.textContent = pieza.dataset.titulo;
    el.objetivo.textContent = pieza.dataset.objetivo;
    el.anio.textContent = pieza.dataset.anio;
    el.herramientas.textContent = pieza.dataset.herramientas;
        el.colaboracion.textContent = pieza.dataset.colaboracion || '';
    el.colaboracion.parentElement.hidden = !pieza.dataset.colaboracion;
    el.actual.textContent = indice + 1;
    el.total.textContent = total;

    // Precargar la anterior y la siguiente para que el cambio sea instantáneo
    [indice - 1, indice + 1].forEach(n => {
      const vecina = originales[(n + total) % total];
      new Image().src = vecina.dataset.grande || vecina.querySelector('img').src;
    });
  }

  function abrir(i) {
    mostrar(i);
    seccion.classList.add('pausado');
    lightbox.showModal();
  }

  // Un solo listener para todas las piezas (originales y copias)
  seccion.addEventListener('click', e => {
    const pieza = e.target.closest('.pieza');
    if (pieza) abrir(Number(pieza.dataset.index));
  });

  lightbox.addEventListener('close', () => seccion.classList.remove('pausado'));

  lightbox.querySelector('.lb-cerrar').addEventListener('click', () => lightbox.close());
  lightbox.querySelector('.lb-prev').addEventListener('click', () => mostrar(indice - 1));
  lightbox.querySelector('.lb-next').addEventListener('click', () => mostrar(indice + 1));

  // Clic fuera del contenido (en el fondo oscuro) cierra
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.close();
  });

  // Teclado: ← → para navegar (Esc ya cierra el <dialog> por defecto)
  lightbox.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') mostrar(indice - 1);
    if (e.key === 'ArrowRight') mostrar(indice + 1);
  });

  // Deslizar con el dedo sobre la imagen
  const media = lightbox.querySelector('.lb-media');
  let inicioX = 0;

  media.addEventListener('touchstart', e => {
    inicioX = e.changedTouches[0].clientX;
  }, { passive: true });

  media.addEventListener('touchend', e => {
    const diferencia = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(diferencia) > 50) {
      mostrar(diferencia > 0 ? indice - 1 : indice + 1);
    }
  }, { passive: true });
})();

// MURO GRAFFITI
(() => {
  const muro = document.querySelector('#muro');
  if (!muro) return;
  const lienzo = muro.querySelector('.muro-lienzo');
  const ctx = lienzo.getContext('2d');
  const mensaje = muro.querySelector('.muro-mensaje');
  const activar = muro.querySelector('.muro-activar');
  const borrar = muro.querySelector('.muro-borrar');
  const colores = [...muro.querySelectorAll('[data-color]')];
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tactil = matchMedia('(pointer: coarse)').matches;
  const esMovil = () => matchMedia('(max-width: 768px)').matches;
  const leer = nombre => getComputedStyle(muro).getPropertyValue(nombre).trim();

  const TEXTOS = {
    es: {
      mensaje: 'Linda marca. ¿Creamos la tuya? <a href="#contacto">Escríbeme</a>',
      listo: 'Listo',
      activar: 'Activar spray'
    },
    en: {
      mensaje: 'Nice tag. Shall we create yours? <a href="#contacto">Write me</a>',
      listo: 'Done',
      activar: 'Activate spray'
    }
  };
  const t = () => TEXTOS[document.documentElement.lang.startsWith('en') ? 'en' : 'es'];

  let color = leer('--muro-verde');
  let pintando = false, pos, previa, quieto = 0, gotas = [], cuadro = 0, espera = 0;

  const activo = () => lienzo.classList.contains('activo');

  // Un solo lugar decide qué se ve: Borrar y el mensaje final
  function actualizar() {
    const hay = muro.classList.contains('pintado');
    borrar.hidden = !(hay && activo());
    clearTimeout(espera);
    const listo = hay && !pintando && !(tactil && activo());
    if (!listo) { mensaje.innerHTML = ''; return; }
    // desktop: pequeña pausa tras soltar; móvil: al presionar "Listo"
    espera = setTimeout(() => { mensaje.innerHTML = t().mensaje; }, tactil ? 0 : 700);
  }

  function traducir() {
    activar.textContent = activo() ? t().listo : t().activar;
    if (mensaje.innerHTML) mensaje.innerHTML = t().mensaje;
  }

  function fijarSpray(on) {
    lienzo.classList.toggle('activo', on);
    activar.setAttribute('aria-pressed', on);
    activar.textContent = on ? t().listo : t().activar;
    actualizar();
  }
  fijarSpray(!tactil); // desktop pinta directo; táctil empieza apagado para no bloquear el scroll

  // Animación de entrada al entrar la sección #muro en pantalla
  if (!sinMovimiento && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          muro.classList.add('muro-visible');
          obs.disconnect();
        }
      });
    }, { threshold: 0.25 });
    obs.observe(muro);
  } else {
    muro.classList.add('muro-visible');
  }

  function ajustar() {
    const copia = document.createElement('canvas');
    copia.width = lienzo.width;
    copia.height = lienzo.height;
    if (copia.width) copia.getContext('2d').drawImage(lienzo, 0, 0);
    const d = Math.min(devicePixelRatio || 1, 2);
    lienzo.width = lienzo.clientWidth * d;
    lienzo.height = lienzo.clientHeight * d;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (copia.width) ctx.drawImage(copia, 0, 0);
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }

  function punto(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function spray(x, y, cantidad) {
    ctx.fillStyle = color;
    const dispersion = esMovil() ? 5.5 : 10;
    const tamanoPunto = esMovil() ? 0.95 : 1.3;

    for (let i = 0; i < cantidad; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * dispersion;
      punto(
        x + Math.cos(a) * r,
        y + Math.sin(a) * r,
        Math.random() * tamanoPunto + 0.25
      );
    }
  }

  function animar() {
    if (pintando) {
      const dist = Math.hypot(pos.x - previa.x, pos.y - previa.y);
      const paso = esMovil() ? 4 : 6;
      const tramos = Math.max(1, Math.ceil(dist / paso));
      const basePuntos = esMovil() ? 22 : 45;
      const minimoPuntos = esMovil() ? 5 : 8;

      for (let i = 1; i <= tramos; i++) {
        spray(
          previa.x + (pos.x - previa.x) * i / tramos,
          previa.y + (pos.y - previa.y) * i / tramos,
          Math.max(minimoPuntos, Math.round(basePuntos / tramos))
        );
      }

      // goteo: si se queda quieto, la pintura chorrea
      quieto = dist < 2 ? quieto + 1 : 0;
      if (quieto > 35 && !sinMovimiento) {
        const anchoGoteo = esMovil() ? 10 : 16;
        gotas.push({
          x: pos.x + Math.random() * anchoGoteo - anchoGoteo / 2,
          y: pos.y + 6,
          resta: 25 + Math.random() * 60,
          color
        });
        quieto = 0;
      }
      previa = pos;
    }

    gotas.forEach(g => {
      ctx.fillStyle = g.color;
      const radioGota = g.resta > 1
        ? (esMovil() ? 1.3 : 1.8)
        : (esMovil() ? 2.2 : 3);
      punto(g.x, g.y, radioGota);
      g.y += 1;
      g.resta -= 1;
    });
    gotas = gotas.filter(g => g.resta > 0);
    cuadro = pintando || gotas.length ? requestAnimationFrame(animar) : 0;
  }

  const donde = e => {
    const c = lienzo.getBoundingClientRect();
    return { x: e.clientX - c.left, y: e.clientY - c.top };
  };

  lienzo.addEventListener('pointerdown', e => {
    if (e.button !== 0 || !activo()) return;
    lienzo.setPointerCapture(e.pointerId);
    pintando = true;
    muro.classList.add('pintado');
    quieto = 0;
    pos = previa = donde(e);
    actualizar();
    if (!cuadro) cuadro = requestAnimationFrame(animar);
  });
  lienzo.addEventListener('pointermove', e => { if (pintando) pos = donde(e); });
  ['pointerup', 'pointercancel'].forEach(tipo => lienzo.addEventListener(tipo, () => {
    if (!pintando) return;
    pintando = false;
    actualizar();
  }));

  colores.forEach(boton => boton.addEventListener('click', () => {
    color = leer(boton.dataset.color);
    colores.forEach(b => b.setAttribute('aria-pressed', b === boton));
  }));

  activar.addEventListener('click', () => fijarSpray(!activo()));

  borrar.addEventListener('click', () => {
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    gotas = [];
    muro.classList.remove('pintado');
    actualizar();
  });

  new ResizeObserver(ajustar).observe(lienzo);

  // Si cambias el idioma (html lang), se actualizan los textos al instante
  new MutationObserver(traducir).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });
})();


// PESTAÑA ANIMADA TEXTO
const tituloOriginal = document.title;
const esIngles = document.documentElement.lang === "en";

const mensajePestana = esIngles
  ? "Come back, let's talk? ✦"
  : "Vuelve, ¿Hablamos? ✦";

window.addEventListener("blur", () => {
  document.title = mensajePestana;
});

window.addEventListener("focus", () => {
  document.title = tituloOriginal;
});
