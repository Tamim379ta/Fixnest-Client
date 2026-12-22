"use client";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, useAuth } from "@/context/AuthContext";

const input = "w-full rounded-lg border p-3";

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const { setUser } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(url, body) {
    setError("");
    setBusy(true);
    try {
      const { user } = await api(url, "POST", body);
      setUser(user);
      const back = new URLSearchParams(window.location.search).get("redirect");
      // only allow paths inside our own site
      router.push(back && /^\/(?![\/\\])/.test(back) ? back : `/dashboard/${user.role}`);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    send(`/auth/${mode}`, Object.fromEntries(new FormData(e.target)));
  }

  function setupGoogle() {
    window.google.accounts.id.initialize({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      callback: ({ credential }) => send("/auth/google", { credential }),
    });
    window.google.accounts.id.renderButton(document.getElementById("google-btn"), { width: 320 });
  }

  return (
    <main className="mx-auto max-w-sm space-y-4 p-6">
      <h1 className="text-2xl font-bold">{isRegister ? "Create account" : "Log in"}</h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        {isRegister && <input name="name" placeholder="Name" required minLength={2} className={input} />}
        <input name="email" type="email" placeholder="Email" required className={input} />
        <input name="password" type="password" placeholder="Password" required minLength={6} className={input} />
        {isRegister && (
          <select name="role" className={input}>
            <option value="customer">I need a service</option>
            <option value="provider">I provide services</option>
          </select>
        )}
        {error && <p className="text-red-500">{error}</p>}
        <button disabled={busy} className="w-full rounded-lg bg-blue-600 p-3 text-white disabled:opacity-50">
          {busy ? "Please wait..." : isRegister ? "Register" : "Log in"}
        </button>
      </form>

      <div id="google-btn" />
      <Script src="https://accounts.google.com/gsi/client" onReady={setupGoogle} />

      <Link href={isRegister ? "/login" : "/register"} className="text-blue-600">
        {isRegister ? "Already have an account? Log in" : "New here? Register"}
      </Link>
    </main>
  );
}