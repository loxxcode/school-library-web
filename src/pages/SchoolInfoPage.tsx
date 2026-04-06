import { useState } from "react";
import { Plus, Building2, ChevronDown, ChevronRight, Trash2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FormModal, FormField } from "@/components/shared/FormModal";
import { mockDepartments, Department, Level, SchoolClass } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const deptFields: FormField[] = [
  { key: "shortName", label: "Short Name", required: true, placeholder: "e.g. MCB" },
  { key: "name", label: "Full Name", required: true, placeholder: "e.g. Mathematics Chemistry Biology" },
];

const levelFields: FormField[] = [
  { key: "name", label: "Level Name", required: true, placeholder: "e.g. Senior 1" },
];

const classFields: FormField[] = [
  { key: "name", label: "Class Name", required: true, placeholder: "e.g. CLASS A" },
];

export default function SchoolInfoPage() {
  const [departments, setDepartments] = useState<Department[]>(mockDepartments);
  const [expandedDepts, setExpandedDepts] = useState<Set<string>>(new Set());
  const [expandedLevels, setExpandedLevels] = useState<Set<string>>(new Set());
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"department" | "level" | "class">("department");
  const [modalContext, setModalContext] = useState<{ deptId?: string; levelId?: string }>({});
  const [form, setForm] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const toggleDept = (id: string) => {
    setExpandedDepts(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleLevel = (id: string) => {
    setExpandedLevels(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const openAddDept = () => {
    setModalType("department");
    setModalContext({});
    setForm({});
    setModalOpen(true);
  };

  const openAddLevel = (deptId: string) => {
    setModalType("level");
    setModalContext({ deptId });
    setForm({});
    setModalOpen(true);
  };

  const openAddClass = (deptId: string, levelId: string) => {
    setModalType("class");
    setModalContext({ deptId, levelId });
    setForm({});
    setModalOpen(true);
  };

  const handleSubmit = () => {
    if (modalType === "department") {
      const newDept: Department = {
        id: String(Date.now()),
        shortName: form.shortName || "",
        name: form.name || "",
        description: form.name || "",
        levels: [],
      };
      setDepartments(prev => [...prev, newDept]);
      toast({ title: "Department added" });
    } else if (modalType === "level" && modalContext.deptId) {
      const newLevel: Level = { id: String(Date.now()), name: form.name || "", classes: [] };
      setDepartments(prev => prev.map(d =>
        d.id === modalContext.deptId ? { ...d, levels: [...d.levels, newLevel] } : d
      ));
      toast({ title: "Level added" });
    } else if (modalType === "class" && modalContext.deptId && modalContext.levelId) {
      const newClass: SchoolClass = { id: String(Date.now()), name: form.name || "" };
      setDepartments(prev => prev.map(d =>
        d.id === modalContext.deptId
          ? { ...d, levels: d.levels.map(l => l.id === modalContext.levelId ? { ...l, classes: [...l.classes, newClass] } : l) }
          : d
      ));
      toast({ title: "Class added" });
    }
    setModalOpen(false);
  };

  const deleteDept = (id: string) => {
    setDepartments(prev => prev.filter(d => d.id !== id));
    toast({ title: "Department deleted", variant: "destructive" });
  };

  const currentFields = modalType === "department" ? deptFields : modalType === "level" ? levelFields : classFields;
  const currentTitle = modalType === "department" ? "Add Department" : modalType === "level" ? "Add Level" : "Add Class";

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">School Info</h1>
          <p className="text-muted-foreground">Manage departments, levels, and classes</p>
        </div>
        <Button onClick={openAddDept}>
          <Plus className="mr-2 h-4 w-4" /> Add Department
        </Button>
      </div>

      <div className="space-y-3">
        {departments.map(dept => (
          <Card key={dept.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => toggleDept(dept.id)}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{dept.shortName}</p>
                    <p className="text-sm text-muted-foreground">{dept.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={(e) => { e.stopPropagation(); deleteDept(dept.id); }}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  {expandedDepts.has(dept.id) ? <ChevronDown className="h-5 w-5 text-muted-foreground" /> : <ChevronRight className="h-5 w-5 text-muted-foreground" />}
                </div>
              </div>

              {expandedDepts.has(dept.id) && (
                <div className="border-t px-4 pb-4 pt-2 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-muted-foreground">Levels</p>
                    <Button variant="outline" size="sm" onClick={() => openAddLevel(dept.id)}>
                      <Plus className="mr-1 h-3 w-3" /> Add Level
                    </Button>
                  </div>
                  {dept.levels.map(level => (
                    <div key={level.id} className="border rounded-lg">
                      <div
                        className="flex items-center justify-between p-3 cursor-pointer hover:bg-muted/30 transition-colors"
                        onClick={() => toggleLevel(level.id)}
                      >
                        <span className="text-sm font-medium">{level.name}</span>
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">{level.classes.length} class(es)</span>
                          {expandedLevels.has(level.id) ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </div>
                      </div>
                      {expandedLevels.has(level.id) && (
                        <div className="border-t px-3 pb-3 pt-2 space-y-1">
                          {level.classes.map(cls => (
                            <div key={cls.id} className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-2">
                              <span className="text-sm">{cls.name}</span>
                            </div>
                          ))}
                          <Button variant="ghost" size="sm" className="w-full mt-1" onClick={() => openAddClass(dept.id, level.id)}>
                            <Plus className="mr-1 h-3 w-3" /> Add Class
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <FormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={currentTitle}
        fields={currentFields}
        values={form}
        onChange={(k, v) => setForm(prev => ({ ...prev, [k]: v }))}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
