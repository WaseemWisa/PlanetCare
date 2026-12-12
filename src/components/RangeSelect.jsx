import { ChevronDown } from "lucide-react";
import "./RangeSelect.css";

/** Accessible native <select> with a custom look. options: [{ id, label }] */
export default function RangeSelect({ options, value, onChange, label = "Time range" }) {
  return (
    <label className="range">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.id} value={o.id}>{o.label}</option>
        ))}
      </select>
      <ChevronDown size={14} aria-hidden="true" />
    </label>
  );
}
