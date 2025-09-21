// Точка входа для NestJS backend
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as passport from 'passport';
import * as session from 'express-session';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Настройка сессий и Passport.js
  app.use(
    session({
      secret: process.env.JWT_SECRET || 'dev_secret',
      resave: false,
      saveUninitialized: false,
    }),
  );
  
  // Инициализация Passport.js
  app.use(passport.initialize());
  
  app.enableCors({
    origin: ['http://game-exploding-kittens.localhost:3000', 'http://localhost:3000'],
    credentials: true,
  });
  await app.listen(4000);
  console.log('Backend is running on http://game-exploding-kittens.localhost:4000/graphql');
}

bootstrap();
