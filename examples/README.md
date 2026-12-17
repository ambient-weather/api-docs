# Examples

Set your keys first ([how to get them](../README.md#1-get-your-keys)):

```sh
export AMBIENT_APPLICATION_KEY=...
export AMBIENT_API_KEY=...
```

| Example | What it does | Run it |
|---|---|---|
| [latest.mjs](latest.mjs) | Prints the latest reading from each device | `node latest.mjs` |
| [history.py](history.py) | Saves several days of past data as CSV | `python3 history.py MAC_ADDRESS 7 > data.csv` |
| [realtime.mjs](realtime.mjs) | Prints new readings as they arrive | `npm install socket.io-client@4`, then `node realtime.mjs` |

The Node.js examples need version 18 or newer. The Python example needs no extra packages.
