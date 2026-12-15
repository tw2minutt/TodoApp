import { CheckIcon, ChevronDownIcon, FlagIcon, Square3Stack3DIcon } from "@heroicons/react/24/outline";
import { useRef } from "react";
import { pillClass } from "../../../styles/workspaceClasses";
import { t } from "../../../i18n/vi/i18n3";
import { useWorkspace } from "../../../utils/hooks/use-case/workspace/WorkspaceContextProvider";
import { categoryLabels } from "./WorkspaceForm";

export function WorkspaceQuickSelect() {
  const { workspaces, selected, loading, busy, error, select, retry } = useWorkspace();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const choices = [
    { id: null, title: t("workspace.unassigned"), category: null },
    ...workspaces,
  ];

  const closeAndFocus = () => {
    if (detailsRef.current?.open) {
      detailsRef.current.open = false;
      summaryRef.current?.focus();
    }
  };

  const choose = async (id: number | null) => {
    if (!busy && await select(id)) closeAndFocus();
  };

  return (
    <div className="flex min-w-0 max-w-full flex-wrap items-center gap-3">
      <details
        ref={detailsRef}
        className="group relative min-w-0 max-w-full"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.preventDefault();
            closeAndFocus();
          }
        }}
      >
        <summary
          ref={summaryRef}
          className="flex min-w-0 max-w-full cursor-pointer list-none items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-1 hover:bg-[var(--panel-soft)] [&::-webkit-details-marker]:hidden"
        >
          <Square3Stack3DIcon className="size-[18px] shrink-0 text-[var(--accent)]" />
          <span className="sr-only">{t("workspace.select")}</span>
          <span className="min-w-0 truncate font-heading text-base font-semibold">
            {loading ? t("loading") : selected?.title ?? t("workspace.unassigned")}
          </span>
          {selected && <span className={`${pillClass} shrink-0 bg-[var(--panel-raised)]`}>{t(categoryLabels[selected.category])}</span>}
          <ChevronDownIcon className="size-[18px] shrink-0 text-[var(--muted)] group-open:rotate-180" />
        </summary>
        <div className="absolute left-0 top-full z-30 mt-2 grid w-80 max-w-[calc(100vw-2rem)] gap-2 rounded-xl border border-[var(--border)] bg-[var(--panel-dark)] p-2 shadow-lg">
          <p className="flex items-center justify-between gap-2 px-2 py-1 text-xs text-[var(--muted)]">
            <span>{t("workspace.saved")}</span>
            <span className="font-telemetry text-[var(--accent)]">{t("workspace.count", { count: workspaces.length })}</span>
          </p>
          {error && (
            <div className="flex flex-wrap items-center gap-2 px-2 text-xs">
              <p className="text-[var(--error)]" role="alert">{error}</p>
              <button type="button" disabled={busy || loading} className="text-[var(--accent)] underline" onClick={retry}>
                {t("common.retry")}
              </button>
            </div>
          )}
          {loading ? (
            <p role="status" className="px-2 py-1 text-xs text-[var(--muted)]">{t("loading")}</p>
          ) : (
            <ul className="grid max-h-72 gap-1 overflow-y-auto p-1" aria-label={t("workspace.select")}>
              {choices.map(({ id, title, category }) => {
                const active = (selected?.id ?? null) === id;
                return (
                  <li key={id ?? "unassigned"}>
                    <button
                      type="button"
                      className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-[var(--panel-soft)] aria-pressed:bg-[var(--accent-panel)] aria-pressed:text-[var(--accent-muted)] aria-disabled:opacity-70"
                      aria-pressed={active}
                      aria-disabled={busy}
                      onClick={() => { void choose(id); }}
                    >
                      <span className="min-w-0 flex-1 break-words">{title}</span>
                      {category && <span className={`${pillClass} shrink-0 bg-[var(--panel-raised)]`}>{t(categoryLabels[category])}</span>}
                      {active && <CheckIcon className="size-4 shrink-0" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </details>
      {selected?.metadata.currentLevelOrStage && (
        <p className="flex min-w-0 items-center gap-1 break-words text-xs text-[var(--muted)]">
          <FlagIcon className="size-4 shrink-0" /> {selected.metadata.currentLevelOrStage}
        </p>
      )}
    </div>
  );
}
