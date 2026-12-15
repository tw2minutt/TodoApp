export interface ApiSuccess<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiFailure {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export function successResponse<T>(data: T, message?: string): ApiSuccess<T> {
  return message ? { success: true, data, message } : { success: true, data };
}

export function failureResponse(
  code: string,
  message: string,
  details?: unknown
): ApiFailure {
  return {
    success: false,
    error: details === undefined ? { code, message } : { code, message, details },
  };
}
