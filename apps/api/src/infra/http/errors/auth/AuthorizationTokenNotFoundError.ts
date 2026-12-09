import { EHttpCode } from "@infra/http/enums/HttpCode";
import { BaseError } from "../BaseError";

class AuthorizationTokenNotFoundError extends Error {
  public readonly message: string;

  public readonly name = 'AuthorizationTokenNotFoundError';

  public readonly statusCode: EHttpCode;

  constructor(inputData?: Omit<BaseError, 'sku'>) {
    super();
    this.message = 'Authorization token not found';
    this.statusCode = inputData?.statusCode || EHttpCode.UNAUTHORIZED;
  }
}

export default AuthorizationTokenNotFoundError;
