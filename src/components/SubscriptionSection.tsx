import { motion } from "framer-motion";
import { Phone, Check, Truck } from "lucide-react";

const benefits = [
  "Fresh home-style meals daily",
  "Priority meal preparation",
  "Free delivery within 5 KM radius",
  "Affordable daily food option",
];

const SubscriptionSection = () => {
  return (
    <section className="py-[15vh] px-6 md:px-[10vw] bg-background">
      <div className="text-center mb-16">
        <p className="font-accent text-primary text-base mb-3">Save More Every Month</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
          Monthly Meal Plan
        </h2>
        <p className="text-muted-foreground mt-4 max-w-[52ch] mx-auto text-lg font-body">
          Enjoy fresh home-style meals every day with our monthly food subscription. Perfect for students, working professionals, and families near OMR.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md mx-auto"
      >
        <div className="bg-card rounded-2xl shadow-elevated overflow-hidden border border-primary/20">
          {/* Header */}
          <div className="bg-primary/10 px-8 py-6 text-center">
            <p className="text-sm font-medium text-primary uppercase tracking-wide mb-1">Monthly Subscription</p>
            <div className="flex items-baseline justify-center gap-1">
              <span className="font-display text-5xl font-semibold text-foreground">₹3500</span>
              <span className="text-muted-foreground text-base">/month</span>
            </div>
          </div>

          {/* Benefits */}
          <div className="px-8 py-6">
            <ul className="space-y-4 mb-6">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground text-sm">{b}</span>
                </li>
              ))}
            </ul>

            {/* Delivery note */}
            <div className="flex items-start gap-3 bg-muted/60 rounded-xl px-4 py-3 mb-8">
              <Truck className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Free delivery within 5 KM. Additional charges may apply for distances beyond 5 KM.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3">
              <motion.a
                href="tel:+918838684126"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-4 rounded-full font-medium text-lg shadow-warm hover:bg-primary/90 transition-colors"
              >
                Subscribe Now
              </motion.a>
              <motion.a
                href="tel:+918838684126"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-muted text-foreground px-6 py-3.5 rounded-full font-medium transition-colors hover:bg-muted/80"
              >
                <Phone className="w-4 h-4" />
                Call to Enquire
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default SubscriptionSection;
