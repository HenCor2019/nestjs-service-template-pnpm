import { Controller, Get, Inject } from "@nestjs/common";

import { ListUsers } from "../application/list-users.use-case";
import { UserPrimitives } from "../domain/user";

@Controller("users")
export class UserController {
  constructor(@Inject(ListUsers) private readonly listUsers: ListUsers) {}

  @Get()
  async list(): Promise<{ users: UserPrimitives[] }> {
    const users = await this.listUsers.run();
    return { users: users.map(user => user.toPrimitives()) };
  }
}
