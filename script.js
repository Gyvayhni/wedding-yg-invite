// ===========================
// SPLASH SCREEN
// ===========================
const splashScreen = document.getElementById('splashScreen');

// Prevent scrolling during splash
document.body.style.overflow = 'hidden';

// Remove splash after animation
setTimeout(() => {
  document.body.style.overflow = '';
  if (splashScreen) {
    splashScreen.classList.add('hidden');
    setTimeout(() => splashScreen.remove(), 200);
  }
}, 4600);

// ===========================
// SCROLL PROGRESS BAR
// ===========================
const scrollProgressBar = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  scrollProgressBar.style.width = progress + '%';
}, { passive: true });

// ===========================
// SCROLL REVEAL ANIMATIONS
// ===========================
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -60px 0px',
  threshold: 0.12
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach((el) => {
  revealObserver.observe(el);
});

// ===========================
// SMOOTH SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===========================
// HERO PARALLAX
// ===========================
const heroContent = document.querySelector('.hero-content');
const heroSection = document.querySelector('.hero');

window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroHeight = heroSection.offsetHeight;

  if (scrolled < heroHeight) {
    const opacity = 1 - (scrolled / heroHeight) * 1.3;
    const translateY = scrolled * 0.35;
    heroContent.style.opacity = Math.max(opacity, 0);
    heroContent.style.transform = `translateY(${translateY}px)`;
  }
}, { passive: true });

// ===========================
// TIMELINE LINE DRAW
// ===========================
const timelineLine = document.querySelector('.timeline-line');
const timeline = document.querySelector('.timeline');

if (timelineLine && timeline) {
  timelineLine.style.transformOrigin = 'top';
  timelineLine.style.transform = 'scaleY(0)';

  const lineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        requestAnimationFrame(() => {
          timelineLine.style.transition = 'transform 1.8s cubic-bezier(0.22, 1, 0.36, 1)';
          timelineLine.style.transform = 'scaleY(1)';
        });
        lineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  lineObserver.observe(timeline);
}

// ===========================
// STAGGERED TIMELINE ITEMS
// ===========================
const timelineItems = document.querySelectorAll('.timeline-item');
let timelineDelay = 0;

const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        const animEl = entry.target.querySelector('[data-animate]');
        if (animEl) animEl.classList.add('visible');
      }, timelineDelay);
      timelineDelay += 250;
      timelineObserver.unobserve(entry.target);
    }
  });
}, {
  rootMargin: '0px 0px -40px 0px',
  threshold: 0.1
});

timelineItems.forEach((item) => timelineObserver.observe(item));

// ===========================
// FLOATING PETALS
// ===========================
const petalsContainer = document.getElementById('floatingPetals');
const petalEmojis = ['🌸', '🪷', '🌺', '🌼'];

// Zones to ensure petals cover left, center, and right evenly
const petalZones = [
  { min: 0, max: 15 },   // far left
  { min: 10, max: 30 },  // left
  { min: 25, max: 45 },  // left-center
  { min: 40, max: 60 },  // center
  { min: 55, max: 75 },  // right-center
  { min: 70, max: 90 },  // right
  { min: 85, max: 100 }  // far right
];
let petalZoneIndex = 0;

// Declare sparkle refs early so stopPetals/resumePetals can use them
const sparkleContainer = document.getElementById('sparkleContainer');
let sparkleActive = true;
let sparkleInterval = null;

function createPetal() {
  if (!petalsActive) return;
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];

  // Cycle through zones so petals spread across full width
  const zone = petalZones[petalZoneIndex % petalZones.length];
  petalZoneIndex++;
  const startX = zone.min + Math.random() * (zone.max - zone.min);

  const duration = 8 + Math.random() * 10;
  const drift = (Math.random() - 0.5) * 120;
  const spin = Math.random() * 720 - 360;
  const size = 1.4 + Math.random() * 1.0;

  petal.style.cssText = `
    left: ${startX}%;
    top: -5vh;
    font-size: ${size}rem;
    animation-duration: ${duration}s;
    animation-delay: ${Math.random() * 1.5}s;
    --drift: ${drift}px;
    --spin: ${spin}deg;
  `;

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, (duration + 2) * 1000);
}

// Create petals periodically
let petalInterval = null;
let petalsActive = true;

function startPetals() {
  // Initial burst spread across all zones
  for (let i = 0; i < 10; i++) {
    setTimeout(createPetal, i * 400);
  }
  // Ongoing petals - more frequent
  petalInterval = setInterval(createPetal, 1800);
}

function stopPetals() {
  if (!petalsActive) return;
  petalsActive = false;
  sparkleActive = false;
  if (petalInterval) clearInterval(petalInterval);
  if (sparkleInterval) clearInterval(sparkleInterval);
  // Fade out remaining petals and sparkles
  petalsContainer.style.transition = 'opacity 1.5s ease';
  petalsContainer.style.opacity = '0';
  sparkleContainer.style.transition = 'opacity 1.5s ease';
  sparkleContainer.style.opacity = '0';
}

function resumePetals() {
  if (petalsActive) return;
  petalsActive = true;
  sparkleActive = true;
  petalsContainer.style.transition = 'opacity 1s ease';
  petalsContainer.style.opacity = '1';
  sparkleContainer.style.transition = 'opacity 1s ease';
  sparkleContainer.style.opacity = '1';
  petalInterval = setInterval(createPetal, 1800);
  sparkleInterval = setInterval(createSparkle, 1500);
}

// Stop petals before the letter/envelope section
const letterSection = document.getElementById('letter');
const storySection = document.getElementById('our-story');

// Only start petals if we're not already scrolled past the letter section
if (letterSection) {
  const letterTop = letterSection.getBoundingClientRect().top;
  if (letterTop > window.innerHeight) {
    startPetals();
  } else {
    // Already past letter section — keep petals off
    petalsActive = false;
    sparkleActive = false;
    petalsContainer.style.opacity = '0';
    sparkleContainer.style.opacity = '0';
  }
} else {
  startPetals();
}

if (letterSection) {
  const petalStopObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        stopPetals();
      }
    });
  }, { threshold: 0.05 });

  petalStopObserver.observe(letterSection);
}

// Resume petals when scrolling back up to story section
if (storySection) {
  const petalResumeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        resumePetals();
      }
    });
  }, { threshold: 0.2 });

  petalResumeObserver.observe(storySection);
}

// ===========================
// GOLD SPARKLES
// ===========================
function createSparkle() {
  if (!sparkleActive) return;

  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle';

  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const size = 2 + Math.random() * 4;
  const duration = 2 + Math.random() * 2;

  sparkle.style.cssText = `
    left: ${x}%;
    top: ${y}%;
    width: ${size}px;
    height: ${size}px;
    animation-duration: ${duration}s;
    animation-delay: ${Math.random() * 1}s;
  `;

  sparkleContainer.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, (duration + 1) * 1000);
}

// Sparkles on scroll
let sparkleThrottle = false;
window.addEventListener('scroll', () => {
  if (!sparkleThrottle && sparkleActive) {
    sparkleThrottle = true;
    for (let i = 0; i < 3; i++) {
      setTimeout(createSparkle, i * 100);
    }
    setTimeout(() => { sparkleThrottle = false; }, 300);
  }
}, { passive: true });

// Ambient sparkles
sparkleInterval = setInterval(createSparkle, 1500);

// ===========================
// COUNTDOWN TIMER
// ===========================
// Set your wedding date here (YYYY, MM-1, DD, HH, MM)
// August 29, 2027 at 9:00 AM (month is 0-indexed, so 7 = August)
const weddingDate = new Date(2027, 7, 29, 9, 0, 0);

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate - now;

  if (diff <= 0) {
    document.getElementById('cd-days').textContent = '0';
    document.getElementById('cd-hours').textContent = '0';
    document.getElementById('cd-mins').textContent = '0';
    document.getElementById('cd-secs').textContent = '0';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('cd-days').textContent = days;
  document.getElementById('cd-hours').textContent = hours.toString().padStart(2, '0');
  document.getElementById('cd-mins').textContent = mins.toString().padStart(2, '0');
  document.getElementById('cd-secs').textContent = secs.toString().padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ===========================
// MUSIC TOGGLE
// ===========================
const musicToggle = document.getElementById('musicToggle');
const weddingAudio = new Audio('wedding-song.mp3');
weddingAudio.loop = true;
weddingAudio.volume = 0.4;
let isPlaying = false;

function playMusic() {
  weddingAudio.play().then(() => {
    isPlaying = true;
    musicToggle.classList.add('playing');
    // Remove all auto-start listeners once playing
    ['click', 'touchstart', 'scroll', 'keydown'].forEach(evt => {
      document.removeEventListener(evt, playMusic, true);
    });
  }).catch(() => {});
}

// Register on ALL interaction types using capture phase
['click', 'touchstart', 'scroll', 'keydown'].forEach(evt => {
  document.addEventListener(evt, playMusic, true);
});

// Toggle button
musicToggle.addEventListener('click', () => {
  if (isPlaying) {
    weddingAudio.pause();
    musicToggle.classList.remove('playing');
    isPlaying = false;
  } else {
    weddingAudio.play();
    musicToggle.classList.add('playing');
    isPlaying = true;
  }
});

// ===========================
// RSVP FORM
// ===========================
// Replace this URL with your deployed Google Apps Script web app URL
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbwFkIOigO1SqIkq3KtrlQLBQ2MqQfjyDJMgHBPxZLzuH6UM62TAzIp6idDqW_sPm6dOTA/exec';

function handleRSVP(e) {
  e.preventDefault();

  const form = document.getElementById('rsvpForm');
  const submitBtn = document.getElementById('rsvpBtn');
  const successEl = document.getElementById('rsvpSuccess');
  const inviteText = document.getElementById('scrollInviteText');

  const name = document.getElementById('rsvpName').value.trim();
  const phone = document.getElementById('rsvpPhone').value.trim();
  const guests = document.getElementById('rsvpGuests').value;
  const message = document.getElementById('rsvpMessage').value.trim();
  const events = Array.from(document.querySelectorAll('input[name="events"]:checked'))
    .map(cb => cb.value);

  if (events.length === 0) {
    alert('Please select at least one event you will attend.');
    return;
  }

  // Loading state — show spinner, disable button
  submitBtn.disabled = true;
  submitBtn.classList.add('loading');

  fetch(GOOGLE_SHEET_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone, guests, events: events.map(e => '- ' + e).join('\n'), message })
  })
  .then(() => {
    // Hide form, update header, show success
    form.style.display = 'none';
    inviteText.textContent = 'Your presence is our greatest blessing';
    document.getElementById('successName').textContent = 'Dear ' + name + ',';
    successEl.classList.add('show');

    // Celebration burst of petals
    for (let i = 0; i < 15; i++) {
      setTimeout(createPetal, i * 150);
    }

    // Celebration sparkles
    for (let i = 0; i < 20; i++) {
      setTimeout(createSparkle, i * 100);
    }
  })
  .catch(() => {
    submitBtn.disabled = false;
    submitBtn.classList.remove('loading');
    alert('Something went wrong. Please try again.');
  });
}


// ===========================
// INVITATION CARD — MULTI-PAGE
// ===========================
const invitationCard = document.getElementById('invitationCard');
const cardFront = document.getElementById('cardFront');
const cardHint = document.getElementById('cardHint');
const cardInner = document.getElementById('cardInner');
const cardNav = document.getElementById('cardNav');
const cardPrev = document.getElementById('cardPrev');
const cardNext = document.getElementById('cardNext');
const cardDotsContainer = document.getElementById('cardDots');
const cardPages = document.querySelectorAll('.card-page');
let cardOpened = false;
let currentPage = 0;

// Build nav dots (only if invitation card exists)
if (cardDotsContainer) {
cardPages.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'card-nav-dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', (e) => {
    e.stopPropagation();
    goToPage(i);
  });
  cardDotsContainer.appendChild(dot);
});
}

function updateTheme(pageIndex) {
  const theme = cardPages[pageIndex].dataset.theme;
  // Apply theme on the whole card container so backface + inner + shadows all change
  const classes = invitationCard.className.replace(/\btheme-\S+/g, '').trim();
  invitationCard.className = classes + ' theme-' + theme;
}

function goToPage(index) {
  if (index < 0 || index >= cardPages.length) return;
  cardPages[currentPage].classList.remove('active');
  cardPages[index].classList.add('active');

  // Update dots
  const dots = cardDotsContainer.querySelectorAll('.card-nav-dot');
  dots[currentPage].classList.remove('active');
  dots[index].classList.add('active');

  currentPage = index;
  updateTheme(currentPage);

  // Update arrow states
  cardPrev.disabled = currentPage === 0;
  cardNext.disabled = currentPage === cardPages.length - 1;
}

function openCard() {
  if (cardOpened) return;
  cardOpened = true;
  cardFront.classList.add('opened');
  if (cardHint) cardHint.classList.add('hidden');

  // Show nav after cover finishes opening
  setTimeout(() => {
    cardNav.classList.add('visible');
  }, 1200);

  // Sparkles on open
  for (let i = 0; i < 8; i++) {
    setTimeout(createSparkle, i * 80);
  }
}

function closeCard() {
  if (!cardOpened) return;
  cardOpened = false;
  cardFront.classList.remove('opened');
  cardNav.classList.remove('visible');
  if (cardHint) cardHint.classList.remove('hidden');
  // Reset to first page
  goToPage(0);
}

// Navigation buttons
if (cardPrev) {
cardPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  goToPage(currentPage - 1);
});
}

if (cardNext) {
cardNext.addEventListener('click', (e) => {
  e.stopPropagation();
  goToPage(currentPage + 1);
});
}

// Initial state
if (cardPrev) cardPrev.disabled = true;
if (cardPages.length) updateTheme(0);

// --- Click interactions ---
const cardBackEl = document.querySelector('.card-back');

// Click the cover: open if closed, close if open
if (cardFront) {
cardFront.addEventListener('click', (e) => {
  e.stopPropagation();
  if (cardOpened) {
    closeCard();
  } else {
    openCard();
  }
});
}

// Click left/right half of inner card to navigate pages
if (cardBackEl) {
  cardBackEl.addEventListener('click', (e) => {
    if (!cardOpened) return;
    // Don't interfere with nav buttons or dots
    if (e.target.closest('.card-nav')) return;

    const rect = cardBackEl.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const midpoint = rect.width / 2;

    if (clickX > midpoint) {
      goToPage(currentPage + 1);
    } else {
      goToPage(currentPage - 1);
    }
  });
}

// Auto-open on scroll
if (invitationCard) {
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !cardOpened) {
        setTimeout(openCard, 600);
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  cardObserver.observe(invitationCard);
}

// Swipe support for mobile
let touchStartX = 0;

if (cardBackEl) {
  cardBackEl.addEventListener('touchstart', (e) => {
    if (!cardOpened) return;
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  cardBackEl.addEventListener('touchend', (e) => {
    if (!cardOpened) return;
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToPage(currentPage + 1);
      else goToPage(currentPage - 1);
    }
  }, { passive: true });
}

// ===========================
// HEART BURST ANIMATION (Letter Section — sides of envelope)
// ===========================
const heartBurstContainer = document.createElement('div');
heartBurstContainer.className = 'heart-burst-container';
const letterScene = document.querySelector('.letter-scene');
if (letterScene) letterScene.appendChild(heartBurstContainer);

const heartColors = ['#e74c6f', '#ff6b8a', '#ff8fa3', '#c94b7a', '#d4577a', '#f472b6'];

function createSVGHeart(size, color) {
  const wrapper = document.createElement('div');
  wrapper.className = 'svg-heart';
  wrapper.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="${color}"/></svg>`;
  return wrapper;
}

function createHeartBurst() {
  if (!heartsActive) return;
  const isLeft = Math.random() > 0.5;
  const sceneWidth = letterScene.offsetWidth;
  const sceneHeight = letterScene.offsetHeight;

  // Position on left or right side of envelope
  const x = isLeft
    ? sceneWidth * 0.02 + Math.random() * (sceneWidth * 0.28)
    : sceneWidth * 0.70 + Math.random() * (sceneWidth * 0.28);

  const y = 40 + Math.random() * (sceneHeight * 0.85);

  const color = heartColors[Math.floor(Math.random() * heartColors.length)];
  const startSize = 12 + Math.random() * 12;
  const growDuration = 1.0 + Math.random() * 0.6;

  const heart = createSVGHeart(startSize, color);
  heart.style.left = x + 'px';
  heart.style.top = y + 'px';
  heart.style.animationDuration = growDuration + 's';

  const floatX = (Math.random() - 0.5) * 30;
  const floatY = -(10 + Math.random() * 25);
  heart.style.setProperty('--float-x', floatX + 'px');
  heart.style.setProperty('--float-y', floatY + 'px');

  heartBurstContainer.appendChild(heart);

  // Burst into sparkles at peak
  setTimeout(() => {
    const rect = heart.getBoundingClientRect();
    const cRect = heartBurstContainer.getBoundingClientRect();
    const bx = rect.left - cRect.left + rect.width / 2;
    const by = rect.top - cRect.top + rect.height / 2;
    heart.remove();
    createHeartSparkles(bx, by, color);
  }, growDuration * 850);
}

function createHeartSparkles(x, y, color) {
  const count = 6 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i++) {
    const spark = document.createElement('div');
    spark.className = 'heart-sparkle';

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 20 + Math.random() * 30;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const size = 2.5 + Math.random() * 3.5;

    spark.style.cssText = `
      left: ${x}px; top: ${y}px;
      width: ${size}px; height: ${size}px;
      background: ${color};
      box-shadow: 0 0 ${size + 2}px ${color};
      --spark-x: ${dx}px; --spark-y: ${dy}px;
      animation: heartSparkle 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      animation-delay: ${i * 0.025}s;
    `;
    heartBurstContainer.appendChild(spark);
    setTimeout(() => spark.remove(), 900);
  }

  // Tiny heart pop at burst point
  const pop = createSVGHeart(14, color);
  pop.classList.add('heart-pop');
  pop.style.left = x + 'px';
  pop.style.top = y + 'px';
  heartBurstContainer.appendChild(pop);
  setTimeout(() => pop.remove(), 700);
}

// Continuous hearts — start/stop based on section visibility
let heartsActive = false;
let heartInterval = null;

function startHearts() {
  if (heartsActive) return;
  heartsActive = true;
  // Initial burst
  for (let i = 0; i < 10; i++) {
    setTimeout(createHeartBurst, i * 150);
  }
  // Ongoing — two hearts every 500ms
  heartInterval = setInterval(() => {
    createHeartBurst();
    setTimeout(createHeartBurst, 200);
  }, 500);
}

function stopHearts() {
  if (!heartsActive) return;
  heartsActive = false;
  if (heartInterval) clearInterval(heartInterval);
  heartInterval = null;
}

// Start hearts when letter section is visible, stop when not
if (letterSection) {
  const heartObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        startHearts();
      } else {
        stopHearts();
      }
    });
  }, { threshold: 0.1 });

  heartObserver.observe(letterSection);
}

// ===========================
// LETTER ENVELOPE & POPUP CARDS
// ===========================
const envelopeEl = document.getElementById('envelope');
const envelopeFlap = document.getElementById('envelopeFlap');
const envelopeHint = document.getElementById('envelopeHint');
const popupCards = document.getElementById('popupCards');
const cardModal = document.getElementById('cardModal');
const cardModalOverlay = document.getElementById('cardModalOverlay');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
let envelopeOpened = false;

// Event data for modal
const eventData = {
  'bride-seeing': { icon: '🪷', name: 'Bride Seeing Ceremony', aka: 'Pennu Paakkal', desc: 'The first step of our journey together — where two families meet and blessings begin to flow.', theme: 'modal-bride-seeing' },
  'groom-seeing': { icon: '🌸', name: 'Groom Seeing Ceremony', aka: 'Mappillai Paarthal', desc: 'A heartfelt gathering where warmth, laughter, and love fill the room as families come together.', theme: 'modal-groom-seeing' },
  'engagement': { icon: '💍', name: 'Engagement Ceremony', aka: 'Nischayathartham', desc: 'The moment we seal our promise — with rings exchanged, hearts united, and a future written in love.', theme: 'modal-engagement' },
  'rom': { icon: '📜', name: 'Registration of Marriage', aka: 'ROM', desc: 'The official union — where our love becomes a promise sealed by law, witnessed by those closest to our hearts.', theme: 'modal-rom' },
  'wedding': { icon: '🔥', name: 'Wedding Ceremony', aka: 'Thirumanam', desc: 'The sacred union — where two souls become one, blessed by tradition, surrounded by love.', theme: 'modal-wedding' }
};

// Open envelope
if (envelopeEl) {
  envelopeEl.addEventListener('click', () => {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelopeFlap.classList.add('opened');
    envelopeEl.classList.add('opened');
    if (envelopeHint) envelopeHint.classList.add('hidden');

    // Show cards after envelope opens
    setTimeout(() => {
      popupCards.classList.add('visible');
    }, 600);

    // Sparkles
    for (let i = 0; i < 10; i++) {
      setTimeout(createSparkle, i * 80);
    }
  });
}

// Click a popup card → open modal
document.querySelectorAll('.popup-card').forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.popup;
    const data = eventData[key];
    if (!data) return;

    modalContent.className = 'modal-card-content ' + data.theme;

    if (key === 'bride-seeing') {
      modalContent.innerHTML = `
        <img src="bride-seeing-poster-edited.png" alt="Bride Seeing Ceremony" class="poster-img" />
      `;
    } else if (key === 'groom-seeing') {
      modalContent.innerHTML = `
        <img src="groom-seeing-poster-edited.png" alt="Groom Seeing Ceremony" class="poster-img" />
      `;
    } else if (key === 'engagement') {
      modalContent.innerHTML = `
        <img src="engagement-poster-edited.png" alt="Engagement Ceremony" class="poster-img" />
      `;
    } else if (key === 'rom') {
      modalContent.innerHTML = `
        <img src="rom-poster-edited.png" alt="Registration of Marriage" class="poster-img" />
      `;
    } else if (key === 'wedding') {
      modalContent.innerHTML = `
        <img src="wedding-poster-edited.png" alt="Wedding Ceremony" class="poster-img" />
      `;
    } else {
      modalContent.innerHTML = `
        <div class="card-event-icon">${data.icon}</div>
        <h3 class="card-event-name">${data.name}</h3>
        <p class="card-event-aka">${data.aka}</p>
        <div class="card-event-divider"><span>✦</span></div>
        <div class="card-details-box">
          <div class="card-detail-item"><span>📅</span><span>Date To Be Announced</span></div>
          <div class="card-detail-item"><span>⏰</span><span>Time To Be Announced</span></div>
          <div class="card-detail-item"><span>📍</span><span>Venue To Be Announced</span></div>
        </div>
        <p class="card-event-desc">${data.desc}</p>
        <div class="card-closing-diyas">🪔 🪔 🪔</div>
      `;
    }

    cardModal.classList.add('open');
  });
});

// Close modal
function closeModal() { cardModal.classList.remove('open'); }
if (modalClose) modalClose.addEventListener('click', closeModal);
if (cardModalOverlay) cardModalOverlay.addEventListener('click', closeModal);

// ===========================
// THEME COLOR ON SCROLL
// ===========================
const eventSections = document.querySelectorAll('.event-section');

const colorShiftObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const colors = {
        'event-bride-seeing': '#1a3a6c',
        'event-groom-seeing': '#e8b4b8',
        'event-engagement': '#e07b28',
        'event-wedding': '#6b1d2a'
      };

      for (const [cls, color] of Object.entries(colors)) {
        if (entry.target.classList.contains(cls)) {
          let meta = document.querySelector('meta[name="theme-color"]');
          if (meta) meta.content = color;
          break;
        }
      }
    }
  });
}, { threshold: 0.4 });

eventSections.forEach((section) => colorShiftObserver.observe(section));

// ===========================
// GALLERY STAGGER ANIMATION
// ===========================
const scrapbookItems = document.querySelectorAll('.scrapbook-item');

const scrapbookObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      scrapbookObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

scrapbookItems.forEach((item) => {
  scrapbookObserver.observe(item);
});

// --- Scroll click-to-unroll ---
const scrollWrapper = document.getElementById('scrollWrapper');
if (scrollWrapper) {
  scrollWrapper.addEventListener('click', function handler() {
    if (scrollWrapper.classList.contains('unrolled')) return;
    scrollWrapper.classList.add('unrolled');

    // Sparkles on unroll
    for (let i = 0; i < 10; i++) {
      setTimeout(createSparkle, i * 80);
    }
  });
}

