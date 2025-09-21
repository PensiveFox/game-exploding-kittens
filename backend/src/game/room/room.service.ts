import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class RoomService {
  constructor(private prisma: PrismaService) {}

  // Создание новой комнаты
  async create(name: string, maxPlayers: number = 5, creatorId?: string): Promise<any> {
    const result = await this.prisma.$queryRaw<Array<any>>`
      INSERT INTO "rooms" (id, name, max_players, status, creator_id, created_at, updated_at)
      VALUES (gen_random_uuid(), ${name}, ${maxPlayers}, 'waiting', ${creatorId || null}, NOW(), NOW())
      RETURNING id, name, max_players as "maxPlayers", status, creator_id as "creatorId", created_at as "createdAt", updated_at as "updatedAt"
    `;
    
    // $queryRaw возвращает массив, берем первый элемент
    if (result && result.length > 0) {
      return this.mapRoomResult(result[0]);
    }
    
    throw new Error('Failed to create room');
  }

  // Получение комнаты по ID
  async findById(id: string): Promise<any> {
    const rooms = await this.prisma.$queryRaw<Array<any>>`
      SELECT r.*, u.name as creator_name, u.email as creator_email
      FROM "rooms" r
      LEFT JOIN "users" u ON r.creator_id = u.id
      WHERE r.id = ${id}
    `;
    
    return rooms.length > 0 ? this.mapRoomResult(rooms[0]) : null;
  }

  // Получение всех комнат
  async findAll(): Promise<any[]> {
    const rooms = await this.prisma.$queryRaw<Array<any>>`
      SELECT r.*, u.name as creator_name, u.email as creator_email
      FROM "rooms" r
      LEFT JOIN "users" u ON r.creator_id = u.id
    `;
    
    return rooms.map(room => this.mapRoomResult(room));
  }

  // Получение доступных комнат (не заполненных)
  async findAvailable(): Promise<any[]> {
    const rooms = await this.prisma.$queryRaw<Array<any>>`
      SELECT r.*, u.name as creator_name, u.email as creator_email,
             (SELECT COUNT(*) FROM "players" p WHERE p.room_id = r.id) as player_count
      FROM "rooms" r
      LEFT JOIN "users" u ON r.creator_id = u.id
      WHERE r.status = 'waiting'
      AND (SELECT COUNT(*) FROM "players" p WHERE p.room_id = r.id) < r.max_players
    `;
    
    return rooms.map(room => this.mapRoomResult(room));
  }

  // Обновление статуса комнаты
  async updateStatus(id: string, status: 'waiting' | 'playing' | 'finished'): Promise<any> {
    await this.prisma.$executeRaw`
      UPDATE "rooms"
      SET status = ${status}, updated_at = NOW()
      WHERE id = ${id}
    `;
    
    return this.findById(id);
  }

  // Удаление комнаты
  async delete(id: string): Promise<any> {
    return this.prisma.$executeRaw`
      DELETE FROM "rooms"
      WHERE id = ${id}
    `;
  }

  // Проверка, существует ли комната и доступна ли она для присоединения
  async isAvailableToJoin(id: string): Promise<boolean> {
    const result = await this.prisma.$queryRaw<Array<{
      id: string;
      status: string;
      max_players: number;
      player_count: number;
    }>>`
      SELECT r.*,
             (SELECT COUNT(*) FROM "players" p WHERE p.room_id = r.id) as player_count
      FROM "rooms" r
      WHERE r.id = ${id}
      AND r.status = 'waiting'
    `;
    
    if (result.length === 0) return false;
    
    const room = result[0];
    return room.status === 'waiting' && room.player_count < room.max_players;
  }
  
  // Вспомогательный метод для преобразования результата запроса в объект Room
  private mapRoomResult(row: any): any {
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
}
