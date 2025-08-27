Tu es un Lead Dev Front + Tech/SEO Lead. Crée un site vitrine premium pour une agence qui conçoit des solutions sur-mesure pour PME et startups : accompagnement IT, amélioration de systèmes existants, et création d’outils sur mesure pour réduire drastiquement les coûts et la charge de travail.

1. Objectifs & positionnement

Positionnement : “Partenaire produit & IT des PME/startups — de l’idée au déploiement, on livre des outils qui font gagner du temps et de l’argent.”

Promesse claire en hero (en FR) + CTA double (“Parler à un expert”, “Voir nos cas clients”).

Ton : expert, direct, orienté résultats (pas de jargon inutile).

Mettre en avant nos axes métiers : Chefferie de projet web, Dev full-stack / web / mobile, UI/UX Design, Identité visuelle & logos.

2. Brand & UI

Couleurs (charte) :

Primaire: #5347d0

Gris: #3d3d3d

Fond: #ffffff

Typographies (Google Fonts) : Titres Manrope, texte Inter.

Style : moderne, net, contraste élevé, micro-interactions élégantes (hover, reveal, parallax subtil).

Composants réutilisables (atomiques) avec theming tailwind.

3. Tech stack & qualité

Next.js 14 (App Router) + TypeScript + TailwindCSS + Framer Motion.

ESLint + Prettier (config stricte) + Husky (pre-commit lint).

Images optimisées via next/image. Dark mode optionnel si trivial.

Accessibilité WCAG AA (focus rings, aria-labels, contrastes).

Perf : Lighthouse ≥ 90 (Perf/Best Practices/SEO).

4. SEO & contenu

SEO technique :

next-seo ou métadonnées Next 14, balises meta par page.

OpenGraph/Twitter Cards.

Schema.org (JSON-LD): Organization, LocalBusiness (si pertinent), Service, Product, Article pour blog/cas clients.

Sitemap.xml + robots.txt auto.

Stratégie contenu :

Pages piliers “Services” (1 page par service) + “Cas clients” (détaillés) + “Blog” pour capter des intent mots-clés PME/startups (automatisation, refonte, app interne, intégrations ERP/CRM, etc.).

Sections “Résultats” chiffrés (KPI avant/après).

FAQ (rich snippets).

Multilingue : FR d’abord, structure prête pour EN (i18n avec next-intl ou équivalent, fichiers JSON).

5. Architecture des pages (sitemap)

/ Accueil (hero, proof, services, process, cas clients en avant, logos clients, FAQ, CTA final).

/services (overview) + sous-pages :

/services/chef-de-projet-web

/services/developpement-fullstack

/services/developpement-mobile

/services/ui-ux-design

/services/identite-visuelle-logo

/cas-clients (listing) + /cas-clients/[slug] (étude de cas détaillée).

/a-propos (équipe, méthode, valeurs, stack, certifications).

/blog + /blog/[slug].

/contact (formulaire, prise de RDV, coordonnées).

(Option) /legal (Mentions légales, CGU, Politique de confidentialité / RGPD).

6. Composants clés (à coder)

Navbar sticky (logo, liens, CTA), MegaFooter (liens, coordonnées, socials, badge trust).

Hero section animée : titre fort, sous-titre orienté ROI, 2 CTA, fond avec légère grille animée + particles très discrètes.

Trust bar (logos clients ou “as seen in”).

Cards Services (icône, bénéfices, CTA “En savoir plus”).

Process en 4–6 étapes (scrollytelling léger).

Metrics (KPI animés counting up).

Testimonials (carousel) + CaseStudyCard (image, résultat chiffré).

FAQ (accordion).

Contact form (Nom, Email, Société, Budget, Message) + Calendly embed (ou lien) + consentement RGPD.

Toast succès/erreur.

Badge RGPD (liens privacy).

ThemeSwitch (si dark mode activé).

7. Animations (Framer Motion)

Transitions de page douces, fade/slide InView.

Parallax modéré sur hero visuel.

Hover states riches (élévation, blur subtil).

Respect perf (prefers-reduced-motion).

8. Données d’exemple (remplir en FR, crédibles)

3–5 études de cas avec résultats quantifiés (ex. “–35% temps de traitement, +22% conversions”).

5 articles blog (titres SEO + meta-descriptions).

10 FAQ ciblées (contrats, délais, stack, maintenance, sécurité).

6 services avec bénéfices orientés PME/startups.

9. Contenu rédactionnel (tonalité & exemples)

Hero titre : “Des outils sur-mesure qui font gagner du temps et réduisent vos coûts.”
Sous-titre : “Nous accompagnons PME & startups de l’idée au déploiement : audit, conception, développement web/mobile, design et identité — pour des systèmes plus efficaces, plus vite.”

CTA : “Parler à un expert” / “Voir nos cas clients”.

Bullets bénéfices : “Automatisez vos flux”, “Intégrez ERP/CRM sans friction”, “Accélérez la mise en production”, “Améliorez l’expérience utilisateur”, “Réduisez la charge opérationnelle”.

Proof : “+50 projets livrés | 4,9/5 avis | < 4 semaines pour un MVP”.

10. Formulaire & intégrations

Formulaire Next Actions (server actions) + reCAPTCHA.

Envoi vers email + stockage (prismadb + sqlite ou plan Postgres).

Web Analytics : Plausible/Umami/GA4 (toggle via env).

Calendly (iframe) pour rendez-vous.

Cookie consent (bannière simple, script only after consent).

11. Structure de code attendue

Monorepo non requis.

app/ (App Router)

app/(public-pages)/[pages...]

components/ (atomiques)

content/ (markdown pour blog & cas clients via MDX)

data/ (services, FAQ, metrics en JSON/TS)

lib/ (utils, analytics, seo, schema)

styles/ (globals.css, tokens)

public/ (images optimisées, SVG)

Scripts npm : dev, build, lint, format, analyze.

12. Acceptation & critères

Build sans erreur, Lighthouse ≥ 90.

Pas d’images non optimisées.

Balises SEO & JSON-LD correctes.

A11y AA (audit manuel basique).

Code TypeScript strict.

Animations fluides (60fps sur laptop standard).

13. Livrables immédiats

Arborescence Next.js prête à lancer (pnpm ou npm).

Pages & composants listés ci-dessus, avec contenu FR rédigé (placeholder minimal, mais crédible + orienté PME/startups).

3 cas clients d’exemple + 5 posts de blog d’exemple (titres, excerpts, slugs, dates, tags).

SEO technique complet, Sitemap/robots, JSON-LD.

Formulaire fonctionnel (mock d’email + console log + stockage simple).

README avec instructions (setup, variables d’env, commande de build).

14. Tâches à exécuter maintenant

Initialise le projet Next.js 14 + TS + Tailwind + Framer Motion.

Configure ESLint/Prettier/Husky.

Implémente la Landing complète avec animations + sections.

Crée les pages Services (6), Cas clients (listing + 3 cas), Blog (listing + 5 posts), À propos, Contact, Légales.

Ajoute SEO, OG, JSON-LD, sitemap, robots.

Formulaire Contact relié à une action serveur + reCAPTCHA (mock clé).

Ajoute README.md avec tout le nécessaire.

Propose dans le README les étapes pour brancher : Analytics, Calendly, envois emails (Resend) et DB (Prisma).

Contraintes de design

Couleurs : #5347d0 (accent, boutons), #3d3d3d (texte), #ffffff (fond).

Gradients autorisés autour de #5347d0 (ex. vers #6b5cff).

Boutons arrondis rounded-2xl, ombres douces, cards p-6, grid responsive.

Donne directement le code et les fichiers. Si tu as besoin d’assets (logos, images), mets des placeholders et un dossier public/placeholders/ + une TODO-list dans le README pour les remplacer.
À la fin, exécute un mini audit (liste de contrôle) et note les améliorations futures possibles (pricing page, pages niches sectorielles, leads magnet PDF, etc.).
