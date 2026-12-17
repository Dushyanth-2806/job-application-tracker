const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api/applications";

const json = { "Content-Type": "application/json" };

async function check(res) {
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || "Request failed");
  }
  return res.json();
}

export const getApps = () => fetch(API).then(check);
export const createApp = (body) =>
  fetch(API, { method: "POST", headers: json, body: JSON.stringify(body) }).then(check);
export const updateApp = (id, body) =>
  fetch(`${API}/${id}`, { method: "PUT", headers: json, body: JSON.stringify(body) }).then(check);
export const deleteApp = (id) => fetch(`${API}/${id}`, { method: "DELETE" }).then(check);
