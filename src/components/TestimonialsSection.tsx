import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  { name: "María G.", text: "Muy buena atención, salí encantada con mi corte. El ambiente es super acogedor y elegante." },
  { name: "Carlos R.", text: "Recomendado al 100%. Cliente satisfecho, el mejor servicio de barbería en San Miguel." },
  { name: "Ana L.", text: "Servicios de calidad premium. Me encanta el tratamiento capilar, mi cabello quedó increíble." },
  { name: "Diego M.", text: "Excelente barbería, corte moderno impecable. Definitivamente mi lugar favorito." },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonios" className="py-24">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Lo que dicen nuestros <span className="text-gradient-gold">clientes</span>
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-primary fill-primary" />
            ))}
            <span className="ml-2 font-body text-primary font-semibold">5.0 / 5</span>
          </div>
          <div className="separator-gold mt-6" />
        </AnimatedSection>

        <div className="max-w-2xl mx-auto text-center min-h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Quote className="w-10 h-10 text-primary/30 mx-auto mb-6" />
              <p className="font-body text-lg md:text-xl text-foreground/90 italic mb-6 leading-relaxed">
                "{testimonials[current].text}"
              </p>
              <p className="font-display text-primary font-semibold">
                — {testimonials[current].name}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? "bg-primary w-8" : "bg-muted"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
