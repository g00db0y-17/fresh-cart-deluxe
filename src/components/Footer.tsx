import { Link } from "react-router-dom";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background mt-20">
    <div className="container-grocery py-12 sm:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>FreshMart</span>
          </div>
          <p className="text-sm opacity-70 leading-relaxed">
            Your trusted online grocery store. Fresh produce delivered to your doorstep daily.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider opacity-80">Quick Links</h4>
          <ul className="space-y-2.5">
            {[{ to: "/products", label: "Shop All" }, { to: "/categories", label: "Categories" }, { to: "/contact", label: "Contact Us" }].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm opacity-70 hover:opacity-100 transition-opacity">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider opacity-80">Contact</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-sm opacity-70"><Phone className="w-4 h-4" /> +1 (555) 123-4567</li>
            <li className="flex items-center gap-2 text-sm opacity-70"><Mail className="w-4 h-4" /> hello@freshmart.com</li>
            <li className="flex items-start gap-2 text-sm opacity-70"><MapPin className="w-4 h-4 mt-0.5" /> 123 Market Street, Downtown</li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider opacity-80">Store Hours</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li>Mon - Fri: 7:00 AM - 10:00 PM</li>
            <li>Sat - Sun: 8:00 AM - 9:00 PM</li>
            <li className="text-primary font-medium opacity-100">🚚 Free delivery over $50</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10 mt-10 pt-6 text-center text-xs opacity-50">
        © {new Date().getFullYear()} FreshMart. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
