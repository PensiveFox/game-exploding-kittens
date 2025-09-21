import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    // Конфигурация приложения из .env файла
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    
    // Подключение Prisma
    PrismaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
