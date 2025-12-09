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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_service_1 = require("../jwt/jwt.service");
const users_service_1 = require("../users/users.service");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const user_entity_1 = require("../users/entities/user.entity");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const user_session_entity_1 = require("../user-session/entities/user-session.entity");
let AuthService = class AuthService {
    usersService;
    jwtService;
    nestJwtService;
    userRepository;
    configService;
    userSessionRepository;
    constructor(usersService, jwtService, nestJwtService, userRepository, configService, userSessionRepository) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.nestJwtService = nestJwtService;
        this.userRepository = userRepository;
        this.configService = configService;
        this.userSessionRepository = userSessionRepository;
    }
    async login(identifier, password, req) {
        const user = await this.userRepository.findOne({
            where: [
                { user_email: identifier, user_status: true },
                { user_phone: identifier, user_status: true },
            ],
            relations: ['user_roles']
        });
        if (!user)
            throw new common_1.UnauthorizedException('User not found or account not active');
        const match = await this.jwtService.comparepassword(password, user.user_password);
        if (!match)
            throw new common_1.UnauthorizedException('Invalid credentials');
        const payload = {
            sub: user.user_id,
            username: user.user_first_name + ' ' + user.user_last_name,
            role_id: user.user_roles.map(r => r.role_id)
        };
        const access_token = this.jwtService.sign(payload);
        const refresh_token = this.nestJwtService.sign(payload, {
            secret: this.configService.get('JWT_REFRESH_SECRET') || 'refreshSecret',
            expiresIn: '7d'
        });
        const reqExpress = req;
        const ip_address = reqExpress.ip ||
            reqExpress.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
            reqExpress.connection?.remoteAddress ||
            '';
        await this.userSessionRepository.save({
            user: user,
            user_agent: req.headers['user-agent'] || '',
            ip_address: ip_address,
            refresh_token,
            login_at: new Date(),
            expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            platform: req.headers['sec-ch-ua-platform'] ? String(req.headers['sec-ch-ua-platform']).replace(/"/g, '') : '',
        });
        return {
            message: 'Login successful',
            data: {
                access_token,
                refresh_token,
            },
            status: 200,
        };
    }
    async register(dto) {
        return this.usersService.create(dto);
    }
    async refreshToken(refresh_token) {
        try {
            const decoded = this.nestJwtService.verify(refresh_token, {
                secret: this.configService.get('JWT_REFRESH_SECRET') || 'refreshSecret'
            });
            const user = await this.userRepository.findOne({ where: { user_id: decoded.sub }, relations: ['user_roles'] });
            if (!user)
                throw new common_1.UnauthorizedException('User not found');
            const payload = {
                sub: user.user_id,
                username: user.user_first_name + ' ' + user.user_last_name,
                role_id: user.user_roles.map(r => r.role_id)
            };
            const access_token = this.jwtService.sign(payload);
            return {
                message: 'Token refreshed',
                data: { access_token },
                status: 200
            };
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
    async verifyToken(token) {
        try {
            const decoded = this.jwtService.verify(token);
            return {
                message: 'Token is valid',
                data: decoded,
                status: 200
            };
        }
        catch (error) {
            return {
                message: 'Invalid token',
                data: null,
                status: 401
            };
        }
    }
    async profile(user_id) {
        const user = await this.usersService.findOne(user_id);
        return user;
    }
    async updateProfile(user_id, dto) {
        return this.usersService.update(user_id, dto);
    }
    async forgotPassword(identifier) {
        const user = await this.userRepository.findOne({
            where: [
                { user_email: identifier },
                { user_phone: identifier }
            ]
        });
        if (!user)
            throw new common_1.BadRequestException('User not found');
        const resetToken = this.nestJwtService.sign({ sub: user.user_id }, { secret: this.configService.get('JWT_RESET_SECRET') || 'resetSecret', expiresIn: '10m' });
        return {
            message: 'Reset token generated (to be sent by mail/SMS)',
            data: { resetToken },
            status: 200
        };
    }
    async resetPassword(resetToken, newPassword) {
        try {
            const decoded = this.nestJwtService.verify(resetToken, {
                secret: this.configService.get('JWT_RESET_SECRET') || 'resetSecret'
            });
            const user = await this.userRepository.findOne({ where: { user_id: decoded.sub } });
            if (!user)
                throw new common_1.BadRequestException('User not found');
            user.user_password = await this.jwtService.hashpassword(newPassword);
            await this.userRepository.save(user);
            return {
                message: 'Password reset successful',
                data: null,
                status: 200
            };
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid or expired reset token');
        }
    }
    async logout(userId, req) {
        const reqExpress = req;
        const ip_address = reqExpress.ip ||
            reqExpress.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
            reqExpress.connection?.remoteAddress ||
            '';
        const user_agent = req.headers['user-agent'] || '';
        const session = await this.userSessionRepository.findOne({
            where: {
                user: { user_id: userId },
                user_agent: user_agent,
                ip_address: ip_address,
                logout_at: (0, typeorm_1.IsNull)(),
            },
            order: { login_at: 'DESC' }
        });
        if (!session) {
            return {
                message: 'No active session found',
                data: null,
                status: 404
            };
        }
        session.logout_at = new Date();
        await this.userSessionRepository.save(session);
        return {
            message: 'Logout successful',
            data: null,
            status: 200
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, typeorm_2.InjectRepository)(user_entity_1.User)),
    __param(5, (0, typeorm_2.InjectRepository)(user_session_entity_1.UserSession)),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_service_1.JwtService,
        jwt_1.JwtService,
        typeorm_1.Repository,
        config_1.ConfigService,
        typeorm_1.Repository])
], AuthService);
//# sourceMappingURL=auth.service.js.map