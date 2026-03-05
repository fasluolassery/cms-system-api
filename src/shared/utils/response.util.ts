import type { Response } from "express";
import { StatusCodes } from "../../constants/status-codes.constant";

interface SuccessResponse<T> {
  success: true;
  message: string;
  data?: T | undefined;
}

/**
 * Reusable utility to send success responses in a consistent format.
 */
export const sendSuccess = <T>(
  res: Response,
  message: string,
  data?: T,
  statusCode: number = StatusCodes.OK,
): Response => {
  const response: SuccessResponse<T> = {
    success: true,
    message,
    data,
  };
  return res.status(statusCode).json(response);
};
