import type { Role } from "../../../constants";

export interface UserDto {
  id: string;
  email: string;
  name: string;
  role: Role;
  isBlocked: boolean;
  createdAt: Date;
}
