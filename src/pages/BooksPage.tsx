import { useState } from "react";
import { Plus, Pencil, Trash2, ArrowLeftRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { FormModal, FormField } from "@/components/shared/FormModal";
import { mockBooks, Book } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const bookFields: FormField[] = [
  { key: "title", label: "Title", required: true },
  { key: "author", label: "Author", required: true },
  { key: "category", label: "Category", required: true },
  { key: "quantity", label: "Quantity", type: "number", required: true },
  { key: "isbn", label: "ISBN" },
];

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>(mockBooks);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const { toast } = useToast();
  const navigate = useNavigate();

  const openAdd = () => { setEditingBook(null); setForm({}); setModalOpen(true); };
  const openEdit = (book: Book) => {
    setEditingBook(book);
    setForm({ title: book.title, author: book.author, category: book.category, quantity: String(book.quantity), isbn: book.isbn });
    setModalOpen(true);
  };

  const handleSubmit = () => {
    if (editingBook) {
      setBooks(prev => prev.map(b => b.id === editingBook.id ? { ...b, ...form, quantity: Number(form.quantity), available: Number(form.quantity) } : b));
      toast({ title: "Book updated" });
    } else {
      const newBook: Book = {
        id: String(Date.now()),
        title: form.title || "",
        author: form.author || "",
        category: form.category || "",
        quantity: Number(form.quantity) || 0,
        available: Number(form.quantity) || 0,
        isbn: form.isbn || "",
      };
      setBooks(prev => [newBook, ...prev]);
      toast({ title: "Book added" });
    }
    setModalOpen(false);
  };

  const handleDelete = (book: Book) => {
    setBooks(prev => prev.filter(b => b.id !== book.id));
    toast({ title: "Book deleted", variant: "destructive" });
  };

  const columns = [
    { key: "title", label: "Title" },
    { key: "author", label: "Author" },
    { key: "category", label: "Category" },
    { key: "quantity", label: "Total" },
    { key: "available", label: "Available" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Manage Books</h1>
          <p className="text-muted-foreground">Add, edit, and manage library books.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => window.location.href = "/borrow"}>
            <ArrowLeftRight className="mr-2 h-4 w-4" /> Borrow Book
          </Button>
          <Button onClick={openAdd}><Plus className="mr-2 h-4 w-4" /> Add Book</Button>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={books}
            searchKeys={["title", "author", "category"]}
            actions={(book) => (
              <div className="flex items-center justify-end gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(book)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(book)}>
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
        title={editingBook ? "Edit Book" : "Add Book"}
        fields={bookFields}
        values={form}
        onChange={(k, v) => setForm(prev => ({ ...prev, [k]: v }))}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
