"use client";
import useList from "./useList";

export default function Payments() {
  const { list, status } = useList("/admin/payments", "payments");

  return (
    <div className="overflow-x-auto">
      <p>{status}</p>
      <table className="w-full text-left">
        <thead><tr><th>Customer</th><th>Amount</th><th>Status</th><th>Transaction ID</th></tr></thead>
        <tbody>
          {list.map((p) => (
            <tr key={p._id} className="border-t">
              <td className="p-2">{p.customer?.name}</td><td>৳{p.amount}</td><td>{p.status}</td><td>{p.tranId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}