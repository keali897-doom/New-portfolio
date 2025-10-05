/* Basic interactivity: nav toggle, typing effect, reveal on scroll, mailto fallback */

document.addEventListener('DOMContentLoaded', () => {
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav toggle
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  let open = false;
  toggle.addEventListener('click', () => {
    open = !open;
    menu.style.display = open ? 'flex' : 'none';
  });

  // hide menu on resize -> ensure it's visible on desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) menu.style.display = 'flex';
    else if (!open) menu.style.display = 'none';
  });

  // typing effect (simple)
  const typingEl = document.getElementById('typing');
  const phrases = [
    'Python • Selenium • BeautifulSoup • Pandas',
    'Scheduled scrapers • CSV / Google Sheets',
    'Data cleaning • API integrations'
  ];
  let p = 0, i = 0, forward = true;
  if (typingEl) {
    function tick() {
      const txt = phrases[p];
      if (forward) {
        i++;
        if (i > txt.length) { forward = false; setTimeout(tick, 1200); return; }
      } else {
        i--;
        if (i < 0) { forward = true; p = (p + 1) % phrases.length; setTimeout(tick, 300); return; }
      }
      typingEl.textContent = txt.slice(0, i);
      setTimeout(tick, forward ? 60 : 28);
    }
    tick();
  }

  // reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('show'); obs.unobserve(e.target); }
    });
  }, {threshold: 0.12});
  reveals.forEach(r => obs.observe(r));
});

/* Contact form handler - open mail client */
function handleContact(e){
  e.preventDefault();
  const form = e.target;
  const name = encodeURIComponent(form.name.value.trim());
  const email = encodeURIComponent(form.email.value.trim());
  const message = encodeURIComponent(form.message.value.trim());
  const subject = encodeURIComponent(`Request from portfolio: ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:your@email.com?subject=${subject}&body=${body}`;
}
