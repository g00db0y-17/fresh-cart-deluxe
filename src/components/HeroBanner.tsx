import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  {
    title: "Fresh Organic\nVegetables",
    subtitle: "Farm to table, delivered daily",
    cta: "Shop Now",
    link: "/products?category=vegetables",
    bg: "from-primary/90 to-primary/70",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=500&fit=crop",
  },
  {
    title: "Seasonal Fruits\nCollection",
    subtitle: "Sweet deals on summer favorites",
    cta: "Explore Fruits",
    link: "/products?category=fruits",
    bg: "from-accent/90 to-accent/70",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&h=500&fit=crop",
  },
  {
    title: "Free Delivery\nOver $50",
    subtitle: "Fast & fresh to your doorstep",
    cta: "Start Shopping",
    link: "/products",
    bg: "from-foreground/85 to-foreground/70",
    image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&h=500&fit=crop",
  },
];

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % banners.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + banners.length) % banners.length);
  const next = () => setCurrent((p) => (p + 1) % banners.length);

  return (
    <section className="container-grocery pt-6 pb-2">
      <div className="relative rounded-2xl overflow-hidden h-[280px] sm:h-[380px] lg:h-[440px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <img
              src={banners[current].image}
              alt={banners[current].title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${banners[current].bg}`} />
            <div className="relative h-full flex items-center px-8 sm:px-12 lg:px-16">
              <div className="max-w-lg">
                <h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight whitespace-pre-line mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {banners[current].title}
                </h1>
                <p className="text-primary-foreground/80 text-sm sm:text-base mb-6">{banners[current].subtitle}</p>
                <Link
                  to={banners[current].link}
                  className="inline-block bg-card text-foreground font-semibold rounded-full px-6 py-3 text-sm hover:bg-card/90 transition-colors"
                >
                  {banners[current].cta}
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Nav buttons */}
        <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card/30 backdrop-blur-sm text-primary-foreground flex items-center justify-center hover:bg-card/50 transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card/30 backdrop-blur-sm text-primary-foreground flex items-center justify-center hover:bg-card/50 transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-primary-foreground w-6" : "bg-primary-foreground/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
