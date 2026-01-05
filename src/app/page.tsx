"use client";

import { LoginForm } from "@/components/LoginForm";
import { Logo } from "@/components/Logo";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-24 bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="flex justify-center">
          <Logo className="h-12 w-auto text-primary" />
        </div>
        <h1 className="text-center text-3xl font-bold tracking-tight text-foreground">
          Aviator Pro v20
        </h1>
        <LoginForm />
      </div>
    </main>
  );
}
