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
exports.RoomService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
let RoomService = class RoomService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(name, maxPlayers = 5, creatorId) {
        const result = await this.prisma.$queryRaw `
      INSERT INTO "rooms" (id, name, max_players, status, creator_id, created_at, updated_at)
      VALUES (gen_random_uuid(), ${name}, ${maxPlayers}, 'waiting', ${creatorId || null}, NOW(), NOW())
      RETURNING id, name, max_players as "maxPlayers", status, creator_id as "creatorId", created_at as "createdAt", updated_at as "updatedAt"
    `;
        if (result && result.length > 0) {
            return this.mapRoomResult(result[0]);
        }
        throw new Error('Failed to create room');
    }
    async findById(id) {
        const rooms = await this.prisma.$queryRaw `
      SELECT r.*, u.name as creator_name, u.email as creator_email
      FROM "rooms" r
      LEFT JOIN "users" u ON r.creator_id = u.id
      WHERE r.id = ${id}
    `;
        return rooms.length > 0 ? this.mapRoomResult(rooms[0]) : null;
    }
    async findAll() {
        const rooms = await this.prisma.$queryRaw `
      SELECT r.*, u.name as creator_name, u.email as creator_email
      FROM "rooms" r
      LEFT JOIN "users" u ON r.creator_id = u.id
    `;
        return rooms.map(room => this.mapRoomResult(room));
    }
    async findAvailable() {
        const rooms = await this.prisma.$queryRaw `
      SELECT r.*, u.name as creator_name, u.email as creator_email,
             (SELECT COUNT(*) FROM "players" p WHERE p.room_id = r.id) as player_count
      FROM "rooms" r
      LEFT JOIN "users" u ON r.creator_id = u.id
      WHERE r.status = 'waiting'
      AND (SELECT COUNT(*) FROM "players" p WHERE p.room_id = r.id) < r.max_players
    `;
        return rooms.map(room => this.mapRoomResult(room));
    }
    async updateStatus(id, status) {
        await this.prisma.$executeRaw `
      UPDATE "rooms"
      SET status = ${status}, updated_at = NOW()
      WHERE id = ${id}
    `;
        return this.findById(id);
    }
    async delete(id) {
        return this.prisma.$executeRaw `
      DELETE FROM "rooms"
      WHERE id = ${id}
    `;
    }
    async isAvailableToJoin(id) {
        const result = await this.prisma.$queryRaw `
      SELECT r.*,
             (SELECT COUNT(*) FROM "players" p WHERE p.room_id = r.id) as player_count
      FROM "rooms" r
      WHERE r.id = ${id}
      AND r.status = 'waiting'
    `;
        if (result.length === 0)
            return false;
        const room = result[0];
        return room.status === 'waiting' && room.player_count < room.max_players;
    }
    mapRoomResult(row) {
        return {
            id: row.id,
            name: row.name,
            status: row.status,
            maxPlayers: row.max_players || row.maxPlayers,
            creatorId: row.creator_id || row.creatorId,
            createdAt: row.created_at || row.createdAt,
            updatedAt: row.updated_at || row.updatedAt,
            currentPlayerIdx: row.current_player_idx || row.currentPlayerIdx,
            creator: row.creator_id ? {
                id: row.creator_id,
                name: row.creator_name,
                email: row.creator_email
            } : null,
            playerCount: row.player_count
        };
    }
};
exports.RoomService = RoomService;
exports.RoomService = RoomService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RoomService);
//# sourceMappingURL=room.service.js.map