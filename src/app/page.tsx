import { Header } from '@/components/kumbh/Header';
import { CampList } from '@/components/kumbh/CampList';
import { camps } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="flex flex-col gap-4 h-full">
          <h2 className="font-headline text-3xl font-bold text-primary tracking-tight">
            Medical Camps
          </h2>
          <p className="text-muted-foreground">
            Real-time availability at medical facilities across the Mela area.
          </p>
          <Separator />
          <CampList camps={camps} />
        </div>
      </main>
    </div>
  );
}
