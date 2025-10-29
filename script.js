/* ---------- Typing animation ---------- */
const typingTexts = ["Frontend Developer", "IoT Enthusiast", "UI / UX Learner"];
let tIdx = 0, chIdx = 0;
const typingEl = document.getElementById('typing');

function type() {
  if (!typingEl) return;
  const txt = typingTexts[tIdx];
  if (chIdx < txt.length) {
    typingEl.textContent += txt.charAt(chIdx);
    chIdx++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 1400);
  }
}
function erase() {
  if (!typingEl) return;
  if (chIdx > 0) {
    typingEl.textContent = typingTexts[tIdx].substring(0, chIdx - 1);
    chIdx--;
    setTimeout(erase, 40);
  } else {
    tIdx = (tIdx + 1) % typingTexts.length;
    setTimeout(type, 300);
  }
}
document.addEventListener('DOMContentLoaded', () => setTimeout(type, 600));

/* ---------- Nav toggle (mobile) ---------- */
const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');
if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
    navToggle.classList.toggle('open');
  });
}

/* ---------- Smooth scroll & active nav ---------- */
document.querySelectorAll('.nav-link').forEach(a => {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelectorAll('.nav-link').forEach(x => x.classList.remove('active'));
    this.classList.add('active');
    const id = this.getAttribute('href');
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (siteNav && siteNav.classList.contains('open')) siteNav.classList.remove('open');
  });
});

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll('.reveal');
const appearOnScroll = () => {
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) el.classList.add('visible');
  });
};
window.addEventListener('scroll', appearOnScroll);
window.addEventListener('resize', appearOnScroll);
document.addEventListener('DOMContentLoaded', appearOnScroll);

/* ---------- Skill bars animation ---------- */
const skillProgress = document.querySelectorAll('.skill-progress');
const animateSkills = () => {
  skillProgress.forEach(sp => {
    const rect = sp.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80 && sp.style.width === '') {
      const pct = sp.getAttribute('data-percent') || '70%';
      sp.style.width = pct;
    }
  });
};
window.addEventListener('scroll', animateSkills);
document.addEventListener('DOMContentLoaded', animateSkills);

/* ---------- Lightbox for certificates ---------- */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbCaption = document.getElementById('lightbox-caption');
const lbClose = document.getElementById('lightbox-close');

document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const src = btn.dataset.src;
    const caption = btn.dataset.caption || '';
    if (!src || !lightbox) return;
    lbImg.src = src;
    lbCaption.textContent = caption;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
});

if (lbClose) lbClose.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});
function closeLightbox() {
  if (!lightbox) return;
  lightbox.style.display = 'none';
  lbImg.src = '';
  lbCaption.textContent = '';
  document.body.style.overflow = '';
}
