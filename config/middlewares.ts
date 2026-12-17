/**
 * Single middleware config (a duplicate middlewares.js used to conflict with this file).
 *
 * Extra allowed origins can be added without a code change through the
 * CORS_ORIGINS env var (comma separated), e.g.
 *   CORS_ORIGINS=https://my-preview.vercel.app,https://takesoft.tn
 */
const DEFAULT_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:4173',
  'http://localhost:5173',
  'http://localhost:8080',
  'http://localhost:8081',
  'http://127.0.0.1:4173',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:8080',
  'https://takecare-chi.vercel.app',
  'https://takesoft.tn',
  'https://www.takesoft.tn',
];

export default ({ env }) => {
  const extraOrigins = env.array('CORS_ORIGINS', []).filter(Boolean);

  return [
    'strapi::logger',
    'strapi::errors',
    {
      name: 'strapi::security',
      config: {
        contentSecurityPolicy: {
          useDefaults: true,
          directives: {
            'connect-src': ["'self'", 'https:'],
            'img-src': ["'self'", 'data:', 'blob:', 'market-assets.strapi.io', 'res.cloudinary.com', '*.strapiapp.com'],
            'media-src': ["'self'", 'data:', 'blob:', 'market-assets.strapi.io', 'res.cloudinary.com', '*.strapiapp.com'],
            upgradeInsecureRequests: null,
          },
        },
      },
    },
    {
      name: 'strapi::cors',
      config: {
        origin: [...new Set([...DEFAULT_ORIGINS, ...extraOrigins])],
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
        headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
        keepHeaderOnError: true,
      },
    },
    'strapi::poweredBy',
    'strapi::query',
    'strapi::body',
    'strapi::session',
    'strapi::favicon',
    'strapi::public',
  ];
};
