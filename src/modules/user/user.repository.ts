import type { User, Prisma } from '@prisma/client';
import { Injectable } from '@nestjs/common';

import { BaseRepository } from '../../core/base/base.repository';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class UserRepository extends BaseRepository<
  User,
  Prisma.UserFindUniqueArgs,
  Prisma.UserFindManyArgs,
  Prisma.UserCreateArgs,
  Prisma.UserUpdateArgs,
  Prisma.UserDeleteArgs
> {
  constructor(prisma: PrismaService) {
    super(prisma.user);
  }
}
