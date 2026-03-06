import { inject } from "inversify";
import { IAdminService } from "./interfaces";
import { TYPES } from "../../constants";
import { IUserRepository } from "../user/interfaces";
import { UserDto } from "../user/dtos";
import { mapToUserDto } from "../user/mappers/user.mapper";

export class AdminService implements IAdminService {
  constructor(@inject(TYPES.UserRepository) private userRepository: IUserRepository) {}

  async getAllUsers(): Promise<UserDto[]> {
    const users = await this.userRepository.findAll();
    return users.map(mapToUserDto);
  }
}
