import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { MinioModule } from '../minio/minio.module';
import { JwtModule } from '../jwt/jwt.module';
import { GetFullUrlService } from 'src/shared/file/get-full-url.service';
import { UserSeeder } from './user.seeder';
import { RoleModule } from 'src/role/role.module';

@Module({
  imports: [TypeOrmModule.forFeature([User]), MinioModule, JwtModule, RoleModule],
  controllers: [UsersController],
  providers: [UsersService, GetFullUrlService, UserSeeder],
  exports: [UsersService, TypeOrmModule],
})
export class UsersModule {}