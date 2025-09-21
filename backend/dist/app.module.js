"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const graphql_1 = require("@nestjs/graphql");
const apollo_1 = require("@nestjs/apollo");
const user_resolver_1 = require("./user/user.resolver");
const user_service_1 = require("./user/user.service");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const jwt_strategy_1 = require("./jwt.strategy");
const path_1 = require("path");
const prisma_service_1 = require("./prisma.service");
const room_module_1 = require("./game/room/room.module");
const gql_auth_guard_1 = require("./gql-auth.guard");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            graphql_1.GraphQLModule.forRoot({
                driver: apollo_1.ApolloDriver,
                autoSchemaFile: (0, path_1.join)(process.cwd(), 'src/schema.gql'),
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
                    if (req && !req.login && !req.logIn) {
                        req.login = req.logIn = (user, options, done) => {
                            if (typeof options === 'function') {
                                done = options;
                                options = {};
                            }
                            req.user = user;
                            if (done)
                                done();
                            return Promise.resolve();
                        };
                    }
                    console.log('GraphQL Context Request Headers:', req === null || req === void 0 ? void 0 : req.headers);
                    return { req, res };
                },
                formatError: (error) => {
                    console.error('GraphQL Error:', error);
                    return error;
                },
            }),
            passport_1.PassportModule.register({ defaultStrategy: 'jwt' }),
            jwt_1.JwtModule.register({
                secret: process.env.JWT_SECRET || 'dev_secret',
                signOptions: { expiresIn: '7d' },
            }),
            room_module_1.RoomModule,
        ],
        providers: [user_resolver_1.UserResolver, user_service_1.UserService, prisma_service_1.PrismaService, jwt_strategy_1.JwtStrategy, gql_auth_guard_1.GqlAuthGuard],
        exports: [jwt_1.JwtModule, prisma_service_1.PrismaService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map