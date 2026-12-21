"use client";

import { useState } from "react";

export default function UwGate() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/uw-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        window.location.reload();
        return;
      }
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Incorrect password.");
    } catch {
      setError("Network error. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-sm mx-auto">
      <form onSubmit={submit} className="bg-white rounded-xl border border-gold/20 p-6 space-y-4">
        <h1 className="heading-serif text-2xl text-navy">Underwriting tool</h1>
        <p className="text-sm text-charcoal/60">Enter the password to continue.</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          autoFocus
          className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 text-charcoal focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
        />
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
            {error}
          </div>
        )}
        <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-60">
          {busy ? "Checking..." : "Unlock"}
        </button>
      </form>
    </div>
  );
}
