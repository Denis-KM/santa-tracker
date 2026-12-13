# Tracker Świętego Mikołaja

A school project: a web app (UI in Polish) that shows Santa's route around the world on Christmas Eve.
Santa's position is **simulated** from a fixed list of 30 stops and the current time.

## Features

- Map with Santa's sleigh, the route flown so far and the whole planned route
- Countdown to the next stop, sleigh speed and journey progress
- List of visited and upcoming places (times in Polish time)
- "Time machine": slider, play/pause and replay speed, so the app can be demoed any day
- "Follow Santa" switch, responsive layout (desktop and phone)

## Tech stack

React 19, Vite, Bootstrap 5, Leaflet + react-leaflet, Vitest

## Running

```bash
npm install
npm run dev      # development server
npm test         # unit tests
npm run build    # production build
```

## Structure

```
src/
  components/   Header, MapView, StatusPanel, StopList, TimeControls
  hooks/        useSimulatedTime (live clock + time machine)
  utils/        geo (interpolation), santa (timeline, state, trail), format
  data/         route.js - the list of stops
```

Map tiles: OpenStreetMap (no API key needed), darkened with a CSS filter.
