(() => {
  const $ = (s) => document.querySelector(s);
  const shelf = $('#shelf'), filters = $('#filters'), empty = $('#empty');
  const player = $('#player'), frame = $('#frame');
  const palette = ['#ff5a36', '#d4f25a', '#7fc8ff', '#f4ead8', '#ffb347'];
  let games = [], current = '全部';

  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function renderFilters() {
    const counts = games.reduce((m, g) => (m[g.genre] = (m[g.genre] || 0) + 1, m), {});
    const genres = ['全部', ...Object.keys(counts).sort((a, b) => counts[b] - counts[a])];
    filters.innerHTML = genres.map((g) =>
      `<button class="chip" data-g="${esc(g)}" aria-pressed="${g === current}">${esc(g)}<sup>${g === '全部' ? games.length : counts[g]}</sup></button>`
    ).join('');
  }

  function renderShelf() {
    const list = current === '全部' ? games : games.filter((g) => g.genre === current);
    empty.hidden = list.length > 0;
    shelf.innerHTML = list.map((g, i) => {
      const n = String(games.indexOf(g) + 1).padStart(2, '0');
      const color = palette[games.indexOf(g) % palette.length];
      const cover = g.cover
        ? `<img src="${esc(g.cover)}" alt="" loading="lazy" onerror="this.remove()">`
        : '';
      return `<li class="card" tabindex="0" data-slug="${esc(g.slug)}" style="animation-delay:${Math.min(i, 12) * 45}ms">
        <div class="cover" style="background:${color}">
          <div class="cover-fallback">${esc((g.titleZh || g.title || '?').slice(0, 1))}</div>
          ${cover}
          <span class="no">No.${n}</span>
          ${g.status === 'demo' ? '<span class="badge demo">体验</span>' : ''}
          <span class="play" aria-hidden="true"></span>
        </div>
        <div class="info">
          <div class="name"><b>${esc(g.titleZh || g.title)}</b><i>${esc(g.title)}</i></div>
          <p class="blurb">${esc(g.blurb)}</p>
          <div class="meta"><span>${esc(g.genre)}</span>${g.orientation === 'portrait' ? '<span>竖屏</span>' : g.orientation === 'landscape' ? '<span>横屏</span>' : ''}</div>
        </div>
      </li>`;
    }).join('');
  }

  function open(slug) {
    const g = games.find((x) => x.slug === slug);
    if (!g) return;
    const url = `games/${g.slug}/`;
    if (matchMedia('(max-width: 560px)').matches) { location.href = url; return; }
    $('#playerTitle').innerHTML = `${esc(g.titleZh || g.title)}<small>${esc(g.controls || '')}</small>`;
    $('#popBtn').href = url;
    player.classList.toggle('portrait', g.orientation === 'portrait');
    frame.src = url;
    player.showModal();
    history.pushState({ slug }, '', `#${g.slug}`);
  }
  function close() {
    if (!player.open) return;
    frame.src = 'about:blank';
    player.close();
  }

  filters.addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    current = b.dataset.g; renderFilters(); renderShelf();
  });
  shelf.addEventListener('click', (e) => { const c = e.target.closest('.card'); if (c) open(c.dataset.slug); });
  shelf.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { const c = e.target.closest('.card'); if (c) { e.preventDefault(); open(c.dataset.slug); } }
  });
  $('#closeBtn').addEventListener('click', () => history.length > 1 && location.hash ? history.back() : close());
  player.addEventListener('cancel', (e) => { e.preventDefault(); history.back(); });
  addEventListener('popstate', () => { if (!location.hash) close(); else open(location.hash.slice(1)); });

  fetch('games.json').then((r) => r.json()).then((data) => {
    games = data;
    $('#count').textContent = `${games.length} 台机器`;
    renderFilters(); renderShelf();
    if (location.hash) open(location.hash.slice(1));
  }).catch(() => { empty.hidden = false; empty.textContent = '游戏列表加载失败，请通过网页服务器打开。'; });
})();
