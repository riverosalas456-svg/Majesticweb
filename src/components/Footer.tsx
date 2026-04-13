const Footer = () => (
  <footer className="py-8 border-t border-border">
    <div className="container mx-auto px-4 text-center">
      <p className="font-display text-primary text-lg font-semibold mb-2">Majestic Salón Spa & Barber Shop</p>
      <p className="font-body text-muted-foreground text-sm">
        © {new Date().getFullYear()} Todos los derechos reservados · San Miguel, Lima
      </p>
    </div>
  </footer>
);

export default Footer;
