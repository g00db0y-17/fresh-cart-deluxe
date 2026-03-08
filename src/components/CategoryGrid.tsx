import { Link } from "react-router-dom";
import { categories } from "@/data/products";
import { motion } from "framer-motion";

const CategoryGrid = () => (
  <section className="container-grocery py-14">
    <div className="flex items-end justify-between mb-8">
      <div>
        <h2 className="section-title">Shop by Category</h2>
        <p className="text-muted-foreground mt-2">Browse our fresh selection</p>
      </div>
      <Link to="/categories" className="text-sm font-medium text-primary hover:underline hidden sm:block">
        View All →
      </Link>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
        >
          <Link
            to={`/products?category=${cat.id}`}
            className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
          >
            <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
            <span className="text-sm font-semibold text-card-foreground">{cat.name}</span>
            <span className="text-xs text-muted-foreground">{cat.count} items</span>
          </Link>
        </motion.div>
      ))}
    </div>
  </section>
);

export default CategoryGrid;
