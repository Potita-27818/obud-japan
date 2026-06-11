/* ============================================================
   obud Japan — main.js
   ============================================================ */

/* ── Hero Carousel ─────────────────────────────────────────── */
(function () {
  const track = document.querySelector('.hero__track');
  const dots  = document.querySelectorAll('.hero__dot');
  if (!track || !dots.length) return;

  const total = dots.length;
  let current = 0;
  let timer;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function next() { goTo(current + 1); }

  dots.forEach((d, i) => d.addEventListener('click', () => {
    clearInterval(timer);
    goTo(i);
    timer = setInterval(next, 4000);
  }));

  goTo(0);
  timer = setInterval(next, 4000);
})();

/* ── Region Filter Tabs ────────────────────────────────────── */
document.querySelectorAll('.region-tabs').forEach(tabsEl => {
  const tabs  = tabsEl.querySelectorAll('.region-tab');
  const cards = tabsEl.closest('.section').querySelectorAll('.region-cards');

  function activate(index) {
    tabs.forEach((t, i)  => t.classList.toggle('active', i === index));
    cards.forEach((c, i) => c.classList.toggle('active', i === index));
  }

  tabs.forEach((tab, i) => tab.addEventListener('click', () => activate(i)));
  activate(0);
});

/* ── Reviews Slider ───────────────────────────────────────── */
(function () {
  const track = document.querySelector('.reviews-track');
  const pager = document.querySelector('.reviews-pager');
  if (!track) return;

  const cards = track.querySelectorAll('.review-card');
  const total = cards.length;
  let current = 0;

  function update() {
    /* Each card is 100% of the wrapper width */
    const cardW = track.parentElement.offsetWidth;
    track.style.transform = `translateX(-${current * (cardW + 12)}px)`;
    if (pager) pager.textContent = `${current + 1} / ${total}`;
  }

  /* Swipe support */
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (dx < -40 && current < total - 1) { current++; update(); }
    if (dx >  40 && current > 0)         { current--; update(); }
  });

  update();
})();

/* ── Bottom Nav active state ──────────────────────────────── */
document.querySelectorAll('.bottom-nav__item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.bottom-nav__item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});
