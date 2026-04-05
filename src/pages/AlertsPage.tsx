import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/shared/DataTable";
import { mockStockItems } from "@/data/mockData";
import { Progress } from "@/components/ui/progress";

export default function AlertsPage() {
  const lowStockItems = mockStockItems.filter(i => i.quantity < i.minQuantity);

  const columns = [
    { key: "name", label: "Item" },
    { key: "category", label: "Category" },
    {
      key: "quantity", label: "Current / Min",
      render: (r: typeof mockStockItems[0]) => (
        <div className="space-y-1">
          <span className="text-sm font-medium text-destructive">{r.quantity} / {r.minQuantity}</span>
          <Progress value={(r.quantity / r.minQuantity) * 100} className="h-1.5" />
        </div>
      ),
    },
    { key: "supplier", label: "Supplier" },
    {
      key: "status", label: "Status",
      render: (r: typeof mockStockItems[0]) => {
        const pct = r.quantity / r.minQuantity;
        return (
          <Badge variant="destructive">
            {pct < 0.5 ? "Critical" : "Low"}
          </Badge>
        );
      },
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <AlertTriangle className="h-6 w-6 text-destructive" /> Low Stock Alerts
        </h1>
        <p className="text-muted-foreground">{lowStockItems.length} items below minimum quantity.</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <DataTable columns={columns} data={lowStockItems} searchKeys={["name", "category"]} pageSize={10} />
        </CardContent>
      </Card>
    </div>
  );
}
