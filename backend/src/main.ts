// Точка входа для NestJS backend
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: ['http://game-exploding-kittens.localhost:3000', 'http://localhost:3000'],
    credentials: true,
  });
  await app.listen(4000);
  console.log('Backend is running on http://game-exploding-kittens.localhost:4000/graphql');
}

bootstrap();
