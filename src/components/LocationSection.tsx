import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

const LocationSection = () => {
  return (
    <section className="py-[15vh] px-6 md:px-[10vw] bg-muted/50">
      <div className="text-center mb-16">
        <p className="font-accent text-primary text-base mb-3">Find Us</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
          Visit Our Kitchen
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 max-w-6xl mx-auto">
        <div className="md:col-span-7 rounded-2xl overflow-hidden shadow-elevated aspect-[16/10]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d80.2278!3d12.8996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d9b14c1bcef%3A0x3c1f02e68dab3d40!2sHOTEL%20OMR%20-%20Suvai%20Aruvi!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Hotel OMR Suvai Aruvi Location"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5 flex flex-col justify-center"
        >
          <div className="bg-card rounded-2xl p-8 shadow-soft">
            <h3 className="font-display text-xl font-semibold text-foreground mb-4">HOTEL OMR – Suvai Aruvi</h3>
            <p className="text-muted-foreground mb-2">
              Sholinganallur, Chennai, Tamil Nadu 600119
            </p>

            <div className="flex items-center gap-2 text-muted-foreground mb-6">
              <Clock className="w-4 h-4 text-primary" />
              <span>7:00 AM – 10:00 PM · Open All Days</span>
            </div>

            <div className="flex flex-col gap-3">
              <motion.a
                href="https://maps.app.goo.gl/PgUhKAMpFXJXipEaA"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-6 py-3.5 rounded-full font-medium shadow-soft hover:bg-foreground/90 transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Get Directions
              </motion.a>
              <motion.a
                href="tel:+918838684126"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-full font-medium shadow-warm hover:bg-primary/90 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LocationSection;
