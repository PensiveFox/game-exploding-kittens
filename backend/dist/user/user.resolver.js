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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserResolver = exports.RegisterResponse = void 0;
const graphql_1 = require("@nestjs/graphql");
const user_input_1 = require("./user.input");
const user_type_1 = require("./user.type");
const user_service_1 = require("./user.service");
const graphql_2 = require("@nestjs/graphql");
let RegisterResponse = class RegisterResponse {
};
exports.RegisterResponse = RegisterResponse;
__decorate([
    (0, graphql_2.Field)(() => user_type_1.User),
    __metadata("design:type", user_type_1.User)
], RegisterResponse.prototype, "user", void 0);
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", String)
], RegisterResponse.prototype, "token", void 0);
exports.RegisterResponse = RegisterResponse = __decorate([
    (0, graphql_2.ObjectType)()
], RegisterResponse);
const common_1 = require("@nestjs/common");
const auth_guard_1 = require("../auth.guard");
const current_user_decorator_1 = require("../current-user.decorator");
let UserResolver = class UserResolver {
    constructor(userService) {
        this.userService = userService;
    }
    async registerUser(input) {
        return this.userService.register(input);
    }
    async loginUser(input) {
        return this.userService.login(input);
    }
    me(user) {
        return user;
    }
    ping() {
        return 'pong';
    }
};
exports.UserResolver = UserResolver;
__decorate([
    (0, graphql_1.Mutation)(() => RegisterResponse),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_input_1.RegisterUserInput]),
    __metadata("design:returntype", Promise)
], UserResolver.prototype, "registerUser", null);
__decorate([
    (0, graphql_1.Mutation)(() => RegisterResponse),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_input_1.LoginUserInput]),
    __metadata("design:returntype", Promise)
], UserResolver.prototype, "loginUser", null);
__decorate([
    (0, graphql_1.Query)(() => user_type_1.User),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", user_type_1.User)
], UserResolver.prototype, "me", null);
__decorate([
    (0, graphql_1.Query)(() => String, { name: 'ping' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], UserResolver.prototype, "ping", null);
exports.UserResolver = UserResolver = __decorate([
    (0, graphql_1.Resolver)(() => user_type_1.User),
    __metadata("design:paramtypes", [user_service_1.UserService])
], UserResolver);
//# sourceMappingURL=user.resolver.js.map