import { test, expect } from '@playwright/test';

const API_BASE = 'https://api.transcripts.example.com';

test.describe('POST /transcripts/process', () => {
  
  test('TC-01: Invalid timestamp format is rejected', async ({ request }) => {
    const invalidPayload = {
      metadata: {
        created_at: "2025-10-09T26:61:00Z"
      }
    };
    
    const response = await request.post(`${API_BASE}/transcripts/process`, {
      data: invalidPayload
    });
    
    expect(response.status()).toBe(422);
  });

  test('TC-07: Undefined speaker is rejected', async ({ request }) => {
    const payload = {
      utterances: [
        { speaker: "MS. ATRIANO", text: "Objection." }
      ]
    };
    
    const response = await request.post(`${API_BASE}/transcripts/process`, {
      data: payload
    });
    
    expect(response.status()).toBe(422);
  });
});