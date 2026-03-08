import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import { categories } from "@/data/products";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Categories = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <CartSidebar />

    <main className="flex-1 container-grocery py-8">
      <h1 className="section-title mb-2">Categories</h1>
      <p className="text-muted-foreground mb-8">Browse by category to find exactly what you need</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              to={`/products?category=${cat.id}`}
              className="flex items-center gap-5 p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
              <div>
                <h3 className="text-lg font-bold text-card-foreground">{cat.name}</h3>
                <p className="text-sm text-muted-foreground">{cat.count} products available</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </main>

    <Footer />
  </div>
);

export default Categories;
