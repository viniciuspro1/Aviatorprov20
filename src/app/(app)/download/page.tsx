import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";

const DOWNLOAD_URL = "https://www.mediafire.com/file/7q1z4h5uvx18nj9/Aviators_World_Strategy_v3.8.0.apk/file";

export default function DownloadPage() {
  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4 py-8">
      <Card className="w-full max-w-md text-center shadow-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Baixe o Aplicativo</CardTitle>
          <CardDescription>Obtenha a versão mais recente do nosso aplicativo para Android.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild size="lg" className="w-full text-lg h-14">
            <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-6 w-6" />
              Baixar Agora
            </a>
          </Button>
           <p className="text-xs text-muted-foreground mt-4">
            Você será redirecionado para o Mediafire para baixar o arquivo .apk.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
