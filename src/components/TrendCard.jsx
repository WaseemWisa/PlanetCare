import { useState } from "react";
import Chart from "./Chart";
import RangeSelect from "./RangeSelect";
import "./TrendCard.css";

/**
 * Pass `data` + `xLabels` for a fixed series, or `ranges`
 * ([{ id, label, data, xLabels }]) to get a time-range dropdown.
 */
export default function TrendCard({
  icon: Icon, color, title, large = false, ranges, empty = "No data available", ...chart
}) {
  const [rangeId, setRangeId] = useState(ranges?.[0].id);
  const range = ranges?.find((r) => r.id === rangeId);
  const series = range ? { data: range.data, xLabels: range.xLabels } : {};
  const noData = !ranges && !chart.data?.length;

  return (
    <section className="card trend">
      <header>
        <h2 style={{ "--c": color }}><Icon size={22} /> {title}</h2>
        {ranges && (
          <RangeSelect options={ranges} value={rangeId} onChange={setRangeId} label={`${title} time range`} />
        )}
      </header>

      {noData ? (
        <div className="chart-empty">{empty}</div>
      ) : (
        <div className={large ? "chart-wrap chart--lg" : "chart-wrap"}>
          <Chart
            color={color}
            title={`${title}, ${(range?.label ?? "all readings").toLowerCase()}`}
            {...chart}
            {...series}
          />
        </div>
      )}
    </section>
  );
}
