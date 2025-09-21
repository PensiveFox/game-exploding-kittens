import { Resolver, Mutation, Args, Query } from '@nestjs/graphql'; 
import { RegisterUserInput, LoginUserInput } from './user.input';
import { User } from './user.type';
import { UserService } from './user.service';
import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class RegisterResponse {
  @Field(() => User)
  user: User;

  @Field()
  token: string;
}


import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth.guard';
import { CurrentUser } from '../current-user.decorator';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Mutation(() => RegisterResponse)
  async registerUser(
    @Args('input') input: RegisterUserInput
  ): Promise<RegisterResponse> {
    return this.userService.register(input);
  }

  @Mutation(() => RegisterResponse)
  async loginUser(
    @Args('input') input: LoginUserInput
  ): Promise<RegisterResponse> {
    return this.userService.login(input);
  }

  // Пример защищённого маршрута
  @Query(() => User)
  @UseGuards(AuthGuard)
  me(@CurrentUser() user: any): User {
    return user;
  }

  // Добавляем пустой Query для корректной схемы
  @Query(() => String, { name: 'ping' })
  ping(): string {
    return 'pong';
  }
}
