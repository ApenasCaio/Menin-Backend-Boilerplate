import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Role } from '@prisma/client';
import { Prisma } from '@prisma/client';

import { AppConfigService } from '../../core/config/app-config.service';
import { PrismaService } from '../../core/database/prisma.service';
import { PasswordService } from '../../core/security/password.service';
import type { RequestUser } from '../../shared/interfaces/request-user.interface';
import { UserResponseDto } from '../user/dto/user-response.dto';
import { LoginDto } from './dto/login.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { RegisterDto } from './dto/register.dto';
import type { JwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordService: PasswordService,
    private readonly jwtService: JwtService,
    private readonly config: AppConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponseDto> {
    try {
      const password = await this.passwordService.hash(dto.password);
      const user = await this.prisma.user.create({
        data: { email: dto.email, password, roles: [Role.USER] },
      });
      return this.issueTokens(user.id, user.email, user.roles);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email already registered');
      }
      throw error;
    }
  }

  async login(dto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const valid = await this.passwordService.compare(dto.password, user.password);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.issueTokens(user.id, user.email, user.roles);
  }

  async refresh(user: RequestUser, refreshToken: string): Promise<AuthResponseDto> {
    const dbUser = await this.prisma.user.findUnique({ where: { id: user.userId } });
    if (!dbUser || !dbUser.refreshTokenHash) {
      throw new UnauthorizedException('Invalid refresh token');
    }
    const valid = await this.passwordService.compare(refreshToken, dbUser.refreshTokenHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid refresh token');
    }
    return this.issueTokens(dbUser.id, dbUser.email, dbUser.roles);
  }

  async me(user: RequestUser): Promise<UserResponseDto> {
    const dbUser = await this.prisma.user.findUnique({ where: { id: user.userId } });
    if (!dbUser) {
      throw new UnauthorizedException('User not found');
    }
    return {
      id: dbUser.id,
      email: dbUser.email,
      roles: dbUser.roles,
      createdAt: dbUser.createdAt,
    };
  }

  private async issueTokens(userId: string, email: string, roles: Role[]): Promise<AuthResponseDto> {
    const payload: JwtPayload = { sub: userId, email, roles };
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.config.jwtAccessSecret,
      expiresIn: this.config.jwtAccessExpiresIn,
    });
    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.config.jwtRefreshSecret,
      expiresIn: this.config.jwtRefreshExpiresIn,
    });
    const refreshTokenHash = await this.passwordService.hash(refreshToken);
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshTokenHash },
    });
    return { accessToken, refreshToken };
  }
}
