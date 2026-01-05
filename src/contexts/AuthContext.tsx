"use client";

import {
  createContext,
  useState,
  useEffect,
  type ReactNode,
  useCallback,
} from "react";
import { useRouter } from "next/navigation";
import { type User, type Credentials, validateUser, ADMIN_EMAIL } from "@/lib/auth";

interface AuthContextType {
  user: User | null;
  login: (credentials: Credentials) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
  isAdmin: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("aviator-user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem("aviator-user");
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(
    async (credentials: Credentials): Promise<boolean> => {
      const validatedUser = await validateUser(credentials);
      if (validatedUser) {
        setUser(validatedUser);
        localStorage.setItem("aviator-user", JSON.stringify(validatedUser));
        return true;
      }
      return false;
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("aviator-user");
    router.push("/");
  }, [router]);

  const isAdmin = user?.email === ADMIN_EMAIL;

  const value = { user, login, logout, loading, isAdmin };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
