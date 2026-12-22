"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, useAuth } from "@/context/AuthContext";

const input = "w-full rounded-lg border p-3";

export default function ServiceDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const router = useRouter();
  const [service, setService] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const tomorrow = new Date(Date.now() + 86400000).toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

  useEffect(() => {
    api(`/services/${id}`).then((d) => setService(d.service)).catch((e) => setError(e.message));
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    const { phone, ...form } = Object.fromEntries(new FormData(e.target));
    setBusy(true);
    setError("");
    try {
      const { booking } = await api("/bookings", "POST", { ...form, serviceId: id });
      const { url } = await api(`/bookings/${booking._id}/pay`, "POST", { phone });
      window.location.href = url;
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  if (!service) return <p className="p-6">{error || "Loading..."}</p>;

  return (
    <main className="mx-auto max-w-lg space-y-4 p-6">
      <h1 className="text-2xl font-bold">{service.title}</h1>
      <p>{service.description}</p>
      <p>{service.area} · by {service.provider?.name}</p>
      <p className="text-xl font-bold">৳{service.price}</p>
      {error && <p className="text-red-500">{error}</p>}

      {!user && (
        <button className={input} onClick={() => router.push(`/login?redirect=/services/${id}`)}>Log in to book</button>
      )}
      {user?.role === "customer" && (
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="date" name="date" min={tomorrow} required className={input} />
          <select name="slot" className={input}>
            {["09:00", "11:00", "14:00", "16:00"].map((s) => <option key={s}>{s}</option>)}
          </select>
          <input name="address" placeholder="Address" required minLength={5} className={input} />
          <input name="phone" placeholder="01XXXXXXXXX" pattern="01[0-9]{9}" required className={input} />
          <button disabled={busy} className="w-full rounded-lg bg-blue-600 p-3 text-white disabled:opacity-50">
            {busy ? "Please wait..." : "Book and pay"}
          </button>
        </form>
      )}
    </main>
  );
}