import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import cateringImg from "@/assets/catering.jpg";

const CateringSection = () => {
  return (
    <section className="py-[15vh] px-6 md:px-[10vw]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7"
        >
          <img
            src={cateringImg}
            alt="South Indian catering spread for events"
            className="rounded-2xl aspect-[16/10] object-cover shadow-elevated w-full"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5"
        >
          <p className="font-accent text-primary text-base mb-3">Beyond the Restaurant</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight text-foreground mb-6">
            Catering for{" "}
            <span className="font-accent text-primary">Your Events</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-[45ch] mb-8">
            From small family gatherings to office functions, we bring the same authentic home-style taste to your events. Freshly prepared, beautifully served.
          </p>
          <motion.a
            href="tel:+918838684126"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-lg shadow-warm hover:bg-primary/90 transition-colors"
          >
            <Phone className="w-5 h-5" />
            Call to Discuss Catering
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CateringSection;
