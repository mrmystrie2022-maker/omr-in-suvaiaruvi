import { motion } from "framer-motion";
import { Heart, IndianRupee, Users } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Authentic Home Taste",
    desc: "Food prepared with traditional recipes and freshly ground spices, just like home.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Prices",
    desc: "Quality meals without high restaurant prices. Great food, great value.",
  },
  {
    icon: Users,
    title: "Local Favorite",
    desc: "Trusted by residents and office workers around OMR for consistent quality.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-[15vh] px-6 md:px-[10vw]">
      <div className="text-center mb-16">
        <p className="font-accent text-primary text-base mb-3">The Difference</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
          Why Choose Us
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <f.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-3">{f.title}</h3>
            <p className="text-muted-foreground leading-relaxed max-w-[32ch] mx-auto">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
