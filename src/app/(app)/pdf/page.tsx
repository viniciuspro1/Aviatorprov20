import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

const PDF_URL = "https://drive.google.com/file/d/1WAvnqcZ1Ju6jlZ76OkPMuXuaXoiGtGGB/view?usp=drivesdk";

export default function PdfPage() {
  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4 py-8">
       <Card className="w-full max-w-md text-center shadow-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Adquira o PDF</CardTitle>
          <CardDescription>Acesse nosso guia completo em formato PDF.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild size="lg" className="w-full text-lg h-14">
            <a href={PDF_URL} target="_blank" rel="noopener noreferrer">
              <FileText className="mr-2 h-6 w-6" />
              Ver PDF
            </a>
          </Button>
           <p className="text-xs text-muted-foreground mt-4">
            Você será redirecionado para o Google Drive para visualizar o documento.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
