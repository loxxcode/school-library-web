// Mock data for the school library and stock management system

export interface Department {
  id: string;
  name: string;
  shortName: string;
  description: string;
  levels: Level[];
}

export interface Level {
  id: string;
  name: string;
  classes: SchoolClass[];
}

export interface SchoolClass {
  id: string;
  name: string;
}

export interface Student {
  id: string;
  name: string;
  studentId: string;
  departmentId: string;
  levelId: string;
  classId: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  quantity: number;
  available: number;
  isbn: string;
}

export interface BorrowRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  borrower: string;
  studentId: string;
  borrowDate: string;
  returnDate: string | null;
  status: "borrowed" | "returned" | "overdue";
}

export interface StockItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minQuantity: number;
  supplier: string;
  lastRestocked: string;
}

export interface Activity {
  id: string;
  type: "library" | "stock";
  action: string;
  item: string;
  user: string;
  date: string;
}

export const mockDepartments: Department[] = [
  {
    id: "1", name: "Mathematics Chemistry Biology", shortName: "MCB",
    description: "Mathematics Chemistry Biology",
    levels: [
      { id: "l1", name: "Senior 1", classes: [{ id: "c1", name: "CLASS A" }, { id: "c2", name: "CLASS B" }] },
      { id: "l2", name: "Senior 2", classes: [{ id: "c3", name: "CLASS A" }, { id: "c4", name: "CLASS B" }] },
    ],
  },
  {
    id: "2", name: "Primary", shortName: "PR",
    description: "Primary",
    levels: [
      { id: "l3", name: "Primary 1", classes: [{ id: "c5", name: "CLASS A" }] },
      { id: "l4", name: "Primary 2", classes: [{ id: "c6", name: "CLASS A" }, { id: "c7", name: "CLASS B" }] },
    ],
  },
];

export const mockStudents: Student[] = [
  { id: "1", name: "Gvc", studentId: "Fs233sd", departmentId: "1", levelId: "l1", classId: "c1" },
  { id: "2", name: "John Doe", studentId: "JD001", departmentId: "1", levelId: "l1", classId: "c2" },
  { id: "3", name: "Jane Smith", studentId: "JS002", departmentId: "2", levelId: "l3", classId: "c5" },
  { id: "4", name: "Alex Brown", studentId: "AB003", departmentId: "1", levelId: "l2", classId: "c3" },
];

export const mockBooks: Book[] = [
  { id: "1", title: "Introduction to Algorithms", author: "Thomas Cormen", category: "Computer Science", quantity: 10, available: 7, isbn: "978-0262033848" },
  { id: "2", title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", quantity: 15, available: 12, isbn: "978-0061120084" },
  { id: "3", title: "Physics for Scientists", author: "Raymond Serway", category: "Physics", quantity: 8, available: 3, isbn: "978-1133947271" },
  { id: "4", title: "Calculus Early Transcendentals", author: "James Stewart", category: "Mathematics", quantity: 12, available: 9, isbn: "978-1285741550" },
  { id: "5", title: "Chemistry: The Central Science", author: "Theodore Brown", category: "Chemistry", quantity: 6, available: 2, isbn: "978-0134414232" },
  { id: "6", title: "World History", author: "William Duiker", category: "History", quantity: 10, available: 8, isbn: "978-1305091207" },
];

export const mockBorrowRecords: BorrowRecord[] = [
  { id: "1", bookId: "1", bookTitle: "Introduction to Algorithms", borrower: "John Smith", studentId: "JD001", borrowDate: "2024-01-10", returnDate: null, status: "borrowed" },
  { id: "2", bookId: "2", bookTitle: "To Kill a Mockingbird", borrower: "Emily Davis", studentId: "JS002", borrowDate: "2024-01-08", returnDate: "2024-01-20", status: "returned" },
  { id: "3", bookId: "3", bookTitle: "Physics for Scientists", borrower: "Alex Wilson", studentId: "AB003", borrowDate: "2023-12-15", returnDate: null, status: "overdue" },
];

export const mockStockItems: StockItem[] = [
  { id: "1", name: "Whiteboard Markers", category: "Stationery", quantity: 150, minQuantity: 50, supplier: "Office Pro", lastRestocked: "2024-01-10" },
  { id: "2", name: "A4 Paper Reams", category: "Paper", quantity: 30, minQuantity: 20, supplier: "Paper World", lastRestocked: "2024-01-05" },
  { id: "3", name: "Lab Goggles", category: "Lab Equipment", quantity: 8, minQuantity: 15, supplier: "Science Supply Co", lastRestocked: "2023-12-20" },
  { id: "4", name: "Printer Ink Cartridge", category: "Electronics", quantity: 5, minQuantity: 10, supplier: "Tech Store", lastRestocked: "2024-01-08" },
  { id: "5", name: "Notebooks (100 pages)", category: "Stationery", quantity: 200, minQuantity: 100, supplier: "Office Pro", lastRestocked: "2024-01-12" },
  { id: "6", name: "Chalk Boxes", category: "Stationery", quantity: 12, minQuantity: 20, supplier: "School Supplies Inc", lastRestocked: "2023-12-28" },
];

export const mockActivities: Activity[] = [
  { id: "1", type: "library", action: "Book Borrowed", item: "Introduction to Algorithms", user: "John Smith", date: "2024-01-15" },
  { id: "2", type: "stock", action: "Item Restocked", item: "A4 Paper Reams", user: "Mike Chen", date: "2024-01-14" },
  { id: "3", type: "library", action: "Book Returned", item: "To Kill a Mockingbird", user: "Emily Davis", date: "2024-01-13" },
  { id: "4", type: "stock", action: "Low Stock Alert", item: "Lab Goggles", user: "System", date: "2024-01-12" },
  { id: "5", type: "library", action: "New Book Added", item: "Data Structures", user: "Sarah Johnson", date: "2024-01-11" },
  { id: "6", type: "stock", action: "Item Added", item: "USB Cables", user: "Mike Chen", date: "2024-01-10" },
];

export const bookUsageData = [
  { month: "Sep", borrowed: 45, returned: 38 },
  { month: "Oct", borrowed: 52, returned: 48 },
  { month: "Nov", borrowed: 61, returned: 55 },
  { month: "Dec", borrowed: 35, returned: 42 },
  { month: "Jan", borrowed: 58, returned: 50 },
  { month: "Feb", borrowed: 48, returned: 45 },
];

export const stockUsageData = [
  { month: "Sep", consumed: 120, restocked: 150 },
  { month: "Oct", consumed: 135, restocked: 100 },
  { month: "Nov", consumed: 110, restocked: 130 },
  { month: "Dec", consumed: 90, restocked: 80 },
  { month: "Jan", consumed: 145, restocked: 160 },
  { month: "Feb", consumed: 125, restocked: 140 },
];

export const bookCategoryData = [
  { name: "Computer Science", value: 25 },
  { name: "Fiction", value: 20 },
  { name: "Physics", value: 15 },
  { name: "Mathematics", value: 18 },
  { name: "Chemistry", value: 12 },
  { name: "History", value: 10 },
];
