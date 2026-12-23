import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateEmailDto } from './dto/create-email.dto.js';
import { PayloadStorageService } from './payload-storage.service.js';

@Injectable()
export class EmailsService {
  constructor(private readonly storage: PayloadStorageService) {}

  async create(dto: CreateEmailDto) {
    const id = randomUUID();
    const payloadKey = await this.storage.save(id, dto);
    return { id, status: 'accepted', payloadKey };
  }
}