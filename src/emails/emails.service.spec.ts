import { describe, it, expect, vi } from 'vitest';
import { EmailsService } from './emails.service.js';
import { PayloadStorageService } from './payload-storage.service.js';

describe('EmailsService', () => {
  it('saves the payload and returns accepted', async () => {
    const storage = { save: vi.fn().mockResolvedValue('payloads/abc.json') };
    const service = new EmailsService(storage as unknown as PayloadStorageService);

    const result = await service.create({
      to: ['a@test.com'],
      subject: 'Hi',
      body: 'Hello',
    });

    expect(storage.save).toHaveBeenCalledOnce();
    expect(result.status).toBe('accepted');
    expect(result.payloadKey).toBe('payloads/abc.json');
  });
});