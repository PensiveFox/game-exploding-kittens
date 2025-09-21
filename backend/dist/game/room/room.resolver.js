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
exports.RoomResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const room_service_1 = require("./room.service");
const room_type_1 = require("./room.type");
const room_input_1 = require("./room.input");
const common_1 = require("@nestjs/common");
const auth_guard_1 = require("../../auth.guard");
const current_user_decorator_1 = require("../../current-user.decorator");
const gql_auth_guard_1 = require("../../gql-auth.guard");
let RoomResolver = class RoomResolver {
    constructor(roomService) {
        this.roomService = roomService;
    }
    async rooms() {
        return this.roomService.findAll();
    }
    async availableRooms() {
        return this.roomService.findAvailable();
    }
    async room(id) {
        return this.roomService.findById(id);
    }
    async createRoom(input, context) {
        const user = context.req.user;
        console.log('User from JWT:', user);
        const creatorId = (user === null || user === void 0 ? void 0 : user.userId) || input.creatorId;
        if (!creatorId) {
            throw new Error('CreatorId is required');
        }
        return this.roomService.create(input.name, input.maxPlayers, creatorId);
    }
    async deleteRoom(id, user) {
        const room = await this.roomService.findById(id);
        if (!room || (room.creatorId && room.creatorId !== (user === null || user === void 0 ? void 0 : user.id))) {
            return false;
        }
        await this.roomService.delete(id);
        return true;
    }
    async updateRoomStatus(input) {
        const room = await this.roomService.findById(input.roomId);
        if (!room) {
            return null;
        }
        await this.roomService.updateStatus(input.roomId, input.status);
        return this.roomService.findById(input.roomId);
    }
};
exports.RoomResolver = RoomResolver;
__decorate([
    (0, graphql_1.Query)(() => [room_type_1.Room]),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RoomResolver.prototype, "rooms", null);
__decorate([
    (0, graphql_1.Query)(() => [room_type_1.Room]),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RoomResolver.prototype, "availableRooms", null);
__decorate([
    (0, graphql_1.Query)(() => room_type_1.Room, { nullable: true }),
    __param(0, (0, graphql_1.Args)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RoomResolver.prototype, "room", null);
__decorate([
    (0, graphql_1.Mutation)(() => room_type_1.Room),
    (0, common_1.UseGuards)(gql_auth_guard_1.GqlAuthGuard),
    __param(0, (0, graphql_1.Args)('input')),
    __param(1, (0, graphql_1.Context)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [room_input_1.CreateRoomInput, Object]),
    __metadata("design:returntype", Promise)
], RoomResolver.prototype, "createRoom", null);
__decorate([
    (0, graphql_1.Mutation)(() => Boolean),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    __param(0, (0, graphql_1.Args)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], RoomResolver.prototype, "deleteRoom", null);
__decorate([
    (0, graphql_1.Mutation)(() => room_type_1.Room, { nullable: true }),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [room_input_1.UpdateRoomStatusInput]),
    __metadata("design:returntype", Promise)
], RoomResolver.prototype, "updateRoomStatus", null);
exports.RoomResolver = RoomResolver = __decorate([
    (0, graphql_1.Resolver)(() => room_type_1.Room),
    __metadata("design:paramtypes", [room_service_1.RoomService])
], RoomResolver);
//# sourceMappingURL=room.resolver.js.map