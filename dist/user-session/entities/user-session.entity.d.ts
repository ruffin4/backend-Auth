import { User } from '../../users/entities/user.entity';
export declare class UserSession {
    session_id: string;
    user: User;
    user_agent: string;
    ip_address: string;
    platform: string;
    refresh_token: string;
    login_at: Date;
    logout_at: Date;
    expires_at: Date;
}
