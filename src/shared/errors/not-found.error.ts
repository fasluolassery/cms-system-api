import { AppError } from "./app.error";
import { StatusCodes, ResponseMessages, ErrorCodes } from "../../constants/status-codes.constant";

export class NotFoundError extends AppError {
  constructor(message: string = ResponseMessages.GENERIC.NOT_FOUND) {
    super(StatusCodes.NOT_FOUND, message, ErrorCodes.NOT_FOUND);
  }
}
