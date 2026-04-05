import { BookOpen, ArrowLeftRight } from "lucide-react";
import { StatCard } from "@/components/shared/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/shared/DataTable";
import { mockBooks, mockBorrowRecords, bookUsageData } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function LibraryDashboard() {
  const totalBooks = mockBooks.reduce((a, b) => a + b.quantity, 0);
  const borrowed = mockBorrowRecords.filter(r => r.status !== "returned").length;

  const recentColumns = [
    { key: "bookTitle", label: "Book" },
    { key: "borrower", label: "Borrower" },
    { key: "borrowDate", label: "Date" },
    {
      key: "status", label: "Status",
      render: (r: typeof mockBorrowRecords[0]) => (
        <Badge variant={r.status === "returned" ? "secondary" : r.status === "overdue" ? "destructive" : "default"}>
          {r.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard title="Total Books" value={totalBooks} icon={BookOpen} color="primary" />
        <StatCard title="Borrowed Books" value={borrowed} icon={ArrowLeftRight} color="warning" />
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Books Usage Trend</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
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
        <CardHeader><CardTitle className="text-base">Recent Borrow Activity</CardTitle></CardHeader>
        <CardContent>
          <DataTable columns={recentColumns} data={mockBorrowRecords} searchKeys={["bookTitle", "borrower"]} />
        </CardContent>
      </Card>
    </div>
  );
}
