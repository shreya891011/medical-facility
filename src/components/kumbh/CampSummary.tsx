"use client";

import { useState } from "react";
import { summarizeCampReports } from "@/ai/flows/summarize-camp-reports";
import type { SummarizeCampReportsOutput } from "@/ai/flows/summarize-camp-reports";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Loader2, BrainCircuit } from "lucide-react";
import type { Camp } from "@/lib/data";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface CampSummaryProps {
  camp: Camp;
}

export function CampSummary({ camp }: CampSummaryProps) {
  const [summary, setSummary] =
    useState<SummarizeCampReportsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerateSummary = async () => {
    // If summary is already generated, don't re-fetch
    if (summary) return;

    setIsLoading(true);
    setError(null);
    try {
      const input = {
        campName: camp.name,
        patientCount: camp.patientCount,
        emergencyBedsAvailable: camp.beds.emergency.available,
        emergencyBedsEngaged: camp.beds.emergency.engaged,
        normalBedsAvailable: camp.beds.normal.available,
        doctorCount: camp.doctors.available,
      };
      const result = await summarizeCampReports(input);
      setSummary(result);
    } catch (e) {
      setError("Failed to generate summary. Please try again later.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          // Reset state on close
          setSummary(null);
          setError(null);
          setIsLoading(false);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          onClick={handleGenerateSummary}
        >
          <BrainCircuit className="mr-2 h-4 w-4" />
          AI Summary
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <BrainCircuit className="text-primary"/> AI-Powered Summary
          </DialogTitle>
          <DialogDescription>
            An AI-generated overview of {camp.name}'s current status.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 min-h-[100px] flex items-center justify-center">
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p>Analyzing camp data...</p>
            </div>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {summary && (
            <div className="text-sm rounded-md border bg-secondary/30 p-4 text-secondary-foreground space-y-3">
              <p>{summary.summary}</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setIsOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
