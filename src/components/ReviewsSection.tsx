import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { text: "Good home cooked food in Sholinganallur. Tastes exactly like what my mom makes!", author: "Priya K." },
  { text: "Best food at the best price. I order from here almost every day for lunch.", author: "Rajesh M." },
  { text: "Feels like eating at home. The sambar and rasam are absolutely authentic.", author: "Deepa S." },
];

const ReviewsSection = () => {
  return (
    <section className="py-[15vh] px-6 md:px-[10vw] bg-muted/50">
      <div className="text-center mb-16">
        <p className="font-accent text-primary text-base mb-3">What Our Customers Say</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-4">
          Customer Reviews
        </h2>
        <div className="flex items-center justify-center gap-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-primary fill-primary" />
            ))}
          </div>
          <span className="text-lg font-semibold text-foreground">4.8 / 5</span>
          <span className="text-muted-foreground">(39 Reviews)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {reviews.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-2xl p-8 shadow-soft"
          >
            <div className="flex mb-4">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-4 h-4 text-primary fill-primary" />
              ))}
            </div>
            <p className="font-accent text-foreground text-lg leading-relaxed mb-6">"{r.text}"</p>
            <p className="text-sm font-medium text-muted-foreground">— {r.author}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSection;
