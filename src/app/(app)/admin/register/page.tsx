"use client";

import { RegisterUserForm } from "@/components/RegisterUserForm";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function RegisterUserPage() {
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
       <Button asChild variant="ghost" className="mb-4">
        <Link href="/admin">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para o Painel
        </Link>
      </Button>
      <div className="flex justify-center">
        <div className="w-full max-w-2xl">
            <RegisterUserForm />
        </div>
      </div>
    </div>
  );
}
