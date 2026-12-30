/* =========================================================
   유다TV 공식 인터랙티브 홈페이지 · app.js
   - 컬러 슬라임 연구소 (감정 컬러 6 × 질감 4 → 레시피 카드 + 포인트 컬러 변신)
   - 캐릭터·동화책·굿즈 라이트박스
   - FAQ 아코디언
   - 화면 위를 떠다니는 유다 · 토니 · 컬러 슬라임 엔진 (rAF + pointer drag)
   ========================================================= */
(() => {
  'use strict';

  const docEl = document.documentElement;
  docEl.classList.add('js');
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));

  /* ---------------------------------------------------------
     1. 헤더 스크롤 상태 · 모바일 메뉴
     --------------------------------------------------------- */
  const header = $('#siteHeader');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const navToggle = $('#navToggle');
  const mobileMenu = $('#mobileMenu');
  if (navToggle && mobileMenu) {
    const setMenu = (open) => {
      mobileMenu.hidden = !open;
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    };
    navToggle.addEventListener('click', () => setMenu(mobileMenu.hidden));
    $$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) { setMenu(false); navToggle.focus(); }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 980 && !mobileMenu.hidden) setMenu(false); });
  }

  /* ---------------------------------------------------------
     2. 스크롤 등장 (.reveal)
     --------------------------------------------------------- */
  const reveals = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach((el) => el.classList.add('in-view'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    reveals.forEach((el) => io.observe(el));
    // 안전장치: 스크롤 없이 오래 머문 경우에도 화면 밖 콘텐츠가 영영 숨지 않도록
    window.addEventListener('load', () => {
      setTimeout(() => {
        reveals.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight) el.classList.add('in-view');
        });
      }, 400);
    });
  }

  /* ---------------------------------------------------------
     3. FAQ 아코디언
     --------------------------------------------------------- */
  $$('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------------------------------------------------------
     4. 라이트박스 (원화 · 동화책 · 기획 보드 · 굿즈 · 부스)
     --------------------------------------------------------- */
  const lb = $('#lightbox');
  if (lb) {
    const lbImg = $('#lbImg');
    const lbTitle = $('#lbTitle');
    const lbDesc = $('#lbDesc');
    const lbCount = $('#lbCount');
    const lbPrev = $('[data-lb-prev]', lb);
    const lbNext = $('[data-lb-next]', lb);
    const lbClose = $('.lb-close', lb);
    let groupEls = [];
    let idx = 0;
    let lastFocus = null;
    let isOpen = false;

    const renderLb = () => {
      const el = groupEls[idx];
      if (!el) return;
      const thumb = $('img', el);
      lbImg.src = el.dataset.src || (thumb ? thumb.src : '');
      lbImg.alt = (thumb && thumb.alt) || el.dataset.title || '';
      lbTitle.textContent = el.dataset.title || '';
      lbDesc.textContent = el.dataset.desc || '';
      lbCount.textContent = groupEls.length > 1 ? `${idx + 1} / ${groupEls.length}` : '한 장 보기';
      lb.classList.toggle('lb-tall', el.hasAttribute('data-lb-tall'));
      const multi = groupEls.length > 1;
      lbPrev.hidden = !multi;
      lbNext.hidden = !multi;
    };

    const openLb = (el) => {
      const group = el.dataset.group || 'default';
      groupEls = $$(`[data-lightbox][data-group="${group}"]`);
      idx = Math.max(0, groupEls.indexOf(el));
      lastFocus = el;
      isOpen = true;
      renderLb();
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    };

    const closeLb = () => {
      if (!isOpen) return;
      isOpen = false;
      lb.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    };

    const stepLb = (dir) => {
      if (groupEls.length < 2) return;
      idx = (idx + dir + groupEls.length) % groupEls.length;
      renderLb();
    };

    $$('[data-lightbox]').forEach((el) => el.addEventListener('click', () => openLb(el)));
    $$('[data-lb-close]', lb).forEach((el) => el.addEventListener('click', closeLb));
    if (lbPrev) lbPrev.addEventListener('click', () => stepLb(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLb(1));
    document.addEventListener('keydown', (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') { e.preventDefault(); closeLb(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLb(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); stepLb(1); }
      else if (e.key === 'Tab') {
        // 간단한 포커스 순환
        const focusables = $$('button:not([hidden])', lb).filter((b) => b.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // 터치 스와이프
    let tx0 = null, ty0 = null;
    lb.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY;
    }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (tx0 === null || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - tx0;
      const dy = e.changedTouches[0].clientY - ty0;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) stepLb(dx < 0 ? 1 : -1);
      tx0 = null; ty0 = null;
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     5. 컬러 슬라임 연구소
     --------------------------------------------------------- */
  const PALETTE = {
    green: {
      key: 'green', name: '초록', meaning: '회복 · 성장', accent: '#35D07F', deep: '#0B7042', soft: '#DDFBEA',
      grad: 'linear-gradient(100deg, #86EBAD, #35D07F)', c1: '#8CF0B0', c2: '#2FBF73',
      desc: '회복과 성장이 초록빛으로 반짝여요. 지친 마음에 다시 싹이 트는 느낌!'
    },
    yellow: {
      key: 'yellow', name: '노랑', meaning: '용기 · 즐거움', accent: '#FFC93C', deep: '#7A5200', soft: '#FFF3C4',
      grad: 'linear-gradient(100deg, #FFE06A, #FFC02B)', c1: '#FFE676', c2: '#FFB72B',
      desc: '용기와 즐거움이 노랑빛으로 통통! 무서워도 한 걸음 내딛게 해 줘요.'
    },
    blue: {
      key: 'blue', name: '파랑', meaning: '슬픔 · 기억', accent: '#58B7FF', deep: '#0A568F', soft: '#E1F2FF',
      grad: 'linear-gradient(100deg, #8FD3FF, #4FAEFF)', c1: '#93D6FF', c2: '#3F9BEF',
      desc: '슬픔과 기억은 파란빛으로 가만히 흘러요. 울고 싶은 날 곁에 있어 주는 색이에요.'
    },
    pink: {
      key: 'pink', name: '분홍', meaning: '위로 · 공감', accent: '#FF7FBF', deep: '#A5246A', soft: '#FFE5F1',
      grad: 'linear-gradient(100deg, #FF9FCB, #FF6FB2)', c1: '#FFB5DB', c2: '#FF6FB2',
      desc: '위로와 공감이 분홍빛으로 몽글몽글. 따뜻한 말 한마디를 담았어요.'
    },
    purple: {
      key: 'purple', name: '보라', meaning: '상상력 · 꿈', accent: '#A98BFF', deep: '#4D2EA3', soft: '#EEE7FF',
      grad: 'linear-gradient(100deg, #C4AEFF, #9374F2)', c1: '#C9B6FF', c2: '#8C6BF0',
      desc: '상상력과 꿈이 보랏빛으로 반짝반짝. 어디에도 없는 이야기를 만들어요.'
    },
    rainbow: {
      key: 'rainbow', name: '무지개', meaning: '연결', accent: '#8FD3FF', deep: '#7346C2',
      soft: 'linear-gradient(120deg, #FFF0F8, #FFF8E0 24%, #EAFFF3 48%, #E9F4FF 72%, #F3EEFF)',
      grad: 'linear-gradient(100deg, #FF8FC5 0%, #FFC93C 24%, #45D88B 46%, #4FB0FF 68%, #A585FF 90%)',
      c1: '#FFB5DB', c2: '#8C6BF0',
      desc: '모든 감정이 하나로 이어지는 무지개빛. 나와 너를 이어 주는 색이에요.'
    }
  };
  const TEXTURES = {
    clear: { name: '클리어', meaning: '기억', desc: '맑고 투명한 유리 같은 질감. 보고 있으면 기억이 또렷이 떠올라요.' },
    butter: { name: '버터', meaning: '모양 만들기', desc: '부드럽고 쫀득한 버터 같은 질감. 손으로 쭉쭉 원하는 모양을 만들어요.' },
    cloud: { name: '구름', meaning: '위로', desc: '폭신폭신 구름 같은 질감. 안아 주면 포근하게 마음을 감싸요.' },
    crunch: { name: '크런치', meaning: '굳음 깨기', desc: '오도독 깨지는 크런치 질감. 굳어 버린 마음을 깨는 힘이 있어요.' }
  };

  const labStage = $('#labStage');
  const labBlob = $('#labBlob');
  const labName = $('#labName');
  const labPair = $('#labPair');
  const labDesc = $('#labDesc');
  const labAccentName = $('#labAccentName');

  if (labStage && labBlob && labName) {
    let curColor = 'pink';
    let curTex = 'clear';

    const applyAccent = (c) => {
      const s = docEl.style;
      s.setProperty('--accent', c.accent);
      s.setProperty('--accent-deep', c.deep);
      s.setProperty('--accent-soft', c.soft);
      s.setProperty('--accent-grad', c.grad);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta && c.accent.charAt(0) === '#') meta.setAttribute('content', c.accent);
    };

    const blobBg = (c, tex) => {
      if (c.key === 'rainbow') return 'conic-gradient(from 210deg, #FF8FC5, #FFD23F, #6BE39A, #58B7FF, #A98BFF, #FF8FC5)';
      if (tex === 'butter' || tex === 'crunch') return `linear-gradient(150deg, ${c.c1}, ${c.c2})`;
      if (tex === 'cloud') return `radial-gradient(circle at 34% 28%, #ffffff 0 8%, ${c.c1} 36%, ${c.c2} 80%)`;
      return `radial-gradient(circle at 32% 26%, ${c.c1}, ${c.c2} 72%)`;
    };

    const updateLab = (animate) => {
      const c = PALETTE[curColor];
      const t = TEXTURES[curTex];
      labStage.dataset.tex = curTex;
      labStage.dataset.color = curColor;
      labBlob.style.setProperty('--blob-bg', blobBg(c, curTex));
      labName.textContent = `${c.name} ${t.name} 슬라임`;
      labPair.textContent = `${c.name}(${c.meaning}) × ${t.name}(${t.meaning})`;
      labDesc.textContent = `${c.desc} ${t.desc}`;
      if (labAccentName) {
        labAccentName.textContent = `홈페이지 포인트 컬러 : ${c.key === 'rainbow' ? '무지개 그라데이션' : c.name}`;
      }
      applyAccent(c);
      if (animate && !reduceMotion && labBlob.animate) {
        labBlob.animate(
          [
            { transform: 'scale(1.09, .9) rotate(-2deg)' },
            { transform: 'scale(.95, 1.06) rotate(1.5deg)' },
            { transform: 'scale(1, 1) rotate(0deg)' }
          ],
          { duration: 520, easing: 'cubic-bezier(.34,1.56,.64,1)' }
        );
      }
    };

    $$('.js-color').forEach((btn) => btn.addEventListener('click', () => {
      curColor = btn.dataset.color;
      $$('.js-color').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      updateLab(true);
    }));
    $$('.js-tex').forEach((btn) => btn.addEventListener('click', () => {
      curTex = btn.dataset.tex;
      $$('.js-tex').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      updateLab(true);
    }));
    const labReset = $('#labReset');
    if (labReset) labReset.addEventListener('click', () => {
      curColor = 'pink'; curTex = 'clear';
      $$('.js-color').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.color === 'pink')));
      $$('.js-tex').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tex === 'clear')));
      updateLab(true);
    });

    updateLab(false);
  }

  /* ---------------------------------------------------------
     6. 떠다니는 캐릭터 엔진 (유다 · 토니 · 컬러 슬라임)
     --------------------------------------------------------- */
  const playLayer = $('#playLayer');
  const fxLayer = $('#fxLayer');
  const playToggle = $('#playToggle');
  const playStateEl = $('#playToggleState');

  if (playLayer && playToggle) {
    const SLIME_COLORS = [
      { name: '초록', bg: 'radial-gradient(circle at 32% 28%, #A8F5C4, #2FBF73 72%)', label: '초록 = 회복 · 성장!', spark: ['#7FE8AB', '#2FBF73', '#FFFFFF'] },
      { name: '노랑', bg: 'radial-gradient(circle at 32% 28%, #FFE98A, #FFB72B 72%)', label: '노랑 = 용기 · 즐거움!', spark: ['#FFE45C', '#FFB72B', '#FFFFFF'] },
      { name: '파랑', bg: 'radial-gradient(circle at 32% 28%, #A9DCFF, #3F9BEF 72%)', label: '파랑 = 슬픔 · 기억!', spark: ['#8FD3FF', '#3F9BEF', '#FFFFFF'] },
      { name: '분홍', bg: 'radial-gradient(circle at 32% 28%, #FFB5DB, #FF6FB2 72%)', label: '분홍 = 위로 · 공감!', spark: ['#FFA6D5', '#FF6FB2', '#FFFFFF'] },
      { name: '보라', bg: 'radial-gradient(circle at 32% 28%, #CBB8FF, #8C6BF0 72%)', label: '보라 = 상상력 · 꿈!', spark: ['#B8A4FF', '#8C6BF0', '#FFFFFF'] },
      { name: '무지개', bg: 'conic-gradient(from 210deg, #FF8FC5, #FFD23F, #6BE39A, #58B7FF, #A98BFF, #FF8FC5)', label: '무지개 = 연결!', spark: ['#FF8FC5', '#FFD23F', '#6BE39A', '#58B7FF', '#A98BFF'] }
    ];

    const LINES = {
      yuda: [
        '안녕하세요! 다양한 유튜버 유다 입니다!',
        '아픈 날에도, 내 마음의 색은 사라지지 않아!',
        '토니야, 말랑세계 가자!',
        '색을 섞을 때마다, 마음속 새로운 세계가 열린다!',
        '무섭지만… 한 걸음 가 볼래.',
        '오늘의 마음은 무슨 색일까?'
      ],
      hand: ['거꾸로 봐도 세상은 반짝반짝!', '앗, 놀랐지요? 유다예요!', '폴짝! 한 바퀴 돌았어요!'],
      toni: ['달토끼 우체국 배달 왔어요! :3', '편지 왔어요! :3', '토니는 유다의 가장 좋은 친구예요!', '위험하면 나를 불러요! :3'],
      upside: ['위에서 거꾸로 빼꼼! 안녕하세요!', '거꾸로 봐도 마음의 색은 반짝반짝!', '빼꼼! 유다 여기 있어요!'],
      peek: ['빼꼼! 유다 여기 있어요!', '빼꼼! 안녕하세요, 다양한 유튜버 유다 입니다!'],
      drop: ['통통! 살짝 놓아 주세요~', '말랑! 기분 좋아!', '또 데려가 주세요!'],
      slimeDrop: ['쫀득!', '말랑말랑~', '통통!']
    };

    const DEFS = [
      { id: 'yuda', kind: 'char', cls: 'round', src: 'assets/sprite-yuda.png', w: 86, h: 86, speed: 15, bob: 4, sway: 4, lines: LINES.yuda },
      { id: 'hand', kind: 'char', cls: '', src: 'assets/sprite-yuda-handstand.png', w: 64, h: 126, speed: 11, bob: 5, sway: 5.5, lines: LINES.hand },
      { id: 'toni', kind: 'char', cls: '', src: 'assets/sprite-toni.png', w: 82, h: 112, speed: 19, bob: 5, sway: 4, lines: LINES.toni },
      { id: 'upside', kind: 'char', cls: '', src: 'assets/sprite-yuda-upside.png', w: 72, h: 78, speed: 13, bob: 4, sway: 6, lines: LINES.upside },
      { id: 'peek', kind: 'char', cls: 'edge-corner', src: 'assets/sprite-yuda-peek.png', w: 66, h: 158, speed: 8, bob: 0, sway: 0, edge: 'corner', lines: LINES.peek },
      { id: 'slime1', kind: 'slime', w: 54, h: 54, speed: 22 },
      { id: 'slime2', kind: 'slime', w: 44, h: 44, speed: 18 },
      { id: 'slime3', kind: 'slime', w: 60, h: 60, speed: 16 },
      { id: 'slime4', kind: 'slime', w: 46, h: 46, speed: 23 }
    ];
    const START = {
      yuda: [0.07, 0.62], hand: [0.5, 0.93], toni: [0.93, 0.5], upside: [0.3, 0.94], peek: [1, 0.95],
      slime1: [0.9, 0.88], slime2: [0.1, 0.3], slime3: [0.5, 0.07], slime4: [0.86, 0.12]
    };
    const START_MOBILE = {
      yuda: [0.02, 0.58], hand: [0.5, 0.985], toni: [0.98, 0.5], upside: [0.05, 0.94], peek: [1, 0.95],
      slime1: [0.98, 0.9], slime2: [0.05, 0.105], slime3: [0.5, 0.002], slime4: [0.95, 0.092]
    };

    const state = { W: window.innerWidth, H: window.innerHeight, scale: 1, topPad: 88 };
    const ents = [];
    let playing = true;
    let rafId = 0, lastT = 0, tAcc = 0;

    const measure = () => {
      state.W = window.innerWidth;
      state.H = window.innerHeight;
      state.Wide = state.W >= 900;
      state.scale = state.W < 420 ? 0.6 : state.W < 720 ? 0.68 : 1;
      state.topPad = state.W < 720 ? 74 : 88;
    };
    const bounds = (e) => ({
      l: e.w / 2 + 6,
      r: state.W - e.w / 2 - 6,
      t: state.topPad + e.h / 2,
      b: state.H - e.h / 2 - 8
    });

    const hop = (e) => { e.inner.classList.remove('hop'); void e.inner.offsetWidth; e.inner.classList.add('hop'); };
    const squish = (e) => { e.inner.classList.remove('squish'); void e.inner.offsetWidth; e.inner.classList.add('squish'); };
    const wiggle = (e) => { e.inner.classList.remove('wiggle'); void e.inner.offsetWidth; e.inner.classList.add('wiggle'); };

    const placeSpeech = (e) => {
      e.speech.classList.remove('left', 'right');
      if (e.edge === 'corner') { e.speech.classList.add('right'); return; }
      const half = Math.min(230, state.W * 0.62) / 2;
      if (e.x - half < 8) e.speech.classList.add('left');
      else if (e.x + half > state.W - 8) e.speech.classList.add('right');
    };

    const say = (e, text) => {
      e.speech.textContent = text;
      placeSpeech(e);
      e.speech.classList.add('show');
      clearTimeout(e.speechTimer);
      e.speechTimer = setTimeout(() => e.speech.classList.remove('show'), 2900);
    };

    const nextLine = (e) => {
      const arr = e.lines;
      e.lineIdx = (e.lineIdx + 1) % arr.length;
      return arr[e.lineIdx];
    };

    const burst = (cx, cy, radius, colors) => {
      if (!fxLayer) return;
      const n = reduceMotion ? 6 : 12;
      for (let i = 0; i < n; i++) {
        const s = document.createElement('i');
        s.className = 'spark' + (i % 3 === 0 ? ' star' : '');
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.5;
        const dist = radius * (0.7 + Math.random() * 0.9);
        const sz = 6 + Math.round(Math.random() * 6);
        s.style.left = cx + 'px';
        s.style.top = cy + 'px';
        s.style.width = sz + 'px';
        s.style.height = sz + 'px';
        s.style.setProperty('--dx', (Math.cos(a) * dist).toFixed(1) + 'px');
        s.style.setProperty('--dy', (Math.sin(a) * dist).toFixed(1) + 'px');
        s.style.setProperty('--c', colors[i % colors.length]);
        s.style.animationDelay = Math.round(Math.random() * 60) + 'ms';
        fxLayer.appendChild(s);
        s.addEventListener('animationend', () => s.remove());
        setTimeout(() => s.remove(), 1200);
      }
    };

    const tap = (e) => {
      if (e.kind === 'slime') {
        e.colorIndex = (e.colorIndex + 1) % SLIME_COLORS.length;
        const c = SLIME_COLORS[e.colorIndex];
        e.body.style.setProperty('--sl-bg', c.bg);
        squish(e);
        burst(e.x, e.y, e.w * 1.05, c.spark);
        say(e, c.label);
      } else if (e.id === 'toni') {
        wiggle(e);
        say(e, nextLine(e));
      } else {
        hop(e);
        say(e, nextLine(e));
      }
    };

    const endDrag = (e, ev) => {
      if (!e.dragging) return;
      e.dragging = false;
      e.el.classList.remove('is-dragging');
      try { if (ev && ev.pointerId !== undefined) e.el.releasePointerCapture(ev.pointerId); } catch (_) {}
      const dur = performance.now() - e.downT;
      if (!e.moved && dur < 650) { e.vxTrace = 0; e.vyTrace = 0; tap(e); return; }
      const cap = 340;
      let vx = e.vxTrace || 0, vy = e.vyTrace || 0;
      const sp = Math.hypot(vx, vy);
      if (sp > cap) { vx = (vx / sp) * cap; vy = (vy / sp) * cap; }
      e.ix = vx * 0.6; e.iy = vy * 0.6;
      e.vxTrace = 0; e.vyTrace = 0;
      squish(e);
      if (e.edge !== 'corner' && sp > 30) { e.ang = Math.atan2(vy, vx); e.targetAng = e.ang; e.turnIn = 2.5 + Math.random() * 2; }
      say(e, e.kind === 'slime' ? LINES.slimeDrop[(Math.random() * LINES.slimeDrop.length) | 0] : LINES.drop[(Math.random() * LINES.drop.length) | 0]);
    };

    const bindPointer = (e) => {
      const el = e.el;
      el.addEventListener('pointerdown', (ev) => {
        if (!playing) return;
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        ev.preventDefault();
        try { el.setPointerCapture(ev.pointerId); } catch (_) {}
        e.dragging = true;
        e.pointerId = ev.pointerId;
        e.px = ev.clientX; e.py = ev.clientY;
        e.offX = e.x - ev.clientX; e.offY = e.y - ev.clientY;
        e.moved = false; e.downT = performance.now(); e.lastMoveT = e.downT;
        e.vxTrace = 0; e.vyTrace = 0;
        el.classList.add('is-dragging');
      });
      el.addEventListener('pointermove', (ev) => {
        if (!e.dragging || ev.pointerId !== e.pointerId) return;
        ev.preventDefault();
        const now = performance.now();
        const dt = Math.max(8, now - e.lastMoveT) / 1000;
        e.lastMoveT = now;
        const nx = ev.clientX + e.offX, ny = ev.clientY + e.offY;
        const dx = nx - e.x, dy = ny - e.y;
        if (Math.abs(ev.clientX - e.px) + Math.abs(ev.clientY - e.py) > 6) e.moved = true;
        if (e.edge === 'corner') {
          e.x = clamp(nx, e.w * 0.3, state.W - e.w * 0.05);
          e.y = clamp(ny, state.topPad + e.h / 2, state.H - e.h / 2 + 8);
        } else {
          const b = bounds(e);
          e.x = clamp(nx, b.l, b.r);
          e.y = clamp(ny, b.t, b.b);
        }
        e.vxTrace = (e.vxTrace || 0) * 0.55 + (dx / dt) * 0.45;
        e.vyTrace = (e.vyTrace || 0) * 0.55 + (dy / dt) * 0.45;
      });
      el.addEventListener('pointerup', (ev) => endDrag(e, ev));
      el.addEventListener('pointercancel', (ev) => endDrag(e, ev));
      el.addEventListener('lostpointercapture', (ev) => { if (e.dragging) endDrag(e, ev); });
      el.addEventListener('contextmenu', (ev) => ev.preventDefault());
    };

    const buildEntities = () => {
      measure();
      let i = 0;
      DEFS.forEach((def) => {
        const e = Object.assign({}, def);
        e.baseW = def.w; e.baseH = def.h;
        e.w = Math.round(def.w * state.scale);
        e.h = Math.round(def.h * state.scale);
        e.el = document.createElement('div');
        e.el.className = 'entity ' + (def.kind === 'slime' ? 'slime' : 'char') + (def.cls ? ' ' + def.cls : '');
        e.el.style.width = e.w + 'px';
        e.el.style.height = e.h + 'px';
        e.inner = document.createElement('div');
        e.inner.className = 'entity-inner';
        if (def.kind === 'slime') {
          const body = document.createElement('div');
          body.className = 'slime-body';
          body.innerHTML = '<i class="sl-eye l"></i><i class="sl-eye r"></i><i class="sl-mouth"></i><i class="sl-shine"></i>';
          e.body = body;
          e.colorIndex = i % SLIME_COLORS.length;
          body.style.setProperty('--sl-bg', SLIME_COLORS[e.colorIndex].bg);
          e.inner.appendChild(body);
        } else {
          const img = document.createElement('img');
          img.src = def.src; img.alt = ''; img.draggable = false;
          img.width = e.w; img.height = e.h;
          e.inner.appendChild(img);
        }
        e.speech = document.createElement('div');
        e.speech.className = 'speech';
        e.el.appendChild(e.inner);
        e.el.appendChild(e.speech);
        playLayer.appendChild(e.el);

        e.dragging = false; e.moved = false; e.ix = 0; e.iy = 0;
        e.bobPhase = Math.random() * 6.28; e.swayPhase = Math.random() * 6.28;
        e.ang = Math.random() * Math.PI * 2; e.targetAng = e.ang;
        e.turnIn = 1.5 + Math.random() * 4;
        e.lineIdx = -1;
        e.speechTimer = 0;

        if (e.edge === 'corner') {
          e.x = state.W - e.w / 2;
          e.y = state.H - e.h / 2 - 6;
        } else {
          const tbl = state.Wide ? START : START_MOBILE;
          const s = tbl[def.id] || [0.5, 0.5];
          e.x = clamp(s[0] * state.W + (Math.random() - 0.5) * 20, e.w / 2 + 8, state.W - e.w / 2 - 8);
          e.y = clamp(s[1] * state.H + (Math.random() - 0.5) * 16, state.topPad + e.h / 2, state.H - e.h / 2 - 10);
        }
        bindPointer(e);
        ents.push(e);
        i++;
      });
    };

    const render = (e) => {
      let ty = 0, rot = 0;
      if (!reduceMotion && !e.dragging) {
        if (e.bob) ty = Math.sin(tAcc * 1.5 + e.bobPhase) * e.bob;
        if (e.sway) rot = Math.sin(tAcc * 0.8 + e.swayPhase) * e.sway;
      }
      e.el.style.transform = `translate3d(${(e.x - e.w / 2).toFixed(2)}px, ${(e.y - e.h / 2 + ty).toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
    };

    const frame = (ts) => {
      rafId = requestAnimationFrame(frame);
      if (!lastT) lastT = ts;
      const dt = Math.min(0.05, Math.max(0, (ts - lastT) / 1000));
      lastT = ts;
      if (!playing || document.hidden) return;
      tAcc += dt;
      const W = state.W, H = state.H;
      for (let i = 0; i < ents.length; i++) {
        const e = ents[i];
        if (e.dragging) { render(e); continue; }
        if (e.edge === 'corner') {
          // 오른쪽 아래 모서리에서 살짝 빼꼼 내다봤다 들어갔다 해요
          const slide = Math.sin(tAcc * 0.5 + e.bobPhase) * 0.5 + 0.5; // 0..1
          const homeX = W - e.w / 2 + slide * e.w * 0.5;
          const homeY = H - e.h / 2 - 6;
          const k = 1 - Math.exp(-dt * 2.4);
          e.x += (homeX - e.x) * k;
          e.y += (homeY - e.y) * k;
          if (reduceMotion) { e.x = homeX; e.y = homeY; }
          render(e);
          continue;
        }
        e.turnIn -= dt;
        if (e.turnIn <= 0) {
          e.turnIn = 3 + Math.random() * 4.5;
          e.targetAng = e.ang + (Math.random() * 1.2 - 0.6);
        }
        e.ang += (e.targetAng - e.ang) * Math.min(1, dt * 1.5);
        const drift = reduceMotion ? 0 : 1;
        e.x += (Math.cos(e.ang) * e.speed * drift + e.ix) * dt;
        e.y += (Math.sin(e.ang) * e.speed * drift + e.iy) * dt;
        const fr = Math.exp(-dt * 3.4);
        e.ix *= fr; e.iy *= fr;
        const b = bounds(e);
        if (e.x < b.l) { e.x = b.l; e.ang = Math.PI - e.ang; e.targetAng = Math.PI - e.targetAng; e.ix = Math.abs(e.ix) * 0.6; }
        else if (e.x > b.r) { e.x = b.r; e.ang = Math.PI - e.ang; e.targetAng = Math.PI - e.targetAng; e.ix = -Math.abs(e.ix) * 0.6; }
        if (e.y < b.t) { e.y = b.t; e.ang = -e.ang; e.targetAng = -e.targetAng; e.iy = Math.abs(e.iy) * 0.6; }
        else if (e.y > b.b) { e.y = b.b; e.ang = -e.ang; e.targetAng = -e.targetAng; e.iy = -Math.abs(e.iy) * 0.6; }
        render(e);
      }
    };

    const applyPlayState = (on, persist) => {
      playing = on;
      playLayer.classList.toggle('is-off', !on);
      playToggle.setAttribute('aria-checked', String(on));
      if (playStateEl) playStateEl.textContent = on ? 'ON' : 'OFF';
      if (fxLayer) fxLayer.style.display = on ? '' : 'none';
      if (persist) { try { localStorage.setItem('yudatv.play', on ? 'on' : 'off'); } catch (_) {} }
      if (on) lastT = 0;
    };

    let savedPlay = 'on';
    try { savedPlay = localStorage.getItem('yudatv.play') || 'on'; } catch (_) {}
    buildEntities();
    applyPlayState(savedPlay !== 'off', false);
    playToggle.addEventListener('click', () => applyPlayState(!playing, true));

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const oldW = state.W || 1, oldH = state.H || 1;
        measure();
        ents.forEach((e) => {
          e.w = Math.round(e.baseW * state.scale);
          e.h = Math.round(e.baseH * state.scale);
          e.el.style.width = e.w + 'px';
          e.el.style.height = e.h + 'px';
          e.x = clamp(e.x * (state.W / oldW), e.w / 2 + 4, state.W - e.w / 2 - 4);
          e.y = clamp(e.y * (state.H / oldH), state.topPad + e.h / 2, state.H - e.h / 2 - 4);
        });
      }, 150);
    });

    rafId = requestAnimationFrame(frame);
  }
})();
