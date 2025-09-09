import { Header } from '@/components/kumbh/Header';
import { CampList } from '@/components/kumbh/CampList';
import { camps } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { MapView } from '@/components/kumbh/MapView';

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      <main className="flex-1 grid md:grid-cols-[400px_1fr] overflow-hidden">
        <div className="flex flex-col h-full border-r">
          <div className="p-4 space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary">
              Medical Camps
            </h2>
            <p className="text-muted-foreground text-sm">
              Real-time availability at medical facilities across the Mela area.
            </p>
          </div>
          <Separator />
          <CampList camps={camps} />
        </div>

        <div className="relative h-full">
          <MapView />
        </div>
      </main>
    </div>
  );
}
