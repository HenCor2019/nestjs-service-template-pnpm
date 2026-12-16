import { User } from "@contexts/users/domain/user";
import { InMemoryUserRepository } from "@contexts/users/infrastructure/in-memory-user.repository";

describe("InMemoryUserRepository", () => {
  it("should return no users by default", async () => {
    await expect(new InMemoryUserRepository().findAll()).resolves.toEqual([]);
  });

  it("should return a copy of the stored users", async () => {
    const users = [new User("1", "Ada Lovelace")];
    const repository = new InMemoryUserRepository(users);

    const found = await repository.findAll();
    found.pop();

    await expect(repository.findAll()).resolves.toEqual(users);
  });
});
