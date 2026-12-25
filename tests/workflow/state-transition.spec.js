import { test, expect } from '@playwright/test';

const API_BASE = 'https://api.transcripts.example.com';

test.describe('Workflow Invalid Transitions', () => {
  
  const invalidTransitions = [
    { from: 'NEW', to: 'TRANSCRIBED' },
    { from: 'NEW', to: 'COMPLETED' },
    { from: 'ASSIGNED', to: 'REVIEWED' },
    { from: 'TRANSCRIBED', to: 'COMPLETED' }
  ];

  for (const t of invalidTransitions) {
    test(`${t.from} → ${t.to} should be rejected`, async ({ request }) => {
      const response = await request.post(`${API_BASE}/workflow/transition`, {
        data: { from: t.from, to: t.to }
      });
      expect(response.status()).toBe(400);
    });
  }
});