import { VideoPlayer } from "@/components/VideoPlayer";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import Image from "next/image";

export default function LearnPage() {
  const modules = [
    { id: 1, title: "Módulo 1: Introdução", component: (
        <Image
            src="https://i.imgur.com/3Y3jbsR.jpeg"
            alt="Introdução ao Aviator Pro"
            width={350}
            height={622}
            className="object-cover w-full h-full"
        />
      )
    },
    { id: 2, title: "BAIXAR O ROBO", component: (
        <div className="flex flex-col items-center justify-center h-full p-4 text-center">
          <p className="mb-4 text-muted-foreground">Clique no botão abaixo para baixar o aplicativo.</p>
          <Button asChild>
            <Link href="/download">
              <Download className="mr-2 h-4 w-4" /> Baixar
            </Link>
          </Button>
        </div>
      ) 
    },
    { id: 3, title: "Baixar Ebook", component: (
        <div className="flex flex-col items-center justify-center h-full p-4 text-center">
          <p className="mb-4 text-muted-foreground">Clique no botão abaixo para acessar o ebook.</p>
          <Button asChild>
            <Link href="/pdf">
              <FileText className="mr-2 h-4 w-4" /> Ver Ebook
            </Link>
          </Button>
        </div>
      )
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-foreground">Aprenda a Usar o ROBO</h1>
        <p className="text-muted-foreground">Navegue pelos módulos para dominar a ferramenta.</p>
      </header>

      <div className="flex justify-center">
        <Carousel className="w-full max-w-xs sm:max-w-sm md:max-w-md">
          <CarouselContent>
            {modules.map((module) => (
              <CarouselItem key={module.id}>
                <div className="p-1">
                  <h2 className="text-xl font-semibold text-center mb-4">{module.title}</h2>
                  <Card className="bg-card">
                    <CardContent className="flex aspect-[9/16] items-center justify-center p-0 overflow-hidden">
                      {module.component}
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-foreground"/>
          <CarouselNext className="text-foreground"/>
        </Carousel>
      </div>
    </div>
  );
}
