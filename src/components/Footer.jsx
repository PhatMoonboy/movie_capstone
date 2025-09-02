import { useState } from "react";
import { Link } from "react-router-dom";

/**
 * Movie Footer Component
 * - Pure React + TailwindCSS
 * - Internal links use react-router-dom <Link>
 * - Accessible, responsive, dark-mode ready
 *
 * Props (all optional):
 * - brandName: string -> shown next to logo
 * - logo: ReactNode -> custom logo node (SVG/IMG). If omitted, uses built-in SVG.
 * - sections: Array<{ title: string, links: Array<{ label: string, to?: string, href?: string, external?: boolean }> }>
 * - socials: Array<{ label: string, href: string, icon?: ReactNode }>
 * - onSubscribe: (email: string) => Promise<void> | void
 */
export default function Footer({
  brandName = "BC85 MOVIE",
  logo,
  sections,
  socials,
  onSubscribe,
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(
    /** @type {"idle"|"loading"|"success"|"error"} */ ("idle")
  );
  const year = new Date().getFullYear();

  const defaultSections = [
    {
      title: "Explore",
      links: [
        { label: "Now Showing", to: "/now-playing" },
        { label: "Coming Soon", to: "/coming-soon" },
        { label: "Top Rated", to: "/top-rated" },
        { label: "News", to: "/news" },
      ],
    },
    {
      title: "Genres",
      links: [
        { label: "Action", to: "/genre/action" },
        { label: "Drama", to: "/genre/drama" },
        { label: "Comedy", to: "/genre/comedy" },
        { label: "Sci‑Fi", to: "/genre/scifi" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Sign In", to: "/login" },
        { label: "Register", to: "/register" },
        { label: "My Tickets", to: "/tickets" },
        { label: "Settings", to: "/settings" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", to: "/about" },
        { label: "Contact", to: "/contact" },
        { label: "Terms of Service", to: "/terms" },
        { label: "Privacy Policy", to: "/privacy" },
      ],
    },
  ];

  const defaultSocials = [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "X (Twitter)", href: "#" },
  ];

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    try {
      setStatus("loading");
      if (onSubscribe) {
        await onSubscribe(email);
      } else {
        // fallback demo
        await new Promise((r) => setTimeout(r, 600));
      }
      setStatus("success");
      setEmail("");
    } catch (_) {
      setStatus("error");
    }
  }

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300">
      {/* Top */}
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">
          {/* Brand + subscribe */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400 to-red-500 shadow-sm flex items-center justify-center">
                {logo ?? <FilmReelIcon className="h-6 w-6 text-white" />}
              </div>
              <div className="text-lg font-semibold tracking-wide text-zinc-900 dark:text-white">
                {brandName}
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Stream trailers, book tickets, and dive into curated collections.
              New releases every week—stay in the loop!
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubmit} className="mt-5">
              <label
                htmlFor="footer-email"
                className="block text-xs font-medium text-zinc-500 dark:text-zinc-400"
              >
                Subscribe for weekly highlights
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500/70"
                  aria-invalid={status === "error"}
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:opacity-60"
                >
                  {status === "loading" ? "Subscribing..." : "Subscribe"}
                </button>
              </div>
              {status === "error" && (
                <p className="mt-2 text-xs text-red-500">
                  Please enter a valid email.
                </p>
              )}
              {status === "success" && (
                <p className="mt-2 text-xs text-emerald-600">
                  Thanks! You're on the list.
                </p>
              )}
            </form>

            {/* Stores badges (placeholder) */}
            <div className="mt-6 flex gap-3">
              <StoreBadge label="App Store" />
              <StoreBadge label="Google Play" />
            </div>
          </div>

          {/* Link sections */}
          <nav className="md:col-span-7 lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {(sections ?? defaultSections).map((sec) => (
              <div key={sec.title}>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white tracking-wide">
                  {sec.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {sec.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? (
                        <Link
                          to={l.to}
                          className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                        >
                          {l.label}
                        </Link>
                      ) : (
                        <a
                          href={l.href || "#"}
                          target={l.external ? "_blank" : undefined}
                          rel={l.external ? "noreferrer noopener" : undefined}
                          className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                        >
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-zinc-200 dark:border-zinc-800" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            © {year} {brandName}. All rights reserved.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {(socials ?? defaultSocials).map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition"
              >
                {s.icon ?? <DefaultSocialIcon label={s.label} />}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <a
            href="#top"
            className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-amber-600"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

function FilmReelIcon({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 100 20h6a2 2 0 100-4h-2a4 4 0 110-8 4 4 0 014 4v2a2 2 0 104 0v-2A12 12 0 0012 2zm-4 10a2 2 0 114 0 2 2 0 01-4 0zm8 0a2 2 0 114 0 2 2 0 01-4 0zM6 6a2 2 0 114 0 2 2 0 01-4 0zm0 8a2 2 0 110 4 2 2 0 010-4z" />
    </svg>
  );
}

function DefaultSocialIcon({ label }) {
  // Minimal glyphs per label to avoid extra icon deps
  const map = {
    Facebook: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 text-zinc-600 dark:text-zinc-400 group-hover:text-amber-600"
      >
        <path d="M13 22V12h3.5l.5-4H13V6.5c0-1 .2-1.5 1.6-1.5H17V1.2C16.5 1.1 15.3 1 14 1c-3 0-5 1.8-5 5.1V8H6v4h3v10h4z" />
      </svg>
    ),
    Instagram: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 text-zinc-600 dark:text-zinc-400 group-hover:text-amber-600"
      >
        <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5A5.5 5.5 0 1112 19a5.5 5.5 0 010-11.5zm0 2A3.5 3.5 0 1015.5 13 3.5 3.5 0 0012 7.5zM18 6.5a1 1 0 110 2 1 1 0 010-2z" />
      </svg>
    ),
    YouTube: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 text-zinc-600 dark:text-zinc-400 group-hover:text-amber-600"
      >
        <path d="M23 12s0-3-.4-4.4a3 3 0 00-2.1-2.1C18.9 5 12 5 12 5s-6.9 0-8.5.5a3 3 0 00-2.1 2.1C1 9 1 12 1 12s0 3 .4 4.4a3 3 0 002.1 2.1C4.9 19 12 19 12 19s6.9 0 8.5-.5a3 3 0 002.1-2.1C23 15 23 12 23 12zM10 15.5v-7l6 3.5-6 3.5z" />
      </svg>
    ),
    "X (Twitter)": (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 text-zinc-600 dark:text-zinc-400 group-hover:text-amber-600"
      >
        <path d="M3 3l7.7 9.5L3 21h3.2l5.5-6.5L16.8 21H21l-7.7-9.6L21 3h-3.2l-5 5.8L6.8 3H3z" />
      </svg>
    ),
  };
  return (
    map[label] || (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 text-zinc-600 dark:text-zinc-400 group-hover:text-amber-600"
      >
        <circle cx="12" cy="12" r="10" />
      </svg>
    )
  );
}

function StoreBadge({ label = "App Store" }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm0 4v10h16V8H4z" />
      </svg>
      <span>{label}</span>
    </a>
  );
}
