import type { PaginatedResponse } from "../types/api";
import { toQueryString, type QueryValue } from "../utils/queryParams";

export interface ApiErrorPayload {
  code: string;
  message: string;
  details?: unknown;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code: string,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  token?: string;
  body?: unknown;
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:3001/api")
  .replace(/\/+$/, "");

function getErrorPayload(data: unknown, fallback: string): ApiErrorPayload {
  if (typeof data !== "object" || data === null) {
    return { code: "REQUEST_FAILED", message: fallback };
  }

  const record = data as Record<string, unknown>;
  const nestedError = record.error;
  if (typeof nestedError === "object" && nestedError !== null) {
    const error = nestedError as Record<string, unknown>;
    return {
      code: typeof error.code === "string" ? error.code : "REQUEST_FAILED",
      message: typeof error.message === "string" ? error.message : fallback,
      details: error.details,
    };
  }

  return {
    code: "REQUEST_FAILED",
    message:
      (typeof nestedError === "string" && nestedError) ||
      (typeof record.message === "string" && record.message) ||
      (Array.isArray(record.message) && typeof record.message[0] === "string" && record.message[0]) ||
      fallback,
  };
}

export async function apiRequest<T>(
  path: string,
  { token, body, headers: requestHeaders, ...requestOptions }: ApiRequestOptions = {}
): Promise<T> {
  const headers = new Headers(requestHeaders);
  let requestBody: BodyInit | undefined;

  if (body !== undefined) {
    if (body instanceof FormData) {
      requestBody = body;
    } else {
      headers.set("Content-Type", "application/json");
      requestBody = JSON.stringify(body);
    }
  }

  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_BASE_URL}/${path.replace(/^\/+/, "")}`, {
    ...requestOptions,
    headers,
    body: requestBody,
  });
  const responseText = await response.text();
  let data: unknown;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      if (response.ok) {
        throw new ApiError("The server returned an invalid response", response.status, "INVALID_RESPONSE");
      }
      data = responseText;
    }
  }

  if (!response.ok) {
    const error = getErrorPayload(data, response.statusText || "Request failed");
    throw new ApiError(error.message, response.status, error.code, error.details);
  }

  return data as T;
}

export async function getAllPages<T>(
  path: string,
  filters: Record<string, QueryValue>,
  options: Pick<ApiRequestOptions, "token" | "signal">,
) {
  const items: T[] = [];
  let page = 1;
  while (true) {
    const result = await apiRequest<PaginatedResponse<T>>(
      `${path}${toQueryString({ ...filters, page, limit: 100 })}`,
      options,
    );
    items.push(...result.items);
    if (!result.meta.hasNextPage) return items;
    page += 1;
  }
}
