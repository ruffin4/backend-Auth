import { Role } from "src/role/entities/role.entity";
import { UserSession } from "src/user-session/entities/user-session.entity";
export declare class User {
    user_id: number;
    user_first_name: string;
    user_last_name: string;
    user_password: string;
    user_email: string;
    user_phone: string;
    user_avatar: string;
    user_status: boolean;
    user_roles: Role[];
    user_created_at: Date;
    user_updated_at: Date;
    sessions: UserSession[];
}
