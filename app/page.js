import localFont from "next/font/local";

const displayFont = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-[var(--page)]">
      <section className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-20 sm:px-10 lg:py-24">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] opacity-[0.035] blur-3xl"
        />

        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
          <div className="grid h-20 w-20 place-items-center text-[var(--accent)] drop-shadow-[0_0_18px_rgba(178,255,63,0.3)] sm:h-24 sm:w-24">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-full w-full"
            >
              <path d="m9.5 14.5-1.7 1.7a4 4 0 0 1-5.7-5.7l3.4-3.4a4 4 0 0 1 5.7 0" />
              <path d="m14.5 9.5 1.7-1.7a4 4 0 0 1 5.7 5.7l-3.4 3.4a4 4 0 0 1-5.7 0" />
              <path d="m8 12 8-8" />
            </svg>
          </div>

          <h1 className={`${displayFont.className} mt-5 text-5xl tracking-[-0.06em] text-[var(--text)] sm:text-6xl lg:text-7xl`}>
            shreebit<span className="text-[var(--accent)]">.</span>
          </h1>
          <p className="mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--muted-strong)] sm:text-2xl">
            Short links. Simple.
          </p>

          <form
            action="/shorten"
            method="get"
            className="mt-9 flex w-full max-w-3xl flex-col gap-3 rounded-[1.35rem] border border-[var(--line)] bg-[var(--input)] p-2 shadow-[0_0_45px_rgba(0,0,0,0.2)] sm:flex-row sm:items-center sm:pl-5"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--muted)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="ml-2 hidden h-6 w-6 shrink-0 sm:block"
            >
              <path d="m9.5 14.5-1.7 1.7a4 4 0 0 1-5.7-5.7l3.4-3.4a4 4 0 0 1 5.7 0" />
              <path d="m14.5 9.5 1.7-1.7a4 4 0 0 1 5.7 5.7l-3.4 3.4a4 4 0 0 1-5.7 0" />
              <path d="m8 12 8-8" />
            </svg>
            <input
              name="url"
              type="text"
              required
              aria-label="Long URL"
              placeholder="Paste your long URL..."
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-[var(--text)] outline-none placeholder:text-[var(--muted)] sm:px-2"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3.5 text-base font-bold text-[var(--accent-ink)] shadow-[0_0_22px_rgba(178,255,63,0.2)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--input)]"
            >
              Shorten
              <span aria-hidden="true" className="ml-3 text-xl leading-none">→</span>
            </button>
          </form>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-[var(--muted)] sm:gap-0">
            <li className="flex items-center gap-2 px-3">
              <span className="text-xl leading-none text-[var(--accent)]">ϟ</span>
              Fast
            </li>
            <li aria-hidden="true" className="hidden h-6 w-px bg-[var(--line)] sm:block" />
            <li className="flex items-center gap-2 px-3">
              <span className="text-lg leading-none text-[var(--accent)]">◇</span>
              Reliable
            </li>
            <li aria-hidden="true" className="hidden h-6 w-px bg-[var(--line)] sm:block" />
            <li className="flex items-center gap-2 px-3">
              <span className="text-lg leading-none text-[var(--accent)]">▥</span>
              Shareable
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
