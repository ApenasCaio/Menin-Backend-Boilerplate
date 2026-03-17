import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { AppConfigModule } from '../../core/config/config.module';
import { JwtAccessStrategy } from '../../core/security/jwt-access.strategy';
import { JwtRefreshStrategy } from '../../core/security/jwt-refresh.strategy';
import { PasswordService } from '../../core/security/password.service';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  imports: [AppConfigModule, PassportModule, JwtModule.register({})],
  controllers: [AuthController],
  providers: [AuthService, PasswordService, JwtAccessStrategy, JwtRefreshStrategy],
  exports: [AuthService],
})
export class AuthModule {}
