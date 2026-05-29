const eventsEl = document.querySelector('#events');
const template = document.querySelector('#event-template');
const metaEl = document.querySelector('#meta');
const searchInput = document.querySelector('#search');
const boroughSelect = document.querySelector('#borough');
const priceSelect = document.querySelector('#price');

let events = [];

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
}

function seededIndex(seed, max) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % max;
}

function getDailySelection(pool, count = 24) {
  const dateSeed = new Date().toISOString().slice(0, 10);
  const selected = [];
  const used = new Set();

  while (selected.length < Math.min(count, pool.length)) {
    const salt = `${dateSeed}-${selected.length}`;
    const idx = seededIndex(salt, pool.length);
    if (!used.has(idx)) {
      used.add(idx);
      selected.push(pool[idx]);
    } else {
      const fallback = [...pool.keys()].find((i) => !used.has(i));
      if (fallback === undefined) break;
      used.add(fallback);
      selected.push(pool[fallback]);
    }
  }

  return selected;
}

function render(list) {
  eventsEl.innerHTML = '';

  if (!list.length) {
    eventsEl.innerHTML = '<p>No matching events. Try a wider search.</p>';
    return;
  }

  list.forEach((event) => {
    const node = template.content.cloneNode(true);
    node.querySelector('h2').textContent = event.title;
    node.querySelector('.desc').textContent = event.description;
    node.querySelector('.source').textContent = `${event.source} • ${formatDate(event.date)}`;
    const link = node.querySelector('a');
    link.href = event.url;

    const badges = node.querySelector('.badges');
    [event.borough, event.price, ...event.tags.slice(0, 2)].forEach((badge) => {
      const el = document.createElement('span');
      el.textContent = badge;
      badges.appendChild(el);
    });

    eventsEl.appendChild(node);
  });
}

function applyFilters() {
  const q = searchInput.value.toLowerCase().trim();
  const borough = boroughSelect.value;
  const price = priceSelect.value;

  const filtered = events.filter((event) => {
    const text = `${event.title} ${event.description} ${event.tags.join(' ')} ${event.borough}`.toLowerCase();
    const qMatch = !q || text.includes(q);
    const bMatch = borough === 'all' || event.borough === borough;
    const pMatch = price === 'all' || event.price === price;
    return qMatch && bMatch && pMatch;
  });

  render(filtered);
  metaEl.textContent = `Showing ${filtered.length} of ${events.length} picks for today.`;
}

async function init() {
  metaEl.textContent = 'Loading fresh NYC picks...';
  const res = await fetch('seed-events.json');
  const pool = await res.json();
  events = getDailySelection(pool);
  metaEl.textContent = `Updated daily • ${events.length} picks curated from NYC sources.`;
  applyFilters();
}

[searchInput, boroughSelect, priceSelect].forEach((el) => el.addEventListener('input', applyFilters));

init();
