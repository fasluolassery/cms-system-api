import { AppError } from "./app.error";
import { StatusCodes, ResponseMessages, ErrorCodes } from "../../constants/status-codes.constant";

export class ConflictError extends AppError {
  constructor(message: string = ResponseMessages.GENERIC.CONFLICT) {
    super(StatusCodes.CONFLICT, message, ErrorCodes.CONFLICT);
  }
}
