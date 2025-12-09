import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ResponseInterface } from 'src/shared/response/response.interface';
import { Role } from 'src/role/entities/role.entity';
import { JwtService } from 'src/jwt/jwt.service';
import { AssignRoleDto } from './dto/assign-role-users.dto';
import { GetFullUrlService } from 'src/shared/file/get-full-url.service';
export declare class UsersService {
    private readonly userRepository;
    private readonly roleRepository;
    private readonly jwtService;
    private readonly getFullUrlService;
    constructor(userRepository: Repository<User>, roleRepository: Repository<Role>, jwtService: JwtService, getFullUrlService: GetFullUrlService);
    create(dto: CreateUserDto, user_avatar?: string): Promise<ResponseInterface>;
    findAll(page?: number, limit?: number, search?: string, filter?: string, order?: string, orderBy?: string): Promise<ResponseInterface>;
    findOne(id: number): Promise<ResponseInterface>;
    update(id: number, dto: UpdateUserDto, user_avatar?: string): Promise<ResponseInterface>;
    remove(id: number): Promise<ResponseInterface>;
    assignRole(id: number, dto: AssignRoleDto): Promise<ResponseInterface>;
    removeRole(id: number, dto: AssignRoleDto): Promise<ResponseInterface>;
    activeOrDisable(user_id: number): Promise<ResponseInterface>;
    verifySuperAdminExists(): Promise<boolean>;
}
