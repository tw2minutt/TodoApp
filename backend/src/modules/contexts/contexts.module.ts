import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module.js";
import { ContextsController } from "./controllers/contexts.controller.js";
import { ContextsService } from "./services/contexts.service.js";

@Module({
  imports: [AuthModule],
  controllers: [ContextsController],
  providers: [ContextsService],
})
export class ContextsModule {}
