import { Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';

@Injectable()
export class JwtService {
  constructor(private readonly jwtService: NestJwtService) {}

  sign(payload: any) {
    return this.jwtService.sign(payload);
  }

  verify(token: string) {
    return this.jwtService.verify(token);
  }

  async hashpassword(password: string) {
    return await bcrypt.hash(password, 10);
  }

  async comparepassword(password: string, hash: string) {
    return await bcrypt.compare(password, hash);
  }
}