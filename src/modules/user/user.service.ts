import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, Role, User } from '@prisma/client';

import { BaseService } from '../../core/base/base.service';
import { PasswordService } from '../../core/security/password.service';
import { PrismaService } from '../../core/database/prisma.service';
import { buildPagination, toPaginated } from '../../shared/utils/pagination.util';
import { buildWhere } from '../../shared/utils/query-filter.util';
import type { Paginated } from '../../shared/interfaces/paginated.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserQueryDto } from './dto/user-query.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UserRepository } from './user.repository';

@Injectable()
export class UserService extends BaseService<
  User,
  Prisma.UserFindUniqueArgs,
  Prisma.UserFindManyArgs,
  Prisma.UserCreateArgs,
  Prisma.UserUpdateArgs,
  Prisma.UserDeleteArgs,
  UserRepository
> {
  constructor(
    repository: UserRepository,
    private readonly prisma: PrismaService,
    private readonly passwordService: PasswordService,
  ) {
    super(repository);
  }

  async createUser(dto: CreateUserDto): Promise<UserResponseDto> {
    const password = await this.passwordService.hash(dto.password);
    const created = await this.repository.create({
      data: {
        email: dto.email,
        password,
        roles: dto.roles ?? [Role.USER],
      },
    });
    return this.toResponse(created);
  }

  async updateUser(id: string, dto: UpdateUserDto): Promise<UserResponseDto> {
    const user = await this.repository.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const data: Prisma.UserUpdateInput = {
      email: dto.email,
      roles: dto.roles,
    };
    if (dto.password) {
      data.password = await this.passwordService.hash(dto.password);
    }
    const updated = await this.repository.update({ where: { id }, data });
    return this.toResponse(updated);
  }

  async deleteUser(id: string): Promise<UserResponseDto> {
    const deleted = await this.repository.delete({ where: { id } });
    return this.toResponse(deleted);
  }

  async findById(id: string): Promise<UserResponseDto> {
    const user = await this.repository.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.toResponse(user);
  }

  async findAll(query: UserQueryDto): Promise<Paginated<UserResponseDto>> {
    const { page, limit, skip, take } = buildPagination(query);
    const where = buildWhere({
      allowed: ['email'],
      query: {
        email: query.email,
      },
    });

    const [items, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count({ where }),
    ]);

    return toPaginated(items.map((item) => this.toResponse(item)), total, page, limit);
  }

  private toResponse(user: User): UserResponseDto {
    return {
      id: user.id,
      email: user.email,
      roles: user.roles,
      createdAt: user.createdAt,
    };
  }
}
