import { motion } from "framer-motion";
import { Check } from "lucide-react";
import aboutFood from "@/assets/about-food.jpg";

const highlights = [
  "Freshly cooked daily",
  "Authentic South Indian recipes",
  "Affordable pricing",
  "Loved by the neighborhood",
];

const AboutSection = () => {
  return (
    <section className="py-[15vh] px-6 md:px-[10vw]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5"
        >
          <p className="font-accent text-primary text-base mb-3">Our Story</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight text-foreground mb-6">
            A Taste of Home{" "}
            <br />
            <span className="font-accent text-primary">in Every Meal.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-[45ch] mb-8">
            We don't do 'fast food.' We do real food, served when you need it most. Freshly ground spices, recipes passed down through generations, and the warmth of a Sholinganallur kitchen.
          </p>
          <ul className="space-y-3">
            {highlights.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 text-foreground"
              >
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/10">
                  <Check className="w-3.5 h-3.5 text-accent" />
                </span>
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7 relative"
        >
          <img
            src={aboutFood}
            alt="Freshly made South Indian dosa"
            className="rounded-2xl aspect-[4/3] object-cover shadow-elevated w-full"
          />
          <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-elevated hidden md:block">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Daily Special</p>
            <p className="text-xl font-display font-semibold text-foreground">Traditional Meals</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
