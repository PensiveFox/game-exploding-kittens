import { Injectable, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { JwtService } from '@nestjs/jwt';
import { CanActivate } from '@nestjs/common';

@Injectable()
export class GqlAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  canActivate(context: ExecutionContext) {
    const gqlContext = GqlExecutionContext.create(context);
    const { req } = gqlContext.getContext();
    
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Требуется авторизация');
    }
    
    const token = authHeader.substring(7);
    try {
      const user = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET || 'dev_secret'
      });
      req.user = user;
      return true;
    } catch (e) {
      console.error('JWT Error:', e);
      throw new UnauthorizedException('Неверный токен');
    }
  }
}
