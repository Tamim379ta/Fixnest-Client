"use client";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function PaymentResult() {
  const ok = useParams().result === "success";
  return (
    <main className="space-y-4 p-10 text-center">
      <h1 className="text-2xl font-bold">{ok ? "Payment successful 🎉" : "Payment not completed"}</h1>
      <Link href="/dashboard/customer" className="text-blue-600">Go to my dashboard</Link>
    </main>
  );
}