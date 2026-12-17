# REST API

Base URL: `https://rt.ambientweather.net/v1`

Every endpoint is a `GET` request and returns JSON. There is also an [OpenAPI file](../openapi.yaml).

## Authentication

Send both keys as query parameters on every request. [How to get keys](../README.md#1-get-your-keys).

| Parameter | Required | Description |
|---|---|---|
| `applicationKey` | yes | Identifies your application |
| `apiKey` | yes | Gives read access to one user's devices |

## List devices

```
GET /v1/devices
```

Returns the user's devices (up to 100), each with its most recent data.

```sh
curl "https://rt.ambientweather.net/v1/devices?applicationKey=YOUR_APPLICATION_KEY&apiKey=YOUR_API_KEY"
```

```json
[
  {
    "macAddress": "00:00:00:00:00:00",
    "info": {
      "name": "My Weather Station",
      "coords": {
        "coords": { "lat": 33.3, "lon": -111.8 },
        "address": "123 Main St, Chandler, AZ 85225, USA",
        "location": "Chandler",
        "elevation": 370.2,
        "geo": { "type": "Point", "coordinates": [-111.8, 33.3] }
      }
    },
    "lastData": {
      "dateutc": 1515436500000,
      "date": "2018-01-08T18:35:00.000Z",
      "tz": "America/Phoenix",
      "winddir": 58,
      "windspeedmph": 0.9,
      "windgustmph": 4,
      "maxdailygust": 5,
      "tempf": 66.9,
      "humidity": 30,
      "baromrelin": 30.05,
      "baromabsin": 28.71,
      "tempinf": 74.1,
      "humidityin": 30,
      "hourlyrainin": 0,
      "dailyrainin": 0,
      "monthlyrainin": 0,
      "yearlyrainin": 0,
      "feelsLike": 66.9,
      "dewPoint": 34.45
    }
  }
]
```

| Field | Description |
|---|---|
| `macAddress` | The device's ID. Use it to query past data. |
| `info.name` | The name the user gave the device |
| `info.coords` | Where the device is, if the user set a location. `elevation` is in meters, and is sometimes sent as a string. `geo` is GeoJSON, so longitude comes first. |
| `lastData` | The most recent reading. See [device data fields](device-data.md). |

`info` can include the user's street address and exact location. Don't show it publicly without their permission.

## Query device data

```
GET /v1/devices/{macAddress}
```

Returns past data for one device, newest first. The device must belong to the user whose `apiKey` you send.

| Parameter | In | Required | Description |
|---|---|---|---|
| `macAddress` | path | yes | The device's `macAddress` from [List devices](#list-devices) |
| `endDate` | query | no | Return data up to this time. Defaults to now. Use milliseconds since 1970 (UTC), or an ISO 8601 date such as `2024-01-14T04:30:00Z`. It must be after 2017-01-01. |
| `limit` | query | no | The most records to return. Default and maximum: 288. |

```sh
curl "https://rt.ambientweather.net/v1/devices/00:00:00:00:00:00?applicationKey=YOUR_APPLICATION_KEY&apiKey=YOUR_API_KEY&endDate=1515436500000&limit=2"
```

```json
[
  {
    "dateutc": 1515436500000,
    "date": "2018-01-08T18:35:00.000Z",
    "tempf": 66.9,
    "humidity": 30
  },
  {
    "dateutc": 1515436200000,
    "date": "2018-01-08T18:30:00.000Z",
    "tempf": 66.7,
    "humidity": 30
  }
]
```

### How much time a request covers

Past data is kept in 5 or 30 minute steps, depending on the device.

A request looks back `limit` × 5 minutes from `endDate`, so the default of 288 covers 24 hours. For a device that stores data every 30 minutes, that same 24 hours holds about 48 records, so getting fewer records than `limit` doesn't mean you've reached the end.

An empty list means there's no data in that window. There may still be older data.

### Getting more than a day

Make one request per day. Move `endDate` back 24 hours each time, and wait at least a second between requests:

```js
const DAY = 24 * 60 * 60 * 1000
for (let day = 0; day < 7; day++) {
  const endDate = Date.now() - day * DAY
  // GET /v1/devices/{macAddress}?endDate={endDate}&limit=288
  // then wait at least 1 second
}
```

Use `dateutc` to drop any record that appears in two requests.

### How fresh the data is

New readings can take up to 10 minutes to appear here. For the latest reading, use [List devices](#list-devices) or the [Realtime API](realtime-api.md).

## Errors

Errors have a status code and a JSON body:

```json
{ "error": "apiKey-missing" }
```

| Status | `error` | What to do |
|---|---|---|
| 401 | `apiKey-missing`, `applicationKey-missing` | Send both keys |
| 401 | `apiKey-invalid`, `applicationKey-invalid` | Check the key, or create a new one |
| 401 | A message starting "You are using an apiKey as your applicationKey" | Create an application key and send that |
| 401 | `not-authorized` | The device belongs to a different user |
| 404 | `device-not-found` | Check the MAC address |
| 404 | `date-invalid` | Fix `endDate`. It must be a valid date after 2017-01-01. |
| 429 | `above-user-rate-limit`, `above-app-rate-limit` | Wait at least a second, then try again |
| 401, 500 | `unknown-error` | Try again later |

Set a timeout on your requests (30 seconds is reasonable), and wait longer after each failure before you try again.

## Rate limits

- 1 request per second for each `apiKey`
- 3 requests per second for each `applicationKey`
