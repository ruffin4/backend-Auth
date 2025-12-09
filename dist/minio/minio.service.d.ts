import { Client } from 'minio';
import { ConfigService } from '@nestjs/config';
export declare class MinioService {
    private readonly minioClient;
    private readonly configService;
    private readonly bucket;
    constructor(minioClient: Client, configService: ConfigService);
    upload(file: Express.Multer.File): Promise<{
        filename: string;
    }>;
    getFile(objectName: string): Promise<NodeJS.ReadableStream>;
    private ensureBucketExists;
}
