import type { AuthUserDto } from "../dtos";
import { ROLES } from "../../../constants";

export const mapGuestToAuthUserDto = (guestId: string): AuthUserDto => {
  return {
    id: guestId,
    name: "Guest User",
    role: ROLES.GUEST,
  };
};
