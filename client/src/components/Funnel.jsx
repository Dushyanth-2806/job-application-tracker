import { useEffect, useState } from "react";
import { STAGES } from "../stages";

export default function Funnel({ apps }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(t);
  }, []);

  const total = apps.length;
  const counts = STAGES.map((s) => apps.filter((a) => a.status === s.name).length);

  return (
    <section className="funnel" aria-label="Pipeline summary">
      <div className="funnel-total">
        <span className="funnel-number">{total}</span>
        <span className="funnel-label">{total === 1 ? "application" : "applications"} tracked</span>
      </div>

      <div className="funnel-bar" role="img" aria-label="Share of applications by stage">
        {total === 0 && <div className="funnel-empty" />}
        {STAGES.map((s, i) => (
          <div
            key={s.name}
            className="funnel-seg"
            style={{
              background: s.color,
              width: ready && total ? `${(counts[i] / total) * 100}%` : "0%",
              transitionDelay: `${i * 110}ms`,
            }}
          />
        ))}
      </div>

      <ul className="funnel-legend">
        {STAGES.map((s, i) => (
          <li key={s.name}>
            <span className="dot" style={{ background: s.color }} />
            {s.name} <strong>{counts[i]}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
