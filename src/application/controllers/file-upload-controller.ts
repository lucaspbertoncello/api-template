import { HttpError } from "../errors/http-error";
import { IController } from "../types/IController";
import { IHttpRequest, IHttpResponse } from "../types/IHttp";

interface IUpload {
  file: any;
}

export class FileUploadController implements IController<IUpload> {
  async handle(request: IHttpRequest<IUpload>): Promise<IHttpResponse> {
    if (!request.body?.file) {
      throw new HttpError(404, "File not found");
    }

    return {
      statusCode: 200,
      body: {
        file: request.body?.file,
      },
    };
  }
}
