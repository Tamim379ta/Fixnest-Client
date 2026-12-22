"use client";
import { useState } from "react";
import useList from "./useList";

const input = "w-full rounded-lg border p-2";

export default function MyServices() {
  const { list, status, run } = useList("/services/mine", "services");
  const [editing, setEditing] = useState(null);

  async function save(e) {
    e.preventDefault();
    const form = e.target;
    const body = Object.fromEntries(new FormData(form));
    body.price = Number(body.price);
    const ok = await run(editing ? `/services/${editing._id}` : "/services", editing ? "PUT" : "POST", body);
    if (ok) { setEditing(null); form.reset(); }
  }

  return (
    <div className="space-y-3">
      <form key={editing?._id || "new"} onSubmit={save} className="grid gap-2 sm:grid-cols-2">
        <input name="title" placeholder="Title" defaultValue={editing?.title} required minLength={3} className={input} />
        <select name="category" defaultValue={editing?.category} className={input}>
          {["cleaning", "plumbing", "electrical", "ac-repair"].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="price" type="number" min={10} placeholder="Price" defaultValue={editing?.price} required className={input} />
        <input name="area" placeholder="Area" defaultValue={editing?.area} required minLength={2} className={input} />
        <textarea name="description" placeholder="Description" defaultValue={editing?.description} required minLength={10} className={`${input} sm:col-span-2`} />
        <button className="rounded-lg bg-blue-600 p-2 text-white">{editing ? "Update" : "Add service"}</button>
        {editing && <button type="button" className={input} onClick={() => setEditing(null)}>Cancel edit</button>}
      </form>
      <p>{status}</p>
      {list.map((s) => (
        <div key={s._id} className="flex flex-wrap items-center gap-3 rounded-xl border p-4">
          <p className="mr-auto">{s.title} · ৳{s.price} · {s.area}</p>
          <button onClick={() => setEditing(s)}>Edit</button>
          <button className="text-red-500" onClick={() => window.confirm("Delete this service?") && run(`/services/${s._id}`, "DELETE")}>Delete</button>
        </div>
      ))}
    </div>
  );
}