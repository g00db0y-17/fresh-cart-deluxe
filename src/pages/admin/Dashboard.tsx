import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Package, ShoppingCart, Users, DollarSign } from "lucide-react";

const Dashboard = () => {
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0, customers: 0 });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const [prodRes, orderRes, profileRes] = await Promise.all([
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("orders").select("*"),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
      ]);
      const orders = orderRes.data || [];
      const revenue = orders.reduce((s, o) => s + Number(o.total), 0);
      setStats({ products: prodRes.count || 0, orders: orders.length, revenue, customers: profileRes.count || 0 });
      setRecentOrders(orders.slice(-5).reverse());
    };
    load();
  }, []);

  const cards = [
    { label: "Total Products", value: stats.products, icon: Package, color: "text-blue-600 bg-blue-100" },
    { label: "Total Orders", value: stats.orders, icon: ShoppingCart, color: "text-green-600 bg-green-100" },
    { label: "Revenue", value: `$${stats.revenue.toFixed(2)}`, icon: DollarSign, color: "text-yellow-600 bg-yellow-100" },
    { label: "Customers", value: stats.customers, icon: Users, color: "text-purple-600 bg-purple-100" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${c.color}`}><c.icon className="w-5 h-5" /></div>
              <div>
                <p className="text-xs text-muted-foreground">{c.label}</p>
                <p className="text-lg font-bold">{c.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-xl border border-border p-4">
        <h3 className="font-semibold mb-3">Recent Orders</h3>
        {recentOrders.length === 0 ? (
          <p className="text-sm text-muted-foreground">No orders yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b"><th className="text-left py-2 px-2">Customer</th><th className="text-left py-2 px-2">Total</th><th className="text-left py-2 px-2">Status</th><th className="text-left py-2 px-2">Date</th></tr></thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o.id} className="border-b border-border/50">
                    <td className="py-2 px-2">{o.customer_name}</td>
                    <td className="py-2 px-2">${Number(o.total).toFixed(2)}</td>
                    <td className="py-2 px-2"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${o.status === "delivered" ? "bg-green-100 text-green-700" : o.status === "pending" ? "bg-yellow-100 text-yellow-700" : "bg-blue-100 text-blue-700"}`}>{o.status}</span></td>
                    <td className="py-2 px-2 text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
