/*
 * My Learning block (Edge Delivery Services)
 * Shows the signed-in learner's Adobe Learning Manager (ALM) course enrollments.
 *
 * Calls the ALM Learner API v2 directly from the browser:
 *   GET {apiBase}/user
 *   GET {apiBase}/learningObjects?filter.learnerState=enrolled,started,completed&include=enrollment
 *
 * The per-user /users/{id}/enrollments endpoint is not used: ALM rejects it for
 * a learner-scope token ("Approved scopes doesn't have permission").
 *
 * With no learner token the block renders sample data, so the page looks
 * complete before the integration is connected.
 *
 * SECURITY: never put an access token, client secret or refresh token in this
 * file, in the page content, or anywhere in the repository.
 */
import { readBlockConfig } from '../../scripts/aem.js';

const TOKEN_KEY = 'alm_access_token';
const DEFAULTS = {
  title: 'My Learning',
  'api-base': 'https://learningmanager.adobe.com/primeapi/v2',
  limit: '6',
  // ALM learning object types to list, comma separated
  'lo-types': 'course,learningProgram',
  // {id} is replaced with the numeric id, e.g. course:123 -> 123
  'course-link': '',
  'sign-in-link': '',
  'catalog-link': '/education',
  locale: 'en-US',
};

const SAMPLE = {
  name: 'Sample Member',
  items: [
    {
      id: 'course:1', title: 'Load-Bearing Crust Fundamentals', state: 'STARTED', progress: 60, durationSeconds: 14400, format: 'Self Paced',
    },
    {
      id: 'course:2', title: 'Layer Sequencing and Assembly Order', state: 'ENROLLED', progress: 0, durationSeconds: 10800, format: 'Self Paced',
    },
    {
      id: 'course:3', title: 'Ethics for the Practicing Engineer', state: 'COMPLETED', progress: 100, durationSeconds: 3600, format: 'Self Paced',
    },
  ],
};

/**
 * Returns the learner's ALM access token, or null.
 * REPLACE THIS with your real sign-in integration. For a demo it accepts:
 *   1. a token already in sessionStorage, or
 *   2. a one-time #alm_token=... fragment on the URL, which is moved into
 *      sessionStorage and removed from the address bar.
 */
export function getAccessToken() {
  try {
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const fromHash = hash.get('alm_token');
    if (fromHash) {
      window.sessionStorage.setItem(TOKEN_KEY, fromHash);
      hash.delete('alm_token');
      const rest = hash.toString();
      window.history.replaceState(null, '', window.location.pathname + window.location.search + (rest ? `#${rest}` : ''));
    }
    return window.sessionStorage.getItem(TOKEN_KEY);
  } catch (e) {
    return null;
  }
}

async function almGet(apiBase, path, token) {
  const resp = await fetch(`${apiBase}${path}`, {
    headers: {
      Accept: 'application/vnd.api+json',
      Authorization: `oauth ${token}`,
    },
  });
  if (!resp.ok) {
    const err = new Error(`ALM request failed: ${resp.status} on ${path.split('?')[0]}`);
    err.status = resp.status;
    throw err;
  }
  return resp.json();
}

function pickLocalized(metadata, locale) {
  if (!Array.isArray(metadata) || !metadata.length) return {};
  return metadata.find((m) => m.locale === locale)
    || metadata.find((m) => (m.locale || '').startsWith(locale.split('-')[0]))
    || metadata[0];
}

const STATE_ORDER = { STARTED: 0, ENROLLED: 1, COMPLETED: 2 };

/**
 * Maps a JSON:API learningObjects response (with include=enrollment) to the
 * items the block renders. Exported so it can be unit tested without a browser.
 */
export function mapLearningObjects(payload, locale = 'en-US') {
  const included = new Map((payload.included || []).map((r) => [`${r.type}:${r.id}`, r]));
  const items = (payload.data || []).map((lo) => {
    const la = lo.attributes || {};
    const enrRef = lo.relationships && lo.relationships.enrollment
      && lo.relationships.enrollment.data;
    const enr = enrRef ? included.get(`${enrRef.type}:${enrRef.id}`) : null;
    const ea = (enr && enr.attributes) || {};
    const meta = pickLocalized(la.localizedMetadata, locale);
    const progress = Number.isFinite(ea.progressPercent) ? Math.round(ea.progressPercent) : 0;
    return {
      id: lo.id,
      title: meta.name || lo.id || 'Untitled course',
      state: ea.state || 'ENROLLED',
      progress: Math.max(0, Math.min(100, progress)),
      durationSeconds: Number.isFinite(la.duration) ? la.duration : null,
      format: la.loFormat || '',
      imageUrl: la.imageUrl || '',
    };
  });
  // In progress first, then not started, then completed
  const rank = (i) => (i.state in STATE_ORDER ? STATE_ORDER[i.state] : 3);
  return items.sort((a, b) => rank(a) - rank(b));
}

async function loadFromAlm(cfg, token) {
  const user = await almGet(cfg['api-base'], '/user', token);
  const name = (user.data && user.data.attributes && user.data.attributes.name) || '';
  const limit = Math.max(1, Math.min(10, parseInt(cfg.limit, 10) || 6));
  const loTypes = String(cfg['lo-types']).split(',')
    .map((t) => t.replace(/[^A-Za-z]/g, '')).filter(Boolean).join(',') || 'course';
  const query = `?page[limit]=${limit}&filter.loTypes=${loTypes}`
    + '&filter.learnerState=enrolled,started,completed&include=enrollment';
  const los = await almGet(cfg['api-base'], `/learningObjects${query}`, token);
  return { name, items: mapLearningObjects(los, cfg.locale) };
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function formatDuration(seconds) {
  if (!seconds) return '';
  const hours = seconds / 3600;
  if (hours >= 1) return `${Number.isInteger(hours) ? hours : hours.toFixed(1)} hr`;
  return `${Math.round(seconds / 60)} min`;
}

const STATE_LABEL = { ENROLLED: 'Not started', STARTED: 'In progress', COMPLETED: 'Completed' };
const STATE_ACTION = { ENROLLED: 'Start', STARTED: 'Continue', COMPLETED: 'Review' };

function courseHref(cfg, id) {
  if (!cfg['course-link']) return '';
  // DA may turn the config value into a link, which URL-encodes the braces
  const template = cfg['course-link'].replace(/%7Bid%7D/i, '{id}');
  return template.replace('{id}', encodeURIComponent(String(id).replace(/^[A-Za-z]+:/, '')));
}

function renderItem(cfg, item) {
  const li = el('li', `my-learning-item my-learning-${item.state.toLowerCase()}`);
  const body = el('div', 'my-learning-item-body');
  body.append(el('h3', 'my-learning-item-title', item.title));
  const meta = [STATE_LABEL[item.state] || item.state, formatDuration(item.durationSeconds)].filter(Boolean).join(' · ');
  body.append(el('p', 'my-learning-item-meta', meta));

  const bar = el('div', 'my-learning-progress');
  bar.setAttribute('role', 'progressbar');
  bar.setAttribute('aria-valuemin', '0');
  bar.setAttribute('aria-valuemax', '100');
  bar.setAttribute('aria-valuenow', String(item.progress));
  bar.setAttribute('aria-label', `${item.title}: ${item.progress}% complete`);
  const fill = el('span', 'my-learning-progress-fill');
  fill.style.width = `${item.progress}%`;
  bar.append(fill);
  body.append(bar);
  li.append(body);

  const href = courseHref(cfg, item.id);
  if (href) {
    const a = el('a', 'button my-learning-action', STATE_ACTION[item.state] || 'Open');
    a.href = href;
    a.setAttribute('aria-label', `${STATE_ACTION[item.state] || 'Open'}: ${item.title}`);
    li.append(a);
  }
  return li;
}

function render(block, cfg, data, mode) {
  block.textContent = '';
  const header = el('div', 'my-learning-header');
  header.append(el('h2', 'my-learning-title', cfg.title));
  if (data.name) header.append(el('p', 'my-learning-greeting', `Welcome back, ${data.name}.`));
  block.append(header);

  if (mode !== 'live') {
    const note = el('p', 'my-learning-note');
    note.textContent = mode === 'error'
      ? 'We could not load your courses right now. Showing sample courses instead.'
      : 'Sample courses shown. Sign in to see your own.';
    if (cfg['sign-in-link'] && mode !== 'error') {
      const a = el('a', 'my-learning-signin', ' Sign in');
      a.href = cfg['sign-in-link'];
      note.append(a);
    }
    block.append(note);
  }

  const inProgress = data.items.filter((i) => i.state === 'STARTED').length;
  const completed = data.items.filter((i) => i.state === 'COMPLETED').length;
  const summary = el('dl', 'my-learning-summary');
  [['Enrolled', data.items.length], ['In progress', inProgress], ['Completed', completed]].forEach(([label, value]) => {
    const wrap = el('div');
    wrap.append(el('dt', null, label), el('dd', null, String(value)));
    summary.append(wrap);
  });
  block.append(summary);

  if (!data.items.length) {
    const empty = el('p', 'my-learning-empty', 'You are not enrolled in any courses yet. ');
    if (cfg['catalog-link']) {
      const a = el('a', null, 'Browse the catalog');
      a.href = cfg['catalog-link'];
      empty.append(a);
    }
    block.append(empty);
    return;
  }
  const list = el('ul', 'my-learning-list');
  data.items.forEach((item) => list.append(renderItem(cfg, item)));
  block.append(list);
}

export default async function decorate(block) {
  const cfg = { ...DEFAULTS, ...readBlockConfig(block) };
  cfg['api-base'] = String(cfg['api-base']).replace(/\/$/, '');
  const token = getAccessToken();

  if (!token) {
    render(block, cfg, SAMPLE, 'sample');
    return;
  }
  block.textContent = '';
  block.append(el('p', 'my-learning-loading', 'Loading your courses…'));
  try {
    render(block, cfg, await loadFromAlm(cfg, token), 'live');
  } catch (e) {
    if (e.status === 401 || e.status === 403) {
      try {
        window.sessionStorage.removeItem(TOKEN_KEY);
      } catch (ignore) { /* storage unavailable */ }
      // eslint-disable-next-line no-console
      console.warn(`my-learning: ${e.message}; token cleared, showing sample data`);
      render(block, cfg, SAMPLE, 'sample');
    } else {
      // eslint-disable-next-line no-console
      console.error('my-learning:', e);
      render(block, cfg, SAMPLE, 'error');
    }
  }
}
