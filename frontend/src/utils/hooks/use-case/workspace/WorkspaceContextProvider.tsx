import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { t } from "../../../../i18n/vi/i18n3";
import { activateWorkspace, createWorkspace, getWorkspaces, updateWorkspace } from "../../../../api/workspace/contexts/contexts.api";
import type { CreateContextDto, UpdateContextDto, WorkspaceContextDto } from "../../../../api/workspace/contexts/context.dto";

interface WorkspaceState {
  workspaces: WorkspaceContextDto[];
  selected: WorkspaceContextDto | null;
  loading: boolean;
  busy: boolean;
  error: string;
  select: (id: number | null) => Promise<boolean>;
  save: (input: CreateContextDto & UpdateContextDto, id?: number) => Promise<void>;
  retry: () => void;
}

const WorkspaceContext = createContext<WorkspaceState | null>(null);

export function WorkspaceContextProvider({ token, children }: { token: string; children: ReactNode }) {
  const [workspaces, setWorkspaces] = useState<WorkspaceContextDto[]>([]);
  const [showUnassigned, setShowUnassigned] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    const abort = new AbortController();
    setLoading(true);
    setError("");
    getWorkspaces(token, abort.signal)
      .then((items) => { if (!abort.signal.aborted) setWorkspaces(items); })
      .catch(() => { if (!abort.signal.aborted) setError(t("workspace.loadError")); })
      .finally(() => { if (!abort.signal.aborted) setLoading(false); });
    return () => abort.abort();
  }, [token, loadAttempt]);

  const selected = showUnassigned ? null : workspaces.find((item) => item.isActive) ?? null;

  const updateList = (workspace: WorkspaceContextDto) => {
    setWorkspaces((items) => [
      workspace,
      ...items.filter((item) => item.id !== workspace.id)
        .map((item) => workspace.isActive ? { ...item, isActive: false } : item),
    ]);
    if (workspace.isActive) setShowUnassigned(false);
  };

  const select = async (id: number | null) => {
    if (id === null || id === selected?.id) {
      setShowUnassigned(id === null);
      return true;
    }
    setBusy(true);
    setError("");
    try {
      updateList(await activateWorkspace(token, id));
      return true;
    } catch {
      setError(t("workspace.activateError"));
      return false;
    } finally {
      setBusy(false);
    }
  };

  const save = async (input: UpdateContextDto & CreateContextDto, id?: number) => {
    setBusy(true);
    try {
      updateList(id ? await updateWorkspace(token, id, input) : await createWorkspace(token, input));
      setError("");
    } finally {
      setBusy(false);
    }
  };

  return <WorkspaceContext.Provider value={{
    workspaces, selected, loading, busy, error, select, save,
    retry: () => setLoadAttempt((attempt) => attempt + 1),
  }}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("WorkspaceContextProvider is required");
  return context;
}
