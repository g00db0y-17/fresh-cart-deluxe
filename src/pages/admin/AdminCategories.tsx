import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminCategories = () => {
  const { toast } = useToast();
  const [categories, setCategories] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", slug: "", image: "", description: "", sort_order: "0" });

  const load = async () => {
    const { data } = await supabase.from("categories").select("*").order("sort_order");
    setCategories(data || []);
  };
  useEffect(() => { load(); }, []);

  const genSlug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const handleSave = async () => {
    if (!form.name) { toast({ title: "Name required", variant: "destructive" }); return; }
    const data = { name: form.name, slug: form.slug || genSlug(form.name), image: form.image || null, description: form.description || null, sort_order: parseInt(form.sort_order) };
    if (editing) { await supabase.from("categories").update(data).eq("id", editing); toast({ title: "Updated" }); }
    else { await supabase.from("categories").insert(data); toast({ title: "Created" }); }
    setShowForm(false); setEditing(null); setForm({ name: "", slug: "", image: "", description: "", sort_order: "0" }); load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete?")) return;
    await supabase.from("categories").delete().eq("id", id);
    toast({ title: "Deleted" }); load();
  };

  const inputCls = "w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Categories</h1>
        <button onClick={() => { setForm({ name: "", slug: "", image: "", description: "", sort_order: "0" }); setEditing(null); setShowForm(true); }} className="btn-primary text-sm flex items-center gap-1.5"><Plus className="w-4 h-4" /> Add Category</button>
      </div>

      {showForm && (
        <div className="bg-card rounded-xl border border-border p-4 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input className={inputCls} placeholder="Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value, slug: genSlug(e.target.value) })} />
            <input className={inputCls} placeholder="Slug" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
            <input className={inputCls} placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
            <input className={inputCls} placeholder="Sort Order" type="number" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: e.target.value })} />
          </div>
          <textarea className={inputCls} placeholder="Description" rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <div className="flex gap-2">
            <button onClick={handleSave} className="btn-primary text-sm">Save</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {categories.map(c => (
          <div key={c.id} className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
            {c.image && <img src={c.image} className="w-12 h-12 rounded-lg object-cover" />}
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{c.name}</p>
              <p className="text-xs text-muted-foreground">{c.slug}</p>
            </div>
            <div className="flex gap-1">
              <button onClick={() => { setForm({ name: c.name, slug: c.slug, image: c.image || "", description: c.description || "", sort_order: String(c.sort_order || 0) }); setEditing(c.id); setShowForm(true); }} className="p-1.5 hover:bg-muted rounded"><Pencil className="w-3.5 h-3.5" /></button>
              <button onClick={() => handleDelete(c.id)} className="p-1.5 hover:bg-destructive/10 rounded text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
        {categories.length === 0 && <p className="text-muted-foreground col-span-full text-center py-8">No categories yet</p>}
      </div>
    </div>
  );
};

export default AdminCategories;
