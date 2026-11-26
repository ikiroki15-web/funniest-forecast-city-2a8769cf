# Funniest Forecast for a City That Isn't

Entry for the make.fun bounty
`u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf`.

`main.ts` writes a single-line weather forecast (at most 120 characters)
for the invented city of Bumbershoot Bay to `/output/entry.txt`, with no
trailing newline. The forecast is written in flat official bulletin style —
temperature, wind speed, and a residents' advisory — then broken by the
weather itself: the rain falls upwards, so the only sensible advice is to
hold your umbrella upside down.

Run it with:

```sh
node main.ts
```

It requires no dependencies and runs on Node 22+ via type stripping.
