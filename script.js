const WHATSAPP = '5547999117641';

// cabeçalho e menu mobile
const topbar = document.querySelector('.topbar');
addEventListener('scroll', () => topbar.classList.toggle('scrolled', scrollY > 10), { passive: true });
const menuBtn = document.querySelector('.menu-btn'), menu = document.querySelector('.menu');
menuBtn.addEventListener('click', () => menuBtn.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); } });
document.getElementById('year').textContent = new Date().getFullYear();

// revelações ao rolar (película saindo dos cards e fotos)
document.querySelectorAll('.sec-head, .steps li, .ba, .contact-grid > *').forEach(el => el.classList.add('reveal'));
document.querySelectorAll('.gallery figure').forEach((f, i) => f.style.setProperty('--d', (i % 4) * 0.12 + 's'));
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.2 });
document.querySelectorAll('.reveal, .peel, .gallery figure').forEach(el => io.observe(el));

// antes / depois
const ba = document.querySelector('.ba');
ba.querySelector('input').addEventListener('input', e => ba.style.setProperty('--pos', e.target.value + '%'));

// filtro do portfólio
const filters = document.querySelector('.filters');
filters.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  filters.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
  document.querySelectorAll('.gallery figure').forEach(f =>
    f.classList.toggle('hide', b.dataset.filter !== 'all' && f.dataset.cat !== b.dataset.filter));
});

// lightbox
const lb = document.getElementById('lightbox');
document.querySelectorAll('.gallery figure').forEach(f => {
  f.tabIndex = 0;
  const open = () => {
    lb.querySelector('img').src = f.querySelector('img').src;
    lb.querySelector('img').alt = f.querySelector('img').alt;
    lb.querySelector('p').textContent = f.querySelector('figcaption').textContent;
    lb.showModal();
  };
  f.addEventListener('click', open);
  f.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
});
lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb-close')) lb.close(); });

// formulário -> mensagem pronta no WhatsApp (site estático, sem servidor)
const form = document.getElementById('contactForm'), msg = form.querySelector('.form-msg');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  Object.keys(d).forEach(k => d[k] = d[k].trim());
  const bad = [];
  if (d.nome.length < 2) bad.push('nome');
  if (d.telefone.replace(/\D/g, '').length < 10) bad.push('telefone');
  if (!d.servico) bad.push('servico');
  form.querySelectorAll('input,select').forEach(el => el.classList.toggle('invalid', bad.includes(el.name)));
  if (bad.length) { msg.className = 'form-msg'; msg.textContent = 'Preencha nome, telefone (com DDD) e o serviço desejado.'; return; }
  const text = `Olá, Top Master! Gostaria de um orçamento.\n\n*Nome:* ${d.nome}\n*Telefone:* ${d.telefone}\n*Serviço:* ${d.servico}` +
    (d.mensagem ? `\n*Mensagem:* ${d.mensagem}` : '');
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  msg.className = 'form-msg ok'; msg.textContent = 'Abrindo o WhatsApp com sua mensagem…';
  form.reset();
});
