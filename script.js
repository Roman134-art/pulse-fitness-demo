// Header background on scroll + progress bar
const header = document.getElementById('header');
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (docH > 0 ? (window.scrollY / docH) * 100 : 0) + '%';
});

// Cursor spotlight + blob parallax (desktop only)
const spotlight = document.getElementById('spotlight');
let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
let sx = mouseX, sy = mouseY;
window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  const w1 = document.getElementById('w1');
  const w2 = document.getElementById('w2');
  const w3 = document.getElementById('w3');
  const dx = (e.clientX / window.innerWidth - 0.5);
  const dy = (e.clientY / window.innerHeight - 0.5);
  if (w1) w1.style.transform = `translate(${dx * 40}px, ${dy * 40}px)`;
  if (w2) w2.style.transform = `translate(${dx * -50}px, ${dy * 30}px)`;
  if (w3) w3.style.transform = `translate(${dx * 30}px, ${dy * -35}px)`;
});
function animateSpotlight() {
  if (spotlight) {
    sx += (mouseX - sx) * 0.12;
    sy += (mouseY - sy) * 0.12;
    spotlight.style.left = sx + 'px';
    spotlight.style.top = sy + 'px';
  }
  requestAnimationFrame(animateSpotlight);
}
animateSpotlight();

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// Animated counters (skips elements without a valid data-target — avoids the NaN bug)
const counters = document.querySelectorAll('.stat-num[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      if (isNaN(target)) { counterObserver.unobserve(el); return; }
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(progress * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });
counters.forEach(el => counterObserver.observe(el));

// 3D tilt on cards
document.querySelectorAll('.card.tilt').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${-py * 10}deg) rotateY(${px * 10}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// Magnetic buttons
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0, 0)';
  });
});

// Contact form demo submit
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Спасибо! Это демо-форма — в реальном проекте заявка уйдёт в Telegram или CRM.');
  });
}
