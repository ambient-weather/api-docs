// Print the latest reading from each of your devices.
const { AMBIENT_APPLICATION_KEY, AMBIENT_API_KEY } = process.env
if (!AMBIENT_APPLICATION_KEY || !AMBIENT_API_KEY) {
  console.error('Set AMBIENT_APPLICATION_KEY and AMBIENT_API_KEY first')
  process.exit(1)
}

const query = new URLSearchParams({ applicationKey: AMBIENT_APPLICATION_KEY, apiKey: AMBIENT_API_KEY })
const res = await fetch(`https://rt.ambientweather.net/v1/devices?${query}`, { signal: AbortSignal.timeout(30000) })
const body = await res.json()
if (!res.ok) {
  console.error(`Error ${res.status}: ${body.error}`)
  process.exit(1)
}

for (const { macAddress, info = {}, lastData = {} } of body) {
  // every field is optional: it depends on the station's sensors
  console.log(macAddress, info.name, lastData.date, `${lastData.tempf ?? '-'} ºF`, `${lastData.humidity ?? '-'}%`)
}
