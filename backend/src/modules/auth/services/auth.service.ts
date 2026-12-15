import { Injectable } from "@nestjs/common";
import type { LoginDto, RegisterDto } from "../dtos/auth.dto.js";
import {
  getUserById as getLegacyUserById,
  login as legacyLogin,
  register as legacyRegister,
} from "./legacy-auth.service.js";

@Injectable()
export class AuthService {
  register(input: RegisterDto) {
    return legacyRegister(input);
  }

  login(input: LoginDto) {
    return legacyLogin(input);
  }

  getUserById(userId: number) {
    return getLegacyUserById(userId);
  }
}
