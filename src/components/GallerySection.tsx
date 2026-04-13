import AnimatedSection from "./AnimatedSection";
import gallery2 from "@/assets/gallery-2.png";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery3, alt: "Corte de barbería premium", className: "md:col-span-2 md:row-span-2" },
  { src: gallery4, alt: "Tratamiento capilar", className: "" },
  { src: gallery2, alt: "Interior del salón", className: "md:col-span-2" },
  { src: gallery5, alt: "Spa y manicure", className: "" },
  { src: gallery6, alt: "Afeitado profesional", className: "" },
];

const GallerySection = () => (
  <section id="galeria" className="py-24 bg-dark-surface">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Nuestra <span className="text-gradient-gold">Galería</span>
        </h2>
        <div className="separator-gold mt-6" />
      </AnimatedSection>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-6xl mx-auto">
        {images.map((img, i) => (
          <AnimatedSection key={i} delay={i * 0.08} className={img.className}>
            <div className="group relative overflow-hidden rounded-lg h-full min-h-[200px]">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-all duration-500" />
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
