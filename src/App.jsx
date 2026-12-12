import { useMemo } from "react";
import { Droplet, Thermometer, Droplets } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import DateCard from "./components/DateCard";
import TrendCard from "./components/TrendCard";
import SystemStatus from "./components/SystemStatus";
import useNow from "./hooks/useNow";
import useReplay from "./hooks/useReplay";
import { readings, buildView, UPDATE_INTERVAL_MS } from "./data";
import "./App.css";

const PCT_TICKS = ["100%", "75%", "50%", "25%", "0%"];

export default function App() {
  const { date, time } = useNow();
  const rows = useReplay(readings, { intervalMs: UPDATE_INTERVAL_MS });
  const { latest, soilRanges, tempSeries, humiditySeries, system } = useMemo(() => buildView(rows), [rows]);

  return (
    <div className="app">
      <Sidebar />

      <main className="main">
        <Header date={date} time={time} online={system.online} lastReading={latest.time} />

        <div className="stats">
          <StatCard icon={Droplet} tone="blue" label="Soil Moisture" value={latest.moisture} unit="%" pct={latest.moisture} />
          <StatCard icon={Thermometer} tone="orange" label="Temperature" value={latest.temp} unit="°C" pct={(latest.temp / 50) * 100} />
          <StatCard icon={Droplets} tone="purple" label="Air Humidity" value={latest.humidity} unit="%" pct={latest.humidity} />
          <DateCard date={date} time={time} />
        </div>

        <div className="row2">
          <TrendCard
            large icon={Droplet} color="#2fa8ff" title="Soil Moisture Trend"
            ranges={soilRanges} min={0} max={100} ticks={PCT_TICKS} badge={(v) => `${Math.round(v)}%`}
          />
          <SystemStatus pump={system.pump} soilState={system.soilState} />
        </div>

        <div className="row3">
          <TrendCard
            icon={Thermometer} color="#ffa733" title="Temperature Trend"
            data={tempSeries.data} xLabels={tempSeries.xLabels}
            min={10} max={40} ticks={["40°C", "30°C", "20°C", "10°C"]} badge={(v) => `${v.toFixed(1)}°C`}
          />
          <TrendCard
            icon={Droplets} color="#8b5cf6" title="Air Humidity Trend"
            data={humiditySeries.data} xLabels={humiditySeries.xLabels}
            min={0} max={100} ticks={PCT_TICKS} badge={(v) => `${v.toFixed(1)}%`}
          />
        </div>
      </main>
    </div>
  );
}
