# Device data fields

These fields appear in `lastData`, in past data, and in realtime `data` events.

- **Every field is optional.** A device only sends what its sensors measure, so check that a field is there before you use it.
- **You may see fields that aren't listed here.** Ignore them. They can change or go away without notice.
- **Units are always the ones shown**, whatever units the user picked on AmbientWeather.net.
- **`1...10` means one field per sensor**, such as `temp1f`, `temp2f` and so on up to `temp10f`.

## Time

| Field | Description | Type |
|---|---|---|
| `dateutc` | When the reading was taken: milliseconds since 1970, UTC, rounded down to the minute | integer |
| `date` | The same time as an ISO 8601 string | string |
| `tz` | The device's time zone, as an IANA name such as `America/New_York` | string |

## Temperature and humidity

| Field | Description | Units |
|---|---|---|
| `tempf` | Outdoor temperature | ºF |
| `tempinf` | Indoor temperature | ºF |
| `temp1f...temp10f` | Temperature, sensors 1 to 10 | ºF |
| `humidity` | Outdoor humidity | % |
| `humidityin` | Indoor humidity | % |
| `humidity1...humidity10` | Humidity, sensors 1 to 10 | % |
| `feelsLike` | Outdoor feels like: wind chill below 50 ºF, heat index above 68 ºF (calculated) | ºF |
| `feelsLikein` | Indoor feels like (calculated) | ºF |
| `feelsLike1...feelsLike10` | Feels like, sensors 1 to 10 (calculated) | ºF |
| `dewPoint` | Outdoor dew point (calculated) | ºF |
| `dewPointin` | Indoor dew point (calculated) | ºF |
| `dewPoint1...dewPoint10` | Dew point, sensors 1 to 10 (calculated) | ºF |

"Calculated" means our server works it out from other fields.

## Wind

| Field | Description | Units |
|---|---|---|
| `winddir` | Wind direction now | 0-360º |
| `windspeedmph` | Wind speed now | mph |
| `windgustmph` | Highest wind speed in the last 10 minutes | mph |
| `windgustdir` | Wind direction at the time of the gust | 0-360º |
| `maxdailygust` | Highest wind speed today | mph |
| `windspdmph_avg2m` | Average wind speed, last 2 minutes | mph |
| `winddir_avg2m` | Average wind direction, last 2 minutes | 0-360º |
| `windspdmph_avg10m` | Average wind speed, last 10 minutes | mph |
| `winddir_avg10m` | Average wind direction, last 10 minutes | 0-360º |

## Rain

| Field | Description | Units |
|---|---|---|
| `hourlyrainin` | Rain **rate**. This isn't the total for the last hour. | in/hr |
| `dailyrainin` | Rain today | in |
| `24hourrainin` | Rain in the last 24 hours | in |
| `weeklyrainin` | Rain this week | in |
| `monthlyrainin` | Rain this month | in |
| `yearlyrainin` | Rain this year | in |
| `eventrainin` | Rain in the current event | in |
| `totalrainin` | Rain since the last factory reset | in |
| `lastRain` | The last time `hourlyrainin` was above 0, as an ISO 8601 string (calculated) | date |

There's no field for the total over the last hour. To work it out, compare `dailyrainin` now with its value an hour ago, and allow for it going back to 0 at midnight.

## Pressure

| Field | Description | Units |
|---|---|---|
| `baromrelin` | Relative pressure | inHg |
| `baromabsin` | Absolute pressure | inHg |

## Sun

| Field | Description | Units |
|---|---|---|
| `uv` | Ultraviolet index. A whole number on every device except the WS-8478. | index |
| `solarradiation` | Solar radiation | W/m² |

## Lightning

| Field | Description | Units |
|---|---|---|
| `lightning_day` | Strikes today | count |
| `lightning_hour` | Strikes in the last 60 minutes (calculated from the increases in `lightning_day`) | count |
| `lightning_time` | When the last strike happened, in milliseconds since 1970, UTC | integer |
| `lightning_distance` | Distance to the last strike | miles |

## Air quality

Fields ending in `_24h` are averages over the last 24 hours. Fields containing `aqin` come from the AQIN indoor air quality sensor.

| Field | Description | Units |
|---|---|---|
| `pm25`, `pm25_24h` | Outdoor PM2.5 | µg/m³ |
| `pm25_in`, `pm25_in_24h` | Indoor PM2.5 | µg/m³ |
| `pm25_in_aqin`, `pm25_in_24h_aqin` | Indoor PM2.5, AQIN | µg/m³ |
| `pm10_in_aqin`, `pm10_in_24h_aqin` | Indoor PM10, AQIN | µg/m³ |
| `aqi_pm25`, `aqi_pm25_24h` | Air quality index from outdoor PM2.5 | index |
| `aqi_pm25_in`, `aqi_pm25_in_24h` | Air quality index from indoor PM2.5 | index |
| `aqi_pm25_aqin`, `aqi_pm25_24h_aqin` | Air quality index from PM2.5, AQIN | index |
| `aqi_pm10_aqin`, `aqi_pm10_24h_aqin` | Air quality index from PM10, AQIN | index |
| `co2` | CO2 | ppm |
| `co2_in_aqin`, `co2_in_24h_aqin` | Indoor CO2, AQIN | ppm |
| `pm_in_temp_aqin` | Temperature at the AQIN sensor | ºF |
| `pm_in_humidity_aqin` | Humidity at the AQIN sensor | % |

## Soil, leaf and plants

| Field | Description | Units |
|---|---|---|
| `soiltemp1...soiltemp10` | Soil temperature. These names have no `f` at the end. | ºF |
| `soilhum1...soilhum10` | Soil moisture | % |
| `soiltens1...soiltens4` | Soil tension | cb |
| `leafwetness1...leafwetness8` | Leaf wetness | % |
| `gdd` | Growing degree days | days |
| `etos` | Evapotranspiration, short crop | in/day |
| `etrs` | Evapotranspiration, tall crop | in/day |

## Leaks and relays

| Field | Description | Values |
|---|---|---|
| `leak1...leak4` | Leak detector | 0 = OK, 1 = leak, 2 = offline |
| `relay1...relay10` | Relay | 0 or 1 |

## Batteries

Check each row, because **the meaning of 0 and 1 isn't the same for every sensor**.

| Field | Sensor | OK | Low |
|---|---|---|---|
| `battout` | Outdoor sensors | 1 | 0 |
| `battin` | Indoor sensor | 1 | 0 |
| `batt1...batt10` | Sensors 1 to 10 | 1 | 0 |
| `batt_25` | Outdoor PM2.5 | 1 | 0 |
| `batt_25in` | Indoor PM2.5 | 1 | 0 |
| `battsm1...battsm4` | Soil moisture | 1 | 0 |
| `batt_co2` | CO2 | 1 | 0 |
| `batt_cellgateway` | Cellular gateway | 1 | 0 |
| `batt_lightning` | Lightning detector | **0** | **1** |
| `batleak1...batleak4` | Leak detectors | **0** | **1** |

For data sent through a Meteobridge, `battout`, `battin`, `batt1...batt10` and `batt_25` are the other way round: 0 = OK, 1 = low.
