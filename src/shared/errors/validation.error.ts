import { AppError } from "./app.error";
import { StatusCodes, ResponseMessages, ErrorCodes } from "../../constants/status-codes.constant";

export class ValidationError extends AppError {
  public readonly details: unknown;

  constructor(message: string = ResponseMessages.GENERIC.VALIDATION_FAILED, details?: unknown) {
    super(StatusCodes.BAD_REQUEST, message, ErrorCodes.VALIDATION);
    this.details = details;
  }
}
