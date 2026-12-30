import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "shreebit. — Short links. Simple.",
  description: "Turn long URLs into clean, memorable links with shreebit.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
    >
      <body className="min-h-screen bg-[#050607] p-2 text-[var(--text)]">
        <div className="flex min-h-[calc(100svh-1rem)] flex-col overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--page)]">
          <Navbar />
          <div className="flex flex-1 flex-col">{children}</div>
          <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-[var(--line)] px-6 py-6 text-xs font-medium text-[var(--muted)] sm:px-10">
            <span>
              © {new Date().getFullYear()} shreebit
              <span className="text-[var(--accent)]">.</span>
            </span>
            <span className="hidden sm:block">Shorter URLs. A smarter web.</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
