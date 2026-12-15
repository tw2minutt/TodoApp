import type { WorkspaceCategory } from "../../../types/domain";

export interface ContextMetadataDto {
  platform?: string;
  currentLevelOrStage?: string;
  playStyleOrRole?: string;
}

export interface CreateContextDto {
  category: WorkspaceCategory;
  title: string;
  description?: string;
  metadata?: ContextMetadataDto;
}

export type UpdateContextDto = Partial<CreateContextDto> & {
  masterSummary?: string;
};

export interface ContextFilterDto {
  page?: number;
  limit?: number;
  category?: WorkspaceCategory;
  isActive?: boolean;
}

export interface WorkspaceContextDto extends Omit<CreateContextDto, "description" | "metadata"> {
  id: number;
  userId: number;
  description: string | null;
  metadata: ContextMetadataDto;
  masterSummary: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
