import { Injectable, NestMiddleware } from '@nestjs/common';
import type { Request, Response } from 'express';
import { randomUUID } from 'crypto';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, _res: Response, next: () => void): void {
    req.headers['x-request-id'] = req.headers['x-request-id'] ?? randomUUID();
    next();
  }
}
