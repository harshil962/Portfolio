(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Footer year */
  $('#year').textContent = new Date().getFullYear();

  /* Scroll progress bar */
  const bar = $('#progress');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Staggered reveal: delay is based on position among reveal siblings */
  $$('.reveal').forEach(el => {
    const sibs = $$(':scope > .reveal', el.parentElement);
    el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 6) * 0.12}s`);
  });
  const reveal = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => reveal.observe(el));

  /* Active nav link follows the section in view */
  const links = $$('#menu a');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* Mobile slide-out menu */
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  links.forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* Contact form: validate, then open a prefilled email and show confirmation */
  const form = $('#form'), ok = $('#ok');
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Please enter a valid email address.',
    message: v => v.trim().length >= 10 || 'Please write at least 10 characters.'
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    Object.keys(rules).forEach(k => {
      const f = form.elements[k], res = rules[k](f.value), label = f.closest('label');
      label.classList.toggle('bad', res !== true);
      $('em', label).textContent = res === true ? '' : res;
      if (res !== true) valid = false;
    });
    if (!valid) return;
    const { name, email, message } = form.elements;
    const body = `${message.value}\n\nFrom: ${name.value} (${email.value})`;
    location.href = `mailto:hp5896958@gmail.com?subject=${encodeURIComponent('Portfolio enquiry from ' + name.value)}&body=${encodeURIComponent(body)}`;
    form.reset();
    ok.hidden = false;
  });
})();
