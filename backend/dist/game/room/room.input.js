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
exports.UpdateRoomStatusInput = exports.JoinRoomInput = exports.CreateRoomInput = void 0;
const graphql_1 = require("@nestjs/graphql");
const class_validator_1 = require("class-validator");
let CreateRoomInput = class CreateRoomInput {
};
exports.CreateRoomInput = CreateRoomInput;
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Название комнаты обязательно' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50, { message: 'Название комнаты не должно превышать 50 символов' }),
    __metadata("design:type", String)
], CreateRoomInput.prototype, "name", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true, defaultValue: 5 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(2, { message: 'Минимальное количество игроков - 2' }),
    __metadata("design:type", Number)
], CreateRoomInput.prototype, "maxPlayers", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRoomInput.prototype, "creatorId", void 0);
exports.CreateRoomInput = CreateRoomInput = __decorate([
    (0, graphql_1.InputType)()
], CreateRoomInput);
let JoinRoomInput = class JoinRoomInput {
};
exports.JoinRoomInput = JoinRoomInput;
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'ID комнаты обязательно' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], JoinRoomInput.prototype, "roomId", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], JoinRoomInput.prototype, "userId", void 0);
exports.JoinRoomInput = JoinRoomInput = __decorate([
    (0, graphql_1.InputType)()
], JoinRoomInput);
let UpdateRoomStatusInput = class UpdateRoomStatusInput {
};
exports.UpdateRoomStatusInput = UpdateRoomStatusInput;
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'ID комнаты обязательно' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateRoomStatusInput.prototype, "roomId", void 0);
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Статус комнаты обязателен' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateRoomStatusInput.prototype, "status", void 0);
exports.UpdateRoomStatusInput = UpdateRoomStatusInput = __decorate([
    (0, graphql_1.InputType)()
], UpdateRoomStatusInput);
//# sourceMappingURL=room.input.js.map