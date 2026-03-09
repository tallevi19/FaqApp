import { z } from "zod";

export const faqSchema = z.object({
  question: z.string().min(3).max(255),
  answerHtml: z.string().min(3),
  status: z.enum(["DRAFT", "ACTIVE"]),
  sortOrder: z.number().int().min(0).default(0),
  internalTag: z.string().max(64).optional().nullable()
});

export const assignmentSchema = z.object({
  faqItemId: z.string(),
  productGid: z.string().optional().nullable(),
  applyToAll: z.boolean().default(false),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0)
});
