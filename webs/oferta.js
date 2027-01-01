// Todo lo que se ajusta está acá.
const OFERTA = {
  whatsapp: '5492617624783',
  demo: 'https://alpine-deepskyblue-rook-45.hostingersite.com/',
  // Precios en pesos, sin puntos.
  // "pago": enlace de Mercado Pago de cada plan. Vacío = el botón abre WhatsApp.
  esencial: { alta: 180000, abono: 25000, nombre: 'Web Esencial', pago: '' },
  completa: { alta: 320000, abono: 40000, nombre: 'Web Completa', pago: '' },
};

const pesos = (n) => '$' + n.toLocaleString('es-AR');
const wa = (texto) => 'https://wa.me/' + OFERTA.whatsapp + '?text=' + encodeURIComponent(texto);

document.querySelectorAll('[data-precio]').forEach((el) => {
  const [plan, campo] = el.dataset.precio.split('.');
  el.textContent = campo === 'alta' ? OFERTA[plan][campo].toLocaleString('es-AR') : pesos(OFERTA[plan][campo]);
});
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener';
});
document.querySelectorAll('[data-plan]').forEach((a) => {
  const p = OFERTA[a.dataset.plan];
  a.href = p.pago || wa('Hola Pedro, quiero la ' + p.nombre + ' (' + pesos(p.alta) + ' + ' + pesos(p.abono) + ' por mes).');
  a.target = '_blank'; a.rel = 'noopener';
});
document.getElementById('demo').href = OFERTA.demo;
