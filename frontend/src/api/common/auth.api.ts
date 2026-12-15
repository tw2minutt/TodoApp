import type {
  LoginInput,
  RegisterInput,
  RegisterResponse,
  LoginResponse,
  MeResponse,
} from "./auth.dto";
import { apiRequest } from "../Fetcher";

export function register(data: RegisterInput): Promise<RegisterResponse> {
  return apiRequest<RegisterResponse>("/auth/register", {
    method: "POST",
    body: data,
  });
}

export function login(data: LoginInput): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("/auth/login", {
    method: "POST",
    body: data,
  });
}

export function logout(token: string): Promise<void> {
  return apiRequest<void>("/auth/logout", {
    method: "POST",
    token,
  });
}

export function getMe(token: string, signal?: AbortSignal): Promise<MeResponse> {
  return apiRequest<MeResponse>("/auth/me", { token, signal });
}
