import { Module } from '@nestjs/common';
import { RoomService } from './room.service';
import { RoomResolver } from './room.resolver';
import { PrismaService } from '../../prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { GqlAuthGuard } from '../../gql-auth.guard';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'dev_secret',
      signOptions: { expiresIn: '7d' },
    }),
  ],
  providers: [RoomService, RoomResolver, PrismaService, GqlAuthGuard],
  exports: [RoomService],
})
export class RoomModule {}
