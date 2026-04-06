import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { mockDepartments, mockStudents, mockBorrowRecords, BorrowRecord } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

export default function ReturnPage() {
  const [deptId, setDeptId] = useState("");
  const [levelId, setLevelId] = useState("");
  const [classId, setClassId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [records, setRecords] = useState<BorrowRecord[]>(mockBorrowRecords);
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

  const selectedStudent = mockStudents.find(s => s.id === selectedStudentId);

  const borrowedBooks = useMemo(() => {
    if (!selectedStudent) return [];
    return records.filter(r => r.studentId === selectedStudent.studentId && r.status !== "returned");
  }, [selectedStudent, records]);

  const handleReturn = (recordId: string) => {
    setRecords(prev => prev.map(r =>
      r.id === recordId ? { ...r, status: "returned" as const, returnDate: new Date().toISOString().split("T")[0] } : r
    ));
    toast({ title: "Book returned successfully" });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Return Book</h1>
        <p className="text-muted-foreground">Process book returns</p>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <h2 className="text-lg font-semibold">Find Student</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Department</Label>
              <Select value={deptId} onValueChange={(v) => { setDeptId(v); setLevelId(""); setClassId(""); setSelectedStudentId(""); }}>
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
              <Select value={levelId} onValueChange={(v) => { setLevelId(v); setClassId(""); setSelectedStudentId(""); }} disabled={!dept}>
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
              <Select value={classId} onValueChange={(v) => { setClassId(v); setSelectedStudentId(""); }} disabled={!level}>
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
              <Select value={selectedStudentId} onValueChange={setSelectedStudentId}>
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

      {selectedStudent && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">Borrowed Books — {selectedStudent.name}</h2>
            {borrowedBooks.length === 0 ? (
              <p className="text-sm text-muted-foreground">No borrowed books for this student.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Book</TableHead>
                    <TableHead>Borrow Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-24"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {borrowedBooks.map(r => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium">{r.bookTitle}</TableCell>
                      <TableCell>{r.borrowDate}</TableCell>
                      <TableCell>
                        <Badge variant={r.status === "overdue" ? "destructive" : "default"}>
                          {r.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" onClick={() => handleReturn(r.id)}>
                          Return
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
