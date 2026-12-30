// "Best tonight" list with an altitude-over-the-night chart.
import { planNight, compass, altaz, siderealTime, daysSinceJ2000, moonPos, planets, zonedParts, MAG } from './astro.js';
import { DEEP } from './data.js';

const TARGETS = [
  { name: 'Moon', kind: 'moon' },
  ...Object.keys(MAG).map(name => ({ name, kind: 'planet' })),
  ...DEEP.map(([name, ra, dec]) => ({ name, kind: 'deep', pos: [ra, dec] }))
];
let lastKey = '', chosen = null;

const clock = (time, zone) => { const p = zonedParts(time, zone); return `${p.hour}:${p.minute}`; };

function chart(target, zone) {
  const n = target.track.length - 1 || 1;
  const points = target.track.map((p, i) => `${(40 + i / n * 540).toFixed(1)},${(160 - Math.max(0, p.alt) / 90 * 140).toFixed(1)}`).join(' ');
  const grid = [0, 30, 60, 90].map(a => `<line x1="40" x2="580" y1="${160 - a / 90 * 140}" y2="${160 - a / 90 * 140}"/><text x="4" y="${164 - a / 90 * 140}">${a}°</text>`).join('');
  return `<svg viewBox="0 0 600 190" role="img" aria-label="Height of ${target.name} through the night">${grid}
    <polyline points="${points}"/><text x="40" y="182">${clock(target.track[0].time, zone)}</text>
    <text x="580" y="182" text-anchor="end">${clock(target.track[n].time, zone)}</text></svg>`;
}

export function renderPlanner(isoDate, city) {
  const key = isoDate + city[0];
  if (key === lastKey) return;
  lastKey = key;
  const list = planNight(isoDate, city, TARGETS), zone = city[3];
  const ul = document.getElementById('plan'), box = document.getElementById('altchart');
  if (!list.length) { ul.innerHTML = '<li>No targets climb high enough in darkness on this night.</li>'; box.innerHTML = ''; return; }
  const show = name => {
    chosen = name;
    const t = list.find(x => x.name === name) || list[0];
    box.innerHTML = `<h3>${t.name} through the night</h3>${chart(t, zone)}`;
    ul.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.name === t.name));
  };
  ul.innerHTML = list.slice(0, 8).map(t => {
    const days = daysSinceJ2000(t.best.time);
    const pos = t.kind === 'planet' ? planets(days)[t.name] : t.kind === 'moon' ? moonPos(days) : t.pos;
    const { az } = altaz(pos, city[1], siderealTime(days, city[2]));
    return `<li><button data-name="${t.name}"><strong>${t.name}</strong><span>${clock(t.best.time, zone)}, ${Math.round(t.best.alt)}° up, ${compass(az)}</span><em>${t.score}/100</em></button></li>`;
  }).join('');
  ul.querySelectorAll('button').forEach(b => { b.onclick = () => show(b.dataset.name); });
  show(list.slice(0, 8).some(t => t.name === chosen) ? chosen : list[0].name);
}
