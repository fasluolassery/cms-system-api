import { injectable, inject } from "inversify";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { TYPES } from "../../constants/types";
import { env } from "../../config/env.config";
import type { IUserRepository } from "../user/interfaces/user-repository.interface";
import type { IAuthService } from "./interfaces/auth-service.interface";
import { UnauthorizedError } from "../../shared/errors/unauthorized.error";
import { ConflictError } from "../../shared/errors/conflict.error";

@injectable()
export class AuthService implements IAuthService {
  constructor(
    @inject(TYPES.UserRepository) private userRepository: IUserRepository
  ) {}

  async register(data: any) {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ConflictError("Email already in use");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await this.userRepository.create({
      ...data,
      password: hashedPassword,
    });

    return this.generateToken(user);
  }

  async login(credentials: any) {
    const user = await this.userRepository.findByEmail(credentials.email);
    if (!user) {
      throw new UnauthorizedError("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedError("Invalid credentials");
    }

    return this.generateToken(user);
  }

  private generateToken(user: any) {
    const payload = { id: user.id, email: user.email, role: user.role };
    const token = jwt.sign(payload, env.JWT_SECRET as string, {
      expiresIn: env.JWT_EXPIRES_IN as any,
    });
    return { user, token };
  }
}
