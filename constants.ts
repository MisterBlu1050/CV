
import { ResumeData } from './types';

export const resumeData: ResumeData = {
  contact: {
    name: 'Bruno Mineo',
    address: ['Avenue de la Couronne 193', 'Ixelles 1050'],
    phone: '+32 473 330 525',
    email: 'mineobruno@hotmail.com',
    linkedin: 'www.linkedin.com/in/mineo-bruno-plasmeo3d',
    instagram: 'www.instagram.com/plasmeo3d/',
  },
  keySkills: [
    'RH',
    'Administration',
    'Recrutement',
    'Ressources Humaines',
    'Développement de prompts',
    'ChatGPT',
    'Conseil psychologique',
  ],
  languages: [
    { name: 'Néerlandais', level: 'Travail professionnel' },
    { name: 'Anglais', level: 'Professionnel complet' },
    { name: 'Italien', level: 'Natif ou bilingue' },
    { name: 'Français', level: 'Natif ou bilingue' },
  ],
  diploma: 'Graduat en psychologie clinique',
  experience: [
    {
      role: 'Développeur chatgpt',
      company: 'Indépendant complémentaire',
      period: "Novembre 2022 - Aujourd'hui",
      duration: '1 an 4 mois',
      location: 'Ixelles, Région de Bruxelles-Capitale, Belgique',
      description: [
        'Développement de prompts sur chatgpt et construction d\'une application mobile dans le secteur du conseil psychologique.',
      ],
    },
    {
      role: 'Médiateur (Bemiddelaar)',
      company: 'Le VDAB',
      period: 'Février 2023 - Décembre 2023',
      duration: '11 mois',
      location: 'Bruxelles, Région de Bruxelles-Capitale, Belgique',
      description: [
        "Expertise dans la mise en relation des demandeurs d'emploi avec les postes vacants, en tenant compte de leurs compétences et de leurs ambitions.",
        "Analyse des besoins des clients, déploiement d'outils numériques et accompagnement vers l'autonomie des chercheurs d'emploi.",
        "Élaboration des plans d'action et promotion des relations de travail durables.",
      ],
    },
    {
      role: 'Conseiller / Créateur / Technicien',
      company: 'Plasmeo3D',
      period: 'Janvier 2014 - Octobre 2023',
      duration: '9 ans 10 mois',
      location: 'Ixelles, Région de Bruxelles-Capitale, Belgique',
      description: [
        'Conseiller en fusion de résines de cire Formlabs.',
        'Créateur de bijoux.',
        'Technicien en impression 3D.',
      ],
    },
    {
        role: 'Assistant RH',
        company: 'Travail & Vie ASBL',
        period: 'Novembre 2011 - Février 2015',
        duration: '3 ans 4 mois',
        location: 'Anderlecht, Région de Bruxelles-Capitale, Belgique',
        description: [
            'Assistant RH en charge de la gestion des salariés dans une entreprise sociale.'
        ]
    },
    {
        role: 'Conseiller en psychologie',
        company: 'psyconseil.com',
        period: 'Juin 2008 - Décembre 2014',
        duration: '6 ans 7 mois',
        location: 'Ixelles, Région de Bruxelles-Capitale, Belgique',
        description: [
            'Thérapie brève en face à face et à distance.'
        ]
    },
    {
        role: 'Chef de projet',
        company: 'Badje ASBL',
        period: 'Mai 2010 - Novembre 2010',
        duration: '7 mois',
        location: 'Bruxelles, Région de Bruxelles-Capitale, Belgique',
        description: [
            "Intégration des enfants autistes dans les activités parascolaires."
        ]
    },
    {
        role: 'Educateur de nuit',
        company: 'IRSA - Institut Royal pour Sourds et Aveugles',
        period: 'Février 2003 - Février 2008',
        duration: '5 ans 1 mois',
        location: 'Uccle, Région de Bruxelles-Capitale, Belgique',
        description: [
            'Surveillant de nuit dans un internat pour enfants aveugles et autistes.'
        ]
    },
    {
        role: 'Coordinateur pédagogique',
        company: 'Ecole du Quotidien',
        period: 'Janvier 2001 - Janvier 2003',
        duration: '2 ans 1 mois',
        location: 'Bruxelles, Région de Bruxelles-Capitale, Belgique',
        description: [
            "Coordination pédagogique, théorique et gestion administrative d'une équipe d'enseignants."
        ]
    },
    {
        role: 'Enseignant en éducation spécialisée',
        company: 'Ecole du Quotidien',
        period: 'Septembre 1996 - Janvier 2003',
        duration: '6 ans 5 mois',
        location: 'Bruxelles, Région de Bruxelles-Capitale, Belgique',
        description: [
            'Soutien pédagogique pour les enfants psychotiques, en français, en mathématiques et en musique.'
        ]
    }
  ],
  education: [
    {
      degree: 'Baccalauréat, Psychologie clinique',
      school: 'Institut Libre Marie Haps',
      period: 'septembre 1993 - juin 1996',
    },
  ],
};
