import { User } from "./user";

/** Port: how the users context reads users, whatever the storage is. */
export interface UserRepository {
  findAll(): Promise<User[]>;
}
