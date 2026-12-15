import "reflect-metadata";
import { BadRequestException, ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import type { ValidationError } from "class-validator";
import dotenv from "dotenv";
import express from "express";
import { AppModule } from "./app.module.js";

function getFirstValidationMessage(errors: ValidationError[]): string {
  for (const error of errors) {
    const message = Object.values(error.constraints ?? {})[0];
    if (message) return message;

    const nestedMessage = getFirstValidationMessage(error.children ?? []);
    if (nestedMessage) return nestedMessage;
  }

  return "Request validation failed";
}

async function bootstrap() {
  dotenv.config();

  const app = await NestFactory.create(AppModule, { bodyParser: false });
  app.enableCors();
  app.use(express.json({ limit: "2mb" }));
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      exceptionFactory: (errors) => {
        const properties = errors.map((error) => error.property);
        if (properties.includes("title")) {
          return new BadRequestException({
            message: "Title is required and must be a string",
          });
        }
        if (properties.includes("completed")) {
          return new BadRequestException({
            message: "Completed must be a boolean",
          });
        }
        if (properties.includes("id")) {
          return new BadRequestException({ message: "Invalid ID" });
        }

        return new BadRequestException({
          error: getFirstValidationMessage(errors),
        });
      },
    })
  );

  const port = Number(process.env.PORT) || 3001;
  await app.listen(port);
  console.log(`NestJS backend running at http://localhost:${port}`);
}

void bootstrap();
