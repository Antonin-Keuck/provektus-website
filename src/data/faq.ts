export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'process' | 'pricing' | 'technical' | 'support';
}

export const faqs: FAQ[] = [
  {
    id: 'delai-projet',
    question: 'Quels sont les délais moyens pour un projet ?',
    answer:
      "Les délais varient selon la complexité du projet. Un MVP peut être livré en 2-4 semaines, un projet complet en 2-6 mois. Nous établissons un planning détaillé dès la phase d'audit et nous tenons nos engagements.",
    category: 'process',
  },
  {
    id: 'methode-travail',
    question: 'Quelle est votre méthode de travail ?',
    answer:
      'Nous utilisons une approche agile avec des sprints de 2 semaines. Chaque sprint se termine par une livraison fonctionnelle et une démonstration. Vous êtes impliqué à chaque étape pour valider les orientations.',
    category: 'process',
  },
  {
    id: 'tarifs',
    question: 'Comment sont calculés vos tarifs ?',
    answer:
      "Nos tarifs sont adaptés à chaque projet selon sa complexité, les technologies utilisées et le niveau d'expertise requis. Nous proposons des devis détaillés et transparents sans surprise.",
    category: 'pricing',
  },
  {
    id: 'maintenance',
    question: 'Proposez-vous un service de maintenance ?',
    answer:
      'Oui, nous proposons des contrats de maintenance évolutifs : surveillance, mises à jour de sécurité, optimisations et évolutions fonctionnelles. Nous assurons la pérennité de vos solutions.',
    category: 'support',
  },
  {
    id: 'technologies',
    question: 'Quelles technologies utilisez-vous ?',
    answer:
      'Nous utilisons les technologies modernes : React, Vue.js, Node.js, Python, PostgreSQL, MongoDB, AWS, Docker. Nous choisissons la stack la plus adaptée à votre projet et vos contraintes.',
    category: 'technical',
  },
  {
    id: 'securite',
    question: 'Comment garantissez-vous la sécurité ?',
    answer:
      'La sécurité est intégrée dès la conception : audits de code, tests de pénétration, chiffrement des données, conformité RGPD. Nous suivons les meilleures pratiques OWASP.',
    category: 'technical',
  },
  {
    id: 'equipe',
    question: 'Qui travaille sur mon projet ?',
    answer:
      "Une équipe dédiée de 2-4 experts selon la taille du projet : chef de projet, développeurs, designer. Vous avez un interlocuteur unique qui coordonne l'ensemble.",
    category: 'general',
  },
  {
    id: 'communication',
    question: 'Comment se passe la communication ?',
    answer:
      'Communication quotidienne via Slack/Teams, réunions hebdomadaires, reporting détaillé. Nous sommes disponibles pour répondre à vos questions rapidement.',
    category: 'process',
  },
  {
    id: 'garantie',
    question: 'Y a-t-il une garantie sur vos réalisations ?',
    answer:
      'Nous garantissons nos développements pendant 6 mois après la livraison. Nous corrigeons gratuitement tout bug ou dysfonctionnement non lié à des modifications externes.',
    category: 'support',
  },
  {
    id: 'evolution',
    question: 'Pouvez-vous faire évoluer un projet existant ?',
    answer:
      'Absolument ! Nous auditons vos systèmes existants et proposons des améliorations : optimisation, nouvelles fonctionnalités, refonte partielle ou complète selon vos besoins.',
    category: 'technical',
  },
];
