import useAnimatedNumber from "../hooks/useAnimatedNumber";
import "./StatCard.css";

const decimals = (n) => (String(n).split(".")[1] || "").length;

/** tone: "blue" | "orange" | "purple" */
export default function StatCard({ icon: Icon, label, value, unit, pct, tone }) {
  const shown = useAnimatedNumber(value);
  const bar = useAnimatedNumber(pct);

  return (
    <section className={`card stat stat--${tone}`}>
      <div className="stat__top">
        <Icon size={34} strokeWidth={1.8} />
        <div>
          <span className="stat__label">{label}</span>
          <div className="stat__value">{shown.toFixed(decimals(value))}<small>{unit}</small></div>
        </div>
      </div>
      <div className="bar"><i style={{ width: `${Math.min(100, Math.max(0, bar))}%` }} /></div>
    </section>
  );
}
