import { AppService } from './app.service';
import { MinioService } from './minio/minio.service';
import express from 'express';
export declare class AppController {
    private readonly appService;
    private readonly minioService;
    constructor(appService: AppService, minioService: MinioService);
    getHello(): string;
    getImage(res: express.Response, filename: string): Promise<void>;
}
