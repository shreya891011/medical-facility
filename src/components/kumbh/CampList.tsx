import type { Camp } from "@/lib/data";
import { CampCard } from "./CampCard";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CampListProps {
  camps: Camp[];
}

export function CampList({ camps }: CampListProps) {
  return (
    <ScrollArea className="h-[calc(100vh-250px)]">
      <div className="flex flex-col gap-4 pr-4">
        {camps.map((camp) => (
          <CampCard key={camp.id} camp={camp} />
        ))}
        {camps.length === 0 && (
          <div className="text-center text-muted-foreground py-10">
            <p>No medical camps available at the moment.</p>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
