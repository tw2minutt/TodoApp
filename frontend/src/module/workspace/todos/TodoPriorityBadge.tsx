import { t } from "../../../i18n/vi/i18n3";
import { getTodoPriority, todoPriorities } from "./todoPriority";

export function TodoPriorityBadge({ score }: { score: number }) {
  const { label, color } = todoPriorities[getTodoPriority(score)];

  return (
    <span className={`inline-flex shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium leading-[14px] ${color}`}>
      {t(label)}
    </span>
  );
}
