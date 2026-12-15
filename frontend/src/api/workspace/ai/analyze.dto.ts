import type { TodoItemDto } from "../todos/todo.dto";

export interface AnalyzeRequestDto {
  workspaceId: number;
  prompt?: string;
  imageBase64?: string;
  isAutoTriggered?: boolean;
}

export interface AnalyzeResponseDto {
  aiMessage: string;
  updatedStage: string;
  updatedMasterSummary: string;
  aiGeneratedAt: string;
  generatedTodos: TodoItemDto[];
}
