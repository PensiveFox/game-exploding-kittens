import { RegisterUserInput, LoginUserInput } from './user.input';
import { User } from './user.type';
import { UserService } from './user.service';
export declare class RegisterResponse {
    user: User;
    token: string;
}
export declare class UserResolver {
    private readonly userService;
    constructor(userService: UserService);
    registerUser(input: RegisterUserInput): Promise<RegisterResponse>;
    loginUser(input: LoginUserInput): Promise<RegisterResponse>;
    me(user: any): User;
    ping(): string;
}
