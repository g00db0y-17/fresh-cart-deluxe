import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import HeroBanner from "@/components/HeroBanner";
import CategoryGrid from "@/components/CategoryGrid";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { Link } from "react-router-dom";
import { Truck, Shield, Clock, Leaf } from "lucide-react";

const features = [
  { icon: Truck, title: "Free Delivery", desc: "On orders over $50" },
  { icon: Shield, title: "Secure Payment", desc: "100% secure checkout" },
  { icon: Clock, title: "Same Day Delivery", desc: "Order before 2 PM" },
  { icon: Leaf, title: "100% Organic", desc: "Fresh & natural" },
];

const Index = () => {
  const featured = products.filter((p) => p.badge || p.rating >= 4.7).slice(0, 8);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartSidebar />

      <main className="flex-1">
        <HeroBanner />

        {/* Features bar */}
        <div className="container-grocery py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f) => (
              <div key={f.title} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/50">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-card-foreground">{f.title}</p>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <CategoryGrid />

        {/* Featured Products */}
        <section className="container-grocery pb-14">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="text-muted-foreground mt-2">Handpicked for you</p>
            </div>
            <Link to="/products" className="text-sm font-medium text-primary hover:underline hidden sm:block">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="container-grocery pb-14">
          <div className="rounded-2xl bg-primary p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-3" style={{ fontFamily: "var(--font-display)" }}>
              Get 20% Off Your First Order
            </h2>
            <p className="text-primary-foreground/80 mb-6 max-w-md mx-auto">
              Sign up today and enjoy fresh groceries delivered right to your door.
            </p>
            <Link to="/login" className="inline-block bg-card text-foreground font-semibold rounded-full px-8 py-3 hover:bg-card/90 transition-colors">
              Sign Up Now
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
