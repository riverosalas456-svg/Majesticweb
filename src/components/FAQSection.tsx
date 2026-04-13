import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AnimatedSection from "./AnimatedSection";

const faqs = [
  { q: "¿Atienden con cita?", a: "Sí, trabajamos con citas previas por WhatsApp para garantizar tu atención sin esperas. También aceptamos clientes sin cita según disponibilidad." },
  { q: "¿Aceptan tarjeta?", a: "Sí, aceptamos todas las tarjetas de crédito y débito, así como pagos por Yape y Plin." },
  { q: "¿Hay promociones vigentes?", a: "¡Sí! Contamos con promociones especiales cada mes. Escríbenos por WhatsApp para conocer las ofertas actuales." },
  { q: "¿Trabajan eventos especiales?", a: "Por supuesto. Ofrecemos servicios para bodas, quinceañeros, graduaciones y eventos corporativos. Contáctanos para armar tu paquete personalizado." },
];

const FAQSection = () => (
  <section id="faq" className="py-24">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Preguntas <span className="text-gradient-gold">Frecuentes</span>
        </h2>
        <div className="separator-gold mt-6" />
      </AnimatedSection>

      <AnimatedSection className="max-w-2xl mx-auto">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border border-border rounded-lg px-6 bg-card data-[state=open]:border-primary/30"
            >
              <AccordionTrigger className="font-display text-left hover:text-primary transition-colors py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-muted-foreground pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedSection>
    </div>
  </section>
);

export default FAQSection;
