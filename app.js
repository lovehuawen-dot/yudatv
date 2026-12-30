/* =========================================================
   유다TV v11 app.js (살아 숨 쉬는 무지개 동화 나라)
   1) 스크롤 등장
   2) 히어로 캐릭터 무대 (인사말, 바운스, 방울 터뜨리기, 친구 전환)
   3) 컬러 섞기 놀이 (무대 안 + 무대 뒤 무지개 빛)
   4) 유다TV의 네 가지 재미 전환
   5) 노래 플레이어 (이퀄라이저, 가사 한 줄)
   6) 동화 1화부터 10화까지 가로 넘기기
   7) 친구들, 굿즈 크게 보기, 안전 안내 대화 상자
   8) 스크롤 진행 막대, 헤더 그림자, 활성 메뉴, 맨 위로
   ========================================================= */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- 1. 스크롤 등장 ---------------- */
  const revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------------- 2. 히어로 캐릭터 무대 ---------------- */
  const FRIENDS = {
    yuda: {
      name: '유다', img: 'assets/sprite-yuda.png', alt: '유다', round: false, width: 300, height: 300,
      lines: [
        '안녕! 나는 유다야. 오늘은 무슨 색 마음이야?',
        '색을 섞을 때마다, 마음속 새로운 세계가 열려!',
        '초록 머리카락은 컬러 슬라임이 만들어 준 거야!',
        '아픈 날에도 내 마음의 색은 사라지지 않아!',
        '또 눌러 줘! 방울이 톡톡 터지잖아!',
        '오늘도 같이 신나게 놀자!'
      ]
    },
    toni: {
      name: '토니', img: 'assets/sprite-toni.png', alt: '토니', round: false, width: 264, height: 360,
      lines: [
        '안녕! 나는 달토끼 우체국 견습 배달원 토니야!',
        '현실세계와 말랑세계를 이어 주는 하얀 토끼야!',
        '위험한 순간엔 누구보다 용감하답니다!',
        '편지가 도착했어! 받아 줄래?',
        '폴짝폴짝! 나랑 같이 뛰어 보자!'
      ]
    },
    slime: {
      name: '컬러 슬라임', img: 'assets/char-slime.jpg', alt: '컬러 슬라임', round: true, width: 315, height: 280,
      lines: [
        '감정에 따라 색과 질감이 달라지는 신비한 슬라임!',
        '초록은 회복, 노랑은 용기, 분홍은 위로야!',
        '머리카락도, 방패도, 다리도, 구름도 될 수 있어!',
        '말랑말랑 보들보들! 나를 눌러 보면 알 거야!',
        '오늘은 무슨 색으로 변해 볼까?'
      ]
    },
    mono: {
      name: '무채 수집가 모노', img: 'assets/char-mono.jpg', alt: '무채 수집가 모노', round: true, width: 390, height: 450,
      lines: [
        '굳은성에서 기다리고 있었어.',
        '슬픔도 기쁨도 모두 없애 주겠다고 속삭였지.',
        '하지만 유다는 마음의 색을 포기하지 않았어.',
        '흑백도 나쁘지 않지. 하지만 색이 더 좋아.'
      ]
    }
  };

  const stage = $('#stage');
  const stageChar = $('#stageChar');
  const stageImg = $('#stageImg');
  const bubble = $('#stageBubble');
  const burstLayer = $('#stageBurst');
  const pills = $$('.pill');
  let current = 'yuda';
  let lineIndex = 0;

  const PASTEL = ['#86E2AC', '#FF9EC8', '#FFD35C', '#8FD2FF', '#B9A2FF', '#FFB49C'];
  const BURST_SHAPES = ['heart', 'drop', 'spark', 'bubble', 'bubble'];
  const CHAR_BURST = { count: 15, spread: 135, rise: 130, base: 40, shapeRate: 0.55 };

  function say(text) {
    bubble.textContent = text;
    bubble.classList.remove('is-on');
    void bubble.offsetWidth;
    bubble.classList.add('is-on');
  }

  function bounce() {
    stageChar.classList.remove('is-bounce');
    void stageChar.offsetWidth;
    stageChar.classList.add('is-bounce');
  }

  stageImg.addEventListener('animationend', (e) => {
    if (e.animationName === 'bounce') stageChar.classList.remove('is-bounce');
  });

  /* floating mini slime drops, hearts and sparkles inside the stage only */
  function burst(xPct, yPct, opts) {
    if (reduceMotion || !burstLayer) return;
    const o = opts || {};
    const count = o.count || 12;
    const colors = o.colors || PASTEL;
    const spread = o.spread || 95;
    const rise = o.rise || 95;
    const base = o.base || 34;
    const shapeRate = o.shapeRate != null ? o.shapeRate : 0.42;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      const shape = Math.random() < shapeRate
        ? BURST_SHAPES[Math.floor(Math.random() * BURST_SHAPES.length)]
        : 'bubble';
      el.className = 'burst-item is-' + shape;
      el.style.setProperty('--bub', colors[Math.floor(Math.random() * colors.length)]);
      if (shape === 'bubble') {
        el.style.setProperty('--sz', (12 + Math.random() * 16).toFixed(0) + 'px');
      } else if (shape === 'heart') {
        el.style.setProperty('--sz', (18 + Math.random() * 13).toFixed(0) + 'px');
      } else if (shape === 'drop') {
        el.style.setProperty('--sz', (14 + Math.random() * 10).toFixed(0) + 'px');
      } else {
        el.style.setProperty('--sz', (14 + Math.random() * 12).toFixed(0) + 'px');
      }
      el.style.setProperty('--x', (xPct + (Math.random() - 0.5) * 14).toFixed(1) + '%');
      el.style.setProperty('--y', (yPct + (Math.random() - 0.5) * 10).toFixed(1) + '%');
      el.style.setProperty('--dx', ((Math.random() * 2 - 1) * spread).toFixed(0) + 'px');
      el.style.setProperty('--dy', -(base + Math.random() * rise).toFixed(0) + 'px');
      el.style.setProperty('--rot', ((Math.random() * 2 - 1) * 70).toFixed(0) + 'deg');
      el.style.setProperty('--dur', (950 + Math.random() * 450).toFixed(0) + 'ms');
      burstLayer.appendChild(el);
      window.setTimeout(() => el.remove(), 1600);
    }
  }

  function selectFriend(key, opts = {}) {
    const friend = FRIENDS[key];
    if (!friend) return;
    const changed = key !== current;
    current = key;
    lineIndex = 0;

    pills.forEach((p) => {
      const on = p.dataset.key === key;
      p.classList.toggle('is-on', on);
      p.setAttribute('aria-selected', String(on));
    });

    if (!changed) {
      if (!opts.silent) { bounce(); burst(50, 48, CHAR_BURST); say(friend.lines[0]); }
      return;
    }

    stage.dataset.theme = key;
    stageChar.classList.add('is-swap');

    window.setTimeout(() => {
      stageImg.src = friend.img;
      stageImg.alt = friend.alt;
      stageImg.width = friend.width;
      stageImg.height = friend.height;
      stageChar.classList.toggle('is-round', friend.round);
      stageChar.setAttribute('aria-label', `${friend.name}에게 인사해 보기`);
      stageChar.classList.remove('is-swap');
      bounce();
      burst(50, 48, CHAR_BURST);
      say(friend.lines[0]);
    }, 180);
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => selectFriend(pill.dataset.key));
  });

  let charClicks = 0;
  stageChar.addEventListener('click', () => {
    const friend = FRIENDS[current];
    lineIndex = (lineIndex + 1) % friend.lines.length;
    charClicks += 1;
    bounce();
    burst(50, 48, { count: 14 + (charClicks % 3) * 2, spread: 135, rise: 130, base: 40, shapeRate: 0.55 });
    say(friend.lines[lineIndex]);
  });

  let lastHover = 0;
  stageChar.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    const now = Date.now();
    if (now - lastHover < 1500) return;
    lastHover = now;
    bounce();
  });

  window.setTimeout(() => say(FRIENDS.yuda.lines[0]), 650);

  /* ---------------- 3. 컬러 섞기 놀이 ---------------- */
  const MIXES = [
    { a: '#8CF0B0', b: '#FFE676', say: '초록에 노랑을 섞었어! 말랑말랑 반짝!' },
    { a: '#FFB5DB', b: '#C9B6FF', say: '분홍에 보라를 섞었어! 몽글몽글 환해졌어!' },
    { a: '#93D6FF', b: '#8CF0B0', say: '파랑에 초록을 섞었어! 보글보글 시원해!' },
    { a: '#FFE676', b: '#FFB5DB', say: '노랑에 분홍을 섞었어! 새콤달콤 두근두근!' },
    { a: '#C9B6FF', b: '#93D6FF', say: '보라에 파랑을 섞었어! 반짝반짝 꿈같아!' },
    { a: '#8CF0B0', b: '#FFB5DB', say: '초록에 분홍을 섞었어! 봄바람이 솔솔!' },
    { a: '#FFE676', b: '#93D6FF', say: '노랑에 파랑을 섞었어! 무지개가 뿅!' }
  ];

  const mixBtn = $('#mixBtn');
  const mixCountEl = $('#mixCount');
  const shimmer = $('#stageShimmer');
  const stageShell = stage ? stage.closest('.stage-shell') : null;
  let mixCount = 0;

  if (mixBtn && mixCountEl && shimmer) {
    mixBtn.addEventListener('click', () => {
      const mix = MIXES[mixCount % MIXES.length];
      mixCount += 1;

      stage.style.setProperty('--mix-a', mix.a);
      stage.style.setProperty('--mix-b', mix.b);
      stage.classList.add('is-mixed');
      if (stageShell) {
        stageShell.style.setProperty('--mix-a', mix.a);
        stageShell.style.setProperty('--mix-b', mix.b);
        stageShell.classList.add('is-mixed');
      }

      stage.classList.remove('is-pop');
      void stage.offsetWidth;
      stage.classList.add('is-pop');

      mixCountEl.textContent = String(mixCount);
      mixCountEl.classList.remove('is-bump');
      void mixCountEl.offsetWidth;
      mixCountEl.classList.add('is-bump');
      mixBtn.setAttribute('aria-label', `컬러 섞기, 지금까지 ${mixCount}번 섞었어요`);

      burst(15, 82, {
        count: 10,
        colors: [mix.a, mix.b, '#FFFFFF'],
        spread: 120,
        rise: 110,
        base: 60,
        shapeRate: 0
      });
      say(mix.say);
    });

    stage.addEventListener('animationend', (e) => {
      if (e.target === stage && e.animationName === 'stagePop') stage.classList.remove('is-pop');
    });
  }

  /* ---------------- 4. 유다TV의 네 가지 재미 ---------------- */
  const PIECES = {
    meme: {
      kicker: '재미 하나', name: '짧은 밈',
      quote: '“한 편 보면 또 보고 싶어지는 짧은 웃음.”',
      desc: '유다TV는 짧은 밈, 챌린지, 팬영상, 리액션이 모이는 채널이에요. 스피드 밈 챌린지처럼 빠르고 유쾌한 영상이 가득해요.',
      accent: '#1F9E63', ink: '#16794E', tint: '#E4F4E9'
    },
    challenge: {
      kicker: '재미 둘', name: '챌린지',
      quote: '“실패해도 괜찮아, 다시 도전하면 되니까!”',
      desc: '〈유다TV 밈 챌린지!〉 노래에 맞춰 100초 안에 도전해요. 로블록스 〈스피드 밈 챌린지〉에서는 직접 뛰어놀 수 있어요.',
      accent: '#E3A41C', ink: '#96600F', tint: '#FFF1D2'
    },
    fan: {
      kicker: '재미 셋', name: '팬영상',
      quote: '“좋아하는 마음이 모이면 영상이 돼요.”',
      desc: '인기 크리에이터와 밈을 유다TV 스타일로 다시 만든 팬영상. 조회수가 가장 크게 터진 영상들이 모두 이 결이에요.',
      accent: '#4A8BDD', ink: '#2B62AE', tint: '#E6EFFC'
    },
    reaction: {
      kicker: '재미 넷', name: '리액션',
      quote: '“같이 보고 같이 웃으면 두 배로 즐거워요.”',
      desc: '새 영상을 보고 웃고 감탄하는 리액션 모음. 오늘은 어떤 색 마음이 들었는지 이야기해 봐요.',
      accent: '#E5679A', ink: '#B33F6E', tint: '#FCE5EF'
    }
  };

  const piecesEl = $('#about');
  const pieceBtns = $$('.piece');
  const piecePanel = $('#piecePanel');
  const pieceEls = {
    kicker: $('#pieceKicker'), name: $('#pieceName'),
    quote: $('#pieceQuote'), desc: $('#pieceDesc')
  };
  let pieceTimer = 0;

  function pickPiece(key) {
    const piece = PIECES[key];
    if (!piece) return;
    pieceBtns.forEach((b) => {
      const on = b.dataset.key === key;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', String(on));
    });
    piecesEl.style.setProperty('--accent', piece.accent);
    piecesEl.style.setProperty('--accent-ink', piece.ink);
    piecesEl.style.setProperty('--tint', piece.tint);

    piecePanel.classList.add('is-fade');
    window.clearTimeout(pieceTimer);
    pieceTimer = window.setTimeout(() => {
      pieceEls.kicker.textContent = piece.kicker;
      pieceEls.name.textContent = piece.name;
      pieceEls.quote.textContent = piece.quote;
      pieceEls.desc.textContent = piece.desc;
      piecePanel.classList.remove('is-fade');
    }, reduceMotion ? 0 : 170);
  }

  pieceBtns.forEach((btn) => {
    btn.addEventListener('click', () => pickPiece(btn.dataset.key));
  });

  /* ---------------- 5. 노래 플레이어 ---------------- */
  const tracks = $$('.track');
  const nowLyric = $('#nowLyric');
  const LYRIC_IDLE = '노래를 누르면 한 줄씩 가사가 흘러요';
  const LYRICS = {
    theme: [],
    festival: [
      '유다TV! 축제가 시작됐어!',
      '다양한 유튜버, 다양한 채널',
      '(우와!) 다 같이 웃어!',
      '유다TV! 팝콘 터지듯 빵빵!',
      '팬아트! 팬영상! 챌린지!',
      '구독! 좋아요! 알림! 꾹!',
      '유다TV! (유다TV!)'
    ],
    meme: [
      '유다TV! 밈 챌린지!',
      '터져라! 웃음 폭탄!',
      '스피드런 실패해도 다시 도전!',
      '편집 반전에 "어? 진짜?"',
      '백 초 카운트다운 시작!',
      '구독! 좋아요! 알림! 꾹!'
    ]
  };

  let lyricTimer = 0;
  let lyricFade = 0;
  let lyricIdx = 0;
  let lyricTrack = null;

  function setLyric(text, isOn) {
    if (!nowLyric) return;
    nowLyric.textContent = text;
    nowLyric.classList.toggle('is-on', !!isOn);
    nowLyric.classList.remove('is-fade');
  }

  function stopLyric() {
    window.clearInterval(lyricTimer);
    window.clearTimeout(lyricFade);
    lyricTimer = 0;
    lyricTrack = null;
    setLyric(LYRIC_IDLE, false);
  }

  function startLyric(track) {
    if (!nowLyric) return;
    window.clearInterval(lyricTimer);
    window.clearTimeout(lyricFade);
    lyricTrack = track;
    lyricIdx = 0;
    const key = track.dataset.key;
    const lines = LYRICS[key] || [];
    if (!lines.length) {
      setLyric('유다TV 공식 테마송을 듣는 중이에요', true);
      return;
    }
    setLyric(lines[0], true);
    lyricTimer = window.setInterval(() => {
      lyricIdx = (lyricIdx + 1) % lines.length;
      const next = lines[lyricIdx];
      if (reduceMotion) { setLyric(next, true); return; }
      nowLyric.classList.add('is-fade');
      lyricFade = window.setTimeout(() => {
        if (lyricTrack !== track) return;
        nowLyric.textContent = next;
        nowLyric.classList.remove('is-fade');
      }, 240);
    }, 3200);
  }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = String(Math.floor(sec % 60)).padStart(2, '0');
    return `${m}:${s}`;
  }

  tracks.forEach((track) => {
    const audio = $('audio', track);
    const btn = $('.track-play', track);
    const fill = $('.track-fill', track);
    const timeEl = $('.track-time', track);
    const bar = $('.track-bar', track);
    const title = $('.track-title', track).textContent;
    const setLabel = (playing) => btn.setAttribute('aria-label', `${title} ${playing ? '멈춤' : '재생'}`);

    audio.addEventListener('loadedmetadata', () => {
      if (isFinite(audio.duration)) timeEl.textContent = fmtTime(audio.duration);
    });
    audio.addEventListener('timeupdate', () => {
      if (audio.duration) fill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
    });
    audio.addEventListener('play', () => {
      track.classList.add('is-playing');
      setLabel(true);
      startLyric(track);
    });
    audio.addEventListener('pause', () => {
      track.classList.remove('is-playing');
      setLabel(false);
      if (lyricTrack === track) stopLyric();
    });
    audio.addEventListener('ended', () => {
      track.classList.remove('is-playing');
      setLabel(false);
      fill.style.width = '0%';
      if (lyricTrack === track) stopLyric();
      try { audio.currentTime = 0; } catch (err) { /* noop */ }
    });

    btn.addEventListener('click', () => {
      if (audio.paused) {
        tracks.forEach((other) => {
          if (other !== track) {
            const a = $('audio', other);
            if (!a.paused) a.pause();
          }
        });
        const playing = audio.play();
        if (playing && playing.catch) playing.catch(() => {});
      } else {
        audio.pause();
      }
    });

    bar.addEventListener('click', (e) => {
      const rect = bar.getBoundingClientRect();
      const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      if (isFinite(audio.duration)) audio.currentTime = ratio * audio.duration;
    });
  });

  /* ---------------- 6. 동화 1화부터 10화까지 가로 넘기기 ---------------- */
  const epTrack = $('#epTrack');
  const epPrev = $('#epPrev');
  const epNext = $('#epNext');

  if (epTrack && epPrev && epNext) {
    const step = () => Math.max(epTrack.clientWidth * 0.8, 240);
    const updateEpNav = () => {
      const max = epTrack.scrollWidth - epTrack.clientWidth - 2;
      epPrev.disabled = epTrack.scrollLeft <= 2;
      epNext.disabled = epTrack.scrollLeft >= max;
    };
    epPrev.addEventListener('click', () => epTrack.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    epNext.addEventListener('click', () => epTrack.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    epTrack.addEventListener('scroll', updateEpNav, { passive: true });
    window.addEventListener('resize', updateEpNav);
    updateEpNav();
  }

  /* ---------------- 7. 대화 상자 ---------------- */
  function wireModal(dialog, openers, closeBtn) {
    if (!dialog || !openers.length) return;
    let lastOpener = null;
    const open = (opener) => {
      lastOpener = opener;
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    };
    openers.forEach((opener) => opener.addEventListener('click', () => open(opener)));
    const closer = closeBtn ? $(closeBtn) : null;
    if (closer) closer.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (lastOpener) lastOpener.focus({ preventScroll: true });
    });
  }

  wireModal($('#deck'), [$('#openDeck')].filter(Boolean), '#deckClose');
  wireModal($('#safety'), [$('#openSafety')].filter(Boolean), '#safetyClose');

  const lightbox = $('#lightbox');
  const lbTitle = $('#lbTitle');
  const lbImg = $('#lbImg');
  const lbDesc = $('#lbDesc');
  const showPieces = $$('.show-piece');
  if (lightbox && lbImg && showPieces.length) {
    showPieces.forEach((piece) => {
      piece.addEventListener('click', () => {
        const title = piece.dataset.title || '미리보기 시안';
        lbTitle.textContent = title;
        lbImg.src = piece.dataset.src || '';
        lbImg.alt = `${title} 크게 보기`;
        if (piece.dataset.desc) lbDesc.textContent = piece.dataset.desc;
      });
    });
    wireModal(lightbox, showPieces, '#lbClose');
  }

  /* ---------------- 8. 스크롤 진행 막대, 헤더 그림자, 활성 메뉴, 맨 위로 ---------------- */
  const navEl = $('#nav');
  const toTop = $('#toTop');
  const progressBar = $('#scrollProgressBar');
  let scrollTicking = false;

  function onScrollFrame() {
    scrollTicking = false;
    const docEl = document.documentElement;
    const y = window.scrollY || docEl.scrollTop || 0;
    const max = docEl.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (navEl) navEl.classList.toggle('is-scrolled', y > 8);
    if (toTop) {
      const show = y > 600;
      toTop.classList.toggle('is-on', show);
      toTop.setAttribute('aria-hidden', show ? 'false' : 'true');
    }
  }

  function requestScrollFrame() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(onScrollFrame);
  }

  window.addEventListener('scroll', requestScrollFrame, { passive: true });
  window.addEventListener('resize', requestScrollFrame);
  onScrollFrame();

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  const navLinks = $$('.nav-links a[href^="#"]');
  const navTargets = navLinks
    .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
    .filter(Boolean);

  if (navLinks.length && navTargets.length && 'IntersectionObserver' in window) {
    const inBand = new Map();
    const markActive = () => {
      const bandCenter = window.innerHeight * 0.42;
      let activeId = null;
      let closest = Infinity;
      inBand.forEach((visible, id) => {
        if (!visible) return;
        const target = document.getElementById(id);
        if (!target) return;
        const dist = Math.abs(target.getBoundingClientRect().top - bandCenter);
        if (dist < closest) {
          closest = dist;
          activeId = id;
        }
      });
      navLinks.forEach((a) => {
        const on = activeId !== null && a.getAttribute('href') === `#${activeId}`;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    };
    const navIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => inBand.set(entry.target.id, entry.isIntersecting));
      markActive();
    }, { rootMargin: '-38% 0px -56% 0px', threshold: 0 });
    navTargets.forEach((target) => navIo.observe(target));
  }
})();
