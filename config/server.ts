export default ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // Public URL of this API. On Render, RENDER_EXTERNAL_URL is set automatically.
  url: env('PUBLIC_URL', env('RENDER_EXTERNAL_URL', '')),
  // Behind a reverse proxy (Render sets RENDER=true): trust X-Forwarded-* so
  // admin cookies work over HTTPS.
  proxy: env.bool('IS_PROXIED', env.bool('RENDER', false)),
  app: {
    keys: env.array('APP_KEYS'),
  },
});
