import { Module } from "@nestjs/common";
import { AppController } from "./app.controller.js";
import { AuthModule } from "./modules/auth/auth.module.js";
import { ContextsModule } from "./modules/contexts/contexts.module.js";
import { TodosModule } from "./modules/todos/todos.module.js";

@Module({
  controllers: [AppController],
  imports: [AuthModule, ContextsModule, TodosModule],
})
export class AppModule {}
