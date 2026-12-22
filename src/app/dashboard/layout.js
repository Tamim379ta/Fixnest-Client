"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { api, useAuth } from "@/context/AuthContext";

const menus = {
  customer: ["bookings"],
  provider: ["bookings", "services"],
  admin: ["users", "payments"],
};

export default function DashboardLayout({ children }) {
  const { user, setUser, loading } = useAuth();
  const path = usePathname();
  const router = useRouter();
  const allowed = user && path.startsWith(`/dashboard/${user.role}`);

  useEffect(() => {
    if (loading) return;
    if (!user) router.replace(`/login?redirect=${encodeURIComponent(path)}`);
    else if (!allowed) router.replace(`/dashboard/${user.role}`);
  }, [user, loading, allowed, path, router]);

  async function logout() {
    await api("/auth/logout", "POST");
    window.location.href = "/login"; // full reload clears the user
  }

  if (!allowed) return <p className="p-6">Loading...</p>;
  const base = `/dashboard/${user.role}`;

  return (
    <div className="mx-auto max-w-5xl space-y-4 p-4">
      <nav className="flex flex-wrap gap-4 border-b pb-3 capitalize">
        <Link href={base}>Overview</Link>
        {menus[user.role].map((tab) => <Link key={tab} href={`${base}/${tab}`}>{tab}</Link>)}
        <Link href="/services">Browse</Link>
        <button onClick={logout} className="ml-auto text-red-500">Logout</button>
      </nav>
      {children}
    </div>
  );
}