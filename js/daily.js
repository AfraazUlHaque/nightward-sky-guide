// Content that changes by itself: fact and challenge of the day, and the countdown to the next event.
import { FACTS, MORE_FACTS, CHALLENGES, EVENTS } from './data.js';

export const dayNumber = date => Math.floor((date - date.getTimezoneOffset() * 6e4) / 864e5);
export const pick = (list, date) => list[dayNumber(date) % list.length];

export function nextEvent(date, events = EVENTS, year = 2027) {
  for (const [monthDay, , name] of events) {
    const [month, day] = monthDay.split('-').map(Number);
    const days = dayNumber(new Date(year, month - 1, day, 12)) - dayNumber(date);
    if (days >= 0) return { name, days };
  }
  return null;
}

export function initDaily() {
  let shown = 0;
  const render = () => {
    const now = new Date();
    if (dayNumber(now) === shown) return;
    shown = dayNumber(now);
    const [title, text] = pick([...FACTS, ...MORE_FACTS], now), next = nextEvent(now);
    document.getElementById('d-fact').textContent = `${title}. ${text}`;
    document.getElementById('d-challenge').textContent = pick(CHALLENGES, now);
    document.getElementById('d-event').textContent = !next ? 'No more events listed for 2027.'
      : next.days === 0 ? `Tonight: ${next.name}` : `${next.name} in ${next.days} day${next.days === 1 ? '' : 's'}`;
  };
  render();
  setInterval(render, 60000);
}
