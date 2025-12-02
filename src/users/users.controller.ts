import {
  Controller, Get, Post, Body, Patch, Param, Delete,
  UploadedFile, UseInterceptors, ParseIntPipe, Query, HttpCode, HttpStatus,
  Request
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { MinioService } from '../minio/minio.service';
import { ResponseInterface } from 'src/shared/response/response.interface';
import {
  ApiTags, ApiOperation, ApiResponse, ApiBody, ApiConsumes, ApiParam, ApiQuery
} from '@nestjs/swagger';
import { AssignRoleDto } from './dto/assign-role-users.dto';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly minioService: MinioService,
  ) { }

  @Post()
  @ApiOperation({ summary: 'Créer un utilisateur' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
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
  })
  @ApiResponse({ status: 201, description: 'Utilisateur créé', type: Object })
  @UseInterceptors(FileInterceptor('user_avatar'))
  async create(
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: CreateUserDto
  ): Promise<ResponseInterface> {
    let avatarUrl: string = '';
    if (file) {
      const { filename } = await this.minioService.upload(file);
      avatarUrl = filename;
    }
    return this.usersService.create(dto, avatarUrl);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les utilisateurs' })
  @ApiQuery({ name: 'page', required: false, type: Number , example: 1})
  @ApiQuery({ name: 'limit', required: false, type: Number , example: 10})
  @ApiQuery({ name: 'search', required: false, type: String , example: 'John Doe'})
  @ApiQuery({ name: 'filter', required: false, type: String , example: 'true'})
  @ApiQuery({ name: 'order', required: false, type: String , example: 'DESC'})
  @ApiQuery({ name: 'orderBy', required: false, type: String , example: 'user_id'})
  @ApiResponse({ status: 200, description: 'Liste des utilisateurs', type: Object })
  async findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
    @Query('filter') filter?: string,
    @Query('order') order?: string,
    @Query('orderBy') orderBy?: string,
  ): Promise<ResponseInterface> {
    return this.usersService.findAll(page, limit, search, filter, order, orderBy);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un utilisateur par ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Utilisateur trouvé', type: Object })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<ResponseInterface> {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un utilisateur' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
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
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Utilisateur mis à jour', type: Object })
  @UseInterceptors(FileInterceptor('user_avatar'))
  async update(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: UpdateUserDto,
  ): Promise<ResponseInterface> {
    let avatarUrl: string = '';
    if (file) {
      const { filename } = await this.minioService.upload(file);
      avatarUrl = filename;
    }
    return this.usersService.update(id, dto, avatarUrl);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un utilisateur' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Utilisateur supprimé', type: Object })
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<ResponseInterface> {
    return this.usersService.remove(id);
  }


  @Patch('assign-role/:id')
  @ApiOperation({ summary: 'Assigner un rôle à un utilisateur' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Rôle assigné', type: Object })
  async assignRole(@Param('id', ParseIntPipe) id: number, @Body() dto: AssignRoleDto): Promise<ResponseInterface> {
    return this.usersService.assignRole(id, dto);
  }

  @Patch('remove-role/:id')
  @ApiOperation({ summary: 'Supprimer un rôle d\'un utilisateur' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Rôle supprimé', type: Object })
  async removeRole(@Param('id', ParseIntPipe) id: number, @Body() dto: AssignRoleDto): Promise<ResponseInterface> {
    return this.usersService.removeRole(id, dto);
  }

  @Patch('active-or-disable/:user_id')
  @ApiOperation({ summary: 'Activer/desactiver un utilisateur' })
  @ApiParam({ name: 'user_id', type: Number })
  @ApiResponse({ status: 200, description: 'Utilisateur activé/desactivé', type: Object })
  async activeOrDisable(@Param('user_id', ParseIntPipe) user_id: number): Promise<ResponseInterface> {
    return this.usersService.activeOrDisable(user_id);
  }
}