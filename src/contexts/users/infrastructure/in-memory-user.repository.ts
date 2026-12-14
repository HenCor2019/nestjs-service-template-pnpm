import { User } from "../domain/user";
import { UserRepository } from "../domain/user.repository";

/** Adapter for local development and tests. Replace with a real one. */
export class InMemoryUserRepository implements UserRepository {
  constructor(private readonly users: User[] = []) {}

  findAll(): Promise<User[]> {
    return Promise.resolve([...this.users]);
  }
}
