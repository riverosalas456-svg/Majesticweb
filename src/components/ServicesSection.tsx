import { Scissors, Crown, Sparkles } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const WHATSAPP_URL = "https://wa.me/51999999999?text=Hola%2C%20quiero%20consultar%20sobre%20un%20servicio";

const categories = [
  {
    icon: Scissors,
    title: "Peluquería",
    services: ["Corte de cabello dama", "Peinados y planchados", "Tratamientos capilares"],
  },
  {
    icon: Crown,
    title: "Barbería",
    services: ["Corte clásico / moderno", "Perfilado de barba", "Afeitado tradicional"],
  },
  {
    icon: Sparkles,
    title: "Spa & Estética",
    services: ["Manicure / pedicure", "Tratamientos faciales", "Masajes relajantes y reductores"],
  },
];

const ServicesSection = () => (
  <section id="servicios" className="py-24 bg-dark-surface">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Nuestros <span className="text-gradient-gold">Servicios</span>
        </h2>
        <div className="separator-gold mt-6" />
      </AnimatedSection>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {categories.map((cat, i) => (
          <AnimatedSection key={cat.title} delay={i * 0.15}>
            <div className="group bg-card border border-border rounded-xl p-8 hover:border-primary/40 transition-all duration-500 h-full flex flex-col">
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:gold-glow transition-all duration-500">
                <cat.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-5">{cat.title}</h3>
              <ul className="space-y-3 mb-8 flex-1">
                {cat.services.map((s) => (
                  <li key={s} className="font-body text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 border border-primary/30 text-primary font-body font-medium rounded-lg hover:bg-primary/10 transition-all duration-300 text-sm"
              >
                Consultar
              </a>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
