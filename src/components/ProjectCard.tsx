import type { Project } from '../types/project';
import './ProjectCard.css';

type ProjectCardProps = {
    project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="project-card">
            <h3>{project.title}</h3>
            {project.description && <p>{project.description}</p>}
            {project.technologies.length > 0 && (
                <ul className="technology-list">
                    {project.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                    ))}
                </ul>
            )}
            <div className="project-links">
                {project.demoUrl && <a href={project.demoUrl}>Demo</a>}
                <a href={project.githubUrl} aria-label={`View ${project.title} on GitHub`}>
                    GitHub <span aria-hidden="true">↗</span>
                </a>
            </div>
        </article>
    );
}
