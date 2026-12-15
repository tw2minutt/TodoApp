import { BadRequestException, Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import type { Request } from "express";
import type { ZodType } from "zod";
import { AuthGuard } from "../../../base/authorization/auth.guard.js";
import { ContextsService } from "../services/contexts.service.js";
import { contextFilterSchema, contextIdParamsSchema, createContextDtoSchema, updateContextDtoSchema } from "../dtos/context.dto.js";

function parse<T>(schema: ZodType<T>, value: unknown): T {
  const result = schema.safeParse(value);
  if (!result.success) throw new BadRequestException(result.error.issues[0]?.message);
  return result.data;
}

@Controller("api/v1/contexts")
@UseGuards(AuthGuard)
export class ContextsController {
  constructor(private readonly contexts: ContextsService) {}

  @Get()
  list(@Req() request: Request, @Query() query: unknown) {
    return this.contexts.list(request.user!.id, parse(contextFilterSchema, query));
  }

  @Post()
  create(@Req() request: Request, @Body() body: unknown) {
    return this.contexts.create(request.user!.id, parse(createContextDtoSchema, body));
  }

  @Patch(":id")
  update(@Req() request: Request, @Param() params: unknown, @Body() body: unknown) {
    return this.contexts.update(request.user!.id, parse(contextIdParamsSchema, params).id, parse(updateContextDtoSchema, body));
  }

  @Patch(":id/activate")
  activate(@Req() request: Request, @Param() params: unknown) {
    return this.contexts.activate(request.user!.id, parse(contextIdParamsSchema, params).id);
  }
}
