import { UpdateUserController } from "../../application/controllers/update-user-controller";

export function makeUploadUserController() {
  const controller = new UpdateUserController();
  return controller;
}
