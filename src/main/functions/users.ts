import { makeListUsersController } from "../factories/make-list-users-controller";
import { makeUploadUserController } from "../factories/make-upload-user-controller";
import { makeRoutesHandler } from "../middy/make-routes-handler";

export const handler = makeRoutesHandler([
  {
    path: "/users",
    method: "GET",
    handler: makeListUsersController().handle,
  },
  {
    path: "/users/{userId}",
    method: "PUT",
    handler: makeUploadUserController().handle,
  },
]);
