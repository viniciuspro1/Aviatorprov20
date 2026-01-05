"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import LoginPage from "./login/page";
import LearnPage from "./learn/page";

export default function AppRootPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated === undefined) return; 

    if (isAuthenticated) {
      router.replace("/learn");
    } else {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  if (isAuthenticated === undefined) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Carregando...</p>
      </div>
    );
  }

  return isAuthenticated ? <LearnPage /> : <LoginPage />;
}
