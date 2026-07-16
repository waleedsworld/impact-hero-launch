import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RegistrationDialog } from "@/components/RegistrationDialog";
import { cn } from "@/lib/utils";

const links = [
  { label: "Why Us", href: "#why-compete" },
  { label: "Details", href: "#details" },
  { label: "Highlights", href: "#highlights" },
  { label: "Register", href: "#register" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/80"
          : "bg-transparent"
      )}
    >
      <nav className="container mx-auto flex h-16 items-center justify-between px-4 md:h-20">
        {/* Wordmark */}
        <button
          onClick={() => go("#top")}
          className={cn(
            "font-headline text-2xl font-black uppercase tracking-tight transition-colors md:text-3xl",
            scrolled ? "text-foreground" : "text-white"
          )}
        >
          DC34<span className="text-primary">.</span>
        </button>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className={cn(
                "font-body text-sm font-semibold uppercase tracking-wide transition-colors hover:text-primary",
                scrolled ? "text-foreground" : "text-white/90"
              )}
            >
              {link.label}
            </button>
          ))}
          <Button variant="hero" size="sm" onClick={() => setDialogOpen(true)}>
            Register Now
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center md:hidden",
            scrolled ? "text-foreground" : "text-white"
          )}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          "overflow-hidden border-t border-border bg-background transition-all duration-300 md:hidden",
          menuOpen ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-1 px-4 py-4">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className="py-3 text-left font-body text-base font-semibold uppercase tracking-wide text-foreground hover:text-primary"
            >
              {link.label}
            </button>
          ))}
          <Button
            variant="hero"
            size="lg"
            className="mt-2"
            onClick={() => {
              setMenuOpen(false);
              setDialogOpen(true);
            }}
          >
            Register Now
          </Button>
        </div>
      </div>

      <RegistrationDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </header>
  );
};

export default Navbar;
