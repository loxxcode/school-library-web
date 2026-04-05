import { Package, AlertTriangle } from "lucide-react";
import { StatCard } from "@/components/shared/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/shared/DataTable";
import { mockStockItems, stockUsageData } from "@/data/mockData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function StockDashboard() {
  const totalItems = mockStockItems.reduce((a, b) => a + b.quantity, 0);
  const lowStock = mockStockItems.filter(i => i.quantity < i.minQuantity).length;

  const lowStockItems = mockStockItems.filter(i => i.quantity < i.minQuantity);
  const columns = [
    { key: "name", label: "Item" },
    { key: "category", label: "Category" },
    {
      key: "quantity", label: "Qty",
      render: (r: typeof mockStockItems[0]) => (
        <span className={r.quantity < r.minQuantity ? "font-semibold text-destructive" : ""}>
          {r.quantity}
        </span>
      ),
    },
    { key: "minQuantity", label: "Min Qty" },
    { key: "supplier", label: "Supplier" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard title="Total Items" value={totalItems} icon={Package} color="info" />
        <StatCard title="Low Stock Items" value={lowStock} icon={AlertTriangle} color="destructive" />
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Stock Usage Trend</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={stockUsageData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="consumed" stroke="hsl(0, 72%, 51%)" strokeWidth={2} />
              <Line type="monotone" dataKey="restocked" stroke="hsl(217, 91%, 50%)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {lowStockItems.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" /> Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} data={lowStockItems} searchKeys={["name"]} />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
