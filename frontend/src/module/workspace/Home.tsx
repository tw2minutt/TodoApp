import {
  ArrowRightOnRectangleIcon,
  ClipboardDocumentListIcon,
  ComputerDesktopIcon,
  CpuChipIcon,
  RectangleGroupIcon,
  SignalIcon,
  SparklesIcon,
  Square3Stack3DIcon,
} from "@heroicons/react/24/outline";
import { useRef, useState } from "react";
import { useAuth } from "../../utils/hooks/use-case/common/useAuth";
import { t } from "../../i18n/vi/i18n3";
import WorkspaceOverview from "./WorkspaceOverview";
import { controlClass, primaryClass } from "../../styles/workspaceClasses";
import { useWorkspace } from "../../utils/hooks/use-case/workspace/WorkspaceContextProvider";
import { WorkspaceDialog, workspaceDialogId } from "./contexts/WorkspaceDialog";
import { WorkspaceQuickSelect } from "./contexts/WorkspaceQuickSelect";
import { useWorkspaceTodos } from "../../utils/hooks/use-case/workspace/useWorkspaceTodos";
import { TodoPanel } from "./todos/TodoPanel";

const railTabClass = "relative flex w-14 flex-col items-center gap-0.5 whitespace-nowrap rounded-xl border py-2 text-[11px]/[14px] font-medium";
const activeRailTabClass = "border-transparent bg-[var(--accent-panel)] text-[var(--accent-muted)]";
const inactiveRailTabClass = "border-[var(--border)] bg-[var(--panel-dark)] hover:bg-[var(--panel-soft)]";

export default function Home() {
  const [isTodoOpen, setIsTodoOpen] = useState(true);
  const todoToggleRef = useRef<HTMLButtonElement>(null);
  const workspaceDialogRef = useRef<HTMLDialogElement>(null);
  const { logout, token } = useAuth();
  const { selected, loading: loadingWorkspace, busy: switching } = useWorkspace();
  const tasks = useWorkspaceTodos(token, selected?.id ?? null, !loadingWorkspace);
  const { todos, loading, error } = tasks;
  const todoLoading = loadingWorkspace || loading;
  const todoBusy = todoLoading || switching || tasks.busy;

  const remainingCount = todos.filter((todo) => !todo.completed).length;
  const toggleTodo = () => setIsTodoOpen((isOpen) => !isOpen);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] font-workspace text-sm/5 text-[var(--text)] antialiased [color-scheme:dark] selection:bg-[var(--accent-panel)] selection:text-[var(--accent-muted)] md:flex-row [&_:focus-visible]:outline [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[var(--accent)]">
      <aside
        className="z-20 flex flex-none items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--panel)] px-3 py-2 md:sticky md:top-0 md:h-dvh md:w-[76px] md:flex-col md:justify-start md:gap-4 md:border-b-0 md:border-r md:py-4"
        aria-label={t("dashboard.navLabel")}
      >
        <div className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[var(--accent)] text-[var(--accent-text)]" title={t("brand")}>
          <CpuChipIcon className="size-5 shrink-0" />
        </div>
        <nav className="flex items-center gap-2 md:flex-col" aria-label={t("workspace.mode")}>
          <a className={`${railTabClass} ${activeRailTabClass}`} href="#ai-assist-panel">
            <SparklesIcon className="size-5 shrink-0" />
            {t("workspace.assist")}
          </a>
          <button className={`${railTabClass} ${isTodoOpen ? activeRailTabClass : inactiveRailTabClass}`}
            type="button" onClick={toggleTodo} aria-expanded={isTodoOpen} aria-controls="todo-right-panel">
            <ClipboardDocumentListIcon className="size-5 shrink-0" />
            {t("dashboard.todoMode")}
            <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--accent)] px-[5px] font-telemetry text-[11px] tabular-nums text-[var(--accent-text)]">{remainingCount}</span>
          </button>
          <button
            type="button"
            className={`${railTabClass} ${inactiveRailTabClass}`}
            aria-haspopup="dialog"
            aria-controls={workspaceDialogId}
            onClick={() => workspaceDialogRef.current?.showModal()}
          >
            <Square3Stack3DIcon className="size-5 shrink-0" />
            {t("workspace.context")}
          </button>
        </nav>
        <button className={`${controlClass} h-10 w-10 flex-none bg-[var(--panel)] !p-0 md:mt-auto`} type="button" onClick={logout}
          aria-label={t("dashboard.logout")} title={t("dashboard.logout")}>
          <ArrowRightOnRectangleIcon className="size-5 shrink-0" />
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--panel-dark)] px-4 py-3">
          <h1 className="sr-only">{t("dashboard.workspaceTitle")}</h1>
          <WorkspaceQuickSelect />
          <div className="flex flex-wrap items-center gap-2">
            <button className={`${controlClass} bg-[var(--panel)]`} type="button" disabled title={t("workspace.autoScanUnavailable")}>
              <SignalIcon className="size-[18px] shrink-0 text-[var(--accent)]" /> {t("workspace.autoScan")}
            </button>
            <button className={`${controlClass} bg-[var(--panel)]`} type="button" disabled title={t("workspace.shareUnavailable")}>
              <ComputerDesktopIcon className="size-[18px] shrink-0 text-[var(--accent)]" /> {t("workspace.shareScreen")}
            </button>
            <button className={primaryClass} type="button" ref={todoToggleRef}
              onClick={toggleTodo} aria-expanded={isTodoOpen} aria-controls="todo-right-panel">
              <RectangleGroupIcon className="size-[18px] shrink-0" /> {t(isTodoOpen ? "todo.closePanel" : "todo.openPanel")}
            </button>
          </div>
        </header>

        {error && (
          <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] px-4 py-2 text-xs">
            <p className="text-[var(--error)]" role="alert">{error}</p>
            <button type="button" onClick={tasks.refresh} disabled={todoBusy} className="text-[var(--accent)] underline">
              {t("common.retry")}
            </button>
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col lg:flex-row">
          <WorkspaceOverview workspace={selected} suggestions={tasks.suggestions} loading={todoLoading} busy={todoBusy} onReview={tasks.review} />
          <TodoPanel
            key={selected?.id ?? "unassigned"}
            open={isTodoOpen}
            todos={todos}
            loading={todoLoading}
            busy={todoBusy}
            onClose={() => {
              setIsTodoOpen(false);
              todoToggleRef.current?.focus();
            }}
            onAdd={tasks.add}
            onDelete={tasks.remove}
            onEdit={tasks.update}
          />
        </div>
      </div>
      <WorkspaceDialog dialogRef={workspaceDialogRef} />
    </div>
  );
}
