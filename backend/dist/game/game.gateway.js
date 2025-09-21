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
exports.GameGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const game_service_1 = require("./game.service");
let GameGateway = class GameGateway {
    constructor(gameService) {
        this.gameService = gameService;
    }
    handleConnection(client) {
        console.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        console.log(`Client disconnected: ${client.id}`);
    }
    handleCreateRoom(client, data) {
        const room = this.gameService.createRoom(data.name);
        const player = {
            id: client.id,
            name: data.playerName,
            socketId: client.id,
            hand: [],
            alive: true,
            isTurn: false,
        };
        this.gameService.addPlayerToRoom(room.id, player);
        client.join(room.id);
        return {
            success: true,
            roomId: room.id,
            roomName: room.name,
        };
    }
    handleJoinRoom(client, data) {
        const room = this.gameService.getRoom(data.roomId);
        if (!room) {
            return { success: false, message: 'Комната не найдена' };
        }
        const player = {
            id: client.id,
            name: data.playerName,
            socketId: client.id,
            hand: [],
            alive: true,
            isTurn: false,
        };
        const joined = this.gameService.addPlayerToRoom(room.id, player);
        if (!joined) {
            return { success: false, message: 'Невозможно присоединиться к комнате' };
        }
        client.join(room.id);
        this.server.to(room.id).emit('playerJoined', {
            playerId: player.id,
            playerName: player.name,
        });
        return {
            success: true,
            room: {
                id: room.id,
                name: room.name,
                players: room.players.map(p => ({ id: p.id, name: p.name })),
                status: room.status,
            },
        };
    }
    handleJoinRandomRoom(client, data) {
        const player = {
            id: client.id,
            name: data.playerName,
            socketId: client.id,
            hand: [],
            alive: true,
            isTurn: false,
        };
        const room = this.gameService.findOrCreateRandomRoom(player);
        client.join(room.id);
        this.server.to(room.id).emit('playerJoined', {
            playerId: player.id,
            playerName: player.name,
        });
        return {
            success: true,
            room: {
                id: room.id,
                name: room.name,
                players: room.players.map(p => ({ id: p.id, name: p.name })),
                status: room.status,
            },
        };
    }
    handleStartGame(client, data) {
        const started = this.gameService.startGame(data.roomId);
        if (!started) {
            return { success: false, message: 'Невозможно начать игру' };
        }
        const room = this.gameService.getRoom(data.roomId);
        this.server.to(room.id).emit('gameStarted', {
            roomId: room.id,
            players: room.players.map(p => ({ id: p.id, name: p.name })),
        });
        return { success: true };
    }
};
exports.GameGateway = GameGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], GameGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('createRoom'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], GameGateway.prototype, "handleCreateRoom", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('joinRoom'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], GameGateway.prototype, "handleJoinRoom", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('joinRandomRoom'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], GameGateway.prototype, "handleJoinRandomRoom", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('startGame'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], GameGateway.prototype, "handleStartGame", null);
exports.GameGateway = GameGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: ['http://game-exploding-kittens.localhost:3000', 'http://localhost:3000'],
            credentials: true,
        },
    }),
    __metadata("design:paramtypes", [game_service_1.GameService])
], GameGateway);
//# sourceMappingURL=game.gateway.js.map