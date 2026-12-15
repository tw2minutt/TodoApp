import { z } from "zod";
import { suggestionStatuses } from "../../../shared/enums/domain.js";
import type { Subtask } from "../../todos/interfaces/todo.types.js";

export const analyzeRequestDtoSchema = z.object({
  workspaceId: z.coerce.number().int().positive(),
  prompt: z.string().trim().max(4000).optional(),
  imageBase64: z.string().min(1).optional(),
  isAutoTriggered: z.boolean().default(false),
}).strict().refine(
  (value) => Boolean(value.prompt || value.imageBase64),
  "A prompt or image is required"
);

export interface GeneratedTodoDto {
  id: number;
  title: string;
  priorityScore: number;
  suggestionStatus: (typeof suggestionStatuses)[number];
  subtasks: Subtask[];
  aiSuggestions: {
    rationale: string;
    tips: string;
  };
}

export interface AnalyzeResponseDto {
  aiMessage: string;
  updatedStage: string;
  updatedMasterSummary: string;
  aiGeneratedAt: string;
  generatedTodos: GeneratedTodoDto[];
}

export type AnalyzeRequestDto = z.infer<typeof analyzeRequestDtoSchema>;
