import { z } from "zod";

const eventSchema = z.object({
  title: z.string().min(2).max(100),
  description: z.string().min(10).max(200),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  location: z.string().min(2).max(100),
  createdBy: z.string().email().optional(), // Optional field for the email of the user who created the event
  updatedBy: z.string().email().optional(), // Optional field for the email of the user who updated the event
});

export default eventSchema;
