// src/app.module.ts
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { UserResolver } from './user/user.resolver';
import { UserService } from './user/user.service';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';
import { join } from 'path';
import { PrismaService } from './prisma.service'; 
import { RoomModule } from './game/room/room.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      playground: true,
      path: '/graphql',
      cors: {
        origin: [
          'http://game-exploding-kittens.localhost:3000', 
          'http://localhost:3000',
          'http://localhost:4000',
          'http://game-exploding-kittens.localhost:4000'
        ],
        credentials: true,
      },
      context: ({ req }) => ({ req }),
      formatError: (error) => {
        console.error('GraphQL Error:', error);
        return error;
      },
    }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'dev_secret',
      signOptions: { expiresIn: '7d' },
    }), 
    RoomModule,
  ],
  providers: [UserResolver, UserService, PrismaService, JwtStrategy],
})
export class AppModule {}