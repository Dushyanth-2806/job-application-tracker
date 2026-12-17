import { useState } from "react";
import { STALE_DAYS } from "../stages";

function daysSince(date) {
  return Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
}

export default function Column({ stage, apps, landedId, onMove, onOpen, onDelete }) {
  const [over, setOver] = useState(false);
  const closed = stage.name === "Offer" || stage.name === "Rejected";

  const handleDrop = (e) => {
    e.preventDefault();
    setOver(false);
    const id = e.dataTransfer.getData("text/plain");
    if (id) onMove(id, stage.name);
  };

  return (
    <section
      className={`column ${over ? "over" : ""}`}
      style={{ "--stage": stage.color }}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={handleDrop}
    >
      <header className="column-head">
        <h2>{stage.name}</h2>
        <span className="count">{apps.length}</span>
      </header>

      <div className="column-body">
        {apps.length === 0 && <p className="empty">{stage.empty}</p>}

        {apps.map((a) => {
          const idle = daysSince(a.updatedAt || a.appliedDate);
          const stale = !closed && idle >= STALE_DAYS;
          return (
            <article
              key={a._id}
              className={`card ${landedId === a._id ? "landed" : ""}`}
              draggable
              tabIndex={0}
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", a._id);
                e.dataTransfer.effectAllowed = "move";
                e.currentTarget.classList.add("dragging");
              }}
              onDragEnd={(e) => e.currentTarget.classList.remove("dragging")}
              onClick={() => onOpen(a)}
              onKeyDown={(e) => e.key === "Enter" && onOpen(a)}
            >
              <h3>{a.company}</h3>
              <p className="role">{a.role}</p>
              <div className="card-foot">
                <span>Applied {new Date(a.appliedDate).toLocaleDateString()}</span>
                {stale && <span className="stale">No update in {idle} days</span>}
              </div>
              <button
                className="card-delete"
                aria-label={`Delete ${a.company}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(a._id);
                }}
              >
                ×
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
