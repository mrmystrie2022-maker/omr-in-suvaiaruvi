import { motion } from "framer-motion";
import { Phone, Sun, CloudSun, Moon } from "lucide-react";

interface MenuItem {
  name: string;
  price: string;
}

interface MenuCard {
  title: string;
  icon: React.ReactNode;
  note?: string;
  items: MenuItem[];
}

const menuData: MenuCard[] = [
  {
    title: "Morning Specials",
    icon: <Sun className="w-5 h-5" />,
    note: "₹30 unless mentioned otherwise",
    items: [
      { name: "Monday — Idly, Sambar, Chutney (5 pcs)", price: "₹30" },
      { name: "Tuesday — Pongal, Sambar, Chutney", price: "₹30" },
      { name: "Wednesday — Semiya or Kichadi with Chutney", price: "₹30" },
      { name: "Thursday — Idly, Sambar, Chutney", price: "₹30" },
      { name: "Friday — Paruppu Sadam with Chutney", price: "₹30" },
      { name: "Saturday — Poori with Kizhangu (4 pcs)", price: "₹30" },
      { name: "Sunday — Aappam or Idiyappam with Kuruma", price: "₹30" },
    ],
  },
  {
    title: "Afternoon Meals",
    icon: <CloudSun className="w-5 h-5" />,
    items: [
      { name: "Pudina Sadham + Egg Gravy", price: "₹40" },
      { name: "Sambar Sadham + Kootu", price: "₹40" },
      { name: "Full Meals (Asaivam)", price: "₹60" },
      { name: "Veg Biryani with Egg", price: "₹40" },
      { name: "Thakkali Sadham or Thair Sadham", price: "₹40" },
      { name: "Vatha Kolambu Sadham", price: "₹40" },
      { name: "Biryani with Onion Pachadi", price: "₹80" },
    ],
  },
  {
    title: "Night Specials",
    icon: <Moon className="w-5 h-5" />,
    items: [
      { name: "Dosai with Kuruma", price: "₹40" },
      { name: "Chapathi with Kuruma", price: "₹40" },
      { name: "Pasta or Noodles", price: "₹60" },
      { name: "Onion Dosai", price: "₹40" },
      { name: "Chapathi Kuruma", price: "₹40" },
    ],
  },
];

const MenuSection = () => {
  return (
    <section className="py-[15vh] px-6 md:px-[10vw] bg-muted/50">
      <div className="text-center mb-16">
        <p className="font-accent text-primary text-base mb-3">What We Serve</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
          Our Menu
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {menuData.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-2xl shadow-soft overflow-hidden"
          >
            {/* Card Header */}
            <div className="bg-primary/10 px-6 py-4 flex items-center gap-3">
              <span className="text-primary">{card.icon}</span>
              <h3 className="font-display text-lg font-semibold text-foreground">{card.title}</h3>
            </div>

            {/* Note */}
            {card.note && (
              <p className="px-6 pt-4 text-xs text-primary font-medium">{card.note}</p>
            )}

            {/* Items */}
            <div className="px-6 py-4">
              {card.items.map((item, j) => (
                <div
                  key={j}
                  className={`flex items-start justify-between gap-4 py-3 ${
                    j !== card.items.length - 1 ? "border-b border-border/50" : ""
                  }`}
                >
                  <span className="text-sm text-foreground leading-relaxed">{item.name}</span>
                  <span className="text-sm font-semibold text-primary whitespace-nowrap">{item.price}</span>
                </div>
              ))}
            </div>

            {/* Morning note */}
            {card.title === "Morning Specials" && (
              <p className="px-6 pb-4 text-xs text-muted-foreground italic">
                Morning menu items may vary depending on the day.
              </p>
            )}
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
