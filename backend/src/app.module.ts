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
import { GqlAuthGuard } from './gql-auth.guard';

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
      context: ({ req, res }) => {
        // Добавляем методы Express session, если они отсутствуют
        if (req && !req.login && !req.logIn) {
          req.login = req.logIn = (user, options, done) => {
            if (typeof options === 'function') {
              done = options;
              options = {};
            }
            req.user = user;
            if (done) done();
            return Promise.resolve();
          };
        }
        console.log('GraphQL Context Request Headers:', req?.headers);
        return { req, res };
      },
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
  providers: [UserResolver, UserService, PrismaService, JwtStrategy, GqlAuthGuard],
  exports: [JwtModule, PrismaService],
})
export class AppModule {}