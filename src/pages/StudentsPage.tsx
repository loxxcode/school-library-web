import { useState, useMemo } from "react";
import { Plus, Upload, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FormModal, FormField } from "@/components/shared/FormModal";
import { mockStudents, mockDepartments, Student } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

const studentFields: FormField[] = [
  { key: "name", label: "Name", required: true },
  { key: "studentId", label: "Student ID", required: true },
];

type FilterType = "all" | "class" | "level" | "dept";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [filterDept, setFilterDept] = useState("");
  const [filterLevel, setFilterLevel] = useState("");
  const [filterClass, setFilterClass] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const getDeptName = (id: string) => mockDepartments.find(d => d.id === id)?.shortName || id;
  const getLevelName = (deptId: string, levelId: string) => {
    const dept = mockDepartments.find(d => d.id === deptId);
    return dept?.levels.find(l => l.id === levelId)?.name || levelId;
  };
  const getClassName = (deptId: string, levelId: string, classId: string) => {
    const dept = mockDepartments.find(d => d.id === deptId);
    const level = dept?.levels.find(l => l.id === levelId);
    return level?.classes.find(c => c.id === classId)?.name || classId;
  };

  const allLevels = mockDepartments.flatMap(d => d.levels.map(l => ({ ...l, deptId: d.id })));
  const allClasses = mockDepartments.flatMap(d => d.levels.flatMap(l => l.classes.map(c => ({ ...c, levelId: l.id, deptId: d.id }))));

  const filtered = useMemo(() => {
    let result = students;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(s => s.name.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q));
    }
    if (filterType === "dept" && filterDept) result = result.filter(s => s.departmentId === filterDept);
    if (filterType === "level" && filterLevel) result = result.filter(s => s.levelId === filterLevel);
    if (filterType === "class" && filterClass) result = result.filter(s => s.classId === filterClass);
    return result;
  }, [students, search, filterType, filterDept, filterLevel, filterClass]);

  const handleAdd = () => {
    const newStudent: Student = {
      id: String(Date.now()),
      name: form.name || "",
      studentId: form.studentId || "",
      departmentId: mockDepartments[0]?.id || "1",
      levelId: mockDepartments[0]?.levels[0]?.id || "l1",
      classId: mockDepartments[0]?.levels[0]?.classes[0]?.id || "c1",
    };
    setStudents(prev => [newStudent, ...prev]);
    setModalOpen(false);
    toast({ title: "Student added" });
  };

  const handleDelete = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    toast({ title: "Student deleted", variant: "destructive" });
  };

  const handleCSVUpload = () => {
    toast({ title: "CSV Upload", description: "CSV upload will be available with backend integration." });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Students</h1>
          <p className="text-muted-foreground">Manage registered students</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleCSVUpload}>
            <Upload className="mr-2 h-4 w-4" /> Upload CSV
          </Button>
          <Button onClick={() => { setForm({}); setModalOpen(true); }}>
            <Plus className="mr-2 h-4 w-4" /> Add Student
          </Button>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant={filterType === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilterType("all")}
        >
          <Users className="mr-1 h-3 w-3" /> All
        </Button>
        <Button
          variant={filterType === "class" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilterType("class")}
        >
          Class
        </Button>
        <Button
          variant={filterType === "level" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilterType("level")}
        >
          Level
        </Button>
        <Button
          variant={filterType === "dept" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilterType("dept")}
        >
          Dept
        </Button>

        {filterType === "dept" && (
          <Select value={filterDept} onValueChange={setFilterDept}>
            <SelectTrigger className="w-40 h-8">
              <SelectValue placeholder="Select dept" />
            </SelectTrigger>
            <SelectContent>
              {mockDepartments.map(d => (
                <SelectItem key={d.id} value={d.id}>{d.shortName}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        {filterType === "level" && (
          <Select value={filterLevel} onValueChange={setFilterLevel}>
            <SelectTrigger className="w-40 h-8">
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              {allLevels.map(l => (
                <SelectItem key={l.id} value={l.id}>{l.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        {filterType === "class" && (
          <Select value={filterClass} onValueChange={setFilterClass}>
            <SelectTrigger className="w-40 h-8">
              <SelectValue placeholder="Select class" />
            </SelectTrigger>
            <SelectContent>
              {allClasses.map(c => (
                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {/* Search */}
      <div className="max-w-md">
        <Input
          placeholder="Search students..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="h-10"
        />
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Student ID</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>Class</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(s => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell>{s.studentId}</TableCell>
                  <TableCell>{getDeptName(s.departmentId)}</TableCell>
                  <TableCell>{getLevelName(s.departmentId, s.levelId)}</TableCell>
                  <TableCell>{getClassName(s.departmentId, s.levelId, s.classId)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(s.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    No students found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground">Total: {filtered.length} student(s)</p>

      <FormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Student"
        fields={studentFields}
        values={form}
        onChange={(k, v) => setForm(prev => ({ ...prev, [k]: v }))}
        onSubmit={handleAdd}
      />
    </div>
  );
}
