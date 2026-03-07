import type { UserDto } from "../../user/dtos";

export interface IAdminService {
  getAllUsers(): Promise<UserDto[]>;
  getUserById(id: string): Promise<UserDto>;
  blockUser(id: string): Promise<void>;
  unblockUser(id: string): Promise<void>;
}
