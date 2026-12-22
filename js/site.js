// Colorithm site: feeling picker and filters. Content lives in the HTML; this only shows and hides it.
{
  // A row of chips that shows the items whose data-k matches the pressed chip ("all" shows everything).
  function setup(group) {
    const chips = [...group.querySelectorAll('.chip')];
    const items = [...document.querySelectorAll(group.dataset.target)];
    const count = group.dataset.count ? document.querySelector(group.dataset.count) : null;
    function show(k) {
      chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.k === k ? 'true' : 'false'));
      let n = 0;
      items.forEach(it => {
        const on = k === 'all' || it.dataset.k.split(' ').includes(k);
        it.hidden = !on;
        if (on) n++;
      });
      if (count) count.textContent = n + (n === 1 ? ' free printable' : ' free printables');
    }
    chips.forEach(c => c.addEventListener('click', () => show(c.dataset.k)));
    const start = chips.find(c => c.getAttribute('aria-pressed') === 'true') || chips[0];
    show(start.dataset.k);
  }
  document.querySelectorAll('[data-filter]').forEach(setup);

  // Close the phone menu after a link is chosen.
  document.querySelectorAll('.burger a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false));

  // Old Google Sites link to Kindness Bingo (QR codes, pins, auto-messages): keep it working.
  if (location.hash === '#h.z738vmc1gobw') {
    const t = document.getElementById('h.z738vmc1gobw');
    if (t) setTimeout(() => t.scrollIntoView(), 50);
  }

  // Count clicks on printables, book shops and email sign-ups (GoatCounter: no cookies, no personal data).
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || !window.goatcounter || !window.goatcounter.count) return;
    const u = new URL(a.href, location.href);
    const file = u.pathname.startsWith('/files/');
    if (!/^https?:$/.test(u.protocol) || (u.host === location.host && !file)) return;
    const kind = file || /drive\.google/.test(u.host) ? 'print' : /kit\.com$/.test(u.host) ? 'signup' : /amazon|bookshop|play\.google/.test(u.host) ? 'shop' : 'link';
    const box = a.closest('article, section, .card');
    const head = a.querySelector('h2, h3') || (box && box.querySelector('h2, h3'));
    const name = [head && head.textContent, kind === 'shop' && u.host.replace(/^www\./, ''), !head && a.textContent].filter(Boolean).join(' ').trim().replace(/\s+/g, ' ');
    window.goatcounter.count({ path: (kind + ': ' + name).slice(0, 120), title: name.slice(0, 120), event: true });
  }, true);
}
