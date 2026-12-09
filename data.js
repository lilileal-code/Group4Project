// data.js — the BingeBound simulated data layer.
//
// Watchlist reads and writes use browser storage. Demo titles are fetched
// from a separate JSON file and are never added to the personal watchlist.

const APP_ID = 'bingebound';
const TITLES_KEY = `${APP_ID}:titles`;
const DEMO_LABEL = 'Sample titles. Not your personal list.';

const TYPES = ['Movie', 'Series'];
const ORIGINS = ['U.S.', 'International'];
const STATUSES = ['Plan to Watch', 'Watching', 'Completed', 'Dropped', 'On Hold'];

// GET /v1/demo/titles
export async function getDemoTitles() {
  const response = await fetch(new URL('./data/demo-titles.json', import.meta.url));
  if (!response.ok) {
    throw new Error('Could not load sample titles.');
  }

  return {
    is_demo: true,
    label: DEMO_LABEL,
    items: await response.json(),
  };
}

function loadTitles() {
  const saved = localStorage.getItem(TITLES_KEY);
  if (!saved) {
    return [];
  }

  try {
    const titles = JSON.parse(saved);
    return Array.isArray(titles) ? titles : [];
  } catch (error) {
    return [];
  }
}

function saveTitles(titles) {
  localStorage.setItem(TITLES_KEY, JSON.stringify(titles));
}

function createId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  return `title-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function validateTitleFields(fields) {
  const title = typeof fields.title === 'string' ? fields.title.trim() : '';
  if (!title) {
    throw new Error('Type a title to save it.');
  }
  if (fields.type !== undefined && !TYPES.includes(fields.type)) {
    throw new Error('Invalid title type.');
  }
  if (fields.origin !== undefined && !ORIGINS.includes(fields.origin)) {
    throw new Error('Invalid title origin.');
  }
  if (fields.status !== undefined && !STATUSES.includes(fields.status)) {
    throw new Error('Invalid title status.');
  }
  if (fields.rating !== undefined && fields.rating !== null &&
      (!Number.isInteger(fields.rating) || fields.rating < 0 || fields.rating > 10)) {
    throw new Error('Rating must be from 0 to 10.');
  }
  return title;
}

// GET /v1/titles
export async function getTitles(options = {}) {
  let titles = loadTitles();

  if (options.status !== undefined) {
    if (!STATUSES.includes(options.status)) {
      throw new Error('Invalid title status.');
    }
    titles = titles.filter((title) => title.status === options.status);
  }
  if (options.type !== undefined) {
    if (!TYPES.includes(options.type)) {
      throw new Error('Invalid title type.');
    }
    titles = titles.filter((title) => title.type === options.type);
  }
  if (options.origin !== undefined) {
    if (!ORIGINS.includes(options.origin)) {
      throw new Error('Invalid title origin.');
    }
    titles = titles.filter((title) => title.origin === options.origin);
  }
  if (typeof options.search === 'string' && options.search.trim()) {
    const search = options.search.trim().toLowerCase();
    titles = titles.filter((title) => title.title.toLowerCase().includes(search));
  }

  return [...titles].sort((a, b) => b.created_at.localeCompare(a.created_at));
}

// GET /v1/titles/{id}
export async function getTitle(id) {
  return loadTitles().find((title) => title.id === id) || null;
}

// POST /v1/titles
export async function createTitle(fields) {
  const title = validateTitleFields(fields);

  if (!TYPES.includes(fields.type)) {
    throw new Error('Invalid title type.');
  }
  if (!ORIGINS.includes(fields.origin)) {
    throw new Error('Invalid title origin.');
  }

  const saved = loadTitles();
  const created = {
    id: createId(),
    title,
    type: fields.type,
    origin: fields.origin,
    status: fields.status || 'Plan to Watch',
    created_at: new Date().toISOString(),
  };

  if (fields.note !== undefined) created.note = fields.note;
  if (fields.rating !== undefined) created.rating = fields.rating;
  if (fields.episode_current !== undefined) created.episode_current = fields.episode_current;
  if (fields.episode_total !== undefined) created.episode_total = fields.episode_total;

  saved.push(created);
  saveTitles(saved);
  return created;
}

// PATCH /v1/titles/{id}
export async function updateTitle(id, fields) {
  if (fields.status !== undefined && !STATUSES.includes(fields.status)) {
    throw new Error('Invalid title status.');
  }
  if (fields.rating !== undefined && fields.rating !== null &&
      (!Number.isInteger(fields.rating) || fields.rating < 0 || fields.rating > 10)) {
    throw new Error('Rating must be from 0 to 10.');
  }

  const titles = loadTitles();
  const index = titles.findIndex((title) => title.id === id);
  if (index === -1) {
    return null;
  }

  const allowedFields = ['status', 'note', 'rating', 'episode_current', 'episode_total'];
  const changes = Object.fromEntries(
    Object.entries(fields).filter(([field]) => allowedFields.includes(field)),
  );
  titles[index] = { ...titles[index], ...changes };
  saveTitles(titles);
  return titles[index];
}

// DELETE /v1/titles/{id}
export async function deleteTitle(id) {
  const titles = loadTitles();
  const index = titles.findIndex((title) => title.id === id);
  if (index === -1) {
    return false;
  }

  titles.splice(index, 1);
  saveTitles(titles);
  return true;
}

// Clear saved watchlist changes.
export function resetData() {
  Object.keys(localStorage)
    .filter((key) => key.startsWith(`${APP_ID}:`))
    .forEach((key) => localStorage.removeItem(key));
}
