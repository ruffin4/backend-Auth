"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./entities/user.entity");
const role_entity_1 = require("../role/entities/role.entity");
const bcrypt = __importStar(require("bcryptjs"));
const jwt_service_1 = require("../jwt/jwt.service");
const get_full_url_service_1 = require("../shared/file/get-full-url.service");
let UsersService = class UsersService {
    userRepository;
    roleRepository;
    jwtService;
    getFullUrlService;
    constructor(userRepository, roleRepository, jwtService, getFullUrlService) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.jwtService = jwtService;
        this.getFullUrlService = getFullUrlService;
    }
    async create(dto, user_avatar) {
        try {
            if (!dto.user_first_name || !dto.user_password || !dto.user_email || !dto.user_phone) {
                throw new common_1.BadRequestException('Required fields are missing');
            }
            const existingEmail = await this.userRepository.findOne({ where: { user_email: dto.user_email } });
            if (existingEmail)
                throw new common_1.BadRequestException('Email already taken');
            const existingPhone = await this.userRepository.findOne({ where: { user_phone: dto.user_phone } });
            if (existingPhone)
                throw new common_1.BadRequestException('Phone already taken');
            const hashedPassword = await this.jwtService.hashpassword(dto.user_password);
            let roles = [];
            if (dto.user_roles?.length) {
                roles = await this.roleRepository.findByIds(dto.user_roles);
            }
            const user = this.userRepository.create({
                ...dto,
                user_password: hashedPassword,
                user_roles: roles,
                user_avatar: user_avatar || '',
            });
            const saved = await this.userRepository.save(user);
            return {
                message: 'User created successfully',
                data: saved,
                status: 201,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 400,
            };
        }
    }
    async findAll(page = 1, limit = 10, search = '', filter = '', order = 'DESC', orderBy = 'user_id') {
        try {
            const where = [];
            if (search) {
                where.push({ user_first_name: (0, typeorm_2.Like)(`%${search}%`) }, { user_last_name: (0, typeorm_2.Like)(`%${search}%`) }, { user_email: (0, typeorm_2.Like)(`%${search}%`) }, { user_phone: (0, typeorm_2.Like)(`%${search}%`) });
            }
            if (filter === 'true' || filter === 'false') {
                const boolVal = filter === 'true';
                if (where.length) {
                    where.forEach(clause => (clause.user_status = boolVal));
                }
                else {
                    where.push({ user_status: boolVal });
                }
            }
            const allowedOrderFields = ['user_id', 'user_first_name', 'user_last_name', 'user_email', 'user_status'];
            const orderField = allowedOrderFields.includes(orderBy) ? orderBy : 'user_id';
            const orderValue = (order && order.toUpperCase() === 'ASC') ? 'ASC' : 'DESC';
            const orderClause = {};
            orderClause[orderField] = orderValue;
            const [users, total] = await this.userRepository.findAndCount({
                select: {
                    user_id: true,
                    user_first_name: true,
                    user_last_name: true,
                    user_email: true,
                    user_phone: true,
                    user_avatar: true,
                    user_roles: true,
                    user_status: true,
                },
                relations: ['user_roles'],
                skip: (page - 1) * limit,
                take: limit,
                where: where.length ? where : undefined,
                order: orderClause,
            });
            const usersWithRoles = users.map(user => ({
                ...user,
                user_avatar: this.getFullUrlService.getFullUrl(user.user_avatar),
                user_roles: user.user_roles.map(role => role.role_name),
                user_status: user.user_status,
            }));
            return {
                message: 'Users fetched successfully',
                data: usersWithRoles,
                status: 200,
                page,
                limit,
                total,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 400,
            };
        }
    }
    async findOne(id) {
        try {
            const user = await this.userRepository.findOne({ where: { user_id: id }, relations: ['user_roles'] });
            if (!user)
                throw new common_1.BadRequestException('User not found');
            const userWithRoles = {
                user_id: user.user_id,
                user_first_name: user.user_first_name,
                user_last_name: user.user_last_name,
                user_email: user.user_email,
                user_phone: user.user_phone,
                user_roles: user.user_roles.map(role => role.role_name),
                user_avatar: this.getFullUrlService.getFullUrl(user.user_avatar),
                user_status: user.user_status,
            };
            return {
                message: 'User fetched successfully',
                data: userWithRoles,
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
    async update(id, dto, user_avatar) {
        try {
            const user = await this.userRepository.findOne({ where: { user_id: id } });
            if (!user)
                throw new common_1.BadRequestException('User not found');
            if (dto.user_password) {
                dto.user_password = await bcrypt.hash(dto.user_password, 10);
            }
            if (dto.user_roles && dto.user_roles.length) {
                user.user_roles = await this.roleRepository.findByIds(dto.user_roles);
            }
            if (user_avatar) {
                user.user_avatar = user_avatar;
            }
            Object.assign(user, dto);
            const updated = await this.userRepository.save(user);
            return {
                message: 'User updated successfully',
                data: updated,
                status: 200,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 400,
            };
        }
    }
    async remove(id) {
        try {
            const user = await this.userRepository.findOne({ where: { user_id: id } });
            if (!user)
                throw new common_1.BadRequestException('User not found');
            await this.userRepository.remove(user);
            return {
                message: 'User deleted successfully',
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
    async assignRole(id, dto) {
        try {
            const user = await this.userRepository.findOne({ where: { user_id: id } });
            if (!user)
                throw new common_1.BadRequestException('User not found');
            user.user_roles = await this.roleRepository.findByIds(dto.role_ids);
            const updated = await this.userRepository.save(user);
            return {
                message: 'User roles assigned successfully',
                data: updated,
                status: 200,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 400,
            };
        }
    }
    async removeRole(id, dto) {
        try {
            const user = await this.userRepository.findOne({ where: { user_id: id }, relations: ['user_roles'] });
            if (!user)
                throw new common_1.BadRequestException('User not found');
            user.user_roles = user.user_roles.filter(role => !dto.role_ids.includes(role.role_id));
            const updated = await this.userRepository.save(user);
            return {
                message: 'User roles removed successfully',
                data: updated,
                status: 200,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 400,
            };
        }
    }
    async activeOrDisable(user_id) {
        try {
            const user = await this.userRepository.findOne({ where: { user_id } });
            if (!user)
                throw new common_1.BadRequestException('User not found');
            user.user_status = !user.user_status;
            const updated = await this.userRepository.save(user);
            return {
                message: 'User status updated successfully',
                data: updated,
                status: 200,
            };
        }
        catch (error) {
            return {
                message: error.message,
                data: null,
                status: 400,
            };
        }
    }
    async verifySuperAdminExists() {
        const user = await this.userRepository
            .createQueryBuilder('user')
            .leftJoin('user.user_roles', 'role')
            .where('role.role_name = :roleName', { roleName: 'super admin' })
            .getOne();
        return !!user;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(role_entity_1.Role)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        jwt_service_1.JwtService,
        get_full_url_service_1.GetFullUrlService])
], UsersService);
//# sourceMappingURL=users.service.js.map