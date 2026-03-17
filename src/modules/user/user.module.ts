import { Module } from '@nestjs/common';

import { PasswordService } from '../../core/security/password.service';
import { UserController } from './user.controller';
import { UserRepository } from './user.repository';
import { UserService } from './user.service';

@Module({
  controllers: [UserController],
  providers: [UserService, UserRepository, PasswordService],
  exports: [UserService],
})
export class UserModule {}
