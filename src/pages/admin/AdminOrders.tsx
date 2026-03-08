import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const statuses = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];

const AdminOrders = () => {
  const { toast } = useToast();
  const [orders, setOrders] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);
  const [items, setItems] = useState<any[]>([]);

  const load = async () => {
    const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    setOrders(data || []);
  };
  useEffect(() => { load(); }, []);

  const viewOrder = async (order: any) => {
    setSelected(order);
    const { data } = await supabase.from("order_items").select("*").eq("order_id", order.id);
    setItems(data || []);
  };

  const updateStatus = async (id: string, status: string) => {
    await supabase.from("orders").update({ status }).eq("id", id);
    toast({ title: `Order ${status}` });
    load();
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const statusColor = (s: string) => {
    if (s === "delivered") return "bg-green-100 text-green-700";
    if (s === "cancelled") return "bg-red-100 text-red-700";
    if (s === "pending") return "bg-yellow-100 text-yellow-700";
    return "bg-blue-100 text-blue-700";
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Orders</h1>

      {selected ? (
        <div className="bg-card rounded-xl border border-border p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Order #{selected.id.slice(0, 8)}</h3>
            <button onClick={() => setSelected(null)} className="text-sm text-muted-foreground hover:text-foreground">← Back</button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div><p className="text-muted-foreground">Customer</p><p className="font-medium">{selected.customer_name}</p></div>
            <div><p className="text-muted-foreground">Email</p><p>{selected.customer_email}</p></div>
            <div><p className="text-muted-foreground">Phone</p><p>{selected.customer_phone}</p></div>
            <div><p className="text-muted-foreground">Address</p><p>{selected.shipping_address}, {selected.city}</p></div>
            <div><p className="text-muted-foreground">Payment</p><p className="capitalize">{selected.payment_method}</p></div>
            <div><p className="text-muted-foreground">Total</p><p className="font-bold text-primary">${Number(selected.total).toFixed(2)}</p></div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Status</p>
            <div className="flex flex-wrap gap-1.5">
              {statuses.map(s => (
                <button key={s} onClick={() => updateStatus(selected.id, s)} className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors ${selected.status === s ? statusColor(s) : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>{s}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Items</p>
            {items.map(i => (
              <div key={i.id} className="flex justify-between text-sm py-1.5 border-b border-border/50">
                <span>{i.product_name} × {i.quantity}</span>
                <span className="font-medium">${(Number(i.price) * i.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b bg-muted/50"><th className="text-left py-3 px-3">Order</th><th className="text-left py-3 px-3">Customer</th><th className="text-left py-3 px-3 hidden sm:table-cell">Total</th><th className="text-left py-3 px-3">Status</th><th className="text-left py-3 px-3 hidden md:table-cell">Date</th></tr></thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} className="border-b border-border/50 hover:bg-muted/30 cursor-pointer" onClick={() => viewOrder(o)}>
                  <td className="py-2 px-3 font-mono text-xs">#{o.id.slice(0, 8)}</td>
                  <td className="py-2 px-3">{o.customer_name}</td>
                  <td className="py-2 px-3 hidden sm:table-cell font-medium">${Number(o.total).toFixed(2)}</td>
                  <td className="py-2 px-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor(o.status)}`}>{o.status}</span></td>
                  <td className="py-2 px-3 hidden md:table-cell text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
              {orders.length === 0 && <tr><td colSpan={5} className="py-8 text-center text-muted-foreground">No orders yet</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
