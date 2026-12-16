/* 채리 2027 만다라트 — 9×9 보드 · 3×3 집중 편집 · 템플릿 · PNG 저장 */
(() => {
  'use strict';

  /* ---------------- constants ---------------- */
  const STORAGE_KEY = 'chaerry-mandalart-v1';
  const APP_TITLE = '채리 2027 만다라트';
  const APP_SUB = 'Chaerry 2027 Mandalart';
  const VERSION = '1.1.0';

  /* 3×3 안에서 가운데를 뺀 8칸의 위치 (행, 열) */
  const POS = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]];
  /* 9×9 안에서 각 블록이 놓이는 자리 */
  const BLOCK_AT = [[0, 1, 2], [3, null, 4], [5, 6, 7]];

  const MASCOTS = { cherry: '체리', dog: '강아지', cat: '고양이', rabbit: '토끼' };
  const MASCOT_IDS = Object.keys(MASCOTS);
  const THEMES = { pink: '화이트 핑크', green: '화이트 그린', purple: '화이트 퍼플' };
  const THEME_IDS = Object.keys(THEMES);
  /* 이전 버전에서 쓰던 테마 이름은 새 이름으로 옮겨요 */
  const THEME_ALIAS = { mint: 'green', lavender: 'purple' };
  const THEME_SWATCH = {
    pink: 'linear-gradient(135deg,#FFFFFF,#FFD9E6)',
    green: 'linear-gradient(135deg,#FFFFFF,#C6EEE1)',
    purple: 'linear-gradient(135deg,#FFFFFF,#DDD0FA)'
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /* ---------------- templates ---------------- */
  const TEMPLATES = [
    {
      id: 'office',
      name: '직장인 갓생 2027',
      desc: '일·돈·건강·관계 8개 테마로 한 해를 정리해요',
      mascot: 'cherry',
      root: '일과 삶의 균형 잡힌 2027',
      themes: [
        { t: '커리어 성장', cells: ['성과 목표 3개 달성', '월간 성과 리포트', '새 업무 툴 익히기', '업무 자동화 3종', '커리어 면담 월 1회', '포트폴리오 정리', '연봉 협상 준비', '실무 강의 4회'] },
        { t: '재테크·저축', cells: ['비상금 300만 원', '고정저축 자동이체', '가계부 주 1회 점검', '카드값 30% 줄이기', '청약 납입 유지', '연금저축 소액 적립', '구독 3개 정리', '분기별 자산 점검'] },
        { t: '건강 루틴', cells: ['주 3회 근력 운동', '하루 8천 보 걷기', '물 1.5L 마시기', '12시 전에 취침', '아침 식사 챙기기', '주 1회 스트레칭', '정기 검진 1회', '체중 3kg 감량'] },
        { t: '공부·자격', cells: ['자격증 1개 취득', '독서 월 2권', '영어 공부 매일 20분', '온라인 강의 완강', '노트 정리 주 1회', '업계 아티클 스크랩', '스터디 1개 참여', '배운 것 블로그 기록'] },
        { t: '관계·네트워킹', cells: ['친구 만남 월 2회', '가족 통화 주 1회', '업계 모임 분기 1회', '동료와 점심 대화', '감사 표현 하루 1번', '오래된 인연 연락', '새 모임 1개 시작', '경조사 빠짐없이'] },
        { t: '생활 정리', cells: ['옷장 한 번 정리', '안 쓰는 물건 처분', '이사·계약 일정 정리', '아침 루틴 10분', '주말 청소 정기화', '서류 디지털 보관', '장보기 계획 세우기', '매일 15분 미니 정리'] },
        { t: '여행·휴식', cells: ['국내 여행 2회', '해외 여행 1회', '당일 나들이 4회', '연차 100% 소진', '주말 반나절 비우기', '버킷리스트 3개 실행', '사진으로 기록 남기기', '휴가 미리 상신'] },
        { t: '마음 관리', cells: ['아침 5분 명상', '감정 일기 주 3회', '비교 줄이기 연습', '취미 1개 꾸준히', '디톡스 주 1회', '필요할 때 상담', '스스로 칭찬 1회', '무기력할 때 루틴'] }
      ]
    },
    {
      id: 'sidejob',
      name: 'N잡·부업 성장 2027',
      desc: '콘텐츠부터 정산까지 부업 성장 8단계',
      mascot: 'dog',
      root: '부업으로 월 100만 원',
      themes: [
        { t: '콘텐츠 제작', cells: ['주 2회 콘텐츠 발행', '숏폼 20개 만들기', '후기·사례 10건', '촬영·편집 툴 익히기', '콘텐츠 캘린더 운영', '반응 좋은 주제 분석', '저장되는 글 12편', '채널 프로필 정비'] },
        { t: '상품 기획', cells: ['판매 상품 3종 완성', '고객 후기 반영', '가격 구조 정리', '무료 체험판 제작', '결제·배송 점검', '상세페이지 고도화', '새 기획 2개 검증', '분기별 상품 점검'] },
        { t: '판매 채널', cells: ['스토어·래피드 운영', 'SNS 채널 1개 추가', '링크 모음 정리', '첫 외부 판매 달성', '재구매 쿠폰 만들기', '채널별 성과 비교', '제휴 2건 시도', '오프라인 판매 1회'] },
        { t: '브랜딩', cells: ['이름·로고 통일', '톤앤매너 가이드', '소개 페이지 완성', '썸네일 규칙 정하기', '컬러·폰트 고정', '문의 응대 문구', '브랜드 스토리 1편', '후기 10개 모으기'] },
        { t: '고객 관리', cells: ['문의 24시간 내 답', '단골 고객 명단', '만족도 설문 1회', '환불 규정 정리', '뉴스레터 월 1회', '재방문 감사 메시지', '커뮤니티 1개 운영', '고객 인터뷰 3건'] },
        { t: '재무·정산', cells: ['사업 통장 분리', '매출·비용 장부', '세금 일정 캘린더', '정산 계좌 점검', '월 손익 확인', '부가세 신고 준비', '고정비 10만 원 이하', '수익률 목표 설정'] },
        { t: '자동화·툴', cells: ['주문 알림 자동화', '템플릿·양식 정리', '반복 업무 스크립트', '예약 링크 만들기', '백업 주 1회', '대시보드 1개 구축', 'AI 툴 2개 적용', '작업 시간 기록'] },
        { t: '학습·벤치마킹', cells: ['잘되는 계정 20개 분석', '월 1회 사례 정리', '환불 없는 강의 1개', '커뮤니티 답변 활동', '실험 노트 운영', '실패 사례 기록', '멘토 1명 만나기', '분기 회고 작성'] }
      ]
    },
    {
      id: 'wellness',
      name: '건강·마음챙김 2027',
      desc: '몸과 마음의 루틴을 8개 테마로',
      mascot: 'cat',
      root: '가볍고 단단한 몸과 마음',
      themes: [
        { t: '운동', cells: ['주 3회 근력 운동', '주 2회 유산소', '홈트 루틴 완성', '운동 기록 100회', '체력 측정 2회', '스포츠 1개 배우기', '계단 이용 습관', '운동복 상시 준비'] },
        { t: '식사·영양', cells: ['단백질 챙기기', '채소 2접시 매일', '야식 주 1회 이하', '물 1.5L 마시기', '오후 카페인 줄이기', '식단 사진 기록', '주 1회 장보기', '외식 메뉴 고르기'] },
        { t: '수면', cells: ['7시간 수면 지키기', '12시 전에 취침', '자기 전 폰 멀리', '아침 햇빛 10분', '낮잠 20분 이내', '오후 6시 카페인 컷', '침실 정리하기', '수면 기록 3개월'] },
        { t: '몸의 신호', cells: ['정기 검진 예약', '치과 1회 방문', '눈·목 스트레칭', '통증 일지 기록', '자세 교정 1개', '필요시 물리치료', '영양제 정리', '컨디션 주기 기록'] },
        { t: '마음챙김', cells: ['아침 명상 5분', '감정 일기 주 3회', '호흡 연습 하루 3회', '걷기 명상 주 1회', '명상 앱 30일', '감사 3가지 쓰기', '힘들면 쉬어가기', '자기 자비 연습'] },
        { t: '디톡스', cells: ['아침 폰 30분 늦게', '침대에서 폰 금지', '알림 정리하기', 'SNS 1시간 제한', '주말 반나절 오프라인', '필요 없는 앱 삭제', '폰 대신 독서', '취침 전 비행기 모드'] },
        { t: '환경 정리', cells: ['하루 두 번 환기', '햇빛 15분 쬐기', '소음 줄이기', '조명·향 정돈', '화분 1개 키우기', '주말 대청소', '책상 위 비우기', '좋아하는 공간 1곳'] },
        { t: '에너지 관리', cells: ['에너지 일지 2주', '사람별 에너지 점검', '거절 연습하기', '일정 사이 여백', '주 1회 완전 휴식', '취미 1개 유지', '도움 요청하기', '월 1회 회고'] }
      ]
    },
    {
      id: 'blank',
      name: '빈 보드로 시작하기',
      desc: '내 목표대로 한 칸씩 채워요',
      mascot: 'rabbit',
      root: '2027 나의 목표',
      themes: [
        { t: '', cells: ['', '', '', '', '', '', '', ''] },
        { t: '', cells: ['', '', '', '', '', '', '', ''] },
        { t: '', cells: ['', '', '', '', '', '', '', ''] },
        { t: '', cells: ['', '', '', '', '', '', '', ''] },
        { t: '', cells: ['', '', '', '', '', '', '', ''] },
        { t: '', cells: ['', '', '', '', '', '', '', ''] },
        { t: '', cells: ['', '', '', '', '', '', '', ''] },
        { t: '', cells: ['', '', '', '', '', '', '', ''] }
      ]
    }
  ];

  /* ---------------- state ---------------- */
  function emptyCell() { return { t: '', d: false, m: '' }; }
  function emptyBoard() {
    return {
      root: { t: '2027 나의 목표', m: '' },
      blocks: Array.from({ length: 8 }, () => ({
        t: '', d: false, m: '',
        cells: Array.from({ length: 8 }, emptyCell)
      }))
    };
  }
  function emptyState() {
    return {
      version: 1,
      template: 'blank',
      profile: { mascot: 'cherry', theme: 'pink' },
      board: emptyBoard(),
      updatedAt: null
    };
  }

  let state = emptyState();
  const ui = { view: 'grid', block: 0 };

  const clip = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').slice(0, n);

  function normalize(saved) {
    const s = emptyState();
    if (!saved || typeof saved !== 'object') return s;
    const prof = saved.profile || {};
    if (MASCOTS[prof.mascot]) s.profile.mascot = prof.mascot;
    if (THEMES[prof.theme]) s.profile.theme = prof.theme;
    else if (THEME_ALIAS[prof.theme]) s.profile.theme = THEME_ALIAS[prof.theme];
    if (typeof saved.template === 'string') s.template = saved.template;
    const bd = saved.board;
    if (bd && typeof bd === 'object') {
      if (bd.root && typeof bd.root === 'object') {
        s.board.root.t = clip(bd.root.t, 24);
        s.board.root.m = clip(bd.root.m, 200);
      }
      if (Array.isArray(bd.blocks)) {
        for (let i = 0; i < 8; i++) {
          const src = bd.blocks[i];
          if (!src || typeof src !== 'object') continue;
          const dst = s.board.blocks[i];
          dst.t = clip(src.t, 24);
          dst.m = clip(src.m, 200);
          dst.d = !!src.d;
          if (Array.isArray(src.cells)) {
            for (let j = 0; j < 8; j++) {
              const c = src.cells[j];
              if (!c || typeof c !== 'object') continue;
              dst.cells[j] = { t: clip(c.t, 24), d: !!c.d, m: clip(c.m, 200) };
            }
          }
        }
      }
    }
    return s;
  }

  let saveTimer = null;
  function save(now) {
    clearTimeout(saveTimer);
    const write = () => {
      try {
        state.updatedAt = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) { /* 저장 공간이 없으면 조용히 넘어감 */ }
    };
    if (now) write(); else saveTimer = setTimeout(write, 220);
  }

  function load() {
    let raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) { raw = null; }
    if (!raw) { state = emptyState(); return; }
    try { state = normalize(JSON.parse(raw)); }
    catch (e) { state = emptyState(); }
  }

  function applyTheme() {
    const t = state.profile.theme;
    if (t === 'green' || t === 'purple') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', '#FAFAFC');
  }

  /* 현재 테마의 포인트 컬러(--acc-b)를 rgba 문자열로 돌려줘요 */
  function accentRgba(alpha) {
    const hex = getComputedStyle(document.documentElement).getPropertyValue('--acc-b').trim();
    const m = /^#([0-9a-f]{6})$/i.exec(hex);
    if (!m) return `rgba(238,74,130,${alpha})`;
    const n = parseInt(m[1], 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
  }

  /* ---------------- progress ---------------- */
  function progressNow() {
    let done = 0, total = 0;
    state.board.blocks.forEach((b) => {
      total += 1;
      if (b.d) done += 1;
      b.cells.forEach((c) => { total += 1; if (c.d) done += 1; });
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }
  const blockDone = (b) => b.cells.filter((c) => c.d).length;

  const cellAt = ({ kind, block, idx }) => {
    if (kind === 'root') return state.board.root;
    const b = state.board.blocks[block];
    if (kind === 'theme') return b;
    return b.cells[idx];
  };

  /* ---------------- dom refs ---------------- */
  const el = {
    brandMascot: $('#brandMascot'),
    heroMascot: $('#heroMascot'),
    pct: $('#pctText'),
    barFill: $('#barFill'),
    heroBar: $('#heroBar'),
    heroMeta: $('#heroMeta'),
    boardCount: $('#boardCount'),
    board: $('#board'),
    seg: $('#segTabs'),
    viewGrid: $('#viewGrid'),
    viewFocus: $('#viewFocus'),
    chips: $('#chips'),
    focusGrid: $('#focusGrid'),
    focusNo: $('#focusNo'),
    focusName: $('#focusName'),
    focusCount: $('#focusCount'),
    goalText: $('#goalText'),
    toast: $('#toast'),
    sheetRoot: $('#sheetRoot'),
    importFile: $('#importFile')
  };

  /* ---------------- rendering ---------------- */
  const mascotSrc = (id) => `./icons/mascot-${MASCOTS[id] ? id : 'cherry'}.png`;

  function renderBrand() {
    const src = mascotSrc(state.profile.mascot);
    el.brandMascot.innerHTML = `<img src="${src}" alt="" decoding="async">`;
    el.heroMascot.innerHTML = `<img src="${src}" alt="" decoding="async">`;
  }

  function renderProgress() {
    const { done, total, pct } = progressNow();
    el.pct.textContent = String(pct);
    el.barFill.style.width = pct + '%';
    el.heroBar.setAttribute('aria-valuenow', String(pct));
    el.heroMeta.textContent = `완료 ${done} · 전체 ${total}칸`;
    el.boardCount.textContent = `${done} / ${total}`;
  }

  function ariaFor(kind, block, idx, text, done) {
    if (kind === 'root') return `중심 목표 ${text || '비어 있음'}`;
    const b = state.board.blocks[block];
    const name = (b.t || '').trim() || `테마 ${block + 1}`;
    if (kind === 'theme') return `${name} 테마 ${done ? '달성' : ''}`;
    return `${name} ${idx + 1}번째 실천 ${text || '비어 있음'}${done ? ' 달성' : ''}`;
  }

  function makeCell({ kind, block = null, idx = null, area, focus = false }) {
    const data = cellAt({ kind, block, idx });
    const text = (data.t || '').trim();
    const c = document.createElement('button');
    c.type = 'button';
    c.className = 'cell is-' + kind;
    c.style.gridArea = `${area[0]} / ${area[1]}`;
    c.dataset.kind = kind;
    if (block !== null) c.dataset.block = String(block);
    if (idx !== null) c.dataset.idx = String(idx);
    if (!text) c.classList.add('is-empty');
    if (data.d) c.classList.add('is-done');
    if ((data.m || '').trim()) c.classList.add('has-memo');
    if (text.length >= 13) c.classList.add('t3');
    else if (text.length >= 10) c.classList.add('t2');

    const span = document.createElement('span');
    span.className = 'cell-t';
    span.textContent = text || (kind === 'root' ? '목표' : kind === 'theme' ? '테마' : '＋');
    const chk = document.createElement('span');
    chk.className = 'cell-chk';
    chk.textContent = '✓';
    const memo = document.createElement('span');
    memo.className = 'cell-memo';
    c.append(span, chk, memo);
    c.setAttribute('aria-label', ariaFor(kind, block, idx, text, data.d));
    if (focus && kind !== 'root') c.setAttribute('aria-haspopup', 'dialog');
    return c;
  }

  function renderBoard() {
    const frag = document.createDocumentFragment();
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const bi = BLOCK_AT[r][c];
        const blk = document.createElement('div');
        blk.className = 'blk' + (bi === null ? ' blk-mid' : '');
        blk.dataset.pos = `${r}${c}`;
        if (bi === null) {
          blk.appendChild(makeCell({ kind: 'root', area: [2, 2] }));
          POS.forEach((p, i) => blk.appendChild(makeCell({ kind: 'theme', block: i, area: [p[0] + 1, p[1] + 1] })));
        } else {
          blk.appendChild(makeCell({ kind: 'theme', block: bi, area: [2, 2] }));
          POS.forEach((p, i) => blk.appendChild(makeCell({ kind: 'task', block: bi, idx: i, area: [p[0] + 1, p[1] + 1] })));
        }
        frag.appendChild(blk);
      }
    }
    el.board.replaceChildren(frag);
  }

  function renderChips() {
    const frag = document.createDocumentFragment();
    state.board.blocks.forEach((b, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip' + (i === ui.block ? ' is-on' : '') + (blockDone(b) === 8 ? ' is-full' : '');
      btn.dataset.block = String(i);
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === ui.block ? 'true' : 'false');
      const n = document.createElement('span');
      n.className = 'chip-n';
      n.textContent = String(i + 1);
      const nm = document.createElement('span');
      nm.textContent = (b.t || '').trim() || `테마 ${i + 1}`;
      btn.append(n, nm);
      frag.appendChild(btn);
    });
    el.chips.replaceChildren(frag);
  }

  function renderFocus() {
    const b = state.board.blocks[ui.block];
    el.focusNo.textContent = String(ui.block + 1);
    el.focusName.textContent = (b.t || '').trim() || `테마 ${ui.block + 1}`;
    el.focusCount.textContent = `${blockDone(b)} / 8`;
    const frag = document.createDocumentFragment();
    frag.appendChild(makeCell({ kind: 'theme', block: ui.block, area: [2, 2], focus: true }));
    POS.forEach((p, i) => frag.appendChild(
      makeCell({ kind: 'task', block: ui.block, idx: i, area: [p[0] + 1, p[1] + 1], focus: true })
    ));
    el.focusGrid.replaceChildren(frag);
    const on = $('.chip.is-on', el.chips);
    if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  function renderGoal() {
    el.goalText.textContent = (state.board.root.t || '').trim() || '중심 목표를 정해 보세요';
  }

  function renderTip() {
    const card = $('#tipCard');
    if (!card) return;
    const icon = $('#tipIcon');
    const text = $('#tipText');
    const { done, total } = progressNow();
    const filled = state.board.blocks.some((b) => (b.t || '').trim() || b.cells.some((c) => (c.t || '').trim()));
    if (!filled) {
      icon.textContent = '✦';
      text.innerHTML = '<b>템플릿</b>에서 2027 예시 보드를 불러오면 72칸이 한 번에 채워져요.';
    } else if (done >= total) {
      icon.textContent = '★';
      text.innerHTML = '<b>72칸 모두 달성!</b> 이미지로 저장해서 2027 기록으로 남겨 보세요.';
    } else {
      icon.textContent = '✓';
      text.innerHTML = '<b>집중 편집</b>에서 칸 오른쪽 위 동그라미를 누르면 달성으로 표시돼요.';
    }
  }

  function renderAll() {
    renderBrand();
    renderProgress();
    renderBoard();
    renderChips();
    renderFocus();
    renderGoal();
    renderTip();
  }

  /* ---------------- toast ---------------- */
  let toastTimer = null;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('is-on'), 1900);
  }

  /* ---------------- sheets ---------------- */
  let sheetKeyHandler = null;

  function openSheet(html, opts = {}) {
    closeSheet();
    el.sheetRoot.innerHTML = `<div class="sheet-bg" data-close></div><div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
    el.sheetRoot.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const panel = $('.sheet', el.sheetRoot);
    $$('[data-close]', el.sheetRoot).forEach((n) => n.addEventListener('click', closeSheet));
    sheetKeyHandler = (e) => { if (e.key === 'Escape') closeSheet(); };
    document.addEventListener('keydown', sheetKeyHandler);
    if (opts.focus) {
      const f = $(opts.focus, panel);
      if (f) setTimeout(() => f.focus(), 90);
    }
    return panel;
  }

  function closeSheet() {
    if (sheetKeyHandler) { document.removeEventListener('keydown', sheetKeyHandler); sheetKeyHandler = null; }
    el.sheetRoot.classList.remove('is-open');
    el.sheetRoot.innerHTML = '';
    document.body.style.overflow = '';
  }

  const X_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  /* ---------------- editor ---------------- */
  function openEditor(target) {
    const cell = cellAt(target);
    const isRoot = target.kind === 'root';
    const isTheme = target.kind === 'theme';
    const block = isRoot ? null : state.board.blocks[target.block];
    const max = isRoot ? 16 : isTheme ? 12 : 14;
    const title = isRoot ? '중심 목표' : `${target.block + 1}번 테마`;
    const sub = isRoot
      ? '보드 한가운데에 들어갈 2027 목표'
      : isTheme
        ? '이 블록의 이름이에요'
        : `${(block.t || '').trim() || `테마 ${target.block + 1}`} · 실천 ${target.idx + 1}`;
    const value = cell.t || '';

    const panel = openSheet(`
      <div class="sheet-grab"></div>
      <div class="sheet-head">
        <div><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>
        <button class="sheet-x" type="button" data-close aria-label="닫기">${X_ICON}</button>
      </div>
      <form id="edForm" novalidate>
        <div class="field">
          <label for="edText">문구</label>
          <input class="input" id="edText" type="text" maxlength="${max}" value="${esc(value)}"
                 placeholder="${isRoot ? '예: 단단한 2027' : isTheme ? '예: 건강 루틴' : '예: 주 3회 운동'}"
                 autocomplete="off" enterkeyhint="done">
          <div class="field-foot"><span>짧을수록 보기 좋아요</span><span id="edCount">${value.length}/${max}</span></div>
        </div>
        <div class="field">
          <label for="edMemo">메모</label>
          <textarea class="area" id="edMemo" maxlength="120" placeholder="왜 이 목표인지, 어떻게 할지 적어 두세요">${esc(cell.m || '')}</textarea>
        </div>
        ${isRoot ? '' : `
        <div class="switch-row ${cell.d ? 'is-on' : ''}" id="edDone" role="switch" tabindex="0" aria-checked="${cell.d ? 'true' : 'false'}">
          <div><b>달성 완료</b><span>체크하면 보드에 강조색으로 표시돼요</span></div>
          <span class="switch" aria-hidden="true"></span>
        </div>`}
        <div class="btn-row">
          <button type="button" class="btn danger small" id="edClear">비우기</button>
          <button type="submit" class="btn primary">저장</button>
        </div>
      </form>
    `, { focus: '#edText' });

    const input = $('#edText', panel);
    const counter = $('#edCount', panel);
    input.addEventListener('input', () => { counter.textContent = `${input.value.length}/${max}`; });

    const toggle = $('#edDone', panel);
    if (toggle) {
      const flip = () => {
        toggle.classList.toggle('is-on');
        toggle.setAttribute('aria-checked', toggle.classList.contains('is-on') ? 'true' : 'false');
      };
      toggle.addEventListener('click', flip);
      toggle.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
    }

    $('#edClear', panel).addEventListener('click', () => {
      cell.t = ''; cell.m = ''; if (!isRoot) cell.d = false;
      save(true); renderAll(); closeSheet(); toast('비웠어요');
    });

    $('#edForm', panel).addEventListener('submit', (e) => {
      e.preventDefault();
      cell.t = input.value.trim().slice(0, max);
      cell.m = $('#edMemo', panel).value.trim().slice(0, 120);
      if (!isRoot) cell.d = toggle ? toggle.classList.contains('is-on') : !!cell.d;
      save(true); renderAll(); closeSheet();
      toast('저장했어요');
    });
  }

  /* ---------------- templates ---------------- */
  function hasContent() {
    if ((state.board.root.t || '').trim() && (state.board.root.t || '').trim() !== '2027 나의 목표') return true;
    return state.board.blocks.some((b) => (b.t || '').trim() || b.cells.some((c) => (c.t || '').trim() || c.d));
  }

  function applyTemplate(id) {
    const tpl = TEMPLATES.find((t) => t.id === id);
    if (!tpl) return;
    state.board.root = { t: tpl.root, m: '' };
    state.board.blocks = tpl.themes.map((th) => ({
      t: th.t, d: false, m: '',
      cells: th.cells.map((c) => ({ t: c, d: false, m: '' }))
    }));
    state.template = tpl.id;
    ui.block = 0;
    save(true);
    renderAll();
    closeSheet();
    toast(`‘${tpl.name}’ 보드를 불러왔어요`);
  }

  function openTemplates() {
    const cards = TEMPLATES.map((t) => `
      <button type="button" class="tpl ${state.template === t.id ? 'is-on' : ''}" data-tpl="${t.id}">
        <span class="tpl-art"><img src="${mascotSrc(t.mascot)}" alt="" decoding="async"></span>
        <span class="tpl-body"><b>${esc(t.name)}</b><span>${esc(t.desc)}</span></span>
        <span class="tpl-go">${state.template === t.id ? '사용 중' : '불러오기'}</span>
      </button>`).join('');

    const panel = openSheet(`
      <div class="sheet-grab"></div>
      <div class="sheet-head">
        <div><h2>2027 템플릿</h2><p>마음에 드는 보드로 시작하고 자유롭게 고치세요</p></div>
        <button class="sheet-x" type="button" data-close aria-label="닫기">${X_ICON}</button>
      </div>
      ${cards}
      <p class="set-note">불러오면 지금 보드에 덮어써요. 필요하면 먼저 설정에서 JSON으로 백업해 두세요.</p>
    `);

    $$('[data-tpl]', panel).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.tpl;
        if (id === state.template && !hasContent()) { closeSheet(); return; }
        if (!hasContent()) { applyTemplate(id); return; }
        confirmSheet({
          title: '보드를 덮어쓸까요?',
          body: '지금 적은 내용은 사라져요. 필요하면 설정에서 먼저 JSON으로 내보내 두세요.',
          ok: '불러오기',
          onOk: () => applyTemplate(id)
        });
      });
    });
  }

  function confirmSheet({ title, body, ok, onOk }) {
    const panel = openSheet(`
      <div class="sheet-grab"></div>
      <div class="confirm">
        <h3>${esc(title)}</h3>
        <p>${esc(body)}</p>
        <div class="btn-row">
          <button type="button" class="btn" data-close>취소</button>
          <button type="button" class="btn primary" id="cfOk">${esc(ok || '확인')}</button>
        </div>
      </div>
    `);
    $('#cfOk', panel).addEventListener('click', () => { onOk(); });
  }

  /* ---------------- export (canvas) ---------------- */
  const PALETTES = {
    pink: {
      bg1: '#FFFDFE', bg2: '#FFEFF5', glow: 'rgba(255,186,212,.55)', dot: 'rgba(214,168,188,.20)',
      accA: '#FF7BA6', accB: '#EE4A82', accInk: '#C7306A', accSoft: '#FFE3ED',
      ink: '#222024', muted: '#8A8590', muted2: '#ABA6B1',
      cellBg: '#FFFFFF', cellLine: '#F1EAF3', doneBg: '#FFF2F7', doneLine: '#F6C2D5', doneInk: '#B3306A',
      themeBg: '#FFE3ED', themeLine: '#F8CFDE', themeInk: '#B02A62', rootText: '#FFFFFF'
    },
    green: {
      bg1: '#FDFFFE', bg2: '#E9F8F3', glow: 'rgba(170,231,215,.55)', dot: 'rgba(140,200,185,.20)',
      accA: '#52C7AB', accB: '#1E9C80', accInk: '#146E5B', accSoft: '#E8FAF4',
      ink: '#222024', muted: '#8A8590', muted2: '#ABA6B1',
      cellBg: '#FFFFFF', cellLine: '#E8F2EE', doneBg: '#EFFCF7', doneLine: '#BCE8DA', doneInk: '#146E5B',
      themeBg: '#DDF5EC', themeLine: '#C2EBDD', themeInk: '#176C5A', rootText: '#FFFFFF'
    },
    purple: {
      bg1: '#FEFDFF', bg2: '#EFE9FC', glow: 'rgba(198,181,244,.55)', dot: 'rgba(168,150,208,.20)',
      accA: '#AF95F1', accB: '#8A67E1', accInk: '#5D3DB1', accSoft: '#F1E9FF',
      ink: '#222024', muted: '#8A8590', muted2: '#ABA6B1',
      cellBg: '#FFFFFF', cellLine: '#EEE8F7', doneBg: '#F7F3FF', doneLine: '#D8C9F6', doneInk: '#5D3DB1',
      themeBg: '#EDE4FE', themeLine: '#DCCFFA', themeInk: '#56379F', rootText: '#FFFFFF'
    }
  };
  const palette = () => PALETTES[state.profile.theme] || PALETTES.pink;

  const mascotCache = {};
  function loadImage(src) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => res(img);
      img.onerror = () => rej(new Error('image'));
      img.src = src;
    });
  }
  function loadMascot(id) {
    const src = mascotSrc(id);
    if (mascotCache[src]) return Promise.resolve(mascotCache[src]);
    return loadImage(src).then((img) => { mascotCache[src] = img; return img; }).catch(() => null);
  }
  async function ensureFonts() {
    if (!document.fonts || !document.fonts.load) return;
    try {
      await Promise.all([
        document.fonts.load('400 20px SUITE'),
        document.fonts.load('700 20px SUITE'),
        document.fonts.load('700 60px SUITE')
      ]);
      await document.fonts.ready;
    } catch (e) { /* 폰트를 못 읽어도 기본 글꼴로 그려요 */ }
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function setSpacing(ctx, px) {
    try { ctx.letterSpacing = px + 'px'; } catch (e) { /* 미지원 브라우저 */ }
  }

  function wrapText(ctx, text, maxW) {
    const words = String(text).split(/\s+/).filter(Boolean);
    const lines = [];
    const breakWord = (word) => {
      let cur = '';
      for (const ch of Array.from(word)) {
        if (cur && ctx.measureText(cur + ch).width > maxW) { lines.push(cur); cur = ch; }
        else cur += ch;
      }
      return cur;
    };
    let line = '';
    for (const word of words) {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width <= maxW) { line = test; continue; }
      if (line) { lines.push(line); line = ''; }
      if (ctx.measureText(word).width <= maxW) line = word;
      else line = breakWord(word);
    }
    if (line) lines.push(line);
    return lines.length ? lines : [''];
  }

  function fitText(ctx, text, maxW, maxLines, start, min, weight) {
    let size = Math.round(start);
    const floor = Math.max(8, Math.round(min));
    while (size >= floor) {
      ctx.font = `${weight} ${size}px SUITE, sans-serif`;
      const lines = wrapText(ctx, text, maxW);
      if (lines.length <= maxLines) return { lines, size };
      size -= 1;
    }
    ctx.font = `${weight} ${floor}px SUITE, sans-serif`;
    let lines = wrapText(ctx, text, maxW);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      let last = lines[maxLines - 1];
      while (last.length > 1 && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1);
      lines[maxLines - 1] = last + '…';
    }
    return { lines, size: floor };
  }

  function drawCheck(ctx, cx, cy, r, fill) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.beginPath();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = Math.max(1.4, r * 0.3);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(cx - r * 0.42, cy + r * 0.02);
    ctx.lineTo(cx - r * 0.08, cy + r * 0.38);
    ctx.lineTo(cx + r * 0.46, cy - r * 0.36);
    ctx.stroke();
  }

  function drawCell(ctx, x, y, w, h, o) {
    const P = palette();
    const done = !!o.done;
    roundRectPath(ctx, x, y, w, h, Math.round(w * 0.14));
    if (o.shadow) {
      ctx.save();
      ctx.shadowColor = 'rgba(150,120,140,.10)';
      ctx.shadowBlur = Math.round(w * 0.16);
      ctx.shadowOffsetY = Math.round(w * 0.05);
      ctx.fillStyle = o.bg;
      ctx.fill();
      ctx.restore();
    } else {
      ctx.fillStyle = o.bg;
      ctx.fill();
    }
    if (o.line) {
      ctx.lineWidth = o.lw || 2;
      ctx.strokeStyle = o.line;
      ctx.stroke();
    }
    const text = (o.text || '').trim();
    if (text) {
      const pad = Math.max(6, w * 0.11);
      const maxW = w - pad * 2 - (done ? 6 : 0);
      const maxLines = o.maxLines || 3;
      const fit = fitText(ctx, text, maxW, maxLines, o.size, o.minSize || o.size * 0.6, o.weight || 700);
      ctx.fillStyle = o.color;
      ctx.font = `${o.weight || 700} ${fit.size}px SUITE, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const lh = fit.size * 1.28;
      const shift = done ? Math.round(o.size * 0.24) : 0;
      const ty = y + h / 2 - ((fit.lines.length - 1) * lh) / 2 + shift;
      fit.lines.forEach((ln, i) => ctx.fillText(ln, x + w / 2, ty + i * lh));
    }
    if (done && !o.noCheck) {
      const cx = x + w - Math.max(12, w * 0.125);
      const cy = y + Math.max(12, w * 0.125);
      const r = Math.max(6, w * 0.072);
      ctx.beginPath();
      ctx.arc(cx, cy, r + 2.6, 0, Math.PI * 2);
      ctx.fillStyle = o.bg;
      ctx.fill();
      drawCheck(ctx, cx, cy, r, P.accB);
    }
  }

  function drawDots(ctx, W, H, P) {
    ctx.save();
    ctx.fillStyle = P.dot;
    for (let y = 26; y < H; y += 34) {
      for (let x = 26; x < W; x += 34) {
        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  async function drawBoardImage(canvas, format) {
    const story = format !== 'feed';
    const W = 1080;
    const H = story ? 1920 : 1080;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const P = palette();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    /* 배경 */
    const bg = ctx.createLinearGradient(0, 0, W * 0.55, H);
    bg.addColorStop(0, P.bg1);
    bg.addColorStop(1, P.bg2);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const gl = ctx.createRadialGradient(W * 0.5, -H * 0.06, 0, W * 0.5, -H * 0.06, W * 0.95);
    gl.addColorStop(0, P.glow);
    gl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gl;
    ctx.fillRect(0, 0, W, H);
    drawDots(ctx, W, H, P);

    const m = story ? 72 : 58;
    const { done, total, pct } = progressNow();

    /* 헤더 */
    ctx.fillStyle = P.accB;
    ctx.font = `700 ${story ? 22 : 17}px SUITE, sans-serif`;
    setSpacing(ctx, story ? 7 : 5);
    ctx.fillText('2027 MANDALART', m, story ? 112 : 74);
    setSpacing(ctx, 0);

    ctx.fillStyle = P.ink;
    ctx.font = `700 ${story ? 62 : 44}px SUITE, sans-serif`;
    ctx.fillText(APP_TITLE, m, story ? 196 : 130);

    ctx.fillStyle = P.muted;
    ctx.font = `400 ${story ? 24 : 17}px SUITE, sans-serif`;
    ctx.fillText(APP_SUB, m, story ? 238 : 162);

    /* 진행률 */
    if (story) {
      ctx.fillStyle = P.accInk;
      ctx.font = '700 26px SUITE, sans-serif';
      ctx.fillText(`달성률 ${pct}%`, m, 322);
      ctx.fillStyle = P.muted2;
      ctx.font = '400 20px SUITE, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`완료 ${done} / ${total}칸`, W - m, 322);
      ctx.textAlign = 'left';
      roundRectPath(ctx, m, 344, W - m * 2, 14, 7);
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.fill();
      const fw = (W - m * 2) * (pct / 100);
      if (fw > 4) {
        roundRectPath(ctx, m, 344, fw, 14, 7);
        const bar = ctx.createLinearGradient(m, 0, W - m, 0);
        bar.addColorStop(0, P.accA);
        bar.addColorStop(1, P.accB);
        ctx.fillStyle = bar;
        ctx.fill();
      }
    } else {
      ctx.textAlign = 'right';
      ctx.fillStyle = P.accInk;
      ctx.font = '700 20px SUITE, sans-serif';
      ctx.fillText(`달성률 ${pct}%`, W - m, 130);
      ctx.fillStyle = P.muted2;
      ctx.font = '400 16px SUITE, sans-serif';
      ctx.fillText(`완료 ${done} / ${total}칸`, W - m, 162);
      ctx.textAlign = 'left';
    }

    /* 9×9 보드 */
    const cell = story ? 102 : 80;
    const cgap = story ? 8 : 6;
    const bgap = story ? 22 : 16;
    const blockW = cell * 3 + cgap * 2;
    const gridW = blockW * 3 + bgap * 2;
    const gx = Math.round((W - gridW) / 2);
    const gy = story ? 386 : 186;
    const baseFont = Math.round(cell * 0.195);

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const bi = BLOCK_AT[r][c];
        const bx = gx + c * (blockW + bgap);
        const by = gy + r * (blockW + bgap);
        const midX = bx + cell + cgap;
        const midY = by + cell + cgap;

        if (bi === null) {
          POS.forEach((p, i) => {
            const b = state.board.blocks[i];
            drawCell(ctx, bx + p[1] * (cell + cgap), by + p[0] * (cell + cgap), cell, cell, {
              bg: P.themeBg, line: P.themeLine, lw: 2,
              text: (b.t || '').trim() || `테마 ${i + 1}`, color: P.themeInk,
              size: baseFont, weight: 700, maxLines: 3
            });
          });
          roundRectPath(ctx, midX, midY, cell, cell, Math.round(cell * 0.14));
          const rg = ctx.createLinearGradient(midX, midY, midX + cell, midY + cell);
          rg.addColorStop(0, P.accA);
          rg.addColorStop(1, P.accB);
          ctx.fillStyle = rg;
          ctx.fill();
          drawCell(ctx, midX, midY, cell, cell, {
            bg: 'rgba(0,0,0,0)', text: state.board.root.t || '2027 목표',
            color: P.rootText, size: baseFont, weight: 700, maxLines: 4
          });
        } else {
          const b = state.board.blocks[bi];
          POS.forEach((p, i) => {
            const c2 = b.cells[i];
            drawCell(ctx, bx + p[1] * (cell + cgap), by + p[0] * (cell + cgap), cell, cell, {
              bg: c2.d ? P.doneBg : P.cellBg,
              line: c2.d ? P.doneLine : P.cellLine,
              lw: 2, shadow: !c2.d,
              text: (c2.t || '').trim(), color: c2.d ? P.doneInk : P.ink,
              size: baseFont, weight: c2.d ? 700 : 400, maxLines: 3, done: c2.d
            });
          });
          drawCell(ctx, midX, midY, cell, cell, {
            bg: b.d ? P.accSoft : P.themeBg,
            line: P.themeLine, lw: 2,
            text: (b.t || '').trim() || `테마 ${bi + 1}`, color: P.themeInk,
            size: baseFont, weight: 700, maxLines: 3, done: b.d
          });
        }
      }
    }

    /* 푸터 */
    if (story) {
      const img = await loadMascot(state.profile.mascot);
      if (img) {
        const size = 150;
        ctx.drawImage(img, (W - size) / 2, 1462, size, size);
      }
      ctx.textAlign = 'center';
      ctx.fillStyle = P.muted;
      ctx.font = '400 28px SUITE, sans-serif';
      ctx.fillText('매일 한 칸씩 채우는 2027', W / 2, 1700);
      ctx.fillStyle = P.accB;
      ctx.font = '700 18px SUITE, sans-serif';
      setSpacing(ctx, 6);
      ctx.fillText('CHAERRY 2027 MANDALART', W / 2, 1752);
      setSpacing(ctx, 0);
      ctx.textAlign = 'left';
    } else {
      ctx.textAlign = 'left';
      ctx.fillStyle = P.muted2;
      ctx.font = '400 16px SUITE, sans-serif';
      ctx.fillText(APP_TITLE, m, 1028);
      ctx.textAlign = 'right';
      ctx.fillStyle = P.accB;
      ctx.font = '700 15px SUITE, sans-serif';
      setSpacing(ctx, 4);
      ctx.fillText('CHAERRY 2027', W - m, 1028);
      setSpacing(ctx, 0);
      ctx.textAlign = 'left';
    }
    return { width: W, height: H };
  }

  async function makeExport(format) {
    await ensureFonts();
    const canvas = document.createElement('canvas');
    await drawBoardImage(canvas, format);
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    return { canvas, blob, url: blob ? URL.createObjectURL(blob) : '' };
  }

  let exportFormat = 'story';
  let exportToken = 0;
  let exportResult = null;

  function openExport() {
    exportFormat = 'story';
    const panel = openSheet(`
      <div class="sheet-grab"></div>
      <div class="sheet-head">
        <div><h2>이미지로 저장</h2><p>9×9 보드를 한 장의 PNG로 담아요</p></div>
        <button class="sheet-x" type="button" data-close aria-label="닫기">${X_ICON}</button>
      </div>
      <div class="fmt-tabs" id="fmtTabs">
        <button type="button" class="fmt is-on" data-fmt="story"><b>스토리 9:16</b><span>1080 × 1920</span></button>
        <button type="button" class="fmt" data-fmt="feed"><b>피드 1:1</b><span>1080 × 1080</span></button>
      </div>
      <div class="export-preview" id="exportPreview"><span class="loading">이미지를 만들고 있어요</span></div>
      <div class="export-meta"><span id="exportMeta">PNG · 현재 테마 색으로 저장</span><span id="exportSize"></span></div>
      <div class="btn-row" style="margin-top:12px">
        <button type="button" class="btn primary" id="btnDownload" disabled>이미지 저장</button>
      </div>
      <p class="set-note">저장한 이미지는 폰 갤러리나 인스타그램에 바로 올릴 수 있어요.</p>
    `);

    const preview = $('#exportPreview', panel);
    const dl = $('#btnDownload', panel);
    const sizeEl = $('#exportSize', panel);

    const run = async () => {
      const token = ++exportToken;
      dl.disabled = true;
      preview.innerHTML = '<span class="loading">이미지를 만들고 있어요</span>';
      sizeEl.textContent = '';
      try {
        const out = await makeExport(exportFormat);
        if (token !== exportToken) { if (out.url) URL.revokeObjectURL(out.url); return; }
        if (exportResult && exportResult.url) URL.revokeObjectURL(exportResult.url);
        exportResult = out;
        if (!out.blob) throw new Error('empty');
        const img = document.createElement('img');
        img.alt = '저장할 만다라트 이미지 미리보기';
        img.src = out.url;
        preview.replaceChildren(img);
        sizeEl.textContent = `${out.canvas.width} × ${out.canvas.height} · ${Math.round(out.blob.size / 1024)}KB`;
        dl.disabled = false;
      } catch (e) {
        if (token !== exportToken) return;
        preview.innerHTML = '<span class="loading">이미지를 만들지 못했어요. 다시 시도해 주세요.</span>';
      }
    };

    $$('#fmtTabs .fmt', panel).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.fmt === exportFormat) return;
        exportFormat = btn.dataset.fmt;
        $$('#fmtTabs .fmt', panel).forEach((b) => b.classList.toggle('is-on', b === btn));
        run();
      });
    });

    dl.addEventListener('click', () => {
      if (!exportResult || !exportResult.url) return;
      const a = document.createElement('a');
      a.href = exportResult.url;
      a.download = `chaerry-2027-mandalart-${exportFormat}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast('이미지를 저장했어요');
    });

    run();
  }

  /* ---------------- settings / data ---------------- */
  function openSettings() {
    const panel = openSheet(`
      <div class="sheet-grab"></div>
      <div class="sheet-head">
        <div><h2>설정</h2><p>마스코트·테마·데이터를 관리해요</p></div>
        <button class="sheet-x" type="button" data-close aria-label="닫기">${X_ICON}</button>
      </div>

      <div class="set-group">
        <div class="set-title">마스코트</div>
        <div class="mascot-pick" id="mascotPick">
          ${MASCOT_IDS.map((id) => `
            <button type="button" class="m-pick ${state.profile.mascot === id ? 'is-on' : ''}" data-mascot="${id}" aria-pressed="${state.profile.mascot === id}">
              <span class="m-pick-art"><img src="${mascotSrc(id)}" alt="" decoding="async"></span>
              <span>${MASCOTS[id]}</span>
            </button>`).join('')}
        </div>
      </div>

      <div class="set-group">
        <div class="set-title">테마</div>
        <div class="theme-pick" id="themePick">
          ${THEME_IDS.map((id) => `
            <button type="button" class="th-pick ${state.profile.theme === id ? 'is-on' : ''}" data-theme-pick="${id}">
              <span class="sw" style="background:${THEME_SWATCH[id] || THEME_SWATCH.pink}"></span>
              <span>${THEMES[id]}</span>
            </button>`).join('')}
        </div>
      </div>

      <div class="set-group">
        <div class="set-title">데이터</div>
        <div class="set-rows">
          <button type="button" class="set-row" id="btnJsonOut"><span>JSON으로 내보내기<span class="sub">다른 기기로 옮기거나 백업할 때</span></span><span class="arrow">›</span></button>
          <button type="button" class="set-row" id="btnJsonIn"><span>JSON 불러오기<span class="sub">내보낸 파일로 보드를 되살려요</span></span><span class="arrow">›</span></button>
          <button type="button" class="set-row" id="btnReset"><span>보드 비우기<span class="sub">모든 칸을 빈 상태로 되돌려요</span></span><span class="arrow">›</span></button>
        </div>
      </div>

      <p class="set-note">적는 대로 이 기기에 자동 저장돼요. 인터넷이 끊겨도 열리고, 홈 화면에 추가하면 앱처럼 쓸 수 있어요.<br>버전 ${VERSION}</p>
    `);

    $$('#mascotPick [data-mascot]', panel).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.mascot;
        if (state.profile.mascot === id) return;
        state.profile.mascot = id;
        save(true);
        renderBrand();
        $$('#mascotPick [data-mascot]', panel).forEach((b) => {
          const on = b.dataset.mascot === id;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        toast(`${MASCOTS[id]}로 바꿨어요`);
      });
    });

    $$('#themePick [data-theme-pick]', panel).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.themePick;
        if (state.profile.theme === id) return;
        state.profile.theme = id;
        applyTheme();
        save(true);
        $$('#themePick [data-theme-pick]', panel).forEach((b) => b.classList.toggle('is-on', b.dataset.themePick === id));
        toast(`${THEMES[id]} 테마`);
      });
    });

    $('#btnJsonOut', panel).addEventListener('click', exportJson);
    $('#btnJsonIn', panel).addEventListener('click', () => { closeSheet(); el.importFile.click(); });
    $('#btnReset', panel).addEventListener('click', () => {
      confirmSheet({
        title: '보드를 비울까요?',
        body: '지금 적은 81칸이 모두 사라져요. 필요하면 먼저 JSON으로 내보내 두세요.',
        ok: '비우기',
        onOk: () => {
          state.board = emptyBoard();
          state.template = 'blank';
          ui.block = 0;
          save(true);
          renderAll();
          closeSheet();
          toast('보드를 비웠어요');
        }
      });
    });
  }

  function exportJson() {
    const payload = {
      app: 'chaerry-mandalart',
      version: 1,
      exportedAt: new Date().toISOString(),
      template: state.template,
      profile: state.profile,
      board: state.board
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chaerry-2027-mandalart.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('JSON으로 내보냈어요');
  }

  function importJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || typeof data !== 'object' || !data.board) throw new Error('bad');
        state = normalize(data);
        ui.block = 0;
        save(true);
        applyTheme();
        renderAll();
        toast('보드를 불러왔어요');
      } catch (e) {
        toast('이 파일은 만다라트 백업이 아니에요');
      }
    };
    reader.onerror = () => toast('파일을 읽지 못했어요');
    reader.readAsText(file);
  }

  /* ---------------- views ---------------- */
  function setView(view, opts = {}) {
    ui.view = view;
    const isFocus = view === 'focus';
    el.seg.classList.toggle('is-focus', isFocus);
    $$('.seg-btn', el.seg).forEach((b) => {
      const on = b.dataset.view === view;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    el.viewGrid.hidden = isFocus;
    el.viewFocus.hidden = !isFocus;

    if (isFocus) {
      if (typeof opts.block === 'number') ui.block = opts.block;
      renderChips();
      renderFocus();
      renderGoal();
      animateFocus(opts.origin);
    } else {
      animateGrid();
    }
  }

  function animateFocus(origin) {
    if (!el.focusGrid.animate) return;
    const p = POS[typeof origin === 'number' ? origin : ui.block] || [1, 1];
    el.focusGrid.style.transformOrigin = `${((p[1] + 0.5) / 3) * 100}% ${((p[0] + 0.5) / 3) * 100}%`;
    el.focusGrid.animate(
      [{ transform: 'scale(.62)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
      { duration: 320, easing: 'cubic-bezier(.2,.85,.3,1)' }
    );
  }

  function animateGrid() {
    const card = $('.board-card', el.viewGrid);
    if (card && card.animate) {
      card.animate(
        [{ transform: 'scale(.965)', opacity: .4 }, { transform: 'scale(1)', opacity: 1 }],
        { duration: 280, easing: 'cubic-bezier(.2,.85,.3,1)' }
      );
    }
  }

  /* ---------------- events ---------------- */
  function bind() {
    /* 전체 보드: 중심 목표는 바로 편집, 테마·실천 칸은 3×3으로 확대 */
    el.board.addEventListener('click', (e) => {
      const cell = e.target.closest('.cell');
      if (!cell) return;
      const kind = cell.dataset.kind;
      if (kind === 'root') { openEditor({ kind: 'root' }); return; }
      const bi = Number(cell.dataset.block);
      setView('focus', { block: bi, origin: bi });
      if (kind === 'task') {
        const idx = Number(cell.dataset.idx);
        const target = el.focusGrid.querySelector(`.cell[data-kind="task"][data-idx="${idx}"]`);
        if (target && target.animate) {
          target.animate(
            [{ boxShadow: `0 0 0 0 ${accentRgba(.34)}` }, { boxShadow: `0 0 0 7px ${accentRgba(0)}` }],
            { duration: 760, easing: 'ease-out' }
          );
        }
      }
    });

    /* 집중 편집: 체크는 바로 토글, 나머지는 편집 시트 */
    el.focusGrid.addEventListener('click', (e) => {
      const chk = e.target.closest('.cell-chk');
      const cell = e.target.closest('.cell');
      if (!cell) return;
      const kind = cell.dataset.kind;
      const bi = Number(cell.dataset.block);
      const idx = cell.dataset.idx === undefined ? null : Number(cell.dataset.idx);
      if (chk) {
        const data = idx === null ? state.board.blocks[bi] : state.board.blocks[bi].cells[idx];
        data.d = !data.d;
        save(true);
        cell.classList.toggle('is-done', data.d);
        renderProgress();
        renderBoard();
        renderChips();
        renderFocus();
        renderGoal();
        return;
      }
      openEditor({ kind, block: bi, idx });
    });

    el.chips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-block]');
      if (!chip) return;
      const bi = Number(chip.dataset.block);
      if (bi === ui.block) return;
      ui.block = bi;
      renderChips();
      renderFocus();
      renderGoal();
      animateFocus(bi);
    });

    $$('.seg-btn', el.seg).forEach((b) => {
      b.addEventListener('click', () => setView(b.dataset.view));
    });

    $('#btnFocusBack').addEventListener('click', () => setView('grid'));
    $('#btnGoalEdit').addEventListener('click', () => openEditor({ kind: 'root' }));
    $('#btnSettings').addEventListener('click', openSettings);
    $('#btnTemplate').addEventListener('click', openTemplates);
    $('#btnExport').addEventListener('click', openExport);

    el.importFile.addEventListener('change', () => {
      importJson(el.importFile.files && el.importFile.files[0]);
      el.importFile.value = '';
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    load();
    applyTheme();
    renderAll();
    bind();
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* 테스트 자동화에서 쓰는 최소 핸들 (읽기 전용) */
  window.ChaerryMandalart = {
    version: VERSION,
    getState: () => JSON.parse(JSON.stringify(state)),
    getProgress: progressNow,
    makeExport: (fmt) => makeExport(fmt === 'feed' ? 'feed' : 'story')
  };
})();
