import csv from "./data/soil_monitor_readings.csv?raw";

/* ---------- Soil ADC calibration ----------
   12-bit ADC (0–4095), higher = drier.
   Set ADC_WET to your sensor's reading when submerged in water. */
export const ADC_DRY = 4095;
export const ADC_WET = 0;

const toMoisture = (adc) =>
  Math.round(Math.min(100, Math.max(0, ((ADC_DRY - adc) / (ADC_DRY - ADC_WET)) * 100)));

/* ---------- CSV parsing ---------- */
const cells = (line) => line.split(",").map((c) => c.replace(/^"|"$/g, ""));

function parseCsv(text) {
  const [head, ...rows] = text.trim().split(/\r?\n/);
  const cols = cells(head);
  return rows.map((line) => Object.fromEntries(cells(line).map((v, i) => [cols[i], v])));
}

let prev = 0;
let dayOffset = 0; // handles readings that cross midnight

export const readings = parseCsv(csv).map((r) => {
  const [h, m, s] = r["RTC Time"].split(":").map(Number);
  const seconds = h * 3600 + m * 60 + s;
  if (seconds < prev) dayOffset += 86400;
  prev = seconds;
  const adc = Number(r["Soil ADC"]);
  return {
    time: r["RTC Time"],
    seconds: seconds + dayOffset,
    adc,
    moisture: toMoisture(adc),
    soilState: r["Soil State"], // "OK" | "DRY"
    pump: r["Pump"],            // "ON" | "OFF"
    temp: Number(r["Temperature (°C)"]),
    humidity: Number(r["Humidity (%)"]),
  };
});

/** How often the dashboard moves on to the next reading in the file. */
export const UPDATE_INTERVAL_MS = 2000;

/* ---------- Time ranges ----------
   Windows are measured back from the newest reading shown. Add longer ones as
   you log more data, e.g. { id: "1h", label: "Last hour", seconds: 3600 } */
const RANGE_DEFS = [
  { id: "all", label: "All readings", seconds: Infinity },
  { id: "10s", label: "Last 10 seconds", seconds: 10 },
];

const pad = (n) => String(n).padStart(2, "0");
const fmtTime = (t) => {
  t = Math.round(t) % 86400;
  return `${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(t % 60)}`;
};

// x-axis labels evenly spaced between first and last reading
const axis = (rows, n = 4) =>
  Array.from({ length: n }, (_, i) =>
    fmtTime(rows[0].seconds + (i / (n - 1)) * (rows.at(-1).seconds - rows[0].seconds))
  );

/** Turns the rows revealed so far into everything the dashboard displays. */
export function buildView(rows) {
  const latest = rows.at(-1);

  const rangesFor = (key) =>
    RANGE_DEFS.map(({ id, label, seconds }) => {
      const sel = rows.filter((r) => r.seconds >= latest.seconds - seconds);
      return { id, label, data: sel.map((r) => r[key]), xLabels: axis(sel) };
    });

  return {
    latest,
    soilRanges: rangesFor("moisture"),
    tempSeries: rangesFor("temp")[0],
    humiditySeries: rangesFor("humidity")[0],
    system: { online: true, pump: latest.pump, soilState: latest.soilState },
  };
}
