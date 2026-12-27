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
            <a href={project.githubUrl}>GitHub</a>
            {project.demoUrl && (
                <a href={project.demoUrl}>Demo</a>
                )}
            <ul className="technology-list">
                {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                ))}
            </ul>
            {project.status && (
                <p className="project-status">
                    {project.status === 'completed' ? 'Completed' : 'In progress'}
                </p>
            )}
        </article>
    );
}
