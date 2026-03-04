import { injectable, inject } from "inversify";
import { hashPassword, comparePassword } from "../../shared/utils/hash.util";
import { TYPES } from "../../constants/types";
import type { IUserRepository } from "../user/interfaces/user-repository.interface";
import type { IAuthService } from "./interfaces/auth-service.interface";
import { UnauthorizedError } from "../../shared/errors/unauthorized.error";
import { ConflictError } from "../../shared/errors/conflict.error";
import { ResponseMessages } from "../../constants/status-codes.constant";
import { RegisterDto, LoginDto, UserDto, LoginResult } from "./dtos/auth.dto";
import { generateTokens } from "../../shared/utils/jwt.util";

@injectable()
export class AuthService implements IAuthService {
  constructor(
    @inject(TYPES.UserRepository) private userRepository: IUserRepository
  ) {}

  async register(data: RegisterDto): Promise<UserDto> {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ConflictError(ResponseMessages.AUTH.ALREADY_EXISTS);
    }

    const hashedPassword = await hashPassword(data.password);
    const user = await this.userRepository.create({
      ...data,
      password: hashedPassword,
    });

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }

  async login(credentials: LoginDto): Promise<LoginResult> {
    const user = await this.userRepository.findByEmail(credentials.email);
    if (!user) {
      throw new UnauthorizedError(ResponseMessages.AUTH.INVALID_CREDENTIALS);
    }

    const isPasswordValid = await comparePassword(credentials.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedError(ResponseMessages.AUTH.INVALID_CREDENTIALS);
    }

    if (user.isBlocked) {
      throw new UnauthorizedError(ResponseMessages.AUTH.ACCOUNT_BLOCKED);
    }

    const userDto: UserDto = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };

    const tokens = generateTokens({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: userDto,
      ...tokens,
    };
  }
}
