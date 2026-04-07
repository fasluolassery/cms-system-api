import { injectable, inject } from "inversify";
import { AuthUserDto, LoginDto, LoginResult, RefreshTokenResult, RegisterDto } from "./dtos";
import { ConflictError, UnauthorizedError } from "../../shared/errors";
import {
  comparePassword,
  generateTokens,
  hashPassword,
  TokenPayload,
  verifyRefreshToken,
} from "../../shared/utils";
import { ResponseMessages, TYPES } from "../../constants";
import { IAuthService } from "./interfaces";
import { IUserRepository } from "../user/interfaces";
import { mapToAuthUserDto } from "./mappers/auth.mapper";

import jwt from "jsonwebtoken";
import { env } from "../../config";

@injectable()
export class AuthService implements IAuthService {
  constructor(@inject(TYPES.UserRepository) private userRepository: IUserRepository) {}

  async register(data: RegisterDto): Promise<AuthUserDto> {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ConflictError(ResponseMessages.AUTH.USER_ALREADY_EXISTS);
    }

    const hashedPassword = await hashPassword(data.password);
    const user = await this.userRepository.create({
      ...data,
      password: hashedPassword,
    });

    return mapToAuthUserDto(user);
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

    const userDto: AuthUserDto = mapToAuthUserDto(user);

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

  async refreshToken(token: string): Promise<RefreshTokenResult> {
    if (!token) throw new UnauthorizedError(ResponseMessages.AUTH.REFRESH_TOKEN_REQUIRED);

    let payload: TokenPayload;
    try {
      payload = verifyRefreshToken(token);
    } catch {
      throw new UnauthorizedError(ResponseMessages.AUTH.INVALID_REFRESH_TOKEN);
    }

    const user = await this.userRepository.findById(payload.id);

    if (!user) throw new UnauthorizedError(ResponseMessages.AUTH.SESSION_INVALID);
    if (user.isBlocked) throw new UnauthorizedError(ResponseMessages.AUTH.ACCOUNT_BLOCKED);

    const tokens = generateTokens({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    return tokens;
  }

  async getCurrentUser(userId: string): Promise<AuthUserDto> {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new UnauthorizedError(ResponseMessages.AUTH.SESSION_INVALID);
    return mapToAuthUserDto(user);
  }

  generatePreviewToken(pageSlug: string): Promise<string> {
    const token = jwt.sign({ type: "preview", slug: pageSlug }, env.JWT_ACCESS_SECRET, {
      expiresIn: "1h",
    });
    return Promise.resolve(token);
  }
}
