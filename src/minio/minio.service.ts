import { Injectable, Inject } from '@nestjs/common';
import { Client } from 'minio';
import { ConfigService } from '@nestjs/config';
import { v4 as uuidv4 } from 'uuid';
import * as path from 'path';

@Injectable()
export class MinioService {
  private readonly bucket: string;

  constructor(
    @Inject('MINIO_CLIENT') private readonly minioClient: Client,
    private readonly configService: ConfigService,
  ) {
    this.bucket = this.configService.get<string>(
      'MINIO_BUCKET_NAME',
      'auth-itdc',
    );
  }

  /**
   * Upload a file to MinIO, using a UUID filename
   * @param file The file to upload
   * @returns The result of the upload operation with filename uuid
   */
  async upload(file: Express.Multer.File): Promise<{ filename: string }> {
    await this.ensureBucketExists();

    // Génère un nom UUID conservant l'extension
    const extension = path.extname(file.originalname);
    const uuidFilename = uuidv4() + extension;

    await this.minioClient.putObject(this.bucket, uuidFilename, file.buffer);

    return { filename: uuidFilename };
  }

  /**
   * Get a file from MinIO
   * @param objectName The name of the object in MinIO
   * @returns The file as a NodeJS.ReadableStream
   */
  async getFile(objectName: string): Promise<NodeJS.ReadableStream> {
    return this.minioClient.getObject(this.bucket, objectName);
  }

  /**
   * Ensure the bucket exists
   * @returns A promise that resolves when the bucket exists
   */
  private async ensureBucketExists() {
    const exists = await this.minioClient.bucketExists(this.bucket);
    if (!exists) {
      await this.minioClient.makeBucket(this.bucket, '');
    }
  }
}
