import type { Role } from "../../../constants";

export interface AuthUserDto {
  id: string;
  email?: string;
  name?: string;
  role: Role;
}
