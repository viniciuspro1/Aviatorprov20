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
import { Download, FileText, ArrowLeft } from 'lucide-react';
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

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}


export default function LearnPage() {
  const videoList = [
    { id: '1151706236', title: 'Vídeo 1' },
    { id: '1151706388', title: 'Vídeo 2' },
    { id: '1151707476', title: 'Vídeo 3' },
    { id: '1151707616', title: 'Vídeo 4' },
    { id: '1151707868', title: 'Vídeo 5' },
  ];

  const modules = [
    {
      id: 1,
      title: 'Módulo 1: Introdução',
      imageUrl: 'https://imgur.com/yKdC9Hj.jpeg',
      content: (
        <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto">
          {videoList.map((video, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-2">{video.title}</h3>
              <VideoPlayer videoId={video.id} />
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 2,
      title: 'lista de fornecedores',
      imageUrl: 'https://i.imgur.com/ru7kuB2.jpeg',
      content: (
        <div className="flex flex-col items-center justify-center p-4 text-center">
          <p className="mb-4 text-muted-foreground">
            Clique no botão abaixo para baixar a lista de fornecedores.
          </p>
          <Button asChild>
            <a href="https://drive.google.com/file/d/1q_ohknkq9VQ4SbZrOoa3w5va9E36xFza/view?usp=drivesdk" target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-4 w-4" /> Baixar
            </a>
          </Button>
        </div>
      ),
    },
    {
      id: 3,
      title: 'criação de conta visa',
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
      title: 'SUPORTE NO WHATSAPP',
      imageUrl: 'https://i.imgur.com/RvoMpEI.jpeg',
      content: (
        <div className="flex flex-col items-center justify-center p-4 text-center">
          <p className="mb-4 text-foreground">
            Robô do bac bo do favorito disponível a bom preço.
          </p>
          <Button asChild>
            <a
              href="https://api.whatsapp.com/send/?phone=244949594867&text&type=phone_number&app_absent=0&wame_ctl=1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="mr-2 h-4 w-4" />
              Contactar
            </a>
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex w-full flex-col items-center justify-center px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-primary" style={{ color: 'green', fontSize: '1.75rem' }}>
          Aprenda a importar a partir dos fornecedores de forma segura em kwanza
        </h1>
      </header>

      <div className="flex w-full justify-center">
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
