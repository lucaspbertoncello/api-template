import { IController } from "../types/IController";
import { IHttpResponse } from "../types/IHttp";

export class ListUsersController implements IController {
  async handle(): Promise<IHttpResponse> {
    return {
      statusCode: 200,
      body: {
        data: ["...users"],
      },
    };
  }
}
