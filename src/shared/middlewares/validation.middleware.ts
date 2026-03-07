import type { Request, Response, NextFunction } from "express";
import type { ZodSchema } from "zod";
import { ZodError } from "zod";
import { ValidationError } from "../errors/validation.error";
import { ResponseMessages } from "../../constants";

type RequestSource = "body" | "params" | "query";
/**
 * Generic middleware to validate request body, params, or query using Zod.
 */
export const validate = (schema: ZodSchema, source: RequestSource = "body") => {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const validatedData = await schema.parseAsync(req[source]);

      // overwrite with validated data
      req[source] = validatedData;

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const firstErrorMessage =
          error.issues[0]?.message || ResponseMessages.GENERIC.VALIDATION_FAILED;

        const details = error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        }));

        next(new ValidationError(firstErrorMessage, details));
      } else {
        next(error);
      }
    }
  };
};
