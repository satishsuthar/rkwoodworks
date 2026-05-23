import { useState } from "react";
import { listLeads } from "../lib/api";

export default function AdminLeads() {
  const [pwd, setPwd] = useState("");
  const [leads, setLeads] = useState(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const onLoad = async (e) => {
    e?.preventDefault();
    setLoading(true);
    setErr("");
    try {
      const data = await listLeads(pwd);
      setLeads(data);
    } catch (e) {
      setErr("Wrong password or server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-ink-primary px-6 md:px-12 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl mb-2">Lead Inbox</h1>
        <p className="overline mb-8">R.K. Woodwork — Admin</p>

        {!leads && (
          <form onSubmit={onLoad} className="max-w-md space-y-4">
            <input
              type="password"
              placeholder="Admin password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              data-testid="admin-password-input"
              className="w-full bg-transparent border-b border-surfaceElevated focus:border-brand outline-none py-3 text-base"
            />
            <button
              type="submit"
              disabled={loading}
              data-testid="admin-login-button"
              className="bg-brand text-background hover:bg-brand-hover px-6 py-3 text-sm tracking-[0.2em] uppercase disabled:opacity-60"
            >
              {loading ? "Loading…" : "Sign In"}
            </button>
            {err && <p className="text-red-400 text-sm">{err}</p>}
          </form>
        )}

        {leads && (
          <div className="mt-4" data-testid="admin-leads-table">
            <p className="overline mb-4">{leads.length} lead(s)</p>
            <div className="overflow-x-auto luxury-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-ink-secondary border-b border-surfaceElevated">
                    <th className="p-3">When</th>
                    <th className="p-3">Name</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Project</th>
                    <th className="p-3">Source</th>
                    <th className="p-3">Message</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((l) => (
                    <tr key={l.id} className="border-b border-surfaceElevated/60 align-top">
                      <td className="p-3 whitespace-nowrap text-ink-muted">
                        {new Date(l.created_at).toLocaleString()}
                      </td>
                      <td className="p-3">{l.name}</td>
                      <td className="p-3">{l.phone}</td>
                      <td className="p-3">{l.email}</td>
                      <td className="p-3">{l.project_type || "—"}</td>
                      <td className="p-3">{l.source}</td>
                      <td className="p-3 max-w-xs">{l.message || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
