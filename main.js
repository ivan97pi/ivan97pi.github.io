// Portfolio · Iván Bustamante — pequeños detalles de interacción (sin librerías).

// ---------- Modo claro / oscuro ----------
// El tema inicial ya lo pone el <script> del <head> (el guardado o el del sistema).
const raiz = document.documentElement;
document.querySelector('.boton-tema')?.addEventListener('click', () => {
  const nuevo = raiz.dataset.tema === 'claro' ? 'oscuro' : 'claro';
  raiz.dataset.tema = nuevo;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', nuevo === 'claro' ? '#f7f8fc' : '#0b0d14');
  try {
    localStorage.setItem('tema', nuevo);
  } catch {
    // Sin almacenamiento (modo privado...): el cambio vale solo para esta visita.
  }
});

// ---------- Animación al aparecer cada bloque ----------
const bloques = document.querySelectorAll('.aparece');
const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (sinMovimiento || !('IntersectionObserver' in window)) {
  bloques.forEach(bloque => bloque.classList.add('visible'));
} else {
  const observador = new IntersectionObserver(
    entradas => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  bloques.forEach(bloque => observador.observe(bloque));
}

// ---------- Enlace del menú de la sección que se está viendo ----------
const enlaces = [...document.querySelectorAll('.enlaces a')];
if ('IntersectionObserver' in window) {
  const vigilante = new IntersectionObserver(
    entradas => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          enlaces.forEach(enlace =>
            enlace.setAttribute('aria-current', String(enlace.hash === `#${entrada.target.id}`))
          );
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  document.querySelectorAll('main section[id]').forEach(seccion => vigilante.observe(seccion));
}

// ---------- Año del pie ----------
const anio = document.getElementById('anio');
if (anio) {
  anio.textContent = String(new Date().getFullYear());
}
