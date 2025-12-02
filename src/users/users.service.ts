import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, FindOptionsOrder, FindOptionsWhere } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ResponseInterface } from 'src/shared/response/response.interface';
import { Role } from 'src/role/entities/role.entity';
import * as bcrypt from 'bcryptjs';
import { JwtService } from 'src/jwt/jwt.service';
import { AssignRoleDto } from './dto/assign-role-users.dto';
import { GetFullUrlService } from 'src/shared/file/get-full-url.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    private readonly jwtService: JwtService,
    private readonly getFullUrlService: GetFullUrlService,
  ) { }

  async create(dto: CreateUserDto, user_avatar?: string): Promise<ResponseInterface> {
    try {
      if (!dto.user_first_name || !dto.user_password || !dto.user_email || !dto.user_phone) {
        throw new BadRequestException('Required fields are missing');
      }

      // Vérifier unicité email/téléphone
      const existingEmail = await this.userRepository.findOne({ where: { user_email: dto.user_email } });
      if (existingEmail) throw new BadRequestException('Email already taken');
      const existingPhone = await this.userRepository.findOne({ where: { user_phone: dto.user_phone } });
      if (existingPhone) throw new BadRequestException('Phone already taken');

      const hashedPassword = await this.jwtService.hashpassword(dto.user_password);

      let roles: Role[] = [];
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
    } catch (error) {
      return {
        message: error.message,
        data: null,
        status: 400,
      };
    }
  }

  async findAll(
    page = 1,
    limit = 10,
    search = '',
    filter = '',
    order = 'DESC',
    orderBy = 'user_id'
  ): Promise<ResponseInterface> {
    try {
      // Build the "where" clause dynamically
      const where: FindOptionsWhere<User>[] = [];
      if (search) {
        where.push(
          { user_first_name: Like(`%${search}%`) },
          { user_last_name: Like(`%${search}%`) },
          { user_email: Like(`%${search}%`) },
          { user_phone: Like(`%${search}%`) },
        );
      }

      // Filtrage sur user_status si filter est fourni
      if (filter === 'true' || filter === 'false') {
        const boolVal = filter === 'true';
        if (where.length) {
          where.forEach(clause => (clause.user_status = boolVal));
        } else {
          where.push({ user_status: boolVal });
        }
      }

      // Build the "order" clause dynamically
      const allowedOrderFields = ['user_id', 'user_first_name', 'user_last_name', 'user_email', 'user_status'];
      const orderField = allowedOrderFields.includes(orderBy) ? orderBy : 'user_id';
      const orderValue = (order && order.toUpperCase() === 'ASC') ? 'ASC' : 'DESC';
      const orderClause: FindOptionsOrder<User> = {};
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
    } catch (error) {
      return {
        message: error.message,
        data: null,
        status: 400,
      };
    }
  }

  async findOne(id: number): Promise<ResponseInterface> {
    try {
      const user = await this.userRepository.findOne({ where: { user_id: id }, relations: ['user_roles'] });
      if (!user) throw new BadRequestException('User not found');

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
    } catch (error) {
      return {
        message: error.message,
        data: null,
        status: 404,
      };
    }
  }

  async update(id: number, dto: UpdateUserDto, user_avatar?: string): Promise<ResponseInterface> {
    try {
      const user = await this.userRepository.findOne({ where: { user_id: id } });
      if (!user) throw new BadRequestException('User not found');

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
    } catch (error) {
      return {
        message: error.message,
        data: null,
        status: 400,
      };
    }
  }

  async remove(id: number): Promise<ResponseInterface> {
    try {
      const user = await this.userRepository.findOne({ where: { user_id: id } });
      if (!user) throw new BadRequestException('User not found');
      await this.userRepository.remove(user);
      return {
        message: 'User deleted successfully',
        data: null,
        status: 200,
      };
    } catch (error) {
      return {
        message: error.message,
        data: null,
        status: 404,
      };
    }
  }

  async assignRole(id: number, dto: AssignRoleDto): Promise<ResponseInterface> {
    try {
      const user = await this.userRepository.findOne({ where: { user_id: id } });
      if (!user) throw new BadRequestException('User not found');
      user.user_roles = await this.roleRepository.findByIds(dto.role_ids);
      const updated = await this.userRepository.save(user);
      return {
        message: 'User roles assigned successfully',
        data: updated,
        status: 200,
      };
    } catch (error) {
      return {
        message: error.message,
        data: null,
        status: 400,
      };
    }
  }

  async removeRole(id: number, dto: AssignRoleDto): Promise<ResponseInterface> {
    try {
      const user = await this.userRepository.findOne({ where: { user_id: id }, relations: ['user_roles'] });
      if (!user) throw new BadRequestException('User not found');

      // Retirer les rôles dont l'ID est dans dto.role_ids
      user.user_roles = user.user_roles.filter(role => !dto.role_ids.includes(role.role_id));

      const updated = await this.userRepository.save(user);
      return {
        message: 'User roles removed successfully',
        data: updated,
        status: 200,
      };
    } catch (error) {
      return {
        message: error.message,
        data: null,
        status: 400,
      };
    }
  }

  async activeOrDisable(user_id: number): Promise<ResponseInterface> {
    try {
      const user = await this.userRepository.findOne({ where: { user_id } });
      if (!user) throw new BadRequestException('User not found');
      user.user_status = !user.user_status;
      const updated = await this.userRepository.save(user);
      return {
        message: 'User status updated successfully',
        data: updated,
        status: 200,
      };
    } catch (error) {
      return {
        message: error.message,
        data: null,
        status: 400,
      };
    }
  }

  async verifySuperAdminExists(): Promise<boolean> {
    const user = await this.userRepository
      .createQueryBuilder('user')
      .leftJoin('user.user_roles', 'role')
      .where('role.role_name = :roleName', { roleName: 'super admin' })
      .getOne();
    return !!user;
  }
}