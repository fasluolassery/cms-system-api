import { AppError } from "./app.error";
import { StatusCodes, ResponseMessages, ErrorCodes } from "../../constants/status-codes.constant";

export class InternalServerError extends AppError {
  constructor(message: string = ResponseMessages.GENERIC.INTERNAL_SERVER_ERROR) {
    super(StatusCodes.INTERNAL_SERVER_ERROR, message, ErrorCodes.INTERNAL_SERVER_ERROR);
  }
}
