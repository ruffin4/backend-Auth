import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';
import { Repository } from 'typeorm';
import { ResponseInterface } from 'src/shared/response/response.interface';
export declare class RoleService {
    private roleRepository;
    constructor(roleRepository: Repository<Role>);
    create(createRoleDto: CreateRoleDto): Promise<ResponseInterface>;
    findAll(page?: number, limit?: number, search?: string): Promise<ResponseInterface>;
    findOne(id: number): Promise<ResponseInterface>;
    update(id: number, updateRoleDto: UpdateRoleDto): Promise<ResponseInterface>;
    remove(id: number): Promise<ResponseInterface>;
    findByRoleName(role_name: string): Promise<ResponseInterface>;
}
