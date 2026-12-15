import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AuthGuard } from "../../../base/authorization/auth.guard.js";
import { AuthService } from "../services/auth.service.js";
import { LoginDto, RegisterDto } from "../dtos/auth.dto.js";

@Controller("api/auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  async register(@Body() body: RegisterDto, @Res() response: Response) {
    try {
      const user = await this.authService.register(body);
      return response
        .status(HttpStatus.CREATED)
        .json({ message: "Registration successful", user });
    } catch (error) {
      return response
        .status(HttpStatus.BAD_REQUEST)
        .json({ error: error instanceof Error ? error.message : "Registration failed" });
    }
  }

  @Post("login")
  async login(@Body() body: LoginDto, @Res() response: Response) {
    try {
      const user = await this.authService.login(body);
      const secret = process.env.JWT_SECRET;
      if (!secret) {
        return response
          .status(HttpStatus.INTERNAL_SERVER_ERROR)
          .json({ error: "JWT secret not configured" });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        secret,
        { expiresIn: "4h" }
      );
      return response.status(HttpStatus.OK).json({ message: "Login successful", user, token });
    } catch (error) {
      return response
        .status(HttpStatus.BAD_REQUEST)
        .json({ error: error instanceof Error ? error.message : "Login failed" });
    }
  }

  @Get("me")
  @UseGuards(AuthGuard)
  async getMe(@Req() request: Request, @Res() response: Response) {
    try {
      const user = await this.authService.getUserById(request.user!.id);
      if (!user) {
        return response
          .status(HttpStatus.NOT_FOUND)
          .json({ error: "User not found" });
      }
      return response
        .status(HttpStatus.OK)
        .json({ message: "User retrieved successfully", user });
    } catch (error) {
      return response
        .status(HttpStatus.BAD_REQUEST)
        .json({ error: error instanceof Error ? error.message : "Unable to retrieve user" });
    }
  }
}
