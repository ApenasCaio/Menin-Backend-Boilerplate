import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { ExampleService } from './example.service';

@ApiTags('example')
@Controller('example')
export class ExampleController {
  constructor(private readonly service: ExampleService) {}

  @Get('health')
  health() {
    return this.service.getHealth();
  }
}
