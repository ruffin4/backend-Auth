"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const role_entity_1 = require("./entities/role.entity");
const typeorm_2 = require("typeorm");
let RoleService = class RoleService {
    roleRepository;
    constructor(roleRepository) {
        this.roleRepository = roleRepository;
    }
    async create(createRoleDto) {
        try {
            if (!createRoleDto.role_name || !createRoleDto.role_description) {
                throw new common_1.BadRequestException('Role name and description are required');
            }
            const role = await this.roleRepository.save(createRoleDto);
            return {
                message: 'Role created successfully',
                data: role,
                status: 201
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 404,
            };
        }
    }
    async findAll(page = 1, limit = 10, search = '') {
        try {
            const roles = await this.roleRepository.find({
                skip: (page - 1) * limit,
                take: limit,
                where: [
                    { role_name: (0, typeorm_2.Like)(`%${search}%`) },
                    { role_description: (0, typeorm_2.Like)(`%${search}%`) },
                ],
            });
            return {
                message: 'Roles fetched successfully',
                data: roles,
                status: 200,
                page: page,
                limit: limit,
                total: roles.length,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 404,
            };
        }
    }
    async findOne(id) {
        try {
            const role = await this.roleRepository.findOne({ where: { role_id: id } });
            if (!role) {
                throw new common_1.BadRequestException('Role not found');
            }
            return {
                message: 'Role fetched successfully',
                data: role,
                status: 200,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 404,
            };
        }
    }
    async update(id, updateRoleDto) {
        try {
            if (!updateRoleDto.role_name || !updateRoleDto.role_description) {
                throw new common_1.BadRequestException('Role name and description are required');
            }
            await this.roleRepository.update({ role_id: id }, updateRoleDto);
            const updated = await this.roleRepository.findOne({ where: { role_id: id } });
            return {
                message: 'Role updated successfully',
                data: updated,
                status: 200,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 404,
            };
        }
    }
    async remove(id) {
        try {
            await this.roleRepository.delete({ role_id: id });
            return {
                message: 'Role deleted successfully',
                data: null,
                status: 200,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 404,
            };
        }
    }
    async findByRoleName(role_name) {
        try {
            const role = await this.roleRepository.findOne({ where: { role_name: decodeURIComponent(role_name) } });
            if (!role) {
                throw new common_1.BadRequestException('Role not found');
            }
            return {
                message: 'Role fetched successfully',
                data: role,
                status: 200,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 404,
            };
        }
    }
};
exports.RoleService = RoleService;
exports.RoleService = RoleService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(role_entity_1.Role)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], RoleService);
//# sourceMappingURL=role.service.js.map