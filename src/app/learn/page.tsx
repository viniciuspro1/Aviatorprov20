
'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Download, FileText, Star, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { VideoPlayer } from '@/components/VideoPlayer';

export default function LearnPage() {
  const modules = [
    {
      id: 1,
      title: 'Módulo 1: Introdução',
      imageUrl: 'https://i.imgur.com/LXp3ktd.jpeg',
      content: <VideoPlayer videoId="1151651434" />,
    },
    {
      id: 2,
      title: 'BAIXAR O ROBO',
      imageUrl: 'https://i.imgur.com/zKoXjrF.jpeg',
      content: (
        <div className="flex flex-col items-center justify-center p-4 text-center">
          <p className="mb-4 text-muted-foreground">
            Clique no botão abaixo para baixar o aplicativo.
          </p>
          <Button asChild>
            <Link href="/download">
              <Download className="mr-2 h-4 w-4" /> Baixar
            </Link>
          </Button>
        </div>
      ),
    },
    {
      id: 3,
      title: 'Baixar Ebook',
      imageUrl: 'https://i.imgur.com/26aMDsW.jpeg',
      content: (
        <div className="flex flex-col items-center justify-center p-4 text-center">
          <p className="mb-4 text-muted-foreground">
            Clique no botão abaixo para acessar o ebook.
          </p>
          <Button asChild>
            <Link href="/pdf">
              <FileText className="mr-2 h-4 w-4" /> Ver Ebook
            </Link>
          </Button>
        </div>
      ),
    },
    {
      id: 4,
      title: 'Módulo 4',
      imageUrl: 'https://i.imgur.com/RTnhw0x.jpeg',
      content: (
        <div className="flex flex-col items-center justify-center p-4 text-center">
          <p className="mb-4 text-muted-foreground">
            Conteúdo do Módulo 4.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-foreground">
          Aprenda a Usar o ROBO
        </h1>
        <p className="text-muted-foreground">
          Navegue pelos módulos para dominar a ferramenta.
        </p>
      </header>

      <div className="flex justify-center">
        <Carousel className="w-full max-w-xs sm:max-w-sm md:max-w-md">
          <CarouselContent>
            {modules.map((module) => (
              <CarouselItem key={module.id}>
                <div className="p-1">
                  <h2 className="mb-4 text-center text-xl font-semibold">
                    {module.title}
                  </h2>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer bg-card transition-transform hover:scale-105">
                        <CardContent className="flex aspect-[9/16] items-center justify-center overflow-hidden p-0">
                          <Image
                            src={module.imageUrl}
                            alt={module.title}
                            width={350}
                            height={622}
                            className="h-full w-full object-cover"
                          />
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{module.title}</DialogTitle>
                      </DialogHeader>
                      {module.content}
                      <DialogFooter className="pt-4">
                        <DialogClose asChild>
                          <Button variant="outline">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Voltar
                          </Button>
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-foreground" />
          <CarouselNext className="text-foreground" />
        </Carousel>
      </div>
    </div>
  );
}
