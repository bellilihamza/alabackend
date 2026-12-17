import type { Core } from '@strapi/strapi';
import { STARTER_APPS, STARTER_CATEGORIES, fullDescriptionFor } from './seed/starter-catalog';

const APPLICATION_UID = 'api::application.application';
const CATEGORY_UID = 'api::category.category';

/** Read-only endpoints the public website needs. */
const PUBLIC_ACTIONS = [
  `${APPLICATION_UID}.find`,
  `${APPLICATION_UID}.findOne`,
  `${CATEGORY_UID}.find`,
  `${CATEGORY_UID}.findOne`,
];

export function slugify(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'app';
}

/**
 * Give the Public role read access to applications and categories, so a fresh
 * deployment works without clicking through Settings > Roles > Public.
 */
async function grantPublicReadAccess(strapi: Core.Strapi) {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!publicRole) return;

  for (const action of PUBLIC_ACTIONS) {
    const existing = await strapi.db
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: publicRole.id } });
    if (!existing) {
      await strapi.db
        .query('plugin::users-permissions.permission')
        .create({ data: { action, role: publicRole.id } });
      strapi.log.info(`[bootstrap] Public role can now use ${action}`);
    }
  }
}

/**
 * Applications created before the slug field existed have no slug.
 * Fill them in (draft and published rows share the slug of their document).
 */
async function backfillSlugs(strapi: Core.Strapi) {
  const rows = await strapi.db.query(APPLICATION_UID).findMany({
    select: ['id', 'documentId', 'name', 'slug'],
  });
  const missing = rows.filter((row) => !row.slug);
  if (missing.length === 0) return;

  const taken = new Map<string, string>(); // slug -> documentId
  for (const row of rows) if (row.slug) taken.set(row.slug, row.documentId);

  const slugByDocument = new Map<string, string>();
  for (const row of missing) {
    let slug = slugByDocument.get(row.documentId);
    if (!slug) {
      const base = slugify(row.name ?? '');
      slug = base;
      let n = 2;
      while (taken.has(slug) && taken.get(slug) !== row.documentId) slug = `${base}-${n++}`;
      taken.set(slug, row.documentId);
      slugByDocument.set(row.documentId, slug);
    }
    await strapi.db.query(APPLICATION_UID).update({ where: { id: row.id }, data: { slug } });
  }
  strapi.log.info(`[bootstrap] Added slugs to ${slugByDocument.size} application(s)`);
}

/**
 * Starter catalog (see src/seed/starter-catalog.ts). Runs only when
 * SEED_STARTER_CATALOG=true (or the older SEED_DEMO_DATA=true) and the
 * database has no applications and no categories yet.
 */
async function seedStarterCatalog(strapi: Core.Strapi) {
  const enabled = process.env.SEED_STARTER_CATALOG === 'true' || process.env.SEED_DEMO_DATA === 'true';
  if (!enabled) return;
  const [apps, categories] = await Promise.all([
    strapi.db.query(APPLICATION_UID).count(),
    strapi.db.query(CATEGORY_UID).count(),
  ]);
  if (apps > 0 || categories > 0) return;

  const categoryIds: Record<string, string> = {};
  for (const name of STARTER_CATEGORIES) {
    const created = await strapi.documents(CATEGORY_UID).create({ data: { name }, status: 'published' });
    categoryIds[name] = created.documentId;
  }

  for (const app of STARTER_APPS) {
    await strapi.documents(APPLICATION_UID).create({
      status: 'published',
      data: {
        name: app.name,
        slug: app.slug ?? slugify(app.name),
        description: app.description,
        fullDescription: fullDescriptionFor(app),
        downloadUrl: app.downloadUrl,
        websiteUrl: app.websiteUrl,
        features: app.features,
        systemRequirements: app.systems.join('\n'),
        category: categoryIds[app.category],
      } as any,
    });
  }
  strapi.log.info(
    `[bootstrap] Added the starter catalog: ${STARTER_CATEGORIES.length} categories, ${STARTER_APPS.length} applications`,
  );
}

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await grantPublicReadAccess(strapi);
    await backfillSlugs(strapi);
    await seedStarterCatalog(strapi);
  },
};
