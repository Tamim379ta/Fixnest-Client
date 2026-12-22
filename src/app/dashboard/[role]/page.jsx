"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "@/context/AuthContext";

export default function Overview() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/stats").then(setStats).catch((e) => setError(e.message)); }, []);

  if (!stats) return <p>{error || "Loading..."}</p>;
  const { byStatus, ...totals } = stats;

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-4">
        {Object.entries(totals).map(([name, value]) => (
          <div key={name} className="rounded-xl border p-4">
            <p className="capitalize">{name.replace("total", "total ")}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      {byStatus.length === 0 ? <p>No bookings yet.</p> : (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={byStatus}>
            <XAxis dataKey="_id" /><YAxis allowDecimals={false} /><Tooltip />
            <Bar dataKey="count" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}