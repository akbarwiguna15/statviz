"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"login" | "register">(
    searchParams.get("mode") === "register" ? "register" : "login"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();

    const { error } =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main>
      <nav className="px-14 py-6 border-b border-line">
        <Link href="/" className="font-display font-semibold text-xl">
          STAT<em className="not-italic text-brick">VIZ</em>
        </Link>
      </nav>

      <div className="min-h-[80vh] flex items-center justify-center px-10">
        <div className="w-[360px] bg-panel border border-line rounded p-8">
          <div className="flex font-mono text-[11.5px] uppercase mb-6 border-b border-line">
            <button
              onClick={() => setMode("login")}
              className={`pb-3 mr-6 ${
                mode === "login"
                  ? "text-ink border-b-2 border-brick"
                  : "text-ink-soft"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setMode("register")}
              className={`pb-3 mr-6 ${
                mode === "register"
                  ? "text-ink border-b-2 border-brick"
                  : "text-ink-soft"
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block font-mono text-[10.5px] uppercase tracking-wide text-ink-soft mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-line rounded-sm px-3 py-2.5 text-sm bg-white"
                placeholder="nama@institusi.ac.id"
              />
            </div>
            <div>
              <label className="block font-mono text-[10.5px] uppercase tracking-wide text-ink-soft mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-line rounded-sm px-3 py-2.5 text-sm bg-white"
                placeholder="••••••••••"
              />
            </div>

            {error && (
              <p className="text-xs text-brick font-mono">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="font-mono text-xs uppercase tracking-wide bg-brick text-white py-3 rounded-sm text-center disabled:opacity-60"
            >
              {loading
                ? "Memproses..."
                : mode === "login"
                ? "Masuk"
                : "Daftar"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
