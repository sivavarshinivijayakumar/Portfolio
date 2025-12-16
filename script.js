// Display current year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu toggle with aria support
const toggle = document.querySelector(".nav-toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    const opened = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", opened ? "true" : "false");
  });
}

// Close mobile nav when a link is clicked
document.querySelectorAll('.nav-list a').forEach(a => {
  a.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  });
});

// Smooth scroll fallback for older browsers
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if (href === '#' || href === '') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({behavior: 'smooth', block: 'start'});
  });
});

// Typewriter / rotating roles
const roles = [
  'Frontend Developer',
  'AI Engineer',
  'NLP Enthusiast',
  'UI/UX Designer'
];
const typedEl = document.getElementById('typed');
let roleIdx = 0, charIdx = 0, deleting = false;
function tick(){
  if(!typedEl) return;
  const full = roles[roleIdx];
  if(!deleting){
    typedEl.textContent = full.slice(0, ++charIdx);
    if(charIdx === full.length){
      deleting = true; setTimeout(tick, 1200); return;
    }
  } else {
    typedEl.textContent = full.slice(0, --charIdx);
    if(charIdx === 0){
      deleting = false; roleIdx = (roleIdx+1)%roles.length;
    }
  }
  setTimeout(tick, deleting ? 40 : 60);
}
tick();

// Project modal viewer
const projectCards = document.querySelectorAll('.project-card');
const modal = document.getElementById('project-modal');
const modalImage = document.querySelector('.modal-image');
const gallerySection = document.getElementById('gallery-section');
const modalTitle = document.querySelector('.modal-title');
const modalAbout = document.querySelector('.modal-about');
const modalDesc = document.querySelector('.modal-desc');
const featuresList = document.querySelector('.modal-features');
const advantagesList = document.querySelector('.modal-advantages');
const aboutSection = document.getElementById('about-section');
const descSection = document.getElementById('desc-section');
const featuresSection = document.getElementById('features-section');
const advantagesSection = document.getElementById('advantages-section');
const btnClose = document.querySelector('.modal-close');
const btnNext = document.querySelector('.modal-next');
const btnPrev = document.querySelector('.modal-prev');

let currentMedia = [];
let currentIndex = 0;
let lastTouchTime = 0; // debounce touch vs click

function setMedia(index){
  if(!currentMedia.length) return;
  const item = currentMedia[index];
  modalImage.style.display = 'none';
  modalImage.setAttribute('aria-hidden','true');

  if(item.type === 'image'){
    modalImage.src = item.src;
    modalImage.style.display = 'block';
    modalImage.setAttribute('aria-hidden','false');
  }
}

function fillList(listEl, items){
  if(!listEl) return;
  listEl.innerHTML = '';
  items.forEach(text => {
    const li = document.createElement('li');
    li.textContent = text;
    listEl.appendChild(li);
  });
}

function openModal(card){
  const title = card.dataset.title || '';
  const about = card.dataset.about || '';
  const desc = card.dataset.desc || '';
  const images = (card.dataset.images || '').split(',').map(s => s.trim()).filter(Boolean).map(src => ({type:'image', src}));
  currentMedia = [...images];
  currentIndex = 0;
  if(currentMedia.length){
    setMedia(currentIndex);
    gallerySection?.style.setProperty('display','block');
  } else {
    gallerySection?.style.setProperty('display','none');
    modalImage.style.display = 'none';
  }

  const showControls = currentMedia.length > 1;
  btnNext?.style.setProperty('display', showControls ? 'inline-flex' : 'none');
  btnPrev?.style.setProperty('display', showControls ? 'inline-flex' : 'none');

  modalTitle.textContent = title;
  modalAbout.textContent = about;
  aboutSection?.style.setProperty('display', about ? 'block' : 'none');
  modalDesc.textContent = desc;
  descSection?.style.setProperty('display', desc ? 'block' : 'none');

  const features = (card.dataset.features || '').split(',').map(s => s.trim()).filter(Boolean);
  const advantages = (card.dataset.advantages || '').split(',').map(s => s.trim()).filter(Boolean);
  if(features.length){
    fillList(featuresList, features);
    featuresSection?.style.setProperty('display','block');
  } else {
    featuresSection?.style.setProperty('display','none');
  }
  if(advantages.length){
    fillList(advantagesList, advantages);
    advantagesSection?.style.setProperty('display','block');
  } else {
    advantagesSection?.style.setProperty('display','none');
  }

  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeModal(){
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

function showNext(){
  if(!currentMedia.length) return;
  currentIndex = (currentIndex + 1) % currentMedia.length;
  setMedia(currentIndex);
}

function showPrev(){
  if(!currentMedia.length) return;
  currentIndex = (currentIndex - 1 + currentMedia.length) % currentMedia.length;
  setMedia(currentIndex);
}

projectCards.forEach(card => {
  card.addEventListener('touchstart', () => {
    lastTouchTime = Date.now();
    openModal(card);
  }, { passive: true });

  card.addEventListener('click', () => {
    // ignore click immediately following a touch to avoid double open
    if(Date.now() - lastTouchTime < 400) return;
    openModal(card);
  });

  card.addEventListener('keydown', (e) => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card); } });
});

btnClose?.addEventListener('click', closeModal);
document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
btnNext?.addEventListener('click', showNext);
btnPrev?.addEventListener('click', showPrev);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if(modal && modal.getAttribute('aria-hidden') === 'false'){
    if(e.key === 'Escape') closeModal();
    if(e.key === 'ArrowRight') showNext();
    if(e.key === 'ArrowLeft') showPrev();
  }
});

// Touch swipe support
let touchStartX = 0;
modalImage?.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; });
modalImage?.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if(diff > 40) showPrev();
  if(diff < -40) showNext();
});

// Certificates modal
const viewAllBtn = document.getElementById('view-all-certs');
const certsModal = document.getElementById('certs-modal');
const certsClose = certsModal?.querySelector('.modal-close');

function openCertsModal(){
  if(!certsModal) return;
  certsModal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
  viewAllBtn?.setAttribute('aria-expanded','true');
}

function closeCertsModal(){
  if(!certsModal) return;
  certsModal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
  viewAllBtn?.setAttribute('aria-expanded','false');
}

viewAllBtn?.addEventListener('click', (e) => { e.preventDefault(); openCertsModal(); });
certsClose?.addEventListener('click', closeCertsModal);
certsModal?.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeCertsModal));

document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape' && certsModal && certsModal.getAttribute('aria-hidden') === 'false'){
    closeCertsModal();
  }
});

// Scroll reveal animations
const revealTargets = document.querySelectorAll('.section, .hero');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if(prefersReduced){
  revealTargets.forEach(el => el.classList.add('is-visible'));
} else {
  revealTargets.forEach(el => el.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealTargets.forEach(el => revealObserver.observe(el));

  // Staggered reveals for children across key sections
  const staggerSelectors = [
    '.hero .hero-content > *',
    '.about-photo-center > *',
    '#about .about-grid .about-box',
    '#education .timeline .timeline-item',
    '#skills .skills-group',
    '#skills .skills-tags span',
    '#projects .projects-grid .project-card',
    '#certificates .certificates-grid .cert-item',
    '#certificates .view-all',
    '#platforms .platforms-grid .platform-card',
    '#contact .contact-form .form-group',
    '#contact .contact-form .btn-submit',
    '#contact .contact-form .btn-reset',
    '#contact .contact-info .info-item',
    '#contact .social-contact a'
  ];

  const nodes = staggerSelectors
    .map(sel => Array.from(document.querySelectorAll(sel)))
    .flat();

  nodes.forEach((el, idx) => {
    el.classList.add('reveal');
    // Faster stagger: smaller step and lower cap
    const delay = Math.min(idx * 80, 600);
    el.style.transitionDelay = `${delay}ms`;
    revealObserver.observe(el);
  });
}

// Contact form submit — clear and show success without page reload
const contactForm = document.querySelector('.contact-form');
if(contactForm){
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Stop default form submission
    
    const formData = new FormData(contactForm);
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn?.textContent || 'Send Message';
    
    try {
      // Submit via fetch to prevent page reload
      await fetch(contactForm.action, {
        method: 'POST',
        body: formData
      });
      
      // Clear all fields
      contactForm.reset();
      
      // Show success message
      if(submitBtn){
        submitBtn.textContent = '✓ Message sent!';
        submitBtn.disabled = true;
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 3000);
      }
    } catch(err){
      console.error('Form submission error:', err);
      if(submitBtn) submitBtn.textContent = '✗ Error sending';
    }
  });
}
