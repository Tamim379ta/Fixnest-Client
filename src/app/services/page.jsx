"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/context/AuthContext";

const box = "rounded-lg border p-3";

export default function Services() {
  const [query, setQuery] = useState({ search: "", category: "", sort: "newest", page: 1 });
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false; 
    setData(null);
    setError("");
    api(`/services?${new URLSearchParams(query)}`)
      .then((d) => !ignore && setData(d))
      .catch((e) => !ignore && setError(e.message));
    return () => { ignore = true; };
  }, [query]);

  const change = (key, value) => setQuery({ ...query, page: 1, [key]: value });

  return (
    <main className="mx-auto max-w-5xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">Services</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        <input className={box} placeholder="Search..." value={query.search} onChange={(e) => change("search", e.target.value)} />
        <select className={box} value={query.category} onChange={(e) => change("category", e.target.value)}>
          <option value="">All categories</option>
          {["cleaning", "plumbing", "electrical", "ac-repair"].map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className={box} value={query.sort} onChange={(e) => change("sort", e.target.value)}>
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>

      {error && <p className="text-red-500">{error}</p>}
      {!data && !error && <p>Loading...</p>}
      {data?.services.length === 0 && <p>No services found.</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data?.services.map((s) => (
          <Link key={s._id} href={`/services/${s._id}`} className="rounded-xl border p-4">
            <h2 className="font-semibold">{s.title}</h2>
            <p>{s.category} · {s.area}</p>
            <p className="font-bold">৳{s.price}</p>
          </Link>
        ))}
      </div>

      {data?.totalPages > 1 && (
        <div className="flex items-center gap-3">
          <button className={box} disabled={query.page === 1} onClick={() => setQuery({ ...query, page: query.page - 1 })}>Previous</button>
          <span>{query.page} / {data.totalPages}</span>
          <button className={box} disabled={query.page >= data.totalPages} onClick={() => setQuery({ ...query, page: query.page + 1 })}>Next</button>
        </div>
      )}
    </main>
  );
}