import { useState, useMemo } from "react";
import { Plus, Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
  const [form, setForm] = useState<Record<string, string>>({});
  const [search, setSearch] = useState("");
  const { toast } = useToast();

  const filtered = useMemo(() => {
    if (!search) return books;
    const q = search.toLowerCase();
    return books.filter(b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q));
  }, [books, search]);

  const handleAdd = () => {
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
    setModalOpen(false);
    toast({ title: "Book added" });
  };

  const handleDelete = (id: string) => {
    setBooks(prev => prev.filter(b => b.id !== id));
    toast({ title: "Book deleted", variant: "destructive" });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Books</h1>
          <p className="text-muted-foreground">Manage your library collection</p>
        </div>
        <Button onClick={() => { setForm({}); setModalOpen(true); }}>
          <Plus className="mr-2 h-4 w-4" /> Add Book
        </Button>
      </div>

      <div className="max-w-lg">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search book by name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 h-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(book => (
          <Card key={book.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1 min-w-0">
                  <h3 className="font-semibold truncate">{book.title}</h3>
                  <p className="text-sm text-muted-foreground">by {book.author}</p>
                  <p className="text-sm text-muted-foreground">{book.category}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive shrink-0"
                  onClick={() => handleDelete(book.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="mt-3 text-right">
                <span className="text-sm font-semibold text-primary">
                  {book.available}/{book.quantity}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No books found
        </div>
      )}

      <FormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Book"
        fields={bookFields}
        values={form}
        onChange={(k, v) => setForm(prev => ({ ...prev, [k]: v }))}
        onSubmit={handleAdd}
      />
    </div>
  );
}
