// ==========================================================
// MENTOR COMPANY — community.js (community.html only)
// ==========================================================
const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Rotating word in the headline
const rot = document.getElementById('rot');
if (rot && !rm) {
  const words = ['talento', 'tecnologia', 'inovação'];
  let wi = 0;
  setInterval(() => {
    rot.classList.add('out');
    setTimeout(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 350);
  }, 2400);
}

// Scroll reveal with a small stagger between siblings
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll('.rv').forEach((el) => {
  el.style.setProperty('--d', ([...el.parentNode.children].indexOf(el) * 0.09) + 's');
  io.observe(el);
});

// Hero photo tilts gently with the pointer
const frame = document.querySelector('.cm-frame');
if (frame && !rm && matchMedia('(hover: hover)').matches) {
  const box = frame.parentNode;
  box.addEventListener('pointermove', (e) => {
    const r = box.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    frame.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
  });
  box.addEventListener('pointerleave', () => { frame.style.transform = ''; });
}

// "Quero participar" pre-selects the program in the form
document.querySelectorAll('[data-p]').forEach((a) => a.addEventListener('click', () => {
  document.getElementById('pg').value = a.dataset.p;
}));

// Application form: opens the visitor's email client with the message pre-filled
document.getElementById('cmForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.website.value !== '') return; // honeypot
  const body = `Nome: ${f.n.value}\nEmail: ${f.e.value}\nTelefone: ${f.t.value}\nInstituição/Empresa: ${f.c.value}\nCategoria: ${f.cat.value}\nPrograma: ${f.pg.value}\n\n${f.m.value}`;
  location.href = `mailto:mentor.tech@mentorcompanhia.com?subject=${encodeURIComponent('Candidatura Mentor Community: ' + f.n.value)}&body=${encodeURIComponent(body)}`;
  document.getElementById('cmOk').textContent = 'A abrir a sua aplicação de email para enviar a candidatura.';
});
