import { IController } from "../types/IController";
import { IHttpRequest, IHttpResponse } from "../types/IHttp";

export class UpdateUserController implements IController {
  async handle(
    request: IHttpRequest<undefined, undefined, { userId?: string }>
  ): Promise<IHttpResponse> {
    const { params } = request;
    return {
      statusCode: 200,
      body: {
        message: `User #${params?.userId} updated successfully`,
      },
    };
  }
}
