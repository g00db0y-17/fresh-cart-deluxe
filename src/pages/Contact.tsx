import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartSidebar />

      <main className="flex-1 container-grocery py-8">
        <h1 className="section-title mb-2">Contact Us</h1>
        <p className="text-muted-foreground mb-10">We'd love to hear from you</p>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-6">
            {[
              { icon: MapPin, title: "Visit Us", text: "123 Market Street, Downtown, NY 10001" },
              { icon: Phone, title: "Call Us", text: "+1 (555) 123-4567" },
              { icon: Mail, title: "Email Us", text: "hello@freshmart.com" },
              { icon: Clock, title: "Store Hours", text: "Mon-Fri: 7AM-10PM • Sat-Sun: 8AM-9PM" },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 p-5 bg-card rounded-xl border border-border/50">
                <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-card rounded-xl border border-border/50 p-6 space-y-5">
            <h2 className="text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Send a Message</h2>
            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <textarea
              placeholder="Your Message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
            />
            <button type="submit" className="btn-primary w-full">Send Message</button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
