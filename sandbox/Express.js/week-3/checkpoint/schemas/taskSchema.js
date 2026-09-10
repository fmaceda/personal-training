import { z } from "zod";

const taskSchema = z.object({
  title: z.string().max(50),
  description: z.string().max(500).optional(),
  status: z.enum(["todo", "in-progress", "done"]).default("todo"),
});

export default taskSchema;
