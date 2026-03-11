import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="border-t border-white/5 bg-background py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h3 className="font-display font-bold text-xl tracking-[0.2em] uppercase text-foreground mb-4">
              LO KU NA MA
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              A cinematic universe defined by bold storytelling, atmospheric
              vision, and uncompromising artistic integrity. Every frame is a
              statement.
            </p>
          </div>
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
              Studio
            </h4>
            <ul className="space-y-2">
              {[
                { to: "/projects", label: "All Projects" },
                { to: "/about", label: "About" },
                { to: "/investor", label: "Investor Room" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>submissions@lknm.studio</li>
              <li>press@lknm.studio</li>
              <li className="pt-2 text-xs">Los Angeles · Tokyo · Berlin</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground tracking-wider">
            © {year} Lo KU Na Ma Cinematic Universe. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
          >
            Built with <Heart className="w-3 h-3 text-primary fill-primary" />{" "}
            using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
