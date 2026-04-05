import React, { createContext, useContext, useState, useCallback } from "react";

export type UserRole = "admin" | "library_manager" | "stock_manager";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Mock users for demo purposes - will be replaced with Supabase auth
const MOCK_USERS: Record<string, User & { password: string }> = {
  "admin@school.com": {
    id: "1",
    email: "admin@school.com",
    name: "Admin User",
    role: "admin",
    password: "admin123",
  },
  "librarian@school.com": {
    id: "2",
    email: "librarian@school.com",
    name: "Sarah Johnson",
    role: "library_manager",
    password: "lib123",
  },
  "stock@school.com": {
    id: "3",
    email: "stock@school.com",
    name: "Mike Chen",
    role: "stock_manager",
    password: "stock123",
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("auth_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback(async (email: string, password: string) => {
    const mockUser = MOCK_USERS[email];
    if (mockUser && mockUser.password === password) {
      const { password: _, ...userData } = mockUser;
      setUser(userData);
      localStorage.setItem("auth_user", JSON.stringify(userData));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("auth_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
