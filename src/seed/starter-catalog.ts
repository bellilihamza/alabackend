/**
 * Starter catalog: well-known free software, each pointing to its official
 * download page. Inserted once, on an empty database, when
 * SEED_STARTER_CATALOG=true. Edit or delete entries freely in the admin panel.
 *
 * Ratings, download counts, versions and sizes are deliberately left empty:
 * fill them in the admin panel with real values if you want them shown.
 */

export const STARTER_CATEGORIES = [
  'Bureautique',
  'Internet',
  'Multimédia',
  'Utilitaires',
  'Sécurité',
  'Développement',
] as const;

type Category = (typeof STARTER_CATEGORIES)[number];

export interface StarterApp {
  name: string;
  /** URL slug; defaults to the slugified name. */
  slug?: string;
  category: Category;
  description: string;
  intro: string;
  downloadUrl: string;
  websiteUrl: string;
  features: string[];
  systems: string[];
  notes?: string[];
}

const WIN_MAC_LINUX = ['Windows 10 / 11', 'macOS', 'Linux'];

export const STARTER_APPS: StarterApp[] = [
  {
    name: 'LibreOffice',
    category: 'Bureautique',
    description:
      'Suite bureautique libre et gratuite : traitement de texte, tableur, présentations et dessin.',
    intro:
      'LibreOffice est une suite bureautique complète, libre et gratuite, développée par The Document Foundation. Elle remplace avantageusement les suites payantes pour un usage personnel, scolaire ou professionnel.',
    downloadUrl: 'https://www.libreoffice.org/download/download-libreoffice/',
    websiteUrl: 'https://www.libreoffice.org/',
    features: [
      'Writer (texte), Calc (tableur), Impress (présentations)',
      'Ouvre et enregistre les fichiers Word, Excel et PowerPoint',
      'Export PDF intégré',
      'Libre, gratuit, sans publicité',
    ],
    systems: WIN_MAC_LINUX,
    notes: ['Pour échanger avec des utilisateurs de Microsoft Office, enregistrez au format .docx, .xlsx ou .pptx.'],
  },
  {
    name: 'Mozilla Firefox',
    category: 'Internet',
    description: 'Navigateur web rapide, libre et respectueux de la vie privée.',
    intro:
      'Firefox est le navigateur open source de la fondation Mozilla. Il bloque par défaut de nombreux traqueurs publicitaires et propose des milliers d’extensions.',
    downloadUrl: 'https://www.mozilla.org/fr/firefox/new/',
    websiteUrl: 'https://www.mozilla.org/fr/firefox/',
    features: [
      'Protection renforcée contre le pistage',
      'Extensions et thèmes',
      'Synchronisation des favoris et mots de passe',
      'Libre et open source',
    ],
    systems: ['Windows 10 / 11', 'macOS', 'Linux', 'Android', 'iOS'],
  },
  {
    name: 'Mozilla Thunderbird',
    category: 'Internet',
    description: 'Client de messagerie gratuit pour gérer plusieurs comptes e-mail au même endroit.',
    intro:
      'Thunderbird est le logiciel de messagerie libre de Mozilla. Il regroupe vos comptes e-mail, votre agenda et vos contacts dans une seule application.',
    downloadUrl: 'https://www.thunderbird.net/fr/',
    websiteUrl: 'https://www.thunderbird.net/fr/',
    features: [
      'Plusieurs comptes e-mail (Gmail, Outlook, IMAP…)',
      'Agenda et carnet d’adresses intégrés',
      'Filtres anti-spam',
      'Libre et open source',
    ],
    systems: WIN_MAC_LINUX,
  },
  {
    name: 'VLC Media Player',
    category: 'Multimédia',
    description: 'Lecteur multimédia gratuit qui lit presque tous les formats audio et vidéo.',
    intro:
      'VLC, développé par l’association VideoLAN, lit pratiquement tous les fichiers vidéo et audio sans installer de codecs supplémentaires, ainsi que les DVD et les flux réseau.',
    downloadUrl: 'https://www.videolan.org/vlc/',
    websiteUrl: 'https://www.videolan.org/',
    features: [
      'Lit presque tous les formats sans codec supplémentaire',
      'DVD, CD audio et flux réseau',
      'Sous-titres et réglages audio/vidéo avancés',
      'Libre, gratuit, sans publicité',
    ],
    systems: ['Windows 10 / 11', 'macOS', 'Linux', 'Android', 'iOS'],
  },
  {
    name: 'GIMP',
    category: 'Multimédia',
    description: 'Logiciel libre de retouche photo et de création graphique.',
    intro:
      'GIMP (GNU Image Manipulation Program) est un éditeur d’images libre : retouche photo, détourage, calques, filtres et création graphique.',
    downloadUrl: 'https://www.gimp.org/downloads/',
    websiteUrl: 'https://www.gimp.org/',
    features: ['Calques et masques', 'Outils de sélection et de détourage', 'Nombreux filtres et effets', 'Libre et open source'],
    systems: WIN_MAC_LINUX,
  },
  {
    name: 'Inkscape',
    category: 'Multimédia',
    description: 'Logiciel libre de dessin vectoriel pour logos, illustrations et affiches.',
    intro:
      'Inkscape est un logiciel de dessin vectoriel libre. Il travaille nativement au format SVG et convient aux logos, icônes, illustrations et supports imprimés.',
    downloadUrl: 'https://inkscape.org/release/',
    websiteUrl: 'https://inkscape.org/',
    features: ['Dessin vectoriel au format SVG', 'Export PNG et PDF', 'Outils texte et courbes de Bézier', 'Libre et open source'],
    systems: WIN_MAC_LINUX,
  },
  {
    name: 'Audacity',
    category: 'Multimédia',
    description: 'Enregistreur et éditeur audio multipiste gratuit.',
    intro:
      'Audacity permet d’enregistrer, de couper, de mixer et d’améliorer des fichiers audio : podcasts, voix off, musique ou numérisation de cassettes.',
    downloadUrl: 'https://www.audacityteam.org/download/',
    websiteUrl: 'https://www.audacityteam.org/',
    features: ['Enregistrement et montage multipiste', 'Réduction de bruit et effets', 'Export WAV, MP3, OGG, FLAC…', 'Libre et open source'],
    systems: WIN_MAC_LINUX,
  },
  {
    name: 'OBS Studio',
    category: 'Multimédia',
    description: 'Logiciel gratuit pour enregistrer l’écran et diffuser en direct.',
    intro:
      'OBS Studio est la référence libre pour la capture d’écran et le streaming en direct, avec des scènes, des sources multiples et un mixage audio intégré.',
    downloadUrl: 'https://obsproject.com/download',
    websiteUrl: 'https://obsproject.com/',
    features: ['Enregistrement de l’écran et de la webcam', 'Diffusion en direct', 'Scènes et transitions', 'Libre et open source'],
    systems: WIN_MAC_LINUX,
  },
  {
    name: '7-Zip',
    category: 'Utilitaires',
    description: 'Compresseur de fichiers open source avec un excellent taux de compression.',
    intro:
      '7-Zip compresse et décompresse vos fichiers. Il ouvre la plupart des archives (ZIP, RAR, 7z, TAR…) et s’intègre au menu clic droit de Windows.',
    downloadUrl: 'https://www.7-zip.org/download.html',
    websiteUrl: 'https://www.7-zip.org/',
    features: ['Format 7z à forte compression', 'Ouvre ZIP, RAR, TAR, ISO et bien d’autres', 'Chiffrement AES-256', 'Intégration au menu clic droit'],
    systems: ['Windows 10 / 11'],
    notes: ['Choisissez la version « 64-bit x64 » pour un PC Windows récent.'],
  },
  {
    name: 'Everything',
    category: 'Utilitaires',
    description: 'Recherche instantanée de fichiers par nom sur tout votre PC.',
    intro:
      'Everything, édité par voidtools, indexe les noms de tous les fichiers de vos disques et les retrouve instantanément pendant que vous tapez.',
    downloadUrl: 'https://www.voidtools.com/downloads/',
    websiteUrl: 'https://www.voidtools.com/',
    features: ['Résultats instantanés', 'Très léger', 'Filtres et recherche avancée', 'Gratuit'],
    systems: ['Windows 10 / 11'],
  },
  {
    name: 'Microsoft PowerToys',
    category: 'Utilitaires',
    description: 'Outils gratuits de Microsoft pour être plus productif sous Windows.',
    intro:
      'PowerToys est un ensemble d’utilitaires open source publié par Microsoft : disposition des fenêtres, renommage en masse, sélecteur de couleur, lanceur rapide et plus encore.',
    downloadUrl: 'https://learn.microsoft.com/fr-fr/windows/powertoys/install',
    websiteUrl: 'https://github.com/microsoft/PowerToys',
    features: ['FancyZones pour organiser les fenêtres', 'Renommage de fichiers en masse', 'Sélecteur de couleur', 'Open source, édité par Microsoft'],
    systems: ['Windows 10 / 11'],
  },
  {
    name: 'Bitwarden',
    category: 'Sécurité',
    description: 'Gestionnaire de mots de passe open source, chiffré de bout en bout.',
    intro:
      'Bitwarden enregistre vos mots de passe dans un coffre chiffré et les synchronise entre votre ordinateur, votre téléphone et votre navigateur. La formule gratuite suffit pour un usage personnel.',
    downloadUrl: 'https://bitwarden.com/download/',
    websiteUrl: 'https://bitwarden.com/',
    features: ['Chiffrement de bout en bout', 'Synchronisation sur tous vos appareils', 'Générateur de mots de passe', 'Open source'],
    systems: ['Windows 10 / 11', 'macOS', 'Linux', 'Android', 'iOS', 'Extensions de navigateur'],
  },
  {
    name: 'KeePassXC',
    category: 'Sécurité',
    description: 'Gestionnaire de mots de passe libre qui garde vos données hors ligne.',
    intro:
      'KeePassXC stocke vos mots de passe dans un fichier chiffré sur votre ordinateur, sans compte ni cloud. Idéal si vous préférez garder le contrôle de vos données.',
    downloadUrl: 'https://keepassxc.org/download/',
    websiteUrl: 'https://keepassxc.org/',
    features: ['Base chiffrée stockée localement', 'Fonctionne sans connexion', 'Générateur de mots de passe', 'Libre et open source'],
    systems: WIN_MAC_LINUX,
  },
  {
    name: 'Visual Studio Code',
    category: 'Développement',
    description: 'Éditeur de code léger et puissant avec des milliers d’extensions.',
    intro:
      'Visual Studio Code est l’éditeur de code gratuit de Microsoft : coloration syntaxique, autocomplétion, débogage, Git intégré et un immense catalogue d’extensions.',
    downloadUrl: 'https://code.visualstudio.com/download',
    websiteUrl: 'https://code.visualstudio.com/',
    features: ['Autocomplétion intelligente', 'Débogueur intégré', 'Git intégré', 'Des milliers d’extensions'],
    systems: WIN_MAC_LINUX,
  },
  {
    name: 'Notepad++',
    slug: 'notepad-plus-plus',
    category: 'Développement',
    description: 'Éditeur de texte et de code source rapide pour Windows.',
    intro:
      'Notepad++ est un éditeur de texte libre, très léger, avec coloration syntaxique pour des dizaines de langages, onglets et recherche/remplacement avancés.',
    downloadUrl: 'https://notepad-plus-plus.org/downloads/',
    websiteUrl: 'https://notepad-plus-plus.org/',
    features: ['Coloration syntaxique', 'Onglets multiples', 'Recherche et remplacement avec expressions régulières', 'Libre et open source'],
    systems: ['Windows 10 / 11'],
  },
  {
    name: 'Git',
    category: 'Développement',
    description: 'Le système de gestion de versions utilisé par la plupart des développeurs.',
    intro:
      'Git enregistre l’historique de vos fichiers et facilite le travail à plusieurs sur un même projet. Sous Windows, l’installateur fournit aussi Git Bash.',
    downloadUrl: 'https://git-scm.com/downloads',
    websiteUrl: 'https://git-scm.com/',
    features: ['Historique complet des modifications', 'Branches et fusions', 'Compatible GitHub, GitLab, Bitbucket', 'Libre et open source'],
    systems: WIN_MAC_LINUX,
  },
];

/** Markdown shown in the "Description" section of an app page. */
export function fullDescriptionFor(app: StarterApp): string {
  const notes = (app.notes ?? []).map((note) => `- ${note}`).join('\n');
  return [
    app.intro,
    '## Installation',
    [
      `1. Cliquez sur **Télécharger** : vous arrivez sur la page officielle de ${app.name}.`,
      '2. Choisissez la version correspondant à votre système.',
      '3. Ouvrez le fichier téléchargé et suivez l’assistant d’installation.',
    ].join('\n'),
    '## Bon à savoir',
    [
      `- Téléchargez toujours ${app.name} depuis son site officiel pour éviter les versions modifiées.`,
      notes,
    ]
      .filter(Boolean)
      .join('\n'),
  ].join('\n\n');
}
