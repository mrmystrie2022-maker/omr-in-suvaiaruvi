import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const menuItems = [
  { icon: "🍛", title: "South Indian Meals", desc: "Complete thali with rice, sambar, rasam, poriyal & more" },
  { icon: "🍚", title: "Variety Rice", desc: "Lemon rice, tamarind rice, curd rice & seasonal specials" },
  { icon: "🥘", title: "Homemade Curries", desc: "Traditional curries made with freshly ground masalas" },
  { icon: "🍽️", title: "Catering Services", desc: "Perfect for small gatherings, office events & family functions" },
];

const MenuSection = () => {
  return (
    <section className="py-[15vh] px-6 md:px-[10vw] bg-muted/50">
      <div className="text-center mb-16">
        <p className="font-accent text-primary text-base mb-3">What We Serve</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
          Our Specialties
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {menuItems.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-elevated transition-shadow cursor-default"
          >
            <span className="text-4xl block mb-4">{item.icon}</span>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-center mt-14"
      >
        <motion.a
          href="tel:+918838684126"
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-lg shadow-warm hover:bg-primary/90 transition-colors"
        >
          <Phone className="w-5 h-5" />
          Call Now to Place Your Order
        </motion.a>
      </motion.div>
    </section>
  );
};

export default MenuSection;
