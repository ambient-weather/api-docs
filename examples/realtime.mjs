// Print new readings as they arrive. First run: npm install socket.io-client@4
import { io } from 'socket.io-client'

const { AMBIENT_APPLICATION_KEY, AMBIENT_API_KEY } = process.env
if (!AMBIENT_APPLICATION_KEY || !AMBIENT_API_KEY) {
  console.error('Set AMBIENT_APPLICATION_KEY and AMBIENT_API_KEY first')
  process.exit(1)
}

const socket = io(`https://rt2.ambientweather.net/?api=1&applicationKey=${AMBIENT_APPLICATION_KEY}`, {
  transports: ['websocket']
})
const names = {}

// subscribe on every connect, so it also happens after a reconnect
socket.on('connect', () => socket.emit('subscribe', { apiKeys: [AMBIENT_API_KEY] }))

socket.on('subscribed', ({ devices = [], invalidApiKeys, error }) => {
  if (error) console.error('Error:', error)
  if (invalidApiKeys) console.error('Your apiKey did not work')
  for (const { macAddress, info = {} } of devices) names[macAddress] = info.name
  console.log(`Subscribed to ${devices.length} device(s)`)
})

socket.on('data', data => {
  console.log(names[data.macAddress] || data.macAddress, data.date, `${data.tempf ?? '-'} ºF`)
})

socket.on('connect_error', err => console.error('Could not connect:', err.message))
