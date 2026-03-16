import { Phone } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer>
      {/* Final CTA Bar */}
      <div className="bg-primary px-6 md:px-[10vw] py-12 text-center">
        <h3 className="font-display text-2xl md:text-3xl font-semibold text-primary-foreground mb-4">
          Hungry? Call Now and Enjoy Home-Style Meals Today.
        </h3>
        <motion.a
          href="tel:+918838684126"
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 bg-primary-foreground text-foreground px-8 py-4 rounded-full font-medium text-lg shadow-soft hover:bg-primary-foreground/90 transition-colors"
        >
          <Phone className="w-5 h-5" />
          +91 88386 84126
        </motion.a>
      </div>

      {/* Footer Content */}
      <div className="bg-foreground text-primary-foreground/70 px-6 md:px-[10vw] py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div>
            <h4 className="font-display text-lg font-semibold text-primary-foreground mb-4">HOTEL OMR – Suvai Aruvi</h4>
            <p className="text-sm leading-relaxed">
              Authentic home-style South Indian meals loved by locals across Sholinganallur and the OMR corridor.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-primary-foreground mb-4">Contact</h4>
            <p className="text-sm mb-1">W65M+F2H Lakshmi Nagar, S 2nd St</p>
            <p className="text-sm mb-1">Sholinganallur, Chennai 600119</p>
            <p className="text-sm mb-1">Phone: +91 88386 84126</p>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-primary-foreground mb-4">Hours</h4>
            <p className="text-sm mb-1">Open Daily</p>
            <p className="text-sm">Closes at 10 PM</p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} HOTEL OMR – Suvai Aruvi. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
