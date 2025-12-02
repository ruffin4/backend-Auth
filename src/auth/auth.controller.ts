import {
  Controller,
  Post,
  Body,
  Get,
  Patch,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/jwt/jwt-auth.guard';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UpdateUserDto } from 'src/users/dto/update-user.dto';

@ApiTags('authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('login')
  @ApiOperation({ summary: 'Login with email or phone' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        identifier: { type: 'string', example: 'john.doe@example.com or 0612345678' },
        password: { type: 'string', example: 'password' }
      },
      required: ['identifier', 'password']
    }
  })
  @ApiResponse({ status: 200, description: 'Login successful' })
  async login(
    @Body('identifier') identifier: string,
    @Body('password') password: string,
    @Request() req
  ) {
    return this.authService.login(identifier, password, req);
  }

  @Post('register')
  @ApiOperation({ summary: 'Register new user' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({ status: 201, description: 'User registered' })
  async register(@Body() dto: CreateUserDto) {
    return this.authService.register(dto);
  }

  @Post('refresh-token')
  @ApiOperation({ summary: 'Refresh JWT access token' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        refresh_token: { type: 'string', example: '...' }
      },
      required: ['refresh_token']
    }
  })
  @ApiResponse({ status: 200, description: 'Token refreshed' })
  async refreshToken(@Body('refresh_token') refresh_token: string) {
    return this.authService.refreshToken(refresh_token);
  }

  @Post('verify-token')
  @ApiOperation({ summary: 'Verify JWT token' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        token: { type: 'string', example: '...' }
      },
      required: ['token']
    }
  })
  @ApiResponse({ status: 200, description: 'Token verified' })
  async verifyToken(@Body('token') token: string) {
    return this.authService.verifyToken(token);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get('profile')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'Profile fetched' })
  async profile(@Request() req) {
    // req.user est injecté par JwtStrategy.validate
    return this.authService.profile(req.user.user_id);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Patch('update-profile')
  @ApiOperation({ summary: 'Update current user profile' })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({ status: 200, description: 'Profile updated' })
  async updateProfile(@Request() req, @Body() dto: UpdateUserDto) {
    return this.authService.updateProfile(req.user.user_id, dto);
  }
/*
  @Post('forgot-password')
  @ApiOperation({ summary: 'Send reset password token (by mail or sms)' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        identifier: { type: 'string', example: 'john.doe@example.com or 0612345678' }
      },
      required: ['identifier']
    }
  })
  @ApiResponse({ status: 200, description: 'Reset token sent' })
  async forgotPassword(@Body('identifier') identifier: string) {
    return this.authService.forgotPassword(identifier);
  }

  @Post('reset-password')
  @ApiOperation({ summary: 'Reset password with token' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        resetToken: { type: 'string', example: '...' },
        newPassword: { type: 'string', example: 'newpassword' }
      },
      required: ['resetToken', 'newPassword']
    }
  })
  @ApiResponse({ status: 200, description: 'Password reset successful' })
  async resetPassword(@Body('resetToken') resetToken: string, @Body('newPassword') newPassword: string) {
    return this.authService.resetPassword(resetToken, newPassword);
  }
*/
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Post('logout')
  @ApiOperation({ summary: 'Logout user' })
  @ApiResponse({ status: 200, description: 'Logout successful' })
  async logout(@Request() req) {
    return this.authService.logout(req.user.user_id, req);
  }
}