import type { ProjectsContent } from '@/types/project';

export const projects: ProjectsContent = {
  id: 'projets',
  title: 'Mes projets',
  subtitle: 'Quelques projets de l’école et d’à côté, avec ce que j’y ai appris.',
  projects: [
    {
      id: 'deployer-react',
      title: 'Déployer une application React',
      label: 'Projet scolaire · DevOps',
      description:
        'Mise en ligne d’une application React : il s’agit d’un projet de groupe pour les cours. Je me suis occupé de la partie DevOps, c’est-à-dire de la mise en place d’un pipeline CI/CD pour déployer l’application sur AWS.',
      tags: ['Docker', 'AWS', 'Terraform', 'CI/CD'],
      links: [
        { label: 'Voir le code', href: 'https://github.com/b-damien/DevOps1' },
        { label: 'Voir la démo', href: 'https://youtu.be/ZnhLWX6Cv0w' },
      ],
      screenshot: {
        file: 'aws.webp',
        alt: 'Pipeline CI/CD du projet sur AWS',
        width: 1600,
        height: 447,
      },
    },
    {
      id: 'generateur-de-sites',
      title: 'Un générateur de sites web',
      label: 'Projet perso · Hébergement',
      status: 'En développement',
      description:
        'Saas-Orchestrator : plateforme d’orchestration cloud et de déploiement automatisé de boutiques e-commerce (en cours de développement pour un vrai client).',
      tags: ['Cloud', 'Hébergement', 'Docker', 'Terraform', 'CI/CD'],
      links: [],
    },
    {
      id: 'exercices-maths',
      title: 'Mon portfolio',
      label: 'Projet perso',
      description:
        'Un portfolio présentant quelques-uns de mes différents projets. Déployé avec Terraform, Ansible et Jenkins sur un VPS OVH.',
      tags: [
        'React',
        'Agentic coding',
        'Docker',
        'Terraform',
        'Jenkins',
        'CI/CD',
        'Ansible',
        'OVH',
      ],
      links: [
        { label: 'Voir le code', href: 'https://github.com/Ainz05/Portfolio' },
        { label: 'Voir la démo', href: 'https://youtu.be/HcGuGhhlAmI' },
      ],
      screenshot: {
        file: 'portfolio.webp',
        alt: 'Capture d’écran du portfolio',
        width: 1600,
        height: 665,
      },
    },
    {
      id: 'eventhub',
      title: 'Petit modèle d’IA',
      label: 'Projet perso · IA',
      status: 'En cours',
      tags: ['Machine Learning', 'Python', 'IA'],
      links: [],
    },
  ],
};
