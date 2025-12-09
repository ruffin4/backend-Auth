import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { MinioService } from '../minio/minio.service';
import { ResponseInterface } from 'src/shared/response/response.interface';
import { AssignRoleDto } from './dto/assign-role-users.dto';
export declare class UsersController {
    private readonly usersService;
    private readonly minioService;
    constructor(usersService: UsersService, minioService: MinioService);
    create(file: Express.Multer.File, dto: CreateUserDto): Promise<ResponseInterface>;
    findAll(page?: number, limit?: number, search?: string, filter?: string, order?: string, orderBy?: string): Promise<ResponseInterface>;
    findOne(id: number): Promise<ResponseInterface>;
    update(id: number, file: Express.Multer.File, dto: UpdateUserDto): Promise<ResponseInterface>;
    remove(id: number): Promise<ResponseInterface>;
    assignRole(id: number, dto: AssignRoleDto): Promise<ResponseInterface>;
    removeRole(id: number, dto: AssignRoleDto): Promise<ResponseInterface>;
    activeOrDisable(user_id: number): Promise<ResponseInterface>;
}
