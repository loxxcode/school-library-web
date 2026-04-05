import { useState } from "react";
import { FileText, Download, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function ReportsPage() {
  const [category, setCategory] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const { toast } = useToast();

  const reports = [
    { id: "1", name: "Library Usage Report", description: "Summary of book borrowing and returns", type: "Library" },
    { id: "2", name: "Stock Inventory Report", description: "Current stock levels and usage", type: "Stock" },
    { id: "3", name: "Overdue Books Report", description: "List of overdue book returns", type: "Library" },
    { id: "4", name: "Low Stock Report", description: "Items below minimum stock levels", type: "Stock" },
    { id: "5", name: "Monthly Activity Summary", description: "Combined library and stock activity", type: "General" },
  ];

  const generate = (name: string) => {
    toast({ title: `Generating ${name}...`, description: "Report will be ready shortly." });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Reports</h1>
        <p className="text-muted-foreground">Generate and download reports.</p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><Filter className="h-4 w-4" /> Filters</CardTitle></CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="grid gap-2">
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger><SelectValue placeholder="All categories" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="library">Library</SelectItem>
                  <SelectItem value="stock">Stock</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>From Date</Label>
              <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label>To Date</Label>
              <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reports
          .filter(r => !category || category === "all" || r.type.toLowerCase() === category)
          .map(report => (
            <Card key={report.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">{report.name}</h3>
                    <p className="text-xs text-muted-foreground">{report.description}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full" onClick={() => generate(report.name)}>
                  <Download className="mr-2 h-3 w-3" /> Generate
                </Button>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  );
}
