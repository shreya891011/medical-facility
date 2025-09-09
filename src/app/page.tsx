import { Header } from '@/components/kumbh/Header';
import { CampList } from '@/components/kumbh/CampList';
import { camps } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { MapView } from '@/components/kumbh/MapView';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="grid md:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_1.5fr] gap-8 h-full">
          <div className="flex flex-col gap-4 h-full">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary">
                Medical Camps
              </h2>
              <p className="text-muted-foreground">
                Real-time availability at medical facilities across the Mela
                area.
              </p>
            </div>
            <Separator />
            <CampList camps={camps} />
          </div>

          <div className="relative rounded-xl overflow-hidden shadow-lg h-[300px] md:h-auto order-first md:order-last border">
            <MapView />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
              <h3 className="font-headline text-2xl text-white">
                Kumbh Mela Area
              </h3>
              <p className="text-white/80 text-sm">Ujjain, Madhya Pradesh</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
