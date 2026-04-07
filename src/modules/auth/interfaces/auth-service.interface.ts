import type { AuthUserDto, LoginDto, LoginResult, RefreshTokenResult, RegisterDto } from "../dtos";

export interface IAuthService {
  register(data: RegisterDto): Promise<AuthUserDto>;
  login(credentials: LoginDto): Promise<LoginResult>;
  refreshToken(token: string): Promise<RefreshTokenResult>;
  getCurrentUser(userId: string): Promise<AuthUserDto>;
  generatePreviewToken(pageSlug: string): Promise<string>;
}
