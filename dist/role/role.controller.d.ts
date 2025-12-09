import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
export declare class RoleController {
    private readonly roleService;
    constructor(roleService: RoleService);
    create(createRoleDto: CreateRoleDto): Promise<import("../shared/response/response.interface").ResponseInterface>;
    findAll(page: number, limit: number, search: string): Promise<import("../shared/response/response.interface").ResponseInterface>;
    findOne(id: number): Promise<import("../shared/response/response.interface").ResponseInterface>;
    update(id: string, updateRoleDto: UpdateRoleDto): Promise<import("../shared/response/response.interface").ResponseInterface>;
    remove(id: string): Promise<import("../shared/response/response.interface").ResponseInterface>;
    findByRoleName(role_name: string): Promise<import("../shared/response/response.interface").ResponseInterface>;
}
