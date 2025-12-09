import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UpdateUserDto } from 'src/users/dto/update-user.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(identifier: string, password: string, req: any): Promise<import("../shared/response/response.interface").ResponseInterface>;
    register(dto: CreateUserDto): Promise<import("../shared/response/response.interface").ResponseInterface>;
    refreshToken(refresh_token: string): Promise<import("../shared/response/response.interface").ResponseInterface>;
    verifyToken(token: string): Promise<import("../shared/response/response.interface").ResponseInterface>;
    profile(req: any): Promise<import("../shared/response/response.interface").ResponseInterface>;
    updateProfile(req: any, dto: UpdateUserDto): Promise<import("../shared/response/response.interface").ResponseInterface>;
    logout(req: any): Promise<import("../shared/response/response.interface").ResponseInterface>;
}
