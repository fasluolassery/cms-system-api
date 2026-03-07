import { StatusCodes, ReasonPhrases } from "http-status-codes";
export { StatusCodes, ReasonPhrases };

export const ErrorCodes = {
  VALIDATION: "VALIDATION_ERROR",
  NOT_FOUND: "NOT_FOUND",
  UNAUTHORIZED: "UNAUTHORIZED",
  CONFLICT: "CONFLICT",
  BAD_REQUEST: "BAD_REQUEST",
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
  FORBIDDEN: "FORBIDDEN",
} as const;

export const ResponseMessages = {
  AUTH: {
    REGISTER_SUCCESS: "User registered successfully",
    LOGIN_SUCCESS: "Login successful",
    TOKEN_REFRESH_SUCCESS: "Access token refreshed successfully",
    FETCH_USER_SUCCESS: "User fetched successfully",
    LOGOUT_SUCCESS: "Logged out successfully",

    USER_ALREADY_EXISTS: "A user with this email already exists",
    INVALID_CREDENTIALS: "Invalid email or password",
    ACCOUNT_BLOCKED: "Your account has been blocked. Please contact support.",

    REFRESH_TOKEN_REQUIRED: "Refresh token is required",
    INVALID_REFRESH_TOKEN: "Invalid or expired refresh token",
    SESSION_INVALID: "Session is no longer valid. Please login again",

    MISSING_AUTH_HEADER: "Authorization header is missing or malformed",
    ACCESS_TOKEN_REQUIRED: "Access token is required",
    INVALID_ACCESS_TOKEN: "Invalid or expired access token",
  },
  GENERIC: {
    SUCCESS: "Operation completed successfully",
    INTERNAL_SERVER_ERROR: "An unexpected server error occurred",
    VALIDATION_FAILED: "Request validation failed",
    NOT_FOUND: "Requested resource was not found",
    BAD_REQUEST: "Invalid request",
    UNAUTHORIZED: "Authentication required",
    CONFLICT: "Resource conflict detected",
    FORBIDDEN: "Forbidden route",
    PERMISSION_DENIED: "You do not have permission to perform this action",
  },
  USER: {
    FETCH_PROFILE_SUCCESS: "User profile retrieved successfully",
    UPDATE_PROFILE_SUCCESS: "User profile updated successfully",
    DELETE_SUCCESS: "User deleted successfully",

    USER_NOT_FOUND: "User not found",
    EMAIL_ALREADY_IN_USE: "Email already in use",

    ALREADY_BLOCKED: "User is already blocked",
    ALREADY_UNBLOCKED: "User is already active",
    CANNOT_BLOCK_SELF: "You cannot block your own account",
    SUPER_ADMIN_PROTECTED: "Super admin account cannot be modified",
  },
  ADMIN: {
    USERS_FETCHED_SUCCESS: "Users retrieved successfully",
    USER_FETCHED_SUCCESS: "User retrieved successfully",
    USER_BLOCKED_SUCCESS: "User blocked successfully",
    USER_UNBLOCKED_SUCCESS: "User unblocked successfully",
    USER_DELETED_SUCCESS: "User deleted successfully",
    USER_ROLE_ALREADY_ASSIGNED: "User already has this role",
    USER_ROLE_UPDATED_SUCCESS: "User role updated successfully",
  },
} as const;
