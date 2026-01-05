"use client";

import { useAuth } from "@/hooks/useAuth";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          Olá, {user?.name || "Usuário"}!
        </h1>
        <p className="text-muted-foreground">Bem-vindo(a) de volta.</p>
      </header>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-4">
          Conteúdo em Destaque
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {PlaceHolderImages.map((item) => (
            <Card key={item.id} className="overflow-hidden border-0 bg-card hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer shadow-lg">
              <CardContent className="p-0">
                <div className="aspect-[2/3]">
                  <Image
                    src={item.imageUrl}
                    alt={item.description}
                    fill
                    className="object-cover"
                    data-ai-hint={item.imageHint}
                  />
                </div>
                 <div className="p-3">
                   <h3 className="font-semibold text-sm text-card-foreground truncate">{item.description}</h3>
                 </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
