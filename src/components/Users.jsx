"use client";
import { useAuth } from "@/context/AuthContext";
import useList from "./useList";

export default function Users() {
  const { user } = useAuth();
  const { list, status, run } = useList("/admin/users", "users");
  const update = (id, body) => run(`/admin/users/${id}`, "PATCH", body);

  return (
    <div className="space-y-3">
      <p>{status}</p>
      {list.map((u) => (
        <div key={u._id} className="flex flex-wrap items-center gap-3 rounded-xl border p-4">
          <p className="mr-auto">{u.name} · {u.email}</p>
          <select value={u.role} disabled={u._id === user._id} onChange={(e) => update(u._id, { role: e.target.value })} className="rounded-lg border p-1">
            {["customer", "provider", "admin"].map((r) => <option key={r}>{r}</option>)}
          </select>
          <button disabled={u._id === user._id} className="rounded-lg border px-3 py-1 disabled:opacity-40" onClick={() => update(u._id, { isBlocked: !u.isBlocked })}>
            {u.isBlocked ? "Unblock" : "Block"}
          </button>
        </div>
      ))}
    </div>
  );
}