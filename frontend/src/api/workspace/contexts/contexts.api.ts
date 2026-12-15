import { apiRequest, getAllPages } from "../../Fetcher";
import type { CreateContextDto, UpdateContextDto, WorkspaceContextDto } from "./context.dto";

const contextsPath = "/v1/contexts";

export const getWorkspaces = (token: string, signal?: AbortSignal) =>
  getAllPages<WorkspaceContextDto>(contextsPath, {}, { token, signal });

export const createWorkspace = (token: string, body: CreateContextDto) =>
  apiRequest<WorkspaceContextDto>(contextsPath, { method: "POST", token, body });

export const updateWorkspace = (token: string, id: number, body: UpdateContextDto) =>
  apiRequest<WorkspaceContextDto>(`${contextsPath}/${id}`, { method: "PATCH", token, body });

export const activateWorkspace = (token: string, id: number) =>
  apiRequest<WorkspaceContextDto>(`${contextsPath}/${id}/activate`, { method: "PATCH", token });
