import { Module } from "@nestjs/common";

import { UserController } from "./api/user.controller";
import { ListUsers } from "./application/list-users.use-case";
import { User } from "./domain/user";
import { UserRepository } from "./domain/user.repository";
import { InMemoryUserRepository } from "./infrastructure/in-memory-user.repository";

/** DI token for the UserRepository port (interfaces do not exist at runtime). */
export const USER_REPOSITORY = Symbol("UserRepository");

@Module({
  controllers: [UserController],
  providers: [
    {
      provide: USER_REPOSITORY,
      useFactory: (): UserRepository =>
        new InMemoryUserRepository([
          new User("1", "Ada Lovelace"),
          new User("2", "Alan Turing"),
        ]),
    },
    {
      provide: ListUsers,
      useFactory: (repository: UserRepository) => new ListUsers(repository),
      inject: [USER_REPOSITORY],
    },
  ],
})
export class UserModule {}
