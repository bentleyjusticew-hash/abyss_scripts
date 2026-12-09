# ABYSS PLAYER INSPECTOR

A dark, red-accented desktop dashboard for **authorized Roblox experience telemetry** and event notifications.

## Features
- Dashboard with session summary and recent activity
- Searchable player directory with status, level, health and session fields
- Fruit catalogue, favorites and demo alert flow
- Desktop notifications and optional alert tones
- Configurable JSON telemetry endpoint
- Windows installer build through GitHub Actions

## Important data-source boundary
This app does not inject into Roblox, inspect game memory, read browser cookies, request Roblox passwords/session tokens, or reveal hidden data from third-party experiences. It only displays data supplied by a telemetry endpoint that you operate or are authorized to use.

The default records and the **Trigger demo alert** button are sample data. They are not live Blox Fruits data or real spawn detections.

## Telemetry endpoint contract
Configure an endpoint in Settings. It must respond to a GET request with JSON in this shape:

```json
{
  "players": [
    {
      "id": "player-1",
      "name": "ExamplePlayer",
      "status": "active",
      "level": 120,
      "health": 100,
      "session": "8m 12s"
    }
  ],
  "events": [
    {
      "type": "fruit",
      "name": "Dragon",
      "icon": "🐉"
    }
  ]
}
```

The endpoint should be implemented by your own Roblox experience or an authorized test environment. Browser CORS must permit the desktop app's request. Keep it read-only and do not expose private player information.

## Run locally
1. Install Node.js 20 or newer.
2. In this repository folder, run `npm install`.
3. Run `npm start`.

## Build the Windows EXE
Run `npm run dist:win`. The installer is written to `release/`.

You can also push to `main` or manually start the **Build Windows installer** workflow in the Actions tab. It uploads the installer as a workflow artifact.

## Project layout
- `src/main.js` — Electron main process and desktop notifications
- `src/preload.js` — minimal, isolated desktop bridge
- `src/index.html` — application layout
- `src/styles.css` — Abyss dark/red interface
- `src/app.js` — navigation, sample data, filters and endpoint connection
