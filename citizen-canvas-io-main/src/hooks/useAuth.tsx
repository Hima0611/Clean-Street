import { ReactNode, createContext, useContext, useState } from "react";
import { User } from "@/lib/types";
import { currentUser } from "@/lib/mock-data";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (data: Partial<User> & { password: string }) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, _password: string) => {
    if (email && _password.length >= 6) {
      setUser(email === "admin@cleanstreet.com" ? { ...currentUser, role: "admin", email } : { ...currentUser, email });
      return true;
    }
    return false;
  };

  const register = (data: Partial<User> & { password: string }) => {
    if (data.email && data.password.length >= 6) {
      setUser({ ...currentUser, ...data, id: "2", role: "user" } as User);
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
