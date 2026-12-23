import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { AppModule } from '../src/app.module.js';

describe('POST /emails (real S3 on Floci)', () => {
  let app: INestApplication;
  let s3: S3Client;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();

    s3 = new S3Client({
      region: process.env.AWS_REGION ?? 'us-east-1',
      endpoint: process.env.AWS_ENDPOINT_URL,
      forcePathStyle: true,
    });
  });

  afterAll(async () => {
    await app.close();
  });

  it('stores the payload in S3 and returns 202', async () => {
    const payload = {
      to: ['a@test.com', 'b@test.com'],
      subject: 'CI test',
      body: 'Hello from CI',
    };

    const res = await request(app.getHttpServer())
      .post('/emails')
      .send(payload)
      .expect(202);

    expect(res.body.status).toBe('accepted');
    expect(res.body.payloadKey).toBe(`payloads/${res.body.id}.json`);

    // Go to the "coat counter" and check the coat is really there
    const object = await s3.send(
      new GetObjectCommand({
        Bucket: process.env.S3_BUCKET ?? 'email-payloads',
        Key: res.body.payloadKey,
      }),
    );
    const stored = JSON.parse(await object.Body!.transformToString());
    expect(stored).toEqual(payload);
  });

  it('rejects an invalid email with 400', async () => {
    await request(app.getHttpServer())
      .post('/emails')
      .send({ to: ['not-an-email'], subject: 'x', body: 'y' })
      .expect(400);
  });
});