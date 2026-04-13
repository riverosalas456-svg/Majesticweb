import { motion } from "framer-motion";
import { Star, MessageCircle } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const WHATSAPP_URL = "https://wa.me/51999999999?text=Hola%2C%20quiero%20reservar%20una%20cita";

const HeroSection = () => (
  <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroBg} alt="Majestic Salón interior" className="w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
    </div>

    <div className="relative z-10 container mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-subtle bg-secondary/50 backdrop-blur-sm mb-8"
      >
        <Star className="w-4 h-4 text-primary fill-primary" />
        <span className="text-sm font-body font-medium text-primary">5.0 estrellas en Google</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
      >
        Tu estilo, nuestra{" "}
        <span className="text-gradient-gold">pasión</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
      >
        Cortes, barbería y spa con atención premium en San Miguel
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-body font-semibold rounded-lg gold-glow hover:brightness-110 transition-all duration-300"
        >
          <MessageCircle className="w-5 h-5" />
          Reservar por WhatsApp
        </a>
        <a
          href="#servicios"
          className="inline-flex items-center justify-center px-8 py-4 border border-primary/30 text-foreground font-body font-medium rounded-lg hover:bg-primary/10 transition-all duration-300"
        >
          Ver servicios
        </a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
