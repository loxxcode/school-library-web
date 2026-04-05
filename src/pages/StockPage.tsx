import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/shared/DataTable";
import { FormModal, FormField } from "@/components/shared/FormModal";
import { mockStockItems, StockItem } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const stockFields: FormField[] = [
  { key: "name", label: "Item Name", required: true },
  { key: "category", label: "Category", required: true },
  { key: "quantity", label: "Quantity", type: "number", required: true },
  { key: "minQuantity", label: "Min Quantity", type: "number", required: true },
  { key: "supplier", label: "Supplier", required: true },
];

export default function StockPage() {
  const [items, setItems] = useState<StockItem[]>(mockStockItems);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<StockItem | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const openAdd = () => { setEditing(null); setForm({}); setModalOpen(true); };
  const openEdit = (item: StockItem) => {
    setEditing(item);
    setForm({ name: item.name, category: item.category, quantity: String(item.quantity), minQuantity: String(item.minQuantity), supplier: item.supplier });
    setModalOpen(true);
  };

  const handleSubmit = () => {
    if (editing) {
      setItems(prev => prev.map(i => i.id === editing.id ? { ...i, ...form, quantity: Number(form.quantity), minQuantity: Number(form.minQuantity) } : i));
      toast({ title: "Item updated" });
    } else {
      const newItem: StockItem = {
        id: String(Date.now()),
        name: form.name || "",
        category: form.category || "",
        quantity: Number(form.quantity) || 0,
        minQuantity: Number(form.minQuantity) || 0,
        supplier: form.supplier || "",
        lastRestocked: new Date().toISOString().split("T")[0],
      };
      setItems(prev => [newItem, ...prev]);
      toast({ title: "Item added" });
    }
    setModalOpen(false);
  };

  const handleDelete = (item: StockItem) => {
    setItems(prev => prev.filter(i => i.id !== item.id));
    toast({ title: "Item deleted", variant: "destructive" });
  };

  const columns = [
    { key: "name", label: "Item" },
    { key: "category", label: "Category" },
    {
      key: "quantity", label: "Qty",
      render: (r: StockItem) => (
        <div className="flex items-center gap-2">
          <span className={r.quantity < r.minQuantity ? "font-semibold text-destructive" : ""}>{r.quantity}</span>
          {r.quantity < r.minQuantity && <Badge variant="destructive" className="text-[10px]">Low</Badge>}
        </div>
      ),
    },
    { key: "supplier", label: "Supplier" },
    { key: "lastRestocked", label: "Last Restocked" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Manage Stock</h1>
          <p className="text-muted-foreground">Add, edit, and manage stock items.</p>
        </div>
        <Button onClick={openAdd}><Plus className="mr-2 h-4 w-4" /> Add Item</Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={items}
            searchKeys={["name", "category", "supplier"]}
            actions={(item) => (
              <div className="flex items-center justify-end gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(item)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(item)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            )}
          />
        </CardContent>
      </Card>

      <FormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit Item" : "Add Item"}
        fields={stockFields}
        values={form}
        onChange={(k, v) => setForm(prev => ({ ...prev, [k]: v }))}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
