import { User } from "../domain/user";
import { UserRepository } from "../domain/user.repository";

export class ListUsers {
  constructor(private readonly repository: UserRepository) {}

  run(): Promise<User[]> {
    return this.repository.findAll();
  }
}
