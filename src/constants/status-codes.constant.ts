import { StatusCodes, ReasonPhrases } from "http-status-codes";

export { StatusCodes, ReasonPhrases };

export const ResponseMessages = {
  AUTH: {
    REGISTER_SUCCESS: "User registered successfully",
    LOGIN_SUCCESS: "Login successful",
    ALREADY_EXISTS: "User with this email already exists",
    INVALID_CREDENTIALS: "Invalid email or password",
    ACCOUNT_BLOCKED: "Your account has been blocked. Please contact support.",
  },
  GENERIC: {
    SUCCESS: "Operation completed successfully",
    INTERNAL_SERVER_ERROR: "An unexpected error occurred",
    VALIDATION_FAILED: "Input validation failed",
    NOT_FOUND: "Resource not found",
    BAD_REQUEST: "Bad request",
    UNAUTHORIZED: "Unauthorized access",
    CONFLICT: "Conflict occurred",
  },
} as const;

export const ErrorCodes = {
  VALIDATION: "VALIDATION_ERROR",
  NOT_FOUND: "NOT_FOUND",
  UNAUTHORIZED: "UNAUTHORIZED",
  CONFLICT: "CONFLICT",
  BAD_REQUEST: "BAD_REQUEST",
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
} as const;
