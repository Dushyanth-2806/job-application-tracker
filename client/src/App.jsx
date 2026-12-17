import { useEffect, useMemo, useState } from "react";
import { getApps, createApp, updateApp, deleteApp } from "./api";
import { STAGES } from "./stages";
import Funnel from "./components/Funnel";
import Column from "./components/Column";
import AppModal from "./components/AppModal";

export default function App() {
  const [apps, setApps] = useState([]);
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(null); // null | { app } 
  const [landedId, setLandedId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setApps(await getApps());
      setError("");
    } catch {
      setError("Can't reach the server. Start it with `npm run dev` in the server folder.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return apps;
    return apps.filter((a) => a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q));
  }, [apps, query]);

  const move = async (id, status) => {
    const current = apps.find((a) => a._id === id);
    if (!current || current.status === status) return;
    setApps((list) => list.map((a) => (a._id === id ? { ...a, status, updatedAt: new Date().toISOString() } : a)));
    setLandedId(id);
    setTimeout(() => setLandedId(null), 700);
    try {
      await updateApp(id, { status });
    } catch {
      load();
    }
  };

  const save = async (form, id) => {
    try {
      if (id) await updateApp(id, form);
      else await createApp(form);
      setModal(null);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this application?")) return;
    setApps((list) => list.filter((a) => a._id !== id));
    try {
      await deleteApp(id);
    } catch {
      load();
    }
  };

  return (
    <div className="page">
      <header className="top">
        <h1>Where I applied</h1>
        <div className="tools">
          <input
            className="search"
            type="search"
            placeholder="Search company or role"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search applications"
          />
          <button className="primary" onClick={() => setModal({ app: null })}>
            Add application
          </button>
        </div>
      </header>

      <Funnel apps={apps} />

      {error && <p className="error" role="alert">{error}</p>}
      {loading && <p className="muted">Loading your applications…</p>}

      {!loading && apps.length === 0 && !error && (
        <p className="muted first">No applications yet. Add the first one to start your pipeline.</p>
      )}

      <main className="board">
        {STAGES.map((s) => (
          <Column
            key={s.name}
            stage={s}
            apps={visible.filter((a) => a.status === s.name)}
            landedId={landedId}
            onMove={move}
            onOpen={(app) => setModal({ app })}
            onDelete={remove}
          />
        ))}
      </main>

      {modal && <AppModal app={modal.app} onClose={() => setModal(null)} onSave={save} />}
    </div>
  );
}
