import type { UserRole } from '../../../shared/types/role.type';

export interface JwtPayload {
  sub: string;
  email: string;
  roles: UserRole[];
}
