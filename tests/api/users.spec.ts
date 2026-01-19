
import { test, expect } from '@playwright/test';
import schema from '@contracts/user.schema.json' assert { type: 'json' };
import { validateWithSchema } from '@helpers/schema';

test('GET user contract', async ({ request }) => {
  const res = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  validateWithSchema(schema as any, body);
});
