import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminCoupons = () => {
  const { toast } = useToast();
  const [coupons, setCoupons] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({ code: "", discount_type: "percentage", discount_value: "", min_order: "0", max_uses: "", is_active: true, expires_at: "" });

  const load = async () => { const { data } = await supabase.from("coupons").select("*").order("created_at", { ascending: false }); setCoupons(data || []); };
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!form.code || !form.discount_value) { toast({ title: "Code and value required", variant: "destructive" }); return; }
    const data = { code: form.code.toUpperCase(), discount_type: form.discount_type, discount_value: parseFloat(form.discount_value), min_order: parseFloat(form.min_order) || 0, max_uses: form.max_uses ? parseInt(form.max_uses) : null, is_active: form.is_active, expires_at: form.expires_at || null };
    if (editing) { await supabase.from("coupons").update(data).eq("id", editing); }
    else { await supabase.from("coupons").insert(data); }
    toast({ title: editing ? "Updated" : "Created" });
    setShowForm(false); setEditing(null); setForm({ code: "", discount_type: "percentage", discount_value: "", min_order: "0", max_uses: "", is_active: true, expires_at: "" }); load();
  };

  const handleDelete = async (id: string) => { if (!confirm("Delete?")) return; await supabase.from("coupons").delete().eq("id", id); toast({ title: "Deleted" }); load(); };

  const inputCls = "w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Coupons</h1>
        <button onClick={() => { setForm({ code: "", discount_type: "percentage", discount_value: "", min_order: "0", max_uses: "", is_active: true, expires_at: "" }); setEditing(null); setShowForm(true); }} className="btn-primary text-sm flex items-center gap-1.5"><Plus className="w-4 h-4" /> Add Coupon</button>
      </div>
      {showForm && (
        <div className="bg-card rounded-xl border border-border p-4 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input className={inputCls} placeholder="Coupon Code *" value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} />
            <select className={inputCls} value={form.discount_type} onChange={e => setForm({ ...form, discount_type: e.target.value })}>
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed Amount ($)</option>
            </select>
            <input className={inputCls} placeholder="Discount Value *" type="number" value={form.discount_value} onChange={e => setForm({ ...form, discount_value: e.target.value })} />
            <input className={inputCls} placeholder="Min Order Amount" type="number" value={form.min_order} onChange={e => setForm({ ...form, min_order: e.target.value })} />
            <input className={inputCls} placeholder="Max Uses" type="number" value={form.max_uses} onChange={e => setForm({ ...form, max_uses: e.target.value })} />
            <input className={inputCls} type="datetime-local" value={form.expires_at} onChange={e => setForm({ ...form, expires_at: e.target.value })} />
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} className="accent-primary" /> Active</label>
          <div className="flex gap-2"><button onClick={handleSave} className="btn-primary text-sm">Save</button><button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button></div>
        </div>
      )}
      <div className="bg-card rounded-xl border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-muted/50"><th className="text-left py-3 px-3">Code</th><th className="text-left py-3 px-3">Discount</th><th className="text-left py-3 px-3 hidden sm:table-cell">Min Order</th><th className="text-left py-3 px-3 hidden md:table-cell">Uses</th><th className="text-left py-3 px-3">Status</th><th className="py-3 px-3"></th></tr></thead>
          <tbody>
            {coupons.map(c => (
              <tr key={c.id} className="border-b border-border/50">
                <td className="py-2 px-3 font-mono font-medium">{c.code}</td>
                <td className="py-2 px-3">{c.discount_type === "percentage" ? `${c.discount_value}%` : `$${c.discount_value}`}</td>
                <td className="py-2 px-3 hidden sm:table-cell">${Number(c.min_order).toFixed(2)}</td>
                <td className="py-2 px-3 hidden md:table-cell">{c.used_count}/{c.max_uses || "∞"}</td>
                <td className="py-2 px-3"><span className={`px-2 py-0.5 rounded-full text-xs ${c.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{c.is_active ? "Active" : "Inactive"}</span></td>
                <td className="py-2 px-3"><div className="flex gap-1">
                  <button onClick={() => { setForm({ code: c.code, discount_type: c.discount_type, discount_value: String(c.discount_value), min_order: String(c.min_order || 0), max_uses: c.max_uses ? String(c.max_uses) : "", is_active: c.is_active, expires_at: c.expires_at || "" }); setEditing(c.id); setShowForm(true); }} className="p-1.5 hover:bg-muted rounded"><Pencil className="w-3.5 h-3.5" /></button>
                  <button onClick={() => handleDelete(c.id)} className="p-1.5 hover:bg-destructive/10 rounded text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
                </div></td>
              </tr>
            ))}
            {coupons.length === 0 && <tr><td colSpan={6} className="py-8 text-center text-muted-foreground">No coupons yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCoupons;
