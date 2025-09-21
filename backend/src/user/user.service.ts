import { Injectable, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterUserInput } from './user.input';
import { User } from './user.type';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UserService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async register(input: RegisterUserInput): Promise<{ user: User; token: string }> {
    // Check if user exists with this email
    const existingUsers = await this.prisma.$queryRaw`
      SELECT * FROM "users" WHERE email = ${input.email} LIMIT 1
    `;
    
    const existingArray = existingUsers as any[];
    if (existingArray.length > 0) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(input.password, 10);
    
    // Create user
    const result = await this.prisma.$executeRaw`
      INSERT INTO "users" (id, email, password, name)
      VALUES (gen_random_uuid(), ${input.email}, ${hashedPassword}, ${input.name})
    `;
    
    // Get the created user
    const createdUsers = await this.prisma.$queryRaw`
      SELECT id, email, name FROM "users" WHERE email = ${input.email} LIMIT 1
    `;
    
    const createdArray = createdUsers as any[];
    const dbUser = createdArray[0];
    
    // Generate token
    const token = this.jwtService.sign({ userId: dbUser.id, email: dbUser.email });
    
    // Return only public fields
    const user: User = {
      id: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      token,
    };
    
    return { user, token };
  }

  async login(input: { email: string; password: string }): Promise<{ user: User; token: string }> {
    const users = await this.prisma.$queryRaw`
      SELECT * FROM "users" WHERE email = ${input.email} LIMIT 1
    `;
    
    const usersArray = users as any[];
    if (usersArray.length === 0) {
      throw new Error('Пользователь не найден');
    }
    
    const dbUser = usersArray[0];
    const valid = await bcrypt.compare(input.password, dbUser.password);
    
    if (!valid) {
      throw new Error('Неверный пароль');
    }
    
    const token = this.jwtService.sign({ userId: dbUser.id, email: dbUser.email });
    
    const user: User = {
      id: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      token,
    };
    
    return { user, token };
  }
}
