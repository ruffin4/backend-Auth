import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from 'src/jwt/jwt.module';
import { UserSessionModule } from 'src/user-session/user-session.module';

@Module({
  imports: [UsersModule, JwtModule, UserSessionModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
