"use client";
import { useAuth } from "@/context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  return <h1 className="p-6 text-2xl">Welcome {user?.name} ({user?.role})</h1>;
}