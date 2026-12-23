import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client } from '@aws-sdk/client-s3';

export const S3_CLIENT = 'S3_CLIENT';

@Module({
  providers: [
    {
      provide: S3_CLIENT,
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>
        new S3Client({
          region: config.get('AWS_REGION', 'us-east-1'),
          endpoint: config.get('AWS_ENDPOINT_URL'),
          forcePathStyle: true,
        }),
    },
  ],
  exports: [S3_CLIENT],
})
export class AwsModule {}