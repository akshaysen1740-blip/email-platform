import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { CreateEmailDto } from './dto/create-email.dto.js';
import { EmailsService } from './emails.service.js';

@Controller('emails')
export class EmailsController {
  constructor(private readonly emails: EmailsService) {}

  @Post()
  @HttpCode(202)
  create(@Body() dto: CreateEmailDto) {
    return this.emails.create(dto);
  }
}