import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserSession } from './entities/user-session.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserSessionService {

  constructor(
    @InjectRepository(UserSession)
    private userSessionRepository: Repository<UserSession>
  ) {}

  findAll(userId: number) {
    return this.userSessionRepository.find({
      where: { user: { user_id: userId } }, // correction ici
      order: { login_at: 'DESC' }, // optionnel : sessions les plus récentes d'abord
    });
  }

}