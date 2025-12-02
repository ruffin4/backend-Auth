import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { UserSessionService } from './user-session.service';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/jwt/jwt-auth.guard';

@Controller('user-session')
@ApiTags('User Session')
export class UserSessionController {
  constructor(private readonly userSessionService: UserSessionService) {}

  @Get()
  @ApiOperation({ summary: 'Recuperer toutes les sessions utilisateur' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  findAll(@Request() req: any) {
    // req.user est injecté par le JwtStrategy.validate
    return this.userSessionService.findAll(req.user.user_id);
  }
}