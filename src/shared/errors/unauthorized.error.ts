import { AppError } from "./app.error";
import { StatusCodes, ResponseMessages, ErrorCodes } from "../../constants/status-codes.constant";

export class UnauthorizedError extends AppError {
  constructor(message: string = ResponseMessages.GENERIC.UNAUTHORIZED) {
    super(StatusCodes.UNAUTHORIZED, message, ErrorCodes.UNAUTHORIZED);
  }
}
