import { Transform, Type } from "class-transformer";
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  MinLength,
  Min,
  ValidateNested,
} from "class-validator";
import { reviewActions, suggestionStatuses } from "../../../shared/enums/domain.js";

const trimString = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim() : value;

export class CreateTodoRequestDto {
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  title!: string;
}

export class UpdateTodoRequestDto {
  @IsBoolean()
  completed!: boolean;
}

export class TodoRouteParamsDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  id!: number;
}

export class SubtaskDto {
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(250)
  title!: string;

  @IsBoolean()
  isDone = false;
}

export class CreateTodoDto {
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(250)
  title!: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  workspaceId?: number;

  @IsInt()
  @Min(1)
  @Max(100)
  priorityScore = 50;

  @IsArray()
  @ArrayMaxSize(100)
  @ValidateNested({ each: true })
  @Type(() => SubtaskDto)
  subtasks: SubtaskDto[] = [];
}

export class UpdateTodoDto {
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(250)
  title?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  priorityScore?: number;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(100)
  @ValidateNested({ each: true })
  @Type(() => SubtaskDto)
  subtasks?: SubtaskDto[];

  @IsOptional()
  @IsBoolean()
  completed?: boolean;
}

export class ReviewTodoDto {
  @IsIn(reviewActions)
  action!: (typeof reviewActions)[number];
}

export class TodoIdParamsDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  todoId!: number;
}

export class TodoFilterDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page = 1;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit = 20;

  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(250)
  search?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  workspaceId?: number;

  @IsOptional()
  @Transform(({ value }) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
  })
  @IsBoolean()
  unassigned?: boolean;

  @IsOptional()
  @Transform(({ value }) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
  })
  @IsBoolean()
  completed?: boolean;

  @IsOptional()
  @IsIn(suggestionStatuses)
  suggestionStatus?: (typeof suggestionStatuses)[number];
}
