import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../api/errors/AppError.js";
import { failureResponse } from "../api/apiResponse.js";

export const errorHandler: ErrorRequestHandler = (error: unknown, _request, response, _next) => {
  if (error instanceof ZodError) {
    response.status(400).json(
      failureResponse("VALIDATION_ERROR", "Request validation failed", error.issues)
    );
    return;
  }

  if (error instanceof AppError) {
    response
      .status(error.statusCode)
      .json(failureResponse(error.code, error.message));
    return;
  }

  if (typeof error === "object" && error !== null && "type" in error) {
    const parserError = error as { type?: unknown; status?: unknown };
    if (parserError.type === "entity.parse.failed") {
      response.status(400).json(failureResponse("INVALID_JSON", "Request body must be valid JSON"));
      return;
    }
    if (parserError.type === "entity.too.large") {
      response.status(413).json(failureResponse("PAYLOAD_TOO_LARGE", "Request body exceeds the allowed size"));
      return;
    }
  }

  console.error("Unhandled request error:", error);
  response
    .status(500)
    .json(failureResponse("INTERNAL_SERVER_ERROR", "An unexpected error occurred"));
};
