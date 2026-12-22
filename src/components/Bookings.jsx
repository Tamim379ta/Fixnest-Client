"use client";
import { useAuth } from "@/context/AuthContext";
import useList from "./useList";

const btn = "rounded-lg border px-3 py-1";

export default function Bookings() {
  const { user } = useAuth();
  const { list, status, run } = useList("/bookings", "bookings");
  const isCustomer = user.role === "customer";
  const setStatus = (id, value) => run(`/bookings/${id}/status`, "PATCH", { status: value });

  async function pay(id) {
    const phone = window.prompt("Phone number (01XXXXXXXXX)");
    if (!phone) return;
    const data = await run(`/bookings/${id}/pay`, "POST", { phone });
    if (data) window.location.href = data.url;
  }

  function reschedule(e, id) {
    e.preventDefault();
    run(`/bookings/${id}`, "PUT", Object.fromEntries(new FormData(e.target)));
  }

  return (
    <div className="space-y-3">
      <p>{status}</p>
      {list.map((b) => (
        <div key={b._id} className="space-y-2 rounded-xl border p-4">
          <p className="font-semibold">{b.service?.title} · ৳{b.price}</p>
          <p>{b.date} at {b.slot} · {b.address}</p>
          <p>{isCustomer ? `Provider: ${b.provider?.name}` : `Customer: ${b.customer?.name}`}</p>
          <p>Status: <b>{b.status}</b> · Payment: {b.paid ? "Paid" : "Unpaid"}</p>
          <div className="flex flex-wrap gap-2">
            {isCustomer && b.status === "Pending" && <button className={btn} onClick={() => pay(b._id)}>Pay</button>}
            {isCustomer && ["Pending", "Paid"].includes(b.status) && <button className={btn} onClick={() => setStatus(b._id, "Cancelled")}>Cancel</button>}
            {!isCustomer && b.status === "Paid" && <button className={btn} onClick={() => setStatus(b._id, "Accepted")}>Accept</button>}
            {!isCustomer && b.status === "Paid" && <button className={btn} onClick={() => setStatus(b._id, "Cancelled")}>Decline</button>}
            {!isCustomer && b.status === "Accepted" && <button className={btn} onClick={() => setStatus(b._id, "Completed")}>Complete</button>}
          </div>
          {isCustomer && ["Pending", "Paid"].includes(b.status) && (
            <form onSubmit={(e) => reschedule(e, b._id)} className="flex flex-wrap gap-2">
              <input type="date" name="date" defaultValue={b.date} required className={btn} />
              <select name="slot" defaultValue={b.slot} className={btn}>
                {["09:00", "11:00", "14:00", "16:00"].map((s) => <option key={s}>{s}</option>)}
              </select>
              <input type="hidden" name="address" value={b.address} />
              <button className={btn}>Reschedule</button>
            </form>
          )}
        </div>
      ))}
    </div>
  );
}