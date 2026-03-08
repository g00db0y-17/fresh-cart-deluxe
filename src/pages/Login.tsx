import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Leaf } from "lucide-react";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (isLogin) {
      const { error } = await signIn(form.email, form.password);
      if (error) { toast({ title: "Login failed", description: error.message, variant: "destructive" }); }
      else { toast({ title: "Welcome back!" }); navigate("/"); }
    } else {
      const { error } = await signUp(form.email, form.password, form.name);
      if (error) { toast({ title: "Signup failed", description: error.message, variant: "destructive" }); }
      else { toast({ title: "Account created!", description: "Check your email to verify." }); }
    }
    setLoading(false);
  };

  const inputCls = "w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-4"><Leaf className="w-7 h-7 text-primary-foreground" /></div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>{isLogin ? "Welcome Back" : "Create Account"}</h1>
            <p className="text-muted-foreground text-sm mt-1">{isLogin ? "Sign in to your FreshMart account" : "Join FreshMart for fresh deals"}</p>
          </div>
          <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border/50 p-6 space-y-4">
            {!isLogin && <input type="text" placeholder="Full Name" required={!isLogin} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputCls} />}
            <input type="email" placeholder="Email Address" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputCls} />
            <input type="password" placeholder="Password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className={inputCls} />
            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">{loading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}</button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-5">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-primary font-medium hover:underline">{isLogin ? "Sign Up" : "Sign In"}</button>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
