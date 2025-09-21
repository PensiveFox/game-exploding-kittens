"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const passport = require("passport");
const session = require("express-session");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use(session({
        secret: process.env.JWT_SECRET || 'dev_secret',
        resave: false,
        saveUninitialized: false,
    }));
    app.use(passport.initialize());
    app.enableCors({
        origin: ['http://game-exploding-kittens.localhost:3000', 'http://localhost:3000'],
        credentials: true,
    });
    await app.listen(4000);
    console.log('Backend is running on http://game-exploding-kittens.localhost:4000/graphql');
}
bootstrap();
//# sourceMappingURL=main.js.map