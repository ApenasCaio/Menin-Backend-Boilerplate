import { IsOptional, IsString } from 'class-validator';

import { PaginationDto } from '../../../shared/dtos/pagination.dto';

export class UserQueryDto extends PaginationDto {
  @IsOptional()
  @IsString()
  email?: string;
}
