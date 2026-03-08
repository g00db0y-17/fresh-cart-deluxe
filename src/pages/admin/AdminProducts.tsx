import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProductForm {
  name: string; slug: string; description: string; price: string; original_price: string; image: string; category_id: string; unit: string; stock: string; is_featured: boolean; is_active: boolean;
}

const empty: ProductForm = { name: "", slug: "", description: "", price: "", original_price: "", image: "", category_id: "", unit: "1 pc", stock: "0", is_featured: false, is_active: true };

const AdminProducts = () => {
  const { toast } = useToast();
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(empty);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    const [p, c] = await Promise.all([
      supabase.from("products").select("*, categories(name)").order("created_at", { ascending: false }),
      supabase.from("categories").select("*").order("name"),
    ]);
    setProducts(p.data || []);
    setCategories(c.data || []);
  };

  useEffect(() => { load(); }, []);

  const genSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const handleSave = async () => {
    if (!form.name || !form.price) { toast({ title: "Name and price required", variant: "destructive" }); return; }
    const data = {
      name: form.name, slug: form.slug || genSlug(form.name), description: form.description,
      price: parseFloat(form.price), original_price: form.original_price ? parseFloat(form.original_price) : null,
      image: form.image, category_id: form.category_id || null, unit: form.unit,
      stock: parseInt(form.stock), is_featured: form.is_featured, is_active: form.is_active,
    };
    if (editing) {
      await supabase.from("products").update(data).eq("id", editing);
      toast({ title: "Product updated" });
    } else {
      await supabase.from("products").insert(data);
      toast({ title: "Product added" });
    }
    setShowForm(false); setEditing(null); setForm(empty); load();
  };

  const handleEdit = (p: any) => {
    setForm({ name: p.name, slug: p.slug, description: p.description || "", price: String(p.price), original_price: p.original_price ? String(p.original_price) : "", image: p.image || "", category_id: p.category_id || "", unit: p.unit || "1 pc", stock: String(p.stock), is_featured: p.is_featured, is_active: p.is_active });
    setEditing(p.id); setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await supabase.from("products").delete().eq("id", id);
    toast({ title: "Product deleted" }); load();
  };

  const inputCls = "w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Products</h1>
        <button onClick={() => { setForm(empty); setEditing(null); setShowForm(true); }} className="btn-primary text-sm flex items-center gap-1.5"><Plus className="w-4 h-4" /> Add Product</button>
      </div>

      {showForm && (
        <div className="bg-card rounded-xl border border-border p-4 space-y-3">
          <h3 className="font-semibold">{editing ? "Edit Product" : "New Product"}</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <input className={inputCls} placeholder="Product Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value, slug: genSlug(e.target.value) })} />
            <input className={inputCls} placeholder="Slug" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
            <input className={inputCls} placeholder="Price *" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            <input className={inputCls} placeholder="Original Price" type="number" value={form.original_price} onChange={e => setForm({ ...form, original_price: e.target.value })} />
            <input className={inputCls} placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
            <select className={inputCls} value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })}>
              <option value="">No Category</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input className={inputCls} placeholder="Unit (e.g. 1 kg)" value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })} />
            <input className={inputCls} placeholder="Stock" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
          </div>
          <textarea className={inputCls} placeholder="Description" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="flex gap-4 items-center">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_featured} onChange={e => setForm({ ...form, is_featured: e.target.checked })} className="accent-primary" /> Featured</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} className="accent-primary" /> Active</label>
          </div>
          <div className="flex gap-2">
            <button onClick={handleSave} className="btn-primary text-sm">Save</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button>
          </div>
        </div>
      )}

      <div className="bg-card rounded-xl border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-muted/50"><th className="text-left py-3 px-3">Product</th><th className="text-left py-3 px-3 hidden sm:table-cell">Category</th><th className="text-left py-3 px-3">Price</th><th className="text-left py-3 px-3 hidden md:table-cell">Stock</th><th className="text-left py-3 px-3 hidden md:table-cell">Status</th><th className="py-3 px-3"></th></tr></thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-border/50 hover:bg-muted/30">
                <td className="py-2 px-3 flex items-center gap-2">{p.image && <img src={p.image} className="w-8 h-8 rounded object-cover" />}<span className="truncate max-w-[150px]">{p.name}</span></td>
                <td className="py-2 px-3 hidden sm:table-cell text-muted-foreground">{p.categories?.name || "-"}</td>
                <td className="py-2 px-3 font-medium">${Number(p.price).toFixed(2)}</td>
                <td className="py-2 px-3 hidden md:table-cell">{p.stock}</td>
                <td className="py-2 px-3 hidden md:table-cell"><span className={`px-2 py-0.5 rounded-full text-xs ${p.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{p.is_active ? "Active" : "Inactive"}</span></td>
                <td className="py-2 px-3">
                  <div className="flex gap-1">
                    <button onClick={() => handleEdit(p)} className="p-1.5 hover:bg-muted rounded"><Pencil className="w-3.5 h-3.5" /></button>
                    <button onClick={() => handleDelete(p.id)} className="p-1.5 hover:bg-destructive/10 rounded text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && <tr><td colSpan={6} className="py-8 text-center text-muted-foreground">No products yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
