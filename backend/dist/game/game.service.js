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
exports.GameService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const uuid_1 = require("uuid");
let GameService = class GameService {
    constructor(prisma) {
        this.prisma = prisma;
        this.rooms = new Map();
    }
    createRoom(name, maxPlayers = 5) {
        const roomId = (0, uuid_1.v4)();
        const room = {
            id: roomId,
            name,
            players: [],
            status: 'waiting',
            maxPlayers,
            deck: [],
            discardPile: [],
            turnOrder: [],
            currentPlayerIndex: 0,
            pendingDraws: {},
            actionStack: [],
        };
        this.rooms.set(roomId, room);
        return room;
    }
    getRoom(roomId) {
        return this.rooms.get(roomId);
    }
    getAllRooms() {
        return Array.from(this.rooms.values());
    }
    getAvailableRooms() {
        return Array.from(this.rooms.values()).filter(room => room.status === 'waiting' && room.players.length < room.maxPlayers);
    }
    addPlayerToRoom(roomId, player) {
        const room = this.rooms.get(roomId);
        if (!room || room.players.length >= room.maxPlayers || room.status !== 'waiting') {
            return false;
        }
        room.players.push(player);
        return true;
    }
    removePlayerFromRoom(roomId, playerId) {
        const room = this.rooms.get(roomId);
        if (!room)
            return false;
        const playerIndex = room.players.findIndex(p => p.id === playerId);
        if (playerIndex === -1)
            return false;
        room.players.splice(playerIndex, 1);
        if (room.players.length === 0) {
            this.rooms.delete(roomId);
        }
        return true;
    }
    findOrCreateRandomRoom(player) {
        const availableRooms = this.getAvailableRooms();
        if (availableRooms.length > 0) {
            const room = availableRooms[0];
            this.addPlayerToRoom(room.id, player);
            return room;
        }
        const newRoom = this.createRoom(`Random Room ${Date.now()}`);
        this.addPlayerToRoom(newRoom.id, player);
        return newRoom;
    }
    startGame(roomId) {
        const room = this.rooms.get(roomId);
        if (!room || room.players.length < 2)
            return false;
        room.status = 'playing';
        return true;
    }
};
exports.GameService = GameService;
exports.GameService = GameService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GameService);
//# sourceMappingURL=game.service.js.map