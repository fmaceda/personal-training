import { z } from "zod";

const rsvpSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  response: z.enum(["yes", "no", "maybe"]),
});

export default rsvpSchema;
