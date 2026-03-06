import { inject } from "inversify";
import { IAdminService } from "./interfaces";
import { ResponseMessages, TYPES } from "../../constants";
import { IUserRepository } from "../user/interfaces";
import { UserDto } from "../user/dtos";
import { mapToUserDto } from "../user/mappers/user.mapper";
import { NotFoundError } from "../../shared/errors";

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
}
