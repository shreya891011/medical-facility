"use server";

import { z } from "zod";

const bookingSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  contact: z
    .string()
    .min(10, { message: "Please enter a valid 10-digit contact number." })
    .max(15),
  bedType: z.enum(["emergency", "normal"], {
    errorMap: () => ({ message: "Please select a bed type." }),
  }),
  campName: z.string(),
});

export async function bookBedAction(prevState: any, formData: FormData) {
  const validatedFields = bookingSchema.safeParse({
    name: formData.get("name"),
    contact: formData.get("contact"),
    bedType: formData.get("bedType"),
    campName: formData.get("campName"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Booking failed. Please check the fields.",
      success: false,
    };
  }

  // Simulate booking process
  await new Promise((resolve) => setTimeout(resolve, 1500));

  console.log("Booking confirmed:", validatedFields.data);

  return {
    success: true,
    message: `Bed booked at ${validatedFields.data.campName}! A confirmation will be sent to you shortly.`,
    errors: null,
  };
}
