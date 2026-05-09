/* ===================================================
   MOTHER'S DAY WEBPAGE — script.js
   All interactivity: loading, animations, gallery,
   video, music player, typing effect, particles
   =================================================== */

/* ============================================
   📸 CUSTOMIZE YOUR PHOTOS HERE
   Add your image filenames from the /images folder
   ============================================ */
const PHOTOS = [
  { src: "images/photo1.jpg",  caption: "Amma, forever my heart ❤️" },
  { src: "images/photo2.jpg",  caption: "Together always 🌸" },
  { src: "images/photo3.jpg",  caption: "My safe place 🏡" },
  { src: "images/photo4.jpg",  caption: "Matching hearts 💜" },
  { src: "images/photo5.jpg",  caption: "Our beautiful bond 💕" },
  { src: "images/photo6.jpg",  caption: "Every moment with you ✨" },
  { src: "images/photo7.jpg",  caption: "Joy and love 🌺" },
  { src: "images/photo8.jpg",  caption: "Pure happiness 💖" },
  { src: "images/photo9.jpg",  caption: "My greatest blessing 🌹" },
  { src: "images/photo10.jpg", caption: "Strongest woman I know 💪" },
  { src: "images/photo11.jpg", caption: "My forever inspiration 🌟" },
];

/* ============================================
   🎬 CUSTOMIZE YOUR VIDEOS HERE
   Add your video filenames from the /videos folder
   ============================================ */
const VIDEOS = [
  { src: "videos/video1.mp4", title: "A Memory Together 💕", caption: "Moments I'll treasure forever 🌸" },
  { src: "videos/video2.mp4", title: "Our Story ❤️",         caption: "Written with love, Gopika 💖" },
];

/* ============================================
   🎵 CUSTOMIZE YOUR MUSIC HERE
   Add your audio filenames from the /music folder
   ============================================ */
const TRACKS = [
  { src: "music/amma_song.mpeg", title: "For Amma ❤️" },
];

/* ============================================
   ✉️ CUSTOMIZE THE LETTER TEXT HERE
   ============================================ */
const LETTER_TEXT = `Amma,

No words will ever be enough to thank you for everything you've done for me.

You carried me before you even knew me. You loved me before the world did. You stayed up through my every fever, my every tear, my every doubt — and you never complained, not once.

You are my first home. The safest place I have ever known. When the world felt too loud, too cold, too hard — you were always there, warm and steady and unshakeable.

I have watched you sacrifice silently. I have seen you put everyone else before yourself, every single day. And I want you to know — I noticed. I always noticed. And I am endlessly grateful.

You are the strongest woman I have ever known, Amma. You are my greatest blessing. Everything beautiful in my life started with you.

Thank you for being my mother. Thank you for being YOU.

I love you forever and ever — through every lifetime, every distance, every moment.

Happy Mother's Day, Amma ❤️`;

/* ===================================================
   FROM HERE ON — MAIN LOGIC (you don't need to edit)
   =================================================== */

/* ===== LOADING SCREEN ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    const ls = document.getElementById('loadingScreen');
    if (ls) {
      ls.classList.add('hidden');
      setTimeout(() => ls.remove(), 900);
    }
  }, 2200);
});

/* ===== CURSOR GLOW ===== */
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
  if (cursorGlow) {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  }
});

document.addEventListener('mousedown', () => {
  if (cursorGlow) { cursorGlow.style.width = '50px'; cursorGlow.style.height = '50px'; }
});
document.addEventListener('mouseup', () => {
  if (cursorGlow) { cursorGlow.style.width = '28px'; cursorGlow.style.height = '28px'; }
});

/* ===== NAVBAR SCROLL & HAMBURGER ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(200,100,130,0.12)' : 'none';
  }
});

const hamburger = document.getElementById('navHamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

/* ===== DARK/LIGHT THEME TOGGLE ===== */
const themeToggle = document.getElementById('themeToggle');
let isDark = false;
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    document.body.classList.toggle('dark-theme', isDark);
    themeToggle.textContent = isDark ? '☀️' : '🌙';
  });
}

/* ===== FLOATING HEARTS (HERO) ===== */
function createFloatingHeart() {
  const container = document.getElementById('floatingHearts');
  if (!container) return;
  const hearts = ['❤️', '🩷', '💕', '💗', '🌸', '💖'];
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (0.8 + Math.random() * 1.4) + 'rem';
  heart.style.animationDuration = (8 + Math.random() * 10) + 's';
  heart.style.animationDelay = Math.random() * 5 + 's';
  container.appendChild(heart);
  setTimeout(() => heart.remove(), 20000);
}

setInterval(createFloatingHeart, 700);
for (let i = 0; i < 8; i++) setTimeout(createFloatingHeart, i * 300);

/* ===== FALLING PETALS (FINAL SECTION) ===== */
function createPetal() {
  const container = document.getElementById('finalPetals');
  if (!container) return;
  const petals = ['🌸', '🌺', '🌹', '🌷', '✿', '❀'];
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.textContent = petals[Math.floor(Math.random() * petals.length)];
  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
  petal.style.animationDuration = (6 + Math.random() * 8) + 's';
  petal.style.animationDelay = Math.random() * 3 + 's';
  container.appendChild(petal);
  setTimeout(() => petal.remove(), 14000);
}

const finalSection = document.getElementById('final');
const petalObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    setInterval(createPetal, 400);
    petalObserver.disconnect();
  }
}, { threshold: 0.2 });
if (finalSection) petalObserver.observe(finalSection);

/* ===== HEART BURST ON BUTTON CLICK ===== */
const loveBtn = document.getElementById('loveBtn');
const heartBurst = document.getElementById('heartBurst');
if (loveBtn && heartBurst) {
  loveBtn.addEventListener('click', () => {
    heartBurst.innerHTML = '';
    const emojis = ['❤️', '🩷', '💕', '💗', '💖', '🌸', '✨'];
    for (let i = 0; i < 20; i++) {
      const h = document.createElement('div');
      h.className = 'burst-heart';
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const angle = Math.random() * 360;
      const dist = 80 + Math.random() * 140;
      const tx = Math.cos(angle * Math.PI / 180) * dist + 'px';
      const ty = Math.sin(angle * Math.PI / 180) * dist + 'px';
      h.style.setProperty('--tx', tx);
      h.style.setProperty('--ty', ty);
      h.style.animationDelay = Math.random() * 0.3 + 's';
      heartBurst.appendChild(h);
    }
  });
}

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ===== PARTICLES BACKGROUND ===== */
(function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function Particle() {
    this.reset();
  }
  Particle.prototype.reset = function () {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.size = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.4 + 0.1;
    this.color = ['#f9c2c2', '#d8b4fe', '#bfdbfe', '#fbbf24'][Math.floor(Math.random() * 4)];
  };
  Particle.prototype.update = function () {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  };
  Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
  };

  for (let i = 0; i < 60; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = 1;
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ===== GALLERY LOADER ===== */
function loadGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  if (PHOTOS.length === 0) return; // Show placeholder

  grid.innerHTML = ''; // Remove placeholder

  PHOTOS.forEach((photo, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item reveal';
    item.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption || 'Memory'}" loading="lazy" />
      <div class="gallery-item-overlay">
        <span class="gallery-item-caption">${photo.caption || ''}</span>
      </div>
    `;
    item.addEventListener('click', () => openPhotoModal(photo.src, photo.caption || ''));
    grid.appendChild(item);
    // Re-observe for scroll reveal
    setTimeout(() => revealObserver.observe(item), 50 * i);
  });
}

/* ===== PHOTO MODAL ===== */
function openPhotoModal(src, caption) {
  const modal = document.getElementById('photoModal');
  const img = document.getElementById('photoModalImg');
  const cap = document.getElementById('photoModalCaption');
  if (modal && img && cap) {
    img.src = src;
    cap.textContent = caption;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closePhotoModal() {
  const modal = document.getElementById('photoModal');
  if (modal) { modal.classList.remove('active'); document.body.style.overflow = ''; }
}

document.getElementById('photoModalClose')?.addEventListener('click', closePhotoModal);
document.getElementById('photoModal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closePhotoModal();
});

/* ===== VIDEO LOADER ===== */
function loadVideos() {
  const grid = document.getElementById('videosGrid');
  if (!grid) return;
  if (VIDEOS.length === 0) return;

  grid.innerHTML = '';

  VIDEOS.forEach((video, i) => {
    const card = document.createElement('div');
    card.className = 'video-card reveal';
    card.innerHTML = `
      <div class="video-thumbnail">
        <video src="${video.src}" muted preload="metadata" tabindex="-1"></video>
        <div class="video-play-overlay">
          <div class="video-play-btn">▶</div>
        </div>
      </div>
      <div class="video-info">
        <h4>${video.title || 'Memory'}</h4>
        <p class="video-caption">${video.caption || ''}</p>
      </div>
    `;
    card.addEventListener('click', () => openVideoModal(video.src, video.caption || ''));
    grid.appendChild(card);
    setTimeout(() => revealObserver.observe(card), 80 * i);
  });
}

/* ===== VIDEO MODAL ===== */
function openVideoModal(src, caption) {
  const modal = document.getElementById('videoModal');
  const player = document.getElementById('videoModalPlayer');
  const cap = document.getElementById('videoModalCaption');
  if (modal && player && cap) {
    player.src = src;
    cap.textContent = caption;
    modal.classList.add('active');
    player.play().catch(() => {});
    document.body.style.overflow = 'hidden';
  }
}

function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  const player = document.getElementById('videoModalPlayer');
  if (modal && player) {
    player.pause();
    player.src = '';
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

document.getElementById('videoModalClose')?.addEventListener('click', closeVideoModal);
document.getElementById('videoModal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeVideoModal();
});

/* ===== MUSIC PLAYER ===== */
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const musicProgress = document.getElementById('musicProgress');
const musicCurrent = document.getElementById('musicCurrent');
const musicDuration = document.getElementById('musicDuration');
const musicTitle = document.getElementById('musicTitle');
const musicVinyl = document.getElementById('musicVinyl');

let currentTrack = 0;
let isPlaying = false;

function formatTime(s) {
  if (isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return m + ':' + (sec < 10 ? '0' : '') + sec;
}

function loadTrack(index) {
  if (TRACKS.length === 0) return;
  if (!audioPlayer) return;
  currentTrack = (index + TRACKS.length) % TRACKS.length;
  audioPlayer.src = TRACKS[currentTrack].src;
  if (musicTitle) musicTitle.textContent = TRACKS[currentTrack].title;
  if (isPlaying) audioPlayer.play().catch(() => {});
}

function togglePlay() {
  if (TRACKS.length === 0) {
    alert('Add your audio files to the /music folder and list them in script.js (see instructions at the top of script.js)');
    return;
  }
  if (!audioPlayer.src || audioPlayer.src === window.location.href) loadTrack(0);
  if (isPlaying) {
    audioPlayer.pause();
    isPlaying = false;
    if (playBtn) playBtn.textContent = '▶';
    if (musicVinyl) musicVinyl.classList.remove('spinning');
  } else {
    audioPlayer.play().catch(e => console.warn('Audio play failed:', e));
    isPlaying = true;
    if (playBtn) playBtn.textContent = '⏸';
    if (musicVinyl) musicVinyl.classList.add('spinning');
  }
}

playBtn?.addEventListener('click', togglePlay);
prevBtn?.addEventListener('click', () => { loadTrack(currentTrack - 1); isPlaying = true; if (playBtn) playBtn.textContent = '⏸'; });
nextBtn?.addEventListener('click', () => { loadTrack(currentTrack + 1); isPlaying = true; if (playBtn) playBtn.textContent = '⏸'; });

audioPlayer?.addEventListener('timeupdate', () => {
  if (!audioPlayer.duration) return;
  const pct = (audioPlayer.currentTime / audioPlayer.duration) * 100;
  if (musicProgress) musicProgress.value = pct;
  if (musicCurrent) musicCurrent.textContent = formatTime(audioPlayer.currentTime);
  if (musicDuration) musicDuration.textContent = formatTime(audioPlayer.duration);
});

musicProgress?.addEventListener('input', () => {
  if (audioPlayer.duration) {
    audioPlayer.currentTime = (musicProgress.value / 100) * audioPlayer.duration;
  }
});

audioPlayer?.addEventListener('ended', () => {
  if (TRACKS.length > 1) loadTrack(currentTrack + 1);
  else {
    isPlaying = false;
    if (playBtn) playBtn.textContent = '▶';
    if (musicVinyl) musicVinyl.classList.remove('spinning');
  }
});

/* ===== TYPING LETTER ANIMATION ===== */
function startTypingEffect() {
  const el = document.getElementById('letterBody');
  if (!el) return;

  el.innerHTML = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor-blink';
  el.appendChild(cursor);

  let i = 0;
  const speed = 28; // ms per character

  function type() {
    if (i < LETTER_TEXT.length) {
      const char = LETTER_TEXT[i];
      if (char === '\n') {
        cursor.before(document.createElement('br'));
      } else {
        cursor.before(document.createTextNode(char));
      }
      i++;
      setTimeout(type, char === '\n' ? speed * 3 : speed);
    }
  }

  type();
}

// Start typing when letter section is in view
const letterSection = document.getElementById('letter');
let typingStarted = false;
const letterObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !typingStarted) {
    typingStarted = true;
    setTimeout(startTypingEffect, 500);
    letterObserver.disconnect();
  }
}, { threshold: 0.3 });

if (letterSection) letterObserver.observe(letterSection);

/* ===== KEYBOARD SHORTCUT: ESC CLOSES MODALS ===== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePhotoModal();
    closeVideoModal();
  }
});

/* ===== INIT ===== */
loadGallery();
loadVideos();

// Pre-load first track info if available
if (TRACKS.length > 0 && musicTitle) {
  musicTitle.textContent = TRACKS[0].title;
  document.querySelector('.music-hint')?.remove();
}

console.log(`
💖 Mother's Day Webpage loaded successfully!
📸 Add photos to /images and update PHOTOS array in script.js
🎬 Add videos to /videos and update VIDEOS array in script.js
🎵 Add music to /music and update TRACKS array in script.js
`);
