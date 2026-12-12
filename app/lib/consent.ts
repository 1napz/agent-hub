import { startAuthorization } from '@vercel/connect';
 
const { url } = await startAuthorization(
  'oauth/linear',
  { subject: { type: 'user', id: 'user_123' }, scopes: ['read'] },
  { callbackUrl: 'https://example.com/settings/integrations' },
);