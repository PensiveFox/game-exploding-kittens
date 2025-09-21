import { JwtService } from '@nestjs/jwt';
import { RegisterUserInput } from './user.input';
import { User } from './user.type';
import { PrismaService } from '../prisma.service';
export declare class UserService {
    private readonly jwtService;
    private readonly prisma;
    constructor(jwtService: JwtService, prisma: PrismaService);
    register(input: RegisterUserInput): Promise<{
        user: User;
        token: string;
    }>;
    login(input: {
        email: string;
        password: string;
    }): Promise<{
        user: User;
        token: string;
    }>;
}
