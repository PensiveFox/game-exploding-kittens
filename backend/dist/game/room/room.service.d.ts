import { PrismaService } from '../../prisma.service';
export declare class RoomService {
    private prisma;
    constructor(prisma: PrismaService);
    create(name: string, maxPlayers?: number, creatorId?: string): Promise<any>;
    findById(id: string): Promise<any>;
    findAll(): Promise<any[]>;
    findAvailable(): Promise<any[]>;
    updateStatus(id: string, status: 'waiting' | 'playing' | 'finished'): Promise<any>;
    delete(id: string): Promise<any>;
    isAvailableToJoin(id: string): Promise<boolean>;
    private mapRoomResult;
}
