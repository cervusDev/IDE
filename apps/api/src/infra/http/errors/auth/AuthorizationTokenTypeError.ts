import { EHttpCode } from "@infra/http/enums/HttpCode";

class AuthorizationTokenTypeError extends Error {
  public readonly message: string;

  public readonly name = 'AuthorizationTokenTypeError';

  public readonly statusCode: EHttpCode;

  constructor(inputData?: any) {
    super();
    this.message = 'Authorization token type is wrong';
    this.statusCode = inputData?.statusCode || EHttpCode.UNAUTHORIZED;
  }
}

export default AuthorizationTokenTypeError;
