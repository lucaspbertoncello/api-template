import { MiddlewareObj } from "@middy/core";
import { APIGatewayProxyEventV2 } from "aws-lambda";
import { HttpError } from "../../../application/errors/http-error";

export function errorHandler(): MiddlewareObj<APIGatewayProxyEventV2> {
  return {
    before: (request) => {
      console.log(request.event.body);
    },
    after: (request) => {
      console.log(request.response);
    },
    onError: (request) => {
      const { error } = request;

      // esse roda depois da execucao do handler, se lancarmos um erro dentro do handler. ele ira ser capturado aqui
      if (error && (error instanceof HttpError || "statusCode" in error)) {
        request.response = {
          ...request.response,
          statusCode: error.statusCode,
          body: error.message,
          headers: {
            ...request.response?.headers,
            "Content-Type": "application/json",
          },
        };
      } else {
        request.response = {
          ...request.response,
          statusCode: 500,
          body: JSON.stringify({ error: "Internal app error" }),
          headers: {
            ...request.response?.headers,
            "Content-Type": "application/json",
          },
        };
      }
    },
  };
}
