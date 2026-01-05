"use client";

import { AdminPanel } from "@/components/AdminPanel";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";

export default function AdminPage() {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return (
      <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md text-center border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center justify-center gap-2">
              <ShieldAlert className="h-8 w-8"/> Acesso Negado
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Você não tem permissão para acessar esta página.
            </CardDescription>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-foreground">Painel do Administrador</h1>
        <p className="text-muted-foreground">Gerencie os usuários do sistema.</p>
      </header>
      <AdminPanel />
    </div>
  );
}
