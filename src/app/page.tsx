import { Header } from '@/components/kumbh/Header';
import { CampList } from '@/components/kumbh/CampList';
import { camps } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary">
                Medical Camps
              </h2>
              <p className="text-muted-foreground">
                Real-time availability at medical facilities across the Mela
                area.
              </p>
            </div>
          </CardHeader>
          <CardContent>
            <Separator className="mb-4" />
            <CampList camps={camps} />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
