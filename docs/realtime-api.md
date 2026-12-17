# Realtime API

Get each new reading as the station reports it, without polling.

The Realtime API uses [Socket.IO](https://socket.io/), so connect with a Socket.IO client library. A plain WebSocket client won't work.

## Connect

```
https://rt2.ambientweather.net/?api=1&applicationKey=YOUR_APPLICATION_KEY
```

| Parameter | Required | Description |
|---|---|---|
| `api` | yes | Always `1` |
| `applicationKey` | yes | Identifies your application |

Note that the host is `rt2`. The REST API uses `rt`.

Use the `websocket` transport. The server refuses the connection if the `applicationKey` is missing or wrong. The error message is `applicationKey-missing`, `applicationKey-invalid`, or one starting "You are using an apiKey as your applicationKey".

## Example

With [socket.io-client](https://www.npmjs.com/package/socket.io-client) version 4:

```js
import { io } from 'socket.io-client'

const socket = io('https://rt2.ambientweather.net/?api=1&applicationKey=YOUR_APPLICATION_KEY', {
  transports: ['websocket']
})

// subscribe here, so it also happens after a reconnect
socket.on('connect', () => socket.emit('subscribe', { apiKeys: ['YOUR_API_KEY'] }))
socket.on('subscribed', ({ devices, invalidApiKeys }) => console.log(devices, invalidApiKeys))
socket.on('data', data => console.log(data.macAddress, data.date, data.tempf))
socket.on('connect_error', err => console.error(err.message))
```

A complete script is in [examples/realtime.mjs](../examples/realtime.mjs).

## Commands you send

### `subscribe`

Start getting data for every device that belongs to these users. `apiKeys` must be a list, even for one key.

```json
{ "apiKeys": ["FIRST_API_KEY", "SECOND_API_KEY"] }
```

### `unsubscribe`

Stop getting data for these users' devices. It takes the same body as `subscribe`.

## Events you receive

### `subscribed`

Sent after each `subscribe` or `unsubscribe`. It lists every device you're now subscribed to.

```json
{
  "method": "subscribe",
  "devices": [
    {
      "macAddress": "00:00:00:00:00:00",
      "apiKey": "THE_API_KEY_THIS_DEVICE_CAME_FROM",
      "info": { "name": "My Weather Station" },
      "lastData": {
        "dateutc": 1515436500000,
        "date": "2018-01-08T18:35:00.000Z",
        "tempf": 66.9,
        "humidity": 30
      }
    }
  ],
  "invalidApiKeys": ["A_KEY_THAT_DID_NOT_WORK"]
}
```

| Field | Description |
|---|---|
| `method` | `subscribe` or `unsubscribe`, whichever you sent |
| `devices` | The devices, in the same shape as [List devices](rest-api.md#list-devices), plus the `apiKey` each one came from |
| `invalidApiKeys` | Keys that didn't work. Only there if some didn't. |
| `error` | Only there if the command was wrong, for example if `apiKeys` wasn't a list |

### `data`

Sent when a subscribed device reports a new reading, at most once a minute for each device.

```json
{
  "macAddress": "00:00:00:00:00:00",
  "dateutc": 1515436560000,
  "date": "2018-01-08T18:36:00.000Z",
  "tz": "America/Phoenix",
  "tempf": 66.9,
  "humidity": 30,
  "windspeedmph": 0.9
}
```

The reading is the event body itself, plus `macAddress`. Use `macAddress` to find the device in the list you got from `subscribed`. The [field list](device-data.md) explains the rest.

The Node.js helper library adds a `device` property to this event. The server doesn't send it.
