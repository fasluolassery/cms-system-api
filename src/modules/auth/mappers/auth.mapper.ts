import type { User } from "@prisma/client";
import type { AuthUserDto } from "../dtos";

export const mapToAuthUserDto = (user: User): AuthUserDto => {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
};
