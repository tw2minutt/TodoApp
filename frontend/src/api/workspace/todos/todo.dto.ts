import type { ReviewAction, SuggestionStatus } from "../../../types/domain";

export interface SubtaskDto {
  title: string;
  isDone: boolean;
}

export interface AiSuggestionsDto {
  rationale: string;
  tips: string;
}

export interface TodoItemDto {
  id: number;
  userId: number;
  workspaceId: number | null;
  title: string;
  completed: boolean;
  priorityScore: number;
  subtasks: SubtaskDto[];
  aiSuggestions: AiSuggestionsDto | null;
  suggestionStatus: SuggestionStatus;
  aiGeneratedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoDto {
  title: string;
  workspaceId?: number;
  priorityScore?: number;
  subtasks?: SubtaskDto[];
}

export interface UpdateTodoDto {
  title?: string;
  priorityScore?: number;
  subtasks?: SubtaskDto[];
  completed?: boolean;
}

export interface ReviewTodoDto {
  action: ReviewAction;
}

export interface TodoFilterDto {
  page?: number;
  limit?: number;
  search?: string;
  workspaceId?: number;
  unassigned?: boolean;
  completed?: boolean;
  suggestionStatus?: SuggestionStatus;
}
