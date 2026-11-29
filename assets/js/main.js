// ---------- Mobile menu ----------

const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open);
  });
}

// ---------- Search page ----------
// search.json lists every post, page and FAQ entry. It is rebuilt by Jekyll
// each time the site changes, so there is nothing to maintain by hand.

const searchInput = document.getElementById('search-input');
if (searchInput) startSearch(searchInput);

async function startSearch(input) {
  const status = document.getElementById('search-status');
  const results = document.getElementById('search-results');

  let docs;
  try {
    const response = await fetch(input.dataset.index);
    docs = (await response.json()).filter(Boolean);
  } catch (error) {
    status.textContent = 'Search could not load. Refresh the page to try again.';
    return;
  }

  function update() {
    const query = input.value.trim();
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = findMatches(docs, words);

    results.replaceChildren(...matches.map((doc) => resultItem(doc, words)));
    if (!words.length) status.textContent = '';
    else if (!matches.length) status.textContent = `No results for “${query}”. Try a different word or check the spelling.`;
    else status.textContent = `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for “${query}”`;
  }

  input.addEventListener('input', update);
  input.value = new URLSearchParams(location.search).get('q') || '';
  update();
}

// A page matches when it contains every word. Matches in the title rank higher.
function findMatches(docs, words) {
  if (!words.length) return [];
  const scored = [];
  for (const doc of docs) {
    const title = doc.title.toLowerCase();
    const text = doc.text.toLowerCase();
    let score = 0;
    for (const word of words) {
      if (title.includes(word)) score += 3;
      else if (text.includes(word)) score += 1;
      else { score = 0; break; }
    }
    if (score) scored.push({ doc, score });
  }
  return scored.sort((a, b) => b.score - a.score).map((entry) => entry.doc);
}

function resultItem(doc, words) {
  const item = document.createElement('li');

  const link = document.createElement('a');
  link.href = doc.url;
  link.append(highlight(doc.title, words));

  const kind = document.createElement('p');
  kind.className = 'search-results__kind';
  kind.textContent = doc.kind;

  const snippet = document.createElement('p');
  snippet.className = 'search-results__snippet';
  snippet.append(highlight(excerptAround(doc.text, words), words));

  item.append(link, kind, snippet);
  return item;
}

// A short piece of the text around the first matching word.
function excerptAround(text, words) {
  const lower = text.toLowerCase();
  const positions = words.map((word) => lower.indexOf(word)).filter((i) => i >= 0);
  const start = Math.max(0, (positions.length ? Math.min(...positions) : 0) - 60);
  const end = Math.min(text.length, start + 180);
  return (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
}

// Wraps each matching word in <mark>, using text nodes so nothing is run as HTML.
function highlight(text, words) {
  const escaped = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'gi'));
  const fragment = document.createDocumentFragment();
  parts.forEach((part, i) => {
    if (i % 2 === 0) return fragment.append(part);
    const mark = document.createElement('mark');
    mark.textContent = part;
    fragment.append(mark);
  });
  return fragment;
}

// ---------- Grad unions page: filter the table as you type ----------

const US_STATES = ('al ak az ar ca co ct de dc fl ga hi id il in ia ks ky la me md ma mi mn ms mo mt ne nv nh nj nm ny nc nd oh ok or pa pr ri sc sd tn tx ut vt va wa wv wi wy').split(' ');

const unionFilter = document.getElementById('union-filter');
if (unionFilter) startUnionFilter(unionFilter);

function startUnionFilter(input) {
  const rows = [...document.querySelectorAll('#union-table tbody tr')];
  const status = document.getElementById('union-filter-status');
  const empty = document.getElementById('union-filter-empty');
  const texts = rows.map((row) => row.textContent.toLowerCase().replace(/\s+/g, ' '));
  const states = rows.map((row) => row.querySelector('[data-label="State"]').textContent.trim().toLowerCase());
  const stateCodes = new Set([...US_STATES, ...states]);

  // A two-letter state code like "MA" matches the State column only, so it does not
  // also find every school with "ma" somewhere in its name.
  const matches = (i, word) => (stateCodes.has(word) ? states[i] === word : texts[i].includes(word));

  function update() {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    rows.forEach((row, i) => {
      const match = words.every((word) => matches(i, word));
      row.hidden = !match;
      if (match) shown += 1;
    });
    status.textContent = words.length
      ? `${shown} of ${rows.length} unions`
      : `${rows.length} unions`;
    empty.hidden = shown > 0;
  }

  input.addEventListener('input', update);
  input.value = new URLSearchParams(location.search).get('q') || '';
  update();
}
