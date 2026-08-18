/**
 * news-search — 클라이언트 상태 머신
 *
 * F1(검색) · F4(정렬) · F5(좁히기)는 서로 다른 일입니다. (PRD §6)
 *   - search()    : 새 검색어로 서버에 요청       → 서버 호출 O
 *   - setSort()   : 같은 검색어, 다른 정렬로 재요청 → 서버 호출 O (다른 20건이 옵니다)
 *   - setRefine() : 이미 받아둔 배열에서 고름      → 서버 호출 X
 *
 * 렌더는 전부 createElement + textContent 로만 합니다.
 * 이 파일에는 innerHTML이 한 번도 등장하지 않습니다. (XSS 차단)
 */

(() => {
  'use strict';

  const PRESET_KEYWORDS = ['AI', '금리', '전세', '올림픽', '취업', '기후', '주식', '스타트업'];
  const REFINE_DEBOUNCE_MS = 200;
  const SKELETON_COUNT = 4;
  const CARD_STAGGER_MS = 20;
  const CARD_STAGGER_LIMIT = 8; // 9번째 카드부터는 지연 없음

  /** @type {{query:string, sort:'sim'|'date', items:object[], refine:string, status:string, errorMessage:string, total:number}} */
  const state = {
    query: '',
    sort: 'sim', // 기본값 = 정확도순 (PRD §F4)
    items: [],
    refine: '',
    status: 'idle', // idle | loading | success | empty | error
    errorMessage: '',
    total: 0,
  };

  let inflight = null; // AbortController — 진행 중인 요청 취소용
  let refineTimer = null;
  let animateCards = false; // 좁히기 리렌더에서는 진입 애니메이션을 끕니다

  const el = {
    brand: document.getElementById('brand-home'),
    hero: document.getElementById('hero'),
    form: document.getElementById('search-form'),
    input: document.getElementById('search-input'),
    clear: document.getElementById('search-clear'),
    chipRow: document.getElementById('chip-row'),
    toolbar: document.getElementById('toolbar'),
    count: document.getElementById('result-count'),
    sortGroup: document.getElementById('sort-group'),
    refine: document.getElementById('refine-input'),
    results: document.getElementById('results'),
  };

  // ── 조회 헬퍼 ───────────────────────────────────────────────────────────

  /** F5. 현재 화면의 배열을 제목+요약 기준으로 필터링 (대소문자 무시, 부분 일치) */
  function visibleItems() {
    const needle = state.refine.trim().toLowerCase();
    if (!needle) return state.items;
    return state.items.filter((item) =>
      `${item.title} ${item.summary}`.toLowerCase().includes(needle)
    );
  }

  /** 24시간 이내는 상대 표기, 그 외는 서버가 만든 한국식 절대 표기 (PRD §F3) */
  function displayTime(item) {
    if (!item.pubDateISO) return item.pubDateText || '';
    const diff = Date.now() - new Date(item.pubDateISO).getTime();
    if (diff < 0) return item.pubDateText;

    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return '방금 전';
    if (minutes < 60) return `${minutes}분 전`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}시간 전`;
    return item.pubDateText;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // ── 동작 ────────────────────────────────────────────────────────────────

  /** F1. 검색 — 서버에 새로 요청합니다. */
  async function search(query) {
    const trimmed = query.trim();
    if (!trimmed) {
      el.input.focus(); // 빈 입력은 요청하지 않습니다 (PRD §F1)
      return;
    }

    // 진행 중인 요청이 있으면 취소. 연속 입력 시 응답이 뒤섞이는 것을 막습니다.
    if (inflight) inflight.abort();
    const controller = new AbortController();
    inflight = controller;

    state.query = trimmed;
    state.refine = ''; // 검색 실행 시 좁히기 초기화 (PRD §F1)
    el.refine.value = '';
    state.status = 'loading';
    state.errorMessage = '';
    render();

    try {
      const url = `/api/news?q=${encodeURIComponent(trimmed)}&sort=${state.sort}`;
      const response = await fetch(url, { signal: controller.signal });
      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        state.status = 'error';
        state.errorMessage = payload.error || '일시적인 오류입니다. 다시 시도해주세요.';
      } else {
        state.items = payload.items ?? [];
        state.total = payload.total ?? 0;
        state.status = state.items.length ? 'success' : 'empty';
        animateCards = true;
      }
    } catch (error) {
      // 우리가 취소한 요청은 에러 화면을 띄우지 않습니다.
      // (안 그러면 빠르게 두 번 검색할 때 에러 패널이 번쩍입니다)
      if (error.name === 'AbortError') return;
      console.error('[news-search] 요청 실패:', error);
      state.status = 'error';
      state.errorMessage = '인터넷 연결을 확인해주세요.';
    } finally {
      if (inflight === controller) inflight = null;
    }

    render();
  }

  /** F4. 정렬 — 클라이언트 재정렬이 아니라 서버 재호출입니다. */
  function setSort(sort) {
    if (sort === state.sort || !state.query) return;
    state.sort = sort;
    search(state.query);
  }

  /** F5. 좁히기 — 서버를 다시 부르지 않습니다. */
  function setRefine(value) {
    clearTimeout(refineTimer);
    refineTimer = setTimeout(() => {
      state.refine = value;
      animateCards = false;
      render();
    }, REFINE_DEBOUNCE_MS);
  }

  /**
   * 헤더 로고 클릭 — 첫 진입과 똑같은 상태로 되돌립니다.
   * 페이지를 새로 고치지 않고 상태만 초기화하므로 즉시 전환됩니다.
   */
  function resetToIdle() {
    // 진행 중인 검색과 예약된 좁히기를 먼저 정리합니다.
    // (abort된 요청은 search()의 catch에서 조용히 빠져나가므로 이 상태를 덮어쓰지 않습니다)
    if (inflight) inflight.abort();
    inflight = null;
    clearTimeout(refineTimer);

    state.query = '';
    state.sort = 'sim'; // 정렬도 기본값으로
    state.items = [];
    state.refine = '';
    state.status = 'idle';
    state.errorMessage = '';
    state.total = 0;
    animateCards = false;

    el.input.value = '';
    el.refine.value = '';
    syncClearButton();
    render();

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  // ── 렌더 ────────────────────────────────────────────────────────────────

  function renderChips(container) {
    PRESET_KEYWORDS.forEach((keyword) => {
      const chip = element('button', 'keyword-chip', keyword);
      chip.type = 'button';
      chip.setAttribute('aria-pressed', String(keyword === state.query));
      chip.addEventListener('click', () => {
        el.input.value = keyword;
        syncClearButton();
        search(keyword);
      });
      container.appendChild(chip);
    });
  }

  function buildSkeletons() {
    const grid = element('div', 'card-grid');
    for (let i = 0; i < SKELETON_COUNT; i += 1) {
      const card = element('div', 'skeleton-card');
      card.appendChild(element('div', 'skeleton-card__block skeleton-card__block--title'));
      card.appendChild(element('div', 'skeleton-card__block skeleton-card__block--line'));
      card.appendChild(element('div', 'skeleton-card__block skeleton-card__block--line-short'));
      card.appendChild(element('div', 'skeleton-card__block skeleton-card__block--meta'));
      grid.appendChild(card);
    }
    return grid;
  }

  function buildCard(item, index) {
    const link = element('a', 'article-card');
    if (animateCards) {
      link.classList.add('article-card--enter');
      link.style.animationDelay = `${Math.min(index, CARD_STAGGER_LIMIT) * CARD_STAGGER_MS}ms`;
    }
    link.href = item.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    const main = element('div', 'article-card__main');
    const text = element('div', 'article-card__text');
    text.appendChild(element('h2', 'article-card__title', item.title));
    if (item.summary) text.appendChild(element('p', 'article-card__summary', item.summary));
    main.appendChild(text);

    // 대표 이미지는 있을 때만. 로드에 실패하면(핫링크 차단·404·mixed content)
    // 빈 자리를 남기지 않고 통째로 제거합니다.
    if (item.image) {
      const thumb = element('img', 'article-card__thumb');
      thumb.src = item.image;
      thumb.alt = '';
      thumb.loading = 'lazy';
      thumb.decoding = 'async';
      thumb.referrerPolicy = 'no-referrer';
      thumb.addEventListener('error', () => thumb.remove(), { once: true });
      main.appendChild(thumb);
    }

    link.appendChild(main);

    const meta = element('div', 'article-card__meta');
    const dateText = displayTime(item);
    meta.appendChild(
      element('span', 'article-card__origin', dateText ? `${item.source} · ${dateText}` : item.source)
    );
    meta.appendChild(element('span', 'article-card__link', '원문 보기 →'));
    link.appendChild(meta);

    const listItem = document.createElement('li');
    listItem.appendChild(link);
    return listItem;
  }

  function buildCardGrid(items) {
    const grid = element('ul', 'card-grid');
    items.forEach((item, index) => grid.appendChild(buildCard(item, index)));
    return grid;
  }

  function buildStatePanel(title, description, action) {
    const panel = element('section', 'state-panel');
    panel.appendChild(element('h2', 'state-panel__title', title));
    if (description) panel.appendChild(element('p', 'state-panel__desc', description));
    if (action) {
      const wrap = element('div', 'state-panel__action');
      wrap.appendChild(action);
      panel.appendChild(wrap);
    }
    return panel;
  }

  function renderToolbar() {
    const visible = state.status === 'loading' || state.status === 'success' || state.status === 'empty';
    el.toolbar.hidden = !visible;
    if (!visible) return;

    el.count.replaceChildren();
    const label = element('strong', null, `"${state.query}"`);
    el.count.appendChild(label);

    const total = state.items.length;
    const shown = visibleItems().length;
    let suffix;
    if (state.status === 'loading') suffix = ' 검색 중…';
    else if (state.refine.trim()) suffix = ` ${total}건 중 ${shown}건 표시`;
    else suffix = ` 검색결과 ${total}건`;
    el.count.appendChild(document.createTextNode(suffix));

    el.sortGroup.dataset.disabled = String(!state.query);
    el.sortGroup.querySelectorAll('.sort-segment').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.sort === state.sort));
    });
  }

  function renderResults() {
    el.results.replaceChildren();
    el.results.setAttribute('aria-busy', String(state.status === 'loading'));

    if (state.status === 'idle') {
      el.results.appendChild(
        buildStatePanel('검색어를 입력해보세요', '위의 인기 키워드를 눌러 바로 시작할 수도 있습니다.')
      );
      return;
    }

    if (state.status === 'loading') {
      el.results.appendChild(buildSkeletons());
      return;
    }

    if (state.status === 'error') {
      const retry = element('button', 'button-secondary-pill', '다시 시도');
      retry.type = 'button';
      retry.addEventListener('click', () => search(state.query));
      el.results.appendChild(buildStatePanel(state.errorMessage, null, retry));
      return;
    }

    if (state.status === 'empty') {
      const panel = buildStatePanel(
        `'${state.query}'에 대한 검색 결과가 없습니다`,
        '다른 키워드로 검색해보세요.'
      );
      const chips = element('div', 'chip-row');
      renderChips(chips);
      const wrap = element('div', 'state-panel__action');
      wrap.appendChild(chips);
      panel.appendChild(wrap);
      el.results.appendChild(panel);
      return;
    }

    // status === 'success'
    const items = visibleItems();
    if (!items.length) {
      // 전체 결과 없음과 구분되는 별도 문구 (PRD §F5)
      const clear = element('button', 'button-secondary-pill', '조건 지우기');
      clear.type = 'button';
      clear.addEventListener('click', () => {
        el.refine.value = '';
        state.refine = '';
        animateCards = false;
        render();
      });
      el.results.appendChild(
        buildStatePanel(`${state.items.length}건 중 조건에 맞는 기사가 없습니다`, null, clear)
      );
      return;
    }

    el.results.appendChild(buildCardGrid(items));
  }

  function render() {
    el.hero.classList.toggle('search-hero--compact', state.status !== 'idle');

    el.chipRow.replaceChildren();
    renderChips(el.chipRow);

    renderToolbar();
    renderResults();
  }

  // ── 이벤트 ──────────────────────────────────────────────────────────────

  function syncClearButton() {
    el.clear.hidden = el.input.value.length === 0;
  }

  el.brand.addEventListener('click', resetToIdle);

  el.form.addEventListener('submit', (event) => {
    event.preventDefault();
    search(el.input.value);
  });

  el.input.addEventListener('input', syncClearButton);

  el.clear.addEventListener('click', () => {
    el.input.value = '';
    syncClearButton();
    el.input.focus();
  });

  el.sortGroup.addEventListener('click', (event) => {
    const button = event.target.closest('.sort-segment');
    if (button) setSort(button.dataset.sort);
  });

  el.refine.addEventListener('input', (event) => setRefine(event.target.value));

  syncClearButton();
  render();
})();
