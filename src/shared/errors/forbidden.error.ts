import { AppError } from "./app.error";
import { StatusCodes, ResponseMessages, ErrorCodes } from "../../constants/status-codes.constant";

export class ForbiddenError extends AppError {
  constructor(message: string = ResponseMessages.GENERIC.FORBIDDEN) {
    super(StatusCodes.FORBIDDEN, message, ErrorCodes.FORBIDDEN);
  }
}
