# Provektus - Site Vitrine Premium

Site vitrine moderne pour l'agence Provektus, spécialisée dans l'accompagnement IT des PME et startups.

## 🚀 Technologies

- **Framework** : Next.js 15 (App Router)
- **Language** : TypeScript
- **Styling** : Tailwind CSS v4
- **Animations** : Framer Motion
- **Polices** : Inter & Manrope (Google Fonts)
- **Linting** : ESLint + Prettier
- **Git Hooks** : Husky + lint-staged

## 🎨 Design System

### Couleurs

- **Primaire** : `#5347d0` (violet)
- **Gris** : `#3d3d3d` (texte)
- **Fond** : `#ffffff` (blanc)

### Typographies

- **Titres** : Manrope (font-heading)
- **Texte** : Inter (font-sans)

## 📁 Structure du projet

```
src/
├── app/                    # App Router (Next.js 15)
│   ├── (public-pages)/     # Pages publiques
│   ├── services/           # Pages services
│   ├── contact/            # Page contact
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   └── globals.css         # Styles globaux
├── components/             # Composants réutilisables
│   ├── ui/                 # Composants UI de base
│   ├── layout/             # Composants de mise en page
│   └── sections/           # Sections de pages
├── data/                   # Données statiques
├── lib/                    # Utilitaires et helpers
└── content/                # Contenu markdown (blog, cas clients)
```

## 🛠️ Installation

1. **Cloner le projet**

```bash
git clone <repository-url>
cd provektus-website
```

2. **Installer les dépendances**

```bash
npm install
```

3. **Lancer en développement**

```bash
npm run dev
```

4. **Ouvrir dans le navigateur**

```
http://localhost:3000
```

## 📜 Scripts disponibles

```bash
# Développement
npm run dev          # Lance le serveur de développement
npm run build        # Build de production
npm run start        # Lance le serveur de production

# Qualité de code
npm run lint         # Vérification ESLint
npm run lint:fix     # Correction automatique ESLint
npm run format       # Formatage Prettier
npm run format:check # Vérification formatage

# Analyse
npm run analyze      # Analyse du bundle
```

## 🔧 Configuration

### Variables d'environnement

Créer un fichier `.env.local` :

```env
# Base URL
NEXT_PUBLIC_BASE_URL=https://provektus.fr

# Analytics (optionnel)
NEXT_PUBLIC_GA_ID=your-ga-id
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=provektus.fr

# Email (pour le formulaire de contact)
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password

# reCAPTCHA
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-recaptcha-site-key
RECAPTCHA_SECRET_KEY=your-recaptcha-secret-key
```

## 🚀 Déploiement

### Vercel (Recommandé)

1. Connecter le repository à Vercel
2. Configurer les variables d'environnement
3. Déployer automatiquement

### Autres plateformes

```bash
# Build
npm run build

# Démarrer le serveur
npm run start
```

## 📱 Fonctionnalités

### ✅ Implémentées

- [x] Page d'accueil avec Hero animé
- [x] Section Services avec cartes interactives
- [x] Section Métriques avec compteurs animés
- [x] FAQ avec accordéon
- [x] Page Services complète
- [x] Formulaire de contact fonctionnel
- [x] Navigation responsive
- [x] Footer avec liens
- [x] SEO complet (meta tags, OpenGraph, Twitter Cards)
- [x] Sitemap.xml dynamique
- [x] Robots.txt
- [x] Animations Framer Motion
- [x] Design system cohérent
- [x] Accessibilité de base
- [x] Performance optimisée

### 🔄 À implémenter

- [ ] Pages de services individuelles
- [ ] Page Cas clients avec études de cas
- [ ] Blog avec articles
- [ ] Page À propos
- [ ] Pages légales (Mentions, CGU, Privacy)
- [ ] Intégration Calendly
- [ ] Base de données (Prisma + PostgreSQL)
- [ ] Envoi d'emails (Resend)
- [ ] Analytics (Plausible/GA4)
- [ ] reCAPTCHA
- [ ] Dark mode
- [ ] Multilingue (i18n)

## 🎯 Prochaines étapes

### 1. Intégrations externes

#### Analytics

```bash
# Installer Plausible ou GA4
npm install @plausible/analytics
# ou
npm install gtag
```

#### Base de données

```bash
# Installer Prisma
npm install prisma @prisma/client
npx prisma init
```

#### Email

```bash
# Installer Resend
npm install resend
```

#### Calendly

```html
<!-- Intégrer dans la page contact -->
<iframe
  src="https://calendly.com/your-calendly"
  width="100%"
  height="600px"
></iframe>
```

### 2. Contenu à ajouter

#### Images et assets

- [ ] Logo Provektus (SVG préféré)
- [ ] Images de cas clients
- [ ] Photos d'équipe
- [ ] Images pour le blog
- [ ] Favicon et icônes
- [ ] Image OpenGraph (1200x630px)

#### Contenu rédactionnel

- [ ] 3-5 études de cas détaillées
- [ ] 5-10 articles de blog
- [ ] Contenu page À propos
- [ ] Textes légaux (Mentions, CGU, Privacy)

### 3. Optimisations

#### Performance

- [ ] Optimisation des images (next/image)
- [ ] Lazy loading des composants
- [ ] Compression des assets
- [ ] Cache stratégies

#### SEO

- [ ] Schema.org JSON-LD
- [ ] Rich snippets
- [ ] Optimisation des URLs
- [ ] Balises meta par page

#### Accessibilité

- [ ] Tests avec screen readers
- [ ] Navigation au clavier
- [ ] Contrastes WCAG AA
- [ ] Alt text pour toutes les images

## 🐛 Dépannage

### Erreurs courantes

1. **Erreur de build Tailwind**

```bash
# Vérifier la configuration Tailwind
npm run build
```

2. **Erreur de types TypeScript**

```bash
# Vérifier les types
npx tsc --noEmit
```

3. **Erreur de linting**

```bash
# Corriger automatiquement
npm run lint:fix
```

## 📞 Support

Pour toute question ou problème :

- Email : contact@provektus.fr
- Documentation : [Next.js](https://nextjs.org/docs)
- Tailwind CSS : [Documentation](https://tailwindcss.com/docs)

## 📄 Licence

Ce projet est propriétaire de Provektus. Tous droits réservés.

---

**Provektus** - Partenaire produit & IT des PME/startups
