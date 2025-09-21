import { Args, Mutation, Query, Resolver, Context } from '@nestjs/graphql';
import { RoomService } from './room.service';
import { Room } from './room.type';
import { CreateRoomInput, JoinRoomInput, UpdateRoomStatusInput } from './room.input';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../../auth.guard';
import { CurrentUser } from '../../current-user.decorator';
import { GqlAuthGuard } from '../../gql-auth.guard';

@Resolver(() => Room)
export class RoomResolver {
  constructor(private readonly roomService: RoomService) {}

  @Query(() => [Room])
  async rooms(): Promise<Room[]> {
    return this.roomService.findAll();
  }

  @Query(() => [Room])
  async availableRooms(): Promise<Room[]> {
    return this.roomService.findAvailable();
  }

  @Query(() => Room, { nullable: true })
  async room(@Args('id') id: string): Promise<Room | null> {
    return this.roomService.findById(id);
  }

  @Mutation(() => Room)
  @UseGuards(GqlAuthGuard)
  async createRoom(
    @Args('input') input: CreateRoomInput,
    @Context() context: any,
  ): Promise<Room> {
    // Получаем пользователя из контекста запроса
    const user = context.req.user;
    console.log('User from JWT:', user); // Логируем пользователя для отладки
    
    // Если пользователь авторизован, используем его ID как creatorId
    const creatorId = user?.userId || input.creatorId;
    if (!creatorId) {
      throw new Error('CreatorId is required');
    }
    
    return this.roomService.create(input.name, input.maxPlayers, creatorId);
  }

  @Mutation(() => Boolean)
  @UseGuards(AuthGuard)
  async deleteRoom(
    @Args('id') id: string,
    @CurrentUser() user: any,
  ): Promise<boolean> {
    // Проверяем, что пользователь является создателем комнаты
    const room = await this.roomService.findById(id);
    if (!room || (room.creatorId && room.creatorId !== user?.id)) {
      return false;
    }
    
    await this.roomService.delete(id);
    return true;
  }

  @Mutation(() => Room, { nullable: true })
  async updateRoomStatus(
    @Args('input') input: UpdateRoomStatusInput,
  ): Promise<Room | null> {
    // Проверяем, что комната существует
    const room = await this.roomService.findById(input.roomId);
    if (!room) {
      return null;
    }
    
    await this.roomService.updateStatus(input.roomId, input.status as any);
    return this.roomService.findById(input.roomId);
  }
}
