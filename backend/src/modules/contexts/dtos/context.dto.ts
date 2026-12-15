import { z } from "zod";
import { workspaceCategories } from "../../../shared/enums/domain.js";

const metadataSchema = z.object({
  platform: z.string().trim().max(100).optional(),
  currentLevelOrStage: z.string().trim().max(200).optional(),
  playStyleOrRole: z.string().trim().max(200).optional(),
}).strict();

const contextFields = {
  category: z.enum(workspaceCategories),
  title: z.string().trim().min(1).max(100),
  description: z.string().trim().max(500).optional(),
  metadata: metadataSchema.optional(),
};

export const createContextDtoSchema = z.object(contextFields).strict();
export const updateContextDtoSchema = z.object({
  ...contextFields,
  masterSummary: z.string().trim().max(4000),
}).partial().strict()
  .refine((value) => Object.keys(value).length > 0, "At least one field is required");

const booleanQuerySchema = z.enum(["true", "false"])
  .transform((value) => value === "true")
  .optional();

export const contextFilterSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  category: z.enum(workspaceCategories).optional(),
  isActive: booleanQuerySchema,
}).strict();

export const contextIdParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
}).strict();

export type CreateContextDto = z.infer<typeof createContextDtoSchema>;
export type UpdateContextDto = z.infer<typeof updateContextDtoSchema>;
export type ContextFilterDto = z.infer<typeof contextFilterSchema>;
export type ContextIdParamsDto = z.infer<typeof contextIdParamsSchema>;
