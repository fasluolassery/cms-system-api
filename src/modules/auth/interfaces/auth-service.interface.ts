import { RegisterDto, LoginDto, UserDto, LoginResult } from "../dtos/auth.dto";

export interface IAuthService {
  register(data: RegisterDto): Promise<UserDto>;
  login(credentials: LoginDto): Promise<LoginResult>;
}
