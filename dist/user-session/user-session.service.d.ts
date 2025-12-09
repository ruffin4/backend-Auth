import { UserSession } from './entities/user-session.entity';
import { Repository } from 'typeorm';
export declare class UserSessionService {
    private userSessionRepository;
    constructor(userSessionRepository: Repository<UserSession>);
    findAll(userId: number): Promise<UserSession[]>;
}
