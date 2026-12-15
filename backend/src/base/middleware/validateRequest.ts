import type { RequestHandler, Response } from "express";
import { AppError } from "../api/errors/AppError.js";
import type { ZodType } from "zod";

export interface RequestSchemas {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
}

export interface ValidatedRequest {
  body?: unknown;
  params?: unknown;
  query?: unknown;
}

export function validateRequest(schemas: RequestSchemas): RequestHandler {
  return (request, response, next) => {
    try {
      const validated: ValidatedRequest = {};

      if (schemas.body) validated.body = schemas.body.parse(request.body);
      if (schemas.params) validated.params = schemas.params.parse(request.params);
      if (schemas.query) validated.query = schemas.query.parse(request.query);

      response.locals.validatedRequest = validated;
      next();
    } catch (error) {
      next(error);
    }
  };
}

export function getValidatedRequest<T extends ValidatedRequest>(response: Response): T {
  const validated = response.locals.validatedRequest as T | undefined;
  if (!validated) {
    throw new AppError("Validated request data is unavailable", 500, "VALIDATION_MIDDLEWARE_MISSING");
  }

  return validated;
}
