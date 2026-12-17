import type { Core } from '@strapi/strapi';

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

/** Demo content for local development only (SEED_DEMO_DATA=true on an empty database). */
async function seedDemoData(strapi: Core.Strapi) {
  if (process.env.SEED_DEMO_DATA !== 'true') return;
  const count = await strapi.db.query(APPLICATION_UID).count();
  if (count > 0) return;

  const categories = ['Bureautique', 'Multimédia', 'Utilitaires', 'Sécurité', 'Développement'];
  const categoryIds: Record<string, string> = {};
  for (const name of categories) {
    const created = await strapi.documents(CATEGORY_UID).create({ data: { name }, status: 'published' });
    categoryIds[name] = created.documentId;
  }

  const apps = [
    ['LibreOffice', 'Bureautique', 'Suite bureautique libre et complète : traitement de texte, tableur, présentations.', '4.7', '50M+', '24.8.2', '350 Mo'],
    ['VLC Media Player', 'Multimédia', 'Lecteur multimédia gratuit qui lit presque tous les formats audio et vidéo.', '4.8', '100M+', '3.0.21', '42 Mo'],
    ['7-Zip', 'Utilitaires', 'Compresseur de fichiers open source avec un excellent taux de compression.', '4.6', '30M+', '24.08', '1,5 Mo'],
    ['Bitwarden', 'Sécurité', 'Gestionnaire de mots de passe open source, chiffré de bout en bout.', '4.5', '10M+', '2024.11', '90 Mo'],
    ['Visual Studio Code', 'Développement', 'Éditeur de code léger et puissant avec des milliers d’extensions.', '4.9', '80M+', '1.95', '95 Mo'],
    ['GIMP', 'Multimédia', 'Logiciel de retouche photo et de création graphique libre.', '4.3', '20M+', '2.10.38', '300 Mo'],
    ['Notepad++', 'Développement', 'Éditeur de texte et de code source rapide pour Windows.', '4.7', '40M+', '8.7', '5 Mo'],
    ['Audacity', 'Multimédia', 'Enregistreur et éditeur audio multipiste gratuit.', '4.4', '25M+', '3.7', '60 Mo'],
  ];

  for (const [name, category, description, rating, downloads, version, fileSize] of apps) {
    await strapi.documents(APPLICATION_UID).create({
      status: 'published',
      data: {
        name,
        slug: slugify(name),
        description,
        downloadUrl: 'https://example.com/download',
        rating: Number(rating),
        downloads,
        version,
        fileSize,
        lastUpdated: new Date().toISOString(),
        systemRequirements: 'Windows 10 ou plus récent\n4 Go de RAM\n500 Mo d’espace disque',
        features: ['Gratuit', 'Mises à jour régulières', 'Interface en français'],
        fullDescription: `## Installation\n\n1. Cliquez sur **Télécharger**.\n2. Ouvrez le fichier téléchargé.\n3. Suivez l’assistant d’installation.\n\n> ${name} est prêt à l’emploi après l’installation.`,
        category: categoryIds[category],
      } as any,
    });
  }
  strapi.log.info(`[bootstrap] Seeded ${categories.length} categories and ${apps.length} demo applications`);
}

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await grantPublicReadAccess(strapi);
    await backfillSlugs(strapi);
    await seedDemoData(strapi);
  },
};
