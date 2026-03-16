import { motion } from "framer-motion";
import { Phone, MapPin, Star, Utensils } from "lucide-react";
import heroMeal from "@/assets/hero-meal.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroMeal}
          alt="Authentic South Indian thali meal on banana leaf"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      </div>

      <div className="relative z-10 w-full px-6 md:px-[10vw] py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-accent text-primary text-lg mb-4">
            HOTEL OMR – Suvai Aruvi
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-primary-foreground leading-[1.08] tracking-tight mb-6">
            Home-Style Food{" "}
            <br />
            <span className="font-accent text-primary">
              in the Heart of OMR
            </span>
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-[48ch] mb-10 font-body">
            Authentic South Indian meals cooked fresh every day. Loved by locals across Sholinganallur.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <motion.a
              href="tel:+918838684126"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-lg shadow-warm transition-colors hover:bg-primary/90"
            >
              <Phone className="w-5 h-5" />
              Call to Order
            </motion.a>
            <motion.a
              href="https://maps.google.com/?q=W65M+F2H+Sholinganallur+Chennai"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-primary-foreground/15 backdrop-blur-md text-primary-foreground px-8 py-4 rounded-full font-medium text-lg border border-primary-foreground/20 hover:bg-primary-foreground/25 transition-colors"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </motion.a>
          </div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-6 text-primary-foreground/70 text-sm"
          >
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-primary fill-primary" />
              4.8 Rating
            </span>
            <span className="flex items-center gap-1.5">
              <Utensils className="w-4 h-4 text-primary" />
              Authentic Taste
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary" />
              Sholinganallur Local Favorite
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
