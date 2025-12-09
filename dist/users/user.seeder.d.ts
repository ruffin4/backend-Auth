import { UsersService } from "./users.service";
import { RoleService } from "src/role/role.service";
import { JwtService } from "src/jwt/jwt.service";
import { ConfigService } from "@nestjs/config";
export declare class UserSeeder {
    private readonly usersService;
    private readonly roleService;
    private readonly jwtService;
    private readonly configService;
    private readonly logger;
    constructor(usersService: UsersService, roleService: RoleService, jwtService: JwtService, configService: ConfigService);
    seed(): Promise<void>;
}
