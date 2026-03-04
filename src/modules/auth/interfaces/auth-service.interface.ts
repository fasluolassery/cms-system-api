import type { User } from "@prisma/client";

export interface IAuthService {
  register(data: any): Promise<{ user: User; token: string }>;
  login(credentials: any): Promise<{ user: User; token: string }>;
}
