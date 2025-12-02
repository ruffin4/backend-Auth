import { Controller, Get, Res, Param, NotFoundException } from '@nestjs/common';
import { AppService } from './app.service';
import { MinioService } from './minio/minio.service';
import express from 'express';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly minioService: MinioService
  ) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('image/:filename')
  async getImage(@Res() res: express.Response, @Param('filename') filename: string) {
    try {
      const stream = await this.minioService.getFile(filename);
      if (!stream) throw new NotFoundException('Image not found');

      switch (filename.split('.').pop()) {
        case 'png':
          res.contentType('image/png');
          break;
        case 'jpg':
          res.contentType('image/jpeg');
          break;
        case 'jpeg':
          res.contentType('image/jpeg');
          break;
        case 'gif':
          res.contentType('image/gif');
          break;
        case 'webp':
          res.contentType('image/webp');
          break;
        default:
          res.contentType('image/jpeg');
          break;
      }

      stream.pipe(res);
    } catch (error) {
      throw new NotFoundException('Image not found');
    }
  }
}