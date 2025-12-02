import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { Like, Repository } from 'typeorm';
import { ResponseInterface } from 'src/shared/response/response.interface';

@Injectable()
export class RoleService {

  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>
  ) { }

  async create(createRoleDto: CreateRoleDto): Promise<ResponseInterface> {
    try {
      if (!createRoleDto.role_name || !createRoleDto.role_description) {
        throw new BadRequestException('Role name and description are required');
      }
      const role = await this.roleRepository.save(createRoleDto);
      return {
        message: 'Role created successfully',
        data: role,
        status: 201
      }
    } catch (error) {
      return {
        message: error.message,
        data: null,
        status: 404,
      };
    }
  }

  async findAll(page: number = 1, limit: number = 10, search: string = ''): Promise<ResponseInterface> {
    try {
      const roles = await this.roleRepository.find({
        skip: (page - 1) * limit,
        take: limit,
        where: [
          { role_name: Like(`%${search}%`) },
          { role_description: Like(`%${search}%`) },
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
    } catch (error) {
      return {
        message: error.message,
        data: null,
        status: 404,
      };
    }
  }

  async findOne(id: number): Promise<ResponseInterface> {
    try {
      const role = await this.roleRepository.findOne({ where: { role_id: id } });
      if (!role) {
        throw new BadRequestException('Role not found');
      }
      return {
        message: 'Role fetched successfully',
        data: role,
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

  async update(id: number, updateRoleDto: UpdateRoleDto): Promise<ResponseInterface> {
    try {
      if (!updateRoleDto.role_name || !updateRoleDto.role_description) {
        throw new BadRequestException('Role name and description are required');
      }
      await this.roleRepository.update({ role_id: id }, updateRoleDto);
      const updated = await this.roleRepository.findOne({ where: { role_id: id } });
      return {
        message: 'Role updated successfully',
        data: updated,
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

  async remove(id: number): Promise<ResponseInterface> {
    try {
      await this.roleRepository.delete({ role_id: id });
      return {
        message: 'Role deleted successfully',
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

  async findByRoleName(role_name: string): Promise<ResponseInterface> {
    try {
      const role = await this.roleRepository.findOne({ where: { role_name: decodeURIComponent(role_name) } });
      if (!role) {
        throw new BadRequestException('Role not found');
      }
      return {
        message: 'Role fetched successfully',
        data: role,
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

}

