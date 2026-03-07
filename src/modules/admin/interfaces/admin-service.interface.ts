import type { UserDto } from "../../user/dtos";
import type { UpdateUserRoleDto } from "../dtos";

export interface IAdminService {
  getAllUsers(): Promise<UserDto[]>;
  getUserById(id: string): Promise<UserDto>;
  blockUser(id: string): Promise<void>;
  unblockUser(id: string): Promise<void>;
  deleteUser(id: string): Promise<void>;
  updateUserRole(id: string, data: UpdateUserRoleDto): Promise<void>;
}
