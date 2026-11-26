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
