import {
  CanActivate,
  ExecutionContext,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from "@nestjs/common";
import type { Request } from "express";
import jwt from "jsonwebtoken";
import type { AuthPayload } from "../../shared/types/auth.type.js";

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException({ error: "Authorization header missing" });
    }

    const [scheme, token] = authHeader.split(" ");
    if (scheme !== "Bearer" || !token) {
      throw new UnauthorizedException({ error: "Invalid authorization schema" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new InternalServerErrorException({ error: "JWT secret not configured" });
    }

    try {
      const payload = jwt.verify(token, secret) as AuthPayload;
      request.user = {
        id: payload.id,
        email: payload.email,
        role: payload.role,
      };
      return true;
    } catch (error) {
      console.error("JWT verification error:", error);
      throw new UnauthorizedException({ error: "Invalid or expired token" });
    }
  }
}
