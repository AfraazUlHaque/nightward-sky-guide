// Space news, facts and agency history. Live headlines come from the free Spaceflight News API.
import { NEWS, NEWS_DATE, FACTS, AGENCY_HISTORY } from './data.js';

const API = 'https://api.spaceflightnewsapi.net/v4/articles/?limit=6';

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

// Text from the network is only ever set with textContent, and only https links are kept.
function card(source, when, title, summary, url, isNew) {
  const box = el('article', '', 'card'), heading = el('h3'), link = el('a', title);
  if (/^https:\/\//.test(url)) { link.href = url; link.target = '_blank'; link.rel = 'noopener'; }
  heading.append(link);
  box.append(el('small', `${isNew ? 'NEW · ' : ''}${source} · ${when}`), heading, el('p', summary));
  return box;
}

const store = {
  get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked */ } }
};
// Articles published after the previous visit get a NEW label.
const lastVisit = store.get('nw-visit');
store.set('nw-visit', Date.now());

// Launch Library limits anonymous requests, so results are reused for 30 minutes.
async function loadLaunches() {
  const grid = document.getElementById('launches'), status = document.getElementById('launchstatus');
  try {
    let cache = store.get('nw-launches');
    if (!cache || Date.now() - cache.at > 18e5) {
      const response = await fetch('https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=6&hide_recent_previous=true', { signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error(response.status);
      cache = { at: Date.now(), list: (await response.json()).results.map(l => [l.name, l.net, l.launch_service_provider?.name || '']) };
      store.set('nw-launches', cache);
    }
    const upcoming = cache.list.filter(l => new Date(l[1]) > Date.now());
    grid.replaceChildren(...upcoming.map(([name, net, provider]) => {
      const box = el('div', '', 'card'), count = el('p', '', 'count');
      count.dataset.net = net;
      box.append(el('small', provider), el('h3', name), el('p', new Date(net).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })), count);
      return box;
    }));
    status.textContent = 'From Launch Library 2. Times are yours, and launches often move.';
    tick();
  } catch {
    status.textContent = 'Launch times could not load here. They work when the site runs on its own server or GitHub Pages.';
  }
}

function tick() {
  document.querySelectorAll('.count').forEach(p => {
    const s = Math.max(0, Math.floor((new Date(p.dataset.net) - Date.now()) / 1000));
    p.textContent = s ? `T−${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s` : 'Launch time reached';
  });
}

async function loadLive() {
  const grid = document.getElementById('live'), status = document.getElementById('livestatus');
  try {
    const response = await fetch(API, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(response.status);
    const { results } = await response.json();
    grid.replaceChildren(...results.map(a => card(a.news_site, new Date(a.published_at).toLocaleDateString('en-GB'),
      a.title, a.summary.slice(0, 180), a.url, lastVisit && new Date(a.published_at) > lastVisit)));
    status.textContent = `Updated at ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} from Spaceflight News API. Refreshes every 10 minutes.`;
  } catch {
    status.textContent = 'Live headlines could not load here. They work when the site runs on its own server or GitHub Pages.';
  }
}

export function initNews() {
  document.getElementById('newsdate').textContent = `Selected highlights, checked on ${NEWS_DATE}.`;
  document.getElementById('news').append(...NEWS.map(n => card(...n)));
  document.getElementById('facts').append(...FACTS.map(([title, text]) => {
    const box = el('div', '', 'card');
    box.append(el('h3', title), el('p', text));
    return box;
  }));
  document.getElementById('agencies').append(...AGENCY_HISTORY.map(([name, items]) => {
    const column = el('div'), list = el('dl');
    items.forEach(([year, text]) => list.append(el('dt', year), el('dd', text)));
    column.append(el('h3', name), list);
    return column;
  }));
  loadLive();
  loadLaunches();
  setInterval(tick, 1000);
  setInterval(() => { if (!document.hidden) { loadLive(); loadLaunches(); } }, 6e5);
}
