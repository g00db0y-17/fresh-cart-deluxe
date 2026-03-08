import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import { useCart } from "@/contexts/CartContext";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const Cart = () => {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartSidebar />

      <main className="flex-1 container-grocery py-8">
        <Link to="/products" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="w-4 h-4" /> Continue shopping
        </Link>

        <h1 className="section-title mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="w-20 h-20 text-muted-foreground/20 mx-auto mb-4" />
            <p className="text-xl font-semibold mb-2">Your cart is empty</p>
            <p className="text-muted-foreground mb-6">Add some fresh items to get started!</p>
            <Link to="/products" className="btn-primary inline-block">Browse Products</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4 p-4 bg-card rounded-xl border border-border/50">
                  <img src={item.product.image} alt={item.product.name} className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{item.product.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.product.unit}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2 bg-secondary rounded-lg">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center rounded-l-lg hover:bg-muted transition-colors">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center rounded-r-lg hover:bg-muted transition-colors">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="font-bold text-primary">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.product.id)} className="self-start text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
              <button onClick={clearCart} className="text-sm text-destructive hover:underline">Clear cart</button>
            </div>

            {/* Summary */}
            <div className="bg-card rounded-xl border border-border/50 p-6 h-fit sticky top-24">
              <h3 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-display)" }}>Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{totalPrice >= 50 ? "Free" : "$4.99"}</span></div>
                <div className="border-t pt-3 flex justify-between text-base font-bold">
                  <span>Total</span>
                  <span className="text-primary">${(totalPrice + (totalPrice >= 50 ? 0 : 4.99)).toFixed(2)}</span>
                </div>
              </div>
              {totalPrice < 50 && (
                <p className="text-xs text-muted-foreground mt-3 bg-secondary/50 rounded-lg p-2.5">
                  Add ${(50 - totalPrice).toFixed(2)} more for free delivery!
                </p>
              )}
              <Link to="/checkout" className="btn-primary w-full mt-5 text-center block">Proceed to Checkout</Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
