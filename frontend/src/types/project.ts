import type { ImageRef } from './image';
import type { LinkItem } from './link';

export interface Project {
  readonly id: string;
  readonly title: string;
  /** Short context line, e.g. "Projet scolaire · DevOps". */
  readonly label: string;
  /** Short state shown next to the label while the project is unfinished, e.g. "En cours". */
  readonly status?: string;
  readonly description?: string;
  readonly tags: readonly string[];
  /** Only links that exist: a project without a public URL yet simply lists none. */
  readonly links: readonly LinkItem[];
  /** Real screenshot; without it the card shows its text only. */
  readonly screenshot?: ImageRef;
}

export interface ProjectsContent {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly projects: readonly Project[];
}
