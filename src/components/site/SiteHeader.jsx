import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { LockKeyhole, Menu, X } from "lucide-react";
import { BrandMark, BrandWordmark } from "./Brand";
import AdminLoginDialog from "./AdminLoginDialog";

const NAV = [
  { label: "Home", to: "/" },
  { label: "History", to: "/history" },
  { label: "Committee", to: "/committee" },
  { label: "Events", to: "/events" },
  { label: "Gallery", to: "/gallery" },
  { label: "Directory", to: "/directory" },
  { label: "Articles", to: "/articles" },
  { label: "In Memoriam", to: "/memoriam" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-cream/90 backdrop-blur-md">
      <div className="shell flex h-[74px] items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
          <BrandMark className="h-11 w-11" />
          <BrandWordmark />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`relative rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors ${
                isActive(item.to)
                  ? "text-olive"
                  : "text-ink/65 hover:bg-olive-soft/70 hover:text-olive"
              }`}
            >
              {item.label}
              {isActive(item.to) && (
                <span className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gold" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLoginOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-olive px-4 text-[13px] font-semibold text-white shadow-sm transition hover:bg-olive-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive/40 focus-visible:ring-offset-2"
          >
            <LockKeyhole className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Admin Login</span>
            <span className="sm:hidden">Admin</span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-ink/70 transition hover:text-olive lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-card lg:hidden">
          <nav className="shell grid grid-cols-2 gap-1 py-4" aria-label="Mobile navigation">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive(item.to)
                    ? "bg-olive-soft text-olive"
                    : "text-ink/70 hover:bg-olive-tint hover:text-olive"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <AdminLoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
    </header>
  );
}