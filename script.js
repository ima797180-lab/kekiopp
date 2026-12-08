const tabs = document.querySelectorAll('[data-tab]');
const pages = document.querySelectorAll('.page');
function showTab(name){
  pages.forEach(page => page.classList.toggle('active', page.id === name));
  document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.tab === name));
  window.scrollTo({top:0,behavior:'smooth'});
}
tabs.forEach(tab => tab.addEventListener('click', event => {
  event.preventDefault();
  showTab(tab.dataset.tab);
}));
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
document.querySelectorAll('.art').forEach(art => art.addEventListener('click', () => {
  lightboxImage.src = art.dataset.image;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
}));
function closeLightbox(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  lightboxImage.src = '';
}
lightbox.addEventListener('click', event => { if(event.target === lightbox) closeLightbox(); });
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
document.addEventListener('keydown', event => { if(event.key === 'Escape') closeLightbox(); });

// Scroll reveal: fade sections and cards in as they enter the screen.
const revealTargets = document.querySelectorAll(
  '.hero > *, .section-heading > *, .gallery .art, .social-list-wide .social-card'
);
revealTargets.forEach((element, index) => {
  element.classList.add('reveal');
  if (index % 4 === 1) element.classList.add('reveal-delay-1');
  if (index % 4 === 2) element.classList.add('reveal-delay-2');
  if (index % 4 === 3) element.classList.add('reveal-delay-3');
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-visible'));
}

// Subtle 3D tilt on gallery cards. Disabled on touch devices for comfortable scrolling.
const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (canTilt) {
  document.querySelectorAll('.art, .social-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const rotateY = (x - 0.5) * 7;
      const rotateX = (0.5 - y) * 7;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}
