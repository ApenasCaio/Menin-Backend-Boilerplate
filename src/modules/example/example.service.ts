import { Injectable } from '@nestjs/common';

@Injectable()
export class ExampleService {
  getHealth(): { status: string } {
    return { status: 'ok' };
  }
}
