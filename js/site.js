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
}
