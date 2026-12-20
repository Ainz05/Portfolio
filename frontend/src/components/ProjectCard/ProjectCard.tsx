import { resolveImage, type ImageUrls } from '@/lib/images';
import type { Project } from '@/types/project';
import { Heading } from '@/ui/Heading';
import { Link } from '@/ui/Link';
import { Picture } from '@/ui/Picture';
import { Tag } from '@/ui/Tag';
import styles from './ProjectCard.module.css';

export interface ProjectCardProps {
  readonly project: Project;
  /** Announced on links opening a new tab; passed down by app/. */
  readonly newTabLabel: string;
  /** Build URLs of the images in src/assets/images/, by file name. */
  readonly imageUrls: ImageUrls;
}

type ProjectLinksProps = Pick<ProjectCardProps, 'project' | 'newTabLabel'>;

function ProjectLinks({ project, newTabLabel }: ProjectLinksProps) {
  if (project.links.length === 0) {
    return null;
  }
  return (
    <ul className={styles.list}>
      {project.links.map((link) => (
        <li key={link.label}>
          <Link href={link.href} newTabLabel={newTabLabel} context={project.title}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

type ProjectScreenshotProps = Pick<ProjectCardProps, 'project' | 'imageUrls'>;

// No screenshot, no block: an empty frame would only advertise what is missing.
function ProjectScreenshot({ project, imageUrls }: ProjectScreenshotProps) {
  const image = resolveImage(project.screenshot, imageUrls);
  if (image === null) {
    return null;
  }
  return <Picture image={image} placeholder={image.alt} />;
}

function ProjectMeta({ project }: Pick<ProjectCardProps, 'project'>) {
  return (
    <p className={styles.meta}>
      <Tag>{project.label}</Tag>
      {project.status !== undefined ? (
        <span className={styles.status}>{project.status}</span>
      ) : null}
    </p>
  );
}

export function ProjectCard({ project, newTabLabel, imageUrls }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.text}>
        <ProjectMeta project={project} />
        <Heading level={3}>{project.title}</Heading>
        {project.description !== undefined ? <p>{project.description}</p> : null}
        <ul className={styles.list}>
          {project.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
        <ProjectLinks project={project} newTabLabel={newTabLabel} />
      </div>
      <ProjectScreenshot project={project} imageUrls={imageUrls} />
    </article>
  );
}
