"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("sending");
    setErrorMsg("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setStatus("error");
      setErrorMsg(error.message);
    } else {
      setStatus("sent");
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 safe-top safe-bottom">
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-2xl font-bold text-white">
            ST
          </div>
          <h1 className="font-display text-3xl font-bold text-ink">Spartan Trainer</h1>
          <p className="mt-2 text-ink-dim">Train for the mud. Track every mile.</p>
        </div>

        {status === "sent" ? (
          <div className="rounded-card border border-border bg-bg-card p-5 text-center">
            <p className="text-ink">Check your email.</p>
            <p className="mt-1 text-sm text-ink-dim">
              We sent a sign-in link to <span className="text-ink">{email}</span>. Tap it on this device to log
              in.
            </p>
            <Button variant="secondary" className="mt-4 w-full" onClick={() => setStatus("idle")}>
              Use a different email
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {status === "error" ? <p className="text-sm text-danger">{errorMsg}</p> : null}
            <Button type="submit" className="w-full" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Magic Link"}
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
