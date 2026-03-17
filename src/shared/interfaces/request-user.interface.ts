import type { UserRole } from '../types/role.type';

export interface RequestUser {
  userId: string;
  email: string;
  roles: UserRole[];
}
