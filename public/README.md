# Site web Eastern Congo Media Relief

Next.js (App Router) · TypeScript · Tailwind CSS v4 · next-intl (FR/EN) · PostgreSQL + Drizzle · Zod.
Conçu selon le cahier des charges technique v1.0 (26 novembre 2026).

## Démarrage rapide

```bash
npm install
cp .env.example .env     # renseigner les variables
npm run dev              # http://localhost:3000 (redirige vers /fr)
```

Variables : `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `DATABASE_URL`, `DATA_ENCRYPTION_KEY`,
et `NEXT_PUBLIC_SHOW_SAMPLE_BANNER=false` pour masquer le bandeau « contenu d’exemple ».
Clé de chiffrement : `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`.
Base de données : `docker compose up --build` (schéma créé par `db/init.sql`), ou `npm run db:push`.

## Les 42 pages (maquettes Tailwind avec images fictives)

À propos · Programme + 6 pages d’axes · Histoires + 6 histoires · Actualités + 4 articles · Ressources ·
Transparence · Demander une aide (+ suivi, critères) · Soutenir (+ don, partenariat, parrainage) ·
Partenaires · Équipe · Campagnes · Galerie · Presse · FAQ · Contact · Newsletter ·
Mentions légales · Conditions · Confidentialité · Plan du site · page 404 · accueil.

## Modifier le contenu

- **Textes des pages** : `messages/pages.json` (français) et `messages/pages.en.json` (anglais). Les composants de
  route définissent la composition JSX et lisent les textes de leur page dans ces fichiers. Pour ajouter, supprimer
  ou réordonner une section, modifier le composant de la route concernée ; les traductions restent dans les JSON.
- **Nouvelle page** : ajouter ses textes dans `messages/pages.json`, puis créer
  `src/app/[locale]/<route>/page.tsx`. Chaque route définit elle-même son JSX et sa composition visuelle ; les
  composants de `src/components/pages/PagePrimitives.tsx` ne sont que des éléments visuels simples à composer.
  Pour les sous-routes, créer un dossier et une page dédiés. Chaque fichier de route déclare la clé de contenu ;
  les pages sont alors ajoutées au sitemap. Pour l’afficher dans les menus : `src/lib/nav.ts`.
- **Nouvelle histoire / actualité / axe** : ajouter les textes et créer une page de route dédiée, comme pour toute
  autre page. Les six axes actuels ont chacun leur propre dossier sous `src/app/[locale]/programme/`.
- **Anglais** : `messages/pages.en.json` (vide pour l’instant, l’anglais reprend le français). Y mettre les textes
  traduits. Textes d’interface : `messages/en.json`.
- **Images** : toutes les images sont des SVG fictifs dans `public/images/` (nom = clé, ex. `story-1`).
  Pour en remplacer une : déposer `public/images/story-1.jpg` puis déclarer `"story-1": "/images/story-1.jpg"`
  dans `src/lib/images.ts`. Formats conseillés : 1600×900 (paysage), 800×1000 (portraits), 800×400 (logos).
- **Charte** : `src/app/globals.css` (couleurs du logo, police Montserrat auto-hébergée).

## Déjà en place

SEO (hreflang, canoniques, Open Graph, données structurées, sitemap, robots) · mode sombre · mobile d’abord ·
formulaire d’aide sécurisé (validation Zod, anti-robots, limitation de débit, chiffrement AES-256-GCM, numéro de suivi
anonyme, sortie rapide) · en-têtes de sécurité · Docker non-root · intégration continue.

## Maquettes à brancher (formulaires sans envoi)

Don, newsletter, contact et suivi de demande sont des **maquettes** (message « Maquette… » à l’envoi).
Seul le formulaire d’aide (`/aide`) enregistre réellement les demandes.

## Reste à faire

1. Remplacer images et textes d’exemple (chiffres « 000 », noms, citations, coordonnées).
2. CMS (Payload ou équivalent) si l’équipe veut éditer sans toucher au JSON.
3. Dons (Stripe/PayPal), newsletter, e-mail de contact, suivi de demande.
4. Espace sécurisé de traitement des demandes (2FA, statuts, notes, journal d’audit).
5. Durcissement (CSP, Turnstile, limitation de débit partagée), tests, analytique sans cookies, sauvegardes.

## Vérifications faites

Compilation de production, vérification des types, 84 URLs du sitemap en HTTP 200, 404 pour les pages inconnues,
API d’aide (validation + chiffrement). **Non testé** : PostgreSQL réel, image Docker, rendu visuel sur navigateur.
