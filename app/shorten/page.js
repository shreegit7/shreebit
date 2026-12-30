"use client";

import localFont from "next/font/local";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import React from "react";

const displayFont = localFont({
  src: "../fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

function ShortenForm() {
  const searchParams = useSearchParams();
  const initialUrl = searchParams.get("url") || "";
  const [url, setUrl] = React.useState(initialUrl);
  const [shortenedUrl, setShortenedUrl] = React.useState("");
  const [generated, setGenerated] = React.useState("");
  const [status, setStatus] = React.useState(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const generateUrl = async (event) => {
    event.preventDefault();

    const cleanUrl = url.trim();
    const cleanShortenedUrl = shortenedUrl.trim();

    if (!cleanUrl || !cleanShortenedUrl) {
      setStatus({
        type: "error",
        message: "Add both the long URL and the short name to continue.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: cleanUrl,
          shortenedUrl: cleanShortenedUrl,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setStatus({
          type: "error",
          message: result.message || "We could not create that link.",
        });
        return;
      }

      setGenerated(`${window.location.origin}/${cleanShortenedUrl}`);
      setUrl("");
      setShortenedUrl("");
      setStatus({
        type: "success",
        message: result.message || "Your short link is ready.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "The service is unavailable right now. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex-1 bg-[var(--page)]">
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-[0.035] blur-3xl"
        />
        <div className="relative mx-auto max-w-5xl px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--accent)]"
          >
            <span aria-hidden="true">←</span>
            Back to shreebit
          </Link>

          <div className="mt-12 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              Create a short link
            </p>
            <h1 className={`${displayFont.className} mt-4 text-5xl leading-[0.98] tracking-[-0.06em] text-[var(--text)] sm:text-6xl`}>
              Make it short.
              <span className="block text-[var(--accent)]">Keep it yours.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted-strong)]">
              Paste a destination, choose a memorable name, and get a link
              that is ready to share.
            </p>
          </div>

          <form
            onSubmit={generateUrl}
            className="mt-12 grid gap-3 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-3 shadow-[0_18px_50px_rgba(0,0,0,0.18)] lg:grid-cols-[1.3fr_.75fr_auto] lg:items-end"
          >
            <div className="rounded-xl bg-[var(--input)] px-5 py-4">
              <label
                htmlFor="long-url"
                className="block text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]"
              >
                Long URL
              </label>
              <input
                id="long-url"
                type="text"
                value={url}
                className="mt-2 w-full bg-transparent text-base font-medium text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
                placeholder="https://yourwebsite.com/article"
                onChange={(event) => setUrl(event.target.value)}
              />
            </div>

            <div className="rounded-xl bg-[var(--input)] px-5 py-4">
              <label
                htmlFor="short-name"
                className="block text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]"
              >
                Short name
              </label>
              <input
                id="short-name"
                type="text"
                value={shortenedUrl}
                className="mt-2 w-full bg-transparent text-base font-medium text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
                placeholder="launch"
                onChange={(event) => setShortenedUrl(event.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-[var(--accent)] px-7 py-5 text-base font-bold text-[var(--accent-ink)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--surface)] disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? "Creating..." : "Shorten"}
              <span aria-hidden="true" className="ml-2 text-lg">→</span>
            </button>
          </form>

          {status && (
            <p
              aria-live="polite"
              className={status.type === "success" ? "mt-4 text-sm font-semibold text-[var(--accent)]" : "mt-4 text-sm font-semibold text-rose-400"}
            >
              {status.message}
            </p>
          )}

          {generated && (
            <div className="mt-4 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Your link is ready
              </p>
              <a
                href={generated}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block break-all text-base font-bold text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4"
              >
                {generated}
              </a>
            </div>
          )}

          <div className="mt-20 border-t border-[var(--line)] pt-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
              Simple by design
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <span className="text-2xl font-black text-[var(--accent)]">01</span>
                <p className="mt-7 font-bold text-[var(--text)]">Paste</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Add the destination you want to share.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <span className="text-2xl font-black text-[var(--accent)]">02</span>
                <p className="mt-7 font-bold text-[var(--text)]">Name</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Choose a short ending people remember.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <span className="text-2xl font-black text-[var(--accent)]">03</span>
                <p className="mt-7 font-bold text-[var(--text)]">Share</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Send your clean link anywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function LoadingState() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[var(--page)]">
      <span className="text-sm font-semibold text-[var(--muted)]">
        Loading shreebit...
      </span>
    </main>
  );
}

export default function Shorten() {
  return (
    <React.Suspense fallback={<LoadingState />}>
      <ShortenForm />
    </React.Suspense>
  );
}
