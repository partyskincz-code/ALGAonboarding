// TEMPORARY diagnostic endpoint. Returns only presence (true/false) and length
// of expected environment variables, never their values. Delete after debugging.
export default function handler(req, res) {
  const v = n => ({ set: !!process.env[n], len: (process.env[n] || '').length });
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.end(JSON.stringify({
    vercelEnv: process.env.VERCEL_ENV || null,
    ADMIN_PASSWORD: v('ADMIN_PASSWORD'),
    SESSION_SECRET: v('SESSION_SECRET'),
    KV_REST_API_URL: v('KV_REST_API_URL'),
    KV_REST_API_TOKEN: v('KV_REST_API_TOKEN'),
    UPSTASH_REDIS_REST_URL: v('UPSTASH_REDIS_REST_URL'),
    UPSTASH_REDIS_REST_TOKEN: v('UPSTASH_REDIS_REST_TOKEN'),
  }, null, 2));
}
