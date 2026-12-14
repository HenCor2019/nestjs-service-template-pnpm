import { UserController } from "@contexts/users/api/user.controller";
import { ListUsers } from "@contexts/users/application/list-users.use-case";
import { User } from "@contexts/users/domain/user";

import { createMock, Mock } from "@tests/utils/mock";

describe("UserController", () => {
  let listUsers: Mock<ListUsers>;
  let controller: UserController;

  beforeEach(() => {
    listUsers = createMock<ListUsers>();
    controller = new UserController(listUsers);
  });

  it("should return the users as primitives", async () => {
    listUsers.run.mockResolvedValue([new User("1", "Ada Lovelace")]);

    await expect(controller.list()).resolves.toEqual({
      users: [{ id: "1", name: "Ada Lovelace" }],
    });
  });
});
