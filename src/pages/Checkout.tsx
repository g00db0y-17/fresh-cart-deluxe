import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const deliveryFee = totalPrice >= 50 ? 0 : 4.99;
  const grandTotal = totalPrice + deliveryFee;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    payment: "cod",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.address || !form.city || !form.zip) {
      toast({ title: "সব ফিল্ড পূরণ করুন", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderPlaced(true);
      clearCart();
      toast({ title: "অর্ডার সফল হয়েছে! ✅", description: "Your order has been placed successfully." });
    }, 1500);
  };

  if (items.length === 0 && !orderPlaced) {
    navigate("/cart");
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="text-center max-w-md mx-auto px-4">
            <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-3" style={{ fontFamily: "var(--font-display)" }}>Order Placed!</h1>
            <p className="text-muted-foreground mb-2">Thank you for your order. We'll deliver your fresh groceries soon.</p>
            <p className="text-sm text-muted-foreground mb-8">Order ID: #FM{Date.now().toString().slice(-6)}</p>
            <Link to="/products" className="btn-primary inline-block">Continue Shopping</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container-grocery py-8">
        <Link to="/cart" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </Link>
        <h1 className="section-title mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Contact */}
            <div className="bg-card rounded-xl border border-border/50 p-6">
              <h3 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-display)" }}>Contact Information</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name *" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email *" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number *" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 sm:col-span-2" />
              </div>
            </div>

            {/* Address */}
            <div className="bg-card rounded-xl border border-border/50 p-6">
              <h3 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-display)" }}>Delivery Address</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <input name="address" value={form.address} onChange={handleChange} placeholder="Street Address *" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 sm:col-span-2" />
                <input name="city" value={form.city} onChange={handleChange} placeholder="City *" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <input name="zip" value={form.zip} onChange={handleChange} placeholder="ZIP Code *" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
            </div>

            {/* Payment */}
            <div className="bg-card rounded-xl border border-border/50 p-6">
              <h3 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-display)" }}>Payment Method</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:border-primary/50 transition-colors">
                  <input type="radio" name="payment" value="cod" checked={form.payment === "cod"} onChange={handleChange} className="accent-primary" />
                  <span className="text-sm font-medium">Cash on Delivery</span>
                </label>
                <label className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:border-primary/50 transition-colors">
                  <input type="radio" name="payment" value="bkash" checked={form.payment === "bkash"} onChange={handleChange} className="accent-primary" />
                  <span className="text-sm font-medium">bKash / Nagad</span>
                </label>
                <label className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:border-primary/50 transition-colors">
                  <input type="radio" name="payment" value="card" checked={form.payment === "card"} onChange={handleChange} className="accent-primary" />
                  <span className="text-sm font-medium">Credit / Debit Card</span>
                </label>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-card rounded-xl border border-border/50 p-6 h-fit sticky top-24">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-display)" }}>Order Summary</h3>
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground truncate mr-2">{item.product.name} × {item.quantity}</span>
                  <span className="font-medium whitespace-nowrap">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm border-t pt-3">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}</span></div>
              <div className="border-t pt-3 flex justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-primary">${grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <button type="submit" disabled={isSubmitting} className="btn-primary w-full mt-5 disabled:opacity-60">
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
