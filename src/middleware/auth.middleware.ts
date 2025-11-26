import { Injectable, NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';
import expressBasicAuth from 'express-basic-auth';
import { ADMIN_LOGIN, ADMIN_PASSWORD } from 'src/config';

@Injectable()
export class authMiddleware implements NestMiddleware {
  private readonly auth = expressBasicAuth({
    users: { [ADMIN_LOGIN]: ADMIN_PASSWORD },
  });
  use(req: Request, res: Response, next: NextFunction) {
    this.auth(req, res, next);
  }
}
