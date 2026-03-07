import { inject } from "inversify";
import { IAdminService } from "./interfaces";
import { ResponseMessages, ROLES, TYPES } from "../../constants";
import { IUserRepository } from "../user/interfaces";
import { UserDto } from "../user/dtos";
import { mapToUserDto } from "../user/mappers/user.mapper";
import { BadRequestError, ForbiddenError, NotFoundError } from "../../shared/errors";
import { UpdateUserRoleDto } from "./dtos";

export class AdminService implements IAdminService {
  constructor(@inject(TYPES.UserRepository) private userRepository: IUserRepository) {}

  async getAllUsers(): Promise<UserDto[]> {
    const users = await this.userRepository.findAll();
    return users.map(mapToUserDto);
  }

  async getUserById(id: string): Promise<UserDto> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new NotFoundError(ResponseMessages.USER.USER_NOT_FOUND);

    return mapToUserDto(user);
  }

  async blockUser(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new NotFoundError(ResponseMessages.USER.USER_NOT_FOUND);

    if (user.role === ROLES.SUPER_ADMIN) {
      throw new ForbiddenError(ResponseMessages.USER.SUPER_ADMIN_PROTECTED);
    }
    if (user.isBlocked) throw new BadRequestError(ResponseMessages.USER.ALREADY_BLOCKED);

    user.isBlocked = true;
    await this.userRepository.update(user.id, { isBlocked: true });
  }

  async unblockUser(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new NotFoundError(ResponseMessages.USER.USER_NOT_FOUND);
    if (!user.isBlocked) throw new BadRequestError(ResponseMessages.USER.ALREADY_UNBLOCKED);

    user.isBlocked = false;
    await this.userRepository.update(user.id, { isBlocked: false });
  }

  async deleteUser(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new NotFoundError(ResponseMessages.USER.USER_NOT_FOUND);
    if (user.role === ROLES.SUPER_ADMIN) {
      throw new ForbiddenError(ResponseMessages.USER.SUPER_ADMIN_PROTECTED);
    }
    await this.userRepository.delete(user.id);
  }

  async updateUserRole(id: string, data: UpdateUserRoleDto): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new NotFoundError(ResponseMessages.USER.USER_NOT_FOUND);
    if (user.role === ROLES.SUPER_ADMIN) {
      throw new ForbiddenError(ResponseMessages.USER.SUPER_ADMIN_PROTECTED);
    }
    if (user.role === data.role) {
      throw new BadRequestError(ResponseMessages.ADMIN.USER_ROLE_ALREADY_ASSIGNED);
    }

    user.role = data.role;
    await this.userRepository.update(user.id, { role: user.role });
  }
}
