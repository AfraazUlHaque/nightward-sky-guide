// Pure astronomy functions. No DOM access, so they run in the browser and in Node tests.
export const R = Math.PI / 180;
const SYNODIC = 29.530588853;

export const daysSinceJ2000 = date => date / 864e5 + 2440587.5 - 2451545;
export const siderealTime = (days, lon) => ((280.46061837 + 360.98564736629 * days + lon) % 360 + 360) % 360;
export const compass = az => ['north','northeast','east','southeast','south','southwest','west','northwest'][Math.round(az / 45) % 8];

export function altaz([ra, dec], lat, lst) {
  const H = (lst - ra * 15) * R, d = dec * R, f = lat * R;
  const alt = Math.asin(Math.sin(d) * Math.sin(f) + Math.cos(d) * Math.cos(f) * Math.cos(H));
  const az = Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(f) - Math.cos(d) * Math.cos(H) * Math.sin(f));
  return { alt: alt / R, az: (az / R + 360) % 360 };
}

function eclipticToEquatorial(lon, lat) {
  const l = lon * R, b = lat * R, e = 23.439 * R;
  const ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
  const dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
  return [((ra / R + 360) % 360) / 15, dec / R];
}

export function sunPos(d) {
  const g = (357.528 + 0.9856003 * d) * R;
  return eclipticToEquatorial(280.46 + 0.9856474 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g), 0);
}

export function moonPos(d) {
  const M = (134.963 + 13.064993 * d) * R, F = (93.272 + 13.22935 * d) * R;
  return eclipticToEquatorial(218.316 + 13.176396 * d + 6.289 * Math.sin(M), 5.128 * Math.sin(F));
}

// JPL approximate Keplerian elements: a, e, i, L, perihelion, node, then change per century
const ORB = {
  Mercury: [.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,.00000037,.00001906,-.00594749,149472.67411175,.16047689,-.12534081],
  Venus: [.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,.0000039,-.00004107,-.0007889,58517.81538729,.00268329,-.27769418],
  Earth: [1.00000261,.01671123,-.00001531,100.46457166,102.93768193,0,.00000562,-.00004392,-.01294668,35999.37244981,.32327364,0],
  Mars: [1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,.00001847,.00007882,-.00813131,19140.30268499,.44441088,-.29257343],
  Jupiter: [5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-.00011607,-.00013253,-.00183714,3034.74612775,.21252668,.20469106],
  Saturn: [9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-.00050991,.00193609,1222.49362201,-.41897216,-.28867794]
};
export const MAG = { Mercury: 0, Venus: -4, Mars: 0, Jupiter: -2.3, Saturn: .7 };

function helio(o, T) {
  const [a, e, i, L, w, N] = [0,1,2,3,4,5].map(k => o[k] + o[k + 6] * T);
  const M = (((L - w) % 360 + 540) % 360 - 180) * R, p = (w - N) * R, n = N * R, I = i * R;
  let E = M;
  for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const u = Math.cos(p) * x - Math.sin(p) * y, v = Math.sin(p) * x + Math.cos(p) * y;
  return [Math.cos(n) * u - Math.sin(n) * v * Math.cos(I), Math.sin(n) * u + Math.cos(n) * v * Math.cos(I), v * Math.sin(I)];
}

export function planets(days) {
  const T = days / 36525, earth = helio(ORB.Earth, T), ob = 23.43928 * R, out = {};
  for (const n in MAG) {
    const [x, y, z] = helio(ORB[n], T).map((v, k) => v - earth[k]);
    const yq = y * Math.cos(ob) - z * Math.sin(ob), zq = y * Math.sin(ob) + z * Math.cos(ob);
    out[n] = [((Math.atan2(yq, x) / R + 360) % 360) / 15, Math.atan2(zq, Math.hypot(x, yq)) / R];
  }
  return out;
}

// Mean lunation from the new moon of 2000-01-06 18:14 UTC
export const moonAge = date => (((date - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % SYNODIC + SYNODIC) % SYNODIC;
export const moonLit = date => (1 - Math.cos(2 * Math.PI * moonAge(date) / SYNODIC)) / 2;
export const moonPhase = date => moonAge(date) / SYNODIC;

export const zonedParts = (date, zone) => Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
  timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
}).formatToParts(date).map(p => [p.type, p.value]));

const zoneOffset = (date, zone) => {
  const p = zonedParts(date, zone);
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(date / 6e4) * 6e4;
};

export function localToUTC(isoDate, minutes, zone) {
  const [y, m, d] = isoDate.split('-').map(Number), guess = Date.UTC(y, m - 1, d, 0, minutes);
  return new Date(guess - zoneOffset(new Date(guess - zoneOffset(new Date(guess), zone)), zone));
}

/**
 * Rank targets for one night. Samples every 10 minutes from local noon to the next noon,
 * keeps samples where the Sun is 12 degrees or more below the horizon, and scores each
 * target by its best altitude minus a moonlight penalty.
 */
export function planNight(isoDate, [, lat, lon, zone], targets) {
  const start = +localToUTC(isoDate, 720, zone), samples = [];
  for (let i = 0; i <= 144; i++) {
    const time = new Date(start + i * 6e5), days = daysSinceJ2000(time), lst = siderealTime(days, lon);
    if (altaz(sunPos(days), lat, lst).alt > -12) continue;
    samples.push({ time, days, lst, moonUp: altaz(moonPos(days), lat, lst).alt > 0 });
  }
  return targets.map(t => {
    const track = samples.map(s => ({
      time: s.time, moonUp: s.moonUp,
      alt: altaz(t.kind === 'planet' ? planets(s.days)[t.name] : t.kind === 'moon' ? moonPos(s.days) : t.pos, lat, s.lst).alt
    }));
    const score = p => {
      const penalty = p.moonUp && t.kind === 'deep' ? 60 * moonLit(p.time) : 0;
      return Math.max(0, Math.round(Math.sin(Math.max(0, p.alt) * R) * 100 - penalty));
    };
    const best = track.reduce((a, b) => (!a || score(b) > score(a) ? b : a), null);
    return { ...t, track, best, score: best ? score(best) : 0 };
  }).filter(t => t.best && t.best.alt > 10).sort((a, b) => b.score - a.score);
}
