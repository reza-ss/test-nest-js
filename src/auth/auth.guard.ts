import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (authHeader === 'Ember00725') {
      return true; // دسترسی مجاز است
    }

    // اگر هدر authorization وجود نداشت یا معتبر نبود، کد 401 و پیام خطا برگردانده می‌شود
    request.res.status(401).json({ code: 401, message: 'Unauthorized' });
    return false;
  }
}
