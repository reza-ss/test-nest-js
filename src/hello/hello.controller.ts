import { Controller, Get, Request } from '@nestjs/common';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';

@Controller('hello')
export class HelloController {
  @Get()
  @UseGuards(AuthGuard)
  getHello(request): object {
    return { message: 'سلام! این یک API ساده با NestJS است' };
  }
}
