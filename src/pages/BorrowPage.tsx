import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/shared/DataTable";
import { FormModal, FormField } from "@/components/shared/FormModal";
import { mockBorrowRecords, BorrowRecord } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const borrowFields: FormField[] = [
  { key: "bookTitle", label: "Book Title", required: true },
  { key: "borrower", label: "Borrower Name", required: true },
];

export default function BorrowPage() {
  const [records, setRecords] = useState<BorrowRecord[]>(mockBorrowRecords);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const handleIssue = () => {
    const newRecord: BorrowRecord = {
      id: String(Date.now()),
      bookId: "0",
      bookTitle: form.bookTitle || "",
      borrower: form.borrower || "",
      borrowDate: new Date().toISOString().split("T")[0],
      returnDate: null,
      status: "borrowed",
    };
    setRecords(prev => [newRecord, ...prev]);
    setModalOpen(false);
    toast({ title: "Book issued successfully" });
  };

  const handleReturn = (record: BorrowRecord) => {
    setRecords(prev =>
      prev.map(r => r.id === record.id ? { ...r, status: "returned" as const, returnDate: new Date().toISOString().split("T")[0] } : r)
    );
    toast({ title: "Book returned successfully" });
  };

  const columns = [
    { key: "bookTitle", label: "Book" },
    { key: "borrower", label: "Borrower" },
    { key: "borrowDate", label: "Borrow Date" },
    { key: "returnDate", label: "Return Date", render: (r: BorrowRecord) => r.returnDate || "—" },
    {
      key: "status", label: "Status",
      render: (r: BorrowRecord) => (
        <Badge variant={r.status === "returned" ? "secondary" : r.status === "overdue" ? "destructive" : "default"}>
          {r.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Borrow / Return</h1>
          <p className="text-muted-foreground">Manage book borrowing and returns.</p>
        </div>
        <Button onClick={() => { setForm({}); setModalOpen(true); }}>
          <ArrowLeftRight className="mr-2 h-4 w-4" /> Issue Book
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={records}
            searchKeys={["bookTitle", "borrower"]}
            actions={(record) =>
              record.status !== "returned" ? (
                <Button variant="outline" size="sm" onClick={() => handleReturn(record)}>
                  Return
                </Button>
              ) : null
            }
          />
        </CardContent>
      </Card>

      <FormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Issue Book"
        fields={borrowFields}
        values={form}
        onChange={(k, v) => setForm(prev => ({ ...prev, [k]: v }))}
        onSubmit={handleIssue}
        submitLabel="Issue"
      />
    </div>
  );
}
