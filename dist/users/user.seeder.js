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
var UserSeeder_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserSeeder = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("./users.service");
const role_service_1 = require("../role/role.service");
const jwt_service_1 = require("../jwt/jwt.service");
const config_1 = require("@nestjs/config");
let UserSeeder = UserSeeder_1 = class UserSeeder {
    usersService;
    roleService;
    jwtService;
    configService;
    logger = new common_1.Logger(UserSeeder_1.name);
    constructor(usersService, roleService, jwtService, configService) {
        this.usersService = usersService;
        this.roleService = roleService;
        this.jwtService = jwtService;
        this.configService = configService;
    }
    async seed() {
        try {
            const roles = await this.roleService.findAll();
            if (roles.data.length === 0) {
                this.logger.log('No roles found, seeding roles...');
                await this.roleService.create({ role_name: 'Super Admin', role_description: 'Super Admin role' });
                await this.roleService.create({ role_name: 'admin', role_description: 'Admin role' });
            }
            const roleSuperAdmin = await this.roleService.findByRoleName('Super Admin');
            if (!roleSuperAdmin) {
                this.logger.log('No Super Admin role found, seeding Super Admin role...');
                await this.roleService.create({ role_name: 'Super Admin', role_description: 'Super Admin role' });
            }
            const users = await this.usersService.findAll();
            if (users.data.length === 0) {
                this.logger.log('No users found, seeding users...');
                await this.usersService.create({
                    user_first_name: 'Super',
                    user_last_name: 'Admin',
                    user_email: this.configService.get('SUPER_ADMIN_EMAIL') || 'superadmin@itdc.com',
                    user_password: this.configService.get('SUPER_ADMIN_PASSWORD') || 'superadminitdcmada',
                    user_phone: this.configService.get('SUPER_ADMIN_PHONE') || '0342808530',
                    user_roles: [roleSuperAdmin.data.role_id],
                    user_status: true,
                });
                console.log('Super admin seeded successfully');
            }
        }
        catch (error) {
            this.logger.error(`Failed to seed super admin: ${error.message}`, error.stack);
        }
    }
};
exports.UserSeeder = UserSeeder;
exports.UserSeeder = UserSeeder = UserSeeder_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        role_service_1.RoleService,
        jwt_service_1.JwtService,
        config_1.ConfigService])
], UserSeeder);
//# sourceMappingURL=user.seeder.js.map