"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";

const LeadSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
  zipCode: z.string().optional(),
  type: z.enum(["WATER_REPORT", "NEWSLETTER"]),
});

export async function submitLead(formData: FormData) {
  const data = {
    email: formData.get("email") as string,
    name: formData.get("name") as string || undefined,
    zipCode: formData.get("zipCode") as string || undefined,
    type: formData.get("type") as string,
  };

  try {
    const validatedData = LeadSchema.parse(data);
    const lead = await prisma.lead.create({
      data: validatedData,
    });
    return { success: true, lead };
  } catch (error) {
    console.error("Error submitting lead:", error);
    return { success: false, error: "Failed to submit lead" };
  }
}

