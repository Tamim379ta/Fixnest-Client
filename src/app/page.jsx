import Link from "next/link";

const categories = ["Cleaning", "Plumbing", "Electrical", "AC Repair"];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl space-y-12 p-6">
      <nav className="flex items-center justify-between">
        <span className="text-xl font-bold text-blue-600">FixNest</span>
        <div className="flex gap-4">
          <Link href="/services">Services</Link>
          <Link href="/login">Log in</Link>
        </div>
      </nav>

      <section className="space-y-4 rounded-2xl bg-blue-600 px-6 py-16 text-center text-white">
        <h1 className="text-3xl font-bold sm:text-5xl">Home services, booked in minutes</h1>
        <p>Find a local provider, pick a time and pay online.</p>
        <Link href="/services" className="inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-600">
          Browse services
        </Link>
      </section>

      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {categories.map((c) => (
          <div key={c} className="rounded-xl border p-6 text-center font-semibold shadow-sm">{c}</div>
        ))}
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {["1. Choose a service", "2. Book a time slot", "3. Pay securely"].map((step) => (
          <div key={step} className="rounded-xl bg-blue-50 p-6 text-blue-900">{step}</div>
        ))}
      </section>
    </main>
  );
}