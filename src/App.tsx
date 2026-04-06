import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import LoginPage from "@/pages/LoginPage";
import DashboardPage from "@/pages/DashboardPage";
import SchoolInfoPage from "@/pages/SchoolInfoPage";
import BooksPage from "@/pages/BooksPage";
import StudentsPage from "@/pages/StudentsPage";
import BorrowPage from "@/pages/BorrowPage";
import ReturnPage from "@/pages/ReturnPage";
import StockPage from "@/pages/StockPage";
import AlertsPage from "@/pages/AlertsPage";
import ReportsPage from "@/pages/ReportsPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && user && !allowedRoles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return <DashboardLayout>{children}</DashboardLayout>;
}

function AuthRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<AuthRoute><LoginPage /></AuthRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/school-info" element={<ProtectedRoute allowedRoles={["admin"]}><SchoolInfoPage /></ProtectedRoute>} />
            <Route path="/books" element={<ProtectedRoute allowedRoles={["admin", "library_manager"]}><BooksPage /></ProtectedRoute>} />
            <Route path="/students" element={<ProtectedRoute allowedRoles={["admin", "library_manager"]}><StudentsPage /></ProtectedRoute>} />
            <Route path="/borrow" element={<ProtectedRoute allowedRoles={["admin", "library_manager"]}><BorrowPage /></ProtectedRoute>} />
            <Route path="/return" element={<ProtectedRoute allowedRoles={["admin", "library_manager"]}><ReturnPage /></ProtectedRoute>} />
            <Route path="/stock" element={<ProtectedRoute allowedRoles={["admin", "stock_manager"]}><StockPage /></ProtectedRoute>} />
            <Route path="/alerts" element={<ProtectedRoute allowedRoles={["admin", "stock_manager"]}><AlertsPage /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute allowedRoles={["admin"]}><ReportsPage /></ProtectedRoute>} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
