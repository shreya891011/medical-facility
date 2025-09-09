"use client";

import type { Camp } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bed, BedDouble, Stethoscope, MapPin } from "lucide-react";
import { BookingDialog } from "./BookingDialog";
import { CampSummary } from "./CampSummary";

interface CampCardProps {
  camp: Camp;
}

export function CampCard({ camp }: CampCardProps) {
  const totalAvailableBeds =
    camp.beds.emergency.available + camp.beds.normal.available;
  const emergencyCapacity =
    (camp.beds.emergency.engaged / camp.beds.emergency.total) * 100;

  return (
    <Card className="bg-card/80 backdrop-blur-sm transition-all hover:shadow-primary/10 hover:shadow-lg hover:border-primary/20">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="font-headline text-lg">{camp.name}</CardTitle>
          {emergencyCapacity > 80 ? (
             <Badge variant="destructive">High Traffic</Badge>
          ) : (
            <Badge variant="secondary">Normal</Badge>
          )}
        </div>
        <CardDescription className="flex items-center gap-2 pt-1 text-xs">
          <MapPin className="w-3 h-3" />
          {camp.location.address}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-x-4 gap-y-6 text-sm">
        <div className="flex items-center gap-3">
          <BedDouble className="w-5 h-5 text-destructive shrink-0" />
          <div>
            <p className="font-semibold">Emergency</p>
            <p className="text-muted-foreground">
              {camp.beds.emergency.available} / {camp.beds.emergency.total} free
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Bed className="w-5 h-5 text-accent shrink-0" />
          <div>
            <p className="font-semibold">Normal</p>
            <p className="text-muted-foreground">
              {camp.beds.normal.available} / {camp.beds.normal.total} free
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 col-span-2">
          <Stethoscope className="w-5 h-5 text-primary shrink-0" />
          <div>
            <p className="font-semibold">{camp.doctors.available} Doctors Available</p>
            <p className="text-muted-foreground">Ready to assist</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2 pt-4">
        <CampSummary camp={camp} />
        <BookingDialog camp={camp}>
          <Button disabled={totalAvailableBeds === 0} size="sm">
            {totalAvailableBeds === 0 ? "No Beds Available" : "Book Bed"}
          </Button>
        </BookingDialog>
      </CardFooter>
    </Card>
  );
}
