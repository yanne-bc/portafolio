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

