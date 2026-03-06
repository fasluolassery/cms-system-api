export interface UserDto {
  id: string;
  email: string;
  name: string;
  role: string;
  isBlocked: boolean;
  createdAt: Date;
}
