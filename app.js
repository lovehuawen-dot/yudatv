/* =========================================================
   유다TV v7 app.js
   1) 스크롤 등장
   2) 히어로 캐릭터 무대 (인사말, 바운스, 친구 전환)
   3) 유다TV의 네 가지 재미 전환
   4) 노래 플레이어
   5) 동화 1화부터 10화까지 가로 넘기기
   6) 친구들, 굿즈, 안전 안내 대화 상자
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
        '아픈 날에도 내 마음의 색은 사라지지 않아!'
      ]
    },
    toni: {
      name: '토니', img: 'assets/sprite-toni.png', alt: '토니', round: false, width: 264, height: 360,
      lines: [
        '안녕! 나는 달토끼 우체국 견습 배달원 토니야!',
        '현실세계와 말랑세계를 이어 주는 하얀 토끼야!',
        '위험한 순간엔 누구보다 용감하답니다!'
      ]
    },
    slime: {
      name: '컬러 슬라임', img: 'assets/char-slime.jpg', alt: '컬러 슬라임', round: true, width: 315, height: 280,
      lines: [
        '감정에 따라 색과 질감이 달라지는 신비한 슬라임!',
        '초록은 회복, 노랑은 용기, 분홍은 위로야!',
        '머리카락도, 방패도, 다리도, 구름도 될 수 있어!'
      ]
    },
    mono: {
      name: '무채 수집가 모노', img: 'assets/char-mono.jpg', alt: '무채 수집가 모노', round: true, width: 390, height: 450,
      lines: [
        '굳은성에서 기다리고 있었어.',
        '슬픔도 기쁨도 모두 없애 주겠다고 속삭였지.',
        '하지만 유다는 마음의 색을 포기하지 않았어.'
      ]
    }
  };

  const stage = $('#stage');
  const stageChar = $('#stageChar');
  const stageImg = $('#stageImg');
  const bubble = $('#stageBubble');
  const pills = $$('.pill');
  let current = 'yuda';
  let lineIndex = 0;

  function say(text) {
    bubble.textContent = text;
    bubble.classList.remove('is-on');
    void bubble.offsetWidth;
    bubble.classList.add('is-on');
  }

  function bounce() {
    if (reduceMotion) return;
    stageChar.classList.remove('is-bounce');
    void stageChar.offsetWidth;
    stageChar.classList.add('is-bounce');
  }

  stageImg.addEventListener('animationend', (e) => {
    if (e.animationName === 'bounce') stageChar.classList.remove('is-bounce');
  });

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
      if (!opts.silent) { bounce(); say(friend.lines[0]); }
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
    }, 180);

    window.setTimeout(() => say(friend.lines[0]), 230);
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => selectFriend(pill.dataset.key));
  });

  stageChar.addEventListener('click', () => {
    const friend = FRIENDS[current];
    lineIndex = (lineIndex + 1) % friend.lines.length;
    bounce();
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

  /* ---------------- 3. 유다TV의 네 가지 재미 ---------------- */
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

  /* ---------------- 4. 노래 플레이어 ---------------- */
  const tracks = $$('.track');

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
    });
    audio.addEventListener('pause', () => {
      track.classList.remove('is-playing');
      setLabel(false);
    });
    audio.addEventListener('ended', () => {
      track.classList.remove('is-playing');
      setLabel(false);
      fill.style.width = '0%';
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

  /* ---------------- 5. 동화 1화부터 10화까지 가로 넘기기 ---------------- */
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

  /* ---------------- 6. 대화 상자 ---------------- */
  function wireDialog(dialogId, openBtn, closeBtn) {
    const dialog = $(dialogId);
    const opener = $(openBtn);
    const closer = closeBtn ? $(closeBtn) : null;
    if (!dialog || !opener) return;
    opener.addEventListener('click', () => {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
    if (closer) closer.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => opener.focus({ preventScroll: true }));
  }

  wireDialog('#deck', '#openDeck', '#deckClose');
  wireDialog('#goods', '#openGoods', '#goodsClose');
  wireDialog('#safety', '#openSafety', '#safetyClose');
})();
