import { Module } from '@nestjs/common';
import { AwsModule } from '../aws/aws.module.js';
import { EmailsController } from './emails.controller.js';
import { EmailsService } from './emails.service.js';
import { PayloadStorageService } from './payload-storage.service.js';

@Module({
  imports: [AwsModule],
  controllers: [EmailsController],
  providers: [EmailsService, PayloadStorageService],
})
export class EmailsModule {}