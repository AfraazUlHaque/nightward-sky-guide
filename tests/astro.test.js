import test from 'node:test';
import assert from 'node:assert/strict';
import { R, altaz, sunPos, planets, moonLit, daysSinceJ2000, siderealTime, localToUTC, planNight } from '../js/astro.js';
import { STARS, LINES, CITIES } from '../js/data.js';

const days = iso => daysSinceJ2000(new Date(iso));
const separation = ([ra1, d1], [ra2, d2]) =>
  Math.acos(Math.sin(d1 * R) * Math.sin(d2 * R) + Math.cos(d1 * R) * Math.cos(d2 * R) * Math.cos((ra1 - ra2) * 15 * R)) / R;

test('Polaris sits about as high as the observer latitude', () => {
  const { alt } = altaz(STARS.Polaris, 28.6, siderealTime(days('2027-03-01T18:00Z'), 77.2));
  assert.ok(Math.abs(alt - 28.6) < 1);
});

test('Sun reaches its northern limit at the June solstice', () => {
  assert.ok(Math.abs(sunPos(days('2027-06-21T12:00Z'))[1] - 23.44) < 0.1);
});

test('planets are opposite the Sun on their 2027 opposition dates', () => {
  for (const [planet, date] of [['Jupiter', '2027-02-11'], ['Mars', '2027-02-19'], ['Saturn', '2027-10-18']]) {
    const d = days(date + 'T00:00Z');
    assert.ok(separation(planets(d)[planet], sunPos(d)) > 170, planet);
  }
});

test('Moon is new during the solar eclipse of 2 August 2027', () => {
  assert.ok(moonLit(new Date('2027-08-02T10:00Z')) < 0.03);
});

test('local time converts to UTC, including daylight saving', () => {
  assert.equal(localToUTC('2026-12-30', 21 * 60, 'Asia/Kolkata').toISOString(), '2026-12-30T15:30:00.000Z');
  assert.equal(localToUTC('2027-07-01', 21 * 60, 'Europe/London').toISOString(), '2027-07-01T20:00:00.000Z');
});

test('night planner ranks visible targets from high to low score', () => {
  const list = planNight('2026-12-30', CITIES[0], [
    { name: 'Orion Nebula', kind: 'deep', pos: [5.588, -5.39] },
    { name: 'Saturn', kind: 'planet' },
    { name: 'Far southern object', kind: 'deep', pos: [12, -85] }
  ]);
  assert.deepEqual(list.map(t => t.name).includes('Far southern object'), false);
  assert.ok(list.length === 2 && list[0].score >= list[1].score);
});

test('every constellation line uses a known star', () => {
  for (const line of LINES) for (const name of line.split(' ')) assert.ok(STARS[name.replace('_', ' ')], name);
});

test('every curated news item has an https source', async () => {
  const { NEWS } = await import('../js/data.js');
  for (const item of NEWS) assert.ok(item.length === 5 && item[4].startsWith('https://'), item[2]);
});

test('daily content changes each day and counts down to the next event', async () => {
  const { pick, nextEvent } = await import('../js/daily.js');
  const list = ['a', 'b', 'c'];
  assert.notEqual(pick(list, new Date(2026, 11, 30, 12)), pick(list, new Date(2026, 11, 31, 12)));
  assert.deepEqual(nextEvent(new Date(2026, 11, 30, 12)), { name: 'Quadrantids', days: 4 });
  assert.equal(nextEvent(new Date(2028, 0, 1)), null);
});
