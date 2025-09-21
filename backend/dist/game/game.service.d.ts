import { PrismaService } from '../prisma.service';
interface Room {
    id: string;
    name: string;
    players: Player[];
    status: 'waiting' | 'playing' | 'finished';
    maxPlayers: number;
    deck: Card[];
    discardPile: Card[];
    turnOrder: string[];
    currentPlayerIndex: number;
    pendingDraws: Record<string, number>;
    actionStack: any[];
}
interface Player {
    id: string;
    name: string;
    socketId: string;
    hand: Card[];
    alive: boolean;
    isTurn: boolean;
}
interface Card {
    id: string;
    type: string;
}
export declare class GameService {
    private prisma;
    private rooms;
    constructor(prisma: PrismaService);
    createRoom(name: string, maxPlayers?: number): Room;
    getRoom(roomId: string): Room | undefined;
    getAllRooms(): Room[];
    getAvailableRooms(): Room[];
    addPlayerToRoom(roomId: string, player: Player): boolean;
    removePlayerFromRoom(roomId: string, playerId: string): boolean;
    findOrCreateRandomRoom(player: Player): Room;
    startGame(roomId: string): boolean;
}
export {};
