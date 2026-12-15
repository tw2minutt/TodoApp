export const workspaceCategories = ["game", "study", "work", "general"] as const;
export type WorkspaceCategory = (typeof workspaceCategories)[number];

export const suggestionStatuses = [
  "manual",
  "pending_review",
  "accepted",
  "rejected",
] as const;
export type SuggestionStatus = (typeof suggestionStatuses)[number];

export const reviewActions = ["accept", "reject"] as const;
export type ReviewAction = (typeof reviewActions)[number];
