import type { UserDto } from "../../user/dtos";

export interface IAdminService {
  getAllUsers(): Promise<UserDto[]>;
}
