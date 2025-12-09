import { ConfigService } from '@nestjs/config';
export declare class GetFullUrlService {
    private configService;
    constructor(configService: ConfigService);
    getFullUrl(filename: string): string;
}
