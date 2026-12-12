// Menú móvil: abre y cierra la lista de enlaces
const boton = document.querySelector('.menu-boton');
const lista = document.querySelector('.menu ul');
if (boton) {
  boton.addEventListener('click', () => {
    const abierto = lista.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', abierto);
  });
  lista.querySelectorAll('a').forEach(a => a.addEventListener('click', () => lista.classList.remove('abierto')));
}
// Aparición al hacer scroll: añade la clase "visible" a los elementos con clase "aparece"
const elementos = document.querySelectorAll('.aparece');
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  elementos.forEach(el => obs.observe(el));
} else { elementos.forEach(el => el.classList.add('visible')); }

// Filtros de proyectos: se generan solos leyendo data-tipo de cada tarjeta.
// El botón "Destacados" aparece si alguna tarjeta tiene el atributo data-destacado.
const contFiltros = document.getElementById('filtros');
if (contFiltros) {
  const tarjetas = document.querySelectorAll('.proyecto[data-tipo]');
  const hayDestacados = [...tarjetas].some(t => t.hasAttribute('data-destacado'));
  const tipos = ['Todos', ...(hayDestacados ? ['Destacados'] : []), ...new Set([...tarjetas].map(t => t.dataset.tipo))];
  tipos.forEach((tipo, i) => {
    const b = document.createElement('button');
    b.className = 'filtro' + (i === 0 ? ' activo' : '');
    b.textContent = tipo;
    b.addEventListener('click', () => {
      contFiltros.querySelectorAll('.filtro').forEach(x => x.classList.remove('activo'));
      b.classList.add('activo');
      tarjetas.forEach(t => {
        const visible = tipo === 'Todos'
          || (tipo === 'Destacados' && t.hasAttribute('data-destacado'))
          || t.dataset.tipo === tipo;
        t.hidden = !visible;
      });
    });
    contFiltros.appendChild(b);
  });
}
// Visor de imágenes (zoom): al tocar una foto en las páginas de proyecto se abre ampliada.
if (document.body.classList.contains('proyecto-pagina')) {
  const fotos = [...document.querySelectorAll('.foto img, .contactos img')];
  const visor = document.createElement('div');
  visor.className = 'visor';
  visor.hidden = true;
  visor.setAttribute('role', 'dialog');
  visor.setAttribute('aria-modal', 'true');
  visor.setAttribute('aria-label', 'Visor de imagen');
  visor.innerHTML = '<button class="visor-cerrar" aria-label="Cerrar">✕</button><button class="visor-ant" aria-label="Anterior">‹</button><img alt=""><button class="visor-sig" aria-label="Siguiente">›</button><p class="visor-cont"></p>';
  document.body.appendChild(visor);
  const img = visor.querySelector('img'), cont = visor.querySelector('.visor-cont');
  let actual = 0, previo = null;
  const mostrar = i => {
    actual = (i + fotos.length) % fotos.length;
    img.src = fotos[actual].currentSrc || fotos[actual].src;
    img.alt = fotos[actual].alt;
    cont.textContent = (actual + 1) + ' / ' + fotos.length;
    visor.classList.remove('zoom');
    visor.scrollTo(0, 0);
  };
  const abrir = i => { previo = document.activeElement; mostrar(i); visor.hidden = false; document.body.style.overflow = 'hidden'; visor.querySelector('.visor-cerrar').focus(); };
  const cerrar = () => { visor.hidden = true; document.body.style.overflow = ''; if (previo) previo.focus(); };
  fotos.forEach((f, i) => {
    f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Ampliar imagen');
    f.addEventListener('click', () => abrir(i));
    f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(i); } });
  });
  img.addEventListener('click', e => { e.stopPropagation(); visor.classList.toggle('zoom'); });
  visor.addEventListener('click', e => { if (e.target === visor) cerrar(); });
  visor.querySelector('.visor-cerrar').addEventListener('click', cerrar);
  visor.querySelector('.visor-ant').addEventListener('click', e => { e.stopPropagation(); mostrar(actual - 1); });
  visor.querySelector('.visor-sig').addEventListener('click', e => { e.stopPropagation(); mostrar(actual + 1); });
  document.addEventListener('keydown', e => {
    if (visor.hidden) return;
    if (e.key === 'Escape') cerrar();
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
    if (e.key === 'ArrowRight') mostrar(actual + 1);
  });
}