import { UserSessionService } from './user-session.service';
export declare class UserSessionController {
    private readonly userSessionService;
    constructor(userSessionService: UserSessionService);
    findAll(req: any): Promise<import("./entities/user-session.entity").UserSession[]>;
}
