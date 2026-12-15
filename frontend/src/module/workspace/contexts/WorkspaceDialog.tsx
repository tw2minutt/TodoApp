import { PencilSquareIcon, PlusIcon, Square3Stack3DIcon } from "@heroicons/react/24/outline";
import { useState, type RefObject } from "react";
import { BaseModal } from "../../../components";
import { controlClass, pillClass, primaryClass } from "../../../styles/workspaceClasses";
import { t } from "../../../i18n/vi/i18n3";
import type { WorkspaceContextDto } from "../../../api/workspace/contexts/context.dto";
import { useWorkspace } from "../../../utils/hooks/use-case/workspace/WorkspaceContextProvider";
import { categoryLabels, WorkspaceForm } from "./WorkspaceForm";

export const workspaceDialogId = "workspace-context-dialog";

export function WorkspaceDialog({ dialogRef }: { dialogRef: RefObject<HTMLDialogElement | null> }) {
  const { workspaces, selected, loading, busy, error, select, save, retry } = useWorkspace();
  const [editor, setEditor] = useState<WorkspaceContextDto | "create" | null>(null);

  return (
    <BaseModal
      id={workspaceDialogId}
      dialogRef={dialogRef}
      title={t("workspace.manage")}
      icon={<Square3Stack3DIcon className="size-5 shrink-0 text-[var(--accent)]" />}
      busy={busy}
      onClose={() => setEditor(null)}
    >
      <div className="grid gap-4">
        {error && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <p role="alert" className="text-[var(--error)]">{error}</p>
            <button type="button" disabled={loading || busy || Boolean(editor)} onClick={retry} className="text-[var(--accent)] underline">
              {t("common.retry")}
            </button>
          </div>
        )}

        {editor ? (
          <WorkspaceForm
            workspace={editor === "create" ? undefined : editor}
            busy={busy}
            onCancel={() => setEditor(null)}
            onSave={async (draft) => {
              await save(draft, editor === "create" ? undefined : editor.id);
              setEditor(null);
            }}
          />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-base font-semibold">{t("workspace.saved")}</h3>
              <button className={primaryClass} type="button" disabled={loading || busy} onClick={() => setEditor("create")}>
                <PlusIcon className="size-4" /> {t("workspace.create")}
              </button>
            </div>

            {loading ? (
              <p role="status" className="text-sm text-[var(--muted)]">{t("loading")}</p>
            ) : (
              <>
                {!error && workspaces.length === 0 && <p className="text-sm text-[var(--muted)]">{t("workspace.empty")}</p>}
                <ul className="grid gap-2" aria-label={t("workspace.select")}>
                  <li>
                    <button
                      type="button"
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-left font-medium hover:bg-[var(--panel-soft)] aria-pressed:border-[var(--accent)] aria-pressed:text-[var(--accent)]"
                      disabled={busy}
                      aria-pressed={selected === null}
                      onClick={() => { void select(null); }}
                    >
                      {t("workspace.unassigned")}
                    </button>
                  </li>
                  {workspaces.map((workspace) => (
                    <li key={workspace.id} className="flex min-w-0 items-center gap-2">
                      <button
                        type="button"
                        className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-left hover:bg-[var(--panel-soft)] aria-pressed:border-[var(--accent)] aria-pressed:text-[var(--accent)]"
                        disabled={busy}
                        aria-pressed={selected?.id === workspace.id}
                        onClick={() => { void select(workspace.id); }}
                      >
                        <span className="min-w-0 break-words font-medium">{workspace.title}</span>
                        <span className={`${pillClass} bg-[var(--panel-raised)]`}>{t(categoryLabels[workspace.category])}</span>
                      </button>
                      <button
                        type="button"
                        className={`${controlClass} size-9 shrink-0 bg-[var(--panel)] !p-0`}
                        aria-label={t("workspace.editNamed", { name: workspace.title })}
                        disabled={busy}
                        onClick={() => setEditor(workspace)}
                      >
                        <PencilSquareIcon className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </div>
    </BaseModal>
  );
}
