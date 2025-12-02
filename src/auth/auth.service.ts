import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from 'src/jwt/jwt.service';
import { UsersService } from 'src/users/users.service';
import { Repository, IsNull } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UpdateUserDto } from 'src/users/dto/update-user.dto';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ResponseInterface } from 'src/shared/response/response.interface';
import { JwtPayload } from 'src/jwt/jwt-payload.interface';
import { UserSession } from 'src/user-session/entities/user-session.entity';
import { Request } from 'express';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly nestJwtService: NestJwtService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
    @InjectRepository(UserSession)
    private readonly userSessionRepository: Repository<UserSession>,
  ) { }

  // LOGIN (par mail ou téléphone)
  async login(identifier: string, password: string, req: Request): Promise<ResponseInterface> {
    // identifier peut être mail ou phone
    const user = await this.userRepository.findOne({
      where: [
        { user_email: identifier, user_status: true },
        { user_phone: identifier, user_status: true },
      ],
      relations: ['user_roles']
    });
    if (!user) throw new UnauthorizedException('User not found or account not active');
    const match = await this.jwtService.comparepassword(password, user.user_password);
    if (!match) throw new UnauthorizedException('Invalid credentials');

    const payload: JwtPayload = {
      sub: user.user_id,
      username: user.user_first_name + ' ' + user.user_last_name,
      role_id: user.user_roles.map(r => r.role_id)
    };

    const access_token = this.jwtService.sign(payload);
    const refresh_token = this.nestJwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_REFRESH_SECRET') || 'refreshSecret',
      expiresIn: '7d'
    });

    // Récupération fiable de l'IP
    const reqExpress = req as any;
    const ip_address =
      reqExpress.ip ||
      reqExpress.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      reqExpress.connection?.remoteAddress ||
      '';

    // Création de la session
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

  // REGISTER
  async register(dto: CreateUserDto): Promise<ResponseInterface> {
    // on réutilise usersService.create qui gère le hash, l'unicité etc.
    return this.usersService.create(dto);
  }

  // REFRESH TOKEN
  async refreshToken(refresh_token: string): Promise<ResponseInterface> {
    try {
      const decoded = this.nestJwtService.verify(refresh_token, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET') || 'refreshSecret'
      });
      const user = await this.userRepository.findOne({ where: { user_id: decoded.sub }, relations: ['user_roles'] });
      if (!user) throw new UnauthorizedException('User not found');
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
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  // VERIFY TOKEN
  async verifyToken(token: string): Promise<ResponseInterface> {
    try {
      const decoded = this.jwtService.verify(token);
      return {
        message: 'Token is valid',
        data: decoded,
        status: 200
      };
    } catch (error) {
      return {
        message: 'Invalid token',
        data: null,
        status: 401
      };
    }
  }

  // PROFILE (à partir du JWT)
  async profile(user_id: number): Promise<ResponseInterface> {
    const user = await this.usersService.findOne(user_id);
    return user;
  }

  // UPDATE PROFILE
  async updateProfile(user_id: number, dto: UpdateUserDto): Promise<ResponseInterface> {
    return this.usersService.update(user_id, dto);
  }

  // FORGOT PASSWORD (envoie code ou lien de réinitialisation)
  async forgotPassword(identifier: string): Promise<ResponseInterface> {
    const user = await this.userRepository.findOne({
      where: [
        { user_email: identifier },
        { user_phone: identifier }
      ]
    });
    if (!user) throw new BadRequestException('User not found');
    // Générer un code ou token de reset (ici, un token temporaire)
    const resetToken = this.nestJwtService.sign(
      { sub: user.user_id },
      { secret: this.configService.get<string>('JWT_RESET_SECRET') || 'resetSecret', expiresIn: '10m' }
    );
    // Envoi du token par mail/SMS à implémenter ici (SMTP, SMS...)
    // Ex: await this.mailService.sendResetLink(user.user_email, resetToken);
    return {
      message: 'Reset token generated (to be sent by mail/SMS)',
      data: { resetToken },
      status: 200
    };
  }

  // RESET PASSWORD
  async resetPassword(resetToken: string, newPassword: string): Promise<ResponseInterface> {
    try {
      const decoded = this.nestJwtService.verify(resetToken, {
        secret: this.configService.get<string>('JWT_RESET_SECRET') || 'resetSecret'
      });
      const user = await this.userRepository.findOne({ where: { user_id: decoded.sub } });
      if (!user) throw new BadRequestException('User not found');
      user.user_password = await this.jwtService.hashpassword(newPassword);
      await this.userRepository.save(user);
      return {
        message: 'Password reset successful',
        data: null,
        status: 200
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired reset token');
    }
  }

  async logout(userId: number, req: Request): Promise<ResponseInterface> {
    // Récupération fiable de l'IP
    const reqExpress = req as any;
    const ip_address =
      reqExpress.ip ||
      reqExpress.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      reqExpress.connection?.remoteAddress ||
      '';

    const user_agent = req.headers['user-agent'] || '';

    // Utiliser IsNull() pour filtrer sur logout_at: null
    const session = await this.userSessionRepository.findOne({
      where: {
        user: { user_id: userId },
        user_agent: user_agent,
        ip_address: ip_address,
        logout_at: IsNull(), // session encore active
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
}