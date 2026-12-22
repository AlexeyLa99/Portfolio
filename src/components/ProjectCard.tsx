import type { Project } from '../types/project';

type ProjectCardProps = {
    project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.githubUrl}>GitHub</a>
            {project.demoUrl && (
                <a href={project.demoUrl}>Demo</a>
                )}
            <ul>
                {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                ))}
            </ul>
            <p>{project.status}</p>
        </article>
    );
}