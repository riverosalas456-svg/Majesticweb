import AnimatedSection from "./AnimatedSection";

const AboutSection = () => (
  <section id="nosotros" className="py-24 bg-dark-surface">
    <div className="container mx-auto px-4">
      <AnimatedSection className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Sobre <span className="text-gradient-gold">Nosotros</span>
        </h2>
        <div className="separator-gold mt-6 mb-10" />
        <p className="font-body text-lg text-muted-foreground leading-relaxed">
          Más de 5 años brindando estilo y confianza en San Miguel. Nuestro equipo de profesionales
          está comprometido con ofrecerte una experiencia personalizada en un ambiente moderno,
          cómodo y de alto nivel. En <span className="text-primary font-medium">Majestic Salón Spa & Barber Shop</span>,
          cada visita es una experiencia única diseñada para hacerte sentir y lucir increíble.
        </p>
      </AnimatedSection>
    </div>
  </section>
);

export default AboutSection;
