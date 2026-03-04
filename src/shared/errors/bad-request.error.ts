import { AppError } from "./app.error";
import { StatusCodes, ResponseMessages, ErrorCodes } from "../../constants/status-codes.constant";

export class BadRequestError extends AppError {
  constructor(message: string = ResponseMessages.GENERIC.BAD_REQUEST) {
    super(StatusCodes.BAD_REQUEST, message, ErrorCodes.BAD_REQUEST);
  }
}
