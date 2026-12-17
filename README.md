# AmbientWeather.net API

Read data from Ambient Weather stations: the latest readings, past data, and live updates.

This repository is the official API documentation.

| | |
|---|---|
| [REST API](docs/rest-api.md) | List devices and query past data |
| [Realtime API](docs/realtime-api.md) | Get new readings as stations report them |
| [Device data fields](docs/device-data.md) | What each field means, and its units |
| [openapi.yaml](openapi.yaml) | The REST API as an OpenAPI 3.1 file |
| [llms.txt](llms.txt) | A short guide to these docs for LLMs |
| [examples](examples) | Scripts you can run |

## Quick start

### 1. Get your keys

Every request needs two keys. Create both on your [AmbientWeather.net account page](https://ambientweather.net/account).

| Key | What it's for |
|---|---|
| `applicationKey` | Identifies your application. You need one per application. |
| `apiKey` | Gives read access to one user's devices. If your app has other users, each of them creates an `apiKey` and gives it to your app. |

Treat both keys like passwords. Don't put them in public code or in a web page.

### 2. Make a request

```sh
curl "https://rt.ambientweather.net/v1/devices?applicationKey=YOUR_APPLICATION_KEY&apiKey=YOUR_API_KEY"
```

You get a list of the user's devices, each with its most recent data:

```json
[
  {
    "macAddress": "00:00:00:00:00:00",
    "info": { "name": "My Weather Station" },
    "lastData": {
      "dateutc": 1515436500000,
      "date": "2018-01-08T18:35:00.000Z",
      "tempf": 66.9,
      "humidity": 30,
      "windspeedmph": 0.9
    }
  }
]
```

### 3. Pick the right call

| You want | Use |
|---|---|
| The latest reading, now and then | [`GET /v1/devices`](docs/rest-api.md#list-devices) |
| Past data | [`GET /v1/devices/{macAddress}`](docs/rest-api.md#query-device-data) |
| Every new reading as it arrives | [The Realtime API](docs/realtime-api.md) |

## Rate limits

- 1 request per second for each `apiKey`
- 3 requests per second for each `applicationKey`

Over the limit, the API returns status `429`. Wait at least a second, then try again. If you need frequent updates, use the Realtime API instead of polling.

## Helper libraries

These are made by the community, except the Node.js one. Check that a library is still maintained before you rely on it.

- Node.js: [ambient-weather-api](https://github.com/owise1/ambient-weather-api)
- Python: [ambient_api](https://github.com/avryhof/ambient_api)
- Python (asyncio): [aioambient](https://github.com/bachya/aioambient)
- .NET 10: [ambient-dotnet](https://github.com/RyanCathcart/ambient-dotnet)
- .NET 5: [Cirrus](https://github.com/ChaseDRedmon/Cirrus)
- Go: [ambient](https://github.com/lrosenman/ambient)
- PHP (Laravel): [ambient_api](https://github.com/Jafo232/ambient_api)
- R: [ambientweatheR](https://github.com/andrewflack/ambientweatheR)
- Rust: [ambient-weather-api](https://github.com/JoshuaKimsey/ambient-weather-api)
- Swift: [SwiftyWeatherKit](https://github.com/MikeManzo/SwiftyWeatherKit)

## Help and corrections

Found a mistake, or something missing? [Open an issue](https://github.com/ambient-weather/api-docs/issues) or send a pull request. Never post your keys or your station's MAC address in an issue.
