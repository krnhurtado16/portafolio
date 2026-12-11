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

// Filtros de proyectos: se generan solos leyendo data-tipo de cada tarjeta
const contFiltros = document.getElementById('filtros');
if (contFiltros) {
  const tarjetas = document.querySelectorAll('.proyecto[data-tipo]');
  const tipos = ['Todos', ...new Set([...tarjetas].map(t => t.dataset.tipo))];
  tipos.forEach((tipo, i) => {
    const b = document.createElement('button');
    b.className = 'filtro' + (i === 0 ? ' activo' : '');
    b.textContent = tipo;
    b.addEventListener('click', () => {
      contFiltros.querySelectorAll('.filtro').forEach(x => x.classList.remove('activo'));
      b.classList.add('activo');
      tarjetas.forEach(t => { t.hidden = !(tipo === 'Todos' || t.dataset.tipo === tipo); });
    });
    contFiltros.appendChild(b);
  });
}
