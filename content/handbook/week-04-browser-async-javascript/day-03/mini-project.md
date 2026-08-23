# Mini-project: Weather search (local mock)

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A traveller types a city and wants today's temperature, wind, and condition. You will **not** register for an API key. Copy the mock file from this handbook:

[../mocks/weather.json](../mocks/weather.json)

Store the project in `frontend-labs/week-04-weather/`. Put the JSON next to your page (put it at `data/weather.json` and request `/data/weather.json`). Run `npx --yes serve .` from the lab root.

Days 4 and 5 reuse this folder.

## Picture the finished result

The page is a small weather lookup, not a forecast portal. A city field and Search button sit at the top. The result card shows city and country first, then temperature, condition, and wind. The same result area handles loading, unknown city, network failure, and Retry, so old weather does not sit beneath a new error.

```text
┌ Today's weather ─────────────────────────┐
│ City [Bengaluru                    ] [Search]
│ [ ] Simulate offline                    │
│                                         │
│ Bengaluru, India                        │
│ 27°C   Partly cloudy                    │
│ Wind 12 km/h                            │
│                                         │
│ Error version: Could not reach data. [Retry]
└─────────────────────────────────────────┘
```

Study how an in-place wait is communicated in the [Material progress indicator guidance](https://m3.material.io/components/progress-indicators/overview). A plain text status is enough for this lab; the distinct states are the real requirement.

## Must work

- A labelled city field and a Search **button** (`type="submit"` in a `form`, and `preventDefault`)
- On search, fetch the mock JSON
- If the city name matches a record (case-insensitive, trim spaces), show name, country, temperature °C, wind, condition
- If the JSON loads and no city matches: an **unknown-city** message, not a generic crash
- A control that **simulates a network error** (a checkbox "Simulate offline", or a second button that fetches a dead URL such as `https://this-host-does-not-exist.invalid/`). That path must show a **network-error** message that is different from unknown-city
- **Loading** visible before the result (a text status is enough)
- **Retry** performs a new request
- Search is disabled or ignored while a request is in flight, so double-submit does not tangle two paints

## Pass criteria

- [ ] Loading appears, then goes away in success, unknown-city, and network-error.
- [ ] London (in the mock) shows numbers. `Atlantis` shows unknown-city.
- [ ] Network simulation shows a different sentence from unknown-city.
- [ ] Retry after a simulated failure can succeed when the simulation is off.
- [ ] City names from the JSON are painted with `textContent`.
- [ ] You did not use an API key or a paid weather service.

## Constraints

- The mock JSON is the catalogue. Do not block on a public API.
- Check `response.ok` even for the local file (a wrong path is a 404).
- No React. No TypeScript.

## Out of scope

- Comparing several cities (day 4)
- Favourites and `localStorage` (day 5)
- Maps, forecasts, API keys
- A live weather network. Open-Meteo (no key) is optional **after** this mock path already passes. It is not required.

## Next

Open [main-integration.md](main-integration.md).
