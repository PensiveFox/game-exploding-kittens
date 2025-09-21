import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

@InputType()
export class CreateRoomInput {
  @Field()
  @IsNotEmpty({ message: 'Название комнаты обязательно' })
  @IsString()
  @MaxLength(50, { message: 'Название комнаты не должно превышать 50 символов' })
  name: string;

  @Field({ nullable: true, defaultValue: 5 })
  @IsOptional()
  @Min(2, { message: 'Минимальное количество игроков - 2' })
  maxPlayers?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  creatorId?: string;
}

@InputType()
export class JoinRoomInput {
  @Field()
  @IsNotEmpty({ message: 'ID комнаты обязательно' })
  @IsString()
  roomId: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  userId?: string;
}

@InputType()
export class UpdateRoomStatusInput {
  @Field()
  @IsNotEmpty({ message: 'ID комнаты обязательно' })
  @IsString()
  roomId: string;

  @Field()
  @IsNotEmpty({ message: 'Статус комнаты обязателен' })
  @IsString()
  status: string;
}
