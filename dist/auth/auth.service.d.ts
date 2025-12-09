import { JwtService } from 'src/jwt/jwt.service';
import { UsersService } from 'src/users/users.service';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UpdateUserDto } from 'src/users/dto/update-user.dto';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ResponseInterface } from 'src/shared/response/response.interface';
import { UserSession } from 'src/user-session/entities/user-session.entity';
import { Request } from 'express';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    private readonly nestJwtService;
    private readonly userRepository;
    private readonly configService;
    private readonly userSessionRepository;
    constructor(usersService: UsersService, jwtService: JwtService, nestJwtService: NestJwtService, userRepository: Repository<User>, configService: ConfigService, userSessionRepository: Repository<UserSession>);
    login(identifier: string, password: string, req: Request): Promise<ResponseInterface>;
    register(dto: CreateUserDto): Promise<ResponseInterface>;
    refreshToken(refresh_token: string): Promise<ResponseInterface>;
    verifyToken(token: string): Promise<ResponseInterface>;
    profile(user_id: number): Promise<ResponseInterface>;
    updateProfile(user_id: number, dto: UpdateUserDto): Promise<ResponseInterface>;
    forgotPassword(identifier: string): Promise<ResponseInterface>;
    resetPassword(resetToken: string, newPassword: string): Promise<ResponseInterface>;
    logout(userId: number, req: Request): Promise<ResponseInterface>;
}
