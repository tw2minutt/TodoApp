import type { WorkspaceCategory } from "../../../shared/enums/domain.js";

export interface ContextMetadata {
  platform?: string;
  currentLevelOrStage?: string;
  playStyleOrRole?: string;
}

export interface WorkspaceContextEntity {
  id: number;
  userId: number;
  category: WorkspaceCategory;
  title: string;
  description: string | null;
  metadata: ContextMetadata;
  masterSummary: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
