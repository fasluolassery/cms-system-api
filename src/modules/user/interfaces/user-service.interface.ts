import type { UpdateUserDto, UserDto } from "../dtos";

export interface IUserService {
  getMe(userId: string): Promise<UserDto>;
  updateMe(userId: string, updateData: UpdateUserDto): Promise<UserDto>;
  deleteMe(userId: string): Promise<void>;
}
