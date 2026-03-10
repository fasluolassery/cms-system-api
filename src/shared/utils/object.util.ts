/**
 * Removes all keys with undefined values from an object.
 * Useful for mapping DTOs to Prisma inputs when exactOptionalPropertyTypes is enabled.
 */
export const excludeUndefined = <T extends object>(obj: T): Partial<T> => {
  const result: Partial<T> = {};
  (Object.keys(obj) as Array<keyof T>).forEach((key) => {
    if (obj[key] !== undefined) {
      result[key] = obj[key];
    }
  });
  return result;
};

/**
 * Maps undefined values to null in an object.
 * Useful for Prisma create operations where nullable fields should be null if not provided in the DTO.
 */
export const undefinedToNull = <T extends object>(obj: T): Record<string, unknown> => {
  const result: Record<string, unknown> = {};
  (Object.keys(obj) as Array<keyof T>).forEach((key) => {
    result[key as string] = obj[key] === undefined ? null : obj[key];
  });
  return result;
};
