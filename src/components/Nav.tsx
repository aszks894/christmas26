import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { SITE } from "../content";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/memories", label: "Memories" },
  { to: "/moodboard", label: "Moodboard" },
  { to: "/fun-facts", label: "Quiz" },
  { to: "/letter", label: "Letter" },
  { to: "/playlist", label: "Playlist" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? "text-sky underline decoration-silver decoration-2 underline-offset-8" : "text-cream hover:text-sage"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-silver/40 bg-night/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8"
      >
        <NavLink to="/" className="font-display text-lg font-bold text-cream hover:text-sky">
          {SITE.navBrand}
        </NavLink>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-silver/50 text-cream md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-silver/30 bg-night px-5 py-3 md:hidden">
          <div className="flex flex-col">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base font-medium ${
                    isActive ? "text-sky" : "text-cream hover:text-sage"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
