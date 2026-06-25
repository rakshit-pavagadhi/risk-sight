import { z } from 'zod';

export const createQuoteSchema = z.object({
  body: z.object({
    customer: z.string().min(1, "Customer is required"),
    project: z.string().min(1, "Project is required"),
    estimated_value: z.number().min(0, "Estimated value cannot be negative")
  })
});

export const updateStatusSchema = z.object({
  params: z.object({
    id: z.string()
  }),
  body: z.object({
    status: z.enum(['New', 'In Review', 'Needs Info', 'Completed'], {
      errorMap: () => ({ message: "Invalid status" })
    })
  })
});