/* =========================================================
   MERRY CHRISTMAS, LÍVIA — GOTHAM NOIR INTERACTIVITY
   ========================================================= */
(() => {
  'use strict';

  // ---- Dados das 21 fotos únicas (14 com legendas oficiais revisadas) ----
  const PHOTOS = [
    { src: 'assets/casal/01-primeiro-evento.jpg', code: 'FILE // 01', caption: 'Nosso primeiro evento juntos (combinando de óculos ainda 🤏)' },
    { src: 'assets/casal/02-melhores-amigos.jpg', code: 'FILE // 02', caption: 'A gente com os nossos melhores amigos' },
    { src: 'assets/casal/03-primeiro-date.jpg', code: 'FILE // 03', caption: 'Nosso primeiro date oficial, Dia dos Namorados, meu pai me perseguindo cheio de ódio e a primeira vez que dormi na sua casa' },
    { src: 'assets/casal/04-centro-cidade.jpg', code: 'FILE // 04', caption: 'Primeira vez indo pro centro da cidade e não pude deixar de fotografar a sua beleza descomunal moggando todos ao redor' },
    { src: 'assets/casal/05-aniversario-mae.jpg', code: 'FILE // 05', caption: 'A gente no aniversário da minha mãe, de novo comida japonesa, você disputando queda de braço com o Ítalo' },
    { src: 'assets/casal/06-seus-olhos.jpg', code: 'FILE // 06', caption: '"Se os meus olhos te cantassem como cantam os teus\n\nEu ficaria bem, Tu ficaria bem"' },
    { src: 'assets/casal/07-praia-coco.jpg', code: 'FILE // 07', caption: 'A gente indo pra praia pela primeira vez juntos: muito sol, muitas risadas, água de coco e uma foto INCRÍVEL que o Marcello tirou nossa' },
    { src: 'assets/casal/08-livia-tuyo.jpg', code: 'FILE // 08', caption: 'Sua primeira foto com o Tuyo, segurando-o nos braços, tal como você segurará o Benjamin em breve' },
    { src: 'assets/casal/09-beijo-por-do-sol.jpg', code: 'FILE // 09', caption: 'Na minha opinião, nossa melhor foto até hoje. Nunca me esqueço desse dia (a gente caçando todos os pepes 🐟🐑)' },
    { src: 'assets/casal/10-pier-agua.jpg', code: 'FILE // 10', caption: '' },
    { src: 'assets/casal/11-espelho-moletom.jpg', code: 'FILE // 11', caption: '' },
    { src: 'assets/casal/12-beijo-bochecha.jpg', code: 'FILE // 12', caption: '' },
    { src: 'assets/casal/13-pijama-xadrez.jpg', code: 'FILE // 13', caption: '' },
    { src: 'assets/casal/14-noite-sorriso.jpg', code: 'FILE // 14', caption: '' },
    { src: 'assets/casal/15-alianca.jpg', code: 'FILE // 15', caption: '' },
    { src: 'assets/casal/16-infancia.jpg', code: 'FILE // 16', caption: '' },
    { src: 'assets/casal/17-aniversario-chapeuzinho.jpg', code: 'FILE // 17', caption: 'Você no meu aniversário toda se querendo, pouco tempo antes da gente se beijar (um dos últimos resquícios de fotografia de quando você ainda era apenas minha amiga)' },
    { src: 'assets/casal/18-aniversario-mariana.jpg', code: 'FILE // 18', caption: 'Aniversário da Mariana — nesse dia foi a primeira vez que te chamei de namorada (nas mensagens do Uber) e você ficou toda boba' },
    { src: 'assets/casal/19-primeira-rosa.jpg', code: 'FILE // 19', caption: 'Aniversário do Ítalo: muita encheção de cara, piscina e o mais importante — essa foi a primeira rosa que eu te dei (primeira de muitas, viu 🌹)' },
    { src: 'assets/casal/20-festa-junina.jpg', code: 'FILE // 20', caption: 'Nossa primeira "festa" junina juntos — dia traumatizante por conta do Paulo e da Lilith, porém não posso deixar passar porque estávamos igual dois pombinhos nesse dia' },
    { src: 'assets/casal/21-familia-inteira.jpg', code: 'FILE // 21', caption: 'Essa foto é do dia em que te apresentei pra minha família praticamente inteira (tava todo nervoso nesse dia)' },
  ];

  // ---- Elementos principais ----
  const body = document.body;
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderPct = document.getElementById('preloader-pct');
  const coverGate = document.getElementById('cover-gate');
  const openGiftBtn = document.getElementById('open-gift-btn');
  const mainExperience = document.getElementById('main-experience');
  const xmasLights = document.getElementById('xmas-lights');
  const xmasBulbs = document.getElementById('xmas-bulbs');
  const hudControls = document.getElementById('hud-controls');

  const bgm = document.getElementById('bgm-audio');
  const btnAudio = document.getElementById('btn-audio');
  const audioLabel = document.getElementById('audio-label');
  const btnBats = document.getElementById('btn-bats');
  const batsLabel = document.getElementById('bats-label');

  // ---- 1. Gera varal de luzinhas de Natal dark ----
  function buildLights() {
    const count = Math.min(26, Math.max(12, Math.floor(window.innerWidth / 58)));
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const bulb = document.createElement('span');
      bulb.className = 'xmas-bulb';
      if (i % 7 === 3) bulb.classList.add('xmas-bulb--red');
      else if (i % 5 === 2) bulb.classList.add('xmas-bulb--warm');
      bulb.style.animationDelay = `${(i * 0.27) % 2.6}s`;
      bulb.style.animationDuration = `${2.2 + (i % 4) * 0.45}s`;
      frag.appendChild(bulb);
    }
    xmasBulbs.innerHTML = '';
    xmasBulbs.appendChild(frag);
  }
  buildLights();
  window.addEventListener('resize', buildLights, { passive: true });

  // ---- 2. Preloader cinematográfico (0% → 100%) ----
  function runPreloader() {
    const duration = 1900;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      // Ease-out cubic suave
      const eased = 1 - Math.pow(1 - t, 2.4);
      const pct = Math.round(eased * 100);
      preloaderBar.style.width = `${pct}%`;
      preloaderPct.textContent = `${pct}%`;
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          preloader.classList.add('is-done');
        }, 260);
      }
    }
    requestAnimationFrame(tick);
  }
  runPreloader();

  // ---- 3. Sistema de Morcegos em Canvas 2D (substitui neve) ----
  const canvas = document.getElementById('bats-canvas');
  const ctx = canvas.getContext('2d');
  let cw = 0;
  let ch = 0;
  let dpr = 1;
  let bats = [];
  let batMode = 'normal'; // 'normal' | 'intenso' | 'suave'
  let batsActive = false;
  let rafId = null;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  function createBat(isBurst = false) {
    const dir = Math.random() > 0.35 ? 1 : -1;
    const scale = isBurst ? 0.55 + Math.random() * 1.15 : 0.32 + Math.random() * 0.68;
    return {
      x: isBurst ? cw * 0.5 + (Math.random() - 0.5) * 180 : dir > 0 ? -60 - Math.random() * cw * 0.4 : cw + 60 + Math.random() * cw * 0.4,
      y: isBurst ? ch * 0.52 + (Math.random() - 0.5) * 120 : 40 + Math.random() * (ch - 80),
      vx: isBurst ? (Math.random() - 0.5) * 11 + (Math.random() > 0.5 ? 3 : -3) : dir * (0.7 + Math.random() * 1.35),
      vy: isBurst ? -4 - Math.random() * 7 : (Math.random() - 0.5) * 0.45,
      scale,
      phase: Math.random() * Math.PI * 2,
      flapSpeed: isBurst ? 0.28 + Math.random() * 0.12 : 0.11 + Math.random() * 0.08,
      alpha: isBurst ? 0.72 + Math.random() * 0.26 : 0.22 + Math.random() * 0.36,
      burst: isBurst,
      life: 0,
      tint: Math.random() > 0.86 ? 'gold' : 'dark',
    };
  }

  function targetAmbientCount() {
    const base = window.innerWidth < 640 ? 11 : 18;
    if (batMode === 'intenso') return Math.round(base * 1.85);
    if (batMode === 'suave') return Math.max(4, Math.round(base * 0.4));
    return base;
  }

  function drawBat(b) {
    const flap = Math.sin(b.phase);
    const wingLift = flap * 10;
    const tipY = -6 + flap * 14;
    ctx.save();
    ctx.translate(b.x, b.y);
    const angle = Math.atan2(b.vy, Math.abs(b.vx) + 1.5) * 0.45 * (b.vx >= 0 ? 1 : -1);
    ctx.rotate(angle);
    ctx.scale(b.scale, b.scale);
    ctx.globalAlpha = b.alpha;
    ctx.fillStyle = b.tint === 'gold' ? '#f5c518' : '#181a22';
    ctx.strokeStyle = b.tint === 'gold' ? 'rgba(255,208,0,0.45)' : 'rgba(245,197,24,0.18)';
    ctx.lineWidth = 0.8;

    ctx.beginPath();
    // Cabeça e orelhas
    ctx.moveTo(0, -4);
    ctx.lineTo(-2.5, -8);
    ctx.lineTo(-4.5, -2.5);
    // Asa esquerda
    ctx.quadraticCurveTo(-15, -10 + wingLift * 0.7, -28, tipY);
    ctx.quadraticCurveTo(-20, 2 + wingLift * 0.3, -15, 7 + flap * 3);
    ctx.quadraticCurveTo(-8, 1, -4, 6);
    // Cauda
    ctx.lineTo(0, 9);
    ctx.lineTo(4, 6);
    // Asa direita
    ctx.quadraticCurveTo(8, 1, 15, 7 + flap * 3);
    ctx.quadraticCurveTo(20, 2 + wingLift * 0.3, 28, tipY);
    ctx.quadraticCurveTo(15, -10 + wingLift * 0.7, 4.5, -2.5);
    ctx.lineTo(2.5, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function stepBats() {
    ctx.clearRect(0, 0, cw, ch);
    const desired = targetAmbientCount();
    let ambientCount = 0;

    for (let i = bats.length - 1; i >= 0; i--) {
      const b = bats[i];
      b.phase += b.flapSpeed;
      b.x += b.vx;
      b.y += b.vy + Math.sin(b.phase * 0.5) * 0.32;
      b.life++;

      if (b.burst) {
        if (b.life > 120 || b.x < -120 || b.x > cw + 120 || b.y < -120 || b.y > ch + 120) {
          bats.splice(i, 1);
          continue;
        }
      } else {
        ambientCount++;
        if (b.x > cw + 90) b.x = -70;
        if (b.x < -90) b.x = cw + 70;
        if (b.y < -40) b.y = ch + 30;
        if (b.y > ch + 40) b.y = -30;
      }
      drawBat(b);
    }

    if (batsActive && ambientCount < desired) {
      bats.push(createBat(false));
    } else if (ambientCount > desired) {
      const idx = bats.findIndex((b) => !b.burst);
      if (idx !== -1) bats.splice(idx, 1);
    }

    rafId = requestAnimationFrame(stepBats);
  }

  function triggerBatBurst() {
    canvas.classList.add('is-burst');
    const burstCount = window.innerWidth < 640 ? 28 : 42;
    for (let i = 0; i < burstCount; i++) {
      bats.push(createBat(true));
    }
    if (!rafId) stepBats();
    setTimeout(() => {
      canvas.classList.remove('is-burst');
    }, 1500);
  }

  btnBats.addEventListener('click', () => {
    const order = ['normal', 'intenso', 'suave'];
    batMode = order[(order.indexOf(batMode) + 1) % order.length];
    const labels = { normal: 'MORCEGOS', intenso: 'ENXAME', suave: 'SUAVE' };
    batsLabel.textContent = labels[batMode];
    btnBats.classList.toggle('is-muted', batMode === 'suave');
  });

  // ---- 4. Áudio de fundo (fade-in, toggle, ducking para vídeo) ----
  const BGM_NORMAL_VOL = 0.52;
  const BGM_DUCK_VOL = 0.14;
  let userMuted = false;
  let fadeTimer = null;

  function fadeVolume(target, ms = 1200) {
    if (!bgm) return;
    clearInterval(fadeTimer);
    const steps = 20;
    const interval = ms / steps;
    const startVol = bgm.volume;
    let step = 0;
    fadeTimer = setInterval(() => {
      step++;
      const v = startVol + (target - startVol) * (step / steps);
      bgm.volume = Math.max(0, Math.min(1, v));
      if (step >= steps) clearInterval(fadeTimer);
    }, interval);
  }

  function updateAudioUI(playing) {
    btnAudio.classList.toggle('is-muted', !playing);
    audioLabel.textContent = playing ? 'SOM ON' : 'MUDO';
  }

  function startBgm() {
    if (!bgm || userMuted) return;
    bgm.volume = 0;
    const p = bgm.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        updateAudioUI(true);
        fadeVolume(BGM_NORMAL_VOL, 2000);
      }).catch(() => {
        // Fallback silencioso se o navegador bloquear autoplay ou o arquivo faltar
        updateAudioUI(false);
      });
    }
  }

  bgm.addEventListener('error', () => {
    // Fallback silencioso sem erro poluindo UX
    updateAudioUI(false);
  });

  btnAudio.addEventListener('click', () => {
    if (bgm.paused) {
      userMuted = false;
      bgm.play().then(() => {
        updateAudioUI(true);
        fadeVolume(kissVideo && !kissVideo.paused ? BGM_DUCK_VOL : BGM_NORMAL_VOL, 600);
      }).catch(() => updateAudioUI(false));
    } else {
      userMuted = true;
      fadeVolume(0, 260);
      setTimeout(() => {
        bgm.pause();
        updateAudioUI(false);
      }, 280);
    }
  });

  // ---- 5. Abertura do Presente (PLOT TWIST) ----
  openGiftBtn.addEventListener('click', () => {
    startBgm();
    batsActive = true;
    triggerBatBurst();

    mainExperience.hidden = false;
    coverGate.classList.add('is-opened');
    xmasLights.classList.add('is-visible');
    hudControls.classList.add('is-visible');
    body.classList.remove('is-locked');

    // Garante revelação imediata do Hero
    requestAnimationFrame(() => {
      document.querySelectorAll('#hero .reveal').forEach((el) => el.classList.add('is-inview'));
      initRevealObserver();
    });
  });

  // ---- 6. Scroll Reveal Observer ----
  function initRevealObserver() {
    const items = document.querySelectorAll('.reveal:not(.is-inview)');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-inview'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    items.forEach((el) => io.observe(el));
  }

  // ---- 7. Player de Vídeo Customizado + Ducking da Música ----
  const videoPlayer = document.getElementById('video-player');
  const kissVideo = document.getElementById('kiss-video');
  const videoBigPlay = document.getElementById('video-big-play');
  const vcToggle = document.getElementById('vc-toggle');
  const vcProgress = document.getElementById('vc-progress');
  const vcProgressFill = document.getElementById('vc-progress-fill');
  const vcTime = document.getElementById('vc-time');
  const vcFull = document.getElementById('vc-full');

  function formatTime(sec) {
    if (!Number.isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function toggleVideo() {
    if (kissVideo.paused || kissVideo.ended) {
      kissVideo.play().catch(() => {});
    } else {
      kissVideo.pause();
    }
  }

  videoBigPlay.addEventListener('click', toggleVideo);
  vcToggle.addEventListener('click', toggleVideo);
  kissVideo.addEventListener('click', toggleVideo);

  kissVideo.addEventListener('play', () => {
    videoPlayer.classList.add('is-playing');
    if (!bgm.paused && !userMuted) fadeVolume(BGM_DUCK_VOL, 350);
  });

  function restoreBgm() {
    videoPlayer.classList.remove('is-playing');
    if (!bgm.paused && !userMuted) fadeVolume(BGM_NORMAL_VOL, 650);
  }

  kissVideo.addEventListener('pause', restoreBgm);
  kissVideo.addEventListener('ended', restoreBgm);

  kissVideo.addEventListener('loadedmetadata', () => {
    vcTime.textContent = `0:00 / ${formatTime(kissVideo.duration)}`;
  });

  kissVideo.addEventListener('timeupdate', () => {
    const pct = kissVideo.duration ? (kissVideo.currentTime / kissVideo.duration) * 100 : 0;
    vcProgressFill.style.width = `${pct}%`;
    vcProgress.setAttribute('aria-valuenow', String(Math.round(pct)));
    vcTime.textContent = `${formatTime(kissVideo.currentTime)} / ${formatTime(kissVideo.duration)}`;
  });

  vcProgress.addEventListener('click', (e) => {
    const rect = vcProgress.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (kissVideo.duration) kissVideo.currentTime = ratio * kissVideo.duration;
  });

  vcFull.addEventListener('click', () => {
    if (kissVideo.requestFullscreen) kissVideo.requestFullscreen().catch(() => {});
    else if (kissVideo.webkitEnterFullscreen) kissVideo.webkitEnterFullscreen();
  });

  // ---- 8. Lightbox Tela Cheia (com swipe e teclado) ----
  const lightbox = document.getElementById('lightbox');
  const lbBackdrop = document.getElementById('lb-backdrop');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  const lbImg = document.getElementById('lb-img');
  const lbChip = document.getElementById('lb-chip');
  const lbCaption = document.getElementById('lb-caption');
  let lbIndex = 0;

  function renderLightbox(index) {
    lbIndex = (index + PHOTOS.length) % PHOTOS.length;
    const item = PHOTOS[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.caption || item.code;
    lbChip.textContent = item.code;
    lbCaption.textContent = item.caption;
  }

  function openLightbox(index) {
    renderLightbox(index);
    lightbox.hidden = false;
    body.classList.add('is-locked');
  }

  function closeLightbox() {
    lightbox.hidden = true;
    body.classList.remove('is-locked');
  }

  document.querySelectorAll('.photo-card').forEach((card) => {
    card.querySelector('.photo-btn').addEventListener('click', () => {
      openLightbox(Number(card.dataset.index));
    });
  });

  lbBackdrop.addEventListener('click', closeLightbox);
  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => renderLightbox(lbIndex - 1));
  lbNext.addEventListener('click', () => renderLightbox(lbIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(lbIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(lbIndex + 1);
  });

  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 48) {
      renderLightbox(dx < 0 ? lbIndex + 1 : lbIndex - 1);
    }
  }, { passive: true });

  // ---- 9. Holofote Bat-Sinal seguindo o mouse (apenas desktop) ----
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const spotlight = document.getElementById('cursor-spotlight');
    let pending = false;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!pending) {
        pending = true;
        requestAnimationFrame(() => {
          spotlight.style.setProperty('--mx', `${mx}px`);
          spotlight.style.setProperty('--my', `${my}px`);
          pending = false;
        });
      }
    }, { passive: true });
  }
})();
