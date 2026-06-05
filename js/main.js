/* ============================================
   MOK Website — Main JavaScript
   Particles, Animations, Carousel, Form
   ============================================ */

// ==========================================
// 1. LOADING SCREEN
// ==========================================
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1800);
});

// ==========================================
// 2. NAVBAR — Scroll Effect + Mobile Toggle
// ==========================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

// Scroll-based navbar styling
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = scrollY;
});

// Mobile toggle
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMobile.classList.toggle('open');
  document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
});

// Close mobile nav on link click
document.querySelectorAll('.nav-mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMobile.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ==========================================
// 3. HERO PARALLAX
// ==========================================
const heroBgImg = document.getElementById('heroBgImg');

window.addEventListener('scroll', () => {
  if (!heroBgImg) return;
  const scrollY = window.scrollY;
  const heroHeight = window.innerHeight;
  if (scrollY < heroHeight) {
    const translateY = scrollY * 0.35;
    heroBgImg.style.transform = `scale(1.1) translateY(${translateY}px)`;
  }
});

// ==========================================
// 4. PARTICLE SYSTEM (Canvas)
// ==========================================
const canvas = document.getElementById('heroParticles');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function resizeCanvas() {
    const hero = document.getElementById('hero');
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.6;
      this.speedY = (Math.random() - 0.5) * 0.6;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.fadeDirection = Math.random() > 0.5 ? 1 : -1;
      this.color = Math.random() > 0.6
        ? `rgba(212, 168, 83, ${this.opacity})`  // Gold
        : `rgba(139, 26, 50, ${this.opacity})`;   // Maroon
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.opacity += this.fadeDirection * 0.003;

      if (this.opacity > 0.6) this.fadeDirection = -1;
      if (this.opacity < 0.05) this.fadeDirection = 1;

      this.color = this.color.includes('212')
        ? `rgba(212, 168, 83, ${this.opacity})`
        : `rgba(139, 26, 50, ${this.opacity})`;

      // Wrap around
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }

  function initParticles() {
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 8000), 120);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const opacity = (1 - dist / 120) * 0.08;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(139, 26, 50, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    drawLines();
    animationId = requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  initParticles();
  animateParticles();

  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });
}

// ==========================================
// 5. SCROLL REVEAL ANIMATIONS
// ==========================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger the reveal for sibling cards
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sib, i) => {
        if (sib === entry.target) delay = i * 100;
      });

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px',
});

revealElements.forEach(el => revealObserver.observe(el));

// ==========================================
// 6. NEWS CAROUSEL
// ==========================================
const newsCarousel = document.getElementById('newsCarousel');
const newsNavPrev = document.getElementById('newsNavPrev');
const newsNavNext = document.getElementById('newsNavNext');

if (newsCarousel && newsNavPrev && newsNavNext) {
  const scrollAmount = 364; // card width + gap

  newsNavNext.addEventListener('click', () => {
    newsCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  newsNavPrev.addEventListener('click', () => {
    newsCarousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  // Auto-scroll
  let autoScrollInterval = setInterval(() => {
    if (newsCarousel.scrollLeft + newsCarousel.clientWidth >= newsCarousel.scrollWidth - 10) {
      newsCarousel.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      newsCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  }, 4000);

  // Pause auto-scroll on hover
  newsCarousel.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
  newsCarousel.addEventListener('mouseleave', () => {
    autoScrollInterval = setInterval(() => {
      if (newsCarousel.scrollLeft + newsCarousel.clientWidth >= newsCarousel.scrollWidth - 10) {
        newsCarousel.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        newsCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }, 4000);
  });
}

// ==========================================
// 7. JOIN FORM — Certificate Generation
// ==========================================
const joinForm = document.getElementById('joinForm');
const formSuccess = document.getElementById('formSuccess');

// Generate unique member ID: MOK-XXXXXX
function generateMemberId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = 'MOK-';
  for (let i = 0; i < 6; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

function formatDate(date) {
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

if (joinForm) {
  joinForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Gather values
    const name = document.getElementById('joinName').value.trim();
    const email = document.getElementById('joinEmail').value.trim();
    const phone = document.getElementById('joinPhone').value.trim();
    const state = document.getElementById('joinState').value;
    const district = document.getElementById('joinDistrict').value.trim();
    const reason = document.getElementById('joinReason').value.trim();

    if (!name || !email || !phone || !state || !district || !reason) {
      shakeButton();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      shakeButton();
      return;
    }

    // Generate ID & Date
    const memberId = generateMemberId();
    const joinDate = formatDate(new Date());

    // Populate certificate
    document.getElementById('certName').textContent = name;
    document.getElementById('certId').textContent = memberId;
    document.getElementById('certDate').textContent = joinDate;
    document.getElementById('certState').textContent = state;
    document.getElementById('certDistrict').textContent = district;

    // Show certificate
    joinForm.style.display = 'none';
    formSuccess.classList.add('show');

    // Scroll to certificate
    setTimeout(() => {
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);

    // Log data
    console.log('MOK Membership:', { memberId, name, email, phone, state, district, reason, joinDate });
  });

  function shakeButton() {
    const btn = document.getElementById('joinSubmitBtn');
    btn.style.animation = 'shake 0.5s ease';
    setTimeout(() => { btn.style.animation = ''; }, 500);
  }
}

// ==========================================
// 7b. DOWNLOAD CERTIFICATE AS IMAGE (Canvas)
// ==========================================
const downloadCertBtn = document.getElementById('downloadCertBtn');

if (downloadCertBtn) {
  downloadCertBtn.addEventListener('click', () => {
    const memberName = document.getElementById('certName').textContent;
    const memberId = document.getElementById('certId').textContent;
    const joinDate = document.getElementById('certDate').textContent;
    const state = document.getElementById('certState').textContent;
    const district = document.getElementById('certDistrict').textContent;

    // Create high-res canvas
    const cvs = document.createElement('canvas');
    const scale = 2;
    const W = 900 * scale;
    const H = 640 * scale;
    cvs.width = W;
    cvs.height = H;
    const c = cvs.getContext('2d');
    c.scale(scale, scale);
    const w = 900, h = 640;

    // Background
    c.fillStyle = '#FDF8F0';
    c.fillRect(0, 0, w, h);

    // Outer border
    c.strokeStyle = '#6B1024';
    c.lineWidth = 4;
    c.strokeRect(12, 12, w - 24, h - 24);

    // Inner border
    c.strokeStyle = '#E07A93';
    c.lineWidth = 1;
    c.strokeRect(20, 20, w - 40, h - 40);

    // Corner ornaments
    const ornSize = 30;
    c.strokeStyle = '#6B1024';
    c.lineWidth = 2;
    [[24, 24, 1, 1], [w - 24, 24, -1, 1], [24, h - 24, 1, -1], [w - 24, h - 24, -1, -1]].forEach(([x, y, dx, dy]) => {
      c.beginPath();
      c.moveTo(x, y + ornSize * dy);
      c.lineTo(x, y);
      c.lineTo(x + ornSize * dx, y);
      c.stroke();
    });

    // Fist circle icon
    c.beginPath();
    c.arc(w / 2, 65, 25, 0, Math.PI * 2);
    c.strokeStyle = '#6B1024';
    c.lineWidth = 2;
    c.stroke();

    // Fist (simplified)
    c.beginPath();
    c.moveTo(w / 2, 83);
    c.lineTo(w / 2, 63);
    c.moveTo(w / 2 - 5, 58);
    c.lineTo(w / 2 + 5, 53);
    c.strokeStyle = '#6B1024';
    c.lineWidth = 2.5;
    c.lineCap = 'round';
    c.stroke();

    // Party Name
    c.textAlign = 'center';
    c.fillStyle = '#6B1024';
    c.font = '700 16px Outfit, sans-serif';
    c.letterSpacing = '3px';
    c.fillText('MOK — MAKKAL OTRUMAI KATCHI', w / 2, 110);

    // Subtitle
    c.fillStyle = '#888';
    c.font = '500 9px Inter, sans-serif';
    c.fillText('VOICE OF THE PEOPLE  ·  POWER TO CHANGE', w / 2, 126);

    // Certificate Title
    c.fillStyle = '#5C0E1F';
    c.font = '900 28px Outfit, sans-serif';
    c.fillText('Certificate of Membership', w / 2, 168);

    // Divider
    const grad = c.createLinearGradient(w / 2 - 50, 0, w / 2 + 50, 0);
    grad.addColorStop(0, '#6B1024');
    grad.addColorStop(1, '#D4A853');
    c.fillStyle = grad;
    c.fillRect(w / 2 - 50, 178, 100, 3);

    // "This is to certify that"
    c.fillStyle = '#555';
    c.font = '400 13px Inter, sans-serif';
    c.fillText('This is to certify that', w / 2, 210);

    // Member Name
    c.fillStyle = '#4A0B19';
    c.font = '800 30px Outfit, sans-serif';
    c.fillText(memberName, w / 2, 248);

    // Underline
    const nameWidth = c.measureText(memberName).width;
    c.strokeStyle = '#E07A93';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(w / 2 - nameWidth / 2 - 10, 256);
    c.lineTo(w / 2 + nameWidth / 2 + 10, 256);
    c.stroke();

    // Body text
    c.fillStyle = '#555';
    c.font = '400 13px Inter, sans-serif';
    c.fillText('has been officially enrolled as a proud member of Makkal Otrumai Katchi (MOK)', w / 2, 282);

    // Details box
    const boxX = 120, boxY = 310, boxW = w - 240, boxH = 100;
    c.fillStyle = 'rgba(107, 16, 36, 0.03)';
    c.fillRect(boxX, boxY, boxW, boxH);
    c.strokeStyle = 'rgba(107, 16, 36, 0.1)';
    c.lineWidth = 1;
    c.strokeRect(boxX, boxY, boxW, boxH);

    // Detail items
    const details = [
      { label: 'MEMBER ID', value: memberId, x: boxX + 50, y: boxY + 30 },
      { label: 'DATE OF JOINING', value: joinDate, x: boxX + boxW / 2 + 50, y: boxY + 30 },
      { label: 'STATE', value: state, x: boxX + 50, y: boxY + 72 },
      { label: 'DISTRICT', value: district, x: boxX + boxW / 2 + 50, y: boxY + 72 },
    ];

    details.forEach(d => {
      c.textAlign = 'left';
      c.fillStyle = '#888';
      c.font = '700 8px Inter, sans-serif';
      c.fillText(d.label, d.x, d.y);
      c.fillStyle = '#5C0E1F';
      c.font = '700 14px Outfit, sans-serif';
      c.fillText(d.value, d.x, d.y + 18);
    });

    // Signature lines
    c.textAlign = 'center';

    // Left sig — Aggai
    c.fillStyle = '#5C0E1F';
    c.font = '700 26px Dancing Script, cursive';
    c.fillText('Aggai', 230, 498);

    c.strokeStyle = '#999';
    c.lineWidth = 0.8;
    c.beginPath();
    c.moveTo(150, 510);
    c.lineTo(310, 510);
    c.stroke();
    c.fillStyle = '#777';
    c.font = '600 8px Inter, sans-serif';
    c.fillText('PARTY FOUNDER & PRESIDENT', 230, 524);

    // Right sig — Asher
    c.fillStyle = '#5C0E1F';
    c.font = '700 26px Dancing Script, cursive';
    c.fillText('Asher', 670, 498);

    c.strokeStyle = '#999';
    c.lineWidth = 0.8;
    c.beginPath();
    c.moveTo(590, 510);
    c.lineTo(750, 510);
    c.stroke();
    c.fillStyle = '#777';
    c.font = '600 8px Inter, sans-serif';
    c.fillText('GENERAL SECRETARY', 670, 524);

    // Seal circle
    c.beginPath();
    c.arc(w / 2, 500, 35, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(107, 16, 36, 0.15)';
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = 'rgba(107, 16, 36, 0.08)';
    c.fill();
    c.fillStyle = 'rgba(107, 16, 36, 0.2)';
    c.font = '900 18px Outfit, sans-serif';
    c.fillText('MOK', w / 2, 503);
    c.font = '600 7px Inter, sans-serif';
    c.fillText('OFFICIAL SEAL', w / 2, 518);

    // Bottom motto
    c.fillStyle = '#C4405F';
    c.font = '700 9px Outfit, sans-serif';
    c.fillText('PEOPLE BEFORE POLITICS', w / 2, 580);

    // Bottom line
    c.strokeStyle = 'rgba(107, 16, 36, 0.15)';
    c.lineWidth = 0.5;
    c.beginPath();
    c.moveTo(100, 594);
    c.lineTo(w - 100, 594);
    c.stroke();

    c.fillStyle = '#aaa';
    c.font = '400 8px Inter, sans-serif';
    c.fillText('© 2026 MOK – Makkal Otrumai Katchi. This certificate is digitally generated.', w / 2, 610);

    // Download
    const link = document.createElement('a');
    link.download = `MOK-Membership-${memberId}.png`;
    link.href = cvs.toDataURL('image/png');
    link.click();
  });
}

// Shake animation (added dynamically)
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
    20%, 40%, 60%, 80% { transform: translateX(4px); }
  }
`;
document.head.appendChild(shakeStyle);

// ==========================================
// 8. SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 10;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});

// ==========================================
// 9. TYPING EFFECT — hero badge (subtle)
// ==========================================
const heroBadge = document.querySelector('.hero-badge');
if (heroBadge) {
  heroBadge.style.animation = 'fadeIn 1.5s ease forwards';
  heroBadge.style.animationDelay = '2s';
  heroBadge.style.opacity = '0';
}

// Hero content staggered entrance
const heroContent = document.querySelector('.hero-content');
if (heroContent) {
  const children = heroContent.children;
  Array.from(children).forEach((child, i) => {
    child.style.opacity = '0';
    child.style.transform = 'translateY(30px)';
    child.style.transition = `all 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${1.8 + i * 0.2}s`;

    setTimeout(() => {
      child.style.opacity = '1';
      child.style.transform = 'translateY(0)';
    }, 100);
  });
}

// ==========================================
// 10. COUNTER ANIMATION UTILITY (if needed)
// ==========================================
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.floor(eased * target);

    element.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString();
    }
  }

  requestAnimationFrame(update);
}
