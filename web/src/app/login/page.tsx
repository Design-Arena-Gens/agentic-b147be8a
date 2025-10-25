"use client";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/login", { method: "POST", body: JSON.stringify({ email, password }) });
    if (!res.ok) {
      setError("Invalid credentials");
      return;
    }
    window.location.href = "/";
  }

  return (
    <main className="min-h-screen grid place-items-center bg-pastel-cream p-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-xl border bg-white p-6 space-y-3">
        <h1 className="font-serif text-2xl">Sign in</h1>
        {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
        <div>
          <label htmlFor="email" className="text-sm">Email</label>
          <input id="email" className="mt-1 w-full rounded-md border px-3 py-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="password" className="text-sm">Password</label>
          <input id="password" className="mt-1 w-full rounded-md border px-3 py-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button className="w-full rounded-full bg-accent px-5 py-2 text-white">Sign in</button>
        <p className="text-xs text-neutral-600">Demo users: alice@example.com / pass123, admin@example.com / admin123</p>
      </form>
    </main>
  );
}
