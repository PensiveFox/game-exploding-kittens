import { Field, ID, ObjectType } from '@nestjs/graphql';
import { User } from '../../user/user.type'; 

@ObjectType()
export class Room {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  status: string;

  @Field()
  maxPlayers: number;

  // @Field(() => [ ], { nullable: true })
  // players?:  [];

  @Field(() => User, { nullable: true })
  creator?: User;

  @Field({ nullable: true })
  creatorId?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field({ nullable: true })
  currentPlayerIdx?: number;
}
