export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  benefits: string[];
  icon: string;
  features: string[];
  process: string[];
  pricing?: {
    type: 'project' | 'monthly' | 'hourly';
    range: string;
    description: string;
  };
}

export const services: Service[] = [
  {
    id: 'chef-projet-web',
    title: 'Chefferie de projet web',
    slug: 'chef-de-projet-web',
    description:
      'Accompagnement complet de vos projets web de la conception au déploiement avec une méthodologie agile éprouvée.',
    benefits: [
      'Planification et suivi de projet optimisé',
      'Communication fluide avec toutes les parties prenantes',
      'Gestion des risques et des délais',
      'Livraison dans les temps et le budget',
    ],
    icon: '🎯',
    features: [
      'Analyse des besoins et cahier des charges',
      'Planification des sprints et roadmap',
      'Suivi quotidien et reporting hebdomadaire',
      'Gestion des équipes et des ressources',
      'Tests et validation qualité',
      'Déploiement et formation utilisateurs',
    ],
    process: [
      'Audit initial et définition des objectifs',
      'Élaboration du plan projet détaillé',
      'Mise en place des outils de suivi',
      'Exécution et monitoring continu',
      'Livraison et support post-projet',
    ],
  },
  {
    id: 'developpement-fullstack',
    title: 'Développement Full-Stack',
    slug: 'developpement-fullstack',
    description:
      "Développement d'applications web complètes avec les technologies modernes pour des solutions performantes et évolutives.",
    benefits: [
      'Applications web performantes et sécurisées',
      'Architecture scalable et maintenable',
      'Intégration API et bases de données',
      'Déploiement automatisé et monitoring',
    ],
    icon: '⚡',
    features: [
      'Développement frontend (React, Vue.js)',
      'Développement backend (Node.js, Python, PHP)',
      'Bases de données (PostgreSQL, MongoDB)',
      'APIs REST et GraphQL',
      'Tests automatisés et CI/CD',
      'Optimisation performance et SEO',
    ],
    process: [
      'Architecture technique et choix technologiques',
      'Développement itératif par sprints',
      'Tests et validation continue',
      'Déploiement et monitoring',
      'Maintenance et évolutions',
    ],
  },
  {
    id: 'developpement-mobile',
    title: 'Développement Mobile',
    slug: 'developpement-mobile',
    description:
      "Création d'applications mobiles natives et cross-platform pour iOS et Android avec une expérience utilisateur optimale.",
    benefits: [
      'Applications mobiles performantes',
      'Interface utilisateur intuitive',
      'Fonctionnalités offline et synchronisation',
      'Publication sur stores officiels',
    ],
    icon: '📱',
    features: [
      'Développement natif iOS (Swift)',
      'Développement natif Android (Kotlin)',
      'Applications cross-platform (React Native, Flutter)',
      'Intégration APIs et services cloud',
      'Tests sur appareils réels',
      'Publication et maintenance',
    ],
    process: [
      'Analyse des besoins mobiles',
      "Design de l'expérience utilisateur",
      'Développement et tests',
      'Optimisation performance',
      'Publication et suivi',
    ],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    description:
      "Conception d'interfaces utilisateur modernes et d'expériences utilisateur optimisées pour maximiser l'engagement et la conversion.",
    benefits: [
      'Interfaces utilisateur modernes et accessibles',
      'Expérience utilisateur optimisée',
      'Augmentation des conversions',
      'Réduction du taux de rebond',
    ],
    icon: '🎨',
    features: [
      'Audit UX et analyse utilisateurs',
      'Wireframes et prototypes interactifs',
      'Design system et composants',
      'Tests utilisateurs et itérations',
      'Design responsive et accessible',
      'Handoff développeur optimisé',
    ],
    process: [
      'Recherche utilisateur et analyse concurrentielle',
      "Architecture de l'information",
      'Wireframes et prototypes',
      'Design visuel et interactions',
      'Tests et optimisations',
    ],
  },
  {
    id: 'identite-visuelle',
    title: 'Identité visuelle & Logos',
    slug: 'identite-visuelle-logo',
    description:
      "Création d'identités visuelles cohérentes et mémorables qui reflètent vos valeurs et différencient votre marque.",
    benefits: [
      'Identité visuelle cohérente et professionnelle',
      'Différenciation concurrentielle',
      'Reconnaissance de marque renforcée',
      'Supports de communication unifiés',
    ],
    icon: '🖌️',
    features: [
      'Logo et variations',
      'Charte graphique complète',
      'Supports de communication',
      'Site web et réseaux sociaux',
      'Papeterie commerciale',
      "Guide d'utilisation de la marque",
    ],
    process: [
      'Brief créatif et analyse concurrentielle',
      'Concepts et esquisses',
      'Développement des propositions',
      'Révisions et finalisation',
      'Livraison des fichiers sources',
    ],
  },
  {
    id: 'audit-optimisation',
    title: 'Audit & Optimisation',
    slug: 'audit-optimisation',
    description:
      "Analyse approfondie de vos systèmes existants pour identifier les opportunités d'optimisation et d'automatisation.",
    benefits: [
      "Identification des goulots d'étranglement",
      'Optimisation des processus métier',
      'Réduction des coûts opérationnels',
      'Amélioration de la productivité',
    ],
    icon: '🔍',
    features: [
      'Audit technique et fonctionnel',
      'Analyse des performances',
      "Recommandations d'optimisation",
      "Plan de migration et d'amélioration",
      'Accompagnement à la mise en œuvre',
      'Suivi des améliorations',
    ],
    process: [
      'Audit initial et collecte de données',
      'Analyse approfondie des systèmes',
      'Identification des opportunités',
      'Recommandations détaillées',
      "Plan d'action et accompagnement",
    ],
  },
];
