import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { EnvConfig } from './configuration';

@Injectable()
export class AppConfigService {
  constructor(private readonly config: ConfigService<EnvConfig>) {}

  get appName(): string {
    return this.config.getOrThrow('APP_NAME');
  }

  get appEnv(): string {
    return this.config.getOrThrow('APP_ENV');
  }

  get port(): number {
    return this.config.getOrThrow('APP_PORT');
  }

  get databaseUrl(): string {
    return this.config.getOrThrow('DATABASE_URL');
  }

  get jwtAccessSecret(): string {
    return this.config.getOrThrow('JWT_ACCESS_SECRET');
  }

  get jwtRefreshSecret(): string {
    return this.config.getOrThrow('JWT_REFRESH_SECRET');
  }

  get jwtAccessExpiresIn(): string {
    return this.config.getOrThrow('JWT_ACCESS_EXPIRES_IN');
  }

  get jwtRefreshExpiresIn(): string {
    return this.config.getOrThrow('JWT_REFRESH_EXPIRES_IN');
  }

  get corsOrigin(): string | undefined {
    return this.config.get('CORS_ORIGIN');
  }

  get rateLimitTtl(): number {
    return this.config.getOrThrow('RATE_LIMIT_TTL');
  }

  get rateLimitLimit(): number {
    return this.config.getOrThrow('RATE_LIMIT_LIMIT');
  }
}
