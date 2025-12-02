import { Injectable, Logger } from "@nestjs/common";
import { UsersService } from "./users.service";
import { RoleService } from "src/role/role.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { JwtService } from "src/jwt/jwt.service";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class UserSeeder {
    private readonly logger = new Logger(UserSeeder.name);

    constructor(
        private readonly usersService: UsersService,
        private readonly roleService: RoleService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) { }

    async seed() {
        try {
           // verifier que la role est non vide contient role admin et role user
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

           // verifier que l'utilisateur est non vide contient utilisateur admin et utilisateur user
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

        } catch(error) {
            this.logger.error(`Failed to seed super admin: ${error.message}`, error.stack);
        }
    }
}