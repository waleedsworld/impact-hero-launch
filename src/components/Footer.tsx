import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import { TOURNAMENT } from "@/lib/tournament";

const scrollTo = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-primary bg-accent text-accent-foreground">
      <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h3 className="mb-4 font-headline text-3xl font-black uppercase tracking-tight">
            {TOURNAMENT.name}
          </h3>
          <p className="mb-6 max-w-xs font-body text-sm leading-relaxed text-accent-foreground/70">
            {TOURNAMENT.tagline}. Where the region's best fastpitch teams come to compete,
            get seen, and chase the ring.
          </p>
          <p className="font-headline text-lg font-bold uppercase tracking-widest text-primary">
            {TOURNAMENT.hashtag}
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="mb-4 font-body text-xs font-bold uppercase tracking-widest text-accent-foreground/60">
            Explore
          </h4>
          <ul className="space-y-3 font-body text-sm">
            {[
              { label: "Why Compete", href: "#why-compete" },
              { label: "Tournament Details", href: "#details" },
              { label: "Highlights", href: "#highlights" },
              { label: "Register a Team", href: "#register" },
            ].map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="transition-colors hover:text-primary"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 font-body text-xs font-bold uppercase tracking-widest text-accent-foreground/60">
            Get in Touch
          </h4>
          <ul className="space-y-3 font-body text-sm">
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <a href={`mailto:${TOURNAMENT.email}`} className="hover:text-primary">
                {TOURNAMENT.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-primary" />
              <a href={`tel:${TOURNAMENT.phone.replace(/[^\d]/g, "")}`} className="hover:text-primary">
                {TOURNAMENT.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              <span>{TOURNAMENT.location}</span>
            </li>
          </ul>

          <div className="mt-6 flex gap-3">
            {[
              { Icon: Instagram, label: "Instagram" },
              { Icon: Facebook, label: "Facebook" },
              { Icon: Twitter, label: "Twitter" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center bg-primary text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-accent-foreground/10">
        <div className="container mx-auto px-4 py-6 text-center font-body text-xs uppercase tracking-widest text-accent-foreground/50">
          © {year} {TOURNAMENT.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
