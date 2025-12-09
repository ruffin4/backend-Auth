import { JwtService as NestJwtService } from '@nestjs/jwt';
export declare class JwtService {
    private readonly jwtService;
    constructor(jwtService: NestJwtService);
    sign(payload: any): string;
    verify(token: string): any;
    hashpassword(password: string): Promise<string>;
    comparepassword(password: string, hash: string): Promise<boolean>;
}
