import { User } from '../../user/user.type';
export declare class Room {
    id: string;
    name: string;
    status: string;
    maxPlayers: number;
    creator?: User;
    creatorId?: string;
    createdAt: Date;
    updatedAt: Date;
    currentPlayerIdx?: number;
}
