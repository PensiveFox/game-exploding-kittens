import { Server, Socket } from 'socket.io';
import { GameService } from './game.service';
export declare class GameGateway {
    private gameService;
    server: Server;
    constructor(gameService: GameService);
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleCreateRoom(client: Socket, data: {
        name: string;
        playerName: string;
    }): {
        success: boolean;
        roomId: string;
        roomName: string;
    };
    handleJoinRoom(client: Socket, data: {
        roomId: string;
        playerName: string;
    }): {
        success: boolean;
        message: string;
        room?: undefined;
    } | {
        success: boolean;
        room: {
            id: string;
            name: string;
            players: {
                id: string;
                name: string;
            }[];
            status: "waiting" | "playing" | "finished";
        };
        message?: undefined;
    };
    handleJoinRandomRoom(client: Socket, data: {
        playerName: string;
    }): {
        success: boolean;
        room: {
            id: string;
            name: string;
            players: {
                id: string;
                name: string;
            }[];
            status: "waiting" | "playing" | "finished";
        };
    };
    handleStartGame(client: Socket, data: {
        roomId: string;
    }): {
        success: boolean;
        message: string;
    } | {
        success: boolean;
        message?: undefined;
    };
}
