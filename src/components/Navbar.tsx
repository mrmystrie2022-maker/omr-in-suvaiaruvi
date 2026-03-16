import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MapPin, Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "Catering", href: "#catering" },
  { label: "Location", href: "#location" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-card/90 backdrop-blur-lg shadow-soft"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-[10vw] py-4">
          <a href="#" className={`font-display font-semibold text-lg ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
            Suvai Aruvi
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  scrolled ? "text-foreground/70" : "text-primary-foreground/70"
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+918838684126"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium shadow-warm hover:bg-primary/90 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 bg-card pt-20 px-6"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl font-semibold text-foreground"
                >
                  {l.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-6">
                <a
                  href="tel:+918838684126"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-4 rounded-full font-medium text-lg shadow-warm"
                >
                  <Phone className="w-5 h-5" />
                  Call to Order
                </a>
                <a
                  href="https://maps.google.com/?q=W65M+F2H+Sholinganallur+Chennai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-6 py-4 rounded-full font-medium text-lg"
                >
                  <MapPin className="w-5 h-5" />
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card/95 backdrop-blur-lg border-t border-border px-4 py-3 flex gap-3">
        <a
          href="tel:+918838684126"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-full font-medium shadow-warm"
        >
          <Phone className="w-4 h-4" />
          Call to Order
        </a>
        <a
          href="https://maps.google.com/?q=W65M+F2H+Sholinganallur+Chennai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-5 py-3 rounded-full font-medium"
        >
          <MapPin className="w-4 h-4" />
        </a>
      </div>
    </>
  );
};

export default Navbar;
