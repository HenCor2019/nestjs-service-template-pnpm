import { ListUsers } from "@contexts/users/application/list-users.use-case";
import { User } from "@contexts/users/domain/user";
import { UserRepository } from "@contexts/users/domain/user.repository";

import { createMock, Mock } from "@tests/utils/mock";

describe("ListUsers", () => {
  let repository: Mock<UserRepository>;
  let listUsers: ListUsers;

  beforeEach(() => {
    repository = createMock<UserRepository>();
    listUsers = new ListUsers(repository);
  });

  it("should return the users from the repository", async () => {
    const users = [new User("1", "Ada Lovelace")];
    repository.findAll.mockResolvedValue(users);

    await expect(listUsers.run()).resolves.toEqual(users);
    expect(repository.findAll).toHaveBeenCalledTimes(1);
  });
});
