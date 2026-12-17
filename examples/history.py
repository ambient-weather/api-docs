"""Print past data for one device as CSV: python3 history.py MAC_ADDRESS [DAYS]"""
import csv
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

DAY_MS = 24 * 60 * 60 * 1000


def fetch(mac, end_date):
    query = urllib.parse.urlencode({
        "applicationKey": os.environ["AMBIENT_APPLICATION_KEY"],
        "apiKey": os.environ["AMBIENT_API_KEY"],
        "endDate": end_date,
        "limit": 288,
    })
    url = f"https://rt.ambientweather.net/v1/devices/{mac}?{query}"
    for attempt in range(5):
        try:
            with urllib.request.urlopen(url, timeout=30) as res:
                return json.load(res)
        except urllib.error.HTTPError as err:
            if err.code != 429:
                sys.exit(f"Error {err.code}: {err.read().decode()}")
            time.sleep(2 ** attempt)  # over the rate limit: wait, then try again
    sys.exit("Still over the rate limit, giving up")


if len(sys.argv) < 2 or not {"AMBIENT_APPLICATION_KEY", "AMBIENT_API_KEY"} <= set(os.environ):
    sys.exit("Set AMBIENT_APPLICATION_KEY and AMBIENT_API_KEY, then: python3 history.py MAC_ADDRESS [DAYS]")

mac = sys.argv[1]
days = int(sys.argv[2]) if len(sys.argv) > 2 else 1
now = int(time.time() * 1000)
records = {}  # by time, so a record that comes back twice is kept once
for day in range(days):
    for record in fetch(mac, now - day * DAY_MS):
        records[record["dateutc"]] = record
    time.sleep(1.1)  # the limit is 1 request per second

fields = sorted({name for record in records.values() for name in record})
writer = csv.DictWriter(sys.stdout, fields)
writer.writeheader()
writer.writerows(records[key] for key in sorted(records))
