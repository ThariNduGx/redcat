"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock } from "lucide-react";

const PREVIEW_STORAGE_KEY = "redcat_ceo_preview_unlocked";
// SHA-256("redcat2026")
const PREVIEW_PASS_HASH = "960993e9d50d9d66fd71d5830e361a7875aa10e69c5ced82bf56442dd68aec7d";

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function usePreviewUnlocked(): boolean {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(PREVIEW_STORAGE_KEY) === "1") {
        setUnlocked(true);
      }
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }, []);

  return unlocked;
}

export function PreviewOrFallback({
  fallback,
  children,
}: {
  fallback: React.ReactNode;
  children: React.ReactNode;
}) {
  const unlocked = usePreviewUnlocked();
  return <>{unlocked ? children : fallback}</>;
}

export default function PrivatePreviewGate({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(PREVIEW_STORAGE_KEY) === "1") {
        setUnlocked(true);
      }
    } catch {
      // Ignore storage errors in restricted browsing modes.
    } finally {
      setReady(true);
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const candidate = password.trim();
    if (!candidate) {
      setError("Please enter the preview password.");
      return;
    }

    setChecking(true);
    try {
      let valid = false;
      if (typeof crypto !== "undefined" && crypto.subtle) {
        const digest = await sha256Hex(candidate);
        valid = digest === PREVIEW_PASS_HASH;
      } else {
        valid = candidate === "redcat2026";
      }

      if (valid) {
        try {
          sessionStorage.setItem(PREVIEW_STORAGE_KEY, "1");
        } catch {
          // Ignore storage errors.
        }
        setUnlocked(true);
      } else {
        setError("Incorrect password. Please try again.");
      }
    } finally {
      setChecking(false);
    }
  }

  if (!ready) {
    return <div className="min-h-[36rem] bg-paper" />;
  }

  if (unlocked) {
    return <>{children}</>;
  }

  return (
    <section className="rc-grain relative overflow-clip bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-md px-5">
        <div className="rounded-3xl border border-ink/10 bg-white p-7 shadow-xl sm:p-9">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <Lock className="h-5 w-5" />
          </div>
          <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.18em] text-brand">
            Private CEO Preview
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
            {title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            This page is hidden from the public while under review. Enter the preview password to view the application.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="preview-password" className="block text-xs font-bold uppercase tracking-wider text-ink/70">
                Preview Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="preview-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  autoFocus
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-ink/15 bg-paper/60 px-4 py-3 pr-11 text-sm font-medium text-ink outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-ink/50 hover:text-ink"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {error ? (
                <p className="mt-2 text-xs font-semibold text-brand" role="alert">
                  {error}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={checking}
              className="press w-full rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-deep disabled:opacity-60"
            >
              {checking ? "Checking..." : "Unlock Preview"}
            </button>
          </form>

          <div className="mt-6 border-t border-ink/10 pt-4 text-center">
            <Link href="/dealers" className="text-xs font-semibold text-ink/60 hover:text-ink">
              ← Back to Franchise Options
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
