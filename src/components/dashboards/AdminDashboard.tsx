import { BookOpen, Package, ArrowLeftRight, AlertTriangle } from "lucide-react";
import { StatCard } from "@/components/shared/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/shared/DataTable";
import {
  mockBooks, mockStockItems, mockActivities,
  bookUsageData, stockUsageData, mockBorrowRecords,
} from "@/data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line,
} from "recharts";

export function AdminDashboard() {
  const totalBooks = mockBooks.reduce((a, b) => a + b.quantity, 0);
  const totalStock = mockStockItems.reduce((a, b) => a + b.quantity, 0);
  const borrowedBooks = mockBorrowRecords.filter(r => r.status === "borrowed" || r.status === "overdue").length;
  const lowStock = mockStockItems.filter(i => i.quantity < i.minQuantity).length;

  const activityColumns = [
    { key: "date", label: "Date" },
    { key: "action", label: "Action" },
    { key: "item", label: "Item" },
    { key: "user", label: "User" },
    {
      key: "type", label: "Type",
      render: (row: typeof mockActivities[0]) => (
        <Badge variant={row.type === "library" ? "default" : "secondary"}>
          {row.type}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Books" value={totalBooks} icon={BookOpen} trend="+5%" trendUp color="primary" />
        <StatCard title="Total Stock Items" value={totalStock} icon={Package} trend="+2%" trendUp color="info" />
        <StatCard title="Borrowed Books" value={borrowedBooks} icon={ArrowLeftRight} color="warning" />
        <StatCard title="Low Stock Items" value={lowStock} icon={AlertTriangle} color="destructive" />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Books Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={bookUsageData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Legend />
                <Bar dataKey="borrowed" fill="hsl(217, 91%, 50%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="returned" fill="hsl(142, 71%, 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Stock Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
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
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable columns={activityColumns} data={mockActivities} searchKeys={["action", "item", "user"]} />
        </CardContent>
      </Card>
    </div>
  );
}
