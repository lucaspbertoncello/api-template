import middy from "@middy/core";
import httpJsonBodyParser from "@middy/http-json-body-parser";
import httpMultipartBodyParser from "@middy/http-multipart-body-parser";
import httpResponseSerializer from "@middy/http-response-serializer";
import { errorHandler } from "./middlewares/error-handler";
import { IController } from "../../application/types/IController";
import { APIGatewayProxyEventV2 } from "aws-lambda";

// camada de adapter -> transfere a regra de negocio desacoplada (application) a algum framework (SLS-MIDDY nesse caso)
export function slsHandleAdapter(controller: IController<any>) {
  return middy(async (event: APIGatewayProxyEventV2) => {
    return controller.handle({
      body: event.body,
      headers: event.headers,
      params: event.pathParameters,
    });
  })
    .use(httpJsonBodyParser({ disableContentTypeError: true }))
    .use(httpMultipartBodyParser({ disableContentTypeError: true }))
    .use(errorHandler())
    .use(
      httpResponseSerializer({
        defaultContentType: "application/json",
        serializers: [
          {
            regex: /^application\/json$/,
            serializer: ({ body }) => JSON.stringify(body),
          },
        ],
      })
    );
}
