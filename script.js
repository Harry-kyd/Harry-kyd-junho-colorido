
  // Menu mobile
  const menuBtn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  menuBtn?.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Lista interativa de aliados
  document.querySelectorAll('#actionsList li').forEach(li => {
    const toggle = () => {
      document.querySelectorAll('#actionsList li').forEach(x => x !== li && x.classList.remove('active'));
      li.classList.toggle('active');
    };
    li.addEventListener('click', toggle);
    li.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggle(); } });
  });

  // Ano dinâmico
  document.getElementById('year').textContent = new Date().getFullYear();