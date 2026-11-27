// Handy-Menü auf- und zuklappen
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav__toggle');

if (toggle) {
  toggle.addEventListener('click', () => {
    const offen = nav.classList.toggle('offen');
    toggle.setAttribute('aria-expanded', offen);
  });
  document.querySelectorAll('.nav__links a').forEach((link) =>
    link.addEventListener('click', () => {
      nav.classList.remove('offen');
      toggle.setAttribute('aria-expanded', false);
    })
  );
}

// Elemente beim Scrollen sanft einblenden
const beobachter = new IntersectionObserver(
  (eintraege) => {
    eintraege.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('sichtbar');
        beobachter.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll('.reveal').forEach((el) => beobachter.observe(el));

// Aktuellen Abschnitt im Menü hervorheben
const links = document.querySelectorAll('.nav__links a[href^="#"]');
const abschnitte = [...links].map((a) => document.querySelector(a.getAttribute('href')));

const markieren = new IntersectionObserver(
  (eintraege) => {
    eintraege.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) =>
          a.classList.toggle('aktiv', a.getAttribute('href') === '#' + e.target.id)
        );
      }
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
abschnitte.forEach((s) => s && markieren.observe(s));
