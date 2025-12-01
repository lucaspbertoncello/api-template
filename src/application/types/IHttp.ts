export interface IHttpRequest<
  TBody extends Record<string, any> | unknown = unknown,
  THeader extends Record<string, any> | unknown = unknown,
  TParams extends Record<string, string> | unknown = unknown
> {
  body?: TBody;
  headers?: THeader;
  params?: TParams;
}

// aqui estamos tipando um tipo com extends, nesse caso, o body TEM que ser um objeto com chave e valor
export interface IHttpResponse<
  TBody extends Record<string, any> | unknown = unknown,
  THeader extends Record<string, any> | unknown = unknown
> {
  statusCode: number;
  headers?: THeader;
  body: TBody;
}
