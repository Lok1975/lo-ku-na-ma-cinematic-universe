import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, User, X } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Navbar() {
  const { login, clear, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home", ocid: "nav.home_link" },
    { to: "/projects", label: "Projects", ocid: "nav.projects_link" },
    { to: "/investor", label: "Investor", ocid: "nav.investor_link" },
    { to: "/about", label: "About", ocid: "nav.about_link" },
    { to: "/contact", label: "Contact", ocid: "nav.contact_link" },
  ] as const;

  const isActive = (to: string) =>
    to === "/" ? currentPath === "/" : currentPath.startsWith(to);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-sm overflow-hidden opacity-90 group-hover:opacity-100 transition-opacity">
            <img
              src="/assets/generated/lknm-logo-mark-transparent.dim_200x200.png"
              alt="LKNM"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-display font-bold text-sm tracking-[0.2em] uppercase text-foreground group-hover:text-primary transition-colors">
            LO KU NA MA
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid={link.ocid}
              className={`text-xs tracking-[0.15em] uppercase font-medium transition-colors ${
                isActive(link.to)
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isInitializing ? (
            <div className="w-20 h-8 bg-muted rounded animate-pulse" />
          ) : identity ? (
            <div className="hidden md:flex items-center gap-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <User className="w-3 h-3" />
                <span className="max-w-[100px] truncate">
                  {identity.getPrincipal().toString().slice(0, 10)}…
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={clear}
                data-ocid="nav.login_button"
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                <LogOut className="w-3 h-3 mr-1" />
                Logout
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              onClick={login}
              disabled={isLoggingIn}
              data-ocid="nav.login_button"
              className="hidden md:flex text-xs tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isLoggingIn ? (
                "Connecting…"
              ) : (
                <>
                  <LogIn className="w-3 h-3 mr-2" />
                  Login
                </>
              )}
            </Button>
          )}

          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-background/98 backdrop-blur-md">
          <nav className="flex flex-col py-4 px-6 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={link.ocid}
                onClick={() => setMobileOpen(false)}
                className={`py-3 text-sm tracking-[0.12em] uppercase font-medium transition-colors border-b border-white/5 last:border-0 ${
                  isActive(link.to) ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3">
              {identity ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    clear();
                    setMobileOpen(false);
                  }}
                  className="w-full justify-start text-xs"
                >
                  <LogOut className="w-3 h-3 mr-2" />
                  Logout
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => {
                    login();
                    setMobileOpen(false);
                  }}
                  className="w-full text-xs tracking-widest uppercase bg-primary text-primary-foreground"
                >
                  <LogIn className="w-3 h-3 mr-2" />
                  Login
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
