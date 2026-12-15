import type { SuggestionStatus } from "../../../shared/enums/domain.js";

export interface Subtask {
  title: string;
  isDone: boolean;
}

export interface AiSuggestions {
  rationale: string;
  tips: string;
}

export interface TodoItemEntity {
  id: number;
  userId: number;
  workspaceId: number | null;
  title: string;
  completed: boolean;
  priorityScore: number;
  subtasks: Subtask[];
  aiSuggestions: AiSuggestions | null;
  suggestionStatus: SuggestionStatus;
  aiGeneratedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReviewTodoResult {
  todo: TodoItemEntity;
  createdNewTodo: false;
}
