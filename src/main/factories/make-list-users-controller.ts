import { ListUsersController } from "../../application/controllers/list-users-controller";

export function makeListUsersController() {
  const controller = new ListUsersController();
  return controller;
}
