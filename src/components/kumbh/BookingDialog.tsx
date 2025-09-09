"use client";

import { useFormState } from "react-dom";
import { useEffect, useState, useRef } from "react";
import { bookBedAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import type { Camp } from "@/lib/data";
import { SubmitButton } from "./SubmitButton";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

interface BookingDialogProps {
  camp: Camp;
  children: React.ReactNode;
}

const initialState = {
  message: null,
  errors: null,
  success: false,
};

export function BookingDialog({ camp, children }: BookingDialogProps) {
  const [state, formAction] = useFormState(bookBedAction, initialState);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Booking Confirmed!",
        description: state.message,
      });
      setIsOpen(false);
      formRef.current?.reset();
    } else if (state.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Booking Failed",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Book a Bed</DialogTitle>
          <DialogDescription>
            Book a bed at {camp.name}. Please fill in your details below.
          </DialogDescription>
        </DialogHeader>
        <form ref={formRef} action={formAction} className="grid gap-4 py-4">
          {state.message && !state.success && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}

          <input type="hidden" name="campName" value={camp.name} />

          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" placeholder="Pilgrim's Name" required />
            {state?.errors?.name && (
              <p className="text-sm text-destructive">{state.errors.name[0]}</p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="contact">Contact Number</Label>
            <Input
              id="contact"
              name="contact"
              placeholder="9876543210"
              type="tel"
              required
            />
            {state?.errors?.contact && (
              <p className="text-sm text-destructive">
                {state.errors.contact[0]}
              </p>
            )}
          </div>

          <div className="grid gap-2">
            <Label>Bed Type</Label>
            <RadioGroup defaultValue="normal" name="bedType">
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  value="normal"
                  id="normal"
                  disabled={camp.beds.normal.available === 0}
                />
                <Label htmlFor="normal" className="font-normal">
                  Normal ({camp.beds.normal.available} available)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  value="emergency"
                  id="emergency"
                  disabled={camp.beds.emergency.available === 0}
                />
                <Label htmlFor="emergency" className="font-normal">
                  Emergency ({camp.beds.emergency.available} available)
                </Label>
              </div>
            </RadioGroup>
            {state?.errors?.bedType && (
              <p className="text-sm text-destructive">
                {state.errors.bedType[0]}
              </p>
            )}
          </div>

          <DialogFooter className="mt-4 sm:justify-between">
             <DialogClose asChild>
              <Button type="button" variant="ghost">
                Cancel
              </Button>
            </DialogClose>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
