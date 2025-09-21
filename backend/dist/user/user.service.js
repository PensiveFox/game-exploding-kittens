"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = require("bcrypt");
const jwt_1 = require("@nestjs/jwt");
const prisma_service_1 = require("../prisma.service");
let UserService = class UserService {
    constructor(jwtService, prisma) {
        this.jwtService = jwtService;
        this.prisma = prisma;
    }
    async register(input) {
        const existingUsers = await this.prisma.$queryRaw `
      SELECT * FROM "users" WHERE email = ${input.email} LIMIT 1
    `;
        const existingArray = existingUsers;
        if (existingArray.length > 0) {
            throw new common_1.ConflictException('Пользователь с таким email уже существует');
        }
        const hashedPassword = await bcrypt.hash(input.password, 10);
        const result = await this.prisma.$executeRaw `
      INSERT INTO "users" (id, email, password, name)
      VALUES (gen_random_uuid(), ${input.email}, ${hashedPassword}, ${input.name})
    `;
        const createdUsers = await this.prisma.$queryRaw `
      SELECT id, email, name FROM "users" WHERE email = ${input.email} LIMIT 1
    `;
        const createdArray = createdUsers;
        const dbUser = createdArray[0];
        const token = this.jwtService.sign({ userId: dbUser.id, email: dbUser.email });
        const user = {
            id: dbUser.id,
            email: dbUser.email,
            name: dbUser.name,
            token,
        };
        return { user, token };
    }
    async login(input) {
        const users = await this.prisma.$queryRaw `
      SELECT * FROM "users" WHERE email = ${input.email} LIMIT 1
    `;
        const usersArray = users;
        if (usersArray.length === 0) {
            throw new Error('Пользователь не найден');
        }
        const dbUser = usersArray[0];
        const valid = await bcrypt.compare(input.password, dbUser.password);
        if (!valid) {
            throw new Error('Неверный пароль');
        }
        const token = this.jwtService.sign({ userId: dbUser.id, email: dbUser.email });
        const user = {
            id: dbUser.id,
            email: dbUser.email,
            name: dbUser.name,
            token,
        };
        return { user, token };
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        prisma_service_1.PrismaService])
], UserService);
//# sourceMappingURL=user.service.js.map