import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  propertyLocation: z
    .string()
    .trim()
    .min(2, "Please enter the property location.")
    .max(200),
  approximateAcreage: z.string().trim().min(1, "Please enter approximate acreage.").max(80),
  message: z.string().trim().min(10, "Please include a short message.").max(2000),
  company: z.string().trim().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
