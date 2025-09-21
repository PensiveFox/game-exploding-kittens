export declare class CreateRoomInput {
    name: string;
    maxPlayers?: number;
    creatorId?: string;
}
export declare class JoinRoomInput {
    roomId: string;
    userId?: string;
}
export declare class UpdateRoomStatusInput {
    roomId: string;
    status: string;
}
