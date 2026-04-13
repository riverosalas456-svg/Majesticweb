import { Crown, MessageCircle } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const WHATSAPP_URL = "https://wa.me/51999999999?text=Hola%2C%20quiero%20reservar%20la%20promoci%C3%B3n";

const promos = [
  {
    title: "Promoción Queen 👑",
    description: "Corte + Planchado + Manicure con descuento especial. ¡Consúltanos!",
    badge: "Más popular",
  },
  {
    title: "Pack Barbería Premium",
    description: "Corte + Perfilado de barba + Tratamiento facial. Todo en uno.",
    badge: "Nuevo",
  },
  {
    title: "Spa Relax Total",
    description: "Masaje relajante + Manicure + Pedicure. La experiencia completa.",
    badge: "Exclusivo",
  },
];

const PromotionsSection = () => (
  <section id="promociones" className="py-24">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          <span className="text-gradient-gold">Promociones</span> Especiales
        </h2>
        <div className="separator-gold mt-6" />
      </AnimatedSection>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {promos.map((p, i) => (
          <AnimatedSection key={p.title} delay={i * 0.15}>
            <div className="relative bg-card border border-primary/20 rounded-xl p-8 hover:border-primary/50 transition-all duration-500 group overflow-hidden">
              <div className="absolute top-4 right-4 px-3 py-1 text-xs font-body font-semibold bg-primary text-primary-foreground rounded-full">
                {p.badge}
              </div>
              <Crown className="w-10 h-10 text-primary mb-5" />
              <h3 className="font-display text-xl font-semibold mb-3">{p.title}</h3>
              <p className="font-body text-muted-foreground text-sm mb-6">{p.description}</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-body font-semibold rounded-lg gold-glow-hover transition-all duration-300 text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Reservar ahora
              </a>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default PromotionsSection;
