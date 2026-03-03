import { AppError } from "./app.error";

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(403, message, "UNAUTHORIZED");
  }
}
