import type { Role } from '@prisma/client';

export class UserResponseDto {
  id!: string;
  email!: string;
  roles!: Role[];
  createdAt!: Date;
}
