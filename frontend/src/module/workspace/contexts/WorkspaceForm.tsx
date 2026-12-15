import { useState, type FormEvent } from "react";
import { controlClass, inputClass, primaryClass } from "../../../styles/workspaceClasses";
import { t } from "../../../i18n/vi/i18n3";
import { workspaceCategories, type WorkspaceCategory } from "../../../types/domain";
import type { CreateContextDto, WorkspaceContextDto } from "../../../api/workspace/contexts/context.dto";

type WorkspaceDraft = CreateContextDto & { masterSummary?: string };

export const categoryLabels = {
  game: "workspace.categoryGame",
  study: "workspace.categoryStudy",
  work: "workspace.categoryWork",
  general: "workspace.categoryGeneral",
} as const;

export function WorkspaceForm({ workspace, busy, onSave, onCancel }: {
  workspace?: WorkspaceContextDto;
  busy: boolean;
  onSave: (draft: WorkspaceDraft) => Promise<void>;
  onCancel: () => void;
}) {
  const [error, setError] = useState("");
  const fieldClass = `${inputClass} w-full bg-[var(--panel)] py-1.5`;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const title = String(values.get("title") ?? "").trim();
    if (!title) {
      setError(t("workspace.titleRequired"));
      return;
    }
    try {
      setError("");
      await onSave({
        title,
        category: values.get("category") as WorkspaceCategory,
        description: String(values.get("description") ?? ""),
        metadata: {
          currentLevelOrStage: String(values.get("stage") ?? ""),
          platform: String(values.get("platform") ?? ""),
          playStyleOrRole: String(values.get("role") ?? ""),
        },
        ...(workspace && { masterSummary: String(values.get("summary") ?? "") }),
      });
    } catch {
      setError(t("workspace.saveError"));
    }
  };

  return (
    <form className="grid gap-3 rounded-xl border border-[var(--border)] bg-[var(--panel-dark)] p-4" onSubmit={submit}>
      <h2 className="font-heading text-base font-semibold">{t(workspace ? "workspace.edit" : "workspace.create")}</h2>
      <fieldset className="grid gap-3 disabled:opacity-70" disabled={busy}>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1">
            {t("workspace.name")}
            <input name="title" className={fieldClass} defaultValue={workspace?.title} required maxLength={100} autoFocus />
          </label>
          <label className="grid gap-1">
            {t("workspace.category")}
            <select name="category" className={fieldClass} defaultValue={workspace?.category ?? "general"}>
              {workspaceCategories.map((value) => <option key={value} value={value}>{t(categoryLabels[value])}</option>)}
            </select>
          </label>
        </div>
        <label className="grid gap-1">
          {t("workspace.description")}
          <textarea name="description" className={fieldClass} defaultValue={workspace?.description ?? ""} maxLength={500} rows={2} />
        </label>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="grid gap-1">
            {t("workspace.stage")}
            <input name="stage" className={fieldClass} defaultValue={workspace?.metadata.currentLevelOrStage} maxLength={200} />
          </label>
          <label className="grid gap-1">
            {t("workspace.platform")}
            <input name="platform" className={fieldClass} defaultValue={workspace?.metadata.platform} maxLength={100} />
          </label>
          <label className="grid gap-1">
            {t("workspace.role")}
            <input name="role" className={fieldClass} defaultValue={workspace?.metadata.playStyleOrRole} maxLength={200} />
          </label>
        </div>
        {workspace && (
          <label className="grid gap-1">
            {t("workspace.summary")}
            <textarea name="summary" className={fieldClass} defaultValue={workspace.masterSummary} maxLength={4000} rows={3} />
          </label>
        )}
        <div className="flex justify-end gap-2">
          <button className={`${controlClass} bg-[var(--panel)]`} type="button" onClick={onCancel}>{t("common.cancel")}</button>
          <button className={primaryClass} type="submit">{t("common.save")}</button>
        </div>
      </fieldset>
      {error && <p role="alert" className="text-xs text-[var(--error)]">{error}</p>}
    </form>
  );
}
