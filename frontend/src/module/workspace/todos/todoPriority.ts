export const todoPriorities = {
  low: { score: 25, label: "todo.priorityLow", color: "bg-emerald-500/15 text-emerald-300" },
  medium: { score: 50, label: "todo.priorityMedium", color: "bg-amber-500/15 text-amber-300" },
  high: { score: 75, label: "todo.priorityHigh", color: "bg-red-500/15 text-red-300" },
} as const;

export type TodoPriority = keyof typeof todoPriorities;

export function getTodoPriority(score: number): TodoPriority {
  if (score <= 33) return "low";
  if (score <= 66) return "medium";
  return "high";
}
