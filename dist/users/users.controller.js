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
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("./users.service");
const create_user_dto_1 = require("./dto/create-user.dto");
const update_user_dto_1 = require("./dto/update-user.dto");
const platform_express_1 = require("@nestjs/platform-express");
const minio_service_1 = require("../minio/minio.service");
const swagger_1 = require("@nestjs/swagger");
const assign_role_users_dto_1 = require("./dto/assign-role-users.dto");
let UsersController = class UsersController {
    usersService;
    minioService;
    constructor(usersService, minioService) {
        this.usersService = usersService;
        this.minioService = minioService;
    }
    async create(file, dto) {
        let avatarUrl = '';
        if (file) {
            const { filename } = await this.minioService.upload(file);
            avatarUrl = filename;
        }
        return this.usersService.create(dto, avatarUrl);
    }
    async findAll(page, limit, search, filter, order, orderBy) {
        return this.usersService.findAll(page, limit, search, filter, order, orderBy);
    }
    async findOne(id) {
        return this.usersService.findOne(id);
    }
    async update(id, file, dto) {
        let avatarUrl = '';
        if (file) {
            const { filename } = await this.minioService.upload(file);
            avatarUrl = filename;
        }
        return this.usersService.update(id, dto, avatarUrl);
    }
    async remove(id) {
        return this.usersService.remove(id);
    }
    async assignRole(id, dto) {
        return this.usersService.assignRole(id, dto);
    }
    async removeRole(id, dto) {
        return this.usersService.removeRole(id, dto);
    }
    async activeOrDisable(user_id) {
        return this.usersService.activeOrDisable(user_id);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Créer un utilisateur' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                user_first_name: { type: 'string', example: 'John' },
                user_last_name: { type: 'string', example: 'Doe' },
                user_password: { type: 'string', example: 'password' },
                user_email: { type: 'string', example: 'john.doe@example.com' },
                user_phone: { type: 'string', example: '123456789' },
                user_status: { type: 'boolean', example: true },
                user_roles: { type: 'array', items: { type: 'number', example: 1 } },
                user_avatar: { type: 'string', format: 'binary' },
            },
            required: ['user_first_name', 'user_password', 'user_email', 'user_phone'],
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Utilisateur créé', type: Object }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('user_avatar')),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_user_dto_1.CreateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Lister tous les utilisateurs' }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false, type: Number, example: 1 }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: Number, example: 10 }),
    (0, swagger_1.ApiQuery)({ name: 'search', required: false, type: String, example: 'John Doe' }),
    (0, swagger_1.ApiQuery)({ name: 'filter', required: false, type: String, example: 'true' }),
    (0, swagger_1.ApiQuery)({ name: 'order', required: false, type: String, example: 'DESC' }),
    (0, swagger_1.ApiQuery)({ name: 'orderBy', required: false, type: String, example: 'user_id' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Liste des utilisateurs', type: Object }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('search')),
    __param(3, (0, common_1.Query)('filter')),
    __param(4, (0, common_1.Query)('order')),
    __param(5, (0, common_1.Query)('orderBy')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, String, String, String, String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Récupérer un utilisateur par ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Utilisateur trouvé', type: Object }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Mettre à jour un utilisateur' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                user_first_name: { type: 'string', example: 'John' },
                user_last_name: { type: 'string', example: 'Doe' },
                user_password: { type: 'string', example: 'password' },
                user_email: { type: 'string', example: 'john.doe@example.com' },
                user_phone: { type: 'string', example: '123456789' },
                user_status: { type: 'boolean', example: true },
                user_roles: { type: 'array', items: { type: 'number', example: 1 } },
                user_avatar: { type: 'string', format: 'binary' },
            },
        },
    }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Utilisateur mis à jour', type: Object }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('user_avatar')),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, update_user_dto_1.UpdateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer un utilisateur' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Utilisateur supprimé', type: Object }),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "remove", null);
__decorate([
    (0, common_1.Patch)('assign-role/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Assigner un rôle à un utilisateur' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Rôle assigné', type: Object }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, assign_role_users_dto_1.AssignRoleDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "assignRole", null);
__decorate([
    (0, common_1.Patch)('remove-role/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer un rôle d\'un utilisateur' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Rôle supprimé', type: Object }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, assign_role_users_dto_1.AssignRoleDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "removeRole", null);
__decorate([
    (0, common_1.Patch)('active-or-disable/:user_id'),
    (0, swagger_1.ApiOperation)({ summary: 'Activer/desactiver un utilisateur' }),
    (0, swagger_1.ApiParam)({ name: 'user_id', type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Utilisateur activé/desactivé', type: Object }),
    __param(0, (0, common_1.Param)('user_id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "activeOrDisable", null);
exports.UsersController = UsersController = __decorate([
    (0, swagger_1.ApiTags)('users'),
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        minio_service_1.MinioService])
], UsersController);
//# sourceMappingURL=users.controller.js.map