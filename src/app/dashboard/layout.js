"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

export default function DashboardLayout({ children }) {
  const { user, loading } = useAuth();
  const path = usePathname();
  const router = useRouter();
  const allowed = user && path.startsWith(`/dashboard/${user.role}`);

  useEffect(() => {
    if (loading) return;
    if (!user) router.replace(`/login?redirect=${encodeURIComponent(path)}`);
    else if (!allowed) router.replace(`/dashboard/${user.role}`);
  }, [user, loading, allowed, path, router]);

  if (!allowed) return <p className="p-6">Loading...</p>;
  return children;
}