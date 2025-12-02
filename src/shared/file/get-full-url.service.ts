import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GetFullUrlService {
  constructor(private configService: ConfigService) {}

  getFullUrl(filename: string): string {
    if (!filename) return '';
    const baseUrl = this.configService.get<string>('BASE_URL') || 'http://localhost:3000';
    return `${baseUrl}/image/${filename}`;
  }
}