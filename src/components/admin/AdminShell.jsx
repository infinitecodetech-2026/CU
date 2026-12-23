import { useLocation, useNavigate, Link } from "@tanstack/react-router";
import {
  CalendarDays,
  ExternalLink,
  FolderOpen,
  Images,
  LogOut,
  Newspaper,
  Users,
} from "lucide-react";
import { BrandMark } from "@/components/site/Brand";
import { useData } from "@/lib/store";

const NAV = [
  { to: "/admin", label: "Hero Banners", icon: Images },
  { to: "/admin/gallery", label: "Gallery & Media", icon: FolderOpen },
  { to: "/admin/events", label: "Events & Registrations", icon: CalendarDays },
  { to: "/admin/articles", label: "Articles & Messages", icon: Newspaper },
  { to: "/admin/directory", label: "Member Directory", icon: Users },
];

export default function AdminShell({ children }) {
  const { admin, logoutAdmin } = useData();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const signOut = () => {
    logoutAdmin();
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen bg-[#F4F6EE] lg:flex">
      <aside className="bg-[#26340F] text-white lg:sticky lg:top-0 lg:h-screen lg:w-[268px] lg:shrink-0">
        <div className="flex items-center gap-3 px-5 py-5">
          <BrandMark className="h-10 w-10" />
          <div>
            <p className="font-heading text-[12.5px] font-extrabold tracking-[0.16em] text-white">
              CU BATCH 18
            </p>
            <p className="font-heading text-[10.5px] uppercase tracking-[0.18em] text-gold-soft/80">
              Admin Dashboard
            </p>
          </div>
        </div>

        <div className="hidden px-5 lg:block">
          <Link
            to="/"
            className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-white/20 font-heading text-[11.5px] font-semibold text-white/85 transition hover:bg-white/10"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Back to Public Website
          </Link>
        </div>

        <nav className="mt-4 flex gap-1 overflow-x-auto px-3 pb-3 lg:mt-6 lg:flex-col lg:overflow-visible">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = item.to === "/admin" ? pathname === "/admin" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 font-heading text-[12.5px] font-medium transition ${
                  active
                    ? "bg-white/12 text-white"
                    : "text-white/60 hover:bg-white/5 hover:text-white/90"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
                {active && <span className="ml-auto hidden h-1.5 w-1.5 rounded-full bg-gold lg:block" />}
              </Link>
            );
          })}
        </nav>

        <div className="hidden px-5 pb-6 lg:block lg:absolute lg:bottom-0 lg:w-[268px]">
          <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
            <p className="font-heading text-[10.5px] uppercase tracking-[0.16em] text-white/40">
              Signed in as
            </p>
            <p className="mt-1 truncate font-heading text-[12px] font-semibold text-white/85">
              {admin?.email}
            </p>
            <button
              type="button"
              onClick={signOut}
              className="mt-3 inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-white/10 font-heading text-[11.5px] font-semibold text-white/80 transition hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#E1E6D6] bg-[#F4F6EE]/95 px-5 py-3 backdrop-blur">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#4E6929]" />
            <p className="font-heading text-[12px] font-semibold text-ink/60">
              Changes publish instantly to the public site
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E1E6D6] bg-white px-3 font-heading text-[11.5px] font-semibold text-ink/65 transition hover:text-olive"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Public site
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#26340F] px-3 font-heading text-[11.5px] font-semibold text-white transition hover:bg-[#3A4F1E] lg:hidden"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </header>

        <main className="px-5 py-6">{children}</main>
      </div>
    </div>
  );
}