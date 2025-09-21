import { RoomService } from './room.service';
import { Room } from './room.type';
import { CreateRoomInput, UpdateRoomStatusInput } from './room.input';
export declare class RoomResolver {
    private readonly roomService;
    constructor(roomService: RoomService);
    rooms(): Promise<Room[]>;
    availableRooms(): Promise<Room[]>;
    room(id: string): Promise<Room | null>;
    createRoom(input: CreateRoomInput, context: any): Promise<Room>;
    deleteRoom(id: string, user: any): Promise<boolean>;
    updateRoomStatus(input: UpdateRoomStatusInput): Promise<Room | null>;
}
