import { useAuth } from "@/contexts/AuthContext";
import { AdminDashboard } from "@/components/dashboards/AdminDashboard";
import { LibraryDashboard } from "@/components/dashboards/LibraryDashboard";
import { StockDashboard } from "@/components/dashboards/StockDashboard";

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {user.name.split(" ")[0]}</h1>
        <p className="text-muted-foreground">Here's what's happening today.</p>
      </div>

      {user.role === "admin" && <AdminDashboard />}
      {user.role === "library_manager" && <LibraryDashboard />}
      {user.role === "stock_manager" && <StockDashboard />}
    </div>
  );
}
