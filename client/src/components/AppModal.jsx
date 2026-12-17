import { useEffect, useState } from "react";
import { STAGES } from "../stages";

const today = () => new Date().toISOString().slice(0, 10);

export default function AppModal({ app, onClose, onSave }) {
  const editing = Boolean(app);
  const [form, setForm] = useState({
    company: app?.company || "",
    role: app?.role || "",
    appliedDate: app ? new Date(app.appliedDate).toISOString().slice(0, 10) : today(),
    status: app?.status || "Applied",
    notes: app?.notes || "",
  });

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSave(form, app?._id);
  };

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <form className="modal" onMouseDown={(e) => e.stopPropagation()} onSubmit={submit}>
        <h2>{editing ? "Edit application" : "Add application"}</h2>

        <label>
          Company
          <input name="company" value={form.company} onChange={change} required autoFocus />
        </label>
        <label>
          Job role
          <input name="role" value={form.role} onChange={change} required />
        </label>

        <div className="row">
          <label>
            Date applied
            <input type="date" name="appliedDate" value={form.appliedDate} onChange={change} />
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={change}>
              {STAGES.map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
            </select>
          </label>
        </div>

        <label>
          Notes
          <textarea name="notes" rows="3" value={form.notes} onChange={change} placeholder="Recruiter name, salary range, next steps" />
        </label>

        <div className="modal-actions">
          <button type="button" className="ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="primary">
            {editing ? "Save changes" : "Add application"}
          </button>
        </div>
      </form>
    </div>
  );
}
