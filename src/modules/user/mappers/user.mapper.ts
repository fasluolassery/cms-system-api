import type { User } from "@prisma/client";
import type { UserDto } from "../dtos/user.dto";

export const mapToUserDto = (user: User): UserDto => {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    isBlocked: user.isBlocked,
    createdAt: user.createdAt,
  };
};
