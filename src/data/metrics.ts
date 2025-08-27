export interface Metric {
  id: string;
  value: string;
  label: string;
  suffix?: string;
  prefix?: string;
  description?: string;
}

export const metrics: Metric[] = [
  {
    id: 'projets-livres',
    value: '50',
    label: 'Projets livrés',
    suffix: '+',
    description: 'Applications web et mobiles déployées avec succès',
  },
  {
    id: 'satisfaction-client',
    value: '4.9',
    label: 'Note moyenne',
    suffix: '/5',
    description: 'Satisfaction client basée sur nos retours',
  },
  {
    id: 'delai-mvp',
    value: '4',
    label: 'Semaines pour un MVP',
    prefix: '<',
    suffix: ' semaines',
    description: 'Délai moyen pour livrer un MVP fonctionnel',
  },
  {
    id: 'economies-clients',
    value: '35',
    label: 'Économies moyennes',
    suffix: '%',
    description: 'Réduction des coûts opérationnels pour nos clients',
  },
  {
    id: 'temps-gagne',
    value: '60',
    label: 'Temps gagné',
    suffix: '%',
    description: 'Réduction du temps de traitement des tâches',
  },
  {
    id: 'clients-fideles',
    value: '85',
    label: 'Clients fidèles',
    suffix: '%',
    description: 'Taux de rétention et de renouvellement',
  },
];
