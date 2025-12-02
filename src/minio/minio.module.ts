import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MinioService } from './minio.service';
import { Client } from 'minio';

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: 'MINIO_CLIENT',
      useFactory: (configService: ConfigService) => {
        return new Client({
          endPoint: configService.get<string>('MINIO_ENDPOINT', 'localhost'),
          port: Number(configService.get<string>('MINIO_PORT', '9000')),
          useSSL: false,
          accessKey: configService.get<string>('MINIO_ACCESS_KEY', 'minio-admin'),
          secretKey: configService.get<string>('MINIO_SECRET_KEY', 'zakarandah'),
        });
      },
      inject: [ConfigService],
    },
    MinioService,
  ],
  exports: [MinioService],
})
export class MinioModule {}