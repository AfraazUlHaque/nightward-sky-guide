# Nightward sky guide

A stargazing web app that shows the sky for your city and time, and ranks what is worth looking at tonight. Plain HTML, CSS and JavaScript modules, with no framework, no build step and no API key.

**Live demo:** https://afraazulhaque.github.io/nightward-sky-guide/

## Features

- **3D sky view** drawn on canvas with a hand-written perspective projection: drag, zoom, tap to identify.
- **Flat sky map** with stars, constellation lines, five planets and the Moon.
- **Best tonight planner:** samples the night every 10 minutes, keeps dark hours, scores targets by altitude and moonlight, and charts altitude over time.
- **Observation journal** saved in the browser.
- **Space news:** curated highlights plus live headlines from the Spaceflight News API, with a fallback when offline.
- **Stays fresh:** fact and challenge of the day, event countdown, launch countdowns and news that refreshes every 10 minutes.
- Moon phase, 2027 event calendar, reference guides, quiz and a red light mode.

## Structure

| File | Role |
| --- | --- |
| `js/astro.js` | Pure astronomy maths, no DOM |
| `js/data.js` | Star catalogue and page content |
| `js/app.js` | Sky views, moon, calendar, quiz |
| `js/planner.js` | Night planner and altitude chart |
| `js/journal.js` | Observation journal |
| `js/news.js` | News, launches, facts and agency history |
| `js/daily.js` | Daily content and event countdown |
| `tests/astro.test.js` | Tests for the maths |

## Run

ES modules need a local server, so opening `index.html` directly will not work.

```
npm start        # then open http://127.0.0.1:8000 (needs Python)
npm test         # needs Node 20 or newer
```

The live demo is served by GitHub Pages from the main branch.

## How the positions are computed

- Planets: JPL's approximate Keplerian elements, solved with Newton's method for Kepler's equation.
- Sun and Moon: short series formulas.
- Horizon coordinates: from sidereal time, latitude and longitude.

## Limitations

Positions are good enough for finding objects by eye, not for telescope pointing. The Moon series is the least precise, and the phase uses a mean lunation. Calendar events are a fixed list for 2027. The faint background dots in the 3D view are decoration.
