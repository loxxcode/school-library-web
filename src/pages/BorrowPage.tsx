import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { mockDepartments, mockStudents, mockBooks, Student, Book } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

export default function BorrowPage() {
  const [deptId, setDeptId] = useState("");
  const [levelId, setLevelId] = useState("");
  const [classId, setClassId] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [bookSearch, setBookSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const { toast } = useToast();

  const dept = mockDepartments.find(d => d.id === deptId);
  const level = dept?.levels.find(l => l.id === levelId);

  const matchedStudents = useMemo(() => {
    if (!deptId) return [];
    return mockStudents.filter(s => {
      if (s.departmentId !== deptId) return false;
      if (levelId && s.levelId !== levelId) return false;
      if (classId && s.classId !== classId) return false;
      return true;
    });
  }, [deptId, levelId, classId]);

  const filteredBooks = useMemo(() => {
    if (!bookSearch) return mockBooks.filter(b => b.available > 0);
    const q = bookSearch.toLowerCase();
    return mockBooks.filter(b => b.available > 0 && b.title.toLowerCase().includes(q));
  }, [bookSearch]);

  const handleBorrow = () => {
    if (!selectedStudent || !selectedBook) return;
    toast({ title: "Book borrowed", description: `"${selectedBook.title}" issued to ${selectedStudent.name}` });
    setSelectedBook(null);
    setSelectedStudent(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Borrow Book</h1>
        <p className="text-muted-foreground">Record a new book borrowing</p>
      </div>

      {/* Step 1: Find Student */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h2 className="text-lg font-semibold">1. Find Student</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Department</Label>
              <Select value={deptId} onValueChange={(v) => { setDeptId(v); setLevelId(""); setClassId(""); setSelectedStudent(null); }}>
                <SelectTrigger><SelectValue placeholder="Dept" /></SelectTrigger>
                <SelectContent>
                  {mockDepartments.map(d => (
                    <SelectItem key={d.id} value={d.id}>{d.shortName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Level</Label>
              <Select value={levelId} onValueChange={(v) => { setLevelId(v); setClassId(""); setSelectedStudent(null); }} disabled={!dept}>
                <SelectTrigger><SelectValue placeholder="Level" /></SelectTrigger>
                <SelectContent>
                  {dept?.levels.map(l => (
                    <SelectItem key={l.id} value={l.id}>{l.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Class</Label>
              <Select value={classId} onValueChange={(v) => { setClassId(v); setSelectedStudent(null); }} disabled={!level}>
                <SelectTrigger><SelectValue placeholder="Class" /></SelectTrigger>
                <SelectContent>
                  {level?.classes.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {matchedStudents.length > 0 && (
            <div className="space-y-2 pt-2">
              <Label>Select Student</Label>
              <Select value={selectedStudent?.id || ""} onValueChange={(v) => setSelectedStudent(matchedStudents.find(s => s.id === v) || null)}>
                <SelectTrigger><SelectValue placeholder="Choose student" /></SelectTrigger>
                <SelectContent>
                  {matchedStudents.map(s => (
                    <SelectItem key={s.id} value={s.id}>{s.name} ({s.studentId})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Step 2: Select Book */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h2 className="text-lg font-semibold">2. Select Book</h2>
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search book by name..."
              value={bookSearch}
              onChange={e => setBookSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          {bookSearch && (
            <div className="border rounded-lg divide-y max-h-48 overflow-auto">
              {filteredBooks.map(b => (
                <div
                  key={b.id}
                  className={`flex items-center justify-between p-3 cursor-pointer hover:bg-muted/50 transition-colors ${selectedBook?.id === b.id ? "bg-primary/10" : ""}`}
                  onClick={() => setSelectedBook(b)}
                >
                  <div>
                    <p className="text-sm font-medium">{b.title}</p>
                    <p className="text-xs text-muted-foreground">{b.author} · {b.available} available</p>
                  </div>
                </div>
              ))}
              {filteredBooks.length === 0 && (
                <p className="p-3 text-sm text-muted-foreground text-center">No books found</p>
              )}
            </div>
          )}
          {selectedBook && (
            <div className="rounded-lg border bg-primary/5 p-3">
              <p className="text-sm font-medium">Selected: {selectedBook.title}</p>
              <p className="text-xs text-muted-foreground">by {selectedBook.author}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Submit */}
      <Button
        className="w-full sm:w-auto"
        disabled={!selectedStudent || !selectedBook}
        onClick={handleBorrow}
      >
        Confirm Borrowing
      </Button>
    </div>
  );
}
