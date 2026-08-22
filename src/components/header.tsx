import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { useBooking } from "@/components/booking-context";
import { nav } from "@/lib/site-data";
import { cn } from "@/lib/utils";

function navActive(to: string, pathname: string) {
  if (to === "/") return pathname === "/";
  if (to === "/projects/new") return pathname === "/projects/new";
  if (to === "/projects") {
    return (
      pathname === "/projects" ||
      (pathname.startsWith("/projects/") && pathname !== "/projects/new")
    );
  }
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Header() {
  const { setOpen } = useBooking();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  return (
    <header className={cn("site-header sticky top-0 z-50", scrolled && "is-scrolled")}>
      <div className="h-1 bg-gradient-to-r from-signal-dark to-ember" aria-hidden="true" />
      <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-6 py-4 md:px-12">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = navActive(item.to, pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 text-sm font-medium text-parchment/85 transition-colors duration-150 hover:text-signal",
                  "after:absolute after:bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-signal after:transition-[width] after:duration-200",
                  "hover:after:w-full",
                  active && "text-signal after:w-full",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <button type="button" className="btn-brand hidden sm:inline-flex" onClick={() => setOpen(true)}>
            Book Appointment
          </button>
          <button
            type="button"
            className="flex size-11 items-center justify-center text-parchment lg:hidden"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu((v) => !v)}
          >
            {menu ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="border-t border-parchment/10 bg-obsidian lg:hidden">
          <nav className="flex flex-col px-6 py-2" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex min-h-12 items-center border-b border-parchment/10 text-base text-parchment last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              className="btn-brand mt-5 mb-4 self-start"
              onClick={() => {
                setMenu(false);
                setOpen(true);
              }}
            >
              Book Appointment
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
