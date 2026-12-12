import { Leaf, Sprout, Droplets, TriangleAlert, CircleCheck } from "lucide-react";
import "./SystemStatus.css";

const STATUS = {
  healthy:  { label: "Healthy",  icon: Sprout,        note: "Your plant is doing great!",  overall: "All Systems Normal" },
  watering: { label: "Watering", icon: Droplets,      note: "Pump is watering your plant", overall: "Irrigation Running" },
  dry:      { label: "Dry",      icon: TriangleAlert, note: "Soil is dry – needs water",   overall: "Attention Needed" },
};

export default function SystemStatus({ pump, soilState }) {
  const dry = soilState === "DRY";
  const key = !dry ? "healthy" : pump === "ON" ? "watering" : "dry";
  const { label, icon: StatusIcon, note, overall } = STATUS[key];

  const items = [
    { text: `Pump: ${pump}`, ok: true },
    { text: `Soil Moisture: ${soilState}`, ok: !dry },
    { text: overall, ok: key === "healthy" },
  ];

  return (
    <section className={`card status status--${key}`}>
      <h2><Leaf size={22} className="g" /> System Status</h2>
      <div className="status__body">
        <div className="status__health">
          <div className="ring"><StatusIcon size={30} /><span>{label}</span></div>
          <p>{note}</p>
        </div>
        <ul>
          {items.map(({ text, ok }) => (
            <li key={text} className={ok ? "is-ok" : "is-warn"}>
              {ok ? <CircleCheck size={22} /> : <TriangleAlert size={22} />} {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
